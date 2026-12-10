/* Frontier AI Handbook: lesson.js
 * The learning components. Loaded after core.js and viz.js, before chapter.js.
 *
 *   <div class="recall" data-prompt="...">    a review prompt in the text (question, hidden answer, self-grade)
 *   <div class="predict" id="...">            commit to a prediction, then see the result
 *   <span class="echo" data-from="...">       the reader's own prediction, quoted back later in the chapter
 *   <ol class="worked">                       a worked example, one step at a time
 *   <div class="practice" id="...">           faded practice problems with immediate feedback
 *   <div class="explain" id="...">            a self-explanation prompt with a model answer to compare
 *
 *   HANDBOOK.lesson.run(host, promptIds, opts)   the one-prompt-per-screen review runner
 *                                                (review.html and the mixed check at the end of a chapter)
 *
 * Markup and rules: CONTRACT.md, section "Lesson anatomy". Why each component exists:
 * research/learning-science.md, sections 3 and 4. That file governs where they disagree.
 */
(function () {
  'use strict';
  var H = window.HANDBOOK, el = H.el;

  // Prompt text is plain text; `backticks` become <code>. Nothing is parsed as HTML.
  function rich(text) {
    var out = [];
    String(text).split('`').forEach(function (part, i) {
      if (part) out.push(i % 2 ? el('code', part) : document.createTextNode(part));
    });
    return out;
  }
  function inDays(n) { return n <= 0 ? 'today' : n === 1 ? 'tomorrow' : 'in ' + n + ' days'; }
  function button(cls, label, onClick) {
    var b = el('button.' + cls, { type: 'button' }, label);
    b.addEventListener('click', onClick);
    return b;
  }
  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; }
    return a;
  }

  // ---- per-page store for predictions, practice and explanations --------------------------
  function pageKey() {
    var c = H.currentChapter();
    return c ? c.path : decodeURIComponent(location.pathname).split('/').slice(-2).join('/');
  }
  function stored(id) { return H.readJSON('lesson.v1', {})[pageKey() + '#' + id] || null; }
  function store(id, value) {
    var all = H.readJSON('lesson.v1', {});
    all[pageKey() + '#' + id] = value;
    H.writeJSON('lesson.v1', all);
  }
  function kicker(box, text, note) {
    box.insertBefore(el('p.lesson-kicker', el('span', text), note ? el('span.lesson-note', note) : null), box.firstChild);
  }
  function need(box, what) {
    if (!box.id) H.problem('a ' + what + ' block needs an id');
    return box.id || what + '-' + Math.random().toString(36).slice(2, 7);
  }

  // ---- one prompt as a card ---------------------------------------------------------------
  // card(prompt, {mode: 'inline' | 'run', repeat, onGrade(remembered)})
  // The answer stays hidden until the reader has committed: a judgment made with the answer
  // in view is inflated (research/learning-science.md, KOR05-1).
  function card(prompt, o) {
    o = o || {};
    var run = o.mode === 'run';
    var node = H.nodes[prompt.node], chapter = node && node.chapter ? H.chapterByPath(node.chapter.split('#')[0]) : null;
    var isChoice = prompt.choices.length > 0;
    var root = el('div.rcard', { 'data-track': prompt.track, 'data-kind': isChoice ? 'choice' : 'recall' });
    var track = H.track(prompt.track);
    if (run) root.appendChild(el('p.eyebrow', track ? track.title : prompt.track, o.repeat ? ' · again' : ''));
    root.appendChild(el('div.rcard-q', rich(prompt.q)));
    var hint = !run && !isChoice ? root.appendChild(el('p.rcard-hint', 'Say the answer to yourself before you look.')) : null;
    var choices = null, picked = null;
    if (isChoice) {
      choices = el('div.rcard-choices', { role: 'group', 'aria-label': 'Choose one' });
      shuffle([prompt.a].concat(prompt.choices)).forEach(function (text) {
        var b = button('opt', '', function () { pick(b, text === prompt.a); });
        b.appendChild(el('span', rich(text)));
        if (text === prompt.a) b.setAttribute('data-right', '');
        choices.appendChild(b);
      });
      root.appendChild(choices);
    }
    var source = chapter && run ? el('p.rcard-source', 'From ', el('a', { href: H.url(node.chapter) }, chapter.title), ' · ' + node.title) : null;
    var leech = H.srs.isLeech(prompt.id) ? el('p.rcard-leech', 'You have missed this one ' + H.srs.get(prompt.id)[3] + ' times. A prompt that keeps failing is often badly worded or rests on something not yet understood: reread the section it comes from.') : null;
    var answer = el('div.rcard-a', { hidden: true },
      el('span.rcard-label', 'Answer'), el('div.rcard-a-text', rich(prompt.a)),
      prompt.why ? el('p.rcard-why', rich(prompt.why)) : null, source, leech);
    root.appendChild(answer);
    var status = el('p.rcard-status', { hidden: true, 'aria-live': 'polite' });
    root.appendChild(status);
    var actions = el('div.rcard-actions');
    root.appendChild(actions);
    var stage = 'ask', result = null;

    function setStage(s) {
      stage = s;
      actions.textContent = '';
      if (s === 'ask' && !isChoice) actions.appendChild(button('rbtn.rbtn-show', 'Show answer', show));
      if (s === 'grade') {
        actions.appendChild(button('rbtn.rbtn-no', 'Forgot', function () { done(false); }));
        actions.appendChild(button('rbtn.rbtn-yes', 'Remembered', function () { done(true); }));
      }
      if (s === 'next') actions.appendChild(button('rbtn.rbtn-show', 'Next', function () { o.onGrade(result); }));
      if (s === 'again') actions.appendChild(button('rbtn.rbtn-quiet', 'Ask me again', reset));
    }
    function show() {
      answer.hidden = false;
      if (hint) hint.hidden = true;
      root.classList.add('is-shown');
      setStage('grade');
    }
    function pick(b, right) {
      if (picked) return;
      picked = b; result = right;
      b.setAttribute('data-picked', right ? 'right' : 'wrong');
      choices.classList.add('is-answered');
      [].forEach.call(choices.children, function (c) { c.disabled = true; });
      answer.hidden = false;
      root.classList.add('is-shown');
      if (run) setStage('next'); else done(right);
    }
    function paintStatus() {
      var r = H.srs.get(prompt.id);
      status.hidden = !r;
      if (!r) return;
      var gap = r[2] - H.srs.today();
      status.textContent = (result === false ? 'Missed. It comes back in the check at the end of this chapter, and for review ' : 'In your review queue. Next review ') + inDays(gap) + '.';
      status.setAttribute('data-result', result === false ? 'no' : 'yes');
    }
    function done(remembered) {
      result = remembered;
      if (run) { o.onGrade(remembered); return; }
      H.srs.grade(prompt.id, remembered);
      if (o.onGrade) o.onGrade(remembered);
      paintStatus();
      setStage('again');
    }
    function reset() {
      result = null; picked = null;
      answer.hidden = true; status.hidden = true;
      if (hint) hint.hidden = false;
      root.classList.remove('is-shown');
      if (choices) {
        choices.classList.remove('is-answered');
        [].forEach.call(choices.children, function (c) { c.disabled = false; c.removeAttribute('data-picked'); });
      }
      setStage('ask');
    }
    // inline, already answered on an earlier visit: show where it stands instead of asking cold
    if (!run && !o.fresh && H.srs.get(prompt.id)) {
      var r = H.srs.get(prompt.id);
      root.classList.add('is-answered');
      if (hint) hint.hidden = true;
      if (choices) choices.hidden = true;
      status.hidden = false;
      status.textContent = 'Answered before. Memory level ' + r[0] + ' of 5, next review ' + inDays(r[2] - H.srs.today()) + '.';
      actions.appendChild(button('rbtn.rbtn-quiet', 'Ask me again', function () { root.classList.remove('is-answered'); if (choices) choices.hidden = false; reset(); }));
    } else setStage('ask');

    return {
      root: root,
      focus: function () { var b = root.querySelector('.rcard-actions button, .opt'); if (b) try { b.focus({ preventScroll: true }); } catch (e) { /* old browsers */ } },
      key: function (e) {
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        var k = e.key.toLowerCase();
        if (stage === 'ask' && !isChoice && (k === ' ' || k === 'enter')) { e.preventDefault(); show(); }
        else if (stage === 'grade' && (k === '1' || k === 'f')) { e.preventDefault(); done(false); }
        else if (stage === 'grade' && (k === '2' || k === 'r' || k === ' ')) { e.preventDefault(); done(true); }
        else if (stage === 'next' && (k === ' ' || k === 'enter')) { e.preventDefault(); o.onGrade(result); }
        else if (stage === 'ask' && isChoice && /^[1-9]$/.test(k) && choices.children[+k - 1]) { e.preventDefault(); choices.children[+k - 1].click(); }
      }
    };
  }

  // ---- the review runner ----------------------------------------------------------------------
  // run(host, ids, {keys, onDone(summary)}): one prompt per screen. A missed prompt goes to the
  // back of the queue and is asked again until it is remembered; only the first answer of the
  // session is recorded in the schedule.
  function run(host, ids, o) {
    o = o || {};
    var queue = ids.filter(function (id) { return H.prompts[id]; });
    var total = queue.length, resolved = 0, first = {}, missed = [], before = {}, current = null;
    queue.forEach(function (id) { var n = H.prompts[id].node; if (!(n in before)) before[n] = H.memory(n).level; });
    var count = el('span.runner-count'), fill = el('span.progress-fill');
    var slot = el('div.runner-slot');
    host.textContent = '';
    host.classList.add('runner');
    host.appendChild(el('div.runner-top', count, el('div.progress', { role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': total }, fill)));
    host.appendChild(slot);
    function onKey(e) { if (current && !/^(input|textarea|select)$/i.test(e.target.tagName)) current.key(e); }
    if (o.keys) document.addEventListener('keydown', onKey);

    function next() {
      fill.style.width = (total ? 100 * resolved / total : 100) + '%';
      fill.parentNode.setAttribute('aria-valuenow', resolved);
      if (!queue.length) return finish();
      var id = queue.shift();
      var asked = Object.keys(first).length;
      count.textContent = id in first ? 'repeating a miss · ' + (queue.length + 1) + ' left' : (asked + 1) + ' of ' + total;
      current = card(H.prompts[id], {
        mode: 'run', repeat: id in first,
        onGrade: function (ok) {
          if (!(id in first)) { first[id] = ok; H.srs.grade(id, ok); if (!ok) missed.push(id); }
          if (ok) resolved++; else queue.push(id);
          next();
        }
      });
      slot.textContent = '';
      slot.appendChild(current.root);
      current.focus();
    }
    function finish() {
      current = null;
      if (o.keys) document.removeEventListener('keydown', onKey);
      var moved = [];
      Object.keys(before).forEach(function (n) {
        var now = H.memory(n).level;
        if (now !== before[n]) moved.push({ node: n, from: before[n], to: now });
      });
      var summary = { total: total, firstTry: total - missed.length, missed: missed, moved: moved };
      host.classList.remove('runner');
      host.textContent = '';
      if (o.onDone) o.onDone(summary);
    }
    next();
    return { remaining: function () { return queue.length; } };
  }

  // What a finished block changed, in words. No score: the count that matters is what moved.
  function summaryView(s) {
    var box = el('div.run-summary');
    box.appendChild(el('p.run-line', s.total + (s.total === 1 ? ' prompt' : ' prompts') + ': ' + s.firstTry + ' remembered at the first attempt' +
      (s.missed.length ? ', ' + s.missed.length + ' missed and repeated until right.' : '.')));
    var up = s.moved.filter(function (m) { return m.to > m.from; }), down = s.moved.filter(function (m) { return m.to < m.from; });
    function list(label, items, cls) {
      if (!items.length) return;
      box.appendChild(el('p.run-moved.' + cls, el('strong', label + ' '), items.map(function (m, i) {
        var n = H.nodes[m.node];
        return [i ? ', ' : '', el('a', { href: H.mapUrl(m.node) }, n ? n.title : m.node), ' (' + (m.from < 0 ? 'new' : 'level ' + m.from) + ' → ' + (m.to < 0 ? 'incomplete' : 'level ' + m.to) + ')'];
      })));
    }
    list('Moved up:', up, 'is-up');
    list('Moved down:', down, 'is-down');
    if (s.missed.length) box.appendChild(el('p.run-note', 'A miss is information, not a failure: the prompt dropped one level and will come back sooner.'));
    return box;
  }

  // ---- recall prompt in the text -----------------------------------------------------------------
  function setupRecall(box) {
    if (box.querySelector('.rcard')) return;
    var id = box.getAttribute('data-prompt'), p = H.prompts[id];
    box.classList.add('lesson-box');
    if (!p) {
      box.appendChild(el('p.lesson-error', 'Recall prompt "' + id + '" is not registered in the track\'s data file.'));
      H.problem('recall block points at "' + id + '", which is not a registered prompt');
      return;
    }
    kicker(box, 'Recall', 'goes into your review queue');
    box.appendChild(card(p, { mode: 'inline' }).root);
  }

  // ---- predict before reveal --------------------------------------------------------------------
  var predicts = {};   // id -> {commit, propose}
  function setupPredict(box) {
    if (box.classList.contains('lesson-box')) return;
    var id = need(box, 'predict');
    var reveal = box.querySelector(':scope > .reveal');
    var list = box.querySelector(':scope > ul.options');
    var mode = box.getAttribute('data-input') || (list ? 'options' : box.hasAttribute('data-answer') ? 'number' : 'text');
    var figId = box.getAttribute('data-for'), fig = figId ? document.getElementById(figId) : null;
    if (figId && !fig) H.problem('predict "' + id + '": data-for names "' + figId + '", which is not on the page');
    if (!box.querySelector(':scope > .ask')) H.problem('predict "' + id + '" has no <p class="ask">');
    box.classList.add('lesson-box');
    kicker(box, 'Predict first', mode === 'text' ? 'no right answer needed' : null);
    if (reveal) reveal.hidden = true;
    var ui = el('div.predict-ui'), verdict = el('p.predict-verdict', { hidden: true, 'aria-live': 'polite' });
    box.insertBefore(ui, reveal || null);
    box.insertBefore(verdict, reveal || null);
    var unit = box.getAttribute('data-unit') || '';
    var answer = parseFloat(box.getAttribute('data-answer')), tol = parseFloat(box.getAttribute('data-tolerance')) || 0;
    var proposed = null, lockBtn = null, opts = [];

    function lock(on) {
      if (!fig) return;
      fig.classList.toggle('is-locked', on);
      [].forEach.call(fig.children, function (c) { if (on) c.setAttribute('inert', ''); else c.removeAttribute('inert'); });
    }
    function finish(rec, restored) {
      box.classList.add('is-done');
      ui.hidden = true;
      var text;
      if (rec.skipped) text = 'You skipped the prediction.';
      else {
        text = 'Your prediction: ' + rec.label + '.';
        if (mode === 'number' && isFinite(answer)) text += ' ' + (rec.correct ? 'Close enough: the answer is ' : 'The answer is ') + String(answer).replace('-', '−') + (unit ? ' ' + unit : '') + '.';
        else if (rec.correct === true) text += ' That is what happens.';
        else if (rec.correct === false) text += ' That is not what happens. The reason is the useful part.';
      }
      verdict.textContent = text;
      verdict.hidden = false;
      verdict.setAttribute('data-result', rec.skipped || rec.correct == null ? 'none' : rec.correct ? 'yes' : 'no');
      if (list) {
        list.hidden = false;
        list.classList.add('is-answered');
        opts.forEach(function (b, i) { b.disabled = true; if (rec.value === i) b.setAttribute('data-picked', rec.correct === false ? 'wrong' : 'right'); });
      }
      if (reveal) reveal.hidden = false;
      lock(false);
      box.dispatchEvent(new CustomEvent('handbook:predict', { bubbles: true, detail: { id: id, label: rec.label, value: rec.value, correct: rec.correct, skipped: !!rec.skipped, restored: !!restored } }));
      paintEchoes();
    }
    function commit(label, value, correct) {
      var rec = { label: String(label), value: value, correct: correct == null ? null : !!correct };
      store(id, rec);
      finish(rec, false);
    }
    predicts[id] = {
      commit: commit,
      propose: function (label, value, correct) {
        proposed = { label: label, value: value, correct: correct };
        if (lockBtn) { lockBtn.disabled = false; lockBtn.textContent = 'Lock in: ' + label; }
      }
    };

    if (mode === 'options') {
      var items = [].slice.call(list.children);
      if (items.length < 2) H.problem('predict "' + id + '" needs at least two options');
      items.forEach(function (li, i) {
        var b = el('button.opt', { type: 'button' });
        while (li.firstChild) b.appendChild(li.firstChild);
        if (li.hasAttribute('data-correct')) b.setAttribute('data-right', '');
        li.appendChild(b);
        opts.push(b);
        var gradable = !!list.querySelector('li[data-correct]');
        b.addEventListener('click', function () { commit(b.textContent.trim(), i, gradable ? li.hasAttribute('data-correct') : null); });
      });
      box.insertBefore(list, ui);
    } else if (mode === 'number') {
      var min = parseFloat(box.getAttribute('data-min')), max = parseFloat(box.getAttribute('data-max'));
      var step = parseFloat(box.getAttribute('data-step')) || 1;
      if (!isFinite(min) || !isFinite(max) || !isFinite(answer)) H.problem('predict "' + id + '": a numeric prediction needs data-answer, data-min and data-max');
      var digits = (String(step).split('.')[1] || '').length;
      var val = Math.round(((min + max) / 2) / step) * step;
      var range = el('input', { type: 'range', min: min, max: max, step: step, 'aria-label': 'Your prediction' });
      var out = el('output.predict-value');
      var show = function () { range.value = val; out.textContent = val.toFixed(digits).replace('-', '−') + (unit ? ' ' + unit : ''); };
      var bump = function (d) { val = Math.min(max, Math.max(min, +(val + d).toFixed(6))); show(); };
      range.addEventListener('input', function () { val = parseFloat(range.value); show(); });
      ui.appendChild(el('div.predict-number',
        button('viz-btn', '−', function () { bump(-step); }), range, button('viz-btn', '+', function () { bump(step); }), out));
      ui.appendChild(button('btn.btn-primary.predict-lock', 'Lock in my prediction', function () {
        commit(out.textContent, val, Math.abs(val - answer) <= tol + 1e-9);
      }));
      show();
    } else if (mode === 'figure') {
      lockBtn = button('btn.btn-primary.predict-lock', 'Make your prediction in the figure', function () {
        if (proposed) commit(proposed.label, proposed.value, proposed.correct);
      });
      lockBtn.disabled = true;
      ui.appendChild(lockBtn);
    } else {
      var input = el('input.predict-text', { type: 'text', 'aria-label': 'Your prediction', placeholder: 'Your guess, in a few words', maxlength: 160 });
      var go = button('btn.btn-primary.predict-lock', 'Lock in my guess', function () {
        if (input.value.trim()) commit('“' + input.value.trim() + '”', input.value.trim(), null);
        else input.focus();
      });
      input.addEventListener('keydown', function (e) { if (e.key === 'Enter') go.click(); });
      ui.appendChild(input);
      ui.appendChild(go);
    }
    ui.appendChild(button('link-btn.predict-skip', 'Show me without predicting', function () {
      var rec = { label: '', value: null, correct: null, skipped: true };
      store(id, rec); finish(rec, false);
    }));

    var old = stored(id);
    if (old) finish(old, true); else if (mode !== 'figure') lock(true);
  }
  function paintEchoes() {
    document.querySelectorAll('.echo[data-from]').forEach(function (span) {
      var rec = stored(span.getAttribute('data-from'));
      span.textContent = !rec ? 'not given yet (the question is at the top of the chapter)' : rec.skipped ? 'skipped' : rec.label;
      span.setAttribute('data-state', !rec || rec.skipped ? 'none' : 'given');
    });
  }

  // ---- worked example, one step at a time ----------------------------------------------------------
  function setupWorked(ol) {
    if (ol.classList.contains('worked-on')) return;
    var steps = [].filter.call(ol.children, function (c) { return c.tagName === 'LI'; });
    ol.classList.add('worked-on');
    if (steps.length < 2) return;
    var shown = 1;
    var nextBtn = button('btn.btn-primary', '', function () { shown++; paint(); steps[shown - 1].scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
    var allBtn = button('btn', 'Show all steps', function () { shown = steps.length; paint(); });
    var ctrl = el('div.worked-ctrl', nextBtn, allBtn);
    ol.parentNode.insertBefore(ctrl, ol.nextSibling);
    function paint() {
      steps.forEach(function (li, i) { li.hidden = i >= shown; });
      nextBtn.textContent = 'Next step (' + Math.min(shown + 1, steps.length) + ' of ' + steps.length + ')';
      ctrl.hidden = shown >= steps.length;
    }
    paint();
  }

  // ---- faded practice ----------------------------------------------------------------------------------
  function parseNumber(text) {
    var t = String(text).trim().replace(/\s+/g, '').replace(',', '.').replace('−', '-');
    return /^-?(\d+\.?\d*|\.\d+)(e-?\d+)?$/i.test(t) ? parseFloat(t) : NaN;
  }
  function setupPractice(box) {
    if (box.classList.contains('lesson-box')) return;
    var id = need(box, 'practice');
    var probs = [].filter.call(box.children, function (c) { return c.classList.contains('problem'); });
    if (!probs.length) { H.problem('practice "' + id + '" has no <div class="problem">'); return; }
    box.classList.add('lesson-box');
    kicker(box, 'Practice', probs.length > 1 ? 'the help fades from one problem to the next' : null);
    var state = stored(id) || { solved: 0 };
    var solved = Math.min(state.solved || 0, probs.length);

    probs.forEach(function (p, i) {
      var steps = [].slice.call(p.querySelectorAll(':scope > ol.steps > li'));
      var blanks = steps.filter(function (li) { return li.classList.contains('blank'); });
      var solution = p.querySelector(':scope > .solution');
      var list = p.querySelector(':scope > ul.options');
      var num = parseFloat(p.getAttribute('data-answer')), tol = parseFloat(p.getAttribute('data-tolerance')) || 0, unit = p.getAttribute('data-unit') || '';
      if (!solution) H.problem('practice "' + id + '", problem ' + (i + 1) + ': no <div class="solution">');
      if (!list && !isFinite(num)) H.problem('practice "' + id + '", problem ' + (i + 1) + ': needs data-answer (a number) or <ul class="options">');
      var given = steps.length - blanks.length;
      var label = 'Problem ' + (i + 1) + ' of ' + probs.length + ' · ' + (blanks.length && given ? 'you do the last ' + (blanks.length === 1 ? 'step' : blanks.length + ' steps') : steps.length && !blanks.length ? 'every step is shown' : 'on your own');
      p.insertBefore(el('p.problem-label', label), p.firstChild);
      blanks.forEach(function (li) {
        var body = el('span.blank-body');
        while (li.firstChild) body.appendChild(li.firstChild);
        li.appendChild(el('span.blank-mark', 'your step'));
        li.appendChild(body);
        li.setAttribute('data-blank', 'closed');
      });
      if (solution) { solution.hidden = true; solution.insertBefore(el('span.rcard-label', 'Solution'), solution.firstChild); }
      var feedback = el('p.problem-feedback', { hidden: true, 'aria-live': 'polite' });
      var ui = el('div.problem-ui');
      p.insertBefore(ui, solution || null);
      p.insertBefore(feedback, solution || null);

      function open(how) {
        blanks.forEach(function (li) { li.setAttribute('data-blank', 'open'); });
        if (solution) solution.hidden = false;
        ui.hidden = true;
        p.classList.add('is-solved');
        if (list) [].forEach.call(list.querySelectorAll('.opt'), function (b) { b.disabled = true; if (b.hasAttribute('data-right')) b.setAttribute('data-picked', 'right'); });
        if (how) {
          feedback.hidden = false;
          feedback.textContent = how === 'right' ? 'Correct.' : 'Here is the full solution. Find the first step where yours differs.';
          feedback.setAttribute('data-result', how === 'right' ? 'yes' : 'none');
          if (i + 1 > solved) { solved = i + 1; store(id, { solved: solved }); }
          paint();
          var nextP = probs[i + 1];
          if (nextP) nextP.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
      }
      function wrong(why) {
        feedback.hidden = false;
        feedback.setAttribute('data-result', 'no');
        feedback.textContent = (why ? why + ' ' : 'Not yet. ') + 'Try again, or look at the solution.';
        if (!ui.querySelector('.problem-give')) ui.appendChild(button('btn.problem-give', 'Show the solution', function () { open('shown'); }));
      }
      if (list) {
        [].slice.call(list.children).forEach(function (li) {
          var b = el('button.opt', { type: 'button' });
          while (li.firstChild) b.appendChild(li.firstChild);
          if (li.hasAttribute('data-correct')) b.setAttribute('data-right', '');
          li.appendChild(b);
          b.addEventListener('click', function () {
            if (li.hasAttribute('data-correct')) open('right');
            else { b.disabled = true; b.setAttribute('data-picked', 'wrong'); wrong(li.getAttribute('data-why')); }
          });
        });
        if (!list.querySelector('li[data-correct]')) H.problem('practice "' + id + '", problem ' + (i + 1) + ': no option is marked data-correct');
      } else {
        var input = el('input.problem-input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', 'aria-label': 'Your answer' + (unit ? ' in ' + unit : ''), placeholder: 'Your answer' });
        var check = button('btn.btn-primary', 'Check', function () {
          var v = parseNumber(input.value);
          if (isNaN(v)) { feedback.hidden = false; feedback.setAttribute('data-result', 'none'); feedback.textContent = 'Type a number.'; input.focus(); return; }
          if (Math.abs(v - num) <= tol + 1e-9 * Math.max(1, Math.abs(num))) open('right'); else wrong();
        });
        input.addEventListener('keydown', function (e) { if (e.key === 'Enter') check.click(); });
        ui.appendChild(el('div.problem-answer', input, unit ? el('span.problem-unit', unit) : null, check));
      }
      p._open = open;
    });
    function paint() {
      probs.forEach(function (p, i) { p.hidden = i > solved; });
      box.classList.toggle('is-done', solved >= probs.length);
    }
    probs.forEach(function (p, i) { if (i < solved) p._open(null); });
    paint();
  }

  // ---- self-explanation ----------------------------------------------------------------------------------
  function setupExplain(box) {
    if (box.classList.contains('lesson-box')) return;
    var id = need(box, 'explain');
    var model = box.querySelector(':scope > .model');
    if (!model) H.problem('explain "' + id + '" has no <div class="model">');
    if (!box.querySelector(':scope > .ask')) H.problem('explain "' + id + '" has no <p class="ask">');
    box.classList.add('lesson-box');
    kicker(box, 'Explain why', 'not graded · about two minutes');
    var rec = stored(id) || { text: '', shown: false };
    var area = el('textarea.explain-text', { rows: 4, 'aria-label': 'Your explanation', placeholder: 'In your own words. Two or three sentences are enough.' });
    area.value = rec.text || '';
    var timer = null;
    area.addEventListener('input', function () {
      rec.text = area.value;
      clearTimeout(timer);
      timer = setTimeout(function () { store(id, rec); }, 400);
    });
    var ui = el('div.explain-ui');
    var compare = button('btn.btn-primary', 'Compare with a model explanation', function () { rec.text = area.value; rec.shown = true; store(id, rec); open(); });
    ui.appendChild(compare);
    box.insertBefore(area, model || null);
    box.insertBefore(ui, model || null);
    function open() {
      ui.hidden = true;
      if (!model) return;
      model.hidden = false;
      if (!model.querySelector('.rcard-label')) {
        model.insertBefore(el('span.rcard-label', 'A model explanation'), model.firstChild);
        model.appendChild(el('p.explain-hint', area.value.trim() ? 'Compare the two. What did yours leave out, and what did it say that the model does not?' : 'You did not write one. Reading an explanation is weaker than producing it: try the next one before you look.'));
      }
    }
    if (model) model.hidden = true;
    if (rec.shown) open();
  }

  // ---- days studied this month -------------------------------------------------------------------------
  // A record, not a streak: gaps are shown as plain empty days and nothing is lost by one
  // (research/learning-science.md, decision 15).
  function calendar() {
    var t = H.srs.today(), on = {};
    H.srs.days().forEach(function (d) { on[d] = true; });
    var now = new Date(t * 86400000);   // day number -> a UTC date with the local calendar day
    var y = now.getUTCFullYear(), mo = now.getUTCMonth();
    var firstDay = Math.floor(Date.UTC(y, mo, 1) / 86400000), n = new Date(Date.UTC(y, mo + 1, 0)).getUTCDate();
    var lead = (new Date(Date.UTC(y, mo, 1)).getUTCDay() + 6) % 7;   // Monday first
    var grid = el('div.cal-grid', { role: 'img' }), count = 0, i;
    ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach(function (d) { grid.appendChild(el('span.cal-head', d)); });
    for (i = 0; i < lead; i++) grid.appendChild(el('span.cal-pad'));
    for (i = 0; i < n; i++) {
      var day = firstDay + i, studied = !!on[day];
      if (studied) count++;
      grid.appendChild(el('span.cal-day', { 'data-on': studied ? 'yes' : null, 'data-today': day === t ? 'yes' : null, 'data-future': day > t ? 'yes' : null }, String(i + 1)));
    }
    var month = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][mo];
    var label = count ? 'Studied on ' + count + (count === 1 ? ' day' : ' days') + ' in ' + month : 'No study days yet in ' + month;
    grid.setAttribute('aria-label', label);
    return el('div.cal', el('p.cal-title', label), grid);
  }

  function enhance(scope) {
    scope = scope || document;
    scope.querySelectorAll('.recall[data-prompt]').forEach(setupRecall);
    scope.querySelectorAll('ol.worked').forEach(setupWorked);
    scope.querySelectorAll('.practice').forEach(setupPractice);
    scope.querySelectorAll('.explain').forEach(setupExplain);
    scope.querySelectorAll('.predict').forEach(setupPredict);
    paintEchoes();
  }
  var baseEnhance = H.enhance;
  H.enhance = function (scope) { baseEnhance(scope); enhance(scope); };

  H.lesson = {
    rich: rich, inDays: inDays, card: card, run: run, summaryView: summaryView, calendar: calendar, enhance: enhance,
    // For a prediction made inside a figure (data-input="figure"): the figure's script calls
    // propose() when the reader has placed a guess; the reader then locks it in.
    propose: function (id, label, value, correct) { if (predicts[id]) predicts[id].propose(label, value, correct); },
    // The stored prediction of this page, or null: {label, value, correct, skipped}
    predicted: function (id) { return stored(id); }
  };
})();
