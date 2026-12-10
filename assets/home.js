/* Frontier AI Handbook: home.js
 * The top of index.html: today's session, and backup of the learning state.
 *
 * The home screen answers one question: "I have ten minutes, what do I do?"
 * Review comes first, then one section of reading, then a line saying when the
 * next review falls due. Labs are listed apart, because they need a computer.
 * Reasons: research/learning-science.md, section 4.2 and decision 15.
 */
(function () {
  'use strict';
  var H = window.HANDBOOK, el = H.el, L = H.lesson;
  function plural(n, word) { return n + ' ' + word + (n === 1 ? '' : 's'); }

  function paintToday(host) {
    host.textContent = '';
    var due = H.srs.due().length, met = H.srs.met().length, block = Math.min(due, H.srs.BLOCK);
    var last = H.readJSON('last', null);
    var lastChapter = last && H.chapterByPath(last.path);
    var cont = lastChapter && !H.chapterState(last.path).done ? last : null;
    var next = cont ? null : H.nextChapter(last && last.track);
    var items = [], minutes = 0, primaryUsed = false;
    function action(label, href, trackId) {
      var a = el('a.btn' + (primaryUsed ? '' : '.btn-primary') + '.plan-go', { href: href }, label);
      if (trackId) a.setAttribute('data-track', trackId);
      primaryUsed = true;
      return a;
    }

    if (due) {
      var mins = H.srs.minutes(block);
      minutes += mins;
      items.push(el('li.plan-item', { 'data-kind': 'review' },
        el('div.plan-text', el('strong', 'Review'),
          el('span.plan-detail', due > block ? due + ' due. Today: the ' + block + ' oldest · about ' + mins + ' min' : plural(due, 'prompt') + ' due · about ' + mins + ' min')),
        action('Start review', H.reviewUrl())));
    }
    if (cont) {
      var per = lastChapter.minutes && last.segs > 1 ? Math.max(1, Math.round(lastChapter.minutes / (last.segs - 1))) : 0;
      minutes += per;
      items.push(el('li.plan-item', { 'data-kind': 'read', 'data-track': last.track },
        el('div.plan-text', el('strong', 'Continue'),
          el('span.plan-title', last.title),
          el('span.plan-detail', 'section ' + ((last.seg || 0) + 1) + ' of ' + last.segs + (last.segTitle ? ': ' + last.segTitle : '') + (per ? ' · about ' + per + ' min a section' : ''))),
        action('Continue', H.url(last.path + '#resume'), last.track)));
    } else if (next) {
      var c = next.chapter, pre = H.chapterPrereqs(c.path).filter(function (id) { return H.nodes[id] && !H.satisfied(id); });
      items.push(el('li.plan-item', { 'data-kind': 'read', 'data-track': c.track },
        el('div.plan-text', el('strong', met || last ? 'Next lesson' : 'Start here'),
          el('span.plan-title', c.title),
          el('span.plan-detail', H.track(c.track).title + (c.minutes ? ' · ' + c.minutes + ' min, in sections' : '') +
            (!H.chapterPrereqs(c.path).length ? ' · no prerequisites' : next.ready ? ' · prerequisites read' : ' · builds on ' + plural(pre.length, 'concept') + ' you have not read'))),
        action(met || last ? 'Open' : 'Start', H.url(c.path), c.track)));
    } else if (H.nodeList.length) {
      items.push(el('li.plan-item', { 'data-kind': 'read' },
        el('div.plan-text', el('strong', 'Every chapter is read'), el('span.plan-detail', 'What is left is review, at longer and longer gaps.'))));
    } else {
      items.push(el('li.plan-item', { 'data-kind': 'read' },
        el('div.plan-text', el('strong', 'No chapters yet'), el('span.plan-detail', 'The tracks are still being written. They appear here and on the map as they land.'))));
    }
    var n = H.srs.next();
    items.push(el('li.plan-item.plan-after', { 'data-kind': 'after' },
      el('div.plan-text', el('strong', 'Then stop'),
        el('span.plan-detail', n ? 'Next review ' + L.inDays(n.inDays) + ' (' + plural(n.count, 'prompt') + ').' :
          due ? 'Nothing further is scheduled yet.' : met ? 'Nothing is scheduled.' : 'Your review queue fills as you answer the prompts inside the chapters.'))));

    host.appendChild(el('div.today-head',
      el('p.eyebrow', 'Today'),
      el('p.today-time', minutes ? 'about ' + minutes + ' min' : !due && met ? 'no review due' : '')));
    host.appendChild(el('ol.plan', items));

    var side = el('div.today-side');
    side.appendChild(L.calendar());
    var labs = H.readJSON('labs.v1', {}), waiting = Object.keys(labs).filter(function (k) { return !labs[k].done && H.chapterByPath(labs[k].path); });
    if (waiting.length) {
      side.appendChild(el('details.labs-waiting',
        el('summary', 'Labs waiting: ' + waiting.length, el('span.plan-detail', ' for when you are at a computer')),
        el('ul', waiting.map(function (k) {
          var lab = labs[k];
          return el('li', el('a', { href: H.url(lab.path) }, lab.title), ' ',
            el('span.tier', { 'data-tier': lab.tier || 'unknown' }, H.TIERS[lab.tier] || 'Tier missing'), lab.time ? el('span.lab-time', ' ' + lab.time) : null);
        }))));
    }
    if (!met) {
      side.appendChild(el('p.today-first', 'New here? ', el('a', { href: H.url('learn.html') }, 'How to learn with this handbook'),
        ' takes five minutes and explains why the pages keep asking you questions.'));
    }
    host.appendChild(side);

    if (H.DEMO) {
      var off = +H.readJSON('dayOffset', 0) || 0;
      var jump = function (d) { return function () { H.writeJSON('dayOffset', d == null ? 0 : off + d); location.reload(); }; };
      var b1 = el('button.btn', { type: 'button' }, '+1 day'), b5 = el('button.btn', { type: 'button' }, '+5 days'), b0 = el('button.btn', { type: 'button' }, 'Back to today');
      b1.addEventListener('click', jump(1)); b5.addEventListener('click', jump(5)); b0.addEventListener('click', jump(null));
      host.appendChild(el('div.demo-banner.demo-clock', 'Demo mode: specimen chapter and prompts, with their own separate progress. Your real progress is not touched. ',
        'The demo clock is ' + (off ? off + (off === 1 ? ' day' : ' days') + ' ahead. ' : 'at today. '), b1, ' ', b5, ' ', b0));
    }
  }

  // ---- backup ----------------------------------------------------------------------------------------
  function buildBackup(host) {
    var status = el('p.backup-status', { 'aria-live': 'polite' });
    function say(text, bad) { status.textContent = text; status.setAttribute('data-result', bad ? 'no' : 'yes'); }
    var code = el('textarea.backup-code', { rows: 4, 'aria-label': 'Progress code', placeholder: 'Paste a progress code here to import it', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off' });
    var replace = el('input', { type: 'checkbox', id: 'backup-replace' });
    var file = el('input.backup-file', { type: 'file', accept: '.json,application/json', 'aria-label': 'Choose a backup file' });

    var save = el('button.btn', { type: 'button' }, 'Download a backup file');
    save.addEventListener('click', function () {
      var blob = new Blob([JSON.stringify(H.backup.dump(), null, 1)], { type: 'application/json' });
      var a = el('a', { href: URL.createObjectURL(blob), download: 'frontier-ai-handbook-progress-' + new Date().toISOString().slice(0, 10) + '.json' });
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
      say('Backup file saved to your downloads.');
    });
    var copy = el('button.btn', { type: 'button' }, 'Copy progress as a code');
    copy.addEventListener('click', function () {
      H.backup.encode(H.backup.dump()).then(function (text) {
        code.value = text;
        code.select();
        var ok = function () { say('Code copied (' + text.length + ' characters). Paste it into this box on the other device.'); };
        var manual = function () { say('The code is in the box below: select it and copy it.'); };
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, manual);
        else { try { if (document.execCommand('copy')) ok(); else manual(); } catch (e) { manual(); } }
      }, function () { say('Could not build the code. Use the backup file instead.', true); });
    });
    function restore(obj) {
      try {
        var r = H.backup.restore(obj, replace.checked ? 'replace' : 'merge');
        say((replace.checked ? 'Replaced. ' : 'Merged. ') + 'This device now has ' + plural(r.prompts, 'scheduled prompt') + ' and ' + plural(r.known, 'concept') + ' marked as known.');
        code.value = '';
      } catch (e) { say(e.message, true); }
    }
    var imp = el('button.btn.btn-primary', { type: 'button' }, 'Import the code');
    imp.addEventListener('click', function () {
      if (!code.value.trim()) { say('Paste a code into the box first, or choose a backup file.', true); return; }
      H.backup.decode(code.value).then(restore, function (e) { say(e.message, true); });
    });
    file.addEventListener('change', function () {
      var f = file.files && file.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        var obj = null;
        try { obj = JSON.parse(String(reader.result)); } catch (e) { say('That file is not a handbook backup.', true); return; }
        restore(obj);
        file.value = '';
      };
      reader.readAsText(f);
    });
    var reset = el('button.link-btn', { type: 'button' }, 'Erase all progress on this device');
    reset.addEventListener('click', function () {
      if (window.confirm('Erase the review schedule, the "already known" marks and the reading position on this device? Download a backup first if you might want them back.')) {
        H.backup.clear();
        say('Progress erased on this device.');
      }
    });
    host.appendChild(el('div.backup-body',
      el('p', 'Your progress lives in this browser only: the review schedule, what you marked as already known, your predictions and explanations, the days you studied. Clearing site data, or moving to another phone, loses it unless you carry it across.'),
      el('div.backup-row', save, copy),
      code,
      el('div.backup-row', imp, el('label.backup-pick', 'or choose a backup file ', file)),
      el('label.known-box', { 'for': 'backup-replace' }, replace, ' Replace this device\'s progress instead of merging (merging keeps, for each prompt, whichever copy was reviewed last)'),
      status,
      el('p', reset)));
  }

  function init() {
    H.topbar({ page: 'home' });
    var today = document.getElementById('today');
    if (today) {
      paintToday(today);
      document.addEventListener('handbook:learned', function () { paintToday(today); });
    }
    var backup = document.getElementById('backup-ui');
    if (backup) buildBackup(backup);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
