/* Frontier AI Handbook: chapter.js
 * Turns the plain chapter skeleton (see CONTRACT.md) into the full lesson page:
 * top bar, sidebar with the track contents, reading time and reading modes,
 * prerequisites strip with their memory state, a warm-up of prerequisite prompts,
 * the end matter (free recall of the chapter's ideas, the mixed check, what
 * happens next), one-section-at-a-time reading, and prev/next links.
 * Everything is derived from the registrations in data/map-<track>.js.
 *
 * The order of a lesson follows research/learning-science.md, section 4.1.
 */
(function () {
  'use strict';
  var H = window.HANDBOOK, el = H.el;

  function slug(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
  }
  function plural(n, word) { return n + ' ' + word + (n === 1 ? '' : 's'); }

  function init() {
    var article = document.querySelector('article.chapter');
    if (!article) return;
    if (!H.lesson) { H.problem('assets/lesson.js is not loaded: add it to the head, before chapter.js'); return; }
    var L = H.lesson;
    var chapter = H.currentChapter();
    var m = /chapters\/([a-z]+)\/[^/]+$/.exec(decodeURIComponent(location.pathname));
    var trackId = chapter ? chapter.track : (m && H.track(m[1]) ? m[1] : null);
    var track = trackId ? H.track(trackId) : null;
    if (trackId) document.documentElement.setAttribute('data-track', trackId);
    article.classList.add('prose');

    // layout: top bar, sidebar, main column
    var menu = el('button.icon-btn.menu-btn', { type: 'button', 'aria-label': 'Show the contents of this track', 'aria-expanded': 'false' }, '☰');
    H.topbar({ track: trackId, menuButton: menu });
    var sidebar = el('nav.sidebar', { 'aria-label': 'Track contents' });
    var main = el('main.chapter-main');
    var layout = el('div.layout', sidebar, main);
    article.parentNode.insertBefore(layout, article);
    main.appendChild(article);
    var scrim = el('div.scrim');
    document.body.appendChild(scrim);
    function drawer(open) {
      document.body.classList.toggle('drawer-open', open);
      menu.setAttribute('aria-expanded', String(open));
    }
    menu.addEventListener('click', function () { drawer(!document.body.classList.contains('drawer-open')); });
    scrim.addEventListener('click', function () { drawer(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') drawer(false); });

    // the reader's content sections: one idea each, and the unit of one-at-a-time reading
    var content = [].filter.call(article.children, function (c) {
      return c.tagName === 'SECTION' && !c.classList.contains('sources');
    });
    content.forEach(function (sec) { sec.classList.add('seg-content'); });

    // section anchors
    var used = {};
    article.querySelectorAll('h2, h3').forEach(function (hd) {
      if (hd.closest('.lab, .viz, .lesson-box, .recall, .predict, .practice, .explain')) return;
      var id = hd.id || (hd.parentNode.tagName === 'SECTION' && hd.parentNode.id) || slug(hd.textContent);
      while (used[id]) id += '-2';
      used[id] = true;
      if (!hd.id && !(hd.parentNode.tagName === 'SECTION' && hd.parentNode.id === id)) hd.id = id;
      hd.appendChild(el('a.anchor', { href: '#' + id, 'aria-label': 'Link to this section' }, '#'));
      hd.setAttribute('data-anchor', id);
    });

    var myNodes = chapter ? H.chapterNodes(chapter.path) : [];
    var myPrompts = chapter ? H.chapterPrompts(chapter.path) : [];
    var mine = {};
    myPrompts.forEach(function (p) { mine[p.id] = true; });
    var header = article.querySelector('header') || article.firstElementChild;

    // eyebrow: track and chapter number; then reading time and the two reading modes
    if (track && header) {
      var num = chapter ? 'Chapter ' + (chapter.index + 1) : 'Unregistered chapter';
      header.insertBefore(el('p.eyebrow', el('a', { href: H.url('index.html#track=' + trackId) }, track.title), ' · ' + num), header.firstChild);
    }
    if (!chapter) {
      article.insertBefore(el('aside.callout.warn', el('p', 'This page is not registered. Add it to the chapters list in data/map-' + (trackId || '<track>') + '.js, otherwise it has no sidebar entry, no prerequisites, no review prompts and no place on the map.')), header ? header.nextSibling : article.firstChild);
      H.problem('chapter page is not registered: ' + location.pathname);
    }
    var tiers = [];
    article.querySelectorAll('.lab[data-tier]').forEach(function (lab) {
      var t = H.TIERS[lab.getAttribute('data-tier')];
      if (t && tiers.indexOf(t) < 0) tiers.push(t);
    });
    var stepBtn = el('button.chip.chip-toggle', { type: 'button', 'aria-pressed': 'false', title: 'Show one section at a time, with a Next button. Good on a phone.' }, 'One section at a time');
    var quizBtn = el('button.chip.chip-toggle', { type: 'button', 'aria-pressed': 'false', title: 'For a second visit: hide the explanations and keep the questions.' }, 'Questions only');
    var meta = el('div.chapter-meta',
      el('span.chapter-facts', [
        chapter && chapter.minutes ? chapter.minutes + ' min' : null,
        content.length ? plural(content.length, 'section') : null,
        myPrompts.length ? plural(myPrompts.length, 'review prompt') : null,
        tiers.length ? 'labs: ' + tiers.join(', ') : null
      ].filter(Boolean).join(' · ')),
      el('span.read-modes', content.length > 1 ? stepBtn : null, quizBtn));
    if (header) header.appendChild(meta);

    // prerequisites strip: prerequisites of this chapter's concepts that are taught elsewhere,
    // each with its memory state. A weak prerequisite is a warning with a way to fix it, never a lock.
    var pre = chapter ? H.chapterPrereqs(chapter.path) : [];
    var strip = null, stripNote = el('p.strip-note');
    if (chapter) {
      strip = el('aside.prereq-strip', { 'aria-label': 'Prerequisites' },
        el('span.strip-label', 'Before this chapter'),
        pre.length ? el('span.node-row', pre.map(function (id) { return H.nodeChip(id); }))
          : el('span.strip-none', 'Nothing. You can start here.'),
        stripNote);
      header.parentNode.insertBefore(strip, header.nextSibling);
    }
    function paintStripNote() {
      stripNote.textContent = '';
      var unread = pre.filter(function (id) { return H.nodes[id] && !H.satisfied(id); });
      var due = [];
      pre.forEach(function (id) { due = due.concat(H.srs.due(H.promptsOf(id).map(function (p) { return p.id; }))); });
      if (due.length) {
        stripNote.appendChild(document.createTextNode(plural(due.length, 'prerequisite prompt') + (due.length === 1 ? ' is' : ' are') + ' due for review (about ' + H.srs.minutes(due.length) + ' min). '));
        stripNote.appendChild(el('a.btn', { href: H.reviewUrl(pre) }, 'Review them first'));
      } else if (unread.length) {
        stripNote.appendChild(document.createTextNode('Not read yet: ' + unread.map(function (id) { return H.nodes[id].title; }).join(', ') + '. You can read on, but this chapter builds on ' + (unread.length === 1 ? 'it' : 'them') + '.'));
      }
      stripNote.hidden = !stripNote.firstChild;
    }

    // warm-up: up to three prompts from the prerequisites, due ones first, otherwise the
    // ones seen longest ago. Spaced retrieval, placed where it also reloads what the chapter needs.
    if (chapter && pre.length) {
      var pool = [];
      pre.forEach(function (id) { H.promptsOf(id).forEach(function (p) { if (H.srs.get(p.id)) pool.push(p); }); });
      var t0 = H.srs.today();
      pool.sort(function (a, b) {
        var ra = H.srs.get(a.id), rb = H.srs.get(b.id), da = ra[2] <= t0 ? 0 : 1, dbb = rb[2] <= t0 ? 0 : 1;
        return da - dbb || ra[1] - rb[1];
      });
      pool = pool.slice(0, 3);
      if (pool.length) {
        var warm = el('div.warmup.lesson-box', { 'aria-label': 'Warm-up' },
          el('p.lesson-kicker', el('span', 'Warm-up'), el('span.lesson-note', plural(pool.length, 'prompt') + ' from what this chapter builds on')));
        pool.forEach(function (p) { warm.appendChild(L.card(p, { mode: 'inline', fresh: true }).root); });
        strip.parentNode.insertBefore(warm, strip.nextSibling);
      }
    }

    // ---- end matter: recall the chapter, the mixed check, what happens next ------------------------
    var sources = article.querySelector('section.sources');
    var recap = null, check = null, nextUp = el('p.next-up');
    if (myNodes.length) {
      recap = el('section.learned-box', { 'aria-label': 'What you should now know' });
      article.insertBefore(recap, sources);
    } else if (chapter) H.problem('no map node points at ' + chapter.path + ' (set "chapter" on at least one node)');
    if (myPrompts.length) {
      check = el('section.mixed-check.lesson-box', { id: 'mixed-check', 'aria-label': 'Mixed check' });
      article.insertBefore(check, sources);
    } else if (chapter) H.problem('no review prompts are registered for ' + chapter.path);

    var recapOpen = chapter ? H.chapterState(chapter.path).done : false;
    function paintRecap() {
      if (!recap) return;
      recap.textContent = '';
      recap.appendChild(el('h2', 'What you should now know'));
      if (!recapOpen) {
        recap.appendChild(el('p.learned-help', 'Before you look: this chapter taught ' + plural(myNodes.length, 'idea') + '. Name ' + (myNodes.length === 1 ? 'it' : 'them') + ', and say one sentence about each, in your head or out loud. Then compare.'));
        var show = el('button.btn.btn-primary', { type: 'button' }, 'I have tried. Show them');
        show.addEventListener('click', function () { recapOpen = true; paintRecap(); });
        recap.appendChild(el('div.learned-actions', show));
        return;
      }
      recap.appendChild(el('p.learned-help', 'A concept moves up a level each time you recall its prompts after a gap: 5 days, then 14, 30, 60 and 120. A miss moves it down one. The tick box is only for something you already knew before you came here; the map draws it differently.'));
      recap.appendChild(el('ul.learned-list', myNodes.map(function (n) {
        var st = H.status(n.id), mem = H.memory(n.id);
        var cb = el('input', { type: 'checkbox', id: 'known-' + n.id });
        cb.checked = mem.known;
        cb.addEventListener('change', function () { H.learned.set(n.id, cb.checked); });
        return el('li', { 'data-status': st },
          el('span.mem', { 'data-status': st, title: H.statusText(n.id) }, st === 'recalled' ? mem.level + '/5' : st === 'read' ? '0/5' : st === 'known' ? 'known' : st === 'started' ? mem.met + '/' + mem.total : 'new'),
          el('span.learned-text', el('strong', n.title), n.summary ? ' — ' + n.summary : '', ' ', el('a.learned-map', { href: H.mapUrl(n.id), title: 'Show on the map' }, 'map')),
          el('label.known-box', { 'for': 'known-' + n.id }, cb, ' I already know this'));
      })));
    }

    function checkIds() {
      var missed = Object.keys(H.srs.missed).filter(function (id) { return H.prompts[id]; });
      var rest = myPrompts.map(function (p) { return p.id; }).filter(function (id) { return missed.indexOf(id) < 0; });
      rest.sort(function () { return Math.random() - 0.5; });
      var t = H.srs.today(), preSet = {};
      pre.forEach(function (id) { preSet[id] = true; });
      var earlier = H.srs.met().filter(function (id) { return !mine[id] && missed.indexOf(id) < 0; });
      var rank = function (id) {
        var r = H.srs.get(id), p = H.prompts[id];
        return (r[2] <= t ? 0 : 4) + (preSet[p.node] ? 0 : p.track === trackId ? 1 : 2) + Math.random() * 0.9;
      };
      var ranks = {};
      earlier.forEach(function (id) { ranks[id] = rank(id); });
      earlier.sort(function (a, b) { return ranks[a] - ranks[b]; });
      earlier = earlier.slice(0, 3);
      var own = missed.concat(rest.slice(0, Math.max(0, (earlier.length ? 3 : 5) - missed.length)));
      var ids = own.concat(earlier);
      ids.sort(function () { return Math.random() - 0.5; });
      return { ids: ids, own: own.length, earlier: earlier.length };
    }
    function paintCheck(summary) {
      if (!check) return;
      check.textContent = '';
      check.appendChild(el('p.lesson-kicker', el('span', 'Mixed check'), el('span.lesson-note', 'closed book')));
      var st = H.chapterState(chapter.path);
      if (summary) {
        check.appendChild(el('h2', 'Check done'));
        check.appendChild(L.summaryView(summary));
      } else {
        check.appendChild(el('h2', 'Can you still tell them apart?'));
        var plan = checkIds();
        check.appendChild(el('p', plural(plan.ids.length, 'question') + ', in random order: ' + plan.own + ' from this chapter' +
          (plan.earlier ? ' and ' + plan.earlier + ' from earlier chapters.' : '.') + ' The chapter folds away while you answer. Anything you miss comes round again before the end.'));
        var go = el('button.btn.btn-primary', { type: 'button' }, 'Start the check');
        go.addEventListener('click', function () {
          var plan2 = checkIds();
          article.classList.add('is-checking');
          check.scrollIntoView({ block: 'start' });
          var host = el('div.check-run');
          check.textContent = '';
          check.appendChild(el('p.lesson-kicker', el('span', 'Mixed check'), el('span.lesson-note', 'closed book')));
          check.appendChild(host);
          L.run(host, plan2.ids, { onDone: function (s) { article.classList.remove('is-checking'); paintCheck(s); check.scrollIntoView({ block: 'start' }); } });
        });
        check.appendChild(el('div.learned-actions', go));
      }
      // what happens next
      nextUp.textContent = '';
      if (st.met < st.total) {
        var jump = el('button.link-btn', { type: 'button' }, 'Take me to the first one');
        jump.addEventListener('click', function () {
          var first = myPrompts.filter(function (p) { return !H.srs.get(p.id); })[0];
          var box = first && article.querySelector('.recall[data-prompt="' + first.id + '"]');
          if (box) { article.classList.remove('questions-only'); reveal(box); }
        });
        nextUp.appendChild(document.createTextNode('You have answered ' + st.met + ' of ' + st.total + ' recall prompts in this chapter. The others are still in the text, and a prompt you have not answered is not in your review queue. '));
        nextUp.appendChild(jump);
      } else {
        var first = null;
        myPrompts.forEach(function (p) { var r = H.srs.get(p.id); if (r && (first == null || r[2] < first)) first = r[2]; });
        nextUp.textContent = 'What happens next: these ' + plural(st.total, 'prompt') + ' come back for review ' + L.inDays(first - H.srs.today()) +
          ', about ' + H.srs.minutes(st.total) + ' min. The Review button at the top of every page shows when something is due.';
      }
      check.appendChild(nextUp);
    }

    // sidebar
    function paintSidebar() {
      sidebar.textContent = '';
      sidebar.appendChild(el('a.side-map', { href: H.mapUrl() }, '← Home and map'));
      if (!track) return;
      var p = H.progress(trackId), pct = p.total ? Math.round(100 * p.done / p.total) : 0;
      sidebar.appendChild(el('div.side-track',
        el('h2', track.title),
        el('div.track-progress', { title: p.done + ' of ' + p.total + ' concepts recalled after a gap' }, el('div.progress', el('span.progress-fill', { style: 'width:' + pct + '%' })), el('span', p.done + '/' + p.total))));
      sidebar.appendChild(el('ol.side-chapters', H.chapters[trackId].map(function (c) {
        var cs = H.chapterState(c.path);
        var current = chapter && c.path === chapter.path;
        var li = el('li', { 'aria-current': current ? 'page' : null, 'data-done': cs.done ? 'yes' : null },
          el('a', { href: H.url(c.path) }, el('span.side-num', String(c.index + 1).padStart(2, '0')), el('span.side-title', c.title),
            cs.done ? el('span.side-done', { title: cs.known ? 'Marked as already known' : 'Read: every prompt answered once' }, cs.known ? '(✓)' : '✓')
              : cs.met ? el('span.side-part', { title: cs.met + ' of ' + cs.total + ' prompts answered' }, cs.met + '/' + cs.total) : null));
        if (current) {
          var secs = [].slice.call(article.querySelectorAll('.seg-content > h2[data-anchor]'));
          if (secs.length) li.appendChild(el('ul.side-sections', secs.map(function (hd) {
            return el('li', el('a', { href: '#' + hd.getAttribute('data-anchor') }, hd.textContent.replace(/#$/, '')));
          })));
        }
        return li;
      })));
      sidebar.appendChild(el('div.side-other', el('h3', 'Other tracks'), el('ul', H.TRACKS.filter(function (t) { return t.id !== trackId; }).map(function (t) {
        var first = H.chapters[t.id][0];
        return el('li', { 'data-track': t.id }, el('a', { href: first ? H.url(first.path) : H.url('index.html#track=' + t.id) }, t.title));
      }))));
    }
    sidebar.addEventListener('click', function (e) { if (e.target.closest('a')) drawer(false); });

    // prev / next
    if (chapter) {
      var list = H.chapters[trackId], prev = list[chapter.index - 1], next = list[chapter.index + 1];
      main.appendChild(el('nav.prevnext', { 'aria-label': 'Previous and next chapter' },
        prev ? el('a.prev', { href: H.url(prev.path) }, el('span.pn-label', '← Previous'), el('span.pn-title', prev.title))
          : el('a.prev', { href: H.mapUrl() }, el('span.pn-label', '← Back to'), el('span.pn-title', 'Home and map')),
        next ? el('a.next', { href: H.url(next.path) }, el('span.pn-label', 'Next →'), el('span.pn-title', next.title))
          : el('a.next', { href: H.mapUrl() }, el('span.pn-label', 'End of track →'), el('span.pn-title', 'Home and map'))));
    }
    main.appendChild(el('footer.page-foot', el('p', 'Where a chapter and its source disagree, the source wins: the retrieved passages are kept in research/' + (trackId || '<track>') + '.md. ',
      el('a', { href: H.url('learn.html') }, 'How to learn with this handbook'), ' · ', el('a', { href: H.mapUrl() }, 'Home and map'))));

    H.enhance(article);   // code, labs, citations, node links, and every lesson component

    // ---- one section at a time ---------------------------------------------------------------------
    // Each direct child of the article belongs to a segment: everything up to and including the first
    // content section is segment 0, each further content section is one segment, and the end matter
    // (recall, mixed check, sources) is the last. Nothing is moved in the DOM; segments are only hidden.
    var segCount = content.length + 1, segTitles = [], current = 0, stepping = false;
    (function () {
      var k = 0, seenFirst = false;
      [].forEach.call(article.children, function (c) {
        if (c.classList.contains('seg-content')) { k = seenFirst ? k + 1 : 0; seenFirst = true; }
        else if (c === recap || c === check || c === sources) k = content.length;
        c.setAttribute('data-seg', k);
      });
      content.forEach(function (sec) {
        var hd = sec.querySelector('h2');
        segTitles.push(hd ? hd.textContent.replace(/#$/, '').trim() : 'Section');
      });
      segTitles.push('Wrap-up: recall and check');
    })();
    var backBtn = el('button.btn.seg-back', { type: 'button', 'aria-label': 'Previous section' }, '←');
    var fwdBtn = el('button.btn.btn-primary.seg-next', { type: 'button' });
    var segLabel = el('span.seg-label');
    var segNav = el('nav.seg-nav', { 'aria-label': 'Sections', hidden: true }, backBtn, segLabel, fwdBtn);
    main.appendChild(segNav);
    backBtn.addEventListener('click', function () { show(current - 1, true); });
    fwdBtn.addEventListener('click', function () { show(current + 1, true); });

    function show(k, toTop) {
      current = Math.max(0, Math.min(segCount - 1, k));
      [].forEach.call(article.children, function (c) {
        c.classList.toggle('seg-off', stepping && +c.getAttribute('data-seg') !== current);
      });
      main.classList.toggle('seg-mid', stepping && current < segCount - 1);
      segNav.hidden = !stepping;
      backBtn.disabled = current === 0;
      segLabel.textContent = (current + 1) + ' / ' + segCount;
      fwdBtn.hidden = current >= segCount - 1;
      fwdBtn.textContent = current < segCount - 1 ? 'Next: ' + segTitles[current + 1] : '';
      if (toTop && stepping) {
        var top = current === 0 ? 0 : article.querySelector('[data-seg="' + current + '"]').getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo(0, Math.max(0, top));
      }
      savePosition();
    }
    function setStepping(on, remember) {
      stepping = on && content.length > 1;
      stepBtn.setAttribute('aria-pressed', String(stepping));
      article.classList.toggle('stepping', stepping);
      if (remember) H.writeJSON('mode', stepping ? 'step' : 'scroll');
      show(stepping ? current : 0, false);
    }
    // bring an element into view, switching segment first if it is in a hidden one
    function reveal(node) {
      var top = node;
      while (top && top.parentNode !== article) top = top.parentNode;
      if (top && stepping) show(+top.getAttribute('data-seg'), false);
      node.scrollIntoView({ block: 'start' });
    }
    function segInView() {
      var best = 0;
      content.forEach(function (sec, i) { if (sec.getBoundingClientRect().top < window.innerHeight * 0.4) best = i; });
      var end = recap || check || sources;
      if (end && end.getBoundingClientRect().top < window.innerHeight * 0.4) best = segCount - 1;
      return best;
    }
    stepBtn.addEventListener('click', function () {
      var at = stepping ? current : segInView();
      current = at;
      setStepping(!stepping, true);
      if (stepping) show(at, true); else { var target = article.querySelector('[data-seg="' + at + '"].seg-content, [data-seg="' + at + '"]'); if (at > 0 && target) target.scrollIntoView(); }
    });
    quizBtn.addEventListener('click', function () {
      var on = !article.classList.contains('questions-only');
      article.classList.toggle('questions-only', on);
      quizBtn.setAttribute('aria-pressed', String(on));
    });

    // ---- reading position: which chapter, which section, how far down -------------------------------
    var saveTimer = null;
    function savePosition() {
      if (!chapter) return;
      var span = document.documentElement.scrollHeight - window.innerHeight;
      var seg = stepping ? current : segInView();
      H.writeJSON('last', { path: chapter.path, title: chapter.title, track: chapter.track, seg: seg, segs: segCount, segTitle: segTitles[seg], y: span > 0 ? window.scrollY / span : 0, step: stepping });
    }
    window.addEventListener('scroll', function () { if (!saveTimer) saveTimer = setTimeout(function () { saveTimer = null; savePosition(); }, 400); }, { passive: true });

    function paintAll() { paintStripNote(); paintRecap(); paintSidebar(); }
    paintAll();
    paintCheck(null);
    document.addEventListener('handbook:learned', function () {
      paintAll();
      if (check && !article.classList.contains('is-checking') && !check.querySelector('.run-summary')) paintCheck(null);
    });

    var mode = H.readJSON('mode', null);
    var wantStep = mode ? mode === 'step' : window.matchMedia('(max-width: 720px)').matches;
    var last = H.readJSON('last', null);
    var hash = decodeURIComponent(location.hash.slice(1));
    if (hash === 'resume' && last && chapter && last.path === chapter.path) {
      current = Math.min(last.seg || 0, segCount - 1);
      setStepping(wantStep, false);
      if (stepping) show(current, true);
      else setTimeout(function () { window.scrollTo(0, last.y * (document.documentElement.scrollHeight - window.innerHeight)); }, 60);
    } else {
      setStepping(wantStep, false);
      // the browser jumped to #hash before the layout was rebuilt: jump again
      var target = hash ? document.getElementById(hash) : null;
      if (target) reveal(target);
    }
    window.addEventListener('hashchange', function () {
      var t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (t) reveal(t);
    });
    // a link to an anchor that is already in the address bar fires no hashchange
    layout.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a || !stepping) return;
      var t = document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
      if (t) { e.preventDefault(); reveal(t); try { history.replaceState(null, '', a.getAttribute('href')); } catch (err) { /* file:// */ } }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
