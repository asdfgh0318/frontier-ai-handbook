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

**Status: work in progress.** The site shell, the authoring contract and the tooling are in
place. Chapters are being written track by track; a track with no chapters yet shows as empty on
the map.

## Open it

No build step, no dependencies, no network access needed.

```
# either open index.html directly in a browser (file:// works), or:
python3 -m http.server 8000
# then open http://localhost:8000/
```

The landing page is the **knowledge map**: every concept is a box, an arrow runs from a
prerequisite to the concept that needs it, and the six tracks are lanes. Click a box for its
summary, chapter, videos and repositories. Mark concepts as learned (stored in your browser's
localStorage, nowhere else) and switch on "What can I learn next" to see the concepts whose
prerequisites you have all learned.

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
`python3 labs/<track>/<name>.py`. Notebooks have an "Open in Colab" button; because this
repository is private, that works only for a Google account that has allowed Colab to read its
private GitHub repositories.

## Structure

```
index.html                    landing page: the knowledge map
chapters/<track>/NN-slug.html chapters (one shared template)
chapters/_template/           the chapter template, with every component rendered
data/map-<track>.js           per track: its chapter list and its map nodes
assets/core.js                registry, "learned" store, theme, shared components
assets/map.js                 the knowledge map
assets/chapter.js             builds each chapter page around its content
assets/viz.js                 toolkit for interactive figures
assets/style.css              the one stylesheet (light and dark)
examples/viz-demo.html        worked examples of viz.js widgets
labs/<track>/                 lab scripts (.py) and Colab notebooks (.ipynb)
research/<track>.md           verbatim extracts from the sources, per track
research/transcripts/         video transcripts
research/MISSING.md           sources that could not be retrieved
papers/                       downloaded papers (PDFs are not committed)
source-screenshots/           the chat thread the brief came from
tools/check.js                contract checker: node tools/check.js
CONTRACT.md                   the rules chapter writers follow
```

Everything is plain HTML, CSS and JavaScript loaded with `<script>` tags. There is no framework,
no CDN and no `fetch()`, so the site works from `file://`, from any static server and from
GitHub Pages.

## Sources, and which text is authoritative

Many of the projects described here are recent. Chapters are written from retrieved sources, not
from memory: every factual claim about a project, a number or a technique carries a citation, and
the passage it rests on is kept verbatim, with its URL, in `research/<track>.md`.

**Where a chapter and its source disagree, the source wins.** The chapters are derived
documents; the extracts under `research/` are the authority, and the original source is the
authority over the extract. Sources that could not be retrieved are listed in
`research/MISSING.md`, and no claim is made from them.

## Contributing

Read `CONTRACT.md`, copy `chapters/_template/00-template.html`, and run `node tools/check.js`
before you finish.
