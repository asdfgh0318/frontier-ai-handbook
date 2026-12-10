/* Frontier AI Handbook: review.js
 * The review page (review.html): the prompts that are due, one per screen, from every track
 * mixed together. Review comes first in a session; a block is capped so that it has an end.
 *
 *   review.html                all due prompts, the most overdue first, in blocks of 12
 *   review.html?nodes=a,b      the prompts already met for these concepts (a prerequisite brush-up)
 *
 * The rule itself lives in core.js (HANDBOOK.srs); the card and the runner in lesson.js.
 * Why it works this way: research/learning-science.md, sections 4.2 and 5.
 */
(function () {
  'use strict';
  var H = window.HANDBOOK, el = H.el, L = H.lesson;

  function plural(n, word) { return n + ' ' + word + (n === 1 ? '' : 's'); }
  function readingLink(primary) {
    var last = H.readJSON('last', null);
    var cont = last && H.chapterByPath(last.path) && !H.chapterState(last.path).done ? last : null;
    var next = cont ? null : H.nextChapter(last && last.track);
    if (cont) return el('a.btn' + (primary ? '.btn-primary' : ''), { href: H.url(cont.path + '#resume'), 'data-track': cont.track }, 'Continue: ' + cont.title);
    if (next) return el('a.btn' + (primary ? '.btn-primary' : ''), { href: H.url(next.chapter.path), 'data-track': next.chapter.track }, 'Next lesson: ' + next.chapter.title);
    return null;
  }
  function nextLine() {
    var n = H.srs.next();
    return n ? 'Next review: ' + L.inDays(n.inDays) + ' (' + plural(n.count, 'prompt') + ').' : null;
  }

  function init() {
    var host = document.getElementById('review');
    if (!host) return;
    H.topbar({ page: 'review' });
    var m = /[?&]nodes=([^&#]+)/.exec(location.search);
    var nodeIds = m ? m[1].split(',').map(decodeURIComponent).filter(function (id) { return H.nodes[id]; }) : null;

    function pool() {
      if (!nodeIds) return null;
      var ids = [];
      nodeIds.forEach(function (n) { H.promptsOf(n).forEach(function (p) { if (H.srs.get(p.id)) ids.push(p.id); }); });
      return ids;
    }
    function screen(title, lines, actions, extra) {
      host.textContent = '';
      host.appendChild(el('div.review-screen',
        el('p.eyebrow', nodeIds ? 'Prerequisite review' : 'Review'),
        el('h1', title),
        lines.filter(Boolean).map(function (t) { return typeof t === 'string' ? el('p', t) : t; }),
        extra || null,
        el('div.review-screen-actions', actions.filter(Boolean)),
        L.calendar()));
    }
    function start(first) {
      var among = pool(), ids;
      if (among && first) {
        // a brush-up asks for everything already met about these concepts, due or not
        ids = among.slice().sort(function (a, b) { return H.srs.get(a)[2] - H.srs.get(b)[2]; }).slice(0, H.srs.BLOCK);
        ids.sort(function () { return Math.random() - 0.5; });
      } else ids = H.srs.block(among);
      var waiting = H.srs.due(among).length;
      if (!ids.length) return idle();
      host.textContent = '';
      if (waiting > ids.length) host.appendChild(el('p.review-backlog', waiting + ' due. Now: the ' + ids.length + ' oldest. The rest can wait; nothing is marked down for being late.'));
      var stage = el('div.review-stage');
      host.appendChild(stage);
      document.body.classList.add('is-reviewing');
      L.run(stage, ids, { keys: true, onDone: done });
    }
    function done(summary) {
      document.body.classList.remove('is-reviewing');
      var left = H.srs.due(pool()).length;
      var more = left ? el('button.btn', { type: 'button' }, 'Another ' + Math.min(left, H.srs.BLOCK)) : null;
      if (more) more.addEventListener('click', function () { start(false); });
      screen('Block done', [
        left ? plural(left, 'more prompt') + (left === 1 ? ' is' : ' are') + ' due. Stopping here is fine: they keep.' : 'Nothing else is due.',
        nextLine()
      ], [readingLink(!left), more, el('a.btn', { href: H.mapUrl() }, 'Home')], L.summaryView(summary));
    }
    function idle() {
      var met = H.srs.met().length;
      if (nodeIds && !pool().length) {
        screen('Nothing to review here yet', ['You have not answered any prompts for these concepts. They enter the queue when you answer them in their chapters.'],
          [el('a.btn.btn-primary', { href: H.nodes[nodeIds[0]] && H.nodes[nodeIds[0]].chapter ? H.url(H.nodes[nodeIds[0]].chapter) : H.mapUrl() }, 'Open the chapter'), el('a.btn', { href: H.mapUrl() }, 'Home')]);
      } else if (!met) {
        screen('Your review queue is empty', [
          'Prompts enter the queue as you answer them inside the chapters. Each one then comes back here after 5 days, and at longer gaps each time you remember it.',
          el('p', el('a', { href: H.url('learn.html') }, 'How to learn with this handbook'), ' explains why.')
        ], [readingLink(true), el('a.btn', { href: H.mapUrl() }, 'Home')]);
      } else {
        screen('Nothing is due', [
          'You have ' + plural(met, 'prompt') + ' in the queue and none of them is due today. Reviewing early would not move anything up: the gap is what does the work.',
          nextLine()
        ], [readingLink(true), el('a.btn', { href: H.mapUrl() }, 'Home')]);
      }
    }
    start(true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
