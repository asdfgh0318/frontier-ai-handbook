/* Frontier AI Handbook: map.js
 * The knowledge map on index.html. Reads every node registered through
 * HANDBOOK.register() and draws them as a layered graph: one lane per track,
 * one column per prerequisite depth. Each box shows what is known about the
 * reader's memory of that concept (HANDBOOK.status / HANDBOOK.memory in core.js):
 * evidence from spaced recall is drawn solid, a self-declared "I already know
 * this" is drawn dashed.
 */
(function () {
  'use strict';
  var H = window.HANDBOOK, el = H.el;
  var SVGNS = 'http://www.w3.org/2000/svg';
  var W = 188, NH = 36, GX = 64, GY = 12, LANE_PAD = 16, LANE_GAP = 14, LABEL_H = 22, PAD = 16;

  function s(tag, attrs, parent) {
    var e = document.createElementNS(SVGNS, tag);
    for (var k in attrs || {}) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  // ---- demo data: index.html?demo=150 fills the map with synthetic nodes for layout testing ----
  function demoData(count) {
    var seed = 7;
    function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
    var per = Math.max(1, Math.round(count / H.TRACKS.length)), all = [];
    H.TRACKS.forEach(function (t, ti) {
      var mine = [], list = [];
      for (var i = 0; i < per; i++) {
        var id = t.id + '.demo-' + (i + 1), prereqs = [];
        if (mine.length && rnd() < 0.9) prereqs.push(mine[Math.max(0, mine.length - 1 - Math.floor(rnd() * 4))]);
        if (mine.length > 3 && rnd() < 0.3) prereqs.push(mine[Math.floor(rnd() * mine.length)]);
        if (ti > 0 && rnd() < 0.3) prereqs.push(all[Math.floor(rnd() * all.length)]);
        list.push({
          id: id, title: 'Demo concept ' + (i + 1) + ' of ' + t.title.toLowerCase(), prereqs: prereqs.filter(function (p, k, a) { return a.indexOf(p) === k; }),
          summary: 'Synthetic node, generated to test the map layout. It is not handbook content.',
          chapter: '', videos: [], repos: []
        });
        mine.push(id);
      }
      all = all.concat(mine);
      H.register({ track: t.id, nodes: list });
    });
  }

  // ---- graph ---------------------------------------------------------------------------------
  var nodes, byId, dependents, depth;
  function buildGraph() {
    nodes = H.nodeList; byId = H.nodes; dependents = {}; depth = {};
    nodes.forEach(function (n) { dependents[n.id] = []; });
    nodes.forEach(function (n) {
      n.prereqs.forEach(function (p) { if (byId[p]) dependents[p].push(n.id); });
    });
    var visiting = {};
    function d(id) {
      if (depth[id] != null) return depth[id];
      if (visiting[id]) { H.problem('prerequisite cycle through "' + id + '"'); return 0; }
      visiting[id] = true;
      var best = 0;
      byId[id].prereqs.forEach(function (p) { if (byId[p]) best = Math.max(best, d(p) + 1); });
      visiting[id] = false;
      return (depth[id] = best);
    }
    nodes.forEach(function (n) { d(n.id); });
  }
  function closure(id, edges) {
    var seen = {}, stack = [id];
    while (stack.length) {
      var cur = stack.pop();
      edges(cur).forEach(function (x) { if (byId[x] && !seen[x]) { seen[x] = true; stack.push(x); } });
    }
    return seen;
  }

  // ---- state -----------------------------------------------------------------------------------
  var state = { sel: null, q: '', onlyNext: false, hidden: {}, view: 'graph' };
  var pos = {}, lanes = [], size = { w: 0, h: 0 };
  var view = { k: 1, x: 0, y: 0 };
  var dom = {};

  function layout() {
    pos = {}; lanes = [];
    var y = PAD, maxDepth = 0;
    H.TRACKS.forEach(function (t) {
      if (state.hidden[t.id]) return;
      var mine = nodes.filter(function (n) { return n.track === t.id; });
      if (!mine.length) return;
      var cells = {}, rows = 1;
      mine.forEach(function (n) { (cells[depth[n.id]] = cells[depth[n.id]] || []).push(n); });
      Object.keys(cells).forEach(function (k) { rows = Math.max(rows, cells[k].length); maxDepth = Math.max(maxDepth, +k); });
      var laneH = LABEL_H + LANE_PAD * 2 + rows * NH + (rows - 1) * GY;
      var row = {};
      Object.keys(cells).map(Number).sort(function (a, b) { return a - b; }).forEach(function (dp) {
        var cell = cells[dp];
        // order a column by where its prerequisites sit, to keep edges short
        var key = {};
        cell.forEach(function (n, i) {
          var sum = 0, cnt = 0;
          n.prereqs.forEach(function (p) { if (row[p] != null) { sum += row[p]; cnt++; } });
          key[n.id] = cnt ? sum / cnt : (rows - 1) / 2 + i * 1e-3;
        });
        cell.sort(function (a, b) { return key[a.id] - key[b.id]; });
        var off = (rows - cell.length) / 2;
        cell.forEach(function (n, i) {
          row[n.id] = off + i;
          pos[n.id] = { x: PAD + 12 + dp * (W + GX), y: y + LABEL_H + LANE_PAD + (off + i) * (NH + GY) };
        });
      });
      lanes.push({ track: t, y: y, h: laneH });
      y += laneH + LANE_GAP;
    });
    size.w = PAD * 2 + 24 + (maxDepth + 1) * W + maxDepth * GX;
    size.h = Math.max(y - LANE_GAP + PAD, 120);
  }

  function truncate(text, maxWidth) {
    if (!text.getComputedTextLength || text.getComputedTextLength() === 0) {
      var str = text.textContent; if (str.length > 24) text.textContent = str.slice(0, 23) + '…';
      return;
    }
    var full = text.textContent, n = full.length;
    while (n > 4 && text.getComputedTextLength() > maxWidth) { n--; text.textContent = full.slice(0, n).replace(/\s+$/, '') + '…'; }
  }

  function render() {
    var vp = dom.viewport;
    while (vp.firstChild) vp.removeChild(vp.firstChild);
    dom.nodeEls = {}; dom.edgeEls = [];
    var gl = s('g', { class: 'lanes' }, vp), ge = s('g', { class: 'edges' }, vp), gn = s('g', { class: 'mnodes' }, vp);
    lanes.forEach(function (l) {
      s('rect', { class: 'lane', 'data-track': l.track.id, x: PAD, y: l.y, width: size.w - PAD * 2, height: l.h, rx: 12 }, gl);
      var t = s('text', { class: 'lane-label', 'data-track': l.track.id, x: PAD + 12, y: l.y + 17 }, gl);
      t.textContent = l.track.title;
    });
    nodes.forEach(function (n) {
      var b = pos[n.id]; if (!b) return;
      n.prereqs.forEach(function (p) {
        var a = pos[p]; if (!a) return;
        var x1 = a.x + W, y1 = a.y + NH / 2, x2 = b.x, y2 = b.y + NH / 2, dx = Math.max(24, (x2 - x1) * 0.5);
        var path = s('path', { class: 'edge', d: 'M' + x1 + ',' + y1 + ' C' + (x1 + dx) + ',' + y1 + ' ' + (x2 - dx) + ',' + y2 + ' ' + x2 + ',' + y2 }, ge);
        dom.edgeEls.push({ el: path, from: p, to: n.id });
      });
    });
    nodes.forEach(function (n) {
      var b = pos[n.id]; if (!b) return;
      var g = s('g', { class: 'mnode', 'data-id': n.id, 'data-track': n.track, transform: 'translate(' + b.x + ',' + b.y + ')', tabindex: 0, role: 'button' }, gn);
      s('rect', { class: 'mnode-box', width: W, height: NH, rx: 9 }, g);
      var text = s('text', { class: 'mnode-title', x: 12, y: NH / 2 + 4.5 }, g);
      text.textContent = n.title;
      s('text', { class: 'mnode-mark', x: W - 12, y: NH / 2 + 4.5, 'text-anchor': 'end' }, g);
      var title = s('title', null, g); title.textContent = n.title;
      truncate(text, W - 52);
      dom.nodeEls[n.id] = g;
    });
    paint();
  }

  // the short mark at the right edge of a box and in lists
  function mark(st, mem) {
    return st === 'recalled' ? mem.level + '/5' : st === 'read' ? '0/5' : st === 'known' ? '(✓)' : st === 'started' ? '…' : st === 'next' ? '●' : '';
  }

  // update classes and labels without touching the layout
  function paint() {
    var q = state.q.trim().toLowerCase();
    var anc = state.sel ? closure(state.sel, function (id) { return byId[id].prereqs; }) : {};
    var kids = {};
    if (state.sel) dependents[state.sel].forEach(function (id) { kids[id] = true; });
    var hits = 0;
    nodes.forEach(function (n) {
      var g = dom.nodeEls[n.id]; if (!g) return;
      var st = H.status(n.id);
      g.setAttribute('data-status', st);
      var mem = H.memory(n.id);
      g.setAttribute('aria-label', n.title + ' (' + H.statusText(n.id) + (mem.due ? ', review due' : '') + ')');
      g.querySelector('.mnode-mark').textContent = mark(st, mem);
      g.classList.toggle('is-due', mem.due > 0);
      var match = !q || (n.title + ' ' + n.id + ' ' + n.summary).toLowerCase().indexOf(q) >= 0;
      if (q && match) hits++;
      var dim = !match || (state.onlyNext && st !== 'next') ||
        (state.sel && n.id !== state.sel && !anc[n.id] && !kids[n.id]);
      g.classList.toggle('is-dim', !!dim);
      g.classList.toggle('is-selected', n.id === state.sel);
      g.classList.toggle('is-hit', !!q && match);
    });
    dom.edgeEls.forEach(function (e) {
      var on = state.sel && ((e.to === state.sel || anc[e.to]) && (anc[e.from]) || e.from === state.sel && kids[e.to]);
      e.el.classList.toggle('is-on', !!on);
      e.el.classList.toggle('is-dim', !!(state.sel && !on) || (!state.sel && state.onlyNext));
      e.el.setAttribute('data-track', byId[e.from].track);
    });
    dom.count.textContent = q ? hits + (hits === 1 ? ' match' : ' matches') : '';
    paintChips(); paintPanel(); paintList(); paintTracks(); paintOverall();
  }

  // ---- pan / zoom -----------------------------------------------------------------------------------
  function applyView() {
    dom.viewport.setAttribute('transform', 'translate(' + view.x.toFixed(1) + ',' + view.y.toFixed(1) + ') scale(' + view.k.toFixed(4) + ')');
  }
  function box() { return dom.svg.getBoundingClientRect(); }
  // fit(): the readable default, at least 85% scale, starting at the top-left corner.
  // fit(true): the whole map in view, however small.
  function fit(whole) {
    var r = box(); if (!r.width) return;
    var all = Math.min(r.width / size.w, r.height / size.h);
    view.k = whole === true ? Math.max(0.15, Math.min(1, all)) : Math.max(0.85, Math.min(1, all));
    view.x = size.w * view.k < r.width ? (r.width - size.w * view.k) / 2 : 0;
    view.y = size.h * view.k < r.height ? (r.height - size.h * view.k) / 2 : 0;
    applyView();
  }
  function zoomAt(px, py, factor) {
    var k = Math.max(0.2, Math.min(2.5, view.k * factor));
    view.x = px - (px - view.x) * (k / view.k); view.y = py - (py - view.y) * (k / view.k); view.k = k;
    applyView();
  }
  function centerOn(id) {
    var p = pos[id], r = box(); if (!p || !r.width) return;
    if (view.k < 0.7) view.k = 0.9;
    view.x = r.width / 2 - (p.x + W / 2) * view.k; view.y = r.height / 2 - (p.y + NH / 2) * view.k;
    applyView();
  }
  function bindPanZoom() {
    var svg = dom.svg, pts = {}, downTarget = null, travel = 0, pinch = 0;
    svg.addEventListener('wheel', function (e) {
      e.preventDefault();
      var r = box();
      zoomAt(e.clientX - r.left, e.clientY - r.top, Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0016)));
    }, { passive: false });
    svg.addEventListener('pointerdown', function (e) {
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (Object.keys(pts).length === 1) { downTarget = e.target; travel = 0; }
      pinch = 0;
    });
    svg.addEventListener('pointermove', function (e) {
      var p = pts[e.pointerId]; if (!p) return;
      var ids = Object.keys(pts);
      if (ids.length === 1) {
        var dx = e.clientX - p.x, dy = e.clientY - p.y;
        travel += Math.abs(dx) + Math.abs(dy);
        if (travel > 5) {
          if (!svg.hasPointerCapture(e.pointerId)) svg.setPointerCapture(e.pointerId);
          svg.classList.add('is-panning');
          view.x += dx; view.y += dy; applyView();
        }
        p.x = e.clientX; p.y = e.clientY;
      } else if (ids.length === 2) {
        p.x = e.clientX; p.y = e.clientY;
        var a = pts[ids[0]], b = pts[ids[1]], dist = Math.hypot(a.x - b.x, a.y - b.y), r = box();
        if (pinch) zoomAt((a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top, dist / pinch);
        pinch = dist; travel = 99;
      }
    });
    function up(e) {
      if (!pts[e.pointerId]) return;
      delete pts[e.pointerId];
      svg.classList.remove('is-panning');
      if (Object.keys(pts).length === 0 && travel <= 5 && e.type === 'pointerup') {
        var g = downTarget && downTarget.closest ? downTarget.closest('.mnode') : null;
        select(g ? g.getAttribute('data-id') : null);
      }
      pinch = 0;
    }
    svg.addEventListener('pointerup', up);
    svg.addEventListener('pointercancel', up);
    svg.addEventListener('keydown', function (e) {
      var g = e.target.closest && e.target.closest('.mnode');
      if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); select(g.getAttribute('data-id')); }
      if (e.key === 'Escape') select(null);
    });
  }

  // ---- selection, hash ----------------------------------------------------------------------------------
  function select(id, center) {
    state.sel = id && byId[id] ? id : null;
    if (state.sel && byId[state.sel] && state.hidden[byId[state.sel].track]) { state.hidden[byId[state.sel].track] = false; relayout(); }
    try { history.replaceState(null, '', state.sel ? '#node=' + encodeURIComponent(state.sel) : location.pathname + location.search); } catch (e) { /* file:// in some browsers */ }
    paint();
    if (center && state.sel) centerOn(state.sel);
  }
  function relayout() { layout(); render(); fit(); }
  function readHash() {
    var m = /node=([^&]+)/.exec(location.hash), t = /track=([a-z]+)/.exec(location.hash);
    if (t && H.track(t[1])) {
      H.TRACKS.forEach(function (tr) { state.hidden[tr.id] = tr.id !== t[1]; });
      relayout();
    }
    if (m) select(decodeURIComponent(m[1]), true);
  }

  // ---- toolbar ---------------------------------------------------------------------------------------------
  function buildToolbar(host) {
    dom.search = el('input.map-search', { type: 'search', placeholder: 'Search concepts…', 'aria-label': 'Search concepts' });
    dom.search.addEventListener('input', function () { state.q = dom.search.value; paint(); });
    dom.search.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      var q = state.q.trim().toLowerCase(); if (!q) return;
      var hit = nodes.filter(function (n) { return (n.title + ' ' + n.id + ' ' + n.summary).toLowerCase().indexOf(q) >= 0; })[0];
      if (hit) select(hit.id, true);
    });
    dom.count = el('span.map-count', { 'aria-live': 'polite' });
    dom.next = el('button.chip.chip-toggle', { type: 'button', 'aria-pressed': 'false', title: 'Dim everything except the concepts you have not started whose prerequisites you have read' }, '● What can I learn next');
    dom.next.addEventListener('click', function () {
      state.onlyNext = !state.onlyNext; dom.next.setAttribute('aria-pressed', String(state.onlyNext)); paint();
    });
    dom.viewBtn = el('button.chip.chip-toggle', { type: 'button', 'aria-pressed': 'false' }, 'List view');
    dom.viewBtn.addEventListener('click', function () {
      state.view = state.view === 'graph' ? 'list' : 'graph';
      dom.viewBtn.setAttribute('aria-pressed', String(state.view === 'list'));
      dom.app.setAttribute('data-view', state.view);
      if (state.view === 'graph') fit();
    });
    dom.chips = el('div.map-chips', { role: 'group', 'aria-label': 'Filter by track' });
    dom.chipEls = {};
    H.TRACKS.forEach(function (t) {
      var chip = el('button.chip.track-chip', { type: 'button', 'data-track': t.id, 'aria-pressed': 'true', title: 'Show or hide ' + t.title },
        el('span.chip-dot'), el('span.chip-name', t.title), el('span.chip-count'));
      chip.addEventListener('click', function (e) {
        if (e.shiftKey || e.altKey) H.TRACKS.forEach(function (o) { state.hidden[o.id] = o.id !== t.id; });
        else state.hidden[t.id] = !state.hidden[t.id];
        if (state.sel && state.hidden[byId[state.sel].track]) state.sel = null;
        relayout();
      });
      dom.chipEls[t.id] = chip; dom.chips.appendChild(chip);
    });
    host.appendChild(el('div.map-toolbar',
      el('div.map-toolbar-row', dom.search, dom.count, dom.next, dom.viewBtn),
      el('div.map-toolbar-row', dom.chips,
        el('span.map-legend', { 'aria-label': 'Legend' },
          el('span.legend-item', { 'data-status': 'recalled', title: 'Every prompt of the concept recalled after a gap. The number is the memory level: it rises with each successful review and falls with a miss.' }, '2/5 recalled after a gap'),
          el('span.legend-item', { 'data-status': 'read', title: 'Every prompt answered once in the text; the first review is still to come.' }, '0/5 read'),
          el('span.legend-item', { 'data-status': 'known', title: 'You ticked "I already know this". Nothing has been tested.' }, '(✓) said known'),
          el('span.legend-item', { 'data-status': 'next' }, '● ready'),
          el('span.legend-item', { 'data-status': 'due' }, 'review due')))
    ));
  }
  function paintChips() {
    H.TRACKS.forEach(function (t) {
      var p = H.progress(t.id), chip = dom.chipEls[t.id];
      chip.querySelector('.chip-count').textContent = p.done + '/' + p.total;
      chip.title = 'Show or hide ' + t.title + ': ' + p.done + ' of ' + p.total + ' concepts recalled after a gap';
      chip.setAttribute('aria-pressed', String(!state.hidden[t.id]));
      chip.disabled = p.total === 0;
    });
  }

  // ---- detail panel -----------------------------------------------------------------------------------------
  function nodeButton(id) {
    var n = byId[id];
    if (!n) return el('span.node.node-unknown', { title: 'Not on the map yet' }, id);
    var b = el('button.node' + (H.memory(id).due ? '.is-due' : ''), { type: 'button', 'data-track': n.track, 'data-status': H.status(id), title: H.statusText(id) + '. ' + n.summary }, n.title);
    b.addEventListener('click', function () { select(id, true); });
    return b;
  }
  function linkList(items, nameKey) {
    return el('ul.panel-links', items.map(function (it) {
      var extra = [it.by, it.minutes ? it.minutes + ' min' : null, it.note].filter(Boolean).join(' · ');
      return el('li', el('a', { href: it.url, target: '_blank', rel: 'noopener' }, it[nameKey] || it.title || it.name || it.url), extra ? el('span.panel-note', ' ' + extra) : null);
    }));
  }
  function paintPanel() {
    var panel = dom.panel; panel.textContent = '';
    var n = state.sel && byId[state.sel];
    dom.app.classList.toggle('has-selection', !!n);
    if (!n) {
      var p = H.progress();
      var ready = nodes.filter(function (x) { return H.status(x.id) === 'next'; });
      panel.appendChild(el('div.panel-empty',
        el('h2', 'Pick a concept'),
        el('p', 'Every box is one concept. An arrow runs from a prerequisite to the concept that needs it. Drag to pan, scroll or pinch to zoom, tap a box for its summary, chapter, videos and repositories.'),
        el('p', 'A box fills in when you have recalled the concept after a gap of days, not when you have read about it. The number is its memory level.'),
        p.total ? el('p', ready.length + (ready.length === 1 ? ' concept is' : ' concepts are') + ' ready for you now:') : el('p.panel-warn', 'No concepts are registered yet. Each track adds its own in data/map-<track>.js.'),
        el('div.node-row', ready.slice(0, 12).map(function (x) { return nodeButton(x.id); }))
      ));
      return;
    }
    var st = H.status(n.id), track = H.track(n.track), mem = H.memory(n.id);
    var missing = n.prereqs.filter(function (p) { return !byId[p]; });
    var known = el('input', { type: 'checkbox', id: 'panel-known' });
    known.checked = mem.known;
    known.addEventListener('change', function () { H.learned.set(n.id, known.checked); });
    var facts = [];
    if (mem.total) facts.push(mem.met + ' of ' + mem.total + (mem.total === 1 ? ' prompt' : ' prompts') + ' answered');
    if (mem.due) facts.push(mem.due + ' due for review now');
    else if (mem.nextDue != null) facts.push('next review ' + (mem.nextDue - H.srs.today() === 1 ? 'tomorrow' : 'in ' + (mem.nextDue - H.srs.today()) + ' days'));
    var close = el('button.icon-btn.panel-close', { type: 'button', 'aria-label': 'Close' }, '×');
    close.addEventListener('click', function () { select(null); });
    panel.setAttribute('data-track', n.track);
    panel.appendChild(el('div.panel-body',
      close,
      el('p.eyebrow', track.title),
      el('h2', n.title),
      el('p.panel-status', { 'data-status': st }, st === 'next' ? '● Ready: every prerequisite has been read' : st === 'locked' ? 'Needs prerequisites first (a recommendation, not a lock)' : H.statusText(n.id)),
      facts.length ? el('p.panel-note', facts.join(' · ')) : null,
      n.summary ? el('p.panel-summary', n.summary) : null,
      el('div.panel-actions',
        n.chapter ? el('a.btn.btn-primary', { href: H.url(n.chapter) }, 'Read the chapter →') : el('span.panel-note', 'No chapter yet'),
        mem.met ? el('a.btn', { href: H.reviewUrl([n.id]) }, 'Review it') : null),
      el('label.known-box', { 'for': 'panel-known', title: 'Only for something you knew before you came here. It is drawn dashed on the map because nothing has tested it.' }, known, ' I already know this'),
      n.prereqs.length ? [el('h3', 'Prerequisites'), el('div.node-row', n.prereqs.map(nodeButton))] : [el('h3', 'Prerequisites'), el('p.panel-note', 'None. You can start here.')],
      missing.length ? el('p.panel-warn', 'Not on the map yet: ' + missing.join(', ')) : null,
      dependents[n.id].length ? [el('h3', 'Unlocks'), el('div.node-row', dependents[n.id].map(nodeButton))] : null,
      n.videos.length ? [el('h3', 'Videos'), linkList(n.videos, 'title')] : null,
      n.repos.length ? [el('h3', 'Repositories'), linkList(n.repos, 'name')] : null,
      el('p.panel-id', n.id)
    ));
  }

  // ---- list view ------------------------------------------------------------------------------------------------
  function paintList() {
    var host = dom.list; host.textContent = '';
    var q = state.q.trim().toLowerCase();
    H.TRACKS.forEach(function (t) {
      if (state.hidden[t.id]) return;
      var mine = nodes.filter(function (n) {
        if (n.track !== t.id) return false;
        if (q && (n.title + ' ' + n.id + ' ' + n.summary).toLowerCase().indexOf(q) < 0) return false;
        return !state.onlyNext || H.status(n.id) === 'next';
      }).sort(function (a, b) { return depth[a.id] - depth[b.id]; });
      if (!mine.length) return;
      host.appendChild(el('section.list-track', { 'data-track': t.id },
        el('h3', t.title),
        el('ul', mine.map(function (n) {
          var st = H.status(n.id), mem = H.memory(n.id);
          var name = el('button.list-name', { type: 'button' }, n.title);
          name.addEventListener('click', function () { select(n.id); });
          return el('li', { 'data-status': st, 'class': n.id === state.sel ? 'is-selected' : null },
            el('span.mem', { 'data-status': st, title: H.statusText(n.id) }, mark(st, mem) || '·'), name,
            el('span.list-status', mem.due ? 'review due' : st === 'next' ? 'ready' : st === 'locked' ? 'needs ' + n.prereqs.filter(function (p) { return byId[p] && !H.satisfied(p); }).length : st === 'known' ? 'said known' : st),
            n.chapter ? el('a.list-link', { href: H.url(n.chapter) }, 'chapter') : null);
        }))
      ));
    });
    if (!host.firstChild) host.appendChild(el('p.panel-note', 'Nothing matches.'));
  }

  // ---- overall progress and track cards --------------------------------------------------------------------------
  function bar(p, track) {
    var pct = p.total ? Math.round(100 * p.done / p.total) : 0;
    return el('div.progress', { role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': p.total, 'aria-valuenow': p.done, 'data-track': track || null },
      el('span.progress-fill', { style: 'width:' + pct + '%' }));
  }
  function paintOverall() {
    if (!dom.overall) return;
    var p = H.progress();
    dom.overall.textContent = '';
    dom.overall.appendChild(el('span.overall-text', p.total ? p.done + ' of ' + p.total + ' concepts recalled after a gap' +
      (p.read ? ' · ' + p.read + ' read, first review pending' : '') + (p.known ? ' · ' + p.known + ' said known' : '') : 'No concepts registered yet'));
    dom.overall.appendChild(bar(p));
  }
  function paintTracks() {
    var host = dom.tracks; if (!host) return;
    host.textContent = '';
    H.TRACKS.forEach(function (t, i) {
      var p = H.progress(t.id), chs = H.chapters[t.id];
      host.appendChild(el('section.track-card', { 'data-track': t.id, id: 'track-' + t.id },
        el('p.eyebrow', 'Track ' + (i + 1)),
        el('h3', t.title),
        el('p.track-blurb', t.blurb),
        el('div.track-progress', { title: p.done + ' of ' + p.total + ' concepts recalled after a gap' }, bar(p, t.id), el('span', p.done + '/' + p.total)),
        chs.length ? el('ol.track-chapters', chs.map(function (c) {
          var cs = H.chapterState(c.path);
          return el('li', { 'data-done': cs.done ? 'yes' : null },
            el('a', { href: H.url(c.path) }, c.title),
            cs.total ? el('span.track-ch-count', { title: cs.met + ' of ' + cs.total + ' review prompts answered' }, cs.met + '/' + cs.total) : null);
        })) : el('p.panel-note', 'No chapters yet.')
      ));
    });
  }

  // ---- init ---------------------------------------------------------------------------------------------------------
  function init() {
    var host = document.getElementById('map-app'); if (!host) return;
    var demo = /[?&]demo=(\d+)/.exec(location.search);
    if (demo) {
      demoData(Math.min(600, +demo[1] || 150));
      host.parentNode.insertBefore(el('p.demo-banner', 'Demo data: these ' + H.nodeList.length + ' nodes are synthetic, generated to test the layout. Open index.html without ?demo to see the real map.'), host);
    }
    dom.app = host; host.setAttribute('data-view', 'graph');
    dom.overall = document.getElementById('overall');
    dom.tracks = document.getElementById('tracks');
    buildGraph();
    buildToolbar(host);
    dom.svg = s('svg', { class: 'map-svg', role: 'application', 'aria-label': 'Knowledge map: concepts and their prerequisites' });
    dom.viewport = s('g', { class: 'viewport' }, dom.svg);
    dom.list = el('div.map-list');
    dom.panel = el('aside.map-panel', { 'aria-live': 'polite' });
    var zoom = el('div.map-zoom',
      el('button.icon-btn', { type: 'button', 'aria-label': 'Zoom in', onclick: function () { var r = box(); zoomAt(r.width / 2, r.height / 2, 1.25); } }, '+'),
      el('button.icon-btn', { type: 'button', 'aria-label': 'Zoom out', onclick: function () { var r = box(); zoomAt(r.width / 2, r.height / 2, 0.8); } }, '−'),
      el('button.icon-btn', { type: 'button', 'aria-label': 'Fit the whole map', title: 'Fit the whole map', onclick: function () { fit(true); } }, '⤢'));
    var stage = el('div.map-stage', dom.svg, zoom, dom.list);
    host.appendChild(el('div.map-body', stage, dom.panel));
    layout(); render(); fit(); bindPanZoom();
    if (window.ResizeObserver) {
      var lastW = stage.clientWidth;
      new ResizeObserver(function () { var w = stage.clientWidth; if (Math.abs(w - lastW) > 40) { lastW = w; fit(); } }).observe(stage);
    }
    document.addEventListener('handbook:learned', paint);
    window.addEventListener('hashchange', readHash);
    readHash();
    if (window.matchMedia('(max-width: 720px)').matches && nodes.length > 40 && !state.sel) dom.viewBtn.click();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
