#!/usr/bin/env node
/* Contract checker for the Frontier AI Handbook. No dependencies.
 *
 *   node tools/check.js            check everything
 *   node tools/check.js training   check one track (map data is always loaded for all tracks)
 *   node tools/check.js --strict   treat warnings (e.g. a prerequisite id that no track has registered yet) as errors
 *   node tools/check.js --specimen check the two specimen pages (the chapter template and examples/viz-demo.html)
 *                                  against the same lesson rules as a chapter: a self-test of the shell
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
const specimen = args.includes('--specimen');
const only = args.filter(a => !a.startsWith('--'));
const errors = [], warnings = [];
const err = (where, msg) => errors.push(where + ': ' + msg);
const warn = (where, msg) => (strict ? errors : warnings).push(where + ': ' + msg);
const exists = p => fs.existsSync(path.join(ROOT, p));
const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');

// ---- load core.js and the data files in a sandbox with a minimal fake DOM ----
const noop = () => {};
const fakeEl = () => ({ setAttribute: noop, getAttribute: () => null, hasAttribute: () => false, removeAttribute: noop, appendChild: noop,
  addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop, contains: () => false } });
const sandbox = {
  console: { warn: noop, log: noop, error: noop },
  CustomEvent: function () {},
  localStorage: { getItem: () => null, setItem: noop, removeItem: noop },
  location: { pathname: '/', hash: '', search: '', protocol: 'file:', href: 'file:///' },
  navigator: {},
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
if (specimen) vm.runInContext(read('examples/demo-data.js'), sandbox, { filename: 'examples/demo-data.js' });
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

// ---- review prompts and chapter registration (CONTRACT.md, section 3) ----
const SPECIMENS = ['chapters/_template/00-template.html', 'examples/viz-demo.html'];
const isSpecimen = p => SPECIMENS.includes(p);
for (const t of TRACKS) {
  if (!want(t)) continue;
  for (const c of H.chapters[t]) {
    if (isSpecimen(c.path) && !specimen) continue;
    if (!(c.minutes > 0)) err(c.path, 'registration needs minutes: your estimate of the time to read the chapter and answer its questions');
    else if (c.minutes > 45) warn(c.path, 'minutes is ' + c.minutes + '; a chapter should fit 15 to 40 minutes. Split it');
    const n = H.chapterPrompts(c.path).length;
    if (n < 3 && !isSpecimen(c.path)) err(c.path, 'has ' + n + ' review prompt(s) registered; a chapter needs 3 to 8');
    else if (n > 8) warn(c.path, 'has ' + n + ' review prompts; more than 8 per chapter overloads the review queue');
  }
}
for (const n of H.nodeList) {
  if (!want(n.track) || !n.chapter) continue;
  if (!H.promptsOf(n.id).length) err('node ' + n.id, 'has no review prompt. Every node needs at least one prompt with id "' + n.id + '.<slug>"');
}
for (const pr of H.promptList) {
  if (!want(pr.track)) continue;
  const w = 'prompt ' + pr.id;
  const plain = x => x.replace(/`/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
  if (pr.q.length > 240) warn(w, 'question is ' + pr.q.length + ' characters; keep it under 240');
  if (pr.a.length > 240) warn(w, 'answer is ' + pr.a.length + ' characters; keep it under 240. One detail per prompt');
  if (pr.why.length > 320) warn(w, '"why" is ' + pr.why.length + ' characters; keep it under 320');
  if (/[<>]/.test(pr.q + pr.a + pr.why) && /<\/?[a-z][^>]*>/i.test(pr.q + pr.a + pr.why)) err(w, 'contains HTML. Prompts are plain text; use backticks for code');
  if (/_{3,}|\.{4,}|\[\s*(blank|\.\.\.)\s*\]/i.test(pr.q)) warn(w, 'looks like a sentence with a blank. Ask a question instead');
  if (/^(yes|no|true|false)\b/i.test(pr.a.trim())) warn(w, 'is a yes/no question: half of all guesses are right. Ask what, why or which way');
  if (plain(pr.a).length > 12 && plain(pr.q).includes(plain(pr.a))) warn(w, 'the question contains the answer');
  if (/\b(above|below|this chapter|this section|the figure|the previous|earlier we|as we saw)\b/i.test(pr.q)) warn(w, 'refers to its surroundings ("' + /\b(above|below|this chapter|this section|the figure|the previous|earlier we|as we saw)\b/i.exec(pr.q)[0] + '"). It will be read alone, months later');
  if (pr.choices.length) {
    if (pr.choices.length < 2 || pr.choices.length > 3) err(w, 'choices lists the wrong options: give 2 or 3');
    if (pr.choices.some(c => plain(c) === plain(pr.a))) err(w, 'choices must not contain the answer; "a" is the correct option');
    if (new Set(pr.choices.map(plain)).size !== pr.choices.length) err(w, 'choices contains a duplicate');
  }
}

// ---- the lesson components of one page (CONTRACT.md, section 5) ----
const attr = (tag, name) => { const m = new RegExp('\\s' + name + '="([^"]*)"').exec(tag); return m ? m[1] : null; };
const hasClass = (tag, cls) => (' ' + (attr(tag, 'class') || '') + ' ').includes(' ' + cls + ' ');
// all elements <name ...> that carry the class, each with its opening tag and inner HTML
function blocks(html, name, cls) {
  const out = [], open = new RegExp('<' + name + '\\b[^>]*>', 'g'), any = new RegExp('<(/?)' + name + '\\b[^>]*>', 'g');
  let m;
  while ((m = open.exec(html))) {
    if (!hasClass(m[0], cls)) continue;
    any.lastIndex = open.lastIndex;
    let depth = 1, k, end = html.length;
    while (depth && (k = any.exec(html))) { depth += k[1] ? -1 : 1; if (!depth) end = k.index; }
    out.push({ tag: m[0], inner: html.slice(open.lastIndex, end), at: m.index });
  }
  return out;
}
const num = v => (v == null || v === '' ? NaN : Number(v));
function checkLesson(rel, htmlWithComments, chapterPath) {
  const html = htmlWithComments.replace(/<!--[\s\S]*?-->/g, '');
  const ids = {};
  const takeId = (b, what) => {
    const id = attr(b.tag, 'id');
    if (!id) { err(rel, 'a ' + what + ' block has no id'); return what; }
    if (ids[id]) err(rel, 'id "' + id + '" is used by more than one predict / practice / explain block');
    ids[id] = what;
    return what + ' "' + id + '"';
  };
  const idOnPage = id => new RegExp('\\sid="' + id + '"').test(html);
  const options = inner => {
    const ul = blocks(inner, 'ul', 'options')[0];
    if (!ul) return null;
    const lis = ul.inner.match(/<li\b[^>]*>/g) || [];
    return { n: lis.length, right: lis.filter(li => /\sdata-correct\b/.test(li)).length, noWhy: lis.filter(li => !/\sdata-correct\b/.test(li) && !attr(li, 'data-why')).length };
  };

  // head
  const iL = html.indexOf('"../../assets/lesson.js"'), iC = html.indexOf('"../../assets/chapter.js"'), iV = html.indexOf('"../../assets/viz.js"');
  if (iL < 0) err(rel, 'head must load ../../assets/lesson.js (after viz.js, before chapter.js)');
  else if (iC >= 0 && !(iV < iL && iL < iC)) err(rel, 'head order must be viz.js, lesson.js, chapter.js');

  // recall prompts
  const placed = {};
  (html.match(/<div\s[^>]*class="recall"[^>]*>/g) || []).forEach(tag => {
    const id = attr(tag, 'data-prompt');
    if (!id) { err(rel, '<div class="recall"> needs data-prompt'); return; }
    placed[id] = (placed[id] || 0) + 1;
    const pr = H.prompts[id];
    if (!pr) err(rel, 'recall prompt "' + id + '" is not registered in a data file');
    else if (H.nodes[pr.node].chapter.split('#')[0] !== chapterPath) err(rel, 'recall prompt "' + id + '" belongs to ' + H.nodes[pr.node].chapter.split('#')[0] + '; a prompt is placed in the chapter of its node');
  });
  Object.keys(placed).forEach(id => { if (placed[id] > 1) err(rel, 'recall prompt "' + id + '" is placed ' + placed[id] + ' times; place each prompt once'); });
  H.chapterPrompts(chapterPath).forEach(pr => { if (!placed[pr.id]) err(rel, 'registered prompt "' + pr.id + '" is not placed in the chapter: add <div class="recall" data-prompt="' + pr.id + '"></div> after the idea it tests'); });
  if (/<div\s[^>]*class="recall"[^>]*>\s*<\/div>(\s*<div\s[^>]*class="recall"[^>]*>\s*<\/div>){2}/.test(html)) warn(rel, 'three recall prompts in a row: place each one after the idea it tests');

  // predictions
  const predicts = blocks(html, 'div', 'predict');
  let tied = 0;
  predicts.forEach(b => {
    const w = takeId(b, 'predict'), id = attr(b.tag, 'id');
    if (!/class="ask"/.test(b.inner)) err(rel, w + ' has no <p class="ask">');
    if (!blocks(b.inner, 'div', 'reveal').length) err(rel, w + ' has no <div class="reveal">: say what happens and why');
    const opt = options(b.inner), input = attr(b.tag, 'data-input'), forId = attr(b.tag, 'data-for');
    if (input && !['figure', 'text'].includes(input)) err(rel, w + ': data-input is "figure" or "text"');
    if (opt) {
      if (opt.n < 2) err(rel, w + ' needs at least two options');
      if (opt.n > 4) warn(rel, w + ' has ' + opt.n + ' options; two to four is enough');
      if (opt.right > 1) err(rel, w + ' marks ' + opt.right + ' options data-correct; mark one, or none if there is no right answer yet');
    } else if (attr(b.tag, 'data-answer') != null) {
      const a = num(attr(b.tag, 'data-answer')), lo = num(attr(b.tag, 'data-min')), hi = num(attr(b.tag, 'data-max'));
      if (![a, lo, hi].every(isFinite)) err(rel, w + ': a numeric prediction needs numbers in data-answer, data-min and data-max');
      else if (!(lo < hi) || a < lo || a > hi) err(rel, w + ': data-answer must lie between data-min and data-max');
      else if (Math.abs(a - (lo + hi) / 2) <= (hi - lo) * 0.02) warn(rel, w + ': the answer sits in the middle of the range, where the slider starts. Shift data-min or data-max');
    }
    if (input === 'figure') {
      tied++;
      if (forId) err(rel, w + ': data-input="figure" cannot be combined with data-for (the reader predicts inside the figure, so it must stay open)');
      if (!new RegExp("lesson\\.propose\\(\\s*['\"]" + id + "['\"]").test(html)) err(rel, w + ': no figure script calls HANDBOOK.lesson.propose(\'' + id + '\', ...)');
    }
    if (forId) {
      tied++;
      if (!new RegExp('<figure\\s[^>]*id="' + forId + '"').test(html)) err(rel, w + ': data-for="' + forId + '" names no <figure> on the page');
    }
  });
  if (!predicts.length) err(rel, 'has no prediction. A chapter opens with a question (<div class="predict" id="open">) and every main figure opens with one');
  else if (ids.open !== 'predict') warn(rel, 'no opening question: the first section should hold <div class="predict" id="open">');
  const figures = (html.match(/<figure\s[^>]*id="[^"]+"/g) || []).length;
  if (figures && !tied) err(rel, 'has ' + figures + ' figure(s) and no prediction tied to one (data-for="<figure id>" or data-input="figure")');
  else if (figures > tied) warn(rel, figures + ' figures, ' + tied + ' of them opened by a prediction. Every main figure opens with one');

  // the opening answer comes back
  const echoes = html.match(/<span\s[^>]*class="echo"[^>]*>/g) || [];
  echoes.forEach(tag => { const from = attr(tag, 'data-from'); if (!from || ids[from] !== 'predict') err(rel, '<span class="echo"> needs data-from naming a predict block on the page (got "' + from + '")'); });
  if (ids.open === 'predict' && !echoes.some(tag => attr(tag, 'data-from') === 'open')) warn(rel, 'the chapter never returns to its opening question: add <span class="echo" data-from="open"></span> where it is resolved');

  // worked examples and practice
  blocks(html, 'ol', 'worked').forEach((b, i) => {
    const steps = (b.inner.match(/<li\b/g) || []).length, whys = (b.inner.match(/class="why"/g) || []).length;
    if (steps < 2) err(rel, 'worked example ' + (i + 1) + ' needs at least two steps');
    if (whys < steps) warn(rel, 'worked example ' + (i + 1) + ': ' + steps + ' steps, ' + whys + ' with a <p class="why">. Give the reason for every step');
  });
  blocks(html, 'div', 'practice').forEach(b => {
    const w = takeId(b, 'practice'), probs = blocks(b.inner, 'div', 'problem');
    if (!probs.length) err(rel, w + ' has no <div class="problem">');
    probs.forEach((pb, i) => {
      const pw = w + ', problem ' + (i + 1), opt = options(pb.inner), a = attr(pb.tag, 'data-answer');
      if (!blocks(pb.inner, 'div', 'solution').length) err(rel, pw + ' has no <div class="solution">');
      if (opt && a != null) err(rel, pw + ' has both data-answer and options; use one');
      else if (opt) {
        if (opt.n < 2) err(rel, pw + ' needs at least two options');
        if (opt.right !== 1) err(rel, pw + ' must mark exactly one option data-correct');
        if (opt.noWhy) err(rel, pw + ': ' + opt.noWhy + ' wrong option(s) without data-why. Say what each mistake overlooks');
      } else if (a == null) err(rel, pw + ' has no answer: give data-answer or <ul class="options">');
      else if (!isFinite(num(a))) err(rel, pw + ': data-answer must be a number (use options for anything else)');
      const steps = blocks(pb.inner, 'ol', 'steps')[0];
      if (steps && !/<li\s[^>]*class="blank"/.test(steps.inner)) warn(rel, pw + ' shows every step; mark the ones the reader does himself with class="blank"');
    });
    const withSteps = probs.filter(pb => blocks(pb.inner, 'ol', 'steps').length);
    const blanks = withSteps.map(pb => (pb.inner.match(/<li\s[^>]*class="blank"/g) || []).length / Math.max(1, (blocks(pb.inner, 'ol', 'steps')[0].inner.match(/<li\b/g) || []).length));
    if (blanks.some((v, i) => i && v < blanks[i - 1])) warn(rel, w + ': support should fade, so later problems leave more steps blank, not fewer');
  });
  if (blocks(html, 'ol', 'worked').length && !blocks(html, 'div', 'practice').length) warn(rel, 'has a worked example and no practice set to fade into');

  // explain
  const explains = blocks(html, 'div', 'explain');
  explains.forEach(b => {
    const w = takeId(b, 'explain');
    if (!/class="ask"/.test(b.inner)) err(rel, w + ' has no <p class="ask">');
    if (!blocks(b.inner, 'div', 'model').length) err(rel, w + ' has no <div class="model"> to compare with');
    if (/<ul\s[^>]*class="options"/.test(b.inner)) err(rel, w + ' offers options; an explanation is written, not chosen');
  });
  if (!explains.length) warn(rel, 'has no "Explain why" box; a chapter has one or two');
  else if (explains.length > 2) warn(rel, 'has ' + explains.length + ' "Explain why" boxes; more than two costs the reader too much time');

  // labs: predict before, question after
  blocks(html, 'section', 'lab').forEach((b, i) => {
    if (!blocks(b.inner, 'div', 'predict').length) warn(rel, 'lab card ' + (i + 1) + ' has no prediction before the command');
    if (!blocks(b.inner, 'div', 'problem').length) warn(rel, 'lab card ' + (i + 1) + ' has no question about the output');
  });

  // sections are screens
  const article = /<article class="chapter">([\s\S]*)<\/article>/.exec(html);
  if (article) {
    let depth = 0, stray = false, top = 0, noH2 = 0;
    const re = /<(\/?)(header|section|script|[a-z][a-z0-9]*)\b[^>]*>/g;
    const VOID = /^(br|hr|img|input|meta|link|wbr|col|source)$/;
    let m;
    while ((m = re.exec(article[1]))) {
      if (VOID.test(m[2])) continue;
      if (m[1]) { depth--; continue; }
      if (depth === 0) {
        if (m[2] === 'section') { top++; if (!/^\s*<h2[\s>]/.test(article[1].slice(re.lastIndex))) noH2++; if (!attr(m[0], 'id')) err(rel, 'a top-level <section> has no id'); }
        else if (m[2] !== 'header' && m[2] !== 'script') stray = true;
      }
      depth++;
    }
    if (stray) err(rel, 'content sits between sections. After the header, every top-level child of the article is a <section id> (each is one screen on a phone)');
    if (noH2) err(rel, noH2 + ' top-level section(s) do not start with an <h2>');
    const teaching = top - 1;                       // minus the sources
    if (teaching < 3) warn(rel, teaching + ' section(s) before the sources; a chapter has 3 to 6 teaching sections plus the opening and the closing one');
    else if (teaching > 9) warn(rel, teaching + ' sections; split the chapter');
  }
  if (/<details\b(?![^>]*class="deeper")/.test(html)) warn(rel, 'a <details> without class="deeper": do not use it as a quiz, register a prompt');
}

// ---- chapters ----
for (const t of TRACKS) {
  if (!want(t)) continue;
  const dir = 'chapters/' + t;
  const files = exists(dir) ? fs.readdirSync(path.join(ROOT, dir)).filter(f => f.endsWith('.html')).sort() : [];
  const registered = H.chapters[t].map(c => c.path);
  registered.forEach(p => {
    if (!exists(p)) err(p, 'registered in data/map-' + t + '.js but the file does not exist');
    if (!p.startsWith(dir + '/') && !isSpecimen(p)) err(p, 'chapter path must start with ' + dir + '/');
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
    if (/TEMPLATE ONLY/.test(html)) err(rel, 'the TEMPLATE ONLY lines from the template are still in the page');
    if (/<html\b[^>]*\sdata-demo\b/.test(html)) err(rel, '<html data-demo> puts the page in demo mode; a chapter starts with <html lang="en">');
    if (/demo-data\.js/.test(html)) err(rel, 'loads examples/demo-data.js, which is for the specimen pages only');
    if (/<style[\s>]/.test(html)) err(rel, 'has a <style> block; the design is fixed');
    checkLesson(rel, html, rel);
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

// ---- the specimen pages, on request ----
if (specimen) {
  SPECIMENS.forEach(rel => {
    const html = read(rel);
    if (rel.startsWith('chapters/')) checkLesson(rel, html, rel);
    else checkLesson(rel, html.split('"../assets/').join('"../../assets/'), rel);
  });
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
const count = { nodes: H.nodeList.filter(n => want(n.track)).length, chapters: TRACKS.filter(want).reduce((a, t) => a + H.chapters[t].length, 0),
  prompts: H.promptList.filter(p => want(p.track)).length };
console.log('checked ' + count.chapters + ' chapters, ' + count.nodes + ' nodes, ' + count.prompts + ' review prompts' + (only.length ? ' (' + only.join(', ') + ')' : ''));
warnings.forEach(w => console.log('  warning  ' + w));
errors.forEach(e => console.log('  ERROR    ' + e));
console.log(errors.length ? errors.length + ' error(s)' : 'OK' + (warnings.length ? ', ' + warnings.length + ' warning(s)' : ''));
process.exit(errors.length ? 1 : 0);
