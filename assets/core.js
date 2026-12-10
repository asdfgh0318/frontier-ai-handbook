/* Frontier AI Handbook: core.js
 * Loaded first, in <head>, on every page. No dependencies, no build step.
 * Provides window.HANDBOOK: the registry of tracks, chapters and map nodes,
 * the "learned" store (localStorage), the theme, and the shared page
 * components (top bar, code copy buttons, lab cards, citations, node links).
 */
(function () {
  'use strict';

  var REPO = 'asdfgh0318/frontier-ai-handbook';
  var BRANCH = 'main';

  var TRACKS = [
    { id: 'foundations', title: 'Foundations', blurb: 'The maths and the mechanics: vectors, gradients, neural networks, attention, the transformer.' },
    { id: 'training', title: 'Training and architecture', blurb: 'How a good model is trained, and how an efficient one is designed.' },
    { id: 'compression', title: 'Compression', blurb: 'Making a large model small while keeping its quality: quantization, pruning, distillation.' },
    { id: 'inference', title: 'Hosting and inference', blurb: 'Serving a model: runtimes, kernels, batching, and running it as a service.' },
    { id: 'harness', title: 'Agent harnesses', blurb: 'The program around the model: tools, context, loops, evaluation.' },
    { id: 'compute', title: 'Compute', blurb: 'The hardware you can reach: a laptop CPU, Colab G4 and H100 GPUs, the v6e TPU.' }
  ];

  var TIERS = {
    'laptop-cpu': 'Laptop CPU',
    'colab-g4': 'Colab G4',
    'colab-h100': 'Colab H100',
    'colab-tpu-v6e': 'Colab TPU v6e'
  };

  // ---- root URL (works on file://, http.server and GitHub Pages) ----------
  var script = document.currentScript;
  var root = script ? script.src.replace(/assets\/core\.js(\?.*)?$/, '') : '';

  // favicon as a data URI, so no page needs an icon file (and file:// works)
  if (!document.querySelector('link[rel="icon"]')) {
    var icon = document.createElement('link');
    icon.rel = 'icon';
    icon.href = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect width="16" height="16" rx="4" fill="#257de0"/><path d="M4 11V5h5M4 8h4" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="11.5" cy="10.5" r="1.6" fill="#f2a600"/></svg>');
    document.head.appendChild(icon);
  }

  // ---- tiny DOM helper -----------------------------------------------------
  // el('a.cls', {href: '#'}, 'text', childNode, ...) ; text is never parsed as HTML.
  function el(spec, attrs) {
    var parts = spec.split('.');
    var node = document.createElement(parts[0] || 'div');
    if (parts.length > 1) node.className = parts.slice(1).join(' ');
    var i = 1;
    if (attrs && typeof attrs === 'object' && !(attrs instanceof Node) && !Array.isArray(attrs)) {
      for (var k in attrs) {
        var v = attrs[k];
        if (v == null || v === false) continue;
        if (k.slice(0, 2) === 'on' && typeof v === 'function') node.addEventListener(k.slice(2), v);
        else node.setAttribute(k, v === true ? '' : v);
      }
      i = 2;
    }
    for (; i < arguments.length; i++) append(node, arguments[i]);
    return node;
  }
  function append(node, child) {
    if (child == null || child === false) return;
    if (Array.isArray(child)) child.forEach(function (c) { append(node, c); });
    else node.appendChild(child instanceof Node ? child : document.createTextNode(String(child)));
  }

  // ---- registry ------------------------------------------------------------
  var nodes = {};        // id -> node
  var nodeList = [];     // registration order
  var chapters = {};     // track id -> [{path, title, track, index}]
  var problems = [];     // authoring problems, shown by tools/check.js and in the console
  TRACKS.forEach(function (t) { chapters[t.id] = []; });

  function problem(msg) {
    problems.push(msg);
    if (window.console) console.warn('[handbook] ' + msg);
  }
  function trackById(id) {
    for (var i = 0; i < TRACKS.length; i++) if (TRACKS[i].id === id) return TRACKS[i];
    return null;
  }

  function register(spec) {
    if (!spec || !trackById(spec.track)) { problem('register(): unknown track "' + (spec && spec.track) + '"'); return; }
    var track = spec.track;
    (spec.chapters || []).forEach(function (c) {
      if (!c || !c.path || !c.title) { problem(track + ': chapter needs {path, title}'); return; }
      chapters[track].push({ path: c.path, title: c.title, track: track, index: chapters[track].length });
    });
    (spec.nodes || []).forEach(function (n) {
      if (!n || !n.id) { problem(track + ': node without id'); return; }
      if (nodes[n.id]) { problem('duplicate node id "' + n.id + '"'); return; }
      if (n.id.indexOf(track + '.') !== 0) problem('node "' + n.id + '" must start with "' + track + '."');
      if (!/^[a-z]+\.[a-z0-9]+(-[a-z0-9]+)*$/.test(n.id)) problem('node id "' + n.id + '" is not "<track>.<lowercase-slug>"');
      var node = {
        id: n.id,
        title: n.title || n.id,
        track: track,
        summary: n.summary || '',
        prereqs: (n.prereqs || []).slice(),
        chapter: n.chapter || '',
        videos: (n.videos || []).slice(),
        repos: (n.repos || []).slice()
      };
      nodes[node.id] = node;
      nodeList.push(node);
    });
  }

  function chapterNodes(path) {
    return nodeList.filter(function (n) { return n.chapter.split('#')[0] === path; });
  }
  // Which registered chapter is the page we are on?
  function currentChapter() {
    var here = decodeURIComponent(location.pathname);
    var found = null;
    TRACKS.forEach(function (t) {
      chapters[t.id].forEach(function (c) {
        if (here.slice(-c.path.length - 1) === '/' + c.path) found = c;
      });
    });
    return found;
  }

  // ---- learned store ---------------------------------------------------------
  var KEY = 'handbook.learned.v1';
  var learnedSet = {};
  function load() {
    learnedSet = {};
    try {
      JSON.parse(localStorage.getItem(KEY) || '[]').forEach(function (id) { learnedSet[id] = true; });
    } catch (e) { /* private mode or corrupt value: start empty */ }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(Object.keys(learnedSet))); } catch (e) { /* not persisted */ }
  }
  function changed() { document.dispatchEvent(new CustomEvent('handbook:learned')); }
  load();
  window.addEventListener('storage', function (e) { if (e.key === KEY) { load(); changed(); } });

  var learned = {
    has: function (id) { return !!learnedSet[id]; },
    set: function (ids, value) {
      [].concat(ids).forEach(function (id) { if (value) learnedSet[id] = true; else delete learnedSet[id]; });
      save(); changed();
    },
    toggle: function (id) { learned.set(id, !learnedSet[id]); },
    clear: function () { learnedSet = {}; save(); changed(); },
    all: function () { return Object.keys(learnedSet); }
  };

  // 'learned' | 'next' (every known prerequisite is learned) | 'locked'
  function status(id) {
    var n = nodes[id];
    if (!n) return 'locked';
    if (learnedSet[id]) return 'learned';
    for (var i = 0; i < n.prereqs.length; i++) {
      var p = n.prereqs[i];
      if (nodes[p] && !learnedSet[p]) return 'locked';
    }
    return 'next';
  }
  function progress(track) {
    var total = 0, done = 0;
    nodeList.forEach(function (n) {
      if (track && n.track !== track) return;
      total++; if (learnedSet[n.id]) done++;
    });
    return { done: done, total: total };
  }

  // ---- theme -----------------------------------------------------------------
  var THEME_KEY = 'handbook.theme';
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function storedTheme() { try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; } }
  function effectiveTheme() {
    var s = storedTheme();
    if (s === 'light' || s === 'dark') return s;
    return media && media.matches ? 'dark' : 'light';
  }
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', effectiveTheme());
    document.dispatchEvent(new CustomEvent('handbook:theme'));
  }
  function toggleTheme() {
    var next = effectiveTheme() === 'dark' ? 'light' : 'dark';
    var system = media && media.matches ? 'dark' : 'light';
    try {
      if (next === system) localStorage.removeItem(THEME_KEY); else localStorage.setItem(THEME_KEY, next);
    } catch (e) { /* not persisted */ }
    applyTheme();
  }
  document.documentElement.setAttribute('data-theme', effectiveTheme());
  if (media && media.addEventListener) media.addEventListener('change', applyTheme);

  // ---- URLs ------------------------------------------------------------------
  function url(path) { return root + path; }
  function mapUrl(nodeId) { return root + 'index.html' + (nodeId ? '#node=' + encodeURIComponent(nodeId) : ''); }
  function colabUrl(path) { return 'https://colab.research.google.com/github/' + REPO + '/blob/' + BRANCH + '/' + path; }
  function repoUrl(path) { return 'https://github.com/' + REPO + '/blob/' + BRANCH + '/' + path; }

  // ---- top bar ---------------------------------------------------------------
  function topbar(opts) {
    opts = opts || {};
    var bar = el('header.topbar', { role: 'banner' },
      opts.menuButton || null,
      el('a.brand', { href: mapUrl() }, el('span.brand-mark', { 'aria-hidden': 'true' }), 'Frontier AI Handbook'),
      el('nav.topnav', { 'aria-label': 'Tracks' }, TRACKS.map(function (t) {
        var first = chapters[t.id][0];
        return el('a', {
          href: first ? url(first.path) : root + 'index.html#track=' + t.id,
          'data-track': t.id,
          'aria-current': opts.track === t.id ? 'true' : null,
          title: t.title
        }, t.title);
      })),
      el('button.icon-btn.theme-toggle', { type: 'button', 'aria-label': 'Switch between light and dark theme', title: 'Light / dark', onclick: toggleTheme },
        el('span', { 'aria-hidden': 'true' }, '◐'))
    );
    document.body.insertBefore(bar, document.body.firstChild);
    return bar;
  }

  // ---- shared components -------------------------------------------------------
  function copyText(text, button) {
    function done(ok) {
      var old = button.textContent;
      button.textContent = ok ? 'Copied' : 'Press Ctrl+C';
      setTimeout(function () { button.textContent = old; }, 1400);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    } else fallback();
    function fallback() {
      var ta = el('textarea', { style: 'position:fixed;opacity:0;top:0;left:0' });
      ta.value = text; document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta); done(ok);
    }
  }

  function enhanceCode(scope) {
    scope.querySelectorAll('pre').forEach(function (pre) {
      if (pre.parentNode.classList.contains('codeblock') || pre.hasAttribute('data-nocopy')) return;
      var wrap = el('div.codeblock');
      pre.parentNode.insertBefore(wrap, pre);
      var lang = pre.getAttribute('data-lang');
      var btn = el('button.copy', { type: 'button' }, 'Copy');
      btn.addEventListener('click', function () {
        var code = pre.querySelector('code') || pre;
        copyText(code.textContent.replace(/\n$/, ''), btn);
      });
      wrap.appendChild(el('div.codeblock-bar', lang ? el('span.lang', lang) : el('span'), btn));
      wrap.appendChild(pre);
    });
  }

  function enhanceLabs(scope) {
    scope.querySelectorAll('.lab').forEach(function (lab) {
      if (lab.querySelector('.lab-head')) return;
      var tier = lab.getAttribute('data-tier');
      var time = lab.getAttribute('data-time');
      var tested = (lab.getAttribute('data-tested') || '').trim();
      var notebook = lab.getAttribute('data-notebook');
      var scriptPath = lab.getAttribute('data-script');
      if (!TIERS[tier]) problem('lab card: data-tier must be one of ' + Object.keys(TIERS).join(', ') + ' (got "' + tier + '")');
      if (!time) problem('lab card: data-time is missing');
      var isTested = tested && tested.toLowerCase() !== 'no';
      var head = el('div.lab-head',
        el('span.lab-kicker', 'Lab'),
        el('span.tier', { 'data-tier': tier || 'unknown' }, TIERS[tier] || 'Tier missing'),
        time ? el('span.lab-time', '⏱ ' + time) : null,
        el('span.lab-tested', { 'data-tested': isTested ? 'yes' : 'no', title: isTested ? 'This lab was run end to end: ' + tested : 'Nobody has run this lab end to end yet. Expect rough edges.' },
          isTested ? '✓ Tested: ' + tested : '○ Untested')
      );
      lab.insertBefore(head, lab.firstChild);
      if (notebook || scriptPath) {
        lab.appendChild(el('div.lab-foot',
          notebook ? el('a.btn.btn-primary', { href: colabUrl(notebook), target: '_blank', rel: 'noopener' }, 'Open in Colab') : null,
          notebook ? el('a.btn', { href: url(notebook), download: true }, 'Download .ipynb') : null,
          scriptPath ? el('a.btn', { href: url(scriptPath) }, 'View ' + scriptPath.split('/').pop()) : null
        ));
      }
    });
  }

  // <a class="cite" href="#src-key">key</a>  ->  [n] with the source as tooltip
  function enhanceCites(scope) {
    var order = {};
    scope.querySelectorAll('.sources li[id]').forEach(function (li, i) {
      order[li.id] = i + 1;
      if (!li.querySelector('a[href^="http"]')) problem('source "' + li.id + '" has no http(s) link');
    });
    scope.querySelectorAll('a.cite').forEach(function (a) {
      var id = (a.getAttribute('href') || '').replace(/^#/, '');
      var li = id && document.getElementById(id);
      if (!li || !order[id]) {
        a.classList.add('cite-broken');
        a.textContent = '[source missing: ' + (id || '?') + ']';
        problem('citation points to "' + id + '", which is not in the sources list');
        return;
      }
      a.textContent = '[' + order[id] + ']';
      a.title = li.textContent.replace(/\s+/g, ' ').trim();
    });
  }

  // <a class="node" data-node="foundations.vectors"></a>  ->  link to that concept
  function nodeChip(id, tag) {
    var n = nodes[id];
    var a = el(tag || 'a.node');
    a.classList.add('node');
    a.setAttribute('data-node', id);
    fillNode(a);
    return a;
  }
  function fillNode(a) {
    var id = a.getAttribute('data-node');
    var n = nodes[id];
    if (!n) {
      a.classList.add('node-unknown');
      if (!a.textContent.trim()) a.textContent = id;
      a.title = 'Not on the map yet: ' + id;
      a.setAttribute('href', mapUrl());
      return;
    }
    if (!a.textContent.trim() || a.hasAttribute('data-auto')) { a.textContent = n.title; a.setAttribute('data-auto', ''); }
    a.setAttribute('data-track', n.track);
    a.setAttribute('data-status', status(id));
    a.title = n.summary || n.title;
    a.setAttribute('href', n.chapter ? url(n.chapter) : mapUrl(id));
  }
  function enhanceNodes(scope) {
    scope.querySelectorAll('a.node[data-node]').forEach(fillNode);
  }
  document.addEventListener('handbook:learned', function () { enhanceNodes(document); });

  function enhance(scope) {
    scope = scope || document;
    enhanceCode(scope); enhanceLabs(scope); enhanceCites(scope); enhanceNodes(scope);
    scope.querySelectorAll('.prose a[href^="http"], .sources a[href^="http"]').forEach(function (a) {
      a.setAttribute('rel', 'noopener');
    });
  }

  window.HANDBOOK = {
    REPO: REPO, TRACKS: TRACKS, TIERS: TIERS, root: root,
    register: register, nodes: nodes, nodeList: nodeList, chapters: chapters, problems: problems,
    track: trackById, chapterNodes: chapterNodes, currentChapter: currentChapter,
    learned: learned, status: status, progress: progress,
    theme: effectiveTheme, toggleTheme: toggleTheme,
    url: url, mapUrl: mapUrl, colabUrl: colabUrl, repoUrl: repoUrl,
    el: el, topbar: topbar, enhance: enhance, nodeChip: nodeChip, problem: problem
  };
})();


/* ---- phone use: install as an app, read offline, continue where you stopped ----
   Added after the shell was built; uses only the public HANDBOOK API. */
(function () {
  var H = window.HANDBOOK; if (!H) return;
  var LAST = 'handbook.last';
  var online = /^https?:$/.test(location.protocol);

  function head(tag, attrs) {
    var n = document.createElement(tag);
    Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    document.head.appendChild(n);
  }
  head('meta', { name: 'theme-color', content: '#090d18', media: '(prefers-color-scheme: dark)' });
  head('meta', { name: 'theme-color', content: '#f3f5fa', media: '(prefers-color-scheme: light)' });
  if (online) {
    head('link', { rel: 'manifest', href: H.root + 'manifest.webmanifest' });
    head('link', { rel: 'apple-touch-icon', href: H.root + 'assets/icon-180.png' });
    head('meta', { name: 'apple-mobile-web-app-capable', content: 'yes' });
    head('meta', { name: 'mobile-web-app-capable', content: 'yes' });
    head('meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' });
  }

  function allChapterUrls() {
    var out = [];
    H.TRACKS.forEach(function (t) { (H.chapters[t.id] || []).forEach(function (c) { out.push(H.url(c.path)); }); });
    return out;
  }
  function readLast() { try { return JSON.parse(localStorage.getItem(LAST) || 'null'); } catch (e) { return null; } }

  document.addEventListener('DOMContentLoaded', function () {
    // offline copy of every chapter, fetched quietly once the page is up
    if (online && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register(H.root + 'sw.js').then(function () { return navigator.serviceWorker.ready; }).then(function (reg) {
        var urls = allChapterUrls();
        if (reg.active && urls.length) reg.active.postMessage({ type: 'precache', urls: urls });
      }).catch(function () {});
    }

    var here = H.currentChapter && H.currentChapter();
    if (here) {
      // remember the chapter and how far down the reader is
      var last = readLast();
      if (location.hash === '#resume' && last && last.path === here.path && last.y > 0) {
        setTimeout(function () { window.scrollTo(0, last.y * (document.documentElement.scrollHeight - window.innerHeight)); }, 60);
      }
      var timer = null;
      var store = function () {
        timer = null;
        var span = document.documentElement.scrollHeight - window.innerHeight;
        try {
          localStorage.setItem(LAST, JSON.stringify({ path: here.path, title: here.title, track: here.track, y: span > 0 ? window.scrollY / span : 0 }));
        } catch (e) {}
      };
      store();
      window.addEventListener('scroll', function () { if (!timer) timer = setTimeout(store, 400); }, { passive: true });
    } else {
      // landing page: offer the way back in
      var actions = document.querySelector('.overall-actions');
      var l = readLast();
      if (actions && l && l.path) {
        var a = H.el('a.btn.btn-primary.resume-btn', { href: H.url(l.path) + '#resume' }, 'Continue: ' + l.title);
        if (l.track) a.setAttribute('data-track', l.track);
        actions.parentNode.insertBefore(a, actions);
      }
    }
  });
})();
