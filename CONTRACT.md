# Authoring contract

The rules every chapter writer follows. Six tracks are written in parallel, so the site only
holds together if everybody builds the same shapes. If a rule here is in your way, do not work
around it silently: say so in your report.

Run the checker before you finish. It must print `OK`:

```
node tools/check.js <your-track>
```

## 0. What you own

| You write | Path |
|---|---|
| Your track's map data | `data/map-<track>.js` |
| Your chapters | `chapters/<track>/<nn>-<slug>.html` |
| Your labs | `labs/<track>/` |
| Your extracts | `research/<track>.md` (and raw downloads under `research/`) |

Tracks: `foundations`, `training`, `compression`, `inference`, `harness`, `compute`.

Do **not** edit `index.html`, anything in `assets/`, `tools/`, `examples/`, `chapters/_template/`,
or another track's files. If you need something the shell does not provide (a new component, a
viz.js helper), write it inside your own chapter and report it.

## 1. Hard technical limits

- **Static, no build, no network.** Plain HTML, the shared CSS, vanilla JS. No frameworks, no CDN,
  no web fonts, no KaTeX/MathJax, no images hot-linked from other sites.
- **Must work from `file://`.** So: no `fetch()`, no `XMLHttpRequest`, no `import()`, no
  `<script type="module">`, no local JSON files. Data lives in `.js` files that call
  `window.HANDBOOK.register({...})`.
- **Relative paths only**, exactly as in the skeleton (`../../assets/...`). Never a leading `/`:
  the site is served from a sub-path on GitHub Pages.
- **Images**: inline SVG, or a file you made yourself under `chapters/<track>/img/`. Prefer a
  viz.js figure to a picture.
- **English**, plain and direct. The reader is a working programmer, fluent in Python and shell,
  with school-level maths and no ML background. Define every term where it first appears.

## 2. File naming

- Chapters: `chapters/<track>/<nn>-<slug>.html`. `nn` is two digits starting at `01`, in reading
  order. `slug` is lowercase letters, digits and hyphens. Example:
  `chapters/compression/03-quantization-error.html`.
- Lab scripts: `labs/<track>/<name>.py`. Lab notebooks: `labs/<track>/<name>.ipynb`. Names are
  lowercase letters, digits, `-` and `_`.
- One chapter teaches a handful of concepts (typically 2 to 6 map nodes) and takes 15 to 40
  minutes to read. Split anything longer.

## 3. Registering chapters and map nodes

Everything the shell shows (the map, the sidebar, prev/next, the prerequisites strip, the
"learned" control) is derived from one file per track: `data/map-<track>.js`. It contains a
single call:

```js
window.HANDBOOK.register({
  track: 'compression',

  // Chapters in reading order. Order here = order in the sidebar and for prev/next.
  chapters: [
    { path: 'chapters/compression/01-why-models-are-big.html', title: 'Why models are big' },
    { path: 'chapters/compression/02-quantization.html', title: 'Quantization' }
  ],

  nodes: [
    {
      id: 'compression.quantization',
      title: 'Quantization',
      track: 'compression',
      summary: 'Storing each weight in fewer bits. Trades a small, measurable error for a large cut in memory.',
      prereqs: ['foundations.floating-point', 'compression.model-size'],
      chapter: 'chapters/compression/02-quantization.html',
      videos: [
        { title: 'Exact title of the video', url: 'https://www.youtube.com/watch?v=XXXXXXXXXXX', by: 'Channel name', minutes: 24 }
      ],
      repos: [
        { name: 'owner/repo', url: 'https://github.com/owner/repo', note: 'what to look at in it' }
      ]
    }
  ]
});
```

Node fields (all eight are required; use `[]` for an empty list):

| Field | Rule |
|---|---|
| `id` | `<track>.<slug>`, slug lowercase with hyphens. **Never rename an id once another track may use it.** |
| `title` | Short noun phrase, sentence case, at most about 28 characters so it fits a map box. |
| `track` | Your track id. Must equal the `track` of the registration and the prefix of `id`. |
| `summary` | One or two plain sentences, at most 320 characters: what it is and why it matters. It is shown on the map and in the chapter's "what you should now know" list, so it must make sense alone. |
| `prereqs` | Ids of the concepts a reader must already know. Direct prerequisites only: if A needs B and B needs C, list B, not C. May name ids from any track. No cycles. `[]` for an entry point. |
| `chapter` | Path of the chapter that teaches it, relative to the repo root, optionally with `#section-id`. The file must be in your `chapters` list. |
| `videos` | `{title, url}` required; `by` and `minutes` optional. Only videos whose transcript you actually retrieved. |
| `repos` | `{name, url}` required; `note` optional. Only repositories whose README or code you actually read. |

Rules:

- Every chapter must be the `chapter` of at least one node, and every node must have a chapter.
  A chapter's "prerequisites" strip is computed: the prerequisites of its nodes that are taught
  in other chapters. You do not write it.
- A prerequisite id that nobody has registered shows as a dashed "not on the map yet" chip and
  as a warning in the checker. That is acceptable while tracks are in progress, but only for the
  canonical foundations ids below or for an id you have seen in another track's data file.
- Aim for 15 to 30 nodes per track. The map is laid out by prerequisite depth, so honest
  prerequisites are what make it readable: do not chain nodes just to order them, and do not
  leave a node without prerequisites unless a reader really can start there.
- Videos and repos in the registration are facts like any other: they obey section 7.

### Canonical foundations ids

Other tracks may list these as prerequisites before the foundations track is written. The
foundations writer registers **all** of them with exactly these ids (and may add more).

| id | Concept |
|---|---|
| `foundations.vectors` | Vectors as lists of numbers and as arrows |
| `foundations.dot-product` | Dot product and similarity |
| `foundations.matrices` | A matrix as a linear transformation |
| `foundations.matrix-multiplication` | Matrix-vector and matrix-matrix products |
| `foundations.tensors` | Tensors, shapes and broadcasting |
| `foundations.floating-point` | How numbers are stored: float32, float16, integers, bits per value |
| `foundations.derivatives` | Derivative as a slope |
| `foundations.gradient` | Gradient of a function of many variables |
| `foundations.chain-rule` | Chain rule |
| `foundations.probability` | Probability distributions over a finite set |
| `foundations.neuron` | A neuron: weighted sum plus non-linearity |
| `foundations.activation-functions` | Activation functions |
| `foundations.mlp` | Multi-layer perceptron |
| `foundations.loss-function` | Loss function |
| `foundations.softmax` | Softmax and logits |
| `foundations.cross-entropy` | Cross-entropy loss |
| `foundations.gradient-descent` | Gradient descent and the learning rate |
| `foundations.backpropagation` | Backpropagation |
| `foundations.autograd` | Automatic differentiation |
| `foundations.parameters-and-memory` | Parameter count and what it costs in bytes |
| `foundations.tokenization` | Tokens and tokenizers |
| `foundations.embeddings` | Embeddings |
| `foundations.language-model` | A language model as next-token prediction |
| `foundations.attention` | Self-attention |
| `foundations.positional-encoding` | How a transformer knows token order |
| `foundations.residual-connections` | Residual connections |
| `foundations.normalization` | Layer normalization |
| `foundations.transformer-block` | The transformer block and the full stack |
| `foundations.sampling` | Turning logits into text: temperature, top-k, top-p |

If your track needs a foundations concept that is not in this list, do not invent the id.
Explain the concept in your own chapter (as your own node) and mention it in your report.

## 4. The chapter skeleton

Copy `chapters/_template/00-template.html`, delete the block marked `TEMPLATE ONLY`, and fill it
in. The template shows every component rendered; open it in a browser. The bare skeleton:

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>CHAPTER TITLE · Frontier AI Handbook</title>
<link rel="stylesheet" href="../../assets/style.css">
<script src="../../assets/core.js"></script>
<script src="../../data/map-foundations.js"></script>
<script src="../../data/map-training.js"></script>
<script src="../../data/map-compression.js"></script>
<script src="../../data/map-inference.js"></script>
<script src="../../data/map-harness.js"></script>
<script src="../../data/map-compute.js"></script>
<script src="../../assets/viz.js"></script>
<script src="../../assets/chapter.js"></script>
</head>
<body>
<article class="chapter">

  <header>
    <h1>CHAPTER TITLE</h1>
    <p class="lede">What the reader will be able to do after this chapter, in one or two sentences.</p>
  </header>

  <section id="short-id">
    <h2>Section heading</h2>
    <p>...</p>
  </section>

  <section class="sources" id="sources">
    <h2>Sources</h2>
    <ol>
      <li id="src-KEY"><a href="https://...">Title of the source</a>. <span class="where">Section or page. Retrieved YYYY-MM-DD.</span>
        <span class="extract">research/TRACK.md § heading of the extract</span></li>
    </ol>
  </section>

</article>
</body>
</html>
```

All ten head lines are required, in that order, in every chapter. `chapter.js` builds the rest
at load time: top bar, sidebar with the track's chapters and this chapter's `<h2>` sections,
the eyebrow above the title, the prerequisites strip under the header, the "what you should now
know" box before the sources, prev/next, section anchors and copy buttons. Do not write any of
those by hand, and do not put anything in `<body>` outside `<article class="chapter">`.

Structure rules:

- Exactly one `<h1>`. Sections are `<section id="..."><h2>...</h2>...</section>`; use `<h3>` inside
  them. Give each section a short, stable `id` (a node's `chapter` may point at it).
- Headings say what the section shows ("Why the loss goes down"), not what kind of section it is
  ("Introduction", "Overview").
- First principles first: a concrete example or a figure before the definition, the definition
  before the formula, the formula before the code.
- End the body (before the sources) by connecting to current practice, with dates and citations.

### Components

| Need | Markup |
|---|---|
| Term being defined | `<span class="term">gradient</span>` |
| Link to a concept on the map | `<a class="node" data-node="foundations.gradient"></a>` (leave it empty: title, link and state are filled in) |
| Inline code | `<code>x.shape</code>` |
| Code block | `<pre data-lang="python"><code>...</code></pre>` with `<`, `>` and `&` escaped. Optional spans inside: `<span class="c">` comment, `<span class="o">` program output. The copy button is added for you. `data-nocopy` on the `<pre>` suppresses it. |
| Key idea | `<aside class="callout key"><strong>Key idea</strong><p>...</p></aside>` |
| Pitfall | `<aside class="callout warn"><strong>Common mistake</strong><p>...</p></aside>` |
| Frontier claim | `<aside class="callout frontier"><strong>Frontier, as of YYYY-MM</strong><p>... with a citation</p></aside>` |
| Optional depth | `<details class="deeper"><summary>Going deeper: ...</summary>...</details>` |
| Table | `<div class="table-wrap"><table>...</table></div>`; numeric cells get `class="num"` |
| Verbatim quotation | `<blockquote><p>...</p><footer>Who, where <a class="cite" href="#src-KEY">KEY</a></footer></blockquote>` |

### Maths without a library

Write maths in HTML and Unicode.

- Inline: `<span class="math">y = w·x + b</span>`. Subscripts and superscripts with `<sub>` and
  `<sup>`. Variables are italic by default; wrap upright things in `<span class="rm">` (function
  names such as `softmax`, units) and vectors or matrices in `<b>`.
- Displayed: `<p class="math-block">...</p>`.
- Fraction: `<span class="frac"><span>numerator</span><span>denominator</span></span>`.
- Static matrix: `<span class="mat" data-cols="2"><span>1</span><span>0</span><span>0</span><span>1</span></span>`
  (cells in row order; `data-cols` 1 to 4). For a live matrix use `Viz.matrix`.
- Useful characters: `· × − ± ≤ ≥ ≠ ≈ ∑ ∏ ∂ ∇ ∞ √ ∈ → ↦ α β γ δ ε η θ λ μ σ φ ŷ x̂ ᵀ`. Use the real
  minus sign `−` in prose maths, not a hyphen.
- If a formula needs more than this (nested fractions, big operators with limits), draw it as a
  small inline `<svg>` or, better, replace it with a sentence, a worked number example and code.
  The reader knows Python better than notation: after any formula, show the same thing as a
  few lines of code or as concrete numbers.

## 5. Visualizations (assets/viz.js)

Interactive figures are the point of this handbook. Each chapter should have at least one where
the reader changes something and sees the consequence. Worked examples, with commented source:
`examples/viz-demo.html` (gradient descent on a loss surface, a matrix transforming a grid, a
heatmap with tooltip).

The pattern is always the same: a `<figure>` with an id, then a `<script>` right after it,
wrapped in an immediately-invoked function.

```html
<figure id="fig-line" data-caption="Drag the slider: the line y = w·x pivots around the origin."></figure>
<script>
(function () {
  var s = Viz.state({ w: 1 });                                   // 1. state
  var f = Viz.figure('#fig-line', { title: 'The line y = w·x' }); // 2. frame: f.stage, f.controls, f.readout
  var c = Viz.canvas(f.stage, { height: 260, label: 'A line through the origin with slope w' });
  var p = Viz.plot(c, { x: [-4, 4], y: [-3, 3], equal: true });  // 3. data coordinates
  c.draw = function () {                                         // 4. one function paints everything from state
    p.grid().axes({ xLabel: 'x', yLabel: 'y' });
    p.fn(function (x) { return s.w * x; });
    f.readout.textContent = 'w = ' + Viz.fmt(s.w);
  };
  s.$on(c.redraw);                                               // 5. any state change -> one redraw
  Viz.slider(f.controls, { label: 'w', min: -3, max: 3, step: 0.1, state: s, key: 'w' });
})();
</script>
```

API (every function is documented at its definition in `assets/viz.js`):

| Call | What it gives you |
|---|---|
| `Viz.figure(target, {title, caption})` | The frame. Returns `{root, stage, controls, readout}`. The caption can also come from `data-caption`. |
| `Viz.state(obj)` | Reactive state. `s.key = v` schedules listeners on the next frame; `s.$on(fn)`, `s.$set({...})`, `s.$touch()` (after mutating an array or object in place). |
| `Viz.canvas(stage, {height \| aspect, maxHeight, label})` | A canvas that follows its container's width and handles `devicePixelRatio`. Assign `c.draw = function (c) {...}`; call `c.redraw()`. Inside `draw`, `c.ctx` is a 2D context in CSS pixels, `c.w` × `c.h`, already cleared. It redraws by itself on resize and on theme change. |
| `Viz.plot(c, {x, y, equal, pad})` | Data coordinates. `p.X(x)`, `p.Y(y)`, `p.inv(px, py)`, `p.range()`; drawing: `p.grid()`, `p.axes({xLabel, yLabel, ticks})`, `p.line(points, opts)`, `p.fn(f, opts)`, `p.poly(points, {fill, color})`, `p.dot(x, y, opts)`, `p.arrow(x0, y0, x1, y1, {color, label})` (a vector), `p.text(x, y, str, opts)`, `p.heat(f, {domain \| transform, scale})`, `p.contour(f, levels, opts)`. All return `p`, so they chain. |
| `Viz.pointer(c, {plot, hit, drag, drop, move, leave, click})` | Mouse, pen and touch in data coordinates. `hit` returns a handle id (or null); `Viz.nearest(plot, handles, px, py, radius)` does the hit test for point handles. |
| `Viz.slider`, `Viz.stepper`, `Viz.toggle`, `Viz.select` | Controls bound to a state key: `(parent, {label, state, key, min, max, step, format, options})`. `Viz.button(parent, label, onClick)`. |
| `Viz.loop({tick(dt), interval})` | Animation: `play()`, `pause()`, `toggle()`, `step()`. `tick` advances the model one step; return `false` to stop. `Viz.playbar(parent, loop, {reset})` adds Play/Pause, Step, Reset. |
| `Viz.matrix(parent, rows, {label, digits, editable, onChange, color})` | A bracketed matrix or vector in HTML; `.set(rows)` updates it. |
| `Viz.heatmap(c, rows, {domain, scale, rowLabels, colLabels, values, highlight})` | A matrix as coloured cells (call inside `draw`); returns `{hit(px, py)}` for tooltips. |
| `Viz.scale.sequential(t)`, `Viz.scale.diverging(t)`, `Viz.scale.linear(domain, range)` | Colour for magnitude (`t` in 0..1), for signed values (`t` in −1..1, neutral at 0), and a number-to-number map with `.invert`. `Viz.legend(parent, {scale, domain, label})` draws the key. |
| `Viz.tooltip(stage)` | `tip.show(px, py, text or [[key, value], ...])`, `tip.hide()`. |
| `Viz.svg(stage, {width, height, label})`, `Viz.s(tag, attrs, parent)` | For diagrams that are better as SVG (boxes and arrows, architecture drawings). Use `currentColor` and the CSS variables (`var(--ink)`, `var(--muted)`, `var(--track)`, `var(--line)`) so both themes work. |
| `Viz.theme()` | Colours for canvas drawing: `ink`, `muted`, `grid`, `axis`, `surface`, `accent` (the track colour), `series[0..3]`, `dark`. |
| `Viz.fmt(v, digits)`, `Viz.clamp`, `Viz.lerp` | Number formatting with a real minus sign, and the two usual helpers. |

Rules for figures:

- **Never hard-code a colour.** Take colours from `Viz.theme()` inside `draw` (not once at setup:
  the theme can change) or from `Viz.scale`. The first data series is `theme.series[0]`, the
  second `series[1]`, and so on, in that fixed order; at most four series in one figure. Text is
  always `theme.ink` or `theme.muted`, never a series colour.
- Magnitude uses `Viz.scale.sequential`, signed values use `Viz.scale.diverging`. No rainbow
  scales. Whenever a scale is used, add `Viz.legend`: the sequential ramp runs light-to-dark in
  the light theme and dark-to-light in the dark theme, so never write "darker means more".
- The model is plain numbers and functions; `draw` only paints the state. Do not keep state in
  the DOM.
- Animations never start by themselves. Give them `Viz.playbar`. Anything animated must also be
  steppable.
- Every draggable thing has a visible handle (`p.dot` with radius 6 or more) and the surrounding
  text says it can be dragged.
- Give the canvas a `label`. Put the current numbers in `f.readout` so the figure is usable
  without reading colours.
- A figure shows computed or cited data. If numbers are invented to make a point, the title or
  caption says "illustrative". Never plot invented benchmark results.
- Keep it light: the reference laptop has no GPU. A `draw` should finish in a few milliseconds;
  compute heavy things once, outside `draw`.
- Ids: `fig-<something>`, unique within the page. All figure code lives inside the chapter page,
  inside an IIFE; add no globals and no extra `.js` files.

## 6. Lab cards

Every lab is announced by a card. The card says where it runs, how long it takes and whether
anyone has actually run it.

```html
<section class="lab" data-tier="laptop-cpu" data-time="3 min" data-tested="no"
         data-script="labs/training/bigram.py">
  <h3>Lab: train a bigram model on names</h3>
  <p>What to run and what to look for in the output.</p>
  <pre data-lang="shell"><code>python3 labs/training/bigram.py</code></pre>
</section>

<section class="lab" data-tier="colab-g4" data-time="20 min" data-tested="no"
         data-notebook="labs/compression/quantize-small-model.ipynb">
  <h3>Lab: quantize a small model and measure the damage</h3>
  <p>...</p>
</section>
```

| Attribute | Values |
|---|---|
| `data-tier` | `laptop-cpu`, `colab-g4`, `colab-h100`, `colab-tpu-v6e`. The **cheapest** tier that teaches the point. |
| `data-time` | Wall-clock estimate on that tier, e.g. `3 min`, `1 h`. Include download time. |
| `data-tested` | `no`, or what was actually done: `2026-12-10 · i5-8350U, Python 3.12`. Write anything other than `no` **only** if the lab was run end to end on that tier and you saw it finish. An untested lab is fine; a falsely "tested" one is not. |
| `data-script` | `labs/<track>/<name>.py`. Adds a "View" link. |
| `data-notebook` | `labs/<track>/<name>.ipynb`. Adds "Open in Colab", which links to `https://colab.research.google.com/github/asdfgh0318/frontier-ai-handbook/blob/main/labs/<track>/<name>.ipynb`, and a download link. Do not write that URL by hand. |

A card needs `data-script`, `data-notebook`, or both. The badge, time, tested flag and buttons
are generated; write only the heading, the explanation and (for scripts) the command.

Tier rules:

- The reader's laptop: Intel i5-8350U (8 threads), 23 GB RAM, **no GPU**. A `laptop-cpu` lab must
  finish there in minutes, use no CUDA, and say in the card text what it downloads and how big
  that is.
- Colab tiers are named after the runtime: G4 GPU, H100 GPU, v6e TPU. Do not state what hardware
  those are, their memory or their price unless you cite a source you retrieved (the compute
  track owns that explanation; link its nodes).
- Use a Colab tier only when the point cannot be taught on the laptop. Use H100 or the TPU only
  when G4 cannot teach it, and say in one sentence why.

Lab files:

- **Scripts** (`.py`): run from the repository root as `python3 labs/<track>/<name>.py`. Standard
  library plus the packages named in a comment block at the top (with the `pip install` line).
  Deterministic (fixed seeds). Print what the chapter says the reader will see. No downloads at
  import time, no writes outside `labs/<track>/out/` or a temp directory.
- **Notebooks** (`.ipynb`): valid nbformat 4 JSON. Minimum shape:

  ```json
  {
    "nbformat": 4,
    "nbformat_minor": 5,
    "metadata": {
      "kernelspec": {"display_name": "Python 3", "language": "python", "name": "python3"},
      "language_info": {"name": "python"}
    },
    "cells": [
      {"cell_type": "markdown", "metadata": {}, "source": ["# Title\n", "Tier: Colab G4. Runtime > Change runtime type > G4 GPU.\n"]},
      {"cell_type": "code", "metadata": {}, "execution_count": null, "outputs": [], "source": ["print('hello')\n"]}
    ]
  }
  ```

  The first cell is markdown: title, the tier and how to select that runtime, the expected run
  time, and a link back to the chapter. The second cell checks the runtime (prints the device)
  and fails with a clear message on the wrong one. Commit notebooks with outputs cleared.
  A notebook must be self-contained: it cannot import from the repository unless it clones it.
- Never run code you downloaded while researching. Labs contain code you wrote and understand.
- The repository is private. "Open in Colab" works only for a Google account that has let Colab
  read the reader's private GitHub repositories; say nothing in chapters that assumes otherwise.

## 7. Sources and citations

This is the strictest part of the contract.

- **Nothing about a named project, a number, a benchmark or a technique is written from memory.**
  Retrieve the page, README, model card, paper or transcript and work from that text. Where your
  belief and the source disagree, the source wins.
- Every such claim traces to a **verbatim passage** you retrieved, kept in `research/<track>.md`
  with its URL and section. Papers are downloaded to `papers/` and read with `pdftotext`;
  transcripts go to `research/transcripts/`.
- If a source cannot be retrieved, make no claim from it, and append one line to
  `research/MISSING.md`: `track | what | exact URL | what failed`.
- Write the chapter from the extracts file as it is now, not from your recollection of the
  research. Before you finish, check each sourced sentence against its extract.

Markup. Each source is one entry in the chapter's sources list:

```html
<li id="src-gsq-paper"><a href="https://arxiv.org/abs/XXXX.XXXXX">Authors, "Title"</a>.
  <span class="where">Section 3.2, p. 5. Retrieved 2026-12-10.</span>
  <span class="extract">research/compression.md § S3</span></li>
```

and each sourced claim carries a citation immediately after it:

```html
<p>The method reports X on benchmark Y.<a class="cite" href="#src-gsq-paper">gsq-paper</a></p>
```

- `id` is `src-<key>`, key lowercase with hyphens. The link text inside `<a class="cite">` is
  replaced by the source's number, and the source's text becomes the tooltip.
- Every source entry has an `http(s)` link to the source itself, a `where` (section, page or
  timestamp, and the retrieval date) and an `extract` naming the file under `research/` that
  holds the verbatim passage. The checker verifies that this file exists.
- A citation that points at a missing source is rendered as a red "[source missing]" marker and
  fails the checker.
- Numbers keep their conditions: model, dataset, hardware, date. "3× faster" without "than what,
  on what" is not a claim, it is noise.
- Say "the authors report" for results you did not reproduce. Say "I measured" only for what a
  lab in this repository measured, and link the lab.
- Common knowledge that needs no citation: mathematics you derive on the page, and behaviour the
  reader can verify by running a lab in the chapter.
- Videos and repos on map nodes: only ones you retrieved, with their exact titles.

## 8. Style

- Plain, direct sentences. No filler, no hype, no "in this chapter we will". Say the thing.
- Second person ("you"), present tense.
- One idea per paragraph; paragraphs of two to five sentences.
- Introduce at most one new symbol at a time and say it in words first.
- British or American spelling, but one per chapter.
- No emojis.
- The design is fixed: do not add `<style>` blocks or inline `style` attributes for looks. (Inline
  SVG attributes and widths on figure internals are fine.)
- Dark and light themes both have to work: check both with the toggle in the top bar.

## 9. How to check your work

```
python3 -m http.server 8000        # from the repository root, then open http://localhost:8000/
node tools/check.js <track>        # must print OK
python3 -m py_compile labs/<track>/*.py
```

Also open one chapter directly from disk (`file://`) to confirm it works without a server, and
look at the map with your nodes in it. `index.html?demo=150` shows the map with synthetic nodes
if you want to see it full.

## 10. Checklist

- [ ] `data/map-<track>.js` registers every chapter and every node; all eight node fields present.
- [ ] Ids are `<track>.<slug>`; prerequisites are direct, honest and acyclic; cross-track
      prerequisites are canonical foundations ids or ids that exist in another track's file.
- [ ] If you are the foundations writer: every canonical id is registered.
- [ ] Every chapter is `chapters/<track>/<nn>-<slug>.html`, copied from the template, with the
      `TEMPLATE ONLY` block removed and the ten head lines intact.
- [ ] Every chapter has an `<h1>`, a lede, sections with ids, and a sources section.
- [ ] Every sourced claim has a citation; every source has a link, a `where` and an `extract`;
      every extract exists in `research/<track>.md`.
- [ ] Nothing about a named project is written from memory; unretrievable sources are in
      `research/MISSING.md` and no claim rests on them.
- [ ] Every chapter has at least one interactive figure built with viz.js, with theme colours,
      a caption, a canvas label and a readout.
- [ ] Every lab has a card with tier, time and an honest tested flag; its files exist;
      notebooks are valid JSON; scripts compile.
- [ ] No external resources, no `fetch`, no modules, no absolute paths.
- [ ] Checked in light and dark theme, at phone width, and from `file://`.
- [ ] `node tools/check.js <track>` prints `OK`.
- [ ] No git commands were run; a separate step commits and pushes.
