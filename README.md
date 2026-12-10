# Frontier AI Handbook

An interactive, static handbook for learning frontier AI, written for a working programmer with
no machine-learning background. It explains from first principles and climbs to current
practice.

It grew out of five questions:

1. How do you train a good model?
2. How do you compress a model (for example, a model of about 70 GB down to 12 to 15 GB while keeping nearly full quality)?
3. How do you host a good model?
4. How do you build an efficient model (architecture)?
5. How do you build a good harness?

plus inference engineering (kernels, serving as a service) and the compute you can reach from a
laptop and Google Colab.

**Status (2026-12-10): all six tracks are written.** 54 chapters, 179 concepts on the map, 350
review prompts, 62 labs. The laptop labs were run on the reference laptop; **none of the ten
Colab notebooks has been run on Colab**, and two laptop labs that need a local llama.cpp build
have not been run either. `STATUS.md` says what was verified and how, what is untested, which
sources are still missing, and the known gaps. Read it before relying on a number.

Live site: https://asdfgh0318.github.io/frontier-ai-handbook/ (GitHub Pages, served from the
repository root). `index.html?demo` runs the whole learning loop on two specimen lessons without
touching real progress.

## Open it

No build step, no dependencies, no network access needed.

```
# either open index.html directly in a browser (file:// works), or:
python3 -m http.server 8000
# then open http://localhost:8000/
```

## How it teaches

The handbook is built around what the research on learning supports, and it says how strong that
support is. `learn.html` is the reader's explanation; `research/learning-science.md` holds the
extracts it is written from and governs where the two disagree.

- **A chapter is a lesson, not a text.** It opens with a question the reader commits to, asks for
  a prediction before each main figure opens, shows worked examples one step at a time and then
  fades the steps out of the practice problems, asks for an explanation in the reader's own
  words at the hard steps, and ends with a closed-book check that mixes in earlier chapters.
- **Questions come back.** Each chapter registers 3 to 8 recall prompts. Answering one in the
  text puts it into a single review queue across all tracks; it returns after 5, 14, 30, 60 and
  120 days, moves up one level when remembered and down one when forgotten. `review.html` asks
  the due prompts one per screen, at most 12 in a block.
- **The home screen is a session.** It shows what is due for review, the next lesson (or where
  you stopped), and when to come back; then the **knowledge map**: every concept is a box, an
  arrow runs from a prerequisite to the concept that needs it, and the six tracks are lanes.
- **Progress is what you recalled after a gap.** A concept on the map shows its memory level
  (the lowest level among its prompts), not whether you scrolled past it. "I already know this"
  is an explicit override and is drawn differently. Prerequisites warn; nothing is locked.
- **No points, no streaks, no alarms.** A calendar records the days you studied.
- **On a phone** a chapter is read one section at a time; on a wide screen it scrolls. The site
  installs as a web app and reads offline once opened online.

Everything you do is stored in your browser's localStorage and nowhere else. "Progress and
backup" on the home screen saves it to a file or a copyable code and imports it on another
device.

## Tracks

| Track | What it covers |
|---|---|
| Foundations | The maths and the mechanics: vectors, gradients, neural networks, attention, the transformer |
| Training and architecture | How a good model is trained, and how an efficient one is designed |
| Compression | Making a large model small while keeping its quality |
| Hosting and inference | Serving a model: runtimes, kernels, batching, running it as a service |
| Agent harnesses | The program around the model: tools, context, loops, evaluation |
| Compute | The hardware you can reach: a laptop CPU, Colab G4 and H100 GPUs, the v6e TPU |

## Lab tiers

Every lab carries a badge saying where it runs, and uses the cheapest tier that teaches the point.

| Badge | Needs |
|---|---|
| Laptop CPU | A laptop without a GPU. The reference machine is an Intel i5-8350U (8 threads) with 23 GB RAM. |
| Colab G4 | A Google Colab runtime with the G4 GPU |
| Colab H100 | A Google Colab runtime with the H100 GPU |
| Colab TPU v6e | The Google Colab v6e TPU runtime |

Each lab card also shows a time estimate and whether the lab has been **tested** (someone ran it
end to end on that tier) or is **untested**. Scripts run from the repository root:
`python3 labs/<track>/<name>.py`. Notebooks have an "Open in Colab" button, which opens the
notebook from this public repository.

## Structure

```
index.html                    home: today's session, the knowledge map, tracks, progress and backup
review.html                   the review queue: due prompts, one per screen
learn.html                    how to learn with this handbook, and the evidence behind it
chapters/<track>/NN-slug.html chapters (one shared template)
chapters/_template/           the chapter template: a specimen lesson with every component
data/map-<track>.js           per track: its chapters, its map nodes and its review prompts
assets/core.js                registry, learning state (review schedule, overrides, backup), theme, shared components
assets/lesson.js              lesson components: recall prompts, predictions, worked examples, practice, explanations
assets/chapter.js             builds each chapter page around its content; warm-up, recap, mixed check, sections as screens
assets/home.js                the session panel and the backup panel on the home page
assets/review.js              the review page
assets/map.js                 the knowledge map
assets/viz.js                 toolkit for interactive figures
assets/style.css              the one stylesheet (light and dark)
examples/viz-demo.html        specimen: figures that open with a prediction
examples/demo-data.js         registration for the two specimen pages (demo mode only)
sw.js, manifest.webmanifest   offline reading and installation as a web app
labs/<track>/                 lab scripts (.py) and Colab notebooks (.ipynb)
research/<track>.md           verbatim extracts from the sources, per track: these govern the chapters
research/learning-science.md  the learning research the design follows: this governs learn.html
research/<track>-src/, raw/   text copies of the fetched sources the extracts were taken from
research/transcripts/         video transcripts
research/MISSING.md           sources that could not be retrieved
papers/                       downloaded papers (PDFs are not committed)
source-screenshots/           the chat thread the brief came from
tools/check.js                contract checker: node tools/check.js
CONTRACT.md                   the rules chapter writers follow
STATUS.md                     what was verified and how, what is untested, missing sources, known gaps
.nojekyll                     tells GitHub Pages to serve the files as they are
```

The six tracks have nine chapters each: `foundations`, `training`, `compression`, `inference`,
`harness`, `compute`.

Everything is plain HTML, CSS and JavaScript loaded with `<script>` tags. There is no framework,
no script CDN and no `fetch()`, so the site works from `file://`, from any static server and from
GitHub Pages. (The stylesheet asks Google Fonts for its typefaces and falls back to system fonts
without a network.)

Demo mode: `index.html?demo`, `review.html?demo` and the two specimen pages keep their learning
state under a separate storage prefix, so trying them never touches real progress. The demo home
screen has a clock you can move forward to watch reviews fall due.

## Sources, and which text is authoritative

Many of the projects described here are recent. Chapters are written from retrieved sources, not
from memory: every factual claim about a project, a number or a technique carries a citation, and
the passage it rests on is kept verbatim, with its URL, in `research/<track>.md`.

**Where a chapter and its source disagree, the source wins.** The chapters are derived
documents; the extracts under `research/` are the authority, and the original source is the
authority over the extract. Sources that could not be retrieved are listed in
`research/MISSING.md`, and no claim is made from them. `STATUS.md` and this README are derived
documents too: where either disagrees with the files it describes, the files govern.

## Contributing

Read `CONTRACT.md`, copy `chapters/_template/00-template.html`, and run `node tools/check.js`
before you finish. `node tools/check.js --specimen` checks the specimen pages against the same
lesson rules.
