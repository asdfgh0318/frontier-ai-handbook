#!/usr/bin/env node
/* Contract checker for the Frontier AI Handbook. No dependencies.
 *
 *   node tools/check.js            check everything
 *   node tools/check.js training   check one track (map data is always loaded for all tracks)
 *   node tools/check.js --strict   treat warnings (e.g. a prerequisite id that no track has registered yet) as errors
 *
 * Exit code 0 when there are no errors. It reads files only; it runs nothing from labs/.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const strict = args.includes('--strict');
const only = args.filter(a => !a.startsWith('--'));
const errors = [], warnings = [];
const err = (where, msg) => errors.push(where + ': ' + msg);
const warn = (where, msg) => (strict ? errors : warnings).push(where + ': ' + msg);
const exists = p => fs.existsSync(path.join(ROOT, p));
const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');

// ---- load core.js and the data files in a sandbox with a minimal fake DOM ----
const noop = () => {};
const fakeEl = () => ({ setAttribute: noop, appendChild: noop, addEventListener: noop, classList: { add: noop, toggle: noop } });
const sandbox = {
  console: { warn: noop, log: noop, error: noop },
  CustomEvent: function () {},
  localStorage: { getItem: () => null, setItem: noop, removeItem: noop },
  location: { pathname: '/', hash: '', search: '' },
  document: Object.assign(fakeEl(), {
    currentScript: { src: 'file:///assets/core.js' }, documentElement: fakeEl(), head: fakeEl(), body: fakeEl(),
    querySelector: () => null, querySelectorAll: () => [], createElement: fakeEl, dispatchEvent: noop
  })
};
sandbox.window = sandbox;
sandbox.addEventListener = noop;
sandbox.matchMedia = () => ({ matches: false, addEventListener: noop });
vm.createContext(sandbox);
vm.runInContext(read('assets/core.js'), sandbox, { filename: 'assets/core.js' });
const H = sandbox.HANDBOOK;
const TRACKS = H.TRACKS.map(t => t.id);
const TIERS = Object.keys(H.TIERS);

for (const t of TRACKS) {
  const file = 'data/map-' + t + '.js';
  if (!exists(file)) { err(file, 'missing'); continue; }
  try { vm.runInContext(read(file), sandbox, { filename: file }); }
  catch (e) { err(file, 'does not run: ' + e.message); }
}
H.problems.forEach(p => err('data', p));

const want = t => only.length === 0 || only.includes(t);
const isUrl = u => typeof u === 'string' && /^https?:\/\/\S+$/.test(u);

// ---- nodes ----
const chapterPaths = new Set();
TRACKS.forEach(t => H.chapters[t].forEach(c => chapterPaths.add(c.path)));
for (const n of H.nodeList) {
  if (!want(n.track)) continue;
  const w = 'node ' + n.id;
  if (!n.title || n.title === n.id) err(w, 'title is missing');
  if (!n.summary) err(w, 'summary is missing');
  else if (n.summary.length > 320) warn(w, 'summary is ' + n.summary.length + ' characters; keep it under 320');
  if (!n.chapter) err(w, 'chapter is missing');
  else {
    const file = n.chapter.split('#')[0];
    if (!chapterPaths.has(file)) err(w, 'chapter "' + file + '" is not in the chapters list of its track');
    else if (n.chapter.includes('#') && exists(file)) {
      const id = n.chapter.split('#')[1];
      if (!new RegExp('id="' + id + '"').test(read(file))) err(w, 'chapter anchor #' + id + ' not found in ' + file);
    }
  }
  n.prereqs.forEach(p => {
    if (p === n.id) err(w, 'lists itself as a prerequisite');
    else if (!H.nodes[p]) warn(w, 'prerequisite "' + p + '" is not registered by any track (yet)');
  });
  n.videos.forEach(v => { if (!v.title || !isUrl(v.url)) err(w, 'video needs {title, url}: ' + JSON.stringify(v)); });
  n.repos.forEach(r => { if (!r.name || !isUrl(r.url)) err(w, 'repo needs {name, url}: ' + JSON.stringify(r)); });
}
// cycles
(function () {
  const state = {};
  const visit = (id, trail) => {
    if (state[id] === 2 || !H.nodes[id]) return;
    if (state[id] === 1) { err('map', 'prerequisite cycle: ' + trail.slice(trail.indexOf(id)).concat(id).join(' -> ')); return; }
    state[id] = 1;
    H.nodes[id].prereqs.forEach(p => visit(p, trail.concat(id)));
    state[id] = 2;
  };
  H.nodeList.forEach(n => visit(n.id, []));
})();

// ---- chapters ----
const attr = (tag, name) => { const m = new RegExp('\\s' + name + '="([^"]*)"').exec(tag); return m ? m[1] : null; };
for (const t of TRACKS) {
  if (!want(t)) continue;
  const dir = 'chapters/' + t;
  const files = exists(dir) ? fs.readdirSync(path.join(ROOT, dir)).filter(f => f.endsWith('.html')).sort() : [];
  const registered = H.chapters[t].map(c => c.path);
  registered.forEach(p => {
    if (!exists(p)) err(p, 'registered in data/map-' + t + '.js but the file does not exist');
    if (!p.startsWith(dir + '/')) err(p, 'chapter path must start with ' + dir + '/');
  });
  for (const f of files) {
    const rel = dir + '/' + f, html = read(rel);
    if (!/^\d\d-[a-z0-9]+(-[a-z0-9]+)*\.html$/.test(f)) err(rel, 'file name must be <nn>-<slug>.html (two digits, lowercase, hyphens)');
    if (!registered.includes(rel)) err(rel, 'not in the chapters list of data/map-' + t + '.js');
    if (!H.chapterNodes(rel).length) err(rel, 'no map node has this file as its "chapter"');
    if (!/<article class="chapter">/.test(html)) err(rel, 'missing <article class="chapter">');
    if (!/<h1[\s>]/.test(html)) err(rel, 'missing <h1>');
    if (!/<p class="lede">/.test(html)) err(rel, 'missing <p class="lede">');
    if (!/<section class="sources" id="sources">/.test(html)) err(rel, 'missing <section class="sources" id="sources">');
    ['assets/style.css', 'assets/core.js', 'assets/viz.js', 'assets/chapter.js'].concat(TRACKS.map(x => 'data/map-' + x + '.js')).forEach(a => {
      if (!html.includes('"../../' + a + '"')) err(rel, 'head must load ../../' + a);
    });
    if (/TEMPLATE ONLY/.test(html)) err(rel, 'the TEMPLATE ONLY block from the template is still in the page');
    if (/HANDBOOK\.register\(/.test(html)) err(rel, 'chapters must not call HANDBOOK.register(); use data/map-' + t + '.js');
    // nothing loaded from the network, no fetch
    (html.match(/<(script|link|img|iframe|video|audio|source)\b[^>]*>/g) || []).forEach(tag => {
      const src = attr(tag, 'src') || (tag.startsWith('<link') ? attr(tag, 'href') : null);
      if (src && /^(https?:)?\/\//.test(src)) err(rel, 'loads an external resource: ' + src);
      if (src && !/^(https?:|data:|#)/.test(src) && !fs.existsSync(path.resolve(ROOT, dir, src.split('#')[0].split('?')[0]))) err(rel, 'local file not found: ' + src);
    });
    if (/\bfetch\s*\(|XMLHttpRequest|\bimport\s*\(/.test(html)) err(rel, 'uses fetch/XMLHttpRequest/import(): these fail on file://');
    if (/<script[^>]*type="module"/.test(html)) err(rel, 'uses <script type="module">: it fails on file://');
    // citations
    const sourcesAt = html.indexOf('<section class="sources"');
    const sourcesHtml = sourcesAt >= 0 ? html.slice(sourcesAt) : '';
    const sourceIds = new Set();
    (sourcesHtml.match(/<li\b[^>]*>[\s\S]*?<\/li>/g) || []).forEach(li => {
      const id = attr(li.slice(0, li.indexOf('>') + 1), 'id');
      if (!id || !/^src-[a-z0-9-]+$/.test(id)) { err(rel, 'every source <li> needs id="src-<key>": ' + li.slice(0, 60).replace(/\s+/g, ' ')); return; }
      if (sourceIds.has(id)) err(rel, 'duplicate source id ' + id);
      sourceIds.add(id);
      if (!/<a\s[^>]*href="https?:\/\//.test(li)) err(rel, 'source ' + id + ' has no http(s) link');
      if (!/class="extract"/.test(li)) err(rel, 'source ' + id + ' has no <span class="extract"> naming the extracts file');
      else {
        const ex = /class="extract">([^<#\s]+)/.exec(li);
        if (ex && !exists(ex[1])) err(rel, 'source ' + id + ': extracts file not found: ' + ex[1]);
      }
    });
    const cited = new Set();
    (html.match(/<a\s[^>]*class="cite"[^>]*>/g) || []).forEach(tag => {
      const id = (attr(tag, 'href') || '').replace(/^#/, '');
      cited.add(id);
      if (!sourceIds.has(id)) err(rel, 'citation to #' + id + ' has no matching source');
    });
    if (!cited.size) warn(rel, 'no citations at all');
    sourceIds.forEach(id => { if (!cited.has(id)) warn(rel, 'source ' + id + ' is never cited'); });
    // node links
    (html.match(/<a\s[^>]*class="node"[^>]*>/g) || []).forEach(tag => {
      const id = attr(tag, 'data-node');
      if (!id) err(rel, 'node link without data-node');
      else if (!H.nodes[id]) warn(rel, 'node link to "' + id + '", which is not registered (yet)');
    });
    // lab cards
    (html.match(/<section\s[^>]*class="lab"[^>]*>/g) || []).forEach(tag => {
      const tier = attr(tag, 'data-tier'), nb = attr(tag, 'data-notebook'), py = attr(tag, 'data-script');
      if (!TIERS.includes(tier)) err(rel, 'lab card: data-tier="' + tier + '" is not one of ' + TIERS.join(', '));
      if (!attr(tag, 'data-time')) err(rel, 'lab card: data-time is missing');
      if (attr(tag, 'data-tested') == null) err(rel, 'lab card: data-tested is missing (use "no" until someone has run it)');
      if (!nb && !py) err(rel, 'lab card: needs data-script or data-notebook');
      [nb, py].filter(Boolean).forEach(p => {
        if (!/^labs\/[a-z]+\/[a-z0-9_-]+\.(py|ipynb)$/.test(p)) err(rel, 'lab path must look like labs/<track>/<name>.py or .ipynb: ' + p);
        else if (!exists(p)) err(rel, 'lab file not found: ' + p);
      });
      if (nb && tier === 'laptop-cpu' && !py) warn(rel, 'laptop-cpu lab has only a notebook; give a .py script as well');
    });
  }
}

// ---- labs ----
for (const t of TRACKS) {
  if (!want(t)) continue;
  const dir = 'labs/' + t;
  if (!exists(dir)) continue;
  for (const f of fs.readdirSync(path.join(ROOT, dir))) {
    const rel = dir + '/' + f;
    if (f.endsWith('.ipynb')) {
      try {
        const nb = JSON.parse(read(rel));
        if (nb.nbformat !== 4) err(rel, 'nbformat must be 4');
        if (!Array.isArray(nb.cells) || !nb.cells.length) err(rel, 'notebook has no cells');
        else nb.cells.forEach((c, i) => {
          if (!['code', 'markdown', 'raw'].includes(c.cell_type)) err(rel, 'cell ' + i + ': bad cell_type');
          if (c.source == null) err(rel, 'cell ' + i + ': no source');
          if (c.cell_type === 'code' && (!Array.isArray(c.outputs) || !('execution_count' in c))) err(rel, 'cell ' + i + ': a code cell needs "outputs": [] and "execution_count": null');
        });
        if (!nb.metadata) err(rel, 'notebook has no metadata object');
      } catch (e) { err(rel, 'is not valid JSON: ' + e.message); }
    }
    if (/\.(py|ipynb)$/.test(f) && !/^[a-z0-9_-]+\.(py|ipynb)$/.test(f)) err(rel, 'lab file names are lowercase letters, digits, "-" and "_"');
  }
}

// ---- report ----
const count = { nodes: H.nodeList.filter(n => want(n.track)).length, chapters: TRACKS.filter(want).reduce((a, t) => a + H.chapters[t].length, 0) };
console.log('checked ' + count.chapters + ' chapters, ' + count.nodes + ' nodes' + (only.length ? ' (' + only.join(', ') + ')' : ''));
warnings.forEach(w => console.log('  warning  ' + w));
errors.forEach(e => console.log('  ERROR    ' + e));
console.log(errors.length ? errors.length + ' error(s)' : 'OK' + (warnings.length ? ', ' + warnings.length + ' warning(s)' : ''));
process.exit(errors.length ? 1 : 0);
