# Authoring contract

The rules every chapter writer follows. Six tracks are written in parallel, so the site only
holds together if everybody builds the same shapes. If a rule here is in your way, do not work
around it silently: say so in your report.

The handbook is built around the science of learning: a chapter is not prose with figures, it is a
lesson that keeps asking the reader to recall, predict and explain, and its questions come back for
review after days. Section 5 is the part that makes that happen, and it is not optional. The
evidence behind each component is in `research/learning-science.md`; `learn.html` is the reader's
version. A specimen lesson with every component working is `chapters/_template/00-template.html`.

Run the checker before you finish. It must print `OK`:

```
node tools/check.js <your-track>
```

## 0. What you own

| You write | Path |
|---|---|
| Your track's map data and review prompts | `data/map-<track>.js` |
| Your chapters | `chapters/<track>/<nn>-<slug>.html` |
| Your labs | `labs/<track>/` |
| Your extracts | `research/<track>.md` (and raw downloads under `research/`) |

Tracks: `foundations`, `training`, `compression`, `inference`, `harness`, `compute`.

Do **not** edit `index.html`, `review.html`, `learn.html`, anything in `assets/`, `tools/`, `examples/`, `chapters/_template/`,
or another track's files. If you need something the shell does not provide (a new component, a
viz.js helper), write it inside your own chapter and report it.

## 1. Hard technical limits

- **Static, no build, no network.** Plain HTML, the shared CSS, vanilla JS. No frameworks, no CDN,
  no web fonts of your own, no KaTeX/MathJax, no images hot-linked from other sites.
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
- One chapter teaches a handful of concepts (typically 2 to 6 map nodes) in 3 to 6 sections and
  takes 15 to 40 minutes including its questions. Split anything longer. The reader's usual sitting
  is ten minutes on a phone, so he reads a chapter one or two sections at a time: every section
  must be worth stopping after.

## 3. Registering chapters, map nodes and review prompts

Everything the shell shows (the map, the sidebar, prev/next, the prerequisites strip, the home
screen's "next lesson", the review queue and each concept's memory level) is derived from one
file per track: `data/map-<track>.js`. It contains a single call:

```js
window.HANDBOOK.register({
  track: 'compression',

  // Chapters in reading order. Order here = order in the sidebar and for prev/next.
  chapters: [
    { path: 'chapters/compression/01-why-models-are-big.html', title: 'Why models are big', minutes: 20 },
    { path: 'chapters/compression/02-quantization.html', title: 'Quantization', minutes: 30 }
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
  ],

  // Review prompts: the questions asked inside the chapters and brought back for spaced review.
  prompts: [
    { id: 'compression.quantization.what-is-stored',
      q: 'After quantizing a layer to 4 bits, what is stored for each weight instead of a float?',
      a: 'A small integer code (one of 16 values); the float is rebuilt from the code and a shared scale.' },
    { id: 'compression.quantization.which-scheme',
      q: 'A weight matrix has a few huge outliers and you may use only one scale for the whole matrix. Which rounding grid wastes the fewest codes?',
      a: 'A grid clipped below the outliers',
      choices: ['A grid stretched to the largest weight', 'A grid centred on the mean weight'],
      why: 'Stretching to the outliers leaves most codes unused where the bulk of the weights sit.' }
  ]
});
```

Chapter fields: `path` and `title` are required, and so is `minutes`: your honest estimate of the
time to read the chapter and answer its questions (labs not included). The home screen uses it to
tell the reader what fits into the time he has.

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
- Videos and repos in the registration are facts like any other: they obey section 8. So do
  prompts: an answer that states a fact about a named project or a number must be backed by an
  extract exactly as the same sentence in the chapter is.

### Review prompts

A prompt is one question with one answer. The reader meets it in the chapter, directly after the
idea it tests (section 5.2), answers from memory, and grades himself; from then on the shell
brings it back after 5, 14, 30, 60 and 120 days, mixed with prompts from every other track. A
concept's memory level on the map is the lowest level among its prompts. Prompts are therefore
the only thing in your chapter the reader will see again, and the thing that decides what he
still knows in three months. Write them with more care than any paragraph.

| Field | Rule |
|---|---|
| `id` | `<node id>.<slug>`, for example `compression.quantization.what-is-stored`. The node is read off the id, so the node must be one of yours and must be taught in the chapter where the prompt is placed. Slug: lowercase letters, digits, hyphens. **Never rename or reuse an id**: the reader's schedule is stored under it. To retire a prompt, delete it. |
| `q` | The question. Plain text; text between backticks is shown as code. At most about 240 characters. |
| `a` | The answer, as short as it can be while complete. Plain text, backticks for code. At most about 240 characters. For a choice prompt it is the text of the correct option. |
| `why` | Optional. One or two sentences shown under the answer: the reason, or the thing people confuse it with. |
| `choices` | Optional. Two or three **wrong** options. Its presence turns the prompt into a choice prompt: the options are shuffled and the machine grades it. |

How many: **3 to 8 per chapter, and at least one for every node.** Fewer and the concept has no
memory level; more and the review queue outgrows a ten-minute session. Each prompt costs the
reader about six reviews over a year: register a prompt only for something worth that.

Rules for a good prompt (from the prompt-writing guide the research file uses, PROMPTS-1 to 8):

- **One detail per prompt.** If the answer has an "and" that joins two separate facts, write two
  prompts. An answer the reader can get half right cannot be graded with two buttons.
- **Precise.** The question fixes what kind of answer is wanted. Not "What about the learning
  rate?" but "What happens to the loss when the learning rate is above the stable limit?"
- **One right answer, the same every time.** If two knowledgeable readers would answer
  differently, the prompt is a discussion topic: make it an "Explain why" box (section 5.7).
- **Answerable.** A reader who understood the section should get it right most of the time. A
  prompt that almost nobody can answer teaches nothing and is shown to the reader as a leech.
- **Effortful.** The answer must come from memory, not from the wording. Do not ask yes/no
  questions, do not let the question contain the answer, and do not copy a sentence from the
  chapter with a word blanked out: the reader learns the shape of the sentence, not the idea.
- **Ask for the idea, in new words.** Prefer "why", "what happens if", "which way", "what does
  this number tell you" to "what is the definition of". Where you can, ask about a small new case
  instead of the chapter's own example.
- **Stands alone.** It will be read three months later, on a phone, between prompts from other
  tracks. Name the thing it is about ("In gradient descent, ..."); never write "the figure above"
  or "this method".
- **Use a choice prompt only to tell similar things apart**: which of three techniques fits a
  case, which of three changes fixes a symptom. The wrong options must be things a reader could
  really confuse with the right one. For everything else a free-recall prompt is stronger.

Recalling a fact is not the same as being able to use it. Prompts are necessary and not
sufficient; practice problems, labs and "Explain why" boxes carry the rest.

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
<script src="../../assets/lesson.js"></script>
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

All eleven head lines are required, in that order, in every chapter. A real chapter starts with
`<html lang="en">`: the template's `data-demo` attribute and its `examples/demo-data.js` line put a
page in demo mode (its answers are kept apart from the reader's real schedule) and are forbidden
in chapters.

`chapter.js` builds the rest at load time. Do not write any of it by hand, and do not put anything
in `<body>` outside `<article class="chapter">`:

- top bar (with the Review button and its due count), sidebar, eyebrow, prev/next, section
  anchors, copy buttons;
- under the header: reading time, number of sections and questions, lab tiers, and the two reading
  switches ("One section at a time", "Questions only");
- the prerequisites strip, with a note when a prerequisite is unread or has reviews due. It
  warns; it never locks;
- a warm-up box: up to three review prompts from this chapter's prerequisites, when the reader
  has met them;
- before the sources: "What you should now know" (the reader is asked to name the chapter's
  ideas from memory, then sees the list of nodes with their memory level and an "I already know
  this" override), the mixed check (this chapter's prompts mixed with prompts from earlier
  chapters, asked with the chapter folded away), and a line saying when the first review is due.

**Sections are screens.** On a phone the chapter is shown one top-level `<section>` at a time, with
a Next button; the header (with everything up to the first section) is the first screen and the
end matter with the sources is the last. So:

- every top-level child of the article after the header is a `<section id="...">` with an `<h2>`.
  Nothing sits between sections;
- one section teaches one idea and is about two phone screens of prose plus its components. If
  it runs past roughly 400 words of prose, split it;
- never write "above", "below" or "in the next section" about something in another section: it
  is on another screen. Name the section or link its id (the link switches screens);
- a figure, the prediction that opens it, and the text that discusses it are in the same section.

Structure rules:

- Exactly one `<h1>`. Sections are `<section id="..."><h2>...</h2>...</section>`; use `<h3>` inside
  them. Give each section a short, stable `id` (a node's `chapter` may point at it).
- Headings say what the section shows ("Why the loss goes down"), not what kind of section it is
  ("Introduction", "Overview").
- First principles first: a concrete example or a figure before the definition, the definition
  before the formula, the formula before the code. The full order of a lesson is section 5.
- End the body (before the sources) by connecting to current practice, with dates and citations.

### Components

| Need | Markup |
|---|---|
| Term being defined | `<span class="term">gradient</span>` |
| Link to a concept on the map | `<a class="node" data-node="foundations.gradient"></a>` (leave it empty: title, link and memory state are filled in) |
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

## 5. Lesson anatomy: the learning components

A chapter is a lesson with a fixed order. Each component below exists because of a finding in
`research/learning-science.md` (the row of its section 3 is given); none is decoration, and you
do not style, script or wire any of them. You write the markup shown; `lesson.js` does the rest,
stores the reader's answers, and restores them on the next visit.

The order of a chapter:

| # | Part | Component | How many |
|---|---|---|---|
| 1 | Header | `<h1>`, `.lede` | one |
| 2 | Opening question | `.predict` with free text, inside the first section | exactly one |
| 3 | Each teaching section | names first, concrete example, figure with a prediction, formal statement, code, then `.recall` | 3 to 6 sections |
| 4 | Where a procedure is taught | `ol.worked`, then `.practice` with fading problems | at least one of each per chapter that teaches a procedure |
| 5 | Return to the opening question | `.echo` | exactly one |
| 6 | Where the reasoning is least obvious | `.explain` | one or two per chapter |
| 7 | Labs | lab card with a `.predict` before the command and a `.problem` after | as needed |
| 8 | Current practice | prose with dates and citations | one section |
| 9 | Recap, mixed check, next review | generated | do not write |

Ids: every `.predict`, `.practice` and `.explain` needs an `id`, unique in the page
(`predict-<what>`, `practice-<what>`, `explain-<what>`; the opening question is `id="open"`). The
reader's answers are stored under the page path and that id, so do not rename one after the
chapter is published.

### 5.1 The opening question

Row 11. Start with a concrete case or puzzle that the chapter will resolve and that the reader
cannot yet answer, and make him commit to a guess. A wrong guess helps, provided the chapter then
builds on it. Keep it to a minute: one short paragraph of setting, then the question.

```html
<section id="question">
  <h2>What could go wrong with walking downhill?</h2>
  <p>One short paragraph that sets up a concrete case.</p>
  <div class="predict" id="open">
    <p class="ask">You take every step in the downhill direction. Can you still end up higher than you started? Say how, in a few words.</p>
    <div class="reveal"><p>Keep that answer. The section "One step against the slope" settles it.</p></div>
  </div>
</section>
```

A `.predict` with no options and no `data-answer` takes a line of free text and is not graded.
The `.reveal` here must **not** give the answer away: say where the chapter settles it. Later, at
the point where the chapter has resolved the question, quote the reader's guess back and say
what was right or wrong about the common guesses (5.5). An opening question the chapter never
returns to is worse than none.

### 5.2 Recall prompts in the text

Rows 1 to 3. Place each prompt you registered (section 3) directly after the idea it tests, in
the section that teaches it:

```html
<div class="recall" data-prompt="compression.quantization.what-is-stored"></div>
```

Leave the element empty: question, hidden answer, the Forgot / Remembered buttons and the
schedule are filled in. Rules:

- Every registered prompt is placed **exactly once**, in the chapter of its node. A `data-prompt`
  that is not registered, or belongs to another chapter, fails the checker.
- Put it after the paragraph, figure or example that teaches the idea, not at the end of the
  chapter and never before the idea. Spread them: at most two in a row.
- One or two per section. A section without a prompt is a section the reader will not be asked
  about again; decide whether that is what you want.
- Do not write questions and answers into the chapter by hand, and do not use `<details>` as a
  quiz. Only registered prompts reach the review queue.

### 5.3 Predict, then reveal

Row 5. Before the reader sees a result, he commits to a prediction: a choice, a number, a place
in a figure. **Every main figure in a chapter opens with one**, and every chapter has at least
two predictions (the opening question and one tied to a figure). The reader may always skip; a
skipped prediction opens the figure too.

`data-for="<figure id>"` ties a prediction to a figure: the figure is drawn but veiled and inert
until the reader commits or skips. The `.predict` comes directly before the `<figure>`.

**A choice.** Options in a list; mark the right one with `data-correct`. Two to four options, each
something a reader could really expect.

```html
<div class="predict" id="predict-ravine" data-for="fig-gd">
  <p class="ask">When you press Play, what will the point do?</p>
  <ul class="options">
    <li>Slide down the wall and along the floor in a smooth curve</li>
    <li data-correct>Jump from wall to wall, creeping along the floor</li>
    <li>Fly out of the picture</li>
  </ul>
  <div class="reveal"><p>What happens and why, and what to try in the figure now.</p></div>
</div>
<figure id="fig-gd" data-caption="..."></figure>
```

Leave out `data-correct` on every option if there is no right answer yet (the prediction is then
recorded, not graded).

**A number.** `data-answer`, `data-min` and `data-max` are required; `data-step` (default 1) sets
the slider's grain, `data-tolerance` (default 0) how close counts as right, `data-unit` an
optional unit shown after the value. Choose a range that does not put the answer in the middle.

```html
<div class="predict" id="predict-step" data-for="fig-step"
     data-answer="0.5" data-tolerance="0.05" data-min="-1" data-max="1.5" data-step="0.05">
  <p class="ask">You are at w = 1, where the slope is 2. The learning rate is 0.25. Where is w after one step?</p>
  <div class="reveal"><p>The step is 0.25 × 2 = 0.5, taken against the slope, so w goes from 1 to 0.5.</p></div>
</div>
```

**A place in the figure.** `data-input="figure"`: the reader makes the prediction by tapping or
dragging in your figure. The figure is not veiled (so no `data-for`); your figure script must
hold back the truth until the prediction is locked in.

```html
<div class="predict" id="predict-tap" data-input="figure">
  <p class="ask">Tap the plot where w will be after three steps.</p>
  <div class="reveal"><p>...</p></div>
</div>
<figure id="fig-tap" data-caption="Tap to place your guess. The hollow marker is your prediction."></figure>
<script>
(function () {
  var s = Viz.state({ guess: null, locked: false });
  // ... Viz.figure, Viz.canvas, Viz.plot as in section 6; in draw(): show the truth only if s.locked ...
  Viz.pointer(c, { plot: p, click: function (x) {
    if (s.locked) return;
    s.guess = Math.round(x * 10) / 10;
    // (block id, label shown to the reader, value, correct: true | false | null)
    HANDBOOK.lesson.propose('predict-tap', 'w = ' + Viz.fmt(s.guess, 1), s.guess, Math.abs(s.guess + 1.728) < 0.15);
  } });
  document.getElementById('predict-tap').addEventListener('handbook:predict', function (e) {
    if (!e.detail.skipped) s.guess = e.detail.value;
    s.locked = true;       // fires on lock-in, on skip, and on a later visit (e.detail.restored)
  });
})();
</script>
```

**The event.** Every `.predict` dispatches `handbook:predict` on itself when the reader locks in
or skips, and again on a later visit when the stored answer is restored. `e.detail` is
`{id, label, value, correct, skipped, restored}`: `value` is the option index, the number, the
text, or what you passed to `propose`. Use it to draw the reader's prediction into the figure
next to the truth (`p.dot(x, y, {hollow: true, label: 'your prediction'})`: hollow is reserved
for the reader's prediction). `HANDBOOK.lesson.predicted('predict-tap')` returns the stored
record or `null`. Add the listener in the figure's script, as above; the event is sent after all
scripts in the page have run, so the order of the two elements does not matter.

The `.reveal` is shown after the commitment. Write it as feedback: what happens, why, and what
to do in the figure next. Do not write "Correct!" or "Wrong": the component states the verdict.

### 5.4 Worked example, then fading practice

Rows 6 and 7. Whenever the chapter teaches a procedure (a calculation, a derivation, reading a
shape, choosing a method, writing a function), teach it as: one fully worked example, then the
same kind of problem with the last step left to the reader, then with more steps left, then a
bare problem. A novice learns more from the worked example than from being thrown at the problem;
the support has to fade because it turns into clutter once he can do it.

**The worked example**: an ordered list. Each step is one move, with the reason for it in
`<p class="why">`. Steps are revealed one at a time; "Show all steps" is added for returning
readers. Three to six steps.

```html
<ol class="worked">
  <li><p>Find the slope where you stand: 2w = 2 × 3 = 6.</p>
    <p class="why">The slope says how fast the loss changes if w grows.</p></li>
  <li><p>Scale it by the learning rate: 0.1 × 6 = 0.6.</p>
    <p class="why">The slope gives a direction and a steepness, not a distance.</p></li>
  <li><p>Subtract: w = 3 − 0.6 = 2.4.</p>
    <p class="why">The loss rises to the right, so lower loss is to the left.</p></li>
</ol>
```

**The practice set**: a `.practice` holding two to four `.problem`s, shown one at a time, each
unlocked by finishing the one before. A problem is a statement, optionally an `ol.steps` in
which the steps the reader must do himself carry `class="blank"`, an answer, and a `.solution`.

```html
<div class="practice" id="practice-step">

  <!-- 1: the last step is the reader's -->
  <div class="problem" data-answer="1.5" data-tolerance="0.001">
    <p>Start at w = 2 with learning rate 0.125. Where is w after one step?</p>
    <ol class="steps">
      <li>Slope: 2 × 2 = 4.</li>
      <li>Step size: 0.125 × 4 = 0.5.</li>
      <li class="blank">Subtract: 2 − 0.5 = 1.5.</li>
    </ol>
    <div class="solution"><p>w = 2 − 0.5 = <strong>1.5</strong>. The loss fell from 4 to 2.25.</p></div>
  </div>

  <!-- 2: the last two steps -->
  <div class="problem" data-answer="-1" data-tolerance="0.001">
    <p>Start at w = −2 with learning rate 0.25. Where is w after one step?</p>
    <ol class="steps">
      <li>Slope: 2 × (−2) = −4.</li>
      <li class="blank">Step size: 0.25 × (−4) = −1.</li>
      <li class="blank">Subtract: −2 − (−1) = −1.</li>
    </ol>
    <div class="solution"><p>...</p></div>
  </div>

  <!-- 3: a bare problem, here answered by a choice -->
  <div class="problem">
    <p>Start at w = 1 with learning rate 1.1 and take one step. What happened to the loss?</p>
    <ul class="options">
      <li data-why="Compute the new w first: 1 − 1.1 × 2.">It fell, because the step was against the slope</li>
      <li data-why="The step is 2.2 long, more than twice the distance to the bottom.">It stayed the same</li>
      <li data-correct>It rose, although the step was against the slope</li>
    </ul>
    <div class="solution"><p>Slope 2, step 2.2, new w = −1.2. The loss went from 1 to 1.44 ...</p></div>
  </div>
</div>
```

- A problem is answered either by a number (`data-answer`, with `data-tolerance` and an optional
  `data-unit`; a decimal comma is accepted) or by a choice (`ul.options` with exactly one
  `data-correct`). Every wrong option carries `data-why`: one sentence that says what that
  mistake overlooks, without giving the answer. It is the feedback for that option.
- Write the full text of a blank step, including its result: it is hidden until the problem is
  solved or the reader asks for the solution, and then shown in place.
- `.solution` is required. It is shown after a right answer and on "Show the solution" (offered
  after a first wrong try). It restates the whole path and ends on the answer in `<strong>`, so
  the reader can find the first step where his own differs.
- Change the numbers and the surface between problems, keep the procedure. The last problem
  should be the one that needs judgment, not just the routine.
- Problems are for doing. Do not turn a recall prompt into a problem or the other way round: a
  problem is not reviewed later, a prompt is.

### 5.5 Coming back to the opening question

Where the chapter has resolved the opening question, quote the reader's own guess back:

```html
<p>That last problem is the answer to the opening question. Your answer there was:
<span class="echo" data-from="open"></span>. A step can point downhill and still land higher, when ...</p>
```

`data-from` is the id of the opening `.predict`. Leave the span empty; write the sentence so that
it reads correctly with a quoted answer, with "skipped", and with a note that no answer was given.

### 5.6 Concrete before formal, names before use

Rows 8 and 14. No component; a rule of order inside every section, and the checker cannot see
it, so you must.

1. **Names first.** Define the one or two new terms of the section in plain words, each as a
   `<span class="term">`, before the figure or example that uses them. At most two new terms per
   section.
2. **A concrete case with real numbers**, worked in prose or shown in a figure.
3. **Then the general statement**, then the formula, then the same thing as code.
4. Labels go on the figure itself (`p.text`, `label` options), not in a paragraph the reader has
   to hold in his head. A figure and the sentence that explains it are never in different sections.
5. Anything that can be skipped without losing the thread (a derivation, history, an edge case)
   goes into `<details class="deeper">`. Anything that is only there to be interesting goes out.

### 5.7 Explain why

Row 9. At the one or two steps of the chapter where the reasoning is least obvious, ask the
reader to explain it in his own words, then show a model explanation to compare with. It is
not graded and it costs the reader a couple of minutes, so more than two per chapter is too many.

```html
<div class="explain" id="explain-minus">
  <p class="ask">The update is w − η · slope. Why minus, for both a positive and a negative slope?</p>
  <div class="model">
    <p>The slope is the direction in which the loss increases as w grows. If it is positive ...</p>
  </div>
</div>
```

Ask "why does this step follow", "why would the other way fail", "what would change if". Do not
ask for a definition (that is a recall prompt), and do not offer options: choosing an
explanation from a list showed no detectable effect in the meta-analysis the research file cites.
The model explanation is three to five sentences and uses only what the chapter has taught so far.

### 5.8 Labs: predict before, check after

A lab card (section 7) contains a prediction before the command and one question about the
output after it, so that running the lab is an experiment and not a recital:

```html
<section class="lab" data-tier="laptop-cpu" data-time="2 min" data-tested="no" data-script="labs/foundations/lr-sweep.py">
  <h3>Lab: watch the loss for three learning rates</h3>
  <p>What the script does, what it downloads, what to look for.</p>
  <div class="predict" id="predict-lab">
    <p class="ask">Before you run it: with learning rate 1.0, starting at 1, what will the loss do over ten steps?</p>
    <ul class="options"><li>Fall to zero</li><li data-correct>Stay exactly where it is</li><li>Grow without bound</li></ul>
    <div class="reveal"><p>Each step multiplies w by −1 ...</p></div>
  </div>
  <pre data-lang="shell"><code>python3 labs/foundations/lr-sweep.py</code></pre>
  <div class="practice" id="practice-lab">
    <div class="problem" data-answer="0.25" data-tolerance="0.005">
      <p>After you ran it: what loss did it print after the first step with learning rate 0.25?</p>
      <div class="solution"><p>0.25: w went from 1 to 0.5, and 0.5² = 0.25.</p></div>
    </div>
  </div>
</section>
```

The answer to the question must be deterministic (fixed seeds) and must be something the script
prints. Lab files follow the same fade where a lab teaches code: a cell to read and run, a cell
with a marked gap to complete, a cell to write. The card gets an "I ran this lab" tick for the
reader; labs he has not ticked are listed on the home screen as "for when you are at a computer".

### 5.9 What you must not add

- **No decoration**: no stock pictures, no mascots, no "fun facts", no motivational lines, no
  "Great job!". Every element on a screen carries the idea or is cut (row 8).
- **No scores, points, badges, streaks or countdowns** in chapter text, and no progress claims
  ("you have now mastered ..."). The shell shows what the reader has recalled after a gap, and
  nothing else counts as progress (rows 4 and 15).
- **No summary at the top** and no "key takeaways" list at the end: the recap is generated, and it
  asks the reader to produce the takeaways before it shows them.
- **No hover-only content.** The reader is on a phone: anything a tooltip would hold is shown on
  tap and written into the figure's readout. No control smaller than 44 px (the shared controls
  already comply), no fixed widths that force sideways scrolling; wide tables go in `.table-wrap`.
- **No hand-made quiz, accordion-as-quiz or custom storage.** If a component here does not fit,
  report it.

## 6. Visualizations (assets/viz.js)

Interactive figures are the distinctive part of this handbook, and also its least proven part:
the research file found little evidence that an interactive figure teaches better than a static
one, and good evidence that making the reader predict does. So a figure here is built to be
predicted, then read, then played with, in that order. Each chapter has at least one. Worked
examples, with commented source: `examples/viz-demo.html` (a choice that opens a figure, a
prediction made by tapping inside a figure, a number that opens a matrix figure, a heatmap that
answers to a tap).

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

- **Every main figure opens with a prediction** (section 5.3) and draws the reader's prediction
  next to the truth where that is possible (`p.dot(..., {hollow: true})`).
- **The default view makes the point.** A reader who commits, looks and never touches a control
  must still see what the figure is for. Start the state at the instructive setting (the learning
  rate that zigzags, not the one that converges quietly); controls are for going further.
- **Tap, not hover.** `Viz.pointer`'s `click` and `drag` work with a finger; `move` does not
  exist on a phone. Whatever a tooltip shows must also appear on tap and in `f.readout`.
- **Labels on the figure**, next to the thing they name. A caption says what to do and what to
  look at, in one or two sentences.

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

## 7. Lab cards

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

A card needs `data-script`, `data-notebook`, or both. The badge, time, tested flag, buttons and
the reader's "I ran this lab" tick are generated; write the heading, the explanation, the
prediction before and the question after (section 5.8), and (for scripts) the command. A lab is
never required for reading on: the reader is usually on a phone, and the chapter must make
sense to someone who will run the lab next week.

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
- The repository is public, and the site is served by GitHub Pages from its root. Everything
  you commit is published: no credentials, no personal data, nothing downloaded that you may not
  redistribute (papers stay as extracted text under `papers/`, as they are now).

## 8. Sources and citations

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
- Review prompts, predictions, practice solutions and model explanations are chapter text: the
  same rule applies to every fact in them. A prompt's answer has no room for a citation, so the
  fact must also be stated, with its citation, in the section where the prompt is placed.

## 9. Style

- Plain, direct sentences. No filler, no hype, no "in this chapter we will". Say the thing.
- Second person ("you"), present tense.
- One idea per paragraph; paragraphs of two to five sentences. One idea per section (section 4).
- Introduce at most one new symbol at a time and say it in words first.
- British or American spelling, but one per chapter.
- No emojis.
- The design is fixed: do not add `<style>` blocks or inline `style` attributes for looks. (Inline
  SVG attributes and widths on figure internals are fine.)
- Dark and light themes both have to work: check both with the toggle in the top bar.
- Phone first: check every chapter at 390 px wide, in "One section at a time" mode, with a
  finger-sized pointer in mind.

## 10. How to check your work

```
python3 -m http.server 8000        # from the repository root, then open http://localhost:8000/
node tools/check.js <track>        # must print OK
python3 -m py_compile labs/<track>/*.py
```

Also open one chapter directly from disk (`file://`) to confirm it works without a server, and
look at the map with your nodes in it. `index.html?demo=150` shows the map with synthetic nodes
if you want to see it full.

Then read your chapter the way the reader will: narrow the window to 390 px, answer every
prediction, prompt, problem and explanation, and run the mixed check at the end. Anything you
answer is stored in your browser as real progress; "Progress and backup" on the home screen has
"Erase everything on this device". To see reviews fall due without waiting five days, use the
specimen: `index.html?demo` runs the home screen and the review queue on the template's prompts
with a clock you can move forward, in storage kept apart from real progress.

The checker reads your data file and your chapters and verifies what it can: the registration,
prompt ids and fields, that every prompt is placed exactly once and every node has one, the
count per chapter, the eleven head lines, ids and required parts of every component, citations
and sources, lab cards and files. It cannot judge whether a prompt is good, whether the
concrete example comes first, or whether a figure makes its point untouched. Those are yours.

## 11. Checklist

- [ ] `data/map-<track>.js` registers every chapter (with `minutes`), every node (all eight fields)
      and every prompt.
- [ ] Ids are `<track>.<slug>`; prerequisites are direct, honest and acyclic; cross-track
      prerequisites are canonical foundations ids or ids that exist in another track's file.
- [ ] If you are the foundations writer: every canonical id is registered.
- [ ] Every chapter is `chapters/<track>/<nn>-<slug>.html`, copied from the template, with the
      `TEMPLATE ONLY` lines removed (no `data-demo`, no `demo-data.js`) and the eleven head lines
      intact.
- [ ] Every chapter has an `<h1>`, a lede, 3 to 6 sections with ids and an `<h2>` each, and a
      sources section; nothing sits between sections; each section is one idea.
- [ ] Every chapter has 3 to 8 prompts and every node at least one; prompt ids are
      `<node id>.<slug>`; each is placed exactly once with `<div class="recall" data-prompt>`,
      directly after the idea it tests.
- [ ] Every prompt read alone, three months later, still makes sense, has one right answer, is
      not answerable from its wording, and is not a chapter sentence with a blank.
- [ ] The first section ends in an opening question (`.predict#open`, free text) and the chapter
      quotes the answer back with `.echo` where it resolves the question.
- [ ] Every main figure opens with a `.predict` (`data-for`, or `data-input="figure"`), and its
      default view makes the point without touching a control.
- [ ] Every procedure has an `ol.worked` with a `.why` per step and a `.practice` whose problems
      fade (last step blank, more steps blank, bare problem); every problem has an answer and a
      `.solution`; every wrong option has `data-why`.
- [ ] One or two `.explain` boxes with a model explanation.
- [ ] In every section: terms defined before use, a concrete case before the general statement.
- [ ] Every `.predict`, `.practice` and `.explain` has a unique id.
- [ ] No decoration, no praise, no points or streaks, no hand-made quizzes, no summary lists.
- [ ] Every sourced claim has a citation; every source has a link, a `where` and an `extract`;
      every extract exists in `research/<track>.md`.
- [ ] Nothing about a named project is written from memory; unretrievable sources are in
      `research/MISSING.md` and no claim rests on them.
- [ ] Every chapter has at least one interactive figure built with viz.js, with theme colours,
      a caption, a canvas label and a readout.
- [ ] Every lab has a card with tier, time and an honest tested flag, a prediction before the
      command and a question after it; its files exist; notebooks are valid JSON; scripts compile.
- [ ] No external resources, no `fetch`, no modules, no absolute paths.
- [ ] Checked in light and dark theme and from `file://`; read through at 390 px, one section at
      a time, answering everything, including the mixed check.
- [ ] `node tools/check.js <track>` prints `OK`.
- [ ] No git commands were run; a separate step commits and pushes.
