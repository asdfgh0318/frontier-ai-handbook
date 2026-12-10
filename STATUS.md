# Status

Written 2026-12-10 by the final verification pass, from the files as they stood that day. This is
a derived document: where it disagrees with the chapters, the extracts under `research/` or
`research/MISSING.md`, those files govern. If any of them changes, this file is stale until it is
re-checked.

## What exists

- 6 tracks, 9 chapters each: 54 chapters, 179 concepts on the map, 350 review prompts.
- 62 lab cards: 52 Python scripts and 10 Colab notebooks.
- `learn.html`, written from `research/learning-science.md`.
- No track failed to complete.

## What was verified, and how

**Contract.** `node tools/check.js` passes for every track and overall (run again after the last
edit).

**Claims against sources.**
- A script compared every quoted passage in the chapters (1,034) with the track's extracts file,
  the local source copies and the transcripts, and every number in a cited paragraph (1,603) with
  the extracts. Whatever did not match was read by eye. Nearly all of it was the author's own
  labelled arithmetic, example text, or headings picked up as quotes.
- About 300 further claims were checked by reading the cited paragraph and finding the passage:
  GSQ and RCO and the Qwen4-35B-A3B release (compression 8 and 9), Engram and Qwen3.8-Flash-Next
  and speedrun record 92 (training 6 and 7), megakernels and PTX/SASS (inference 8 and 9), Strata
  (inference 1 to 6), FreeHand (harness 1 to 9), the Colab runtimes and compute units (compute 3
  and 4), and every extract that `learn.html` cites (69 keys).
- 11 statements were changed:
  - training 9: a quotation about AA-AnalystAgent was not verbatim; now it is.
  - compression 9: "a penalty method" is now "a plain Lagrangian penalty", as the source says.
  - inference 3: the Strata first-token figures now say what was measured (routing a follow-up to
    the slot that holds its cache).
  - inference 9: a reference to "the figure in the previous section" pointed at the wrong place.
  - foundations 6 and 7: three transcript quotations had spoken filler removed without a mark;
    they now show the omissions, and one paraphrase is no longer in quotation marks.
  - training 6 and its review prompt: record 92 was described as cutting the time "from 73.9 to
    39.9 seconds"; the source compares it with record 89 re-run on the same machine (record 91 is
    listed at 1.126 minutes), and the text now says that.
  - compute 4: "paying does not lift" the 12-hour limit was stronger than the FAQ; the extract
    file lists this as not confirmed, and the chapter now says so.
  - inference 1: states that its H100 peak figure (939 TFLOPS, as quoted by its source) differs
    from the 990 the Compute track uses from another source.
- One passage that a chapter relied on was in the downloaded paper but not in the extracts
  (Qwen3.8-Flash-Next, "leads ... on eight and trails it on the rest by at most 2.6 points"). It
  was added to `research/training.md` as QWEN-2b.

**In a browser** (headless Chromium, served by `python3 -m http.server`).
- 57 pages (home, review, learn, 54 chapters) loaded at 390 x 844 with touch and at 1280 x 800.
  On the phone every section was stepped through with the Next button and every figure (85) was
  operated: sliders, checkboxes, selects, buttons, drags. Result after the fixes: no console
  errors, no failed requests, no horizontal scrolling, no figure wider than the screen, no blank
  canvas, no touch target under 44 px among the controls measured.
- All 85 figures were screenshotted at 390 px in the dark theme and looked at; one track
  (inference) also in the light theme.
- Knowledge map, phone and desktop: open a concept, tick "I already know this", reload; the
  state persisted. 179 nodes, 319 arrows, no dangling prerequisite id, no orphan node.
- Learning loop: one chapter per track read to the end, 44 prompts answered, the clock moved
  forward six days, and the review queue worked through to its end screen (48 cards graded,
  prompts from all six tracks).
- Offline: with the service worker allowed, the cache `handbook-v3` filled (74 entries) and the
  home page, two chapters, the review page and `learn.html` loaded with the network switched off.

**Fixed in the shared shell.** Long inline code widened six chapters past the screen; several
controls were smaller than 44 px; long labels squeezed sliders to a few pixels; `viz.js` used one
tick step for both axes. `sw.js` VERSION is now `v3`. Three figures had clipped or colliding
labels (training 5, inference 1) and were corrected.

**Structure.** 2,121 local links and anchors resolve; no path starts with `/`; `.nojekyll` is
present. Every lab card names a file that exists and every lab file has a card. All ten notebooks
parse as JSON; "Open in Colab" is built from `asdfgh0318/frontier-ai-handbook`, branch `main`.

**Labs.** All 52 scripts were run once more from a scratch copy with the repository's `.venv`.
49 finished with exit status 0. The other three behaved as written: `labs/compute/resume_demo.py`
ends in a simulated crash on purpose, and the two llama.cpp labs stop and ask for their arguments
(see the next section). Only the exit status was checked for most of them; the numbers a chapter
prints "from my run" were compared in a few cases, not all.

**Learning design.** Every chapter has exactly one opening prediction, a prediction tied to a
figure, an echo of the opening guess, one or two "Explain why" boxes and 3 to 8 recall prompts.
All 350 prompts were linted (length, stand-alone wording, choices, node ids); four multiple-choice
prompts whose correct option gave itself away by its length were shortened. `learn.html` was
compared with `research/learning-science.md` claim by claim and agrees with it.

## Untested

- **Every Colab notebook.** None has been run on Colab, and none has saved outputs:
  - G4: `labs/foundations/char_gpt_g4.ipynb`, `labs/training/small-gpt-precision-g4.ipynb`,
    `labs/training/lora-peft-g4.ipynb`, `labs/compression/ptq-perplexity-sweep-g4.ipynb`,
    `labs/inference/vllm_concurrency_sweep.ipynb`, `labs/inference/ptx_sass_reading.ipynb`,
    `labs/compute/gpu-roofline.ipynb`
  - H100: `labs/compression/gsq-smoke-test-h100.ipynb`, `labs/inference/megakernel_demo.ipynb`
  - TPU v6e: `labs/compute/jax-gpt-tpu-v6e.ipynb`
  Their time estimates are guesses. Their cards say "untested".
- **Two laptop labs that need a local llama.cpp build and a model file:**
  `labs/inference/llamacpp_bench.py` and `labs/compression/llamacpp-quant-sweep.py`. Their cards
  say "untested".
- No real phone. Nothing was tried in Safari or on iOS, and the site was not installed as an app.
- The light theme was looked at for one track only.
- The live GitHub Pages URL was not loaded; the check was local, plus an inspection of paths.

## Sources still missing

From `research/MISSING.md`, which is the authoritative list (it also records what was tried). No
claim in the handbook rests on any of these.

Harness
- The X article linked from the DeepSeekHarness post of 1 Nov 2026: https://x.com/i/article/2116829218935857152
- SCMP article on the DeepSeek super-agent design: https://www.scmp.com/tech/article/3372884/
- arXiv 2608.06953 (cited by Hermes' compaction prompt rules): https://arxiv.org/abs/2608.06953
- FreeHand's related-work references [14] to [19], [22], [23], [29] (reference list of https://arxiv.org/abs/2612.02442)
- DeepSeek Harness default tool list, to check FreeHand's "34 built-in tools": https://github.com/deepseek-ai/deepseek-harness/tree/main/packages/bundle
- Agent Skills specification: https://agentskills.io

Compression
- How GSQ is applied to GGUF IQ types, and the Qwen4 GSQ-RCO GGUF pipeline code (not in https://github.com/IST-DASLab/GSQ or https://github.com/IST-DASLab/RCO)
- The imatrix and calibration set of the Qwen4 quants: https://huggingface.co/ISTA-DASLab/Qwen4-35B-A3B-GSQ-RCO-GGUF/discussions/26
- Unsloth "Dynamic" GGUF docs (the UD- prefix and _XL suffix): https://unsloth.ai/docs/basics/dynamic-3.0-ggufs.md
- llama.cpp PR #33626 diff, and the earlier PR that introduced the qwen4exp architecture: https://github.com/ggml-org/llama.cpp/pull/33626

Training
- Tufa Labs Kaggle write-ups and the paper "General approaches now beat domain-specific tricks"
- ARC Prize 2026 Kaggle write-ups with no GitHub mirror (ARC-AGI-2 4th, 5th, 7th; ARC-AGI-3 3rd, 4th, 5th): links on https://arcprize.org/competitions/2026
- Honorable-mention papers by Franzen and by Cole (same page)
- Kaggle submission notebooks of the ARC winners, e.g. https://www.kaggle.com/code/jeroencottaar/tufa-labs-arc3-final-solution
- modded-nanogpt record 92 certification-pool logs: https://github.com/KellerJordan/modded-nanogpt/tree/master/records/track_1_short/2026-08-30_ANVIL2/logs
- NorMuon, cautious weight decay, MUDD, XSA, REAP: arXiv 2510.05491, 2510.12402, 2502.12170, 2603.09078, 2510.13999
- The HiSparse paper (reference [8] of the Chen and Frieder report)
- bitsandbytes / QLoRA instructions: https://github.com/bitsandbytes-foundation/bitsandbytes

Inference
- r/LocalLLaMA (blocked): https://www.reddit.com/r/LocalLLaMA/
- ModelScope human-readable docs: https://www.modelscope.ai/docs
- Transcript of GPU MODE Lecture 112, "Production Megakernels for Real-World Inference": https://www.youtube.com/watch?v=loZ4xQ5RZuU
- Transcript of the vLLM talk: https://www.youtube.com/watch?v=9ih0EmcXRHE
- Exact values of Figure 1 of the Hazy Research megakernel post (published only as a bar chart): https://hazyresearch.stanford.edu/blog/2025-05-27-no-bubbles
- Google Cloud on-demand prices for H100 and G4 machine types: https://cloud.google.com/products/compute/pricing

Compute (most of these need a signed-in Colab session, not a download)
- Compute-unit burn rate per hour for the G4, H100 and v6e-1 runtimes
- Host RAM, vCPU count, disk and reported device memory of those runtimes (`!nvidia-smi`, `!tpu-info`, `!free -h`, `!nproc`, `!df -h /content`)
- US list prices on https://colab.research.google.com/signup (the page was served with prices localised for an EU country)
- Which plans can currently select G4 and H100
- Medium post on the Colab API and MCP endpoint: https://medium.com/google-colab/the-google-colab-api-and-mcp-endpoint-for-developers-and-agents-65cfef497056
- Transcripts of two TorchTPU talks: https://www.youtube.com/watch?v=FcJKLVFvjMY and https://www.youtube.com/watch?v=k0o1p4plC98
- Three @GoogleColab posts linked from the release notes (status ids 1913312272967209357, 1869458629230993619, 1965169070485180676)

Learning science
- Kulik, Kulik and Bangert-Drowns 1990, DOI 10.3102/00346543060002265
- Sailer and Homner 2020, DOI 10.1007/s10648-019-09498-w (the stricter gamification meta-analysis)
- VanLehn 2011, DOI 10.1080/00461520.2011.611369
- Kapur 2014, DOI 10.1111/cogs.12107; Sinha and Kapur 2021, DOI 10.3102/00346543211019105
- Kalyuga et al. 2003, DOI 10.1207/S15326985EP3801_4; Renkl and Atkinson 2003, DOI 10.1207/S15326985EP3801_3; Atkinson, Renkl and Merrill 2003, DOI 10.1037/0022-0663.95.4.774; Sweller and Cooper 1985, DOI 10.1207/s1532690xci0201_3
- Mayer 2008, DOI 10.1037/0003-066X.63.8.760
- Latimier, Peyre and Ramus 2021, DOI 10.1007/s10648-020-09572-8
- Soderstrom and Bjork 2015, DOI 10.1177/1745691615569000; Pashler et al. 2008, DOI 10.1111/j.1539-6053.2009.01038.x; Hanus and Fox 2015, DOI 10.1016/j.compedu.2014.08.019; Chi et al. 1989, DOI 10.1207/s15516709cog1302_1
- Deci, Koestner and Ryan 1999, DOI 10.1037/0033-2909.125.6.627 (the copy found is a scan without text)
- Ye, Su and Cao 2022, DOI 10.1145/3534678.3539081
- Bangert-Drowns, Kulik and Kulik 1991 (downloaded, text layer scrambled)
- Execute Program's own pages; Brilliant lesson screens; Duolingo's post on how lessons work

## Known gaps

- The harness track has no Colab lab, and the training track has no H100 or TPU lab.
- Harness chapters 6 and 7 have no step-by-step worked example (they teach no procedure); eight
  chapters have no lab.
- The megakernel bar values in inference 1 and 9 were read off a chart by eye (about 480, 690,
  1,010 on the H100).
- "Early 2026" for Engram's arrival in the speedrun is inferred from the date of a record folder.
- Colab hardware details and compute-unit rates are unpublished, so the Compute track gives
  NVIDIA's and Google Cloud's figures for the same chips and says so.
- The two tracks quote different peak rates for the H100 (939 and 990 TFLOPS), each from its own
  source.
- Some figure labels still overlap at 390 px without hiding information: compression 1
  (fig-budget), foundations 1 (fig-matrix), foundations 6 (fig-embed), harness 2 (fig-wait),
  harness 8 (fig-crash), inference 7 (fig-signal), training 2 (fig-vocab).
- The 350 review prompts were checked for form by script and sampled for content; they were not
  each traced to a source one by one.
- The unmatched quotes of the compute and foundations tracks were screened by pattern, with the
  suspicious ones looked up; not every one was read in context.
