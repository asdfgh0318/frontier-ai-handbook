/* Frontier AI Handbook: core.js
 * Loaded first, in <head>, on every page. No dependencies, no build step.
 * Provides window.HANDBOOK: the registry of tracks, chapters, map nodes and
 * review prompts, the learning state (localStorage: the spaced-repetition
 * schedule, the "I already know this" overrides, days studied), backup and
 * restore of that state, the theme, and the shared page components (top bar,
 * code copy buttons, lab cards, citations, node links).
 *
 * The design of the learning state follows research/learning-science.md
 * (sections 3 to 5). That file governs where this code and it disagree.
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

  // ---- demo mode ---------------------------------------------------------------
  // Specimen pages (<html data-demo>) and any page opened with ?demo keep their
  // learning state under a separate prefix, so trying the components never
  // touches the reader's real schedule. Links between pages carry ?demo along.
  var DEMO = /[?&]demo(=|&|$)/.test(location.search) || document.documentElement.hasAttribute('data-demo');
  var NS = DEMO ? 'handbook.demo.' : 'handbook.';
  function readJSON(key, fallback) {
    try { var v = JSON.parse(localStorage.getItem(NS + key)); return v == null ? fallback : v; } catch (e) { return fallback; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(NS + key, JSON.stringify(value)); return true; } catch (e) { return false; }
  }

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
  var chapters = {};     // track id -> [{path, title, track, index, minutes}]
  var prompts = {};      // prompt id -> {id, node, track, q, a, why, choices}
  var promptList = [];   // registration order
  var promptsByNode = {}; // node id -> [prompt]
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
      chapters[track].push({ path: c.path, title: c.title, track: track, index: chapters[track].length, minutes: +c.minutes || 0 });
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
    // Review prompts. id is '<node id>.<slug>': the node is read off the id.
    (spec.prompts || []).forEach(function (p) {
      if (!p || !p.id) { problem(track + ': prompt without id'); return; }
      if (prompts[p.id]) { problem('duplicate prompt id "' + p.id + '"'); return; }
      if (!/^[a-z]+\.[a-z0-9]+(-[a-z0-9]+)*\.[a-z0-9]+(-[a-z0-9]+)*$/.test(p.id)) { problem('prompt id "' + p.id + '" is not "<node id>.<lowercase-slug>"'); return; }
      var nodeId = p.id.slice(0, p.id.lastIndexOf('.'));
      if (!nodes[nodeId] || nodes[nodeId].track !== track) { problem('prompt "' + p.id + '": no node "' + nodeId + '" in track ' + track); return; }
      if (!p.q || !p.a) { problem('prompt "' + p.id + '" needs q and a'); return; }
      var prompt = { id: p.id, node: nodeId, track: track, q: String(p.q), a: String(p.a), why: p.why ? String(p.why) : '', choices: (p.choices || []).map(String) };
      prompts[prompt.id] = prompt;
      promptList.push(prompt);
      (promptsByNode[nodeId] = promptsByNode[nodeId] || []).push(prompt);
    });
  }
  function promptsOf(nodeId) { return promptsByNode[nodeId] || []; }
  function chapterPrompts(path) {
    var out = [];
    chapterNodes(path).forEach(function (n) { out = out.concat(promptsOf(n.id)); });
    return out;
  }
  function chapterByPath(path) {
    var found = null;
    TRACKS.forEach(function (t) { chapters[t.id].forEach(function (c) { if (c.path === path) found = c; }); });
    return found;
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

  // ---- learning state ---------------------------------------------------------
  // Three stores, all in localStorage on this device:
  //   learned.v1  ["node id", ...]   the "I already know this" overrides (self-declared)
  //   srs.v1      {"prompt id": [level, lastDay, dueDay, lapses]}   the review schedule
  //   days.v1     [dayNumber, ...]   days on which at least one prompt was answered
  // A concept's standing comes from srs.v1: self-judged learning does not track
  // actual learning (research/learning-science.md, decision 4), so the override
  // is kept apart and drawn differently everywhere.
  var learnedSet = {}, db = {}, days = [];
  function load() {
    learnedSet = {};
    readJSON('learned.v1', []).forEach(function (id) { learnedSet[id] = true; });
    db = readJSON('srs.v1', {});
    if (!db || typeof db !== 'object' || Array.isArray(db)) db = {};
    days = readJSON('days.v1', []);
    if (!Array.isArray(days)) days = [];
  }
  function save() { writeJSON('learned.v1', Object.keys(learnedSet)); }
  function changed() { document.dispatchEvent(new CustomEvent('handbook:learned')); }
  load();
  window.addEventListener('storage', function (e) { if (e.key && e.key.indexOf(NS) === 0) { load(); changed(); } });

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

  // The schedule: a fixed ladder (research/learning-science.md, section 5).
  // Remembered: up one level. Forgotten: down one level and asked again in the
  // same session. A late review is not penalised; an early repeat does not promote.
  var LADDER = [5, 14, 30, 60, 120, 120];   // days until the next review, by level 0..5
  var BLOCK = 12;                            // prompts in one review block
  var SECONDS_PER_PROMPT = 12;               // for the time estimate only
  function today() {                         // local calendar day number
    var d = new Date();
    var t = Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000);
    return DEMO ? t + (+readJSON('dayOffset', 0) || 0) : t;
  }
  function byUrgency(a, b) { return db[a][2] - db[b][2] || db[a][0] - db[b][0]; }
  var srs = {
    LADDER: LADDER, BLOCK: BLOCK, today: today,
    missed: {},   // prompts missed since this page was loaded and not yet remembered (not persisted)
    get: function (id) { return db[id] || null; },
    // Record an answer. Returns true when the prompt must be asked again this session.
    grade: function (id, remembered) {
      var t = today(), r = db[id];
      if (remembered) delete srs.missed[id]; else srs.missed[id] = true;
      if (!r) db[id] = [0, t, t + LADDER[0], remembered ? 0 : 1];
      else {
        if (remembered) { if (t >= r[2]) r[0] = Math.min(r[0] + 1, LADDER.length - 1); }
        else { r[0] = Math.max(r[0] - 1, 0); r[3] += 1; }
        r[1] = t; r[2] = t + LADDER[r[0]];
      }
      if (days.indexOf(t) < 0) { days.push(t); writeJSON('days.v1', days); }
      writeJSON('srs.v1', db); changed();
      return !remembered;
    },
    // Registered prompts that are due, most overdue first. `among` limits it to those ids.
    due: function (among) {
      var t = today();
      return (among || Object.keys(db)).filter(function (id) { return prompts[id] && db[id] && db[id][2] <= t; }).sort(byUrgency);
    },
    // One review block: the most urgent BLOCK prompts, shuffled so that tracks mix.
    block: function (among) {
      var ids = srs.due(among).slice(0, BLOCK);
      for (var i = ids.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = ids[i]; ids[i] = ids[j]; ids[j] = x; }
      return ids;
    },
    // The next day on which something falls due, and how much: {day, inDays, count} or null.
    next: function () {
      var t = today(), best = null, count = 0;
      Object.keys(db).forEach(function (id) {
        if (!prompts[id] || db[id][2] <= t) return;
        if (best == null || db[id][2] < best) { best = db[id][2]; count = 1; } else if (db[id][2] === best) count++;
      });
      return best == null ? null : { day: best, inDays: best - t, count: count };
    },
    met: function () { return Object.keys(db).filter(function (id) { return prompts[id]; }); },
    // A prompt that keeps failing is probably badly written; the threshold is a choice.
    isLeech: function (id) { return !!db[id] && db[id][3] >= 4; },
    minutes: function (n) { return Math.max(1, Math.round(n * SECONDS_PER_PROMPT / 60)); },
    days: function () { return days.slice(); }
  };

  // What is known about one concept. level is the lowest level among its prompts,
  // or -1 until every one of them has been answered at least once.
  function memory(id) {
    var ps = promptsOf(id), t = today(), met = 0, level = LADDER.length, due = 0, next = null;
    ps.forEach(function (p) {
      var r = db[p.id]; if (!r) return;
      met++; level = Math.min(level, r[0]);
      if (r[2] <= t) due++;
      next = next == null ? r[2] : Math.min(next, r[2]);
    });
    return { total: ps.length, met: met, level: ps.length && met === ps.length ? level : -1, due: due, nextDue: next, known: !!learnedSet[id] };
  }
  // Enough to build on: every prompt answered once, or declared known.
  function satisfied(id) { var m = memory(id); return m.known || m.level >= 0; }
  // 'recalled' (every prompt remembered after a gap at least once) | 'known' (self-declared) |
  // 'read' (every prompt answered in the text, first review pending) | 'started' |
  // 'next' (every registered prerequisite is satisfied) | 'locked'
  function status(id) {
    var n = nodes[id];
    if (!n) return 'locked';
    var m = memory(id);
    if (m.level >= 1) return 'recalled';
    if (m.known) return 'known';
    if (m.level === 0) return 'read';
    if (m.met > 0) return 'started';
    for (var i = 0; i < n.prereqs.length; i++) {
      var p = n.prereqs[i];
      if (nodes[p] && !satisfied(p)) return 'locked';
    }
    return 'next';
  }
  var STATUS_TEXT = {
    recalled: 'recalled after a gap', known: 'marked as already known', read: 'read, first review pending',
    started: 'started', next: 'ready to learn', locked: 'needs prerequisites'
  };
  function statusText(id) {
    var st = status(id), m = memory(id);
    if (st === 'recalled') return 'Memory level ' + m.level + ' of 5: recalled after a gap of ' + LADDER[m.level - 1] + ' days or more';
    if (st === 'started') return 'Started: ' + m.met + ' of ' + m.total + ' prompts answered';
    return STATUS_TEXT[st].charAt(0).toUpperCase() + STATUS_TEXT[st].slice(1);
  }
  // done = recalled after a gap; known = self-declared only; read = waiting for the first review
  function progress(track) {
    var out = { total: 0, done: 0, known: 0, read: 0 };
    nodeList.forEach(function (n) {
      if (track && n.track !== track) return;
      out.total++;
      var st = status(n.id);
      if (st === 'recalled') out.done++; else if (st === 'known') out.known++; else if (st === 'read') out.read++;
    });
    return out;
  }
  // A chapter is finished when every one of its prompts has been answered once.
  function chapterState(path) {
    var ps = chapterPrompts(path), met = ps.filter(function (p) { return db[p.id]; }).length;
    var ns = chapterNodes(path);
    var known = ns.length > 0 && ns.every(function (n) { return learnedSet[n.id]; });
    return { total: ps.length, met: met, done: (ps.length > 0 && met === ps.length) || known, known: known && met < ps.length };
  }
  // Prerequisites of a chapter's concepts that are taught in other chapters.
  function chapterPrereqs(path) {
    var mine = chapterNodes(path), own = {}, pre = [];
    mine.forEach(function (n) { own[n.id] = true; });
    mine.forEach(function (n) { n.prereqs.forEach(function (p) { if (!own[p] && pre.indexOf(p) < 0) pre.push(p); }); });
    return pre;
  }
  // The next chapter to read: unfinished, with every registered prerequisite satisfied.
  // Looks in `preferTrack` first, then in track order. Falls back to the first unfinished chapter.
  function nextChapter(preferTrack) {
    var order = TRACKS.map(function (t) { return t.id; });
    if (preferTrack && order.indexOf(preferTrack) > 0) { order.splice(order.indexOf(preferTrack), 1); order.unshift(preferTrack); }
    var ready = null, any = null;
    order.forEach(function (t) {
      chapters[t].forEach(function (c) {
        if (chapterState(c.path).done) return;
        any = any || c;
        if (!ready && chapterPrereqs(c.path).every(function (p) { return !nodes[p] || satisfied(p); })) ready = c;
      });
    });
    return ready ? { chapter: ready, ready: true } : any ? { chapter: any, ready: false } : null;
  }

  // ---- backup: the whole learning state as one object, a file or a copyable code -------
  var BACKUP_KEYS = ['learned.v1', 'srs.v1', 'days.v1', 'lesson.v1', 'labs.v1', 'last', 'mode'];
  var backup = {
    dump: function () {
      var data = {};
      BACKUP_KEYS.forEach(function (k) { var v = readJSON(k, null); if (v != null) data[k] = v; });
      return { format: 'frontier-ai-handbook-progress', version: 1, exported: new Date().toISOString(), data: data };
    },
    // mode 'merge' (default): keep whichever record of a prompt was reviewed last, unite the rest.
    // mode 'replace': this device's state becomes exactly the imported one.
    restore: function (obj, mode) {
      if (!obj || obj.format !== 'frontier-ai-handbook-progress' || !obj.data || typeof obj.data !== 'object') throw new Error('This is not a handbook progress backup.');
      var d = obj.data, out = {};
      if (mode === 'replace') BACKUP_KEYS.forEach(function (k) { if (d[k] != null) out[k] = d[k]; });
      else {
        var mine = backup.dump().data, k;
        var s1 = mine['srs.v1'] || {}, s2 = d['srs.v1'] || {}, merged = {};
        for (k in s1) merged[k] = s1[k];
        for (k in s2) {
          var a = merged[k], b = s2[k];
          if (!Array.isArray(b) || b.length < 4) continue;
          if (!a || b[1] > a[1] || (b[1] === a[1] && b[0] > a[0])) merged[k] = b;
        }
        out['srs.v1'] = merged;
        var union = function (x, y) { var seen = {}, res = []; (x || []).concat(y || []).forEach(function (v) { if (!seen[v]) { seen[v] = true; res.push(v); } }); return res; };
        out['learned.v1'] = union(mine['learned.v1'], d['learned.v1']);
        out['days.v1'] = union(mine['days.v1'], d['days.v1']);
        var fill = function (x, y) { var res = {}, key; for (key in (y || {})) res[key] = y[key]; for (key in (x || {})) res[key] = x[key]; return res; };
        out['lesson.v1'] = fill(mine['lesson.v1'], d['lesson.v1']);
        out['labs.v1'] = fill(mine['labs.v1'], d['labs.v1']);
        for (k in (d['labs.v1'] || {})) if (d['labs.v1'][k] && d['labs.v1'][k].done && out['labs.v1'][k]) out['labs.v1'][k].done = true;
        out.last = mine.last || d.last;
        out.mode = mine.mode || d.mode;
      }
      BACKUP_KEYS.forEach(function (k) {
        if (out[k] != null) writeJSON(k, out[k]);
        else if (mode === 'replace') { try { localStorage.removeItem(NS + k); } catch (e) { /* nothing to remove */ } }
      });
      load(); changed();
      return { prompts: Object.keys(readJSON('srs.v1', {})).length, known: readJSON('learned.v1', []).length };
    },
    clear: function () {
      BACKUP_KEYS.forEach(function (k) { try { localStorage.removeItem(NS + k); } catch (e) { /* nothing to remove */ } });
      load(); changed();
    },
    // A text code for copy and paste: "FAH1z:" + deflate + base64url, or "FAH1:" + base64url
    // where the browser has no CompressionStream. Both return promises.
    encode: function (obj) {
      var bytes = new TextEncoder().encode(JSON.stringify(obj));
      if (typeof CompressionStream === 'undefined') return Promise.resolve('FAH1:' + b64(bytes));
      return pipe(bytes, new CompressionStream('deflate-raw')).then(function (z) { return 'FAH1z:' + b64(z); });
    },
    decode: function (text) {
      text = String(text || '').replace(/\s+/g, '');
      var m = /^FAH1(z?):(.+)$/.exec(text);
      if (!m) {
        try { return Promise.resolve(JSON.parse(text)); } catch (e) { return Promise.reject(new Error('This is not a handbook progress code.')); }
      }
      var bytes;
      try { bytes = unb64(m[2]); } catch (e) { return Promise.reject(new Error('The code is damaged or incomplete.')); }
      var plain = m[1] ? (typeof DecompressionStream === 'undefined' ? Promise.reject(new Error('This browser cannot read a compressed code. Use the file instead.')) : pipe(bytes, new DecompressionStream('deflate-raw'))) : Promise.resolve(bytes);
      return plain.then(function (b) { return JSON.parse(new TextDecoder().decode(b)); }, function (e) { throw new Error(e && /browser/.test(e.message) ? e.message : 'The code is damaged or incomplete.'); });
    }
  };
  function pipe(bytes, stream) {
    return new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer().then(function (buf) { return new Uint8Array(buf); });
  }
  function b64(bytes) {
    var s = '';
    for (var i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function unb64(text) {
    var s = atob(text.replace(/-/g, '+').replace(/_/g, '/')), out = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
    return out;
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
  // url('chapters/x/01-a.html#sec'): demo mode is carried along to other pages of the site
  function url(path) {
    if (!DEMO || !/\.html($|[?#])/.test(path) || /[?&]demo/.test(path)) return root + path;
    var hash = path.indexOf('#') >= 0 ? path.slice(path.indexOf('#')) : '', base = hash ? path.slice(0, path.indexOf('#')) : path;
    return root + base + (base.indexOf('?') >= 0 ? '&' : '?') + 'demo' + hash;
  }
  function mapUrl(nodeId) { return url('index.html' + (nodeId ? '#node=' + encodeURIComponent(nodeId) : '')); }
  function reviewUrl(nodeIds) { return url('review.html' + (nodeIds && nodeIds.length ? '?nodes=' + nodeIds.map(encodeURIComponent).join(',') : '')); }
  function colabUrl(path) { return 'https://colab.research.google.com/github/' + REPO + '/blob/' + BRANCH + '/' + path; }
  function repoUrl(path) { return 'https://github.com/' + REPO + '/blob/' + BRANCH + '/' + path; }

  // ---- top bar ---------------------------------------------------------------
  function topbar(opts) {
    opts = opts || {};
    var bar = el('header.topbar', { role: 'banner' },
      opts.menuButton || null,
      el('a.brand', { href: mapUrl() }, el('span.brand-mark', { 'aria-hidden': 'true' }), el('span.brand-name', 'Frontier AI', el('span.brand-rest', ' Handbook'))),
      el('nav.topnav', { 'aria-label': 'Tracks' }, TRACKS.map(function (t) {
        var first = chapters[t.id][0];
        return el('a', {
          href: first ? url(first.path) : url('index.html#track=' + t.id),
          'data-track': t.id,
          'aria-current': opts.track === t.id ? 'true' : null,
          title: t.title
        }, t.title);
      }).concat([el('a.topnav-learn', { href: url('learn.html'), 'aria-current': opts.page === 'learn' ? 'true' : null, title: 'How to learn with this handbook' }, 'How to learn')])),
      reviewLink(opts),
      el('button.icon-btn.theme-toggle', { type: 'button', 'aria-label': 'Switch between light and dark theme', title: 'Light / dark', onclick: toggleTheme },
        el('span', { 'aria-hidden': 'true' }, '◐'))
    );
    document.body.insertBefore(bar, document.body.firstChild);
    return bar;
  }

  // The way into the review queue, on every page, with the number due now.
  function reviewLink(opts) {
    var a = el('a.review-link', { href: reviewUrl(), 'aria-current': opts.page === 'review' ? 'true' : null });
    function paint() {
      var n = srs.due().length;
      a.textContent = '';
      a.appendChild(el('span.review-link-label', 'Review'));
      a.appendChild(el('span.review-count', { 'data-due': n ? 'yes' : 'no' }, String(n)));
      a.setAttribute('aria-label', n ? 'Review: ' + n + ' prompts due' : 'Review: nothing due');
      a.title = n ? n + (n === 1 ? ' prompt is' : ' prompts are') + ' due for review' : 'Nothing is due for review';
    }
    paint();
    document.addEventListener('handbook:learned', paint);
    return a;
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
      // "I ran it": a to-do mark, not a measure of learning. The home screen lists labs still waiting.
      var key = notebook || scriptPath, here = currentChapter();
      if (key && here) {
        var labs = readJSON('labs.v1', {}), title = (lab.querySelector('h3, h4') || lab).textContent.trim().slice(0, 120);
        var rec = labs[key] || { done: false };
        rec.title = title; rec.path = here.path; rec.tier = tier; rec.time = time;
        labs[key] = rec; writeJSON('labs.v1', labs);
        var tick = el('input', { type: 'checkbox' });
        tick.checked = !!rec.done;
        tick.addEventListener('change', function () {
          var all = readJSON('labs.v1', {});
          if (all[key]) { all[key].done = tick.checked; writeJSON('labs.v1', all); }
        });
        var foot = lab.querySelector('.lab-foot') || lab.appendChild(el('div.lab-foot'));
        foot.appendChild(el('label.lab-ran', tick, ' I ran this lab'));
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
    a.classList.toggle('is-due', memory(id).due > 0);
    a.title = statusText(id) + '. ' + (n.summary || n.title);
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
    DEMO: DEMO, readJSON: readJSON, writeJSON: writeJSON,
    register: register, nodes: nodes, nodeList: nodeList, chapters: chapters, problems: problems,
    prompts: prompts, promptList: promptList, promptsOf: promptsOf, chapterPrompts: chapterPrompts,
    track: trackById, chapterNodes: chapterNodes, currentChapter: currentChapter, chapterByPath: chapterByPath,
    chapterState: chapterState, chapterPrereqs: chapterPrereqs, nextChapter: nextChapter,
    learned: learned, srs: srs, memory: memory, satisfied: satisfied, status: status, statusText: statusText, progress: progress,
    backup: backup,
    theme: effectiveTheme, toggleTheme: toggleTheme,
    url: url, mapUrl: mapUrl, reviewUrl: reviewUrl, colabUrl: colabUrl, repoUrl: repoUrl,
    el: el, topbar: topbar, enhance: enhance, nodeChip: nodeChip, problem: problem
  };
})();


/* ---- phone use: install as an app and read offline ----
   Uses only the public HANDBOOK API. The reading position is kept by chapter.js. */
(function () {
  var H = window.HANDBOOK; if (!H) return;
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
  document.addEventListener('DOMContentLoaded', function () {
    // offline copy of every chapter, fetched quietly once the page is up
    if (online && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register(H.root + 'sw.js').then(function () { return navigator.serviceWorker.ready; }).then(function (reg) {
        var urls = allChapterUrls().concat([H.root + 'review.html', H.root + 'learn.html']);
        if (reg.active && urls.length) reg.active.postMessage({ type: 'precache', urls: urls });
      }).catch(function () {});
    }

  });
})();
