# Track research: Foundations, from numbers to a transformer

Status: source extracts for chapter writers. Not a chapter. Accessed 2026-12-10. Second pass (audit and deepening) done 2026-12-10 over the first-pass file; what the audit changed is listed in section 0.

Conventions used in this file:
- Quotes in "double quotes" are verbatim from the retrieved text. YouTube quotes are captions. Most are YouTube auto-captions, so they contain speech-recognition errors (for example "Kapedia", "bite pair", "detention" for attention, "10h" / "10 H" / "t h" for tanh, "Gan" / "gion" / "caution" for Gaussian, "loits" / "log jits" for logits, "bat normalization" / "bash normalization" / "Bator" for batch norm, "timing init" for Kaiming init). The errors are left in on purpose; a writer must not "fix" a quote without re-reading the video. A quote ending in "..." or containing "[...]" is cut by me; square brackets mark my insertions. In a handful of first-pass quotes a filler "uh" / "um" was dropped; the ones the audit found were restored.
- Timestamps are `h:mm:ss` or `m:ss` into the video. Chapter titles and start times come from the YouTube video metadata (`yt-dlp --dump-json`), saved in `research/karpathy-chapters.txt` and `research/3b1b-chapters.txt`, and for thirteen videos also in `research/foundations/yt-description-<videoid>.txt` (full video description). **Quote timestamps are the start of the caption cue in which the quote's first words appear**; in the second pass every caption timestamp in section 2 was recomputed by script from the cue files (84 first-pass stamps moved by more than 3 seconds, none by more than 40).
- Local transcript files: `research/transcripts/<videoid>.en.vtt` or `.json3` (raw captions), `research/transcripts/<videoid>.txt` (one line per caption cue with `[m:ss]`; for `kCc8FmEb1nY` the `.txt` is paragraphs of about 30 seconds and the per-cue file is `kCc8FmEb1nY.cues.txt`). Some transcript files stamp minutes past 60 as `[131:35]`; this file always writes `2:11:35`.
- Paper quotes come from `pdftotext` output. Line-break hyphens are closed up, and where the extraction loses maths typography (radicals, exponents, Greek letters) it is restored and the restoration is noted at the quote.
- Cross-references of the form `K5 [1:17:27]` in sections 2.6b, 2.7, 3, 4 and 5 use the stamp of the bullet in section 2 that carries the quote (search for the stamp under that source's heading). When a bullet holds several quotes the reference may carry the stamp of a neighbouring quote in the same or the adjacent bullet, at most 45 seconds away. The K5 loss ladder stamps are exact.
- Evidence tier: a passage is [V] only if I read it in the retrieved source. Anything that is my arithmetic or my judgement is labelled "my arithmetic" or "my judgement".
- Dates: several sources are dated 2025 and 2026 (nanochat, microgpt, the 3Blue1Brown "Compression & Intelligence" lessons). They are quoted from the retrieved text only.

---

## 0. What the second pass changed (audit log)

- **Quote audit.** Every quoted fragment of 20 characters or more (313 fragments) was matched by script against the local transcripts, READMEs and paper text, ignoring case and punctuation. 282 matched exactly. The 31 misses were inspected by hand: most were formatting (maths symbols, markdown, quotes that are code), and six were real and are corrected below: the K6 embedding-table quote (the caption reads "sing Le token"), the K7 torch.compile quote (a dropped "uh"), the K7 FineWeb-EDU quote ("we're just going to train on"), the K8 two-bytes quote (a dropped "uh"), the V15 temperature quote (the caption reads "Zer"), and P8 (the sentence is "we train DeepSeek-V3 on 14.8T high-quality and diverse tokens"). No first-pass quote was found to be invented or to say the opposite of the source.
- **Retrieved in the second pass** (all were "not retrieved" or "not read" before): captions for K5 "Let's build GPT" (read: 2:11-12:32, 14:45-18:30, 21:50-end), K4 makemore part 3 (read: 4:19-9:30, 13:00-20:30, 27:53-31:30, 36:00-43:30, 50:30-53:30, 1:03:07-1:04:50, 1:32:07-1:36:15, 1:39:55-1:44:10, 1:51:34-end), K10 State of GPT (human-written `en-US` captions exist; read 0:21-20:16), K11 makemore part 4 (intro read), the 3Blue1Brown cross-entropy and entropy lessons (V18, V19), the 3Blue1Brown written lesson pages (W1-W13), the code files behind the READMEs (R11-R19), thirteen video descriptions (Colab links, exercises, the authors' own corrections), and fifteen more papers (P6, P9-P22).
- **Resolved "Not confirmed" items**: the 3Blue1Brown lesson order (from the Previous/Next links on each lesson page, W1-W13); the MLP inner width in GPT-3 being exactly 4 x the embedding width (V17 [9:32]); K7's step count (`max_steps = 19073`, `warmup_steps = 715` in the repo's `train_gpt2.py`, R15); what K4 and K5 actually say about initial loss, saturated tanh, Kaiming init, batch norm, the "linear sandwich", attention as communication, the sqrt(head_size) scaling, layer norm vs batch norm, pre-norm, dropout and pretraining vs fine-tuning; that makemore's Transformer is derived from minGPT (R12 docstring); the microgpt Colab link (R9); the GPT-2 small model being 124M, not the paper's 117M (R20).
- **Still open**: see section 5.

---

## 1. Source table

All accessed 2026-12-10. "Retrieved" = full text or caption file obtained, and the parts quoted below were read. "Read" says how much.

### 1a. Videos (captions via yt-dlp, no video downloaded)

| # | Title | URL | Date on YouTube | Retrieved / read | Local |
|---|---|---|---|---|---|
| V1 | 3B1B: Vectors, Essence of linear algebra ch.1 (9:52) | https://www.youtube.com/watch?v=fNk_zzaMoSs | 2016-08-06 | yes | transcripts/fNk_zzaMoSs.* |
| V2 | 3B1B: Linear combinations, span, and basis vectors, ch.2 (9:59) | https://www.youtube.com/watch?v=k7RM-ot2NWY | 2016-08-06 | yes (0:30-1:10, 2:55-4:10 read) | transcripts/k7RM-ot2NWY.* |
| V3 | 3B1B: Linear transformations and matrices, ch.3 (10:59) | https://www.youtube.com/watch?v=kYB8IZa5AuE | 2016-08-07 | yes | transcripts/kYB8IZa5AuE.* |
| V4 | 3B1B: Matrix multiplication as composition, ch.4 (10:04) | https://www.youtube.com/watch?v=XkY2DOUCWMU | 2016-08-08 | yes | transcripts/XkY2DOUCWMU.* |
| V5 | 3B1B: Nonsquare matrices as transformations between dimensions, ch.8 (4:27) | https://www.youtube.com/watch?v=v8VSDg_WQlA | 2016-08-16 | yes (0:10-1:40, 2:10-3:10 read) | transcripts/v8VSDg_WQlA.* |
| V6 | 3B1B: Dot products and duality, ch.9 (14:12) | https://www.youtube.com/watch?v=LyGKycYT2v0 | 2016-08-24 | yes | transcripts/LyGKycYT2v0.* |
| V7 | 3B1B: The essence of calculus, ch.1 (17:05) | https://www.youtube.com/watch?v=WUvTyaaNkzM | 2017-04-28 | yes (0:10-1:10, 11:30-12:40 read) | transcripts/WUvTyaaNkzM.* |
| V8 | 3B1B: The paradox of the derivative, calculus ch.2 (16:50) | https://www.youtube.com/watch?v=9vKqVkMQHKk | 2017-04-29 | yes | transcripts/9vKqVkMQHKk.* |
| V9 | 3B1B: Visualizing the chain rule and product rule, calculus ch.4 (15:56) | https://www.youtube.com/watch?v=YG15m2VwSjA | 2017-05-01 | yes | transcripts/YG15m2VwSjA.* |
| V10 | 3B1B: But what is a neural network? DL ch.1 (18:40) | https://www.youtube.com/watch?v=aircAruvnKk | 2017-10-05 | yes, read in full | transcripts/aircAruvnKk.* |
| V11 | 3B1B: Gradient descent, how neural networks learn, DL ch.2 (20:33) | https://www.youtube.com/watch?v=IHZwWFHWa-w | 2017-10-16 | yes (keyword passages) | transcripts/IHZwWFHWa-w.* |
| V12 | 3B1B: Backpropagation, intuitively, DL ch.3 (12:47) | https://www.youtube.com/watch?v=Ilg3gGewQ5U | 2017-11-03 | yes (keyword passages) | transcripts/Ilg3gGewQ5U.* |
| V13 | 3B1B: Backpropagation calculus, DL ch.4 (10:18) | https://www.youtube.com/watch?v=tIeHLnjs5U8 | 2017-11-03 | yes (keyword passages) | transcripts/tIeHLnjs5U8.* |
| V14 | 3B1B: Large Language Models explained briefly (7:58) | https://www.youtube.com/watch?v=LPZh9BOjkQs | 2024-11-20 | yes | transcripts/LPZh9BOjkQs.* |
| V15 | 3B1B: Transformers, the tech behind LLMs, DL ch.5 (27:14) | https://www.youtube.com/watch?v=wjZofJX0v4M | 2024-04-01 | yes | transcripts/wjZofJX0v4M.* |
| V16 | 3B1B: Attention in transformers, step-by-step, DL ch.6 (26:10) | https://www.youtube.com/watch?v=eMlx5fFNoYc | 2024-04-07 | yes (keyword passages plus 16:20-18:20, 22:10-24:10) | transcripts/eMlx5fFNoYc.* |
| V17 | 3B1B: How might LLMs store facts, DL ch.7 (22:43) | https://www.youtube.com/watch?v=9-Jl0dxWQs8 | 2024-08-31 | yes (keyword passages plus 2:35-3:05, 9:25-10:05, 16:20-17:10, 20:25-21:30) | transcripts/9-Jl0dxWQs8.* |
| V18 | 3B1B: Cross-entropy: Compression ratios as loss functions, Compression is Intelligence part 2 (33:51) | https://www.youtube.com/watch?v=GlYgs6v2YfU | 2026-07-16 | yes (0:00-8:26 and 14:55-26:13 read; distillation and KL parts not read) | transcripts/GlYgs6v2YfU.* |
| V19 | 3B1B: How to invent entropy, Compression is Intelligence part 1 (31:23) | https://www.youtube.com/watch?v=l6DKRf-fAAM | 2026-06-07 | yes, human-written captions (0:00-1:30, 14:47-17:40, 24:29-27:30 read) | transcripts/l6DKRf-fAAM.* |
| V20 | 3B1B: Derivative formulas through geometry, calculus ch.3 (17:33) | https://www.youtube.com/watch?v=S0_qX4VJhMQ | 2017-04-30 | captions downloaded, not read; not quoted | transcripts/S0_qX4VJhMQ.* |
| K1 | Karpathy: The spelled-out intro to neural networks and backpropagation: building micrograd (2:25:52) | https://www.youtube.com/watch?v=VMj-3S1tku0 | 2022-08-16 | yes | transcripts/VMj-3S1tku0.* |
| K2 | Karpathy: The spelled-out intro to language modeling: building makemore (1:57:45) | https://www.youtube.com/watch?v=PaCmpygFfXo | 2022-09-07 | yes | transcripts/PaCmpygFfXo.* |
| K3 | Karpathy: Building makemore Part 2: MLP (1:15:40) | https://www.youtube.com/watch?v=TCH_1BHY58I | 2022-09-12 | yes | transcripts/TCH_1BHY58I.* |
| K4 | Karpathy: Building makemore Part 3: Activations & Gradients, BatchNorm (1:55:58) | https://www.youtube.com/watch?v=P6sfmUTpUmc | 2022-10-04 | yes (second pass; ranges listed in section 0) | transcripts/P6sfmUTpUmc.* |
| K5 | Karpathy: Let's build GPT: from scratch, in code, spelled out. (1:56:20) | https://www.youtube.com/watch?v=kCc8FmEb1nY | 2023-01-17 | yes (second pass; read 2:11-12:32, 14:45-18:30, 21:50-end) | transcripts/kCc8FmEb1nY.* |
| K6 | Karpathy: Let's build the GPT Tokenizer (2:13:35) | https://www.youtube.com/watch?v=zduSFxRajkE | 2024-02-20 | yes | transcripts/zduSFxRajkE.* |
| K7 | Karpathy: Let's reproduce GPT-2 (124M) (4:01:26) | https://www.youtube.com/watch?v=l8pRSuU81PU | 2024-06-09 | yes (keyword passages plus ten ranges read in the second pass) | transcripts/l8pRSuU81PU.* |
| K8 | Karpathy: [1hr Talk] Intro to Large Language Models (59:48) | https://www.youtube.com/watch?v=zjkBMFhNj_g | 2023-11-23 | yes | transcripts/zjkBMFhNj_g.* |
| K9 | Karpathy: Deep Dive into LLMs like ChatGPT (3:31:23) | https://www.youtube.com/watch?v=7xTGNNLPyMI | 2025-02-05 | yes (keyword passages plus 26:01-28:30) | transcripts/7xTGNNLPyMI.* |
| K10 | Karpathy: State of GPT, BRK216HFS (42:40) | https://www.youtube.com/watch?v=bZQun8Y4L2A | 2023-05-25 | yes, human-written `en-US` captions (second pass; 0:21-20:16 read, the prompting half not read) | transcripts/bZQun8Y4L2A.* |
| K11 | Karpathy: Building makemore Part 4: Becoming a Backprop Ninja (1:55:24) | https://www.youtube.com/watch?v=q8SA3rM6ckI | 2022-10-11 | captions downloaded; only 0:00-3:35 read | transcripts/q8SA3rM6ckI.* |
| K12 | Karpathy: Building makemore Part 5: Building a WaveNet (56:21) | https://www.youtube.com/watch?v=t3YJ5hKiMQ0 | 2022-11-21 | captions downloaded, not read; only the video description is used | transcripts/t3YJ5hKiMQ0.* |

Playlist listings fetched with `yt-dlp --flat-playlist` (titles, ids, durations): Karpathy Zero to Hero `PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ`, 3B1B Linear algebra `PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab`, 3B1B Neural networks `PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi`, 3B1B Calculus `PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr`. The Neural Networks playlist also lists "But how do AI images and videos actually work? | Guest video by Welch Labs" (iv-5mZ_9CPY); its captions were NOT downloaded (image diffusion, outside this track).

### 1b. Repos, code, posts and pages (curl)

| # | Source | URL | Retrieved | Local (under research/) |
|---|---|---|---|---|
| R1 | micrograd README | https://github.com/karpathy/micrograd | yes | repos/micrograd.README.md |
| R2 | makemore README | https://github.com/karpathy/makemore | yes | repos/makemore.README.md |
| R3 | nanoGPT README | https://github.com/karpathy/nanoGPT | yes | repos/nanoGPT.README.md |
| R4 | build-nanogpt README | https://github.com/karpathy/build-nanogpt | yes | repos/build-nanogpt.README.md |
| R5 | minbpe README | https://github.com/karpathy/minbpe | yes | repos/minbpe.README.md |
| R6 | nn-zero-to-hero README | https://github.com/karpathy/nn-zero-to-hero | yes, read in full | repos/nn-zero-to-hero.README.md |
| R7 | llm.c README | https://github.com/karpathy/llm.c | yes | repos/llm.c.README.md |
| R8 | nanochat README | https://github.com/karpathy/nanochat | yes | repos/nanochat.README.md |
| R9 | microgpt blog post, 2026-02-12 | https://karpathy.github.io/2026/02/12/microgpt/ | yes | repos/microgpt-post.html, repos/microgpt-post.txt |
| R10 | microgpt.py gist (read in full in the second pass; not run) | https://gist.github.com/karpathy/8627fe009c40f57531cb18360106ce95 | yes | repos/microgpt.py |
| R11 | micrograd source: `micrograd/engine.py`, `micrograd/nn.py` | https://github.com/karpathy/micrograd | yes (engine.py read) | repos/micrograd.engine.py, repos/micrograd.nn.py |
| R12 | makemore.py (docstring and head read) | https://github.com/karpathy/makemore | yes | repos/makemore.py |
| R13 | ng-video-lecture: README, `gpt.py`, `bigram.py` (the code written in K5) | https://github.com/karpathy/ng-video-lecture | yes (README and gpt.py read in full) | repos/ng-video-lecture.README.md, .gpt.py, .bigram.py |
| R14 | nanoGPT source: `model.py`, `train.py`, `sample.py`, `config/train_shakespeare_char.py` | https://github.com/karpathy/nanoGPT | yes (config read in full; model.py by keyword) | repos/nanoGPT.model.py, .train.py, .sample.py, .train_shakespeare_char.py |
| R15 | build-nanogpt `train_gpt2.py` (hyperparameter lines read) | https://github.com/karpathy/build-nanogpt | yes | repos/build-nanogpt.train_gpt2.py |
| R16 | nanochat source: `nanochat/gpt.py` (head read), `runs/runcpu.sh` (read in full), `runs/speedrun.sh` | https://github.com/karpathy/nanochat | yes | repos/nanochat.gpt.py, .runcpu.sh, .speedrun.sh |
| R17 | minbpe source and `exercise.md` | https://github.com/karpathy/minbpe | downloaded, not read beyond the README | repos/minbpe.base.py, .basic.py, .regex.py, .exercise.md |
| R18 | YouTube video descriptions for K1-K9, K11, K12, V18, V19 (links, exercises, corrections, chapter lists) | the video URLs above | yes | foundations/yt-description-<videoid>.txt |
| R20 | openai/gpt-2 README (second pass, for the parameter-count correction) | https://github.com/openai/gpt-2 | yes | repos/openai-gpt-2.README.md |
| R19 | 3B1B neural-networks topic page | https://www.3blue1brown.com/topics/neural-networks | page is JavaScript-rendered; only the site shell came back. Not used. The lesson list was rebuilt from W1-W13 instead. | repos/3b1b-neural-networks-topic.html |

3Blue1Brown written lessons (`https://www.3blue1brown.com/lessons/<slug>`, text adaptations of the videos; HTML and extracted text in `research/foundations/3b1b-lesson-<slug>.html` / `.txt`):

| # | Lesson page (slug) | Page date | Video | Read |
|---|---|---|---|---|
| W1 | But what is a Neural Network? (`neural-networks`) | Oct 5, 2017 | V10 | header and navigation only |
| W2 | Gradient descent, how neural networks learn (`gradient-descent`) | Oct 16, 2017 | V11 | header and navigation only |
| W3 | Analyzing our neural network (`neural-network-analysis`) | Oct 16, 2017 | second half of V11 | read in full |
| W4 | Backpropagation, intuitively (`backpropagation`) | Nov 3, 2017 | V12 | header and navigation only |
| W5 | Backpropagation calculus (`backpropagation-calculus`) | Nov 3, 2017 | V13 | header and navigation only |
| W6 | Large Language Models explained briefly (`mini-llm`) | Nov 20, 2024 | V14 | opening and keyword passages |
| W7 | Transformers, the tech behind LLMs (`gpt`) | Apr 1, 2024 | V15 | opening and keyword passages |
| W8 | Attention in transformers, step-by-step (`attention`) | Apr 7, 2024 | V16 | lines 255-300 (parameter count, cross-attention, multi-head) |
| W9 | How might LLMs store facts (`mlp`) | Aug 31, 2024 | V17 | lines 150-200 (third step, counting parameters) |
| W10 | Cross-entropy: Compression ratios as loss functions (`cross-entropy`) | Jul 16, 2026 | V18 | page has no text adaptation yet (title, date and navigation only) |
| W11 | But how do AI images and videos actually work? (`diffusion-models`) | Jul 25, 2025 | iv-5mZ_9CPY | navigation only |
| W12 | How to invent entropy (`entropy`) | Jun 7, 2026 | V19 | page has no text adaptation yet (title, date and navigation only) |
| W13 | Visualizing transformers and attention, talk for TNG Big Tech Day '24 (`transformers-talk`) | Nov 20, 2024 | not downloaded | title and blurb only; filed under "Talks", not under Neural Networks |

### 1c. Papers (PDF downloaded, pdftotext)

Files are in `/home/adam/ŻYCIE/VIBECODING/FRONTIER/papers/` (some were downloaded by other tracks and are used in place). For two-column papers the `.raw.txt` file (pdftotext without `-layout`) is the readable one; the `.txt` interleaves the columns.

| # | Paper | URL | File | Read |
|---|---|---|---|---|
| P1 | Vaswani et al. 2017, Attention Is All You Need | https://arxiv.org/abs/1706.03762 | arxiv-1706.03762.pdf / .txt | sections 3, 5.2, tables |
| P2 | Kaplan et al. 2020, Scaling Laws for Neural Language Models | https://arxiv.org/abs/2001.08361 | arxiv-2001.08361.pdf / .txt | abstract, sections 1, 2.1 |
| P3 | Hoffmann et al. 2022, Training Compute-Optimal Large Language Models (Chinchilla) | https://arxiv.org/abs/2203.15556 | arxiv-2203.15556.pdf / .txt | abstract, introduction, table |
| P4 | Brown et al. 2020, Language Models are Few-Shot Learners (GPT-3) | https://arxiv.org/abs/2005.14165 | gpt3-2005.14165.pdf / .txt | Table 2.1, section 2, appendix lines |
| P5 | Sennrich et al. 2015, Neural Machine Translation of Rare Words with Subword Units (BPE) | https://arxiv.org/abs/1508.07909 | arxiv-1508.07909.pdf / .txt | abstract, section 3 opening |
| P6 | Ba et al. 2016, Layer Normalization | https://arxiv.org/abs/1607.06450 | layernorm-1607.06450.pdf / .txt | abstract |
| P7 | Grattafiori et al. 2024, The Llama 3 Herd of Models | https://arxiv.org/abs/2407.21783 | arxiv-2407.21783.pdf / .txt | introduction, section 3 lines |
| P8 | DeepSeek-AI 2024, DeepSeek-V3 Technical Report | https://arxiv.org/abs/2412.19437 | arxiv-2412.19437.pdf / .txt | abstract, Table 1, section 4 lines |
| P9 | Bengio et al. 2003, A Neural Probabilistic Language Model (JMLR 3) | https://www.jmlr.org/papers/volume3/bengio03a/bengio03a.pdf | bengio03a-nplm.pdf / .txt | abstract, section 1.1 |
| P10 | Radford et al. 2018, Improving Language Understanding by Generative Pre-Training (GPT-1) | OpenAI PDF (local copy) | gpt1-radford2018.pdf / .txt | "Model specifications" paragraph |
| P11 | Radford et al. 2019, Language Models are Unsupervised Multitask Learners (GPT-2) | https://d4mucfpksywv.cloudfront.net/better-language-models/language_models_are_unsupervised_multitask_learners.pdf | gpt2-radford2019.pdf / .raw.txt | section 2.3, Table 2, section 3 lines |
| P12 | Kingma & Ba 2014, Adam: A Method for Stochastic Optimization | https://arxiv.org/abs/1412.6980 | adam-1412.6980.pdf / .raw.txt | abstract, Algorithm 1 caption |
| P13 | Loshchilov & Hutter 2017, Decoupled Weight Decay Regularization (AdamW) | https://arxiv.org/abs/1711.05101 | arxiv-1711.05101.pdf / .txt | abstract |
| P14 | Ioffe & Szegedy 2015, Batch Normalization | https://arxiv.org/abs/1502.03167 | batchnorm-1502.03167.pdf / .raw.txt | abstract |
| P15 | Srivastava et al. 2014, Dropout (JMLR 15) | JMLR PDF (local copy) | dropout-srivastava14a.pdf / .txt | abstract |
| P16 | Hendrycks & Gimpel 2016, Gaussian Error Linear Units (GELU) | https://arxiv.org/abs/1606.08415 | gelu-1606.08415.pdf / .raw.txt | abstract |
| P17 | He et al. 2015, Delving Deep into Rectifiers ("Kaiming init") | https://arxiv.org/abs/1502.01852 | kaiming-1502.01852.pdf / .raw.txt | section 2.2 lines |
| P18 | He et al. 2015, Deep Residual Learning for Image Recognition (ResNet) | https://arxiv.org/abs/1512.03385 | resnet-1512.03385.pdf / .raw.txt | abstract, introduction lines |
| P19 | Zhang & Sennrich 2019, Root Mean Square Layer Normalization (RMSNorm) | https://arxiv.org/abs/1910.07467 | rmsnorm-1910.07467.pdf / .txt | abstract |
| P20 | Su et al. 2021, RoFormer: Rotary Position Embedding (RoPE) | https://arxiv.org/abs/2104.09864 | arxiv-2104.09864.pdf / .txt | abstract |
| P21 | Shazeer 2020, GLU Variants Improve Transformer | https://arxiv.org/abs/2002.05202 | arxiv-2002.05202.pdf / .txt | abstract, section 1 |
| P22 | Ainslie et al. 2023, GQA: Training Generalized Multi-Query Transformer Models | https://arxiv.org/abs/2305.13245 | arxiv-2305.13245.pdf / .txt | abstract |
| P23 | Dao et al. 2022, FlashAttention | https://arxiv.org/abs/2205.14135 | flashattention-2205.14135.pdf / .txt | abstract |
| P24 | Holtzman et al. 2019, The Curious Case of Neural Text Degeneration (nucleus sampling) | https://arxiv.org/abs/1904.09751 | nucleus-1904.09751.pdf / .txt | abstract, introduction, sections 3.1, 3.2 (third pass) |

Colab hardware (which GPU a "G4" or "H100" runtime is, the v6e TPU) is not covered by any source in this track; see `research/compute.md`, which has the Colab and Google Cloud extracts.

---

## 2. Extracts by source

### 2.1 3Blue1Brown, linear algebra

**V1 Vectors** (chapters: 0:00 Three perspectives on vectors; 2:52 Coordinates and space; 4:45 Vector addition; 6:54 Scalar multiplication; 8:11 Connecting the perspectives)
- [0:11] "The fundamental, root of it all, building block for linear algebra is the vector. ... broadly speaking, there are three distinct but related ideas about vectors, which I'll call the physics student perspective, the computer science student perspective, and the mathematician's perspective."
  Establishes: the list-of-numbers view is the computer-science view of a vector; a good first sentence for a programmer chapter.
- [1:25] "The mathematician, on the other hand, seeks to generalize both these views, basically saying that a vector can be anything where there's a sensible notion of adding two vectors and multiplying a vector by a number".
  Establishes: the two defining operations (add, scale).

**V3 Linear transformations and matrices** (chapters: 0:00 Visualizing transformations; 2:30 Linearity properties; 3:32 Basis vectors and matrices; 6:18 Matrix multiplication; 9:44 Conclusion and summary)
- [0:35] "...a way to think about matrix vector multiplication that doesn't rely on memorization."
- [0:47] "Transformation is essentially a fancy word for function. It's something that takes in inputs and spits out an output for each one. Specifically, in the context of linear algebra, we like to think about transformations that take in some vector and spit out another vector."
- [2:39] "Visually speaking, a transformation is linear if it has two properties. All lines must remain lines without getting curved, and the origin must remain fixed in place."
  Establishes: definition of a linear transformation.
- [6:41] "vector, multiply them by the corresponding columns of the matrix, then add together what you get. This corresponds with the idea of adding the scaled versions of our new basis vectors." and "Always remember to interpret that first column a c as the place where the first basis vector lands".
  Establishes: matrix-vector product as scale-the-columns-and-add (my wording); the columns say where the basis vectors land.

**V4 Matrix multiplication as composition** (chapters: 2:00 Matrix composition concept; 4:29 Computing composition; 7:26 Non-commutativity)
- [1:50] "multiplying a matrix by a vector is what it means computationally to apply that transformation to that vector."
- [3:58] "multiplying two matrices like this has the geometric meaning of applying one transformation then another. One thing that's kind of weird here is that this has us reading from right to left. You first apply the transformation represented by the matrix on the right, then you apply the transformation represented by the matrix on the left."
- [6:31] "So the first column of the composition matrix will always equal the left matrix times the first column of the right matrix."
  Establishes: matrix product = composition, applied right to left.

**V6 Dot products and duality** (chapters: 0:51 Geometric interpretation; 7:21 Projection and duality; 10:00 The dot product duality)
- [1:53] "So, when two vectors are generally pointing in the same direction, their dot product is positive. When they're perpendicular, meaning the projection of one onto the other is the zero vector, their dot product i[...]"
- [10:07] "computing this projection transformation for arbitrary vectors in space, which requires multiplying that matrix by those vectors, is computationally identical to taking a dot product with u hat."
  Establishes: dot product as a measure of alignment, the operation attention uses (V16 [8:27]).

**V2 Linear combinations, span, and basis vectors** (chapters: 0:00 Basis vectors and scalars; 1:30 Linear combinations; 3:05 Understanding span; 4:43 Vectors as points; 5:57 Span in 3D; 7:25 Linear dependence; 9:11 Basis definition quiz) (second pass)
- [0:32] "When you have a pair of numbers that's meant to describe a vector, like 3 -2, I want you to think about each coordinate as a scalar, meaning think about how each one stretches or squishes vectors."
- [2:55] "anytime we describe vectors numerically, it depends on an implicit choice of what basis vectors we're using. So anytime that you're scaling two vectors and adding them like this, it's called a linear combination of those two vectors."
- [4:01] "The set of all possible vectors that you can reach with a linear combination of a given pair of vectors is called the span of those two vectors."
  Establishes: "linear combination" = scale and add. This is the phrase every later chapter leans on: a neuron's weighted sum, a matrix-vector product (V3 [6:41]) and an attention output (K5 [54:07], "weighted sums") are all linear combinations.

**V5 Nonsquare matrices as transformations between dimensions** (chapters: 0:55 Output in 3d; 1:54 3 x 2 matrix; 4:05 Next video) (second pass)
- [0:44] "It's perfectly reasonable to talk about transformations between dimensions, such as one that takes 2D vectors to 3D vectors."
- [2:17] "if you see a 3 by 2 matrix out in the wild, you can know that it has the geometric interpretation of mapping two dimensions to three dimensions since the two columns indicate that the input space has two basis vectors and the three rows indicate that the landing spots for each of those basis vectors is described with three separate coordinates."
- [2:43] "the three columns indicate that you're starting in a space that has three basis vectors, so we're starting in three dimensions. And the two rows indicate that the landing spot for each of those three basis vectors is described with only two coordinates, so they must be landing in two dimensions."
  Establishes: rows = output dimension, columns = input dimension. This is the reading rule for every shape in the track: a 784-to-16 layer is a 16 x 784 matrix (V10), GPT-3's key matrix has "12,288 columns ... and 128 rows" (V16 [16:08]), the MLP up-projection maps 12,288 to 49,152 (V17).

### 2.2 3Blue1Brown, calculus

**V8 The paradox of the derivative** (chapters: 4:32 Defining the derivative; 8:02 Tangent lines and notation; 10:38 Computing a derivative)
- [0:31] "...it's common for people to say that the derivative measures an instantaneous rate of change. But when you think about it, that phrase is actually an oxymoron."
- [8:17] "as dt approaches zero, and as those two points approach each other, the slope of the line approaches the slope of a line that's tangent to the graph at whatever point t we're looking at."
- [13:01] "the derivative of t cubed as a function of t is 3 * t squared."
  Establishes: derivative = slope of the tangent = ratio of a tiny output nudge to the tiny input nudge that caused it.

**V9 Visualizing the chain rule and product rule** (chapters: 1:48 Sum rule; 4:13 Product rule; 8:41 Chain rule; 14:36 Outro)
- [12:30] "two functions, g of x and h of x, the derivative of their composition, g of h of x, is going to be the derivative of g evaluated on h multiplied by the derivative of h. This pattern right here is what we usually call the chain rule."
  Establishes: the single calculus fact backprop needs.

**V7 The essence of calculus, ch.1** (chapters: 0:00 The quest for calculus; 2:00 Slicing up a circle; 5:59 From sums to area; 8:31 Extending to other shapes; 10:55 The concept of derivatives; 13:46 Fundamental theorem) (second pass)
- [0:52] "my goal is for you to come away feeling like you could have invented calculus yourself."
- [12:21] "A change to the output of A, this little dA, is about equal to x squared, where x is whatever input you started at, times dx, the little nudge to the input that caused A to change."
- [12:34] "dA divided by dx, the ratio of a tiny change in A to the tiny change in x that caused it".
  Establishes: the "ratio of tiny nudges" wording used again in V13 [2:55] and in K1's numerical derivative. Most of this video is about integrals (area under a curve) and is not needed for the track; 10:55-13:46 is the only part that feeds backprop.

**V20 Derivative formulas through geometry, ch.3**: captions downloaded, not read. No claims. (It is the chapter between V8 and V9.)

### 2.3 3Blue1Brown, neural networks series

**V10 But what is a neural network?** (chapters: 0:00 Introduction example; 2:42 What are neurons?; 3:35 Introducing layers; 5:31 Why layers?; 8:38 Edge detection example; 11:34 Counting weights and biases; 12:30 How learning relates; 13:26 Notation and linear algebra; 15:17 Recap; 17:03 ReLU vs Sigmoid)
- [2:52] "Right now, when I say neuron, all I want you to think about is a thing that holds a number, specifically a number between zero and one." [3:25] "This number inside the neuron is called its activation." Input layer: "784 neurons in total" (28 by 28 pixels).
- [4:14] "In this network, I chose two hidden layers, each one with 16 neurons. And admittedly, that's kind of an arbitrary choice."
- [9:08] "...what we'll do is assign a weight to each one of the connections between our neuron and the neurons from the first layer. These weights are just numbers. Then, take all of those activations from the first layer and compute their weighted sum".
- [10:32] "a common function that does this is called the sigmoid function, also known as a logistic curve. Basically, very negative inputs end up close to zero, very positive inputs end up close to one".
- [11:20] "That additional number is called the bias. So, the weights tell you what pixel pattern this neuron in the second layer is picking up on, and the bias tells you how high the weighted sum needs to be before the neuron starts getting meaningfully active."
- [11:59] "With this hidden layer of 16 neurons, that's a total of 784 * 16 weights along with 16 biases." [12:18] "All said and done, this network has almost exactly 13,000 total weights and biases."
- [13:41] "Organize all of the activations from one layer into a column as a vector. Then organize all of the weights as a matrix, where each row of that matrix corresponds to the connections between one layer and a particular neuron in the next layer."
- [14:13] "By the way, so much of machine learning just comes down to having a good grasp of linear algebra." (he points to linear algebra chapter 3, which is V3)
- [15:39] "Really, the entire network is just a function, one that takes in 784 numbers as an input and spits out 10 numbers as an output."
- [17:30, guest Lisha Li] "relatively few modern networks actually use sigmoid anymore. It's kind of old school, right? or rather ReLU seems to be much easier to train. ... ReLU stands for rectified linear unit."
  Establishes: neuron = number; layer = vector; weights = matrix; the network is a function; sigmoid is historical, ReLU is what is used.

**V11 Gradient descent, how neural networks learn** (chapters: 1:49 Using training data; 3:01 Cost functions; 6:55 Gradient descent; 11:18 More on gradient vectors; 13:01 Analyzing the network; 16:37 Learning more)
- [3:19] "And to start things off, we're just going to initialize all of those weights and biases totally randomly."
- [3:36] "So what you do is you define a cost function ... what you do is add up the squares of the differences between each of those trash output activations [and the value you want]".
- [4:49] "the cost function is a layer of complexity on top of that. It takes as its input those 13,000 or so weights and biases, and it spits out a single number describing how bad those weights and biases are."
- [6:00] "if you can figure out the slope of the function where you are, then shift to the left if that slope is positive, and shift the input to the right if that slope is negative."
- [6:43] "if you make your step sizes proportional to the slope, then when the slope is flattening out towards the minimum, your steps get smaller and smaller. And that kind of helps you from overshooting." and "there's no guarantee that the local minimum you land in is going to be the smallest possible value of the cost function."
- [8:40] "The negative gradient of the cost function is just a vector. It's some direction inside this insanely huge input space that tells you which nudges to all of those numbers is going to cause the most rapid decrease to the cost function."
- [10:20] "This process of repeatedly nudging an input of a function by some multiple of the negative gradient is called gradient descent."
- [14:58] "...our network found itself a happy little local minimum that, despite successfully classifying most images, doesn't exactly pick up on the patterns that we might have hoped for." [15:23] on random-noise input "it confidently gives you some nonsense answer".
  Establishes: loss = one number; gradient descent = step against the gradient; random initialisation; the honest caveat that "edges then loops" is a hope, not what the trained network does.

**V12 Backpropagation, intuitively** (chapters: 0:23 Recap; 3:07 Intuitive walkthrough example; 9:33 Stochastic gradient descent; 12:28 Final words)
- [4:19] "the sizes of these nudges should be proportional to how far away each current value is from its Target value".
- [6:03] "neurons that fire together wire together" (he calls this Hebbian theory, an analogy "at least somewhat reminiscent", not the algorithm).
- [8:07] "you basically get a list of nudges that you want to happen to the second to last layer and once you have those you can recursively apply the same process ... moving backwards through the network".
- [9:46] "divide it into a whole bunch of mini batches let's say each one having 100 training examples then you compute a step according to the mini batch it's not going to be the actual gradient of the cost function ... but each mini batch does give you a pretty good approximation and more importantly it gives you a significant computational speed up".
- [10:30] "this technique is referred to as stochastic gradient descent".
  Establishes: backprop = how a single example wants to nudge every weight; mini-batch SGD = the practical loop.

**V13 Backpropagation calculus** (chapters: 0:38 The Chain Rule in networks; 3:56 Computing relevant derivatives; 5:39 Sensitivity to weights/biases; 6:42 Layers with additional neurons; 9:13 Recap)
- [0:40] "Let's just start off with an extremely simple network, one where each layer has a single neuron in it. So this particular network is determined by three weights and three biases".
- [2:55] "When you see this del W term, think of it as meaning some tiny nudge to W, like a change by 0.01. And think of this del C term as meaning whatever the resulting nudge to the cost is."
- [3:45] "This right here is the chain rule, where multiplying together these three ratios gives us the sensitivity of C to small changes in W L." Also: "The derivative of C with respect to AL works out to be two times AL minus Y."
- [6:18] "the sensitivity of Z to the previous activation comes out to be the weight WL."
- [8:37] "the neuron influences the cost function through multiple different paths."
- [9:15] "you have now looked deep into the heart of back propagation, the workhorse behind how neural networks learn."
  Establishes: the minimum calculus for backprop; multiple paths add, which is the same fact as micrograd's `+=` (K1 [1:25:23]).

**V14 Large Language Models explained briefly** (chapters: 0:00 How chatbots work; 1:28 Training and parameters; 3:18 Computational scale; 3:46 Pre-training and RLHF; 4:15 The role of GPUs; 4:42 Transformer architecture; 5:38 Attention mechanism)
- [0:13] "Suppose you also have this powerful magical machine that can take any text and provide a sensible prediction of what word comes next. You could then finish the script by feeding in what you have to the machine, ... and then repeating this over and over with a growing script".
- [1:13] "the output tends to look a lot more natural if you allow it to select less likely words along the way at random. So, what this means is even though the model itself is deterministic, a given prompt typically gives a different answer each time it's run."
- [2:05] "What puts the large in large language model is how they can have hundreds of billions of these parameters. No human ever deliberately sets those parameters. Instead, they begin at random, meaning the model just outputs gibberish, but they're repeatedly refined based on many example pieces of text."
- [3:19] "imagine that you could perform 1 billion additions and multiplications every single second. How long do you think that it would take for you to do all of the operations involved in training the largest language models?" [3:38] "The answer is actually much more than that. It's well over 100 million years."
- [3:57] "chatbots undergo another type of training, just as important, called reinforcement learning with human feedback."
- [4:19] "special computer chips that are optimized for running many, many operations in parallel, known as GPUs. ... Prior to 2017, most language models would process text one word at a time."
- [5:10] "What makes Transformers unique is their reliance on a special operation known as attention."
  Establishes: the 8-minute orientation. The 100-million-years figure is his rough statement; no model or FLOPs basis is given.

**V15 Transformers, the tech behind LLMs** (chapters: 0:00 Predict, sample, repeat; 3:03 Inside a transformer; 6:36 Chapter layout; 7:20 The premise of Deep Learning; 12:27 Word embeddings; 18:25 Embeddings beyond words; 20:22 Unembedding; 22:22 Softmax with temperature; 26:03 Up next)
- [0:00] "the initials GPT stand for generative pre-trained Transformer ... a Transformer is a specific kind of neural network a machine learning model and it's the core invention underlying the current boom in AI".
- [1:36] "that prediction takes the form of a probability distribution over many different chunks of text that might follow".
- [3:55] "this sequence of vectors then passes through an operation that's known as an attention block and this allows the vectors to talk to each other and pass information back and forth to update their values".
- [5:14] "you go back and forth between attention blocks and multi-layer perceptron blocks until at the very end the hope is that all of the essential meaning of the passage has somehow been baked into the very last Vector in the sequence".
- [9:08] "deep learning describes a class of models that in the last couple decades have proven to scale remarkably well what unifies them is that they all use the same training algorithm it's called back propagation".
- [10:16] "in deep learning these model parameters are almost always referred to as weights and this is because a key feature of these models is that the only way these parameters interact with the data being processed is through weighted sums."
- [11:52] "almost all of the actual computation looks like Matrix Vector multiplication".
- [12:52] "The model has a predefined vocabulary some list of all possible words say 50,000 of them and the first Matrix that we'll encounter known as the embedding Matrix has a single column for each one of these words".
- [14:30] "...directions in the space have a kind of semantic meaning" and [15:30] the King / woman / man example, with the caveat "the true embedding of Queen is actually a little farther off than this would suggest".
- [16:38] "how the dot product of two vectors can be thought of as a way to measure how well they align".
- [17:58] "using the gpt3 numbers the vocabulary size specifically is 50257 and again technically this consists not of words per se but of tokens and the embedding Dimension is 12,288. Multiplying those tells us this consists of about 617 million weights".
- [21:30] "it turns out to be much more efficient if you use each one of those vectors in the final layer to simultaneously make a prediction for what would come immediately after it".
- [22:58] "softmax is the standard way to turn an arbitrary list of numbers into a valid distribution" (raise e to each number, sum, divide).
- [24:14] "when T is larger you give more weight to the lower values meaning the distribution is a little bit more uniform and if T is smaller then the bigger values will dominate more aggressively"; "t equal to Zer [zero] means all of the weight goes to that maximum value".
- [25:38] "people often refer to the inputs as logits".
  Establishes: the GPT forward pass in outline; GPT-3 numbers for the embedding matrix.

**V16 Attention in transformers, step-by-step** (chapters: 1:39 Motivating examples; 4:29 The attention pattern; 11:08 Masking; 12:42 Context size; 13:10 Values; 15:44 Counting parameters; 18:21 Cross-attention; 19:19 Multiple heads; 22:16 The output matrix; 23:19 Going deeper)
- [6:14] "you might imagine each noun like creature asking the question hey are there any adjectives sitting in front of me" (his illustration; he warns the true behaviour "is much harder to parse").
- [8:27] "to measure how well each key matches each query you compute a DOT product between each possible key query pair".
- [10:12] "we call this grid an attention pattern ... in the original Transformer paper ... for numerical stability it happens to be helpful to divide all of these v[alues ...]".
- [12:25] "this process is called masking ... you do always apply this masking to prevent later tokens from influencing earlier ones" and "its size is equal to the square of the context size so this is why context size can be a really huge bottleneck for large language models".
- [13:46] "the value Matrix ... the result of this is what you would call a value vector and this is something that you add to the embedding of the [other] word".
- [16:08] "key and query matrices each have 12,288 columns matching the embedding Dimension and 128 rows matching the dimension of that smaller key query space. This gives us an additional 1.5 million or so parameters for each one".
- [18:53] self- vs cross-attention: "the key and query Maps act on different data sets in a model doing translation for example the keys might come from one language while the queries come from another ... there would typically be no masking".
- [22:05] "with 96 heads each including its own variation of these four matrices each block of multi-headed detention ends up with around 600 million parameters".
- [24:18] "gpt3 includes 96 distinct layers ... which brings the total sum to just under 58 billion distinct parameters devoted to all of the attention heads that is a lot to be sure but it's only about a third of the 175 billion that are in the network in total".
  Establishes: Q, K, V, the attention pattern, masking, quadratic cost in context length, multi-head, and where GPT-3's parameters sit.

**V17 How might LLMs store facts** (chapters: 2:15 Quick refresher; 6:07 Inside a multilayer perceptron; 15:38 Counting parameters; 17:04 Superposition)
- [10:50] "the rectified linear unit or ReLU ... it very directly mimics the behavior of an AND gate."
- [15:51] "this up projection matrix has just under 50,000 rows, and that each row matches the size of the embedding space, which for GPT-3 is 12,288. Multiplying those together, it gives us 604 million parameters just for that matrix. And the down projection has the same number of parameters just with a transposed shape. So, together, they give about 1.2 billion parameters."
  (The caption says "just under 50,000 rows" as spoken. The inner width is exactly 4 x 12,288 = 49,152: see V17 [9:32] in the second-pass additions below; compare P1 Eq. 2, 2048 = 4 x 512.)
- [17:53] "superposition. This is a hypothesis that might help to explain both why the models are especially hard to interpret, and also why they scale surprisingly well." [20:02] "the number of vectors you can cram into a space that are nearly perpendicular like this grows exponentially with the number of dimensions."
  Establishes: the MLP block holds most of the remaining parameters; superposition is presented by the author as a hypothesis.

**Second-pass additions to V15, V16, V17**
- V15 [6:02] "to make a tool like this into a chatbot the easiest starting point is to have a little bit of text that establishes the setting of a user interacting with a helpful AI assistant what you would call the system prompt and then you would use the user's initial question or prompt as the first bit of dialogue and then you have it start predicting what such a helpful AI assistant would say in response".
  Establishes: a chatbot is next-token prediction on a script; the system prompt is the script's opening.
- V15 [18:24] "you really want to think of the vectors in this embedding space as not merely representing individual words for one thing they also encode information about the position of that word which we'll talk about later but more importantly you should think of them as having the capacity to soak in context".
- V15 [19:52] "known as its context size for gpt3 it was trained with a context size of 248 so the data flowing through the network always looks like this array of 20 48 columns Each of which has 12,000 Dimensions". (The caption garbles the first number as "248"; W7 has it in writing: "GPT-3 was trained with a context size of 2048 tokens." P4 confirms: "All models use a context window of nctx = 2048 tokens.")
  Establishes: context size 2048 for GPT-3; position is mentioned but never explained in the 3B1B series (V16 [5:04] repeats that embeddings "also encode the position"). Positional encoding must be taught from K5 [1:00:30], P1 3.5 and P20.
- V16 [16:23] "if you look at that value matrix by contrast the way I've described things so far would suggest that it's a square Matrix that has 12,288 columns and 12,288 rows ... if true that would mean about 150 million added parameters". [16:50] "in practice it is much more efficient If instead you make it so that the number of parameters devoted to this value map is the same as the number devoted to the key in the query". [17:38] "this is not the conventional naming but I'm going to call this the value down Matrix". [18:03] "what we're basically doing is constraining the overall value map to be a low rank transformation turning back to the parameter count all four of these matrices have the same size and adding them all up we get about 6.3 million parameters for one attention head".
- V16 [22:44] "all of these value up matrices for each head appear stapled together in one giant Matrix that we call the output Matrix associated with the entire multi-headed attention block and when you see people refer to the value Matrix for a given attention head they're typically only referring to this first step".
  Establishes: 3B1B's "value down" = the code's `value` / `attn_wv`; 3B1B's stacked "value up" = the code's output projection (`self.proj` in R13, `attn_wo` in R10, `c_proj` in nanoGPT). A writer must use one naming and map the other.
- V17 [2:37] "repeatedly passes through two kinds of operation, attention, which allows the vectors to pass information between one another, and then the multi-layer perceptrons, the thing that we're going to dig into today. And also there's a certain normalization step in between."
- V17 [9:32] "The total number of rows in this matrix, which is something like the number of questions being asked in the case of GPT-3, whose numbers we've been following, is just under 50,000. In fact, it's exactly four times the number of dimensions in this embedding space. That's a design choice. You could make it more, you could make it less, but having a clean multiple tends to be friendly for hardware."
  Establishes: the MLP inner width is exactly 4 x d_model (4 x 12,288 = 49,152; the number 49,152 appears as a quiz option in W9). Same factor as P1's 512 -> 2048 and K5 [1:31:48].
- V17 [16:24] "In GPT-3, this sequence of embedding vectors flows through not one, but 96 distinct MLPs. So, the total number of parameters devoted to all of these blocks adds up to about 116 billion. This is around 2/3 of the total parameters in the network, and when you add it to everything that we had before for the attention blocks, the embedding, and the unembedding, you do indeed get that grand total of 175 billion as advertised." [16:53] "there's another set of parameters associated with those normalization steps that this explanation has skipped over, but like the bias vector, they account for a very trivial proportion of the total."
- V17 [20:32] "A space that has 10 times as many dimensions can store way, way more than 10 times as many independent ideas." [21:10] "individual features aren't going to be visible as a single neuron lighting up. It would have to look like some specific combination of neurons instead, a superposition. For any of you curious to learn more, a key relevant search term here is sparse autoencoder".
  Establishes: about two thirds of GPT-3's parameters are in the MLPs, about one third in attention; layer norm is skipped in the 3B1B account.

**W3 Analyzing our neural network** (written lesson, read in full; it is the written form of V11 13:01-16:37, with numbers the caption extract lacks)
- "The network we've developed, with two hidden layers of 16 neurons each, chosen mostly for aesthetic reasons, is… not bad. It classifies about 96% of new images it sees correctly."
- "If you play around with the hidden layer structure and make some tweaks, you can get this up to about 98%. That's pretty good! Although it's not the best. Modern neural networks, which add in more sophisticated ideas than our plain vanilla variant, can have testing accuracy as high as 99.75%." (the page footnotes this to https://github.com/Coderx7/SimpleNet)
- "It seems that in the unfathomably large 13,002-dimensional space of possible weights and biases, the network found itself a happy little local minimum that, despite successfully classifying most images, doesn't exactly pick up on more generalizable patterns."
- "The neural network confidently predicts that this random noise is a 5." and "its cost function never gave it an incentive to be anything but utterly confident in its decisions."
- "Frankly, this is old technology, the kind researched in the ‘80s and ‘90s."
- "nothing about our training algorithm even uses the fact that some pixels are adjacent to others."
  Establishes: the exact parameter count 13,002 (784 x 16 + 16 x 16 + 16 x 10 weights plus 16 + 16 + 10 biases; the sum is my arithmetic), 96% test accuracy for the 784-16-16-10 network, and the honest reading of what the hidden layers learned. The page also carries an interactive digit-drawing demo where "all the neurons update live as you're drawing"; a good model for this handbook's own visualisations.

**W6, W7 written-lesson passages** (clean text for things the captions garble)
- W6: "A large language model(LLM) is a sophisticated mathematical function that predicts what word comes next for any piece of text." and "Instead of predicting one word with certainty, though, what it does is assign a probability to all possible next words."
- W6: "Fun fact: For a standard human to read the amount of text that was used to train GPT-3, they would need to read non-stop, 24-7, for over 2,600 years."
- W6: "let's imagine that you could perform 1,000,000,000 additions and multiplications every single second. How long do you think it would take for you to do all of the operations involved in training the largest language models? A year? 10,000 years?" then "It will actually take you well over 100,000,000 years." (No model, date or FLOP count is given on the page either. Cross-check, my arithmetic: 1e9 operations per second for 1e8 years is about 3.2e24 operations; Llama 3 405B states 3.8e25 FLOPs (P7), about 1.2 billion years at that rate. So "well over 100 million years" is consistent with a 2024-scale frontier run and conservative for the largest.)
- W7: "the 175 billion weights in GPT-3 are organized into just under 28,000 different matrices. Those matrices fall into 8 different categories".
- W7: "In deep learning, the model parameters are almost always referred to as weights, because for the most part, the only way they interact with the data being processed is through weighted sums."
- W8: "In GPT-3, the key and query matrices each have 12,288 columns, matching the embedding dimension, and 128 rows, matching the dimension of that smaller key-query space. This gives us an additional 1,572,864 parameters for each matrix." and "that would mean 150,994,944 added parameters" (for a square value matrix).
- W9: "Together, these two matrices contain about 1.2 billion parameters." and "there's another set of parameters associated with those normalization steps that this explanation has skipped over, roughly accounting for 49,000 parameters".

**Lesson order on 3blue1brown.com (resolves the JavaScript-only topic page).** Each lesson page prints its Previous and Next lesson. Following those links gives, for the Neural Networks topic: W1 But what is a Neural Network? -> W2 Gradient descent, how neural networks learn -> W3 Analyzing our neural network -> W4 Backpropagation, intuitively -> W5 Backpropagation calculus -> W6 Large Language Models explained briefly -> W7 Transformers, the tech behind LLMs (Deep Learning Chapter 5) -> W8 Attention in transformers, step-by-step (Chapter 6) -> W9 How might LLMs store facts (Chapter 7) -> W10 Cross-entropy: Compression ratios as loss functions (Compression & Intelligence, part 2) -> W11 But how do AI images and videos actually work? (Welch Labs). W12 "How to invent entropy" (part 1) has W10 as its Next lesson but W9, not W12, is W10's Previous; so part 1 sits outside the Neural Networks chain. This is the site's order as of 2026-12-10; it is not chronological (W6 is from November 2024 and sits before the April 2024 chapters).

**V19 How to invent entropy, Compression is Intelligence part 1** (2026-06-07; chapters from the description: 0:00 On "Compression is intelligence."; 3:28 The warmup example; 10:46 What perfect compression looks like; 14:47 Defining information; 17:40 Information of language; 24:29 Defining Entropy; 31:14 3b1b Talent)
- [0:11] "The default encoding with ASCII is pretty inefficient. Each character is represented with eight full bits. If you apply a little cleverness associating more common characters with smaller bit strings, you can get this down to an average of around four bits per character".
- [0:59] "some people have gone so far as to say, compression is intelligence." [1:10] "The safer claim would be that the mathematical theory of compression is bizarrely relevant to artificial intelligence."
- [15:35] "he defined this expression to be the information of an event." (the expression is the negative log base 2 of the probability) [15:53] "unlikely messages contain a lot of information ... Highly expected messages contain very low information."
- [16:29] "the information of a message gives you a lower bound on how much it can be compressed, at least when you average overall possible messages."
- [25:21] "the average information per symbol should look like adding up p times the negative log of p for each probability p in that distribution." [26:44] "Shannon did call this quantity entropy, and he denoted it with the letter h."
- [26:55] "The more evenly distributed a probability distribution, the higher the total entropy".
  Establishes: information = -log2(p) bits; entropy = average information = the compression limit. This is the same quantity as the per-token loss, measured in bits instead of nats.

**V18 Cross-entropy: Compression ratios as loss functions, Compression is Intelligence part 2** (2026-07-16; chapters from the description: 0:00 Language trees and zipping; 3:02 Recap optimal codes; 5:20 Defining cross-entropy; 8:26 Intuition and examples; 12:59 Application to language trees; 14:55 Pre-training LLMs; 20:38 What makes this loss function best?; 26:13 Distillation; 30:12 3b1b Talent; 31:35 KL Divergence)
- [0:00] "There's a kind of wild paper from 2002 called language trees and zipping, which shows how you can find structure between languages just by using very general file compression." [0:49] "Given two documents, A and B, append a small snippet of B to the end of A and compress the result. Now, compare that file size to what you get just by compressing A on its own."
- [3:48] the toy source: "a 50% chance to sending the instruction up, a one in four chance of sending down, and a one in eight chance for each of the remaining symbols, left and right." [4:18] "for an optimal code, the number of bits that you allocate to a given symbol looks like the negative log base two of the probability for that symbol showing up."
- [5:35] the mismatch: the true distribution becomes up 1/8, down 1/8, left 1/4, right 1/2 while the code stays tuned to the old one. [6:07] "Adding this up as a weighted sum, you get an average of 2.625 bits per message." "You would say that this number represents the cross-entropy of the original distribution relative to the new one. If you've optimized a compression scheme around one context, how does it perform in another context?" (Check, my arithmetic: 1/8 x 1 + 1/8 x 2 + 1/4 x 3 + 1/2 x 3 = 2.625. The entropy of either distribution alone is 1.75 bits, my arithmetic.)
- [7:43] "if the distribution that arises in practice is something else, P, and we keep using an encoding optimized for Q, then the average number of bits used per instruction would still look like a weighted sum, but now the weights are these new probabilities, P. So, this general expression is, by definition, the cross-entropy of the distribution Q relative to the distribution P."
- [15:35] "Modern language models divide text into tokens, which are typically words or pieces of words. And you think of a language model as a function. A function that takes as an input any possible piece of text, thought of as a sequence of tokens, and it produces as an output a probability distribution over all possible tokens."
- [16:55] "for you, the engineer trying to train a model, once you define a good loss function, you're essentially done. The standard machinery of deep learning takes it from there."
- [17:29] "you measure the average information per token from the model's perspective." [18:04] "the models are actually specifically designed to give you all of these probabilities on a single pass."
- [18:52] "the model is punished and punished very steeply if it assigns a very low probability to the true next token".
- [19:21] "in machine learning, you almost always use the natural log instead of a log base two. This doesn't really matter. The two expressions differ by a constant factor, so it's all getting absorbed in something called the learning rate anyway."
- [19:45] "That's really all there is to pre-training. All you're doing is looking through each token, taking the negative log of the probability the model gives to it, and averaging that over every token you see."
- [20:21] "It really is just the average information per token, assuming all the machinery of deep learning can do its job to minimize this loss, hopefully getting it to approach something like the entropy of language."
- [20:52] the "unsatisfying" textbook account: cross-entropy against "a fully skewed distribution with all the probability mass concentrated on just the one true next token", where "all of the zeros cancel most of the things out, and all you're left with is the negative log of the probability the model gives to the true next token."
- [24:21] "it's minimized exactly when the distribution your model outputs is the same as the statistical distribution represented in your data." [25:44] "if you want a loss function with the property that it's minimized only when the model matches the statistics of the data, your hand is forced. You actually have to use the negative log."
  Establishes: why the loss is -log p of the true next token, why it is called cross-entropy, and the bridge to the compression track ("a zip file of the internet", K8 [5:35]). To convert Karpathy's losses to bits per token divide by ln 2 = 0.693 (my arithmetic: 1.48 nats per character in K5 is about 2.1 bits per character, against the "eight full bits" of ASCII in V19 [0:11]).

### 2.4 Karpathy, Zero to Hero and talks

**K1 micrograd** (chapters: 0:25 micrograd overview; 8:08 derivative of a simple function with one input; 14:12 derivative of a function with multiple inputs; 19:09 starting the core Value object of micrograd and its visualization; 32:10 manual backpropagation example #1: simple expression; 52:52 manual backpropagation example #2: a neuron; 1:09:02 implementing the backward function for each operation; 1:17:32 ... for a whole expression graph; 1:22:28 fixing a backprop bug when one node is used multiple times; 1:39:31 doing the same thing but in PyTorch; 1:43:55 building out a neural net library (multi-layer perceptron); 1:51:04 creating a tiny dataset, writing the loss function; 2:01:12 doing gradient descent optimization manually, training the network; 2:14:03 summary of what we learned; 2:16:46 walkthrough of the full code of micrograd on github)
- [0:04] "i'd like to show you what neural network training looks like under the hood so in particular we are going to start with a blank jupiter notebook and by the end of this lecture we will define and train in neural net".
- [0:57] "backpropagation is this algorithm that allows you to efficiently evaluate the gradient of some kind of a loss function with respect to the weights of a neural network and what that allows us to do then is we can iteratively tune the weights of that neural network to minimize the loss function".
- [3:21] "it's going to start at g and it's going to go backwards through that expression graph and it's going to recursively apply the chain rule from calculus".
- [4:48] "neural networks are just mathematical expressions".
- [6:04] "if you actually want to train bigger networks you have to be using these tensors but none of the math changes this is done purely for efficiency".
- [7:53] "there's a lot of power that comes from only 150 lines of code and that's all you need to understand to understand neural network training and everything else is just efficiency".
- [42:12] "if a variable z depends on a variable y which itself depends on the variable x then z depends on x as well obviously through the intermediate variable y". [50:59] "we just go through and recursively multiply on the local derivatives".
- [1:22:57] the shared-node bug: "a plus a ... there's two arrows on top of each other". [1:25:23] fix: "we have to accumulate these gradients these gradients add and so instead of setting those gradients we can simply do plus equals".
- [2:02:05] "in gradient descent we are thinking of the gradient as a vector pointing in the direction of increased loss and so in gradient descent we are modifying p data by a small step size in the direction of the gradient [then the sign is fixed]".
- [2:06:39] "if you try to make it too big of a step you may actually overstep".
- [2:11:01] "you forgot to zero grad before that backward ... [2:11:35] all the backward operations do a plus equals on the grad and so these gradients just add up and they never get reset to zero".
  Establishes: autograd, MLP and SGD in about 150 lines; four classic beginner bugs.

**K2 makemore part 1** (chapters: 3:03 reading and exploring the dataset; 12:45 counting bigrams in a 2D torch tensor ("training the model"); 24:02 sampling from the model; 36:17 vectorized normalization of the rows, tensor broadcasting; 50:14 loss function (the negative log likelihood of the data under our model); 1:00:50 model smoothing with fake counts; 1:02:57 PART 2: the neural network approach; 1:10:01 feeding integers into neural nets? one-hot encodings; 1:13:53 the "neural net": one linear layer of neurons implemented with matrix multiplication; 1:18:46 transforming neural net outputs into probabilities: the softmax; 1:47:49 note 1: one-hot encoding really just selects a row of the next Linear layer's weight matrix; 1:50:18 note 2: model smoothing as regularization loss)
- [2:03] "we're actually going to implement a large number of character level language models ... very simple bigram and bag of word models, multi-layer perceptrons, recurrent neural networks, all the way to modern transformers. In fact, the transformer that we will build will be basically the equivalent transformer to GPT-2".
- [5:51] "in a bigram language model, we're always working with just two characters at a time".
- [9:28] "the simplest way in the bigram language models is to simply do it by counting."
- [57:12] "negative log likelihood is a very nice loss function because um the lowest it can get is zero. And the higher it is, the worse off the predictions are that you're making."
- [1:00:20] "2.45 over the entire training set" (bigram loss on names.txt).
- [1:10:47] "In one-hot encoding, uh we take an integer like 13 and we create a vector that is all zeros except for the 13th dimension, which we turn to a one."
- [1:23:01] "Another word for this that is often used is so-called logits. These are logits, log counts."
- [1:45:21] "...we come to about 2.4 6, 2.45, etc. And that makes sense because fundamentally, we're not taking any additional information. We're still just taking in the previous character and trying to predict the next one."
- [1:48:21] "multiplying that one-hot vector with W actually ends up plucking out the fifth row of W."
  Establishes: a counting model and a one-layer neural net trained by gradient descent land on the same loss; embedding lookup = one-hot times a matrix.

**K3 makemore part 2: MLP** (chapters: 1:48 Bengio et al. 2003 (MLP language model) paper walkthrough; 12:19 implementing the embedding lookup table; 29:53 implementing the negative log likelihood loss; 32:49 introducing F.cross_entropy and why; 37:56 implementing the training loop, overfitting one batch; 41:25 training on the full dataset, minibatches; 45:40 finding a good initial learning rate; 53:20 splitting up the dataset into train/val/test splits and why; 1:05:27 visualizing the character embeddings)
- [1:57] "this modeling approach that we're going to adopt follows this paper Bengio et al. 2003".
- [12:23] "we have 27 possible characters, and we're going to embed them in a lower dimensional space. In the paper, they have 17,000 words, and they embed them in uh spaces as small dimensional as 30."
- [35:08] cross_entropy "can also be significantly more um numerically well-behaved".
- [44:05] "because we're only dealing with mini batches, the quality of our gradient is lower."
- [47:48] "we're stepping linearly between the exponents of these learning rates" (sweep from 10^-3 to 10^0).
  Establishes: embeddings as a learned table, learning-rate sweep, train/val/test.

**K4 makemore part 3: Activations & Gradients, BatchNorm** (second pass: captions retrieved. Chapters: 1:22 starter code; 4:19 fixing the initial loss; 12:59 fixing the saturated tanh; 27:53 calculating the init scale: "Kaiming init"; 40:40 batch normalization; 1:03:07 batch normalization: summary; 1:04:50 real example: resnet50 walkthrough; 1:14:10 summary of the lecture; 1:18:35 just kidding: part2: PyTorch-ifying the code; 1:26:51 viz #1: forward pass activations statistics; 1:30:54 viz #2: backward pass gradient statistics; 1:32:07 the fully linear case of no non-linearities; 1:36:15 viz #3: parameter activation and gradient statistics; 1:39:55 viz #4: update:data ratio over time; 1:46:04 bringing back batchnorm, looking at the visualizations; 1:51:34 summary of the lecture for real this time)

The model in this video is the K3 MLP: 27 characters, 3 characters of context, 10-dimensional embeddings, 200 tanh hidden neurons, batches of 32.
- [4:29] "on the zeroth iteration the very first iteration we are recording a loss of 27 and this rapidly comes down to roughly one or two or so so I can tell that the initialization is all messed up because this is way too high in training of neural Nets it is almost always the case that you will have a rough idea for what loss to expect at initialization".
- [5:25] "the probability for any character would be roughly 1 over 20 7 that is the probability we should record and then the loss is the negative log probability ... the loss we would expect which is 3.29 much much lower than 27".
- [6:01] "the network is very confidently wrong and uh that that's what makes it um record very high loss".
- [8:38] "by symmetry we don't want it to be any arbitrary positive or negative number we just want it to be all zeros and record the loss that we expect at initialization".
  Establishes: the first sanity check of any classifier: initial loss should be about -ln(1/vocab). For 27 characters 3.29; for K5's 65 characters "about 4.1 17" (K5 [28:25]); for GPT-2's 50,257 tokens 10.82 (my arithmetic).
- [14:23] "we see this histogram and we see that most the values by far take on value of netive one and one so this 10 H is very very active".
- [16:02] "we multiply it this is the chain rule with the local gradient which took the form of 1 - t ^2 so what happens if the outputs of your t h are very close to1 or 1 if you plug in t one here you're going to get a zero multiplying out. grad no matter what out. grad is we are killing the gradient and we're stopping effectively the back propagation through this 10 unit".
- [17:50] "the gradient flowing through 10 can only ever decrease".
- [19:26] "we have what's called a dead neuron" and [19:39] "if all the examples land in the tail then this neuron will never learn it is a dead neuron".
  Establishes: saturation. tanh's local derivative is 1 - t^2, so outputs near +1 or -1 pass almost no gradient; a neuron saturated for every example never learns.
- [29:31] "the input standard deviation was one but now we've grown to three" (1,000 Gaussian inputs of dimension 10 through a 10-to-200 Gaussian weight matrix).
- [30:39] "it turns out that the correct answer mathematically when you work out through the variance of uh this multiplication here is that you are supposed to divide by the square root of the fan in the fan in is the basically the uh number of input elements here 10".
- [38:18] "we want to set the standard deviation to gain over square root of fan mode which is Fanon so in other words we want to mul mly by uh gain which for 10 H is 5 over3".
- [40:11] "looking at the validation loss we now get 2.10 and previously we also had 2.10 ... we did not have to introduce any um magic numbers that we got from just looking at histograms and guessing checking we have something that is semi- principled and will scale us to uh much bigger networks".
- [36:01] "about 7 years ago when this paper was written you had to actually be extremely careful with the activations and ingredients and their ranges and their histograms" and [36:32] "some of those modern Innovations for example are residual connections which we will cover in the future the use of a number of uh normalization uh layers like for example batch normalization layer normalization group normalization we're going to go into a lot of these as well and number three much better optimizers not just stochastic gradient descent the simple Optimizer we're basically using here but a slightly more complex optimizers like ARS prop and especially Adam".
  Establishes: initialise weights with standard deviation gain / sqrt(fan_in) (gain 5/3 for tanh; P17 derives sqrt(2/n) for ReLU), and the three things that made exact initialisation less critical: residual connections, normalisation layers, Adam-family optimisers. Those three are exactly what K5 adds to make the transformer train.
- [40:50] "bat normalization came out in uh 2015 from a team at Google and it was an extremely impact paper because it made it possible to train very deep neuron Nets quite reliably".
- [41:37] "you have these hidden States and you'd like them to be roughly Gan then why not take the hidden States and uh just normalize them to be Gan and it sounds kind of crazy but you can just do that because uh standardizing hidden States so that their unit caution is a perfect ly differentiable operation".
- [51:02] "in your log jits for any one input example are not just a function of that example and its input but they're also a function of all the other examples that happen to come for a ride in that batch".
- [51:49] "in a very strange way this actually turns out to be good in your Network training and as a side effect and the reason for that is that you can think of this as kind of like a regularizer".
- [53:05] "people have tried to um deprecate the use of bat normalization and move to other normalization techniques that do not couple the examples of a batch examples are ler normalization instance normalization group normalization and so on".
- [1:03:40] "it also has two buffers the buffers are the mean and the standard deviation the running mean and the running mean of the standard deviation and these are not trained using back propagation" and [1:04:31] "this will later be used at inference so that we don't have to reestimate the mean stand deviation all the time and in addition that allows us to basically forward individual examples at test time".
  Establishes: what batch norm does, why it couples the examples in a batch, why it needs running statistics for inference, and why the field moved to layer norm (which K5 [1:33:18] builds by changing one axis).
- [1:34:09] "training neurs basically looked like this it's like a total Balancing Act you have to make sure that everything is precisely orchestrated".
- [1:34:44] "if you just have a stack of linear layers then certainly we're getting very easily nice activations and so on uh but this is just massive linear sandwich and it turns out that it collapses to a single linear layer in terms of its uh representation power so if you were to plot the output as a function of the input you're just getting a linear function no matter how many linear layers you stack up you still just end up with a linear transformation all the WX plus BS just collapse into a large WX plus b".
- [1:35:57] "the tal linearities allow us to um turn this sandwich from just a linear uh function into uh a neural network that can in principle um approximate any arbitrary function".
  Establishes (now quoted, was "my inference" in the first pass): without a non-linearity a deep stack is one matrix. This is V4 (matrix product = composition) applied to networks.
- [1:40:02] "what matters at the end is not the gradient to data ratio but the update to the data ratio because that is the amount by which we will actually change the data in these tensors".
- [1:42:20] "the updates to them at every iteration are no more than roughly 1,000th of the actual like magnitude in those tensors".
- [1:43:32] "if it's below -3 usually that means that the parameters are not trained fast enough".
- [1:53:24] "ne3 on the lock scale is a good uh rough euristic for what you want this ratio to be and if it's way too high then probably the learning rate or the updates are a little too too big and if it's way too small that the learning rate is probably too small".
  Establishes: a practical learning-rate diagnostic: log10(std(lr x grad) / std(param)) should sit near -3.
- [1:54:13] "the performance at this stage is bottleneck by what I suspect is the context length of our context so currently we are taking three characters to predict the fourth one and I think we need to go beyond that and we need to look at more powerful architectures like recurrent neural networks and Transformers".
- [1:55:22] "we certainly haven't I would say soled initialization and we haven't soled back propagation and these are still very much an active area of research".
  Establishes: the motivation for attention (more context), in the lecturer's own words, and an honest limit.
- Video description (R18): exercise E01 "what happens when you initialize all weights and biases to zero ... actually it is 3) the network trains but only partially, and achieves a pretty bad final performance"; links to the Kaiming paper (P17), the BatchNorm paper (P14) and a Colab notebook `https://colab.research.google.com/drive/1H5CSy-OnisagUgDUXhHwo1ng2pjKHYSN?usp=sharing`.

**K11 makemore part 4: Becoming a Backprop Ninja** (only 0:00-3:35 read)
- [1:00] "I'd like to call back propagation a leaky abstraction and what I mean by that is back propagation does doesn't just make your neural networks just work magically".
- [3:04] "micrograd was an autograd engine only on the level of individual scalars so the atoms were single individual numbers and uh you know I don't think it's enough and I'd like us to basically think about back propagation on level of tensors as well".
- R6 on this lecture: "we backprop through the cross entropy loss, 2nd linear layer, tanh, batchnorm, 1st linear layer, and the embedding table." The description (R18): "This video is not super intended to be simply watched. The exercise is here: https://colab.research.google.com/drive/1WV2oi2fh9XXyldh02wupFQX0wh5ZC-z-?usp=sharing".
  Establishes: an optional exercise lecture (manual tensor-level backprop), with the author's own Colab. Not needed for the main path.

**K12 makemore part 5: Building a WaveNet** (captions not read). R6: "We take the 2-layer MLP from previous video and make it deeper with a tree-like structure, arriving at a convolutional neural network architecture similar to the WaveNet (2016) from DeepMind." Pointer only; not on the path to the transformer.

**K5 Let's build GPT: from scratch, in code, spelled out.** (second pass: captions retrieved and read. Chapters, verbatim from the video description: 0:00 intro: ChatGPT, Transformers, nanoGPT, Shakespeare; 7:52 reading and exploring the data; 9:28 tokenization, train/val split; 14:27 data loader: batches of chunks of data; 22:11 simplest baseline: bigram language model, loss, generation; 34:53 training the bigram model; 38:00 port our code to a script; 42:13 version 1: averaging past context with for loops, the weakest form of aggregation; 47:11 the trick in self-attention: matrix multiply as weighted aggregation; 51:54 version 2: using matrix multiply; 54:42 version 3: adding softmax; 58:26 minor code cleanup; 1:00:18 positional encoding; 1:02:00 THE CRUX OF THE VIDEO: version 4: self-attention; 1:11:38 note 1: attention as communication; 1:12:46 note 2: attention has no notion of space, operates over sets; 1:13:40 note 3: there is no communication across batch dimension; 1:14:14 note 4: encoder blocks vs. decoder blocks; 1:15:39 note 5: attention vs. self-attention vs. cross-attention; 1:16:56 note 6: "scaled" self-attention. why divide by sqrt(head_size); 1:19:11 inserting a single self-attention block to our network; 1:21:59 multi-headed self-attention; 1:24:25 feedforward layers of transformer block; 1:26:48 residual connections; 1:32:51 layernorm (and its relationship to our previous batchnorm); 1:37:49 scaling up the model! creating a few variables. adding dropout; 1:42:39 encoder vs. decoder vs. both (?) Transformers; 1:46:22 super quick walkthrough of nanoGPT, batched multi-headed self-attention; 1:48:53 back to ChatGPT, GPT-3, pretraining vs. finetuning, RLHF; 1:54:32 conclusions.)

The author's own corrections, from the video description (R18): "00:57:00 Oops "tokens from the _future_ cannot communicate", not "past". Sorry! :)" and "01:20:05 Oops I should be using the head_size for the normalization, not C". The final code (R13) has the fix: `* k.shape[-1]**-0.5`.

*Setup and data*
- [2:17] "that comes from this paper called Attention Is All You Need. In 2017, a landmark paper, landmark paper in AI that produced and proposed the transformer architecture." [2:42] "this reads like a pretty random machine translation paper, and that's because I think the authors didn't fully anticipate the impact that the transformer would have on the field."
- [3:52] "It's called Tiny Shakespeare. ... this file is about 1 megabyte." [8:19] "we are working with 1 million characters roughly." [9:12] "there's 65 of them in total." (the character vocabulary)
- [7:22] "really all that's required is a proficiency in Python and some basic understanding of calculus and statistics."
- [9:33] "when people say tokenize, they mean convert raw text as a string to some sequence of integers according to some notebook according to some vocabulary of possible elements."
- [12:06] "you can trade off the codebook size and the sequence lengths. So you can have very long sequences of integers with very small vocabularies, or you can have a short um sequences of integers with very large vocabularies."
  Establishes: dataset, character-level tokenizer, and the vocabulary-size trade-off that K6 develops.
- [15:30] "when you sample a chunk of data like this, so say that these nine characters out of the training set, this actually has multiple examples packed into it." [15:55] "in a chunk of nine characters, there's actually eight individual examples packed in there."
- [17:23] "It's not just done for efficiency. It's also done to make the transformer network be used to seeing contexts all the way from as little as one all the way to block size." [17:54] "after block size we have to start truncating because the transformer will never receive more than block size inputs when it's predicting the next character."
  Establishes: one training sequence of length T yields T next-token examples (the reason V15 [21:30] says every position predicts); `block_size` = context length.

*Bigram baseline*
- [23:27] "every single integer in our input is going to refer to this embedding table and is going to pluck out a row of that embedding table corresponding to its index."
- [24:14] "we are predicting what comes next based on just the individual identity of a single token. And you can do that because um I mean currently the tokens are not talking to each other".
- [25:06] "negative log likelihood loss which is also implemented in PyTorch under the name cross entropy."
- [28:25] "We are expecting log or ln of 1 / 65 and negative of that. So, we're expecting the loss to be about 4.1 17 but we're getting 4.87 and so that's telling us that the initial predictions are not super diffuse."
- [30:32] "we're going to pluck out the negative one, the last element in the time dimension, because those are the predictions for what comes next. So that gives us the logits, which we then convert to probabilities via softmax. And then we use torch.distributions to sample from those probabilities" (the code uses `torch.multinomial`, R13).
- [34:59] "here we are using the optimizer AdamW. Now in the make more series we've only ever used stochastic gradient descent ... For typical good setting for the learning rate is roughly 3e-4 but for very very small networks like it's the case here, you can get away with much much higher learning rates, 1e-3 or even higher probably."
- [35:46] "we are sampling a new batch of data. We're evaluating the loss. We're zeroing out all the gradients from the previous step. Getting the gradients for all the parameters and then using those gradients to update our parameters."
- [39:51] "this is a very noisy measurement of the current loss because every batch will be more or less lucky." [40:59] "it is a good practice to think through what mode your neural network is in because some layers will have different behavior at inference time or training time." [41:11] "this context manager torch.no_grad and this is just telling PyTorch that everything that happens inside this function we will not call dot backward on."
- [41:37] "this script is about 120 lines of code of and that's kind of our starter code. I'm calling it bigram.py" [41:59] "we convert to somewhere around 2.5 with the bigram model."
  Establishes: the full training loop and the generation loop in their final shapes before any attention exists; bigram loss about 2.5.

*The mathematical trick (42:13-58:26)*
- [43:08] "these eight tokens are currently not talking to each other, and we would like them to talk to each other." "the token, for example, at the fifth location, it should not communicate with tokens in the sixth, seventh, and eighth location because uh those are future tokens in the sequence."
- [43:56] "the simplest way we can do that is to just do a weight is to just do an average of all the um of all the preceding elements."
- [44:25] "just doing a sum or like an average is an extremely weak form of interaction. Like this communication is extremely lossy."
- [47:12] "the trick is that we can be very very efficient about doing this using matrix multiplication."
- [49:42] "Because this is one and then zeros, we what ended up happening is we're just plucking out the row of this row of B".
- [50:08] "depending on how many ones and zeros we have here, we are basically doing a sum currently of a variable number of these rows".
- [54:07] "we were able to use batched matrix multiply to do this uh aggregation really. And it's a weighted aggregation and the weights are specified in this um t by t array."
- [55:19] "for all the elements where trill is equal to equal zero, make them be negative infinity." [55:47] "softmax is is also like a normalization operation".
- [56:40] "these weights here begin with zero. And you can think of this as like an interaction strength or like an affinity."
- [57:23] "these affinities between the tokens are not going to be just constant at zero. They're going to be data dependent."
- [58:03] "you can do weighted aggregations of your past elements by having by using matrix multiplication of a lower triangular fashion."
  Establishes: the three equivalent versions (loop average; lower-triangular matrix with rows normalised to 1; zeros, then `masked_fill(-inf)`, then softmax). His toy numbers: a 3 x 3 matrix of ones times a 3 x 2 matrix gives column sums "14" and "16"; with `torch.tril`, row 1 gives "two" and "seven", row 2 gives "eight" and "11"; normalised rows give running averages ("two and six average is four, and four and seven average is 5.5"). These are ready-made numbers for a visualisation.

*Positional embeddings (1:00:18)*
- [1:00:30] "we're not just encoding the identity of these tokens but also their position. So we're going to have a second position uh embedding table here." "each position from zero to block size minus one will also get its own embedding vector."
- [1:01:16] "X will be the addition of the token embeddings with the positional embeddings."
  Establishes: learned absolute position embeddings, added to token embeddings (GPT-1/GPT-2 style, P10; P1 used fixed sinusoids; current models use RoPE, P20 and R16).

*Self-attention (1:02:00-1:11:38)*
- [1:03:30] "we don't actually want this to be all uniform because different tokens will find different other tokens more or less interesting and we want that to be data dependent. So for example, if I'm a vowel, then maybe I'm looking for consonants in my past".
- [1:04:02] "Every single node or every single token at each position will emit two vectors. It will emit a query and it will emit a key. Now the query vector, roughly speaking, is what am I looking for? And the key vector, roughly speaking, is what do I contain?"
- [1:04:28] "we basically just do a dot product between the keys and the queries. So my query dot products with all the keys of all the other tokens and that dot product now becomes way." ("way" = the variable `wei`.)
- [1:05:53] "all of them in parallel and independently produce a key and a query. So no communication has happened yet. But the communication comes now. All the queries will dot product with all the keys."
- [1:06:40] "B by T by 16 matrix multiplies B by 16 by T to give us B by T by T."
- [1:09:42] "we don't want to aggregate negative 0.11 of this node. That's crazy. So, instead, we exponentiate and normalize."
- [1:10:10] "when we do the aggregation, we don't actually aggregate the tokens exactly. We aggregate we produce one more value here, and we call that uh the value."
- [1:10:58] "you can think of X as kind of like private information to this token ... for the purposes of this single head, here's what I'm interested in. Here's what I have. And if you find me interesting, here's what I will communicate to you. And that's stored in V."
  Establishes: query = "what am I looking for", key = "what do I contain", value = "what I will communicate"; affinity = q . k; shapes (B,T,head_size) @ (B,head_size,T) -> (B,T,T).

*Six notes on attention (1:11:38-1:19:11)*
- [1:11:41] "attention is a communication mechanism. You can really think about it as a communication mechanism where you have a number of nodes in a directed graph".
- [1:12:49] "there's no notion of space. So attention simply acts over like a set of vectors in this graph. And so by default these nodes have no idea where they are positioned in the space."
- [1:13:41] "the elements across the batch dimension, which are independent examples, never talk to each other."
- [1:14:52] "in those cases, you will use an encoder block of self-attention. And uh all it means that it's an encoder block is that you will delete this line of code, allowing all the nodes to completely talk to each other. What we're implementing here is sometimes called a decoder block."
- [1:15:50] "the reason this attention is self-attention is because the keys, queries, and the values are all coming from the same source from X." [1:16:35] "cross-attention is used when there's a separate source of nodes we'd like to pool information from into our nodes."
- [1:17:27] "if you have unit Gaussian inputs so zero mean unit variance K and Q are unit Gaussian then if you just do way naively then you see that your weight actually will be uh the variance will be on the order of head size, which in our case is 16. But if you multiply by one over head size square root ... then the variance of weight will be one".
- [1:18:15] "because of softmax, if weight takes on very positive and very negative numbers inside it, softmax will actually converge towards one-hot vectors." [1:19:02] "Every node just aggregates information from a single other node. That's not what we want especially at initialization. And so the scaling is used just to control the variance at initialization."
  Establishes: why divide by sqrt(d_k), with a number (variance grows to head_size = 16 without it). P1 gives the matching reason in the paper: "for large values of dk, the dot products grow large in magnitude, pushing the softmax function into regions where it has extremely small gradients".

*From one head to a transformer (1:19:11-1:37:49)*
- [1:21:29] "I decreased the learning rate because uh the self attention can't tolerate very very high learning rates." [1:21:39] "previously we were only able to get to up to 2.5 and now we are down to 2.4."
- [1:22:08] "It's just applying multiple attentions in parallel and concatenating their results." [1:23:01] "Instead of having one communication channel, we now have four communication channels in parallel. And each one of these communication channels typically will be uh smaller uh correspondingly." [1:23:53] "this down to 2.28 roughly."
- [1:25:30] "the tokens looked at each other but didn't really have a lot of time to think on what they found from the other tokens." [1:26:07] "the self attention is the communication, and then once they've gathered all the data, now they need to think on that data individually. And so that's what feed forward is doing" ... "the validation loss actually continues to go down, now to 2.24".
- [1:28:11] "deep neural nets suffer from optimization issues and I think that's what we're kind of like slightly starting to run into."
- [1:28:37] "Those are skip connections or sometimes called residual connections. They come from this paper, deep residual learning for image recognition from about 2015".
- [1:29:07] "you have this residual pathway and you are free to fork off from the residual pathway, perform some computation and then project back to the residual pathway via addition."
- [1:29:28] "addition distributes gradients equally to both of its branches that that fed as the input. And so the supervision or the gradients from the loss basically hop through every addition node all the way to the input ... you have this gradient super highway that goes directly from the supervision all the way to the input unimpeded."
- [1:31:48] "the dimensionality of input and output is 512 for them and they're saying that the inner layer here in the feed-forward has a dimensionality of 2048. So there's a multiplier of four." [1:32:23] "we actually get down all the way to 2.08 validation loss. And we also see that the network is starting to get big enough that our train loss is getting ahead of validation loss. So we're starting to see like a little bit of overfitting."
- [1:33:18] "batch normalization basically just made sure that across the batch dimension any individual neuron had unit Gaussian distribution." [1:34:09] "let's now implement layer norm. It's very complicated. Look. We come here, we change this from zero to one. So we don't normalize the columns, we normalize the rows."
- [1:34:37] "because our computation now does not span across examples, we can delete all of this buffer stuff ... There's no distinction between training and test time."
- [1:35:23] "very few details about the transformer have changed in the last five years, but this is actually something that slightly departs from the original paper. You see that the add and norm is applied after the transformation. But now it is a bit more basically common to apply the layer norm before the transformation. ... this is called the pre-norm formulation".
- [1:36:30] "the mean and the variance are taken over 32 numbers. So the batch and the time act as batch dimensions, both of them."
- [1:37:10] "we get down to 2.06, which is better than the previous 2.08." "there should be a layer norm here also, typically, as at the end of the transformer and right before the final uh linear layer that decodes into vocabulary."
  Establishes: each block component, why it is added, and what it bought. Pre-norm is confirmed by the GPT-2 paper (P11: layer norm "moved to the input of each sub-block").

*Scaling up and dropout (1:37:49-1:42:39)*
- [1:38:49] "it takes your neural net and it randomly, every forward backward pass, shuts off some subset of neurons. So randomly drops them to zero and trains without them." "it ends up kind of training an ensemble of subnetworks."
- [1:39:39] "I made the batch size be much larger, now 64. I changed the block size to be 256." [1:40:00] "The embedding dimension is now 384 and there are six heads. So 384 divide six means that every head is 64 dimensional as it as a standard. And then there are going to be six layers of that. And the dropout will be a 0.2."
- [1:40:32] "We get a validation loss of 1.48, which is actually quite a bit of an improvement on what we had before, which I think was 2.07." "This maybe trained for I want to say about 15 minutes on my A100 GPU."
- [1:40:54] "if you don't have a GPU, you're not going to be able to reproduce this. Uh on a CPU, this would be um I would not run this on a CPU or a MacBook or something like that. You'll have to bring down the number of uh layers and the embedding dimension and so on."
- [1:42:02] "this is just a transformer trained on the character level for 1 million characters that come from Shakespeare. So it's sort of like blabbers on in Shakespeare like manner, but it doesn't of course make sense at this scale."
  Establishes: the final configuration (the hyperparameters at the top of R13's gpt.py) and the hardware statement for the lab tier: about 15 minutes on one A100; do not run the full size on CPU.

*Decoder-only, nanoGPT, and what ChatGPT adds (1:42:39-end)*
- [1:43:18] "What makes it a decoder is that we are using the triangular mask in our transformer. So it has this auto regressive property where we can just go and sample from it." [1:43:36] "the reason that the original paper had an encoder decoder architecture is because it is a machine translation paper."
- [1:46:16] "we are using a decoder only transformer exactly as done in GPT."
- [1:46:27] "NanoGPT is basically two files of interest. There's train.py and model.py." [1:47:24] "in our code I have separated out the multi-headed attention into just a single individual head. And then here I have multiple heads and I explicitly concatenate them. Whereas here all of it is implemented in a batched manner inside a single causal self-attention." [1:48:08] "It's using the gelu nonlinearity, which is defined here instead of relu. And this is done just because OpenAI used it and I want to be able to load their checkpoints."
- [1:49:02] "to train in ChatGPT, there are roughly two stages. First is the pre-training stage and then the fine-tuning stage."
- [1:49:39] "about 10 million parameters. Our dataset is roughly 1 million characters, so roughly 1 million tokens." "the Shakespeare dataset would be probably around 300,000 tokens in the OpenAI vocabulary roughly."
- [1:50:22] "the biggest transformer here has 175 billion parameters." [1:50:47] "they trained on 300 billion tokens. So again, remember ours is about 300,000. So this is uh about a million fold increase. And this number would not be even that large by today's standards. You'd be going up uh 1 trillion and above."
- [1:51:15] "the architecture is actually like nearly identical to what we implemented ourselves. But of course it's a massive infrastructure challenge to train this. You're talking about typically thousands of GPUs".
- [1:51:34] "you don't get something that responds to your questions with answers and it's not helpful and etc. You get a document completer."
- [1:52:19] "the second fine-tuning stage is to actually align it to be an assistant." [1:52:52] "This is probably on the order of maybe thousands of examples." (his estimate, said with "probably"; K10 [11:45] says "tens of thousands", K8 [16:17] says "100,000".)
- [1:53:31] "They use that to train a reward model." "they run PPO which is a form of policy policy gradient reinforcement learning optimizer to fine tune this sampling policy".
- [1:54:52] "All of the training code is roughly 200 lines of code." [1:55:16] "these models like say GPT-3 that will be um architecturally basically identical to what we have, but they are somewhere between 10,000 and 1 million times bigger depending on how you count."
- [6:26] an error in the video, do not repeat it: "GPT-2 is an early version of OpenAI's GPT from 2017 if I recall correctly." K7 [0:00] has the right date: "when openi released gpt2 this was 2019".
  Establishes: the claim that a production GPT is this same architecture scaled by 10^4 to 10^6, and the two-stage pretrain / fine-tune picture.

**K5 loss ladder (every number quoted above; all are validation loss in nats per character on Tiny Shakespeare, at the tiny size unless noted)**

| Step | Loss | Where |
|---|---|---|
| random initialisation, expected | "about 4.1 17" (-ln(1/65) = 4.174, my arithmetic) | K5 [28:33] |
| random initialisation, observed | "4.87" | K5 [28:33] |
| bigram (embedding table only) | "around 2.5" | K5 [41:59] |
| + one self-attention head (n_embd 32) | "2.4" | K5 [1:21:41] |
| + 4 heads of size 8 | "2.28 roughly" | K5 [1:23:53] |
| + feed-forward layer | "2.24" | K5 [1:26:22] |
| + blocks, residual connections, 4x inner layer | "2.08" | K5 [1:32:23] |
| + layer norm (pre-norm) | "2.06" | K5 [1:37:10] |
| scaled up: 6 layers, 6 heads, n_embd 384, block 256, dropout 0.2 | "1.48" (about 15 minutes on one A100) | K5 [1:40:32] |
| same configuration in nanoGPT (different code, lr 1e-3, 5000 iterations) | "1.4697" ("about 3 minutes" on one A100) | R3 |
| nanoGPT shrunk for CPU (4 layers, 4 heads, n_embd 128, block 64, 2000 iterations) | "1.88" ("~3 minutes" on the author's CPU) | R3 |

**K6 Let's build the GPT Tokenizer** (chapters: 5:50 tokenization by example in a Web UI (tiktokenizer); 14:56 strings in Python, Unicode code points; 18:15 Unicode byte encodings, ASCII, UTF-8, UTF-16, UTF-32; 23:50 Byte Pair Encoding (BPE) algorithm walkthrough; 27:02 starting the implementation; 34:58 training the tokenizer: adding the while loop, compression ratio; 39:20 tokenizer/LLM diagram: it is a completely separate stage; 42:47 decoding tokens to strings; 48:21 encoding strings to tokens; 57:36 regex patterns to force splits across categories; 1:11:38 tiktoken library intro; 1:18:26 special tokens; 1:25:28 minbpe exercise time!; 1:28:42 sentencepiece library intro; 1:43:27 how to set vocabulary set?; 1:51:41 revisiting and explaining the quirks of LLM tokenization; 2:10:20 final recommendations)
- [1:48] "if we have 65 possible tokens then this embedding table is going to have 65 rows and roughly speaking we're taking the integer associated with every single sing Le token we're using that as a lookup into this table and we're plucking out the corresponding row and this row is a uh is trainable parameters that we're going to train using back propagation".
- [7:34] "127 is feeding in as a single token into the large language model but the um number 677 will actually feed in as two separate tokens ... it's is all completely arbitrary".
- [12:31] "gpt2 tokenizer creates a token count of 300 for this string here we can change it to CL 100K base which is the GPT for tokenizer and we see that the token count drops to 185".
- [21:49] with a byte-level vocabulary "the embeding table is going to be tiny and the prediction at the top at the final layer is going to be very tiny but our sequences are very long and remember that we have pretty finite um context length".
- [26:40] "we're going to iteratively start minting new tokens appending them to our vocabulary and replacing things and in this way we're going to end up with a compressed training data set".
- [36:13] "we already have 256 tokens for the raw bytes and to reach 276 we have to do 20 merges".
- [40:22] "the tokenizer is a translation layer between raw text which is as we saw the sequence of Unicode code points it can take raw text and turn it into a token sequence and vice versa".
- [58:52] why regex splitting is added: otherwise "you're combining kind of semantics with uation [punctuation] and this uh feels suboptimal".
- [1:14:23] GPT-4 "will never merge numbers that are in low in more than three digits only up to three digits of numbers will ever be merged" ... "we don't really know why they do any of this stuff uh because none of this is documented".
- [1:18:52] "the length of this is 50257" (GPT-2 encoder).
- [1:45:35] "if you have a very large vocabulary size say we have a million uh tokens then every one of these tokens is going to come up more and more rarely in the training data".
- [1:52:34] "how many letters L are there in the word default style ... it thinks there are three and actually there are four".
- [1:57:00] "the encoding efficiency of the tokenizer for handling spaces in Python is terrible and every single space is an individual token and this dramatically reduces the context length that the model can attend to".
- [2:08:21] SolidGoldMagikarp: the token exists in the vocabulary but "never occurs" in the language model's own training set.
  Establishes: the BPE algorithm, the vocab-size trade-off, the regex pre-split, and well-known failure modes with his examples.

**K7 Let's reproduce GPT-2 (124M)** (chapters: 3:39 exploring the GPT-2 (124M) OpenAI checkpoint; 13:47 SECTION 1: implementing the GPT-2 nn.Module; 52:53 cross entropy loss; 56:42 optimization loop: overfit a single batch; 1:06:14 parameter sharing wte and lm_head; 1:13:47 model initialization: std 0.02, residual init; 1:22:18 SECTION 2: Let's make it fast. GPUs, mixed precision, 1000ms; 1:28:14 Tensor Cores, timing the code, TF32 precision, 333ms; 1:39:38 float16, gradient scalers, bfloat16, 300ms; 1:48:15 torch.compile, Python overhead, kernel fusion, 130ms; 2:00:18 flash attention, 96ms; 2:06:54 nice/ugly numbers. vocab size 50257 -> 50304, 93ms; 2:14:55 SECTION 3: hyperpamaters, AdamW, gradient clipping; 2:21:06 learning rate scheduler: warmup + cosine decay; 2:26:21 batch size schedule, weight decay, FusedAdamW, 90ms; 2:34:09 gradient accumulation; 2:46:52 distributed data parallel (DDP); 3:10:21 datasets used in GPT-2, GPT-3, FineWeb (EDU); 3:28:23 evaluation: HellaSwag, starting the run; 3:43:05 SECTION 4: results in the morning! GPT-2, GPT-3 repro)
- [2:38] "today you can reproduce this model in roughly an hour or probably less even and it will cost you about 10 bucks if you want to do this on the cloud" and [2:52] "if you pay $10 for that computer you wait about an hour or less you can actually achieve a model that is as good as this model that open ey released".
- [1:23:30] his machine: "a100 80 GB sxm". [2:47:00] "I am paying for eight gpus here".
- [1:36:31] "tokens per second is the objective measure that we actually really care about".
- [1:46:53] "we used to be somewhere around 50,000 tokens per second we're now at 55 ... we have dropped down the precision as far as we can with my current GPU which is a100". (the chapter titles carry the ms per step: 1000, 333, 300, 130, 96, 93, 90.)
- [1:54:28] "pytorch uh without using torch compile doesn't know to optimize this because it doesn't know what kind of operations you're running later ... torch compile sees your entire code".
- [2:00:29] "flash attention comes from this paper from uh Stanford in 2022 ... flash attention is a kernel Fusion operation".
- [2:19:54] "a cosine DK learning rate schedule um it's got a warm-up and it's got a cosine DEC to 10% over some Horizon".
- [2:35:52] on batch size: "this is the badge size in the number of tokens ... 0.5 E6 ... divide 1024 this would need about a 488 match size" (a batch of about 0.5M tokens; gradient accumulation is how it fits).
- [3:13:50] "we're just going to train on uh 10 billion sample of the fine web edu because empirically in my previous few experiments this actually suffices to really get close to gpt2 Performance".
- [3:19:44] warmup: "the GPT three paper says that they warm up the learning rate over 375 million tokens ... 375 E6 tokens divide uh 2 to the 19 is 715 steps". (The caption garbles the total step count as "1973 steps" and "19,731"; do not quote the step count from the caption. 10e9 / 2^19 = 19,073 is my arithmetic; the repo's code confirms it: `max_steps = 19073`, `warmup_steps = 715`, R15.)
- [3:44:54] "we basically surpassed the gbt2 24m uh model right here ... with only training on 10 billion tokens while gpt2 was trained on 100 billion tokens". He then lists reasons the comparison is not clean (all-English data, an old HellaSwag eval).
- [3:58:53] llm.c "running at about 223,000 tokens per second here and about 185,000 tokens per second here"; "the losses and Norms that are printed between these two are identical".
  Establishes: what a small-GPT pretraining recipe contains, and the "about an hour, about $10" claim (on an 8-GPU rented node).

**K8 Intro to Large Language Models** (chapters: 0:20 LLM Inference; 4:17 LLM Training; 8:58 LLM dreams; 11:22 How do they work?; 14:14 Finetuning into an Assistant; 17:52 Summary so far; 25:43 LLM Scaling Laws; 27:43 Tool Use; 35:00 Thinking, System 1/2; 42:15 LLM OS; 45:43 LLM Security Intro)
- [0:24] "a large language model is just two files right ... the Llama 270b model".
- [1:51] "every one of those parameters is stored as 2 bytes and so therefore the parameters file here is 140 gigabytes and it's two bytes because this is a float 16 uh number as the data type".
- [2:40] "you can take these two files and you can take your MacBook ... you compile your C code you get a binary that you can point at the parameters and you can talk to this language model".
- [3:31] "this was not actually ... running a 70 billion parameter model it was only running a 7 billion parameter Model A 70b would be running about 10 times slower".
- [4:50] "10 terab of text ... you need about 6,000 gpus and you would run this for about 12 days uh to get a llama 270b and this would cost you about $2 million" and [5:35] "a zip file of the internet ... 140 GB so you can see that the compression ratio here is roughly like 100x ... this is not exactly a zip file because a zip file is lossless compression What's Happening Here is a lossy compression".
- [6:27] "these training runs today are many tens or even potentially hundreds of millions of dollars". (his spoken statement, Nov 2023)
- [7:14] "this neural network might predict that in this context of ... the next word will probably be a Matt with say 97% probability ... there's a very close relationship between prediction and compression".
- [10:51] "some kind of a lossy compression of the internet ... hallucinating or like dreaming internet text".
- [13:23] "mostly inscrutable artifacts they're not similar to anything else you might ... built in an engineering discipline".
- [14:24] "the first stage of training we call that stage pre-training ... the second stage of training which we call fine-tuning and this is where we obtain what we call an assistant model". [16:17] fine-tuning uses "many fewer documents for example 100,000 but all these documents now are conversations and they should be very high quality".
- [25:47] "the performance of these large language models in terms of the accuracy of the next word prediction task is a remarkably smooth well behaved and predictable function of only two variables you need to know n the number of parameters in the network and D the amount of text that you're going to train on".
- [44:01] "this context window is your finite precious resource of your working memory of your language model".
  Establishes: the two-file mental model; 70B x 2 bytes = 140 GB; the 6,000 GPU / 12 day / $2M figures as spoken in Nov 2023.

**K9 Deep Dive into LLMs like ChatGPT** (chapters: 1:00 pretraining data; 7:47 tokenization; 14:27 neural network I/O; 20:11 neural network internals; 26:01 inference; 31:09 GPT-2: training and inference; 42:52 Llama 3.1 base model inference; 59:23 pretraining to post-training; 1:01:06 post-training data; 1:46:56 models need tokens to think; 2:01:11 tokenization revisited: models struggle with spelling; 2:07:28 supervised finetuning to reinforcement learning; 2:14:42 reinforcement learning; 2:27:47 DeepSeek-R1; 2:48:26 RLHF)
- [2:37] "about 44 terabytes in this example"; [14:45] "about a 15 trillion token sequence".
- [25:04] "from input to Output with no memory it's just a stateless".
- [32:06] GPT-2 "had 1.6 billion parameters ... the maximum context length here was 1,24 [1,024] tokens".
- [1:58:55] "a single forward pass of a network ... there's not that much computation that can happen there".
  Establishes: the later, longer version of K8's picture; bridge to the post-training track. Only these passages were read.

**Second-pass additions to K7 and K9**
- K7 [1:09] "there are four models in the gpt2 miniseries starting at 124 million all the way up to 1558 million now the reason my numbers the way I say them disagree with this table is that this table is wrong". [1:35] "the 124 million parameter had 12 layers in the Transformer and it had 768 channels". (The GPT-2 paper's Table 2 prints 117M, 345M, 762M, 1542M: P11. OpenAI's own README, R20, confirms the correction: "Note that our original parameter counts were wrong due to an error (in our previous blog posts and paper). Thus you may have seen small referred to as 117M and medium referred to as 345M." and its download example is `python3 download_model.py 124M`.)
- K7 [1:07:57] "they're actually pointing to the identical tensor so what's happening here is that this is a common weight tying scheme uh that actually comes from the original um from the original attention is all you need paper". [1:12:59] "it's 768 * 50257 so This Is 40 million parameters and this is a 124 million parameter model so 40 divide 124 so this is like 30% of the parameters are being saved using this weight time scheme".
  Establishes: weight tying, the token-embedding matrix and the output (unembedding) matrix are one tensor in GPT-2. P1 section 3.4: "we share the same weight matrix between the two embedding layers and the pre-softmax linear transformation". (3B1B counts embedding and unembedding as two separate 617M matrices for GPT-3; whether GPT-3 tied them is not stated in anything retrieved. nanochat lists "untied weights for token embedding and lm_head", R16.)
- K7 [1:18:33] "if we add to it then by the end the residual stream has grown to have standard deviation of 10 and that's just because um we're always adding um these numbers and so this scaling factor that they use here exactly compensates for that growth". [1:19:33] "the gbt paper proposes to scale down those weights by one over the square root of the number of residual layers".
  Establishes: GPT-2's residual-scaled initialisation (std 0.02, and 0.02 / sqrt(2 x n_layer) for the projections that write into the residual stream: R14 line 145). P11 has the sentence: "We scale the weights of residual layers at initialization by a factor of 1/√N where N is the number of residual layers."
- K7 [1:22:53] "I have eight gpus and each one of those gpus is an a100 sxm 80 gb". [1:24:02] "by default iny torch when you create tensors um and this is the case for all the activations and for the parameters of the network and so on by default everything is in float 32".
- K7 [1:40:40] "the exponent bits and the sign bit of course remain unchanged" (bfloat16) and [1:41:24] "the difference with fp16 is that they actually touch and change the range so fp16 cannot represent the full range of fp32 it has a reduced range and that's where you start to actually run into issues because now you need uh these gradient scalers".
  Establishes: float32 by default; bfloat16 keeps float32's range with less precision; float16 narrows the range and needs a gradient scaler. Matches the nanochat precision table (R8).
- K7 [2:07:32] "pretty much you always want to use nice numbers in all of your code that deals with neural networks or Cuda because everything in Cuda Works in sort of like powers of two". [2:08:28] "50, 257 is a really really ugly number". (Hence `vocab_size=50304` in R15; same remark as V17 [9:32] "a clean multiple tends to be friendly for hardware".)
- K7 [2:16:04] "gpt3 U models were never released so gbt2 we have the weights but no details and gpt3 we have lots of details but no weights". [2:16:21] "the context length was expanded from 1024 to 2048 and that's kind of like the major change". [2:16:54] "we use atom with beta 1 beta 2 of9 and .95" and [2:17:22] "we clip the gra Global Norm of the gradient at 1.0".
- K7 [2:35:51] "it's not 0.5 million because this is the badge size in the number of tokens every single one of our rows is24 tokens so 0.5 E6 1 million divide 1024 this would need about a 488 match size". (0.5e6 / 1024 = 488.3, my arithmetic; gradient accumulation is how a batch that size fits.)
- K7 [3:44:54] "we basically surpassed the gbt2 24m uh model right here ... we were able to do so with only training on 10 billion tokens while gpt2 was trained on 100 billion tokens". [3:45:32] "fine web edu is all English it's not multilingual and there's not that much math and code". [3:45:54] "the H swag eval is fairly old uh maybe 5 years or so it is possible that aspects of H swag in some way or even identically have made it into the training Set". (The "100 billion tokens" for GPT-2 is his spoken figure; the GPT-2 paper as retrieved gives the dataset as "40 GB of text" and no token count.)
- K7 step counts, resolved from the code (R15), not the garbled caption: `total_batch_size = 524288 # 2**19, ~0.5M, in number of tokens`, `B = 64 # micro batch size`, `T = 1024 # sequence length`, `max_lr = 6e-4`, `min_lr = max_lr * 0.1`, `warmup_steps = 715`, `max_steps = 19073 # 19,073 steps is ~1 epoch, if data is 10B tokens and batch size 0.5M tokens`, `weight_decay=0.1`, `betas=(0.9, 0.95)`, `clip_grad_norm_(model.parameters(), 1.0)`, `torch.autocast(device_type=device_type, dtype=torch.bfloat16)`, `torch.set_float32_matmul_precision('high')`, and `use_compile = False # torch.compile interferes with HellaSwag eval and Generation. TODO fix`.
- K9 [26:11] "in inference what we're doing is we're generating new data from the model". [26:45] "we can basically flip a biased coin so um we can sample uh basically a token based on this probability distribution". [28:17] "keep in mind that these systems are stochastic they have um we're sampling and we're flipping coins and sometimes we lock out and we reproduce some like small chunk of the text and training set".
  Establishes: generation = repeated sampling; the model does not store or replay its training text.

**K10 State of GPT** (second pass: human-written captions exist as `en-US`; the first pass asked for auto-captions only. Chapters: 0:00 Introduction to GPT; 1:26 Pre-training phase; 8:11 Base model capabilities; 11:38 Supervised fine-tuning; 13:16 Reinforcement learning; 16:56 Model ecosystem; 20:16 Prompting techniques; 29:06 Advanced application; 37:12 Best practices and closing. Read: 0:21-20:16.) Talk given in May 2023; its numbers are of that date.
- [0:59] "roughly speaking, we have four major stages, pretraining, supervised finetuning, reward modeling, reinforcement learning, and they follow each other serially."
- [1:33] "this stage is where all of the computational work basically happens. This is 99 percent of the training compute time and also flops. This is where we are dealing with Internet scale datasets with thousands of GPUs in the supercomputer and also months of training potentially. The other three stages are finetuning stages that are much more along the lines of small few number of GPUs and hours or days."
- [2:57] "this is a lossless translation between pieces of texts and tokens and integers" (tokenization).
- [3:44] "The vocabulary size is usually a couple 10,000 tokens. The context length is usually something like 2,000, 4,000, or nowadays even 100,000".
- [4:06] "even though LLaMA has only 65B parameters compared to GPP-3s 175 billion parameters, LLaMA is a significantly more powerful model, and intuitively, that's because the model is trained for significantly longer. In this case, 1.4 trillion tokens, instead of 300 billion tokens. You shouldn't judge the power of a model by the number of parameters that it contains."
- [4:41] "to train the 65B model, Meta used 2,000 GPUs, roughly 21 days of training and a roughly several million dollars."
- [5:09] "these arrays are B, the batch size and these are all independent examples stocked up in rows and B by T, T being the maximum context length."
- [5:28] "we delimit them with these special end of texts tokens, basically telling the transformer where a new document begins."
- [6:28] "if our vocabulary size is 50,257 tokens, then we're going to have that many numbers because we need to specify a probability distribution for what comes next."
- [7:15] "at initialization, the GPT starts with completely random weights. You're getting completely random outputs as well." [7:58] "low loss means that our transformer is giving a higher probability to the next correct integer in the sequence."
- [8:35] "the new approach is: ignore sentiment classification, go off and do large language model pretraining, train a large transformer, and then you may only have a few examples and you can very efficiently fine tune your model for that task." [8:55] "the transformer is forced to multitask a huge amount of tasks in the language modeling task".
- [9:31] "This is called Few-shot prompt" ... "making it believe that it's imitating a document and getting it to perform a task."
- [10:35] "base models are not assistants. They don't want to make answers to your questions, they want to complete documents."
- [11:45] "we're going to ask human contractors to gather data of the form prompt and ideal response. We're going to collect lots of these typically tens of thousands or something like that. Then we're going to still do language modeling on this data. Nothing changed algorithmically, we're swapping out a training set."
- [13:02] "RLHF, reinforcement learning from human feedback that consists of both reward modeling and reinforcement learning."
- [14:21] "we append another special reward readout token at the end and we basically only supervise the transformer at this single green token."
- [16:04] "we are weighing the language modeling objective by the rewards indicated by the reward model." (At [16:34] the caption has him say a low-reward row's tokens get "a slightly higher probability for the future"; from the sentence before it the meaning is lower. Do not quote that sentence.)
- [16:58] "ChatGPT is an RLHF model, but some other models that you might come across for example, Vicuna-13B, and so on, these are SFT models. We have base models, SFT models, and RLHF models."
- [17:55] "It has to do with the asymmetry between how easy computationally it is to compare versus generate."
- [18:37] "RLHF models are not strictly an improvement on the base models in some cases. In particular, we'd notice for example that they lose some entropy. That means that they give more peaky results."
  Establishes: the four-stage pipeline with who does what; "99 percent" of compute is pretraining; 2023-era numbers for LLaMA 65B (2,000 GPUs, about 21 days, "several million dollars"); base vs SFT vs RLHF models. Hand-off to the training track.

### 2.5 Karpathy repos

**R1 micrograd README**
- "A tiny Autograd engine (with a bite! :)). Implements backpropagation (reverse-mode autodiff) over a dynamically built DAG and a small neural networks library on top of it with a PyTorch-like API. Both are tiny, with about 100 and 50 lines of code respectively. The DAG only operates over scalar values".
- `pip install micrograd`. Example output in README: `24.7041` (g.data), `138.8338` (a.grad), `645.5773` (b.grad). Demo: "a 2-layer neural net with two 16-node hidden layers" on the moon dataset, "using SGD for optimization".
- "To run the unit tests you will have to install PyTorch ... `python -m pytest`."
- "see microgpt ... pure, dependency-free Python ... is the complete algorithm in a single file — everything else is just efficiency."
  Establishes: runs on a laptop CPU; 24.7041 agrees with the "24.7" spoken in K1 [3:21].

**R2 makemore README**: "makemore takes one text file as input, where each line is assumed to be one training thing, and generates more things like it. Under the hood, it is an autoregressive character-level language model, with a wide choice of models from bigrams all the way to a Transformer (exactly as seen in GPT)." Commands: `python makemore.py -i names.txt -o names`; `python makemore.py -i names.txt -o names --sample-only`. "The default model is a super tiny 200K param transformer"; "Training does not require any special hardware, it runs on my Macbook Air and will run on anything else, but if you have a GPU then training will fly faster." Test logprob "~1.92" for defaults. names.txt = "the most common 32K names takes from ssa.gov for the year 2018".

**R3 nanoGPT README**
- Banner: "**Update Nov 2025** nanoGPT has a new and improved cousin called nanochat. It is very likely you meant to use/find nanochat instead. nanoGPT (this repo) is now very old and deprecated but I will leave it up for posterity."
- "`train.py` reproduces GPT-2 (124M) on OpenWebText, running on a single 8XA100 40GB node in about 4 days of training."
- Install: `pip install torch numpy transformers datasets tiktoken wandb tqdm`.
- GPU quick start: `python data/shakespeare_char/prepare.py`, `python train.py config/train_shakespeare_char.py` ("6-layer Transformer with 6 heads ... 384 feature channels ... context size of up to 256 characters. On one A100 GPU this training run takes about 3 minutes and the best validation loss is 1.4697"), `python sample.py --out_dir=out-shakespeare-char`.
- CPU quick start, verbatim: `python train.py config/train_shakespeare_char.py --device=cpu --compile=False --eval_iters=20 --log_interval=1 --block_size=64 --batch_size=12 --n_layer=4 --n_head=4 --n_embd=128 --max_iters=2000 --lr_decay_iters=2000 --dropout=0.0` then "This still runs in about ~3 minutes, but gets us a loss of only 1.88"; sample with `python sample.py --out_dir=out-shakespeare-char --device=cpu`. (Author's laptop, not the reader's.)
- GPT-2 124M: `python data/openwebtext/prepare.py`; `torchrun --standalone --nproc_per_node=8 train.py config/train_gpt2.py` ("at least an 8X A100 40GB node ... about 4 days ... loss of ~2.85").
  Establishes: a CPU-runnable GPT lab; the repo's own deprecation notice.

**R4 build-nanogpt README**: "today, reproducing it is a matter of ~1hr and ~$10. You'll need a cloud GPU box if you don't have enough". "this repo/video this does not cover Chat finetuning". Points to litGPT and TinyLlama "for more production-grade runs". Errata include the `register_buffer` leftover and `npt.astype(np.int32)`.

**R5 minbpe README**: "Minimal, clean code for the (byte-level) Byte Pair Encoding (BPE) algorithm commonly used in LLM tokenization." Classes `BasicTokenizer`, `RegexTokenizer`, `GPT4Tokenizer` ("exactly reproduces the tokenization of GPT-4 in the tiktoken library"). Usage: `tokenizer = BasicTokenizer()`, `tokenizer.train(text, 256 + 3) # 256 are the byte tokens, then do 3 merges`; `from minbpe import GPT4Tokenizer` (needs `pip install tiktoken`). "Sennrich et al. 2015 is cited as the original reference for the use of BPE in NLP applications."

**R6 nn-zero-to-hero README**: Lecture 1 "Assumes basic knowledge of Python and a vague recollection of calculus from high school." Lecture 4: "Residual connections and the Adam optimizer remain notable todos for later video." Notebooks live under `lectures/` (for example `lectures/makemore/makemore_part1_bigrams.ipynb`, `makemore_part2_mlp.ipynb`, `makemore_part3_bn.ipynb`). "Every lecture also has a set of exercises included in the video description."

**R7 llm.c README**: "LLMs in simple, pure C/CUDA with no need for 245MB of PyTorch or 107MB of cPython." CPU quick start verbatim: `chmod u+x ./dev/download_starter_pack.sh`, `./dev/download_starter_pack.sh`, `make train_gpt2`, `OMP_NUM_THREADS=8 ./train_gpt2`; it fine-tunes GPT-2 124M on tinyshakespeare: "train for 40 steps on tineshakespeare with AdamW (using batch size 4, context length only 64)". "unless you have a beefy CPU (and can crank up the number of OMP threads in the launch command), you're not going to get that far on CPU training LLMs, but it might be a good demo/reference."

**R8 nanochat README** (read in full; leaderboard entries run to Mar 14 2026)
- "nanochat is the simplest experimental harness for training LLMs. It is designed to run on a single GPU node ... you can train your own GPT-2 capability LLM (which cost ~$43,000 to train in 2019) for only $48 (~2 hours of 8XH100 GPU node) and then talk to it over a simple CLI. On a spot instance, the total cost can be closer to ~$15."
- Leaderboard: "0 | 168 hours | - | 0.2565 | Original OpenAI GPT-2 checkpoint | 2019"; "6 | 1.65 | 0.71800 | 0.2626 | autoresearch round 2 | Mar 14 2026". "The primary metric ... 'time to GPT-2' - the wall clock time needed to outperform the GPT-2 (1.6B) CORE metric on an 8XH100 GPU node. The GPT-2 CORE score is 0.256525." "at the current ~$3/GPU/hr, an 8XH100 node is ~$24/hr, so 2 hours is ~$48."
- Setup: `uv sync --extra gpu` ("CUDA (A100/H100/etc.)") or `uv sync --extra cpu` ("CPU-only / MPS"), `source .venv/bin/activate`. Run: `bash runs/speedrun.sh` ("~1.5 hours"); chat: `python -m scripts.chat_cli`. "The speedrun is a 4e19 FLOPs capability model so it's a bit like talking to a kindergartener".
- "All code will run just fine on even a single GPU by omitting `torchrun`, and will produce ~identical results (code will automatically switch to gradient accumulation), but you'll have to wait 8 times longer." "If your GPU(s) have less than 80GB ... `--device-batch-size`".
- "nanochat is written and configured around one single dial of complexity - the depth of the transformer." Quick experiment: `OMP_NUM_THREADS=1 torchrun --standalone --nproc_per_node=8 -m scripts.base_train -- --depth=12 --run="d12" --model-tag="d12" --core-metric-every=999999 --sample-every=-1 --save-every=-1` ("~5 min pretraining runs ... 12-layer model (GPT-1 sized)").
- "Running on CPU / MPS: The script runs/runcpu.sh ... dramatically shrinks the LLM ... a few ten minutes of training. You will not get strong results in this way."
- Precision: "CUDA SM 80+ (A100, H100, ...) | bfloat16"; "CUDA SM < 80 (V100, T4, ...) | float32 ... fp16 available via NANOCHAT_DTYPE=float16 (uses GradScaler)"; "CPU / MPS | float32".
  Establishes: the current cost of "GPT-2 capability" with a stated cost basis. No mention of Colab.

**R9 microgpt post (2026-02-12) and R10 microgpt.py**
- "a single file of 200 lines of pure Python with no dependencies that trains and inferences a GPT. This file contains the full algorithmic content of what is needed: dataset of documents, tokenizer, autograd engine, a GPT-2-like neural network architecture, the Adam optimizer, training loop, and inference loop. Everything else is just efficiency."
- Dataset: "32,000 names, one per line" (downloads names.txt from the makemore repo). Config shown: `n_embd = 16`, `n_head = 4`, `n_layer = 1`, `block_size = 16`. Output shown: "num docs: 32033", "vocab size: 27", "num params: 4192", "step 1 / 1000 | loss 3.3660"; loss goes "down to around 2.37". "The script takes about 1 minute to run on my macbook." Adam with `learning_rate, beta1, beta2, eps_adam = 0.01, 0.85, 0.99, 1e-8`, `num_steps = 1000`; inference `temperature = 0.5` with a KV cache.
- rmsnorm is described as "a simpler variant of the LayerNorm used in the original GPT-2".
- "Real stuff" (verbatim): "microgpt has 4,192 parameters. GPT-4 class models have hundreds of billions."; "Modern LLMs also incorporate a few more types of lego blocks ... RoPE (Rotary Position Embeddings) instead of learned position embeddings, GQA (Grouped Query Attention) to reduce KV cache size, gated linear activations instead of ReLU, Mixture of Experts (MoE) layers, etc. But the core structure of Attention (communication) and MLP (computation) interspersed on a residual stream is well-preserved."; "production training uses large batches (millions of tokens per step), gradient accumulation, mixed precision (float16/bfloat16)"; "Scaling laws (e.g. Chinchilla) guide how to allocate a fixed compute budget between model size and number of training tokens."; "SFT (Supervised Fine-Tuning): you simply swap the documents for curated conversations and keep training ... Second, RL"; "batching requests together, KV cache management and paging (vLLM, etc.), speculative decoding for speed, quantization (running in int8/int4 instead of float16) to reduce memory, and distributing the model across multiple GPUs."
  Establishes: the best single laptop lab in the track; an explicit author-written map from this track to the later ones. I did not run it.

### 2.5b Code actually read in the second pass (files in `research/repos/`)

These are the exact lines chapters can show. Nothing here was run.

**R11 micrograd `engine.py`** (the whole autograd engine; the lines that carry the ideas)
```python
class Value:
    """ stores a single scalar value and its gradient """
    def __init__(self, data, _children=(), _op=''):
        self.data = data
        self.grad = 0
        ...
    def __mul__(self, other):
        other = other if isinstance(other, Value) else Value(other)
        out = Value(self.data * other.data, (self, other), '*')

        def _backward():
            self.grad += other.data * out.grad
            other.grad += self.data * out.grad
        out._backward = _backward

        return out
```
and `backward()`: "# topological order all of the children in the graph", then `self.grad = 1` and `for v in reversed(topo): v._backward()` with the comment "# go one variable at a time and apply the chain rule to get its gradient". `__add__` does `self.grad += out.grad` / `other.grad += out.grad`; `relu` does `self.grad += (out.data > 0) * out.grad`.
  Establishes: the chain rule as code (local derivative times upstream gradient), `+=` for gradient accumulation (the K1 [1:25:23] fix), reverse topological order. Addition passing the gradient unchanged to both inputs is the fact behind K5 [1:29:28] "gradient super highway".

**R13 ng-video-lecture** (the code written in K5). README: "Code created in the Neural Networks: Zero To Hero video lecture series, specifically on the first lecture on nanoGPT." and "NOTE: sadly I did not go too much into model initialization in the video lecture, but it is quite important for good performance. The current code will train and work fine, but its convergence is slower because it starts off in a not great spot in the weight space."
`gpt.py` hyperparameters (verbatim):
```python
batch_size = 64 # how many independent sequences will we process in parallel?
block_size = 256 # what is the maximum context length for predictions?
max_iters = 5000
eval_interval = 500
learning_rate = 3e-4
device = 'cuda' if torch.cuda.is_available() else 'cpu'
eval_iters = 200
n_embd = 384
n_head = 6
n_layer = 6
dropout = 0.2
```
Data: `# wget https://raw.githubusercontent.com/karpathy/char-rnn/master/data/tinyshakespeare/input.txt`; split `n = int(0.9*len(data)) # first 90% will be train, rest val`.
One attention head (verbatim):
```python
    def forward(self, x):
        # input of size (batch, time-step, channels)
        # output of size (batch, time-step, head size)
        B,T,C = x.shape
        k = self.key(x)   # (B,T,hs)
        q = self.query(x) # (B,T,hs)
        # compute attention scores ("affinities")
        wei = q @ k.transpose(-2,-1) * k.shape[-1]**-0.5 # (B, T, hs) @ (B, hs, T) -> (B, T, T)
        wei = wei.masked_fill(self.tril[:T, :T] == 0, float('-inf')) # (B, T, T)
        wei = F.softmax(wei, dim=-1) # (B, T, T)
        wei = self.dropout(wei)
        # perform the weighted aggregation of the values
        v = self.value(x) # (B,T,hs)
        out = wei @ v # (B, T, T) @ (B, T, hs) -> (B, T, hs)
        return out
```
Block (verbatim): `""" Transformer block: communication followed by computation """`, `x = x + self.sa(self.ln1(x))`, `x = x + self.ffwd(self.ln2(x))`. Feed-forward: `nn.Linear(n_embd, 4 * n_embd), nn.ReLU(), nn.Linear(4 * n_embd, n_embd), nn.Dropout(dropout)`. Model forward: `x = tok_emb + pos_emb # (B,T,C)`, `x = self.blocks(x)`, `x = self.ln_f(x)`, `logits = self.lm_head(x) # (B,T,vocab_size)`.
Generation loop (verbatim):
```python
        for _ in range(max_new_tokens):
            # crop idx to the last block_size tokens
            idx_cond = idx[:, -block_size:]
            # get the predictions
            logits, loss = self(idx_cond)
            # focus only on the last time step
            logits = logits[:, -1, :] # becomes (B, C)
            # apply softmax to get probabilities
            probs = F.softmax(logits, dim=-1) # (B, C)
            # sample from the distribution
            idx_next = torch.multinomial(probs, num_samples=1) # (B, 1)
            # append sampled index to the running sequence
            idx = torch.cat((idx, idx_next), dim=1) # (B, T+1)
```
Training step: `optimizer = torch.optim.AdamW(model.parameters(), lr=learning_rate)`; `logits, loss = model(xb, yb)`; `optimizer.zero_grad(set_to_none=True)`; `loss.backward()`; `optimizer.step()`. The file also has an `_init_weights` with `std=0.02` under the comment "# better init, not covered in the original GPT video, but important, will cover in followup video".
  Establishes: the whole decoder-only GPT in about 225 lines, with the K5 [1:40:32] configuration. This generation loop recomputes the full context for every new token (no KV cache); R10 shows the cached version.

**R10 microgpt.py** (read in full; 9.3 KB). Docstring: "The most atomic way to train and run inference for a GPT in pure, dependency-free Python. This file is the complete algorithm. Everything else is just efficiency." Imports only `os`, `math`, `random`.
- Tokenizer: `uchars = sorted(set(''.join(docs)))`, `BOS = len(uchars) # token id for a special Beginning of Sequence (BOS) token`, `vocab_size = len(uchars) + 1`.
- Autograd: the same `Value` class as micrograd, with local gradients stored per node; `backward` ends in `child.grad += local_grad * v.grad`.
- Parameters: `matrix = lambda nout, nin, std=0.08: [[Value(random.gauss(0, std)) ...` and a `state_dict` with `wte`, `wpe`, `lm_head`, and per layer `attn_wq`, `attn_wk`, `attn_wv`, `attn_wo`, `mlp_fc1` (`4 * n_embd` by `n_embd`), `mlp_fc2`. (Count, my arithmetic: 27 x 16 + 16 x 16 + 27 x 16 + 4 x 16 x 16 + 64 x 16 + 16 x 64 = 432 + 256 + 432 + 1024 + 1024 + 1024 = 4,192, matching the printed "num params: 4192".)
- Architecture comment: "# Follow GPT-2, blessed among the GPTs, with minor differences: layernorm -> rmsnorm, no biases, GeLU -> ReLU".
- `rmsnorm`: `ms = sum(xi * xi for xi in x) / len(x)`, `scale = (ms + 1e-5) ** -0.5`, `return [xi * scale for xi in x]`.
- Attention for one head: `attn_logits = [sum(q_h[j] * k_h[t][j] for j in range(head_dim)) / head_dim**0.5 for t in range(len(k_h))]`, `attn_weights = softmax(attn_logits)`, `head_out = [sum(attn_weights[t] * v_h[t][j] for t in range(len(v_h))) for j in range(head_dim)]`. The function `gpt(token_id, pos_id, keys, values)` processes ONE token and appends its key and value to the lists (`keys[li].append(k)`, `values[li].append(v)`). There is no mask: a token can only see keys already in the list, so causality comes from the order of calls. This is a KV cache in its plainest form, used in both training and inference.
- Loss: `loss_t = -probs[target_id].log()`, `loss = (1 / n) * sum(losses)`.
- Adam, written out: `m[i] = beta1 * m[i] + (1 - beta1) * p.grad`, `v[i] = beta2 * v[i] + (1 - beta2) * p.grad ** 2`, `m_hat = m[i] / (1 - beta1 ** (step + 1))`, `v_hat = v[i] / (1 - beta2 ** (step + 1))`, `p.data -= lr_t * m_hat / (v_hat ** 0.5 + eps_adam)`, `p.grad = 0`, with `lr_t = learning_rate * (1 - step / num_steps) # linear learning rate decay`.
- Sampling: `probs = softmax([l / temperature for l in logits])`, `token_id = random.choices(range(vocab_size), weights=[p.data for p in probs])[0]`, stop `if token_id == BOS`.
  Establishes: every concept of the track in one dependency-free file. The post (R9) also offers it "as a Google Colab notebook" (`https://colab.research.google.com/drive/1vyN5zo6rqUp_dYNbT4Yrco66zuWCZKoN?usp=sharing`) and as a page at `https://karpathy.ai/microgpt.html`.

**R12 makemore.py** docstring: "you give this script some words (one per line) and it will generate more things like it. uses super state of the art Transformer AI tech" and "Changes from minGPT: - I removed the from_pretrained function where we init with GPT2 weights - I removed dropout layers because the models we train here are small ... - I removed weight decay and all of the complexity around what parameters are and are not weight decayed."
  Establishes: makemore's Transformer is minGPT (the GPT-2 architecture) with dropout, weight decay and pretrained loading removed. This sharpens K2 [2:03] "basically the equivalent transformer to GPT-2".

**R14 nanoGPT source.** `model.py`: `block_size: int = 1024`, `vocab_size: int = 50304 # GPT-2 vocab_size of 50257, padded up to nearest multiple of 64 for efficiency`, `n_layer: int = 12`, `n_head: int = 12`, `n_embd: int = 768`, `bias: bool = True # True: bias in Linears and LayerNorms, like GPT-2. False: a bit better and faster`; weight tying `self.transformer.wte.weight = self.lm_head.weight # https://paperswithcode.com/method/weight-tying`; residual-scaled init `torch.nn.init.normal_(p, mean=0.0, std=0.02/math.sqrt(2 * config.n_layer))`; attention through `torch.nn.functional.scaled_dot_product_attention(q, k, v, attn_mask=None, dropout_p=self.dropout if self.training else 0, is_causal=True)` when available; `nn.GELU()` in the MLP. `config/train_shakespeare_char.py` (verbatim): `batch_size = 64`, `block_size = 256 # context of up to 256 previous characters`, `n_layer = 6`, `n_head = 6`, `n_embd = 384`, `dropout = 0.2`, `learning_rate = 1e-3 # with baby networks can afford to go a bit higher`, `max_iters = 5000`, `lr_decay_iters = 5000`, `min_lr = 1e-4`, `beta2 = 0.99`, `warmup_iters = 100`, and the comments "# on macbook also add", "# device = 'cpu'  # run on cpu only", "# compile = False # do not torch compile the model".

**R15 build-nanogpt `train_gpt2.py`**: `vocab_size: int = 50257 # number of tokens: 50,000 BPE merges + 256 bytes tokens + 1 <|endoftext|> token`. Training constants are listed under K7 above.
  Establishes: where 50,257 comes from: 256 + 50,000 + 1.

**R16 nanochat source** (the modern counterpart of gpt.py). `nanochat/gpt.py` docstring, verbatim:
```
GPT model (rewrite, a lot simpler)
Notable features:
- rotary embeddings (and no positional embeddings)
- QK norm
- untied weights for token embedding and lm_head
- relu^2 activation in MLP
- norm after token embedding
- no learnable params in rmsnorm
- no bias in linear layers
- Group-Query Attention (GQA) support for more efficient inference
- Flash Attention 3 integration
```
Default config: `sequence_len: int = 2048`, `vocab_size: int = 32768`, `n_layer: int = 12`, `n_head: int = 6 # number of query heads`, `n_kv_head: int = 6 # number of key/value heads (GQA)`, `n_embd: int = 768`, `window_pattern: str = "SSSL"` ("L=long (full context), S=short (quarter context)"). `def norm(x): return F.rms_norm(x, (x.size(-1),))`. The optimizer import is `from nanochat.optim import MuonAdamW`.
`runs/runcpu.sh` (read in full): "Showing an example run for exercising some of the code paths on the CPU (or MPS on Macbooks)"; "This script was last updated/tuned on Jan 17, 2026."; "NOTE: Training LLMs requires GPU compute and $$$. You will not get far on your Macbook."; tokenizer: `python -m nanochat.dataset -n 8`, `python -m scripts.tok_train --max-chars=2000000000` ("train tokenizer on ~2B characters (~34 seconds on my MacBook Pro M3 Max)"); model: `python -m scripts.base_train --depth=6 --head-dim=64 --window-pattern=L --max-seq-len=512 --device-batch-size=32 --total-batch-size=16384 --eval-every=100 --eval-tokens=524288 --core-metric-every=-1 --sample-every=100 --num-iterations=5000 --run=$WANDB_RUN` ("I tuned this run to complete in about 30 minutes on my MacBook Pro M3 Max."); then `python -m scripts.chat_sft --eval-every=200 --eval-tokens=524288 --num-iterations=1500 --run=$WANDB_RUN` ("SFT (~10 minutes on my MacBook Pro M3 Max)"); then `python -m scripts.chat_cli -p "What is the capital of France?"` with the comment "The model should be able to say that it is Paris."
  Establishes: what changed between the 2019 GPT-2 block and a 2026 small-model codebase (the list above, each item backed by a paper in 2.6: RoPE P20, RMSNorm P19, GQA P22, FlashAttention P23), and a concrete CPU recipe with the author's timings on an M3 Max (not the reader's i5-8350U).

**R18 video descriptions** (saved in `research/foundations/yt-description-<id>.txt`). Useful facts not in the READMEs:
- K1: "It only assumes basic knowledge of Python and a vague recollection of calculus from high school." Notebooks: `https://github.com/karpathy/nn-zero-to-hero/tree/master/lectures/micrograd`. Exercises Colab: `https://colab.research.google.com/drive/1FPTx1RXtBfc4MaTkf7viZZD4U2F9gtKN?usp=sharing`.
- K2 exercises (verbatim): "E01: train a trigram language model, i.e. take two characters as an input to predict the 3rd one. Feel free to use either counting or a neural net. Evaluate the loss; Did it improve over a bigram model?"; "E02: split up the dataset randomly into 80% train set, 10% dev set, 10% test set."; "E04: we saw that our 1-hot vectors merely select a row of W, so producing these vectors explicitly feels wasteful. Can you delete our use of F.one_hot in favor of simply indexing into rows of W?"; "E05: look up and use F.cross_entropy instead."
- K3: Colab `https://colab.research.google.com/drive/1YIfmkftLrz6MPTOO9Vwqrop2Q5llHIGK?usp=sharing`; "E01: Tune the hyperparameters of the training to beat my best validation loss of 2.2"; "E02: I was not careful with the intialization of the network in this video. (1) What is the loss you'd get if the predicted probabilities at initialization were perfectly uniform? What loss do we achieve?"
- K5: "Google colab for the video: https://colab.research.google.com/drive/1JMLa53HDuA-i7ZBmqV7ZnA3c_fvtXnx-?usp=sharing"; "GitHub repo for the video: https://github.com/karpathy/ng-video-lecture"; "If you prefer to work in notebooks, I think the easiest path today is Google Colab."; exercises "EX1: The n-dimensional tensor mastery challenge: Combine the `Head` and `MultiHeadAttention` into one class that processes all the heads in parallel, treating the heads as another batch dimension (answer is in nanoGPT)."; "EX2: Train the GPT on your own dataset of choice! ... (A fun advanced suggestion if you like: train a GPT to do addition of two numbers, i.e. a+b=c. You may find it helpful to predict the digits of c in reverse order ...)"; "EX3: Find a dataset that is very large, so large that you can't see a gap between train and val loss. Pretrain the transformer on this data, then initialize with that model and finetune it on tiny shakespeare with a smaller number of steps and lower learning rate."; "EX4: Read some transformer papers and implement one additional feature or change that people seem to use."
- K6: "Google colab for the video: https://colab.research.google.com/drive/1y0KnCFZvGVf_odSfcNAws6kcDD7HsI0L?usp=sharing"; exercise document `https://github.com/karpathy/minbpe/blob/master/exercise.md`; "tiktokenizer https://tiktokenizer.vercel.app".
- K7: "You could also see this video as building my nanoGPT repo, which by the end is about 90% similar"; "I will post all errata and followups to the build-nanogpt GitHub repo".
- K12: Colab `https://colab.research.google.com/drive/1CXVEmCO_7r7WYZGb5qnjfyxTvQa13g5X?usp=sharing`.
None of these Colab notebooks was opened; only the links are verified as present in the descriptions.

### 2.6 Papers

**P1 Attention Is All You Need** (section numbers as in the paper)
- 3.2.1 Eq. 1: "Attention(Q, K, V) = softmax(QK^T / sqrt(d_k)) V" and the text "divide each by sqrt(dk), and apply a softmax function to obtain the weights on the values".
- 3.2.2: "In this work we employ h = 8 parallel attention layers, or heads. For each of these we use dk = dv = dmodel/h = 64. Due to the reduced dimension of each head, the total computational cost is similar to that of single-head attention with full dimensionality." and "Multi-head attention allows the model to jointly attend to information from different representation subspaces at different positions. With a single attention head, averaging inhibits this."
- 3.3 Eq. 2: "FFN(x) = max(0, xW1 + b1)W2 + b2 ... The dimensionality of input and output is dmodel = 512, and the inner-layer has dimensionality dff = 2048."
- 3.1: "The encoder is composed of a stack of N = 6 identical layers." "We employ a residual connection around each of the two sub-layers, followed by layer normalization."
- 3.5: sinusoidal encoding: "The wavelengths form a geometric progression from 2pi to 10000 * 2pi."
- 5.2: "We trained our models on one machine with 8 NVIDIA P100 GPUs. For our base models ... each training step took about 0.4 seconds. We trained the base models for a total of 100,000 steps or 12 hours." Table 2, base model training cost: 3.3 x 10^18 FLOPs.
  Establishes: the original block recipe and sizes; V16 explains this same formula. The original is post-norm (norm after the residual); R9 notes modern models changed several blocks.

**P2 Kaplan et al. 2020**
- Abstract: "The loss scales as a power-law with model size, dataset size, and the amount of compute used for training, with some trends spanning more than seven orders of magnitude. Other architectural details such as network width or depth have minimal effects within a wide range." and "optimally compute-efficient training involves training very large models on a relatively modest amount of data and stopping significantly before convergence."
- Section 1: "Performance depends strongly on scale, weakly on model shape" and "Performance has a power-law relationship with each of the three scale factors N, D, C when not bottlenecked by the other two, with trends spanning more than six orders of magnitude".
- Section 2.1: "Accounting for the backwards pass (approximately twice the compute as the forwards pass), we then define the estimated non-embedding compute as C ~ 6N floating point operators per training token." (N = non-embedding parameters.)
  Establishes: the 6N FLOPs-per-token rule and the original scaling-law claim, later revised by P3.

**P3 Chinchilla**
- Abstract: "for compute-optimal training, the model size and the number of training tokens should be scaled equally: for every doubling of model size the number of training tokens should also be doubled."
- Introduction: "an optimal model should be 4 times smaller, while being training on 4 times more tokens. We verify this by training a more compute-optimal 70B model, called Chinchilla, on 1.4 trillion tokens."
- Table: LaMDA 137B / 168B tokens; GPT-3 175B / 300B; Jurassic 178B / 300B; Gopher 280B / 300B; MT-NLG 530B / 270B; Chinchilla 70B / 1.4T. "Chinchilla reaches a state-of-the-art average accuracy of 67.5% on the MMLU benchmark, greater than a 7% improvement over Gopher."
- The "20 tokens per parameter" rule of thumb is NOT in the text I read. 1.4T / 70B = 20 is my arithmetic.

**P4 GPT-3**
- Table 2.1 row: "GPT-3 175B or 'GPT-3' | 175.0B | 96 | 12288 | 96 | 128 | 3.2M | 0.6 x 10^-4" (params, layers, d_model, heads, d_head, batch size in tokens, learning rate). Caption: "All models were trained for a total of 300 billion tokens."
- Fig. 2.2 caption: "although GPT-3 3B is almost 10x larger than RoBERTa-Large (355M params), both models took roughly 50 petaflop/s-days of compute during pre-training." Later: "175B consumed several thousand petaflop/s-days of compute during pre-training".
- Training mix table: "Common Crawl (filtered) | 410 billion | 60%".
  Establishes: the exact numbers V15/V16/V17 use.

**P5 BPE (Sennrich et al.)**: "Byte Pair Encoding (BPE) (Gage, 1994) is a simple data compression technique that iteratively replaces the most frequent pair of bytes in a sequence with a single, unused byte. We adapt this [...]". Establishes: BPE began as compression; matches K6 [26:40].

**P7 Llama 3**: "our flagship language model was pre-trained using 3.8 x 10^25 FLOPs, almost 50x more than the largest version of Llama 2. Specifically, we pre-trained a flagship model with 405B trainable parameters on 15.6T text tokens." "Llama 3 405B uses an architecture with 126 layers, a token representation dimension of 16,384, and 128 [...]". "Llama 3 405B is trained on up to 16K H100 GPUs, each running at 700W TDP with 80GB HBM3". Cross-check (my arithmetic): 6 x 405e9 x 15.6e12 = 3.79e25, consistent with "3.8 x 10^25".

**P8 DeepSeek-V3**: "DeepSeek-V3, a strong Mixture-of-Experts (MoE) language model with 671B total parameters with 37B activated for each token." "training DeepSeek-V3 on each trillion tokens requires only 180K H800 GPU hours, i.e., 3.7 days on our cluster with 2048 H800 GPUs." "DeepSeek-V3 costs only 2.788M GPU hours for its full training. Assuming the rental price of the H800 GPU is $2 per GPU hour, our total training costs amount to only $5.576M. Note that the aforementioned costs include only the official training of DeepSeek-V3, excluding the costs associated with prior research and ablation experiments on architectures, algorithms, or data." Table 1: pre-training 2664K GPU hours / $5.328M; context extension 119K / $0.238M; post-training 5K / $0.01M; total 2788K / $5.576M. "we train DeepSeek-V3 on 14.8T high-quality and diverse tokens".

**Second-pass additions to P1 and P4**
- P1 abstract: "We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely."
- P1 3.2.1, footnote sentence: "We suspect that for large values of dk, the dot products grow large in magnitude, pushing the softmax function into regions where it has extremely small gradients. To counteract this effect, we scale the dot products by 1/√dk." (pdftotext prints the fraction as "√1d"; the form here is restored from Eq. 1.)
- P1 3.4: "In our model, we share the same weight matrix between the two embedding layers and the pre-softmax linear transformation".
- P1 3.5: "We also experimented with using learned positional embeddings [9] instead, and found that the two versions produced nearly identical results (see Table 3 row (E)). We chose the sinusoidal version because it may allow the model to extrapolate to sequence lengths longer than the ones encountered during training."
- P1 Table 1 (complexity per layer / sequential operations / maximum path length): "Self-Attention O(n^2 · d) O(1) O(1)" and "Recurrent O(n · d^2) O(n) O(n)". Table 3 base row: N = 6, d_model = 512, d_ff = 2048, h = 8, d_k = 64, d_v = 64, P_drop = 0.1, 100K steps, 65 (x 10^6 parameters).
  Establishes: the paper's own reason for the scaling, weight tying, and the n^2 cost of attention against the O(n) sequential steps of a recurrent network.
- P4 section 2: "All models use a context window of nctx = 2048 tokens." Appendix B: "we use Adam with β1 = 0.9, β2 = 0.95, and ε = 10^−8, we clip the global norm of the gradient at 1.0, and we use cosine decay for learning rate down to 10% of its value, over 260 billion tokens (after 260 billion tokens, training continues at 10% of the original learning rate). There is a linear LR warmup over the first 375 million tokens." (These are the settings K7 copies.)

**P6 Layer Normalization** (abstract): "A recently introduced technique called batch normalization uses the distribution of the summed input to a neuron over a mini-batch of training cases to compute a mean and variance which are then used to normalize the summed input to that neuron on each training case." "However, the effect of batch normalization is dependent on the mini-batch size and it is not obvious how to apply it to recurrent neural networks. In this paper, we transpose batch normalization into layer normalization by computing the mean and variance used for normalization from all of the summed inputs to the neurons in a layer on a single training case." "Unlike batch normalization, layer normalization performs exactly the same computation at training and test times."
  Establishes: layer norm = normalise across the features of one example, not across the batch. "we transpose batch normalization" is the paper's wording for K5 [1:33:18] "we change this from zero to one".

**P9 Bengio et al. 2003** (abstract and section 1.1): "We propose to fight the curse of dimensionality by learning a distributed representation for words which allows each training sentence to inform the model about an exponential number of semantically neighboring sentences." "Generalization is obtained because a sequence of words that has never been seen before gets high probability if it is made of words that are similar (in the sense of having a nearby representation) to words forming an already seen sentence." Approach: "1. associate with each word in the vocabulary a distributed word feature vector (a real-valued vector in R^m), 2. express the joint probability function of word sequences in terms of the feature vectors of these words in the sequence, and 3. learn simultaneously the word feature vectors and the parameters of that probability function." "The number of features (e.g. m = 30, 60 or 100 in the experiments) is much smaller than the size of the vocabulary (e.g. 17,000)."
  Establishes: where learned embeddings come from, and why they help (similar words get nearby vectors, so unseen sequences generalise). Confirms K3 [12:23] ("17,000 words ... as small dimensional as 30").

**P10 GPT-1** ("Model specifications"): "We trained a 12-layer decoder-only transformer with masked self-attention heads (768 dimensional states and 12 attention heads). For the position-wise feed-forward networks, we used 3072 dimensional inner states. We used the Adam optimization scheme [27] with a max learning rate of 2.5e-4. The learning rate was increased linearly from zero over the first 2000 updates and annealed to 0 using a cosine schedule. We train for 100 epochs on minibatches of 64 randomly sampled, contiguous sequences of 512 tokens. Since layernorm [2] is used extensively throughout the model, a simple weight initialization of N(0, 0.02) was sufficient. We used a bytepair encoding (BPE) vocabulary with 40,000 merges [53] and residual, embedding, and attention dropouts with a rate of 0.1 for regularization." "For the activation function, we used the Gaussian Error Linear Unit (GELU) [18]. We used learned position embeddings instead of the sinusoidal version proposed in the original work."
  Establishes: the first GPT is the K5 architecture at 12 layers, 768 wide, 12 heads, 3072 = 4 x 768 inner, context 512; the origin of std 0.02, GELU and learned position embeddings.

**P11 GPT-2** (section 2.3 and Table 2): "We use a Transformer (Vaswani et al., 2017) based architecture for our LMs. The model largely follows the details of the OpenAI GPT model (Radford et al., 2018) with a few modifications. Layer normalization (Ba et al., 2016) was moved to the input of each sub-block, similar to a pre-activation residual network (He et al., 2016) and an additional layer normalization was added after the final self-attention block. A modified initialization which accounts for the accumulation on the residual path with model depth is used. We scale the weights of residual layers at initialization by a factor of 1/√N where N is the number of residual layers. The vocabulary is expanded to 50,257. We also increase the context size from 512 to 1024 tokens and a larger batchsize of 512 is used." Table 2 (parameters, layers, d_model): 117M / 12 / 768; 345M / 24 / 1024; 762M / 36 / 1280; 1542M / 48 / 1600. "The smallest model is equivalent to the original GPT". Data: "slightly over 8 million documents for a total of 40 GB of text." "All models still underfit WebText and held-out perplexity has as of yet improved given more training time."
  Establishes: pre-norm, final layer norm, residual-scaled init, vocabulary 50,257, context 1024. The table's parameter counts are the ones K7 [1:09] calls wrong (124M and 1558M are the counts he uses). (In the raw text the selfattention hyphen and the radical sign are lost; restored here.)

**P12 Adam** (abstract): "We introduce Adam, an algorithm for first-order gradient-based optimization of stochastic objective functions, based on adaptive estimates of lower-order moments. The method is straightforward to implement, is computationally efficient, has little memory requirements, is invariant to diagonal rescaling of the gradients, and is well suited for problems that are large in terms of data and/or parameters." Algorithm 1 caption: "Good default settings for the tested machine learning problems are α = 0.001, β1 = 0.9, β2 = 0.999 and ε = 10^−8."
  Establishes: Adam keeps running averages of the gradient and of its square per parameter (the `m` and `v` buffers written out in R10). GPT-3 and K7 use β2 = 0.95; microgpt uses 0.85 / 0.99.

**P13 AdamW** (abstract): "L2 regularization and weight decay regularization are equivalent for standard stochastic gradient descent (when rescaled by the learning rate), but as we demonstrate this is not the case for adaptive gradient algorithms, such as Adam." "we propose a simple modification to recover the original formulation of weight decay regularization by decoupling the weight decay from the optimization steps taken w.r.t. the loss function."
  Establishes: what the "W" in `torch.optim.AdamW` (R13, R15) means.

**P14 Batch Normalization** (abstract): "Training Deep Neural Networks is complicated by the fact that the distribution of each layer’s inputs changes during training, as the parameters of the previous layers change. This slows down the training by requiring lower learning rates and careful parameter initialization, and makes it notoriously hard to train models with saturating nonlinearities." "Batch Normalization allows us to use much higher learning rates and be less careful about initialization. It also acts as a regularizer, in some cases eliminating the need for Dropout."

**P15 Dropout** (abstract): "The key idea is to randomly drop units (along with their connections) from the neural network during training. This prevents units from co-adapting too much. During training, dropout samples from an exponential number of different “thinned” networks. At test time, it is easy to approximate the effect of averaging the predictions of all these thinned networks by simply using a single unthinned network that has smaller weights."
  Establishes: the source of K5 [1:38:49] "training an ensemble of subnetworks".

**P16 GELU** (abstract): "The GELU activation function is xΦ(x), where Φ(x) the standard Gaussian cumulative distribution function. The GELU nonlinearity weights inputs by their value, rather than gates inputs by their sign as in ReLUs".

**P17 Kaiming init** (section 2.2): "This leads to a zero-mean Gaussian distribution whose standard deviation (std) is √(2/n_l). This is our way of initialization. We also initialize b = 0." (pdftotext drops the radical and prints "2/nl"; the square root is restored from the paper's Eq. 10, which sets (1/2) n_l Var[w_l] = 1. A writer who needs the exact typography should open the PDF at section 2.2.)
  Establishes: for ReLU layers, std = sqrt(2 / fan_in); K4 uses the tanh version, gain 5/3 over sqrt(fan_in).

**P18 ResNet** (abstract and introduction): "Deeper neural networks are more difficult to train. We present a residual learning framework to ease the training of networks that are substantially deeper than those used previously. We explicitly reformulate the layers as learning residual functions with reference to the layer inputs, instead of learning unreferenced functions." "with the network depth increasing, accuracy gets saturated (which might be unsurprising) and then degrades rapidly. Unexpectedly, such degradation is not caused by overfitting, and adding more layers to a suitably deep model leads to higher training error". "The formulation of F(x) + x can be realized by feedforward neural networks with “shortcut connections”".
  Establishes: the residual connection (`x = x + f(x)`) and the problem it solved (deeper plain networks trained worse, not just generalised worse).

**P19 RMSNorm** (abstract): "we hypothesize that re-centering invariance in LayerNorm is dispensable and propose root mean square layer normalization, or RMSNorm. RMSNorm regularizes the summed inputs to a neuron in one layer according to root mean square (RMS), giving the model re-scaling invariance property and implicit learning rate adaptation ability. RMSNorm is computationally simpler and thus more efficient than LayerNorm."
  Establishes: RMSNorm = layer norm without subtracting the mean (three lines in R10).

**P20 RoPE** (abstract): "we propose a novel method named Rotary Position Embedding(RoPE) to effectively leverage the positional information. Specifically, the proposed RoPE encodes the absolute position with a rotation matrix and meanwhile incorporates the explicit relative position dependency in self-attention formulation. Notably, RoPE enables valuable properties, including the flexibility of sequence length, decaying inter-token dependency with increasing relative distances".

**P21 GLU variants** (abstract and section 1): "Gated Linear Units [Dauphin et al., 2016] consist of the component-wise product of two linear projections, one of which is first passed through a sigmoid function. Variations on GLU are possible, using different nonlinear (or even linear) functions in place of sigmoid. We test these variants in the feed-forward sublayers of the Transformer [Vaswani et al., 2017] sequence-to-sequence model, and find that some of them yield quality improvements over the typically-used ReLU or GELU activations." Also a clean statement of the standard block: "The FFN takes a vector x (the hidden representation at a particular position in the sequence) and passes it through two learned linear transformations".
  Establishes: what R9 means by "gated linear activations instead of ReLU". (The name SwiGLU is in this paper's body, which I did not read; do not attribute a specific formula without opening it.)

**P22 GQA** (abstract): "Multi-query attention (MQA), which only uses a single key-value head, drastically speeds up decoder inference. However, MQA can lead to quality degradation". "introduce grouped-query attention (GQA), a generalization of multi-query attention which uses an intermediate (more than one, less than number of query heads) number of key-value heads."
  Establishes: GQA = fewer key/value heads than query heads (`n_kv_head` in R16); R9 gives the motive: "to reduce KV cache size".

**P23 FlashAttention** (abstract): "Transformers are slow and memory-hungry on long sequences, since the time and memory complexity of self-attention are quadratic in sequence length." "We propose FlashAttention, an IO-aware exact attention algorithm that uses tiling to reduce the number of memory reads/writes between GPU high bandwidth memory (HBM) and GPU on-chip SRAM." "3× speedup on GPT-2 (seq. length 1K)".
  Establishes: FlashAttention computes the same attention (it is "exact"), faster, by reordering memory access. Detail belongs to the inference track.

### 2.6b GPT-3 parameter ledger (assembled from the 3Blue1Brown series; quoted pieces, sums marked)

Sizes from P4 Table 2.1: 96 layers, d_model 12,288, 96 heads, d_head 128; vocabulary 50,257 and context 2,048.

| Part | Shape | Count | Source |
|---|---|---|---|
| Embedding | 50,257 x 12,288 | "about 617 million" (617,558,016, my arithmetic) | V15 [17:58] |
| Key, per head | 128 x 12,288 | "1,572,864" | W8 |
| Query, per head | 128 x 12,288 | same | W8 |
| Value (down), per head | 128 x 12,288 | same | V16 [16:50], W8 |
| Output (value up), per head | 12,288 x 128 | same | V16 [17:38], [22:44] |
| One head | four matrices | "about 6.3 million" (6,291,456) | V16 [17:38] |
| One attention block | 96 heads | "around 600 million" (603,979,776) | V16 |
| All attention | 96 blocks | "just under 58 billion" (57,982,058,496) | V16 |
| MLP up-projection | 49,152 x 12,288 | "604 million" (603,979,776) | V17, W9 |
| MLP down-projection | 12,288 x 49,152 | "another 604 million" | W9 |
| All MLPs | 96 blocks x about 1.2 billion | "about 116 billion" (115,964,116,992) | V17 [16:24] |
| Unembedding | 50,257 x 12,288 | "another 617M" | W7 |
| Layer norm | | "roughly accounting for 49,000 parameters" | W9 |
| Total | | "175 billion" (the four big rows sum to 175,181,291,520, my arithmetic) | V17 [16:24] |

Notes for writers: the sum ignores biases and layer norm (the lessons say so); the split is about one third attention, two thirds MLP, well under 1% embeddings; this ledger follows 3B1B's reconstruction from the paper's published sizes, and is not OpenAI's own breakdown (the GPT-3 paper gives only the 175.0B total). The position-embedding table (2,048 x 12,288, about 25 million, my arithmetic) is not in 3B1B's tally.

### 2.7 What training costs, side by side (all quoted in this file)

| Model | Source | As stated |
|---|---|---|
| Transformer base (2017) | P1 | 12 hours on 8 P100; 3.3 x 10^18 FLOPs |
| GPT-2 1.6B (2019) | R8 | "cost ~$43,000 to train in 2019"; reproduced for "$48 (~2 hours of 8XH100 GPU node)" |
| GPT-2 124M | K7, R4 | "about an hour ... about 10 bucks" on a cloud node with 8 GPUs; R3's older recipe "about 4 days" on 8xA100 40GB |
| GPT-3 175B | P4 | 300B tokens; "several thousand petaflop/s-days" |
| Chinchilla 70B | P3 | 1.4T tokens |
| Llama 2 70B | K8 | "6,000 gpus ... 12 days ... about $2 million" (as spoken, Nov 2023) |
| Llama 3.1 405B | P7 | 15.6T tokens, 3.8 x 10^25 FLOPs, up to 16K H100 |
| DeepSeek-V3 | P8 | 2.788M H800 GPU hours, $5.576M at $2/GPU-hour, excluding research and ablations |
| K5 character GPT, about 10 million parameters | K5 | "about 15 minutes on my A100 GPU" for validation loss 1.48 on Tiny Shakespeare |
| LLaMA 65B (2023) | K10 | "2,000 GPUs, roughly 21 days of training and a roughly several million dollars"; 1.4 trillion tokens |
| Share of compute | K10 | pretraining "is 99 percent of the training compute time and also flops" |
| Rule of thumb | P2 | about 6N FLOPs per training token (N = non-embedding parameters) |

### 2.8 Third-pass additions (made while writing the chapters, 2026-12-10)

Read from the local caption files and papers named in section 1; stamps are caption-cue starts.

**K1 micrograd, numerical derivative (8:08-14:11)** (`transcripts/VMj-3S1tku0.txt`)
- [9:52] "we take this mathematical expression 3x squared minus 4x plus 5".
- [11:21] "we can basically evaluate the derivative here numerically by taking a very small h of course the definition would ask us to take h to zero we're just going to pick a very small h 0.001 and let's say we're interested in point 3.0 so we can look at f of x of course as 20".
- [12:09] "f of x plus h minus f of x this is how much the function responded in the positive direction and we have to normalize by the run so we have the rise over run to get the slope so this of course is just a numerical approximation of the slope".
- [12:32] "if i'm doing too many zeros at some point i'm gonna get an incorrect answer because we're using floating point arithmetic and the representations of all these numbers in computer memory is finite".
- [12:50] "at 3 the slope is 14. and you can see that by taking 3x squared minus 4x plus 5 and differentiating it in our head so 3x squared would be 6 x minus 4 and then we plug in x equals 3 so that's 18 minus 4 is 14."
  Establishes: the worked numbers f(3) = 20, h = 0.001, slope 14, and the warning that h cannot shrink for ever in floating point.

**K1 micrograd, several inputs and the first manual backpropagation (14:11-52:52)**
- [14:19] "with output variable d that is a function of three scalar inputs a b and c" ... [14:32] "if we just print d we get four". (The notebook's values are a = 2.0, b = -3.0, c = 10.0 and d = a*b + c; the captions give the results: [21:48] "that's value of negative six now" for a times b.)
- [36:18] "f dot grad we see now is just the value of d which is 4." and "d dot grad is just uh the value of f and so the value of f is negative two".
- [49:32] "a dot grad turns out to be 6 because that is negative 2 times negative 3 and b dot grad is negative 4 times sorry is negative 2 times 2 which is negative 4."
  Establishes: the expression L = (a*b + c) * f with a = 2, b = -3, c = 10, f = -2 gives e = -6, d = 4, L = -8 (the last is my arithmetic) and gradients dL/df = 4, dL/dd = -2, dL/da = 6, dL/db = -4, each checked in the video by nudging.

**K1 micrograd, one neuron (52:52-1:17:32)**
- [61:03] "i'm going to change this bias from 8 to this number 6.88 etc and i'm going to do this for specific reasons because we're about to start back propagation and i want to make sure that our numbers come out nice". [61:32] "0.88 flows into 10 h comes out 0.7 so on". ("10 h" is the caption's tanh.)
- [77:19] "so we get 0 0.5 negative 1.5 and 1 exactly as we did before but now we've done it through calling that backward".
  Establishes: for inputs x1 = 2, x2 = 0, weights w1 = -3, w2 = 1 and bias 6.88..., the pre-activation is 0.88, the output tanh is 0.707, and the gradients are w2: 0, x2: 0.5, x1: -1.5, w1: 1 (the assignment of the four numbers to the four leaves is from the notebook's drawing order; it is also plain arithmetic: local derivative 1 - 0.707^2 = 0.5, then times the other factor of each product).

**K2 makemore part 1, broadcasting (36:17-50:14)** (`transcripts/PaCmpygFfXo.txt`)
- [42:24] "the first condition is each tensor has at least one dimension, which is the case for us. And then when iterating over the dimension sizes starting at the trailing dimension, the dimension sizes must either be equal, one of them is one, or one of them does not exist."
- [43:14] "what is it that these arrays do when you divide 27 by 27 by 27 by one? What it does is that it takes this dimension one and it stretches it out. It copies it to match 27 here in this case."
- [48:30] "broadcasting rules, you align on the right and go from right to left, and if dimension doesn't exist, you create it. So, that's where the problem happens." ... [48:51] "because of broadcasting the way it works, this vector of 27 suddenly becomes a row vector. And then this row vector gets replicated vertically".
  Establishes: the broadcasting rule (align shapes on the right; sizes must be equal, or one of them 1, or missing) and the silent bug of dividing a (27, 27) table by a (27,) vector of row sums.

**R14 nanoGPT `model.py` generate() and `sample.py`** (`repos/nanoGPT.model.py` lines 306-326, `repos/nanoGPT.sample.py` lines 17-18)
- `logits = logits[:, -1, :] / temperature`, then `if top_k is not None: v, _ = torch.topk(logits, min(top_k, logits.size(-1)))` and `logits[logits < v[:, [-1]]] = -float('Inf')`, then `probs = F.softmax(logits, dim=-1)` and `idx_next = torch.multinomial(probs, num_samples=1)`.
- `temperature = 0.8 # 1.0 = no change, < 1.0 = less random, > 1.0 = more random, in predictions` and `top_k = 200 # retain only the top_k most likely tokens, clamp others to have 0 probability`.
  Establishes: temperature divides the logits before softmax; top-k sets every logit below the k-th largest to minus infinity.

**P24 Holtzman et al. 2019, The Curious Case of Neural Text Degeneration (nucleus / top-p sampling)**, https://arxiv.org/abs/1904.09751, `papers/nucleus-1904.09751.pdf` / `.txt` (abstract, introduction, sections 3.1 and 3.2 read)
- Abstract: "we propose Nucleus Sampling, a simple but effective method to draw considerably higher quality text out of neural language models than previous decoding strategies. Our approach avoids text degeneration by truncating the unreliable tail of the probability distribution, sampling from the dynamic nucleus of tokens containing the vast majority of the probability mass."
- Section 3.1: "Given a distribution P(x|x1:i−1), we define its top-p vocabulary V(p) ⊂ V as the smallest set such that" the probabilities of its members sum to at least p (the displayed inequality, in words).
- Section 3.2: "Nucleus Sampling and top-k both sample from truncated Neural LM distributions, differing only in the strategy of where to truncate." and "if k is small, in some contexts there is a risk of generating bland or generic text, while if k is large the top-k vocabulary will include inappropriate candidates which will have their probability of being sampled increased by the renormalization. Under Nucleus Sampling, the number of candidates considered rises and falls dynamically".
  Establishes: top-p keeps the smallest set of most-likely tokens whose probabilities add up to at least p, then renormalises; top-k keeps a fixed number.

**K6 tokenizer lecture, the letter-counting example (1:51:41-1:53)** (`transcripts/zduSFxRajkE.txt`; the file's stamps are in minutes, [112:10] = 1:52:10)
- [112:10] "I went to the gp4 vocabulary and I looked at uh one of the longer tokens so that default style turns out to be a single individual token so that's a lot of characters for a single token".
- [112:34] "asked how many letters L are there in the word default style and of course my prompt is intentionally done that way and you see how default style will be a single token so this is what the model sees" ... [112:49] "indeed it is not it doesn't actually know how many L's are in there it thinks there are three and actually there are four".
  Establishes: the identifier in the example is ONE token of the GPT-4 vocabulary, which is why its spelling is hidden from the model. The caption reads the identifier out as "default style"; its exact on-screen spelling is not in the captions, so the chapters do not print it.

**R11b micrograd `nn.py`** (`repos/micrograd.nn.py`, lines 13-25; read, not run)
- `class Neuron(Module)`: `self.w = [Value(random.uniform(-1,1)) for _ in range(nin)]`, `self.b = Value(0)`; `__call__`: `act = sum((wi*xi for wi,xi in zip(self.w, x)), self.b)` then `return act.relu() if self.nonlin else act`; `parameters`: `return self.w + [self.b]`. The file also defines `Layer` and `MLP`.
  Establishes: a neuron is a weighted sum plus a bias followed by ReLU; its parameters are its weights and one bias.

**R5b minbpe `basic.py`, `BasicTokenizer.train`** (`repos/minbpe.basic.py`, lines 20-43; read, not run)
- `num_merges = vocab_size - 256`; `ids = list(text_bytes) # list of integers in range 0..255`; in the loop: `stats = get_stats(ids)`, `pair = max(stats, key=stats.get)`, `idx = 256 + i`, `ids = merge(ids, pair, idx)`, `merges[pair] = idx`, `vocab[idx] = vocab[pair[0]] + vocab[pair[1]]`. `get_stats` and `merge` are defined in `repos/minbpe.base.py` (lines 13 and 25).
  Establishes: the BPE training loop as code (the chapter shows it condensed to five lines, with the comments rewritten).

**R8b nanochat README, file listing** (`repos/nanochat.README.md`, lines 165, 180-181, 195): "tokenizer.py # BPE Tokenizer wrapper in style of GPT-4", "tok_eval.py # Tokenizer: evaluate compression rate", "tok_train.py # Tokenizer: train it", "test_tokenizer.py # BPE round-trips, chat rendering".
  Establishes: nanochat trains its own BPE tokenizer.

**P5 BPE paper, location of the quoted sentence**: section "3.2 Byte Pair Encoding (BPE)" (`papers/arxiv-1508.07909.txt`).

**Colab G4 runtime**: not a foundations source. The one fact used in the foundations chapters (what the "G4 GPU" runtime is) is quoted in `research/compute.md` § S35 (Colab release notes, entry 2026-03-25).

**Measured in this repository (not a source; the labs' own output)**: every number the chapters introduce with "I measured" or "the lab prints" comes from running the scripts in `labs/foundations/` on the reference laptop (i5-8350U, Python 3.12) on 2026-12-10; the output is reproduced in the chapter next to the lab card and in `labs/foundations/README.md`.

---

## 3. Concept list, ordered by prerequisite

Chapter starts are from section 2. "Learn from" gives the best single place, with a timestamp range (chapter boundaries from the video metadata). Every concept now has quoted support; where a concept is covered by only one source, that is said.

**Part A. The maths a programmer needs (about 1 hour of video)**

1. **Vector as a list of numbers; add and scale; linear combination.** Extracts: V1, V2. Learn: V1 0:00-4:45 ("Three perspectives on vectors" to the end of "Vector addition"), V2 1:30-4:43 ("Linear combinations", "Understanding span").
2. **Matrix as a function on vectors; matrix-vector product; shapes (rows = outputs, columns = inputs).** Extracts: V3, V5. Learn: V3 0:00-9:44; V5 0:00-4:05 (4 minutes, the shape rule).
3. **Matrix times matrix = composition; why stacked linear layers collapse.** Extracts: V4, K4 [1:34:44]. Learn: V4 2:00-7:26; K4 1:32:07-1:36:15 for the consequence in a network.
4. **Dot product = alignment.** Extracts: V6, V15 [16:38]. Learn: V6 0:00-3:56; V6 7:21-10:00 is optional depth.
5. **Derivative as a ratio of tiny nudges.** Extracts: V7, V8. Learn: V8 4:32-10:38; V7 10:55-13:46; then K1 8:08-19:09 for the same idea computed numerically in Python.
6. **Chain rule.** Extracts: V9, K1 [42:12], V13 [3:45]. Learn: V9 8:41-14:36, then V13 0:38-3:56.

**Part B. A network that learns (3Blue1Brown 4 lessons about 62 minutes, then Karpathy about 7 hours)**

7. **A model is a function with adjustable parameters; learning = finding them.** Extracts: V10 [12:18], V14 [2:05], V15 [10:16], W7, V18 [15:35]. Learn: V10 11:34-13:26; V15 7:20-12:27 ("The premise of Deep Learning").
8. **Neuron, layer, network (weighted sum + bias + non-linearity, as matrices).** Extracts: V10, K1, W3 (13,002 parameters). Learn: V10 2:42-15:17; K1 52:52-1:09:02 (one neuron by hand) and 1:43:55-1:51:04 (an MLP). Sigmoid is historical, ReLU is current (V10 17:03-18:40); GELU in GPT-1/2 (P10, P16); ReLU^2 in nanochat (R16).
9. **Loss/cost as one number.** Extracts: V11 [3:19], [4:49]; K2 [57:12]. Learn: V11 3:01-6:55; K2 50:14-1:00:50.
10. **Gradient descent (step against the gradient, step size, local minima).** Extracts: V11, K1 [2:02:05], [2:06:39]. Learn: V11 6:55-13:01; K1 2:01:12-2:14:03.
11. **Backpropagation (chain rule backwards; gradients add on reuse; reverse topological order).** Extracts: V12, V13, K1, R11. Learn: V12 3:07-9:33 for intuition, V13 for the calculus, then K1 32:10-1:39:31 for code. K1 is the best single source for a programmer. Optional depth: K11 (tensor-level backprop by hand, with a Colab).
12. **Mini-batches and SGD.** Extracts: V12 [9:46], K3 [44:05], P14 (first column of the abstract page), K5 [39:51]. Learn: V12 9:33-12:28; K3 41:25-45:40.
13. **Training-loop hygiene (zero_grad, overfit one batch, learning-rate sweep, train/val/test, eval mode, no_grad, averaged loss estimates).** Extracts: K1 [2:11:01], K3 [47:48], K5 [39:51]-[40:59]. Learn: K1 2:01:12-2:14:03; K3 37:56-41:25, 45:40-53:20, 53:20-1:00:49; K5 38:00-42:13.
14. **What a healthy network looks like at initialisation (expected initial loss, saturation and dead neurons, init scale, update-to-data ratio).** Extracts: K4, P17, K7 [1:18:33]. Learn: K4 4:19-12:59 (initial loss), 12:59-27:53 (saturated tanh), 27:53-40:40 (Kaiming init), 1:39:55-1:46:04 (update:data ratio). Only K4 covers the diagnostics.
15. **Optimisers beyond SGD: Adam and AdamW.** Extracts: P12, P13, R10 (Adam written out in 6 lines), K5 [34:59], K7 [2:16:21]. Learn: R10's Adam block with P12's abstract; no video in the set explains Adam step by step (R6: "Residual connections and the Adam optimizer remain notable todos for later video").

**Part C. Language models before attention**

16. **Probabilities: softmax, logits, negative log likelihood, cross-entropy; loss in nats and bits.** Extracts: V15 [22:58]-[25:38], K2 [57:12], [1:23:01], K3 [35:08], K5 [25:06], V18, V19. Learn: V15 22:22-26:03; K2 50:14-1:00:50 and 1:18:46-1:26:17; K3 32:49-37:56; V18 14:55-26:13 for why it must be the log.
17. **Language model = predict the next token; sampling; temperature.** Extracts: V14, V15 [1:36], [24:14], K2, K9 [26:11], R10 (temperature line). Learn: V14 (whole, 8 minutes); K2 12:45-36:17.
18. **Counting model vs neural model: the bigram.** Extracts: K2 [1:00:20], [1:45:21], K5 [22:22]-[41:59]. Learn: K2 12:45-24:02 and 1:02:57-1:47:49; K5 22:11-38:00 for the PyTorch module version.
19. **Tokens and tokenization (characters, bytes, BPE, vocabulary size trade-off, regex pre-split, special tokens, failure modes).** Extracts: K6, K5 [9:12]-[12:06], P5, R5, R15 (50,257 = 256 + 50,000 + 1), K10 [2:57]. Learn: K6 5:50-14:56, 23:50-39:20, 57:36-1:11:38, 1:43:27-1:51:41, 1:51:41-2:10:20. Code: minbpe.
20. **Embeddings (lookup table; one-hot x matrix = row; directions carry meaning; why they generalise).** Extracts: V15 [12:52]-[17:58], K2 [1:48:21], K3 [12:23], K6, K5 [23:27], P9. Learn: V15 12:27-18:25; K3 1:48-12:19 (Bengio paper walkthrough), 12:19-18:35, 1:05:27-1:11:38.
21. **One sequence gives T training examples; batch and time dimensions; block_size.** Extracts: K5 [15:30]-[17:23], K10 [4:41], V15 [21:30]. Learn: K5 14:27-22:11.

**Part D. The transformer**

22. **Averaging the past with a matrix: the lower-triangular trick; masking with -inf and softmax.** Extracts: K5 [43:08]-[58:03]. Learn: K5 42:13-58:26. Only K5 builds attention this way; it is the best on-ramp for a programmer.
23. **Position information (learned table, sinusoids, RoPE).** Extracts: K5 [1:00:30], P1 3.5, P10, P20, R16, V15 [18:24]. Learn: K5 1:00:18-1:02:00; P1 section 3.5 for sinusoids; RoPE only from P20's abstract and nanochat's code (thin: see section 5).
24. **Self-attention: query, key, value, affinities, pattern, scaling by sqrt(d_k), quadratic cost.** Extracts: V16, K5 [1:03:30]-[1:19:02], P1 Eq. 1 and footnote, R13 (the Head class). Learn: V16 1:39-15:44 for the picture, then K5 1:02:00-1:19:11 for the code. Use V16's "adjectives update nouns" story with its own warning that real heads are "much harder to parse".
25. **Attention is communication over a set: no positions, no cross-batch talk, encoder vs decoder, self vs cross.** Extracts: K5 notes 1-5, V16 [18:53], W8. Learn: K5 1:11:38-1:16:56.
26. **Multi-head attention; the output projection; naming (value-down / value-up vs value / proj).** Extracts: V16 [16:23]-[22:44], K5 [1:21:39]-[1:23:53], P1 3.2.2, R13. Learn: V16 19:19-23:19; K5 1:21:59-1:24:25.
27. **The MLP (feed-forward) block: "think on what they found"; 4x inner width; where the parameters live.** Extracts: K5 [1:25:30]-[1:26:07], [1:31:48], V17, P1 Eq. 2, P21, ledger 2.6b. Learn: K5 1:24:25-1:26:48; V17 6:07-15:38.
28. **Residual connections (the residual stream / "gradient super highway").** Extracts: K5 [1:28:11]-[1:29:28], P18, K7 [1:18:33], R11 (`+` passes gradient unchanged). Learn: K5 1:26:48-1:32:51.
29. **Normalisation: batch norm -> layer norm -> RMSNorm; post-norm vs pre-norm.** Extracts: K4 [40:50]-[1:04:31], K5 [1:33:18]-[1:37:10], P6, P14, P19, P11, R10. Learn: K4 40:40-1:04:50, then K5 1:32:51-1:37:49.
30. **Dropout and overfitting.** Extracts: K5 [1:31:48], [1:38:49], P15. Learn: K5 1:37:49-1:42:39. (makemore and microgpt drop it for small models: R12.)
31. **The full GPT: token + position embedding, N blocks, final norm, unembedding (weight tying), logits.** Extracts: V15 [3:55]-[5:14], [19:52], K5, R13, P10, P11, P4 Table 2.1, K7 [1:07:57]. Learn: V15 3:03-6:36 and 20:22-22:22; K7 13:47-52:53 (implementing the GPT-2 nn.Module); R10 as one file.
32. **Decoder-only vs encoder-decoder.** Extracts: K5 [1:43:18]-[1:46:16], P1 3.1. Learn: K5 1:42:39-1:46:22.
33. **Generation (forward pass in a loop, crop to block_size, sample, append; KV cache; context window).** Extracts: R13 generate loop, R10, K5 [28:25]-[34:59], [1:20:37], V14, K8 [44:01], K9 [25:04], [26:11]. Learn: K5 28:54-34:53; K8 0:20-4:17; R10 for the cached form.

**Part E. Scale, cost and what comes after**

34. **A model on disk (parameters x bytes); float32, float16, bfloat16.** Extracts: K8 [1:51], K7 [1:24:02], [1:40:40], R8 precision table. Learn: K8 0:20-4:17; K7 1:39:38-1:48:15. Hand-off to the compression and hosting tracks.
35. **Counting parameters (13,002 for the digit network; 4,192 for microgpt; about 10 million for K5's GPT; 124M GPT-2; 175B GPT-3).** Extracts: W3, R9/R10, K5 [1:49:39], K7 [1:12:59], ledger 2.6b. Learn: V16 15:44-18:21 ("Counting parameters"), V17 15:38-17:04.
36. **Scaling laws and compute-optimal training.** Extracts: P2, P3, K8 [25:47], K10 [3:44], K7 [1:09]. Learn: K8 25:43-27:43; P2 and P3 abstracts.
37. **What training costs (6N FLOPs per token; GPU-hours; real numbers; 99% is pretraining).** Extracts: P2, P7, P8, R8, K7, K8, K10 [1:33], [4:06]; table 2.7. Learn: R8 for the current cost; K8 4:17-8:58 for the original picture; K10 1:26-8:11.
38. **Making training fast on real hardware (mixed precision, compile, flash attention, nice numbers, grad accumulation, DDP).** Extracts: K7, R15, P23. Learn: K7 1:22:18-2:46:52. (Overlaps the compute and inference tracks.)
39. **Pretraining, supervised fine-tuning, reward model, RLHF; base vs assistant.** Extracts: K10 (best), K5 [1:49:02]-[1:53:31], K8 [14:24], V14 [3:57], V15 [6:02], R9, R4. Learn: K10 0:21-20:16; K8 14:14-17:52. (Hand-off to the training track.)
40. **What changed since GPT-2 (RoPE, RMSNorm, no biases, GQA, gated or ReLU^2 MLPs, FlashAttention, MoE, untied embeddings, Muon/AdamW).** Extracts: R9 "Real stuff", R16 docstring, P19-P23, P8 (MoE: "671B total parameters with 37B activated for each token"). Learn: R9's closing section; R16's `gpt.py` next to R13's `gpt.py`. Depth on each belongs to the efficient-architecture track; this track only needs the map.
41. **Limits (hallucination, inscrutability, tokenization failures, confident nonsense, interpretability hypotheses).** Extracts: K8 [10:51], [13:23], K6 [1:52:34], V11 [14:58], W3, V17 superposition, K4 [1:55:22]. Learn: K8 8:58-14:14; K6 1:51:41-2:10:20.

Suggested path (my judgement; no source states it as a whole): Part A videos only as needed (V3, V4, V9 to fill gaps), then V10, V11, V12, V13 (about 62 minutes), then K1, K2, K3, K4 (4:19-40:40 and 1:39:55-1:46:04 are the essential parts), then V14, V15, V16, V17, then K5, K6, then K10 0:21-20:16 and K8, then K7. V18 fits after K2 or after K5. R10 microgpt is the single-file consolidation at the end. Karpathy's own order is in R6 (micrograd, makemore 1-5, GPT, tokenizer) and he recommends it in K5's description: "I recommend people watch the earlier makemore videos to get comfortable with the autoregressive language modeling framework and basics of tensors and PyTorch nn". 3Blue1Brown's own order is in the "Lesson order" paragraph of section 2.3.

---

## 4. Lab ideas

Tiers: "laptop CPU", "Colab G4", "Colab H100", "Colab TPU v6e". The sources in this track say nothing about what a Colab "G4" or "H100" runtime contains (see `research/compute.md` for that), so the tier for each lab is my judgement from the authors' quoted hardware and timings. I ran none of these labs. Timings are the authors', on their hardware (A100, MacBook, M3 Max), not on the reader's i5-8350U. The Colab links come from the video descriptions and READMEs (R6, R9, R18); the notebooks themselves were not opened.

| # | Lab | Command or action (from the source) | Tier | Basis |
|---|---|---|---|---|
| L1 | Derivative, chain rule and one neuron by hand in plain Python | follow K1 8:08-52:52 in a notebook; notebooks at `https://github.com/karpathy/nn-zero-to-hero/tree/master/lectures/micrograd` | laptop CPU | K1 uses scalar Python only; "none of the math changes" with tensors (K1 [6:04]) |
| L2 | micrograd: autograd and a small MLP | `pip install micrograd`; run the README example (expect `24.7041`, `138.8338`, `645.5773`); run `demo.ipynb` (moons, two 16-node hidden layers); tests need PyTorch, then `python -m pytest` | laptop CPU | R1, scalar DAG; engine is 94 lines (R11) |
| L3 | Rebuild micrograd from K1 and re-create its bugs (shared node without `+=`, missing zero_grad, wrong step sign, too-large step) | K1 1:22:28, 2:01:12, 2:11:03; then the author's exercise Colab `https://colab.research.google.com/drive/1FPTx1RXtBfc4MaTkf7viZZD4U2F9gtKN?usp=sharing` | laptop CPU (or any Colab CPU runtime) | K1, R18 |
| L4 | makemore bigram: count table vs one linear layer, both near 2.45 loss; then exercise E01 (trigram) and E04 (replace one-hot by indexing) | notebook `lectures/makemore/makemore_part1_bigrams.ipynb`; packaged version `python makemore.py -i names.txt -o names` | laptop CPU | R2 ("will run on anything"), K2 [1:45:21], R18 exercises |
| L5 | makemore MLP with embeddings; learning-rate sweep; train/val/test; "beat my best validation loss of 2.2" | notebook `lectures/makemore/makemore_part2_mlp.ipynb` or Colab `https://colab.research.google.com/drive/1YIfmkftLrz6MPTOO9Vwqrop2Q5llHIGK?usp=sharing` | laptop CPU | R6, K3, R18 (E01) |
| L6 | Network health checks: predict the initial loss (-ln(1/27) = 3.29), observe 27, fix it; histogram of tanh saturation; Kaiming init; update:data ratio plot near 1e-3; the all-zeros-init exercise | notebook `lectures/makemore/makemore_part3_bn.ipynb` or Colab `https://colab.research.google.com/drive/1H5CSy-OnisagUgDUXhHwo1ng2pjKHYSN?usp=sharing` | laptop CPU | K4 (the MLP has 200 hidden units and batches of 32); R18 E01 |
| L7 | BPE tokenizer with minbpe, then compare with GPT-4's tokenizer | `tokenizer = BasicTokenizer(); tokenizer.train(text, 256 + 3)`; `pip install tiktoken`; `GPT4Tokenizer()`; follow `exercise.md`; try the K6 [12:31] comparison and the "default style" letter-counting failure; Colab `https://colab.research.google.com/drive/1y0KnCFZvGVf_odSfcNAws6kcDD7HsI0L?usp=sharing`; web UI `https://tiktokenizer.vercel.app` | laptop CPU | R5, K6, R18 |
| L8 | The attention trick in 20 lines: average the past with a loop, with `tril` and a matrix multiply, then with `masked_fill(-inf)` and softmax; check `torch.allclose`; reproduce his 3 x 3 toy numbers (14, 16; then 2, 7 / 8, 11; then running averages 4 and 5.5) | follow K5 42:13-58:26; numpy is enough | laptop CPU | K5 [47:12]-[54:07] |
| L9 | One self-attention head by hand on a (4, 8, 32) random tensor: keys, queries, `q @ k.transpose(-2,-1)`, scale, mask, softmax, values; then show softmax sharpening when the scores are multiplied by 8 | follow K5 1:02:00-1:19:11; the `Head` class in R13 | laptop CPU | K5 [1:04:28]-[1:18:15], P1 Eq. 1 |
| L10 | bigram.py to gpt.py: run the 122-line bigram script, then add head, multi-head, feed-forward, residual, layer norm one at a time at the tiny size (n_embd 32, block 8, 4 heads) and watch the K5 loss ladder (2.5, 2.4, 2.28, 2.24, 2.08, 2.06) | `git clone https://github.com/karpathy/ng-video-lecture`; `wget https://raw.githubusercontent.com/karpathy/char-rnn/master/data/tinyshakespeare/input.txt`; `python bigram.py`; edit as in the video (the repo's `git log` has the steps) | laptop CPU for the tiny sizes | K5, R13. The tiny-size iteration counts and learning rates are not all stated in the video; the reader's losses will differ somewhat. |
| L11 | Full K5 GPT (6 layers, 6 heads, n_embd 384, block 256, dropout 0.2; about 10 million parameters; expect validation loss about 1.48) | `python gpt.py` from ng-video-lecture, or the video's Colab `https://colab.research.google.com/drive/1JMLa53HDuA-i7ZBmqV7ZnA3c_fvtXnx-?usp=sharing` | Colab G4 | K5 [1:40:32]: "about 15 minutes on my A100 GPU"; [1:40:52] "I would not run this on a CPU". How a G4 compares with an A100 is in no source of this track. |
| L12 | microgpt: train and sample a whole GPT in pure Python (4,192 parameters, 1,000 steps; expect loss about 3.3 falling to about 2.37); then change `n_embd`, `n_layer`, `temperature`, the dataset | fetch the gist `microgpt.py` and run it with `python`; or the post's Colab `https://colab.research.google.com/drive/1vyN5zo6rqUp_dYNbT4Yrco66zuWCZKoN?usp=sharing` | laptop CPU | R9: "takes about 1 minute to run on my macbook"; the i5-8350U time is unmeasured. No dependencies beyond the standard library (R10). |
| L13 | Parameter counting: reproduce microgpt's 4,192, the digit network's 13,002, K5's "about 10 million", and GPT-3's 175B from the ledger in 2.6b | arithmetic; for K5 use the line `print(sum(p.numel() for p in m.parameters())/1e6, 'M parameters')` | laptop CPU | R10, W3, R13, 2.6b |
| L14 | Cross-entropy as compression: compute the robot example (1.75 bits optimal, 2.625 bits with the wrong code); convert a model's loss from nats to bits per character; cluster a few text files by the gzip co-compression distance | plain Python with `math.log2` and `gzip`; the recipe is V18 [0:49]: "append a small snippet of B to the end of A and compress the result. Now, compare that file size to what you get just by compressing A on its own." | laptop CPU | V18, V19. The exact distance formula of the 2002 paper is not quoted in the video; the lab should use the recipe as spoken and say so. |
| L15 | nanoGPT Shakespeare-char on CPU | `python data/shakespeare_char/prepare.py`, then `python train.py config/train_shakespeare_char.py --device=cpu --compile=False --eval_iters=20 --log_interval=1 --block_size=64 --batch_size=12 --n_layer=4 --n_head=4 --n_embd=128 --max_iters=2000 --lr_decay_iters=2000 --dropout=0.0`, then `python sample.py --out_dir=out-shakespeare-char --device=cpu` | laptop CPU | R3: "about ~3 minutes ... loss of only 1.88" (author's MacBook). Repo is marked deprecated (Nov 2025); untested here. |
| L16 | nanoGPT Shakespeare-char at full settings | `python train.py config/train_shakespeare_char.py` | Colab G4 | R3: "On one A100 GPU this training run takes about 3 minutes and the best validation loss is 1.4697". |
| L17 | llm.c on CPU: fine-tune GPT-2 124M on tinyshakespeare in C | `./dev/download_starter_pack.sh`, `make train_gpt2`, `OMP_NUM_THREADS=8 ./train_gpt2` | laptop CPU | R7 (40 steps, batch 4, context 64; "not going to get that far") |
| L18 | Reproduce GPT-2 124M with build-nanogpt (10B tokens of FineWeb-EDU, 19,073 steps of 2^19 tokens) | clone `karpathy/build-nanogpt`, follow K7; constants in R15 | Colab H100 (a single GPU; the "~1hr and ~$10" is for an 8-GPU node) | R4, K7, R15. Single-GPU time is in no source; R8 says 8 times longer for its own code on one GPU. A partial run (a few hundred steps, watching the loss fall from about -ln(1/50257) = 10.82, my arithmetic) teaches the same points. |
| L19 | nanochat small run with the depth dial | `uv sync --extra gpu`, then `scripts.base_train` with `--depth=12`, lowering `--device-batch-size` if memory is short | Colab H100 | R8: "even a single GPU by omitting torchrun ... 8 times longer"; d12 is "~5 min" on 8 GPUs. Not the full `runs/speedrun.sh` (about 1.5 h on 8xH100). |
| L20 | nanochat on CPU: tokenizer, a 6-layer model, SFT, then chat | `bash runs/runcpu.sh` (or its commands one by one: `uv sync --extra cpu`, `python -m nanochat.dataset -n 8`, `python -m scripts.tok_train --max-chars=2000000000`, `python -m scripts.base_train --depth=6 ... --num-iterations=5000`, `python -m scripts.chat_sft ...`, `python -m scripts.chat_cli -p "What is the capital of France?"`) | laptop CPU (slow) or Colab G4 | R16: "about 30 minutes on my MacBook Pro M3 Max" for the base model and "~10 minutes" for SFT, on Apple silicon with MPS; an i5-8350U will be much slower (unmeasured), and RAM and disk needs for 8 data shards are not stated. The script itself warns "You will not get far on your Macbook." |
| L21 | Precision demo (float32 vs bfloat16 vs float16) | nanochat precision table; `NANOCHAT_DTYPE`; K7 1:22:18-1:48:15 | Colab G4 vs Colab H100 | R8 states bf16 default for "CUDA SM 80+ (A100, H100, ...)" and float32 for "SM < 80 (V100, T4, ...)". The G4's SM version is not in any source of this track. |
| L22 | TPU v6e | none | Colab TPU v6e | Nothing retrieved for this track covers TPU training; all code here is PyTorch on CPU or CUDA. Do not write a TPU lab from this file (see `research/compute.md`). |

Smallest set that teaches the whole track on the laptop (my judgement): L2 or L3, L4, L6, L7, L8, L9, L10, L12, L13, L14. One Colab G4 session: L11.

---

## 5. Not confirmed

Resolved in the second pass and removed from this list: K4 and K5 captions; K10 captions; the 3Blue1Brown lesson order; V2, V5, V7 unread; the 124M vs 117M question (R20); the K7 step counts; the 4x MLP width for GPT-3; makemore's Transformer; the microgpt Colab link; the "linear layers collapse" claim.

Still open:
- **"20 tokens per parameter"** is not in the Chinchilla paper text (grep for "20 tokens" and "tokens per param" finds nothing). 1.4T / 70B = 20 is my arithmetic. Do not attribute the rule of thumb to the paper.
- **GPT-2's training-set size in tokens.** K7 says "gpt2 was trained on 100 billion tokens" (spoken); the GPT-2 paper as retrieved gives "40 GB of text" and "slightly over 8 million documents" and no token count or number of epochs.
- **GPT-2 large-model parameter counts.** The paper's Table 2 prints 117M / 345M / 762M / 1542M. OpenAI's README (R20) says the original counts "were wrong due to an error" and names the small model 124M; K7 gives 1558M for the largest. The corrected counts for the three larger models were not read in an OpenAI source (only K7's spoken "1558 million").
- **Whether GPT-3 tied its embedding and unembedding matrices.** 3B1B counts them separately (2 x 617M); GPT-2 ties them (K7, R14). The GPT-3 paper passages read do not say.
- **The "100 million years" figure in V14 / W6** carries no model, date or FLOP basis; the cross-check against Llama 3's 3.8e25 FLOPs in section 2.3 is my arithmetic.
- **"99.75%" MNIST accuracy** in W3 is footnoted to a GitHub repo (Coderx7/SimpleNet) that was not retrieved.
- **RoPE, SwiGLU / gated MLPs, GQA, MoE, QK norm, Muon**: only the abstracts (P20-P22), R9's one-line mentions and R16's docstring were read. Enough to name and place them; not enough to teach the mechanics. Those belong to the efficient-architecture and training tracks.
- **Adam step by step in a video**: none of the retrieved videos explains it (R6 lists it as a "todo"). The written-out code in R10 and the abstract of P12 are the only support. The Adam paper body (bias correction rationale) was not read.
- **Read only in part**: V11, V12, V13 (keyword passages), V16, V17, K7, K9 (keyword passages plus the ranges listed), K10 second half (20:16-end, prompting), K11 (first 3.5 minutes), V18 26:13-end (distillation, KL divergence), V19 (three ranges), K5 0:00-2:11, 12:32-14:45 and 18:30-21:50. Not read at all: K12, V20, the minbpe source files (R17), nanoGPT `train.py` / `sample.py`, `ng-video-lecture/bigram.py`, micrograd `nn.py`, nanochat `speedrun.sh`. Not downloaded: 3B1B linear algebra ch.5-7 and 10-16, calculus ch.5-12, the Welch Labs guest video, the TNG Big Tech Day talk (W13).
- **K10 [16:34]**: the caption has a low-reward completion's tokens getting "a slightly higher probability"; almost certainly a slip of speech or caption. Not checked against the audio.
- **The Colab notebooks** linked from the video descriptions and from R9 were not opened; whether they still run on the current Colab image is unknown.
- **Time to reproduce GPT-2 124M, or to run K5's gpt.py, on one Colab GPU (G4 or H100)**: in no source. Only A100 timings are stated (15 minutes for K5's gpt.py; 3 minutes for nanoGPT's char config; about an hour on 8 x A100 for GPT-2 124M).
- **Colab G4 / H100 specifications; TPU v6e for GPT training**: nothing in these sources. See `research/compute.md`.
- **Run times on the reader's i5-8350U**: none measured. All "about 3 minutes", "about 1 minute", "about 30 minutes" statements are the authors' (MacBook in R3 and R9; M3 Max in R7 and R16).
- **Whether the nanoGPT CPU recipe still runs on current PyTorch**: README is marked deprecated (Nov 2025); not tested.
- **Kaiming-init typography**: the radical sign is lost in the extracted text of P17; restored from Eq. 10 (see P17).
- **Out of scope but implied by the brief** (compression, hosting, Engram, harness, megakernels): no claims here except the hand-offs quoted from R9 ("Real stuff"), K8 (parameters x bytes) and K10 (the four training stages).
