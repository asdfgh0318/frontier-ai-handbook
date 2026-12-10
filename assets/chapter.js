/* Frontier AI Handbook: chapter.js
 * Turns the plain chapter skeleton (see CONTRACT.md) into the full page:
 * top bar, sidebar with the track contents, prerequisites strip, section
 * anchors, the "mark as learned" control and prev/next links.
 * Everything is derived from the registrations in data/map-<track>.js.
 */
(function () {
  'use strict';
  var H = window.HANDBOOK, el = H.el;

  function slug(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
  }

  function init() {
    var article = document.querySelector('article.chapter');
    if (!article) return;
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

    // section anchors
    var used = {};
    article.querySelectorAll('h2, h3').forEach(function (hd) {
      if (hd.closest('.lab, .viz, .learned-box, .prereq-strip')) return;
      var id = hd.id || (hd.parentNode.tagName === 'SECTION' && hd.parentNode.id) || slug(hd.textContent);
      while (used[id]) id += '-2';
      used[id] = true;
      if (!hd.id && !(hd.parentNode.tagName === 'SECTION' && hd.parentNode.id === id)) hd.id = id;
      hd.appendChild(el('a.anchor', { href: '#' + id, 'aria-label': 'Link to this section' }, '#'));
      hd.setAttribute('data-anchor', id);
    });

    var myNodes = chapter ? H.chapterNodes(chapter.path) : [];
    var header = article.querySelector('header') || article.firstElementChild;

    // eyebrow: track and chapter number
    if (track && header) {
      var num = chapter ? 'Chapter ' + (chapter.index + 1) : 'Unregistered chapter';
      header.insertBefore(el('p.eyebrow', el('a', { href: H.root + 'index.html#track=' + trackId }, track.title), ' · ' + num), header.firstChild);
    }
    if (!chapter) {
      article.insertBefore(el('aside.callout.warn', el('p', 'This page is not registered. Add it to the chapters list in data/map-' + (trackId || '<track>') + '.js, otherwise it has no sidebar entry, no prerequisites and no "learned" control.')), header ? header.nextSibling : article.firstChild);
      H.problem('chapter page is not registered: ' + location.pathname);
    }

    // prerequisites strip: prerequisites of this chapter's concepts that are taught elsewhere
    var own = {};
    myNodes.forEach(function (n) { own[n.id] = true; });
    var pre = [];
    myNodes.forEach(function (n) { n.prereqs.forEach(function (p) { if (!own[p] && pre.indexOf(p) < 0) pre.push(p); }); });
    if (chapter) {
      var strip = el('aside.prereq-strip', { 'aria-label': 'Prerequisites' },
        el('span.strip-label', 'Before this chapter'),
        pre.length ? el('span.node-row', pre.map(function (id) { return H.nodeChip(id); }))
          : el('span.strip-none', 'Nothing. You can start here.'));
      header.parentNode.insertBefore(strip, header.nextSibling);
    }

    // "mark as learned" control, placed before the sources
    var learnedBox = null;
    if (myNodes.length) {
      learnedBox = el('section.learned-box', { 'aria-label': 'Mark as learned' });
      var sources = article.querySelector('section.sources');
      article.insertBefore(learnedBox, sources);
    } else if (chapter) H.problem('no map node points at ' + chapter.path + ' (set "chapter" on at least one node)');

    function paintLearned() {
      if (!learnedBox) return;
      learnedBox.textContent = '';
      var all = myNodes.every(function (n) { return H.learned.has(n.id); });
      var btn = el('button.btn' + (all ? '' : '.btn-primary'), { type: 'button' }, all ? '✓ All learned (undo)' : 'Mark the whole chapter as learned');
      btn.addEventListener('click', function () { H.learned.set(myNodes.map(function (n) { return n.id; }), !all); });
      learnedBox.appendChild(el('h2', 'What you should now know'));
      learnedBox.appendChild(el('p.learned-help', 'Tick a concept when you could explain it to someone else. Ticks are saved in this browser and unlock the next concepts on the map.'));
      learnedBox.appendChild(el('ul.learned-list', myNodes.map(function (n) {
        var cb = el('input', { type: 'checkbox', id: 'learned-' + n.id });
        cb.checked = H.learned.has(n.id);
        cb.addEventListener('change', function () { H.learned.set(n.id, cb.checked); });
        return el('li', cb, el('label', { 'for': 'learned-' + n.id }, el('strong', n.title), n.summary ? ' — ' + n.summary : ''),
          el('a.learned-map', { href: H.mapUrl(n.id), title: 'Show on the map' }, 'map'));
      })));
      learnedBox.appendChild(el('div.learned-actions', btn));
    }

    // sidebar
    function paintSidebar() {
      sidebar.textContent = '';
      if (!track) { sidebar.appendChild(el('a.side-map', { href: H.mapUrl() }, '← Knowledge map')); return; }
      var p = H.progress(trackId), pct = p.total ? Math.round(100 * p.done / p.total) : 0;
      sidebar.appendChild(el('a.side-map', { href: H.mapUrl() }, '← Knowledge map'));
      sidebar.appendChild(el('div.side-track',
        el('h2', track.title),
        el('div.track-progress', el('div.progress', el('span.progress-fill', { style: 'width:' + pct + '%' })), el('span', p.done + '/' + p.total))));
      sidebar.appendChild(el('ol.side-chapters', H.chapters[trackId].map(function (c) {
        var ns = H.chapterNodes(c.path), done = ns.length && ns.every(function (n) { return H.learned.has(n.id); });
        var current = chapter && c.path === chapter.path;
        var li = el('li', { 'aria-current': current ? 'page' : null, 'data-done': done ? 'yes' : null },
          el('a', { href: H.url(c.path) }, el('span.side-num', String(c.index + 1).padStart(2, '0')), el('span.side-title', c.title), done ? el('span.side-done', { title: 'Learned' }, '✓') : null));
        if (current) {
          var secs = [].slice.call(article.querySelectorAll('h2[data-anchor]'));
          if (secs.length) li.appendChild(el('ul.side-sections', secs.map(function (hd) {
            return el('li', el('a', { href: '#' + hd.getAttribute('data-anchor') }, hd.textContent.replace(/#$/, '')));
          })));
        }
        return li;
      })));
      sidebar.appendChild(el('div.side-other', el('h3', 'Other tracks'), el('ul', H.TRACKS.filter(function (t) { return t.id !== trackId; }).map(function (t) {
        var first = H.chapters[t.id][0];
        return el('li', { 'data-track': t.id }, el('a', { href: first ? H.url(first.path) : H.root + 'index.html#track=' + t.id }, t.title));
      }))));
    }
    sidebar.addEventListener('click', function (e) { if (e.target.closest('a')) drawer(false); });

    // prev / next
    if (chapter) {
      var list = H.chapters[trackId], prev = list[chapter.index - 1], next = list[chapter.index + 1];
      main.appendChild(el('nav.prevnext', { 'aria-label': 'Previous and next chapter' },
        prev ? el('a.prev', { href: H.url(prev.path) }, el('span.pn-label', '← Previous'), el('span.pn-title', prev.title))
          : el('a.prev', { href: H.mapUrl() }, el('span.pn-label', '← Back to'), el('span.pn-title', 'Knowledge map')),
        next ? el('a.next', { href: H.url(next.path) }, el('span.pn-label', 'Next →'), el('span.pn-title', next.title))
          : el('a.next', { href: H.mapUrl() }, el('span.pn-label', 'End of track →'), el('span.pn-title', 'Knowledge map'))));
    }
    main.appendChild(el('footer.page-foot', el('p', 'Where a chapter and its source disagree, the source wins: the retrieved passages are kept in research/' + (trackId || '<track>') + '.md. ',
      el('a', { href: H.root + 'index.html' }, 'Knowledge map'))));

    H.enhance(article);
    paintLearned(); paintSidebar();
    document.addEventListener('handbook:learned', function () { paintLearned(); paintSidebar(); });

    // the browser jumped to #hash before the layout was rebuilt: jump again
    if (location.hash.length > 1) {
      var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) target.scrollIntoView();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
