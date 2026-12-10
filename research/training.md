# Track: Training and architecture. Source extracts

Status: research extracts, first pass written 2026-12-10, audited and deepened in a second pass the same day (see section 0.A for what the audit did). Still a working document: it waits on the items in section 5 and in `research/MISSING.md`. It is a derived document. The downloaded files named in section 1 are authoritative; where this file and a source disagree, the source governs. Re-check this file if any source or `research/MISSING.md` entry changes.

Scope: how to train a good model, how to build an efficient one. Primary sources named in the brief: modded-nanogpt, Engram, ARC Prize 2026, and the Artificial Analysis Intelligence Index methodology. Standard ingredients are covered with primary papers and Karpathy transcripts.

## 0. How to use this file

- Every quoted passage in section 2 was checked by script against the local copy of its source. The check ignores whitespace, hyphenation at line breaks, punctuation, markdown link syntax and Unicode math-italic letters (PDF text extraction produces those). Numbers and words must match exactly. Tables from PDFs are quoted as the run of cells in row order, because the extraction flattens the columns.
- "Establishes" lines are my one-line readings. Where I add something the quote does not say, it is marked as inference.
- Depth of reading is stated per source in the source table. For papers marked "abstract read" or "abstract plus quoted sections" I make no claim beyond the quoted passages.
- Dates inside sources run to December 2026. Names such as Qwen3.8-Flash-Next, GPT-6.2 Astra or Opus 5 come from the sources, not from my memory. I could not check any of them independently.

## 0.A Audit record (second pass, 2026-12-10)

- **Quote check.** All 397 first-pass quotes were re-checked by script against the local source files. 394 matched. The 3 that did not (QWEN-3, ADAMW-1, LLAMA3-1) were inspected by eye: each quote is correct, and the mismatch is the arXiv margin stamp (for example "arXiv:2608.30320v1 [cs.CL] 31 Aug 2026") that pdftotext prints in the middle of the sentence. No first-pass quote was found wrong or paraphrased. The 244 quotes added in this pass were checked the same way and all match. The checker is `tools/qcheck.py` in the session scratchpad; it is not part of the repo.
- **Downloaded but unread in the first pass, now read:** 66 per-record READMEs in `research/training/mng/` and three of the record-92 source files there (`run.sh`, `requirements.txt`, the `ngram_table.py` docstring; the rest remain unread); the 3rd-place write-up, ARC-Forge READMEs and three team READMEs in `research/training/arc/`; the Qwen3.8-Flash-Next model card; five honorable-mention papers in `papers/arc2026-*.txt`; three transcripts the first pass recorded as HTTP 429 but which are on disk (kCc8FmEb1nY, AKI9uF1UUsw, dXFE6g606UM).
- **Newly fetched:** Tufalabs/arc-prize-2026 READMEs and docs, eleven pages of the Tufa supplementary site, notnitsuj write-up, jcole75 README, Franzen README and write-up, huggingface/peft README, the Artificial Analysis index page (re-fetched, identical).
- **Tried and failed:** Kaggle write-up and notebook pages (JS-rendered; the Chrome extension was not connected; Kaggle's public kernel API answered with a reCAPTCHA page, which I did not attempt to pass). See `research/MISSING.md`.
- **Corrections to first-pass statements** (the extracts themselves were sound; these were statements about retrieval): "10 record READMEs retrieved" is now 66; "llm.c README not fetched", "model card not fetched", "interview transcripts HTTP 429" and "AA results not fetched" were all wrong about what was on disk or obtainable, and are fixed in the tables below. Section 5 item 5 (the 45-minute baseline) is resolved by MNGREC-38.

## 0.1 What the sources say, in eight points

1. The NanoGPT speedrun fixes the task (3.28 validation loss on FineWeb, 8xH100) and has gone from 45 minutes (llm.c baseline) to 0.665 minutes (record 92, about 39.9 s) in 92 records. Record 92 lists its own ablation: sampled softmax, a hashed n-gram table, FP8, a new optimizer and CUDA-graph capture are the biggest items. Every ML change must show a mean val loss at or below 3.28 with p<0.01. See MNG and MNGREC.
2. Muon (orthogonalise the momentum update of each 2D hidden weight with a five-step Newton-Schulz iteration run in bfloat16) is the optimizer that started the speedrun's fast phase, and it is used in the Engram paper, in the Qwen3.8-Next architecture paper and in the Moonshot scaling paper. See MUONBLOG, MOONLIGHT, ENGPAPER, QWEN.
3. Engram adds hashed n-gram embedding lookups (2-grams and 3-grams, 8 hash heads, a context gate, a short causal convolution) at layers 2 and 15 of a 30-layer MoE. At 27B parameters it beats an iso-parameter, iso-FLOPs MoE baseline on the paper's benchmarks. Two independent signals temper this: the speedrun author found that plain addition of a hashed bigram table beat gating, trigrams and multiple hashes; and the Qwen team found no clear downstream gain from n-gram tables under a fixed total parameter budget while loss improved. See ENGPAPER, MNGREC, QWEN.
4. ARC Prize 2026 was won on ARC-AGI-2 (91.25% private) and placed second on ARC-AGI-3 (71.16%) by one team running one open model (Qwen3.8-Flash-Next, 176B total, about 6B active, with a 51B n-gram table; the model card states it as 125B with 6B active plus the 51B table, QWENCARD-1) inside a coding-agent harness, after expert pruning, 3-bit quantization and quantization-aware distillation to fit four 24 GB L4 GPUs (ARC-AGI-2) or one 96 GB RTX PRO 6000 (ARC-AGI-3). The authors' own conclusion is that there is no silver bullet. A 100M-parameter looped transformer trained from scratch has a 37.08% Kaggle public score (scored after the leaderboard froze; the official leaderboard shows 35.69%). See ARCBLOG, CHEN, LOOPED, QWEN.
5. Post-training, not pretraining, is where an assistant comes from: the sources cover SFT, RLHF, DPO and RL with verifiable rewards (GRPO). Karpathy's framing is that pretraining is where most of the compute goes. See T_DEEP, INSTRUCT, DPO, R1, GRPO.
6. The Artificial Analysis Intelligence Index v5.0.2 is a weighted average of 9 evaluations in four equal-weight categories. The site itself says it is text-based and English, and its history shows evaluations being swapped and models regraded. On 2026-12-10 its results page put the top model at 65 of 100. See AA, AAIDX.
7. (Second pass.) Every top ARC Prize 2026 team whose material was retrieved ran the same open model, Qwen3.8-Flash-Next, and competed on three things: fitting it on the Kaggle GPUs (expert pruning to 205 to 448 of 512 experts, 3- or 4-bit quantization, the n-gram table in host RAM), tokens per second (speculative decoding with the model's own MTP head, KV-cache offload, forked vLLM or SGLang), and the agent harness (a Python REPL or coding agent, programs checked against the demonstrations, independent attempts). RL fine-tuning gave small or no measured gains for the two top teams. Identical notebooks differ by 4 to 6 points between submissions. Tufa Labs attributes at least half of its improvement to the base model. See FORGE, TUFA, ARC3RD, ARCREPOS, T_ARC1, T_ARC2, HM_HANS.
8. (Second pass.) Read as a whole, the speedrun history is a list of about ten kinds of move, each small: better optimizer steps (Muon, NorMuon, Polar Express, ANVIL), cheaper arithmetic (bf16, FP8, fused kernels, CUDA graphs), less communication between GPUs, shorter or smarter attention (windows, YaRN, paired heads, narrower query and key), extra paths for information (skips, value embeddings, backout, MUDD), lookup tables that add parameters without compute (value embeddings, hashed bigrams, then an 84.6M-row n-gram table), schedules (batch size, window, sequence length, LR floor, momentum), auxiliary losses (multi-token prediction), data handling (BOS alignment, variable-length packing), and deleting layers that measurement showed were idle. Section 2.A is the record-by-record ledger. Several records credit AI systems as authors or co-authors.


## 1. Source table

All accessed 2026-12-10. "Retrieved yes" means the full text is on disk and was read at the depth stated. Local paths are relative to `/home/adam/ŻYCIE/VIBECODING/FRONTIER/`.

| ID | Source | Type | URL | Retrieved | Local path |
|---|---|---|---|---|---|
| MNG | modded-nanogpt README (speedrun, record history, rules, Muon) | GitHub README | https://github.com/KellerJordan/modded-nanogpt | yes | research/raw/modded-nanogpt-README.md |
| MNGREC | modded-nanogpt per-record READMEs: all 66 that exist under track_1_short (first pass read 10; the rest read in the second pass, the six longest in part) | GitHub record READMEs | https://github.com/KellerJordan/modded-nanogpt/tree/master/records/track_1_short | yes | research/raw/mng-records/ and research/training/mng/records_track_1_short_*_README.md |
| MUONBLOG | Keller Jordan, "Muon: An optimizer for hidden layers in neural networks" (2024-12-08) | blog | https://kellerjordan.github.io/posts/muon/ | yes | research/raw/muon-blog.html (+ .txt) |
| LLMC | karpathy/llm.c discussion #481, "Reproducing GPT-2 (124M) in llm.c in 90 minutes for $20" (2024-05-28) | GitHub discussion | https://github.com/karpathy/llm.c/discussions/481 | yes | research/raw/llmc481.html (+ .txt) |
| ENGREADME | deepseek-ai/Engram README | GitHub README | https://github.com/deepseek-ai/Engram | yes | research/raw/engram-README.md |
| ENGDEMO | deepseek-ai/Engram engram_demo_v1.py | GitHub code (read, not run) | https://github.com/deepseek-ai/Engram/blob/main/engram_demo_v1.py | yes | research/raw/engram_demo_v1.py |
| ENGPAPER | Cheng et al., "Conditional Memory via Scalable Lookup: A New Axis of Sparsity for Large Language Models" (Engram paper, in the repo) | PDF | https://github.com/deepseek-ai/Engram/blob/main/Engram_paper.pdf | yes | papers/engram-paper.pdf (+ .txt) |
| QWEN | Qwen Team, "On the Design of Qwen3.8-Next Architecture: Evaluation, Efficiency, and Training Stability" (arXiv 2608.30320, 2026-09-01) | arXiv PDF | https://arxiv.org/abs/2608.30320 | yes | papers/arxiv-2608.30320.pdf |
| ARCPAGE | ARC Prize 2026 competition page | web page | https://arcprize.org/competitions/2026 | yes | research/raw/arcprize-2026.html (+ arc2026.txt) |
| ARCBLOG | Mike Knoop, "ARC Prize 2026 Results & Analysis" (2026-12-04) | blog | https://arcprize.org/blog/arc-prize-2026-results-analysis | yes | research/raw/arc-results-analysis.html (+ .txt) |
| CHEN | Chen and Frieder, "No Silver Bullets for Top-Ranked ARC-AGI-2 & 3 Agents" (Fields Model Initiative technical report; 1st ARC-AGI-2, 2nd ARC-AGI-3) | PDF | https://github.com/ycchen-tw/ARC-Forge-2026 (report text); Kaggle paper-track version: https://preprints.friederrrr.org/ARC_Prize_2026_Chen_Frieder.pdf | yes | papers/arc2026-chen-frieder.pdf (the "No Silver Bullets" report is this file; papers/arc2026-chen-ARC-Forge-paper.pdf is the shorter paper-track version, skimmed only) |
| LOOPED | Mithil Vakde, "Looped mdlARC: 37% on ARC-AGI-2 Kaggle with a 100M transformer trained from scratch" (2nd place paper award) | blog | https://mvakde.github.io/blog/looped-mdlarc/ | yes | papers/arc2026-looped-mdlarc.html; research/raw/looped-mdlarc.txt |
| MDLREADME | mvakde/mdlARC README | GitHub README | https://github.com/mvakde/mdlARC | yes | research/raw/mdlarc-README.md |
| ADSREADME | mvakde/arc-data-squeeze README | GitHub README | https://github.com/mvakde/arc-data-squeeze | yes | research/raw/arc-data-squeeze-README.md |
| PROLONG | Fox et al., "PRO-LONG: Programmatic Memory Enables Long-Horizon Reasoning" (arXiv 2607.20064; 1st paper award) | arXiv PDF (abstract and intro read) | https://arxiv.org/abs/2607.20064 | yes | papers/arxiv-2607.20064.pdf |
| OPINE | Courtis, Li, Sanner, "OPINE-World" (arXiv 2607.01531; 3rd paper award) | arXiv PDF (abstract and intro read) | https://arxiv.org/abs/2607.01531 | yes | papers/arxiv-2607.01531.pdf |
| AA | Artificial Analysis, "Intelligence Benchmarking" methodology page (Intelligence Index v5.0.2) | web page | https://artificialanalysis.ai/methodology/intelligence-benchmarking | yes | research/raw/aa-intelligence-benchmarking.html (+ aa.txt) |
| CHINCHILLA | Hoffmann et al., "Training Compute-Optimal Large Language Models" (2022) | arXiv PDF (abstract, intro, sections 3.1 to 3.3, Tables 2 and 3 read) | https://arxiv.org/abs/2203.15556 | yes | papers/arxiv-2203.15556.pdf |
| KAPLAN | Kaplan et al., "Scaling Laws for Neural Language Models" (2020) | arXiv PDF (abstract and section 1 summary read) | https://arxiv.org/abs/2001.08361 | yes | papers/arxiv-2001.08361.pdf |
| HAGELE | Hägele et al., "Scaling Laws and Compute-Optimal Training Beyond Fixed Training Durations" (2024) | arXiv PDF (abstract/intro read) | https://arxiv.org/abs/2405.18392 | yes | papers/arxiv-2405.18392.pdf |
| ADAMW | Loshchilov and Hutter, "Decoupled Weight Decay Regularization" | arXiv PDF (abstract read) | https://arxiv.org/abs/1711.05101 | yes | papers/arxiv-1711.05101.pdf |
| MIXPREC | Micikevicius et al., "Mixed Precision Training" (2017) | arXiv PDF (abstract read) | https://arxiv.org/abs/1710.03740 | yes | papers/arxiv-1710.03740.pdf |
| FP8 | Micikevicius et al., "FP8 Formats for Deep Learning" (2022) | arXiv PDF (abstract read) | https://arxiv.org/abs/2209.05433 | yes | papers/arxiv-2209.05433.pdf |
| LORA | Hu et al., "LoRA: Low-Rank Adaptation of Large Language Models" | arXiv PDF (abstract, sections 4.1 and 4.2 read) | https://arxiv.org/abs/2106.09685 | yes | papers/arxiv-2106.09685.pdf |
| QLORA | Dettmers et al., "QLoRA: Efficient Finetuning of Quantized LLMs" | arXiv PDF (abstract and introduction read) | https://arxiv.org/abs/2305.14314 | yes | papers/arxiv-2305.14314.pdf |
| DISTILL | Hinton et al., "Distilling the Knowledge in a Neural Network" | arXiv PDF (abstract and section 1 read) | https://arxiv.org/abs/1503.02531 | yes | papers/arxiv-1503.02531.pdf |
| BPE | Sennrich et al., "Neural Machine Translation of Rare Words with Subword Units" | arXiv PDF (abstract and section 3.2 read) | https://arxiv.org/abs/1508.07909 | yes | papers/arxiv-1508.07909.pdf |
| FINEWEB | Penedo et al., "The FineWeb Datasets: Decanting the Web for the Finest Text Data at Scale" | arXiv PDF (abstract/intro read) | https://arxiv.org/abs/2406.17557 | yes | papers/arxiv-2406.17557.pdf |
| INSTRUCT | Ouyang et al., "Training language models to follow instructions with human feedback" (InstructGPT) | arXiv PDF (abstract and section 3.1 read) | https://arxiv.org/abs/2203.02155 | yes | papers/arxiv-2203.02155.pdf |
| DPO | Rafailov et al., "Direct Preference Optimization" | arXiv PDF (abstract read) | https://arxiv.org/abs/2305.18290 | yes | papers/arxiv-2305.18290.pdf |
| R1 | DeepSeek-AI, "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning" | arXiv PDF (abstract and section 2.2 read) | https://arxiv.org/abs/2501.12948 | yes | papers/arxiv-2501.12948.pdf |
| GRPO | Shao et al., "DeepSeekMath" (introduces GRPO) | arXiv PDF (intro read) | https://arxiv.org/abs/2402.03300 | yes | papers/arxiv-2402.03300.pdf |
| LLAMA3 | Meta, "The Llama 3 Herd of Models" | arXiv PDF (abstract, intro, Table 3 and section 3.2 read) | https://arxiv.org/abs/2407.21783 | yes | papers/arxiv-2407.21783.pdf |
| DSV3 | DeepSeek-AI, "DeepSeek-V3 Technical Report" | arXiv PDF (abstract, section 1 cost table, section 2.2 MTP, one FP8 passage read) | https://arxiv.org/abs/2412.19437 | yes | papers/arxiv-2412.19437.pdf |
| BERNSTEIN | Bernstein and Newhouse, "Old Optimizer, New Norm: An Anthology" | arXiv PDF (abstract read) | https://arxiv.org/abs/2409.20325 | yes | papers/arxiv-2409.20325.pdf |
| MOONLIGHT | Liu et al. (Moonshot AI), "Muon is Scalable for LLM Training" | arXiv PDF (abstract and section 2.2 read) | https://arxiv.org/abs/2502.16982 | yes | papers/arxiv-2502.16982.pdf |
| ROPE | Su et al., "RoFormer: Enhanced Transformer with Rotary Position Embedding" | arXiv PDF (abstract read) | https://arxiv.org/abs/2104.09864 | yes | papers/arxiv-2104.09864.pdf |
| GQA | Ainslie et al., "GQA: Training Generalized Multi-Query Transformer Models" | arXiv PDF (abstract read) | https://arxiv.org/abs/2305.13245 | yes | papers/arxiv-2305.13245.pdf |
| GLU | Shazeer, "GLU Variants Improve Transformer" | arXiv PDF (conclusion sentence read) | https://arxiv.org/abs/2002.05202 | yes | papers/arxiv-2002.05202.pdf |
| T_GPT2 | Karpathy, "Let's reproduce GPT-2 (124M)" (YouTube auto-captions) | video transcript | https://www.youtube.com/watch?v=l8pRSuU81PU | yes | research/transcripts/l8pRSuU81PU.txt (timestamps [m:ss]) |
| T_TOK | Karpathy, "Let's build the GPT Tokenizer" (YouTube auto-captions) | video transcript | https://www.youtube.com/watch?v=zduSFxRajkE | yes | research/transcripts/zduSFxRajkE.txt |
| T_DEEP | Karpathy, "Deep Dive into LLMs like ChatGPT" (YouTube auto-captions) | video transcript | https://www.youtube.com/watch?v=7xTGNNLPyMI | yes | research/transcripts/7xTGNNLPyMI.txt |
| MNGT2 | modded-nanogpt optimization-track README (track 3) | GitHub README (head read) | https://github.com/KellerJordan/modded-nanogpt/tree/master/records/track_3_optimization | yes | research/training/mng/records_track_3_optimization_README.md |
| MNGCODE | modded-nanogpt source at the record-92 tree: run.sh, requirements.txt, ngram_table.py docstring (read, not run; train_gpt.py and other modules on disk, not read) | GitHub code | https://github.com/KellerJordan/modded-nanogpt | yes | research/training/mng/ (run.sh, requirements.txt, track_1_short_*.py, train_gpt.py, Dockerfile) |
| ADAM | Kingma and Ba, "Adam: A Method for Stochastic Optimization" | arXiv PDF text (abstract read) | https://arxiv.org/abs/1412.6980 | yes | papers/adam-1412.6980.txt |
| LLMCREADME | karpathy/llm.c README | GitHub README (quick starts read) | https://github.com/karpathy/llm.c | yes | research/repos/llm.c.README.md |
| NANOGPT | karpathy/nanoGPT README | GitHub README | https://github.com/karpathy/nanoGPT | yes | research/repos/nanoGPT.README.md |
| NANOCHAT | karpathy/nanochat README and runs/runcpu.sh | GitHub README + script (read, not run) | https://github.com/karpathy/nanochat | yes | research/repos/nanochat.README.md, nanochat.runcpu.sh |
| MINBPE | karpathy/minbpe README | GitHub README | https://github.com/karpathy/minbpe | yes | research/repos/minbpe.README.md |
| PEFT | huggingface/peft README | GitHub README (Quickstart read) | https://github.com/huggingface/peft | yes | research/training/peft-README.md |
| QWENCARD | Qwen3.8-Flash-Next model card | Hugging Face model card | https://huggingface.co/Qwen/Qwen3.8-Flash-Next | yes | research/training/qwen3.8-flash-next-modelcard.md (+ -config.json) |
| ARC3RD | itsuitsuki, 3rd place ARC-AGI-2 write-up (GitHub mirror) | write-up | Kaggle original not loadable; mirror path as saved by the first pass | yes | research/training/arc/3rd-itsuitsuki-WRITEUP.md |
| FORGE | ycchen-tw/ARC-Forge-2026 READMEs (root, agi2, agi3) | GitHub READMEs | https://github.com/ycchen-tw/ARC-Forge-2026 | yes | research/training/arc/ARC-Forge-*.md |
| TUFA | Tufa Labs: milestone-1 blog (2026-07-01); duck-harness READMEs; arc-prize-2026 READMEs and docs; supplementary site (overview, arc2_ablations, arc3_ablations, harness_comparisons, rl_training, throughput_and_serving, harness_arc2, harness_arc3, harness_common, game_generation, harness_framediff) | blog, GitHub READMEs, static site (ablation, throughput, RL and overview pages read; harness_* pages skimmed) | https://github.com/Tufalabs/duck-harness ; https://github.com/Tufalabs/arc-prize-2026 ; https://tufalabs.github.io/arc-writeups/supplementary/overview.html | yes | research/training/arc/tufalabs-*.md, tufalabs-supp-*.html (+ .txt), tufalabs-blog-duck-harness.txt |
| ARCREPOS | Other team repos: notnitsuj (README + docs/writeup.md), sdmhans, raviteja1c, jcole75/arc2026, da-fr/arc-agi-3-solution (README + WRITEUP.md) | GitHub READMEs and write-ups (heads and summaries read) | https://github.com/jcole75/arc2026 ; https://github.com/da-fr/arc-agi-3-solution ; notnitsuj, sdmhans and raviteja1c repo URLs as linked from ARCPAGE | yes | research/training/arc/notnitsuj-*.md, sdmhans-README.md, raviteja1c-README.md, jcole75-arc2026-README.md, da-fr-arc-agi-3-solution-*.md |
| HM_ALEX, HM_HANS, HM_IDEA, HM_LASHEN, HM_WARC | Five ARC Prize 2026 paper-track honorable mentions: AlexNot (Case, Danger); "Train-consistent errors..." (_hans); "The Idea Gap" (Dwivedi et al.); "ARC-AGI Is an Experience Problem" (Lashen); "How Many Exposures Does a World Model Need?" (Onoda et al.) | PDFs (abstracts read) | linked from https://arcprize.org/competitions/2026 | yes | papers/arc2026-alexnot.txt, arc2026-hans-flash-next-agent.txt, arc2026-idea-gap.txt, arc2026-lashen-experience.txt, arc2026-onoda-warc.txt |
| T_ARC1 | ARC Prize 2026 winner series: Yi-Chia Chen and Simon Frieder | video transcript (auto-captions; read) | https://youtu.be/AKI9uF1UUsw | yes | research/transcripts/AKI9uF1UUsw.txt |
| T_ARC2 | ARC Prize 2026 winner series: Tufa Labs | video transcript (auto-captions; read) | https://youtu.be/dXFE6g606UM | yes | research/transcripts/dXFE6g606UM.txt |
| T_BUILD | Karpathy, "Let's build GPT: from scratch, in code, spelled out" | video transcript (auto-captions; searched, not read end to end) | https://www.youtube.com/watch?v=kCc8FmEb1nY | yes | research/transcripts/kCc8FmEb1nY.txt |
| AAIDX | Artificial Analysis Intelligence Index results page | web page (JS; headline text and embedded data only) | https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index | yes | research/training/aa-index.html (+ aa-index.txt) |
| COLAB | Colab runtime facts (colabtools issue 6076; colab CLI README), owned by the compute track | GitHub issue, README | https://github.com/googlecolab/colabtools/issues/6076 | yes | research/compute-src/gh-issue-6076.txt, research/compute-src/ (see research/compute.md) |

Sources attempted or listed in the brief that were NOT retrieved (also appended to `research/MISSING.md`):

| Source | URL | Retrieved | What failed |
|---|---|---|---|
| Tufa Labs Kaggle write-ups (paper, ARC2, ARC3; all titled "General approaches now beat domain-specific tricks") | https://www.kaggle.com/competitions/arc-prize-2026-arc-agi-3/writeups/general-approaches-now-beat-domain-specific-tricks | no | Kaggle JS page: only the title is returned to curl; Chrome extension not connected. Repo and supplementary site retrieved instead (TUFA) |
| Kaggle write-ups not mirrored on GitHub: ARC-AGI-2 4th (okiek), 5th (Majkel1337), 7th (nvbanana); ARC-AGI-3 3rd (NVARC3), 4th (xz), 5th (Grigoriy Zatravkin & co) | links on https://arcprize.org/competitions/2026 | no | Kaggle JS pages. Mirrors found and read for ARC-AGI-2 3rd, notnitsuj, sdmhans, raviteja1c, jcole75 and Franzen's milestone-2 write-up only |
| Honorable mentions: Franzen, "Efficient Long Context for ARC-AGI-3"; Cole, "Programs, Explicit and Implicit" | Kaggle paper-track write-ups linked from https://arcprize.org/competitions/2026 | no | Kaggle-only. Franzen's GitHub WRITEUP.md and Cole's README were read (ARCREPOS) but are not these papers |
| Kaggle submission notebooks (for example jeroencottaar/tufa-labs-arc3-final-solution) | https://www.kaggle.com/code/jeroencottaar/tufa-labs-arc3-final-solution | no | Kaggle kernel API returned a reCAPTCHA page; not bypassed |
| Per-record README for records 3 (Muon), 5 (ModernArch), 13 (WindowWarmup), 41 (NorMuon), 83 (sign trick), 88, 91 | .../records/track_1_short/<folder>/README.md | no | those folders have no README.md. NorMuon is explained in the 2025-12-11 record (MNGREC-96); the sign trick in code (MNGCODE-4) |
| Certification-pool logs of record 92 | https://github.com/KellerJordan/modded-nanogpt/tree/master/records/track_1_short/2026-08-30_ANVIL2/logs | no | not downloaded; logs/README.md there is stale (MNGREC-129) |
| Papers cited by records but not fetched: NorMuon (arXiv 2510.05491), cautious weight decay (2510.12402), MUDD (2502.12170), XSA (2603.09078), REAP (2510.13999), HiSparse | arXiv ids as given in the record READMEs and Tufa docs | no | not attempted in this pass; mechanisms here rest on the record READMEs only |
| Colab G4 / H100 / TPU v6e hardware table | https://research.google.com/colaboratory/faq.html | no | Google publishes none; see research/compute.md |
| X posts linked from the README (record announcements) | x.com links in MNG | no | not attempted; login-walled |

## 2. Extracts

Format: each quote is verbatim (machine-checked against the local file; see conventions above), followed by one line saying what it establishes. Locations are section names, page-free for web sources, `[m:ss]` for transcripts.


### MNG: modded-nanogpt README (speedrun, record history, rules, Muon)

https://github.com/KellerJordan/modded-nanogpt

- **[MNG-1]** (README intro) "search for the fastest algorithm to use 8 NVIDIA H100 GPUs to train a language model that attains 3.28 cross-entropy loss on the FineWeb validation set."
  - Establishes: Defines the speedrun task: fixed hardware (8xH100), fixed target (3.28 val loss on FineWeb).
- **[MNG-2]** (README intro) "Under 40 seconds on 8xH100 (the llm.c GPT-2 replication needed 45 minutes)"
  - Establishes: Headline result as of the README snapshot.
- **[MNG-3]** (README intro) "under 330M tokens (the llm.c GPT-2 replication needed 10B)"
  - Establishes: Data efficiency also improved ~30x, not just wallclock.
- **[MNG-4]** (README intro) "Modernized architecture: Rotary embeddings, QK-Norm, and ReLU²"
  - Establishes: Architecture trick group 1.
- **[MNG-5]** (README intro) "The Muon optimizer"
  - Establishes: Optimizer trick.
- **[MNG-6]** (README intro) "Use FP8 for head, and asymmetric rescale and softcap logits"
  - Establishes: Mixed precision / logit softcap trick.
- **[MNG-7]** (README intro) "Initialization of projections to zero (muP-like)"
  - Establishes: Init trick.
- **[MNG-8]** (README intro) "Skip connections from embedding to every block as well as from block 3 to 6"
  - Establishes: Skip-connection trick.
- **[MNG-9]** (README intro) "Extra embeddings which are mixed into the values in attention layers (inspired by Zhou et al. 2024)"
  - Establishes: Value-embedding trick (value residual learning lineage).
- **[MNG-10]** (README intro) "Flash Attention 3 with long-short sliding window attention pattern (inspired by Gemma 2) and window size warmup with YaRN"
  - Establishes: Attention-efficiency trick.
- **[MNG-11]** (README intro) "Align training batch starts with EoS and set a max document length"
  - Establishes: Data-packing trick.
- **[MNG-12]** (README intro) "Hashed bigram + trigram embedding table (84.6M rows, 65B parameters) w/ sign trick, sharded across GPUs"
  - Establishes: The speedrun now contains an Engram-like hashed n-gram table.
- **[MNG-13]** (README intro) "Multi token prediction"
  - Establishes: Training-objective trick.
- **[MNG-14]** (README intro) "Untie embed and lm_head at 2/3 of training"
  - Establishes: Schedule-dependent weight tying.
- **[MNG-15]** (README intro) "Sampled softmax over a shared candidate set for most of training"
  - Establishes: Loss-computation trick used by the latest record.
- **[MNG-16]** (README intro) "Tail weight averaging (EMA) with a raised LR floor"
  - Establishes: Weight averaging at the end of training.
- **[MNG-17]** (README intro) "CUDA-graph capture of the training step, optimizer and FP8 weight refresh"
  - Establishes: Systems trick: remove launch overhead.
- **[MNG-18]** (README intro) "NorMuon"
  - Establishes: Muon variant in the stack.
- **[MNG-19]** (README intro) "Cautious Weight Decay w/ schedule tied to LR"
  - Establishes: Weight-decay variant in the stack.
- **[MNG-20]** (README intro) "Batch size schedule"
  - Establishes: Schedule trick.
- **[MNG-21]** (README intro) "ANVIL optimizer: twin-rail (fast + slow) momentum, re-derived orthogonalization maps, cautious decay gated on the slow rail"
  - Establishes: Latest optimizer in the stack.
- **[MNG-22]** (Running the current record) "git clone https://github.com/KellerJordan/modded-nanogpt.git && cd modded-nanogpt"
  - Establishes: Exact command (clone).
- **[MNG-23]** (Running the current record) "python data/cached_fineweb10B.py 9"
  - Establishes: Exact command (download first 900M training tokens).
- **[MNG-24]** (Running the current record) "torch.compile will add around 7 minutes of latency the first time you run the code."
  - Establishes: Compile warm-up cost, relevant to any short Colab session.
- **[MNG-25]** (Running the current record) "The attention kernel is a patched FlashAttention-3 build (devenpzak/flash-attn3-12864) that links libcudart.so.13, so the system needs a CUDA 13 runtime"
  - Establishes: Hardware/software requirement; cannot be assumed on Colab.
- **[MNG-26]** (Running the current record) "Official records are timed on 8 NVIDIA H100 GPUs from https://app.primeintellect.ai/."
  - Establishes: Where the records are timed.
- **[MNG-27]** (Running on fewer GPUs) "To run experiments on fewer GPUs, simply modify run.sh to have a different --nproc_per_node. This should not change the behavior of the training."
  - Establishes: How to run on one GPU (e.g. a Colab H100).
- **[MNG-28]** (Running on fewer GPUs) "If you're running out of memory, you may need to reduce the sequence length for FlexAttention (which does change the training."
  - Establishes: Caveat for smaller GPUs.
- **[MNG-29]** (World record history) "1 | 45 minutes | llm.c baseline | 05/28/24"
  - Establishes: Record 1: baseline.
- **[MNG-30]** (World record history) "2 | 31.4 minutes | Tuned learning rate & rotary embeddings | 06/06/24"
  - Establishes: Record 2.
- **[MNG-31]** (World record history) "3 | 24.9 minutes | Introduced the Muon optimizer | 10/04/24"
  - Establishes: Record 3: Muon.
- **[MNG-32]** (World record history) "5 | 15.2 minutes | Pad embeddings, ReLU², zero-init projections, QK-norm | 10/14/24"
  - Establishes: Record 5: modern-architecture bundle.
- **[MNG-33]** (World record history) "8 | 10.8 minutes | Untied embedding and head | 11/03/24"
  - Establishes: Record 8.
- **[MNG-34]** (World record history) "9 | 8.2 minutes | Value and embedding skip connections, momentum warmup, logit softcap | 11/06/24"
  - Establishes: Record 9.
- **[MNG-35]** (World record history) "10 | 7.8 minutes | Bfloat16 activations | 11/08/24"
  - Establishes: Record 10: bf16 activations.
- **[MNG-36]** (World record history) "12 | 5.03 minutes | 1024-ctx dense causal attention → 64K-ctx FlexAttention | 11/19/24"
  - Establishes: Record 12: attention-mask change; 7.2 to 5.03 minutes (a 2.2-minute drop).
- **[MNG-37]** (World record history) "13 | 4.66 minutes | Attention window warmup | 11/24/24"
  - Establishes: Record 13.
- **[MNG-38]** (World record history) "14 | 4.41 minutes | Value Embeddings | 12/04/24"
  - Establishes: Record 14.
- **[MNG-39]** (World record history) "18 | 3.4 minutes | Lower logit softcap from 30 to 15 | 01/04/25"
  - Establishes: Record 18.
- **[MNG-40]** (World record history) "19 | 3.142 minutes | FP8 head, offset logits, lr decay to 0.1 instead of 0.0 | 01/13/25"
  - Establishes: Record 19: FP8 head (the first FP8 entry in the table).
- **[MNG-41]** (World record history) "20 | 2.992 minutes | Merged QKV weights, long-short attention, attention scale, lower Adam epsilon, batched Muon | 01/16/25"
  - Establishes: Record 20: first sub-3-minute.
- **[MNG-42]** (World record history) "38 | 2.476 minutes | Polar Express, replacement for Newton-Schulz | 09/29/25"
  - Establishes: Record 38.
- **[MNG-43]** (World record history) "41 | 2.345 minutes | NorMuon | 10/24/25"
  - Establishes: Record 41.
- **[MNG-44]** (World record history) "43 | 2.284 minutes | Cautious Weight Decay w/ schedule | 11/10/25"
  - Establishes: Record 43.
- **[MNG-45]** (World record history) "46 | 2.203 minutes | Batch size schedule | 11/29/25"
  - Establishes: Record 46.
- **[MNG-46]** (World record history) "53 | 1.988 minutes | Multi-token prediction, untie embed/lm_head at 2/3 training, lr update, tweak CWD | 12/22/25"
  - Establishes: Record 53: MTP.
- **[MNG-47]** (World record history) "62 | 1.655 minutes | Bigram Hash Embedding | 01/19/26"
  - Establishes: Record 62: hashed bigram embedding.
- **[MNG-48]** (World record history) "83 | 1.328 minutes | Sign Trick on Bigram Embed | 05/20/26"
  - Establishes: Record 83.
- **[MNG-49]** (World record history) "90 | 1.13 minutes | 128 -> 96 dim QK, Fuse QK Norm, RoPE, and KeyOffset into Triton, Move MLP bwk to FP8, Move QKV fwd and bwk to FP8. | 08/03/26"
  - Establishes: Record 90.
- **[MNG-50]** (World record history) "92 | 0.665 minutes | Sampled softmax over the early stages, full FP8 MLP fwd+bwd, 84.6M-row hashed n-gram table, ANVIL optimizer stack, depth reduction + mixed-width QK attention, full CUDA-graph capture of the training step | 08/30/26"
  - Establishes: Record 92 (latest at time of reading, 2026-12-10): 0.665 min = ~39.9 s.
- **[MNG-51]** (Rules) "Not modify the train or validation data pipelines."
  - Establishes: Rule 1: the token stream is fixed.
- **[MNG-52]** (Rules) "Attain ≤3.28 mean val loss."
  - Establishes: Rule 2: success criterion is the mean val loss.
- **[MNG-53]** (Rules) "submissions must provide enough run logs to attain a statistical significance level of p<0.01 that their mean val loss is ≤3.28."
  - Establishes: Statistical test required for ML changes.
- **[MNG-54]** (Rules) "Not use any extra torch._inductor.config or torch.compile flags."
  - Establishes: Rule 3.
- **[MNG-55]** (Rules) "Run faster than the prior record when baselined on the same hardware."
  - Establishes: Rule 4.
- **[MNG-56]** (Rules) "The current record is intentionally kept roughly 0.001-0.002 loss below 3.28 to make validation simpler."
  - Establishes: Safety margin on the loss target.
- **[MNG-57]** (Comment on the target metric) "The target metric is cross-entropy loss on the FineWeb val set."
  - Establishes: What is measured.
- **[MNG-58]** (Comment on the target metric) "we allow evaluation at any sequence length, so long as we still have a valid probability model of language."
  - Establishes: Evaluation freedom; still a proper probability model.
- **[MNG-59]** (Notable attempts) "The run is not more data-efficient; rather, the speedup comes from the improved tokenizer allowing the vocabulary size to be reduced (nearly halved!) while preserving the same bytes-per-token, which saves lots of parameters and FLOPs in the head and embeddings."
  - Establishes: Tokenizer effect on training cost (a run outside the rules).
- **[MNG-60]** (Notable attempts) "Sam found that prediction accuracy on the later portions of a given document could be improved by performing a training update on Adam parameters based on the early portion of the document."
  - Establishes: Test-time training (not accepted as a record).
- **[MNG-61]** (FAQ) "Also, I would agree that some of the methods used in the speedrun are unlikely to scale, particularly those which impose additional structure on the network, such as logit softcapping."
  - Establishes: Author's own caveat on transfer to scale.
- **[MNG-62]** (FAQ) "Straightforwardly scaling up the speedrun (10/18/24 version) to 1.5B parameters yields a model with GPT-2 (1.5B)-level HellaSwag performance 2.5x more cheaply than @karpathy's baseline ($233 instead of $576)"
  - Establishes: Evidence that the speedrun gains partly transfer at 1.5B.
- **[MNG-63]** (Muon section) "Lower memory usage than Adam"
  - Establishes: Muon property.
- **[MNG-64]** (Muon section) "~1.5x better sample-efficiency"
  - Establishes: Muon property.
- **[MNG-65]** (Muon section) "<2% wallclock overhead"
  - Establishes: Muon property.
- **[MNG-66]** (Muon section) "which approximately replaces G with U @ V.T where U, S, V = G.svd()."
  - Establishes: What Newton-Schulz does.
- **[MNG-67]** (Muon section) "a, b, c = (3.4445, -4.7750, 2.0315)"
  - Establishes: Newton-Schulz quintic coefficients (verbatim from code).
- **[MNG-68]** (Muon section) "It turns out that the variance doesn't actually matter that much, so we end up with a quintic that rapidly converges to the range 0.68, 1.13 upon repeated application, rather than converging more slowly to 1."
  - Establishes: Why the coefficients are deliberately non-convergent.
- **[MNG-69]** (Muon section) "Running the Newton-Schulz iteration in bfloat16 (whereas Shampoo implementations often depend on inverse-pth-roots run in fp32 or fp64)."
  - Establishes: Muon runs its core in bf16.
- **[MNG-70]** (Muon section) "If we had used SVD instead of a Newton-Schulz iteration, this optimizer would have been too slow to be useful."
  - Establishes: Why NS rather than SVD.
- **[MNG-71]** (Muon section) "Shampoo without preconditioner accumulation is equivalent to steepest descent in the spectral norm"
  - Establishes: Theory link to Bernstein & Newhouse.
- **[MNG-72]** (Running the current record) "Every run log embeds the full source of both."
  - Establishes: Run logs are self-contained: the code that produced each record can be read from its log.
- **[MNG-73]** (World record history) "22 | 2.990 minutes | Faster gradient all-reduce | 05/24/25"
  - Establishes: Record 22: communication.
- **[MNG-74]** (World record history) "23 | 2.979 minutes | Overlap computation and gradient communication | 05/25/25"
  - Establishes: Record 23: communication overlap.
- **[MNG-75]** (World record history) "24 | 2.966 minutes | Replace gradient all_reduce with reduce_scatter | 05/30/25"
  - Establishes: Record 24: communication.
- **[MNG-76]** (README intro) "which attains that loss after running for 45 minutes"
  - Establishes: The README's own statement of the baseline time. The measurement behind it is MNGREC-38 (140 ms per step, 10.26B tokens, on 8xH100).
- **[MNG-77]** (Timing change after record 21) "we banned the use of `torch._inductor.config.coordinate_descent_tuning`. This saves ~25min of untimed pre-run compilation, but results in an extra runtime of ~3s."
  - Establishes: Why times before and after record 21 are not strictly comparable: a rule change added about 3 s.
- **[MNG-78]** (Timing change after record 21) "We replaced this with an explicit kernel-warmup section which is untimed and uses dummy data."
  - Establishes: Compilation and warmup are outside the clock. Record 92 uses 37 untimed warmup steps (MNGREC-118).
- **[MNG-79]** (Speedrun track 2: GPT-2 Medium) "18 | 17.35 minutes | Bulk transfer short track features | 12/31/25"
  - Establishes: A second track (GPT-2 Medium scale) exists; its latest record moved from 22.98 to 17.35 minutes by importing short-track features. This is the nearest thing in the repo to a transfer-to-larger-scale test after 2024.
- **[MNG-80]** (Speedrun track 2: GPT-2 Medium) "3 | 28.1 minutes | [Added standard weight decay] | 02/08/25"
  - Establishes: At the larger (Medium) scale, weight decay helped, while the short track ran with zero weight decay early on (MNGREC-41). Scale changes which tricks help.

### MNGREC: modded-nanogpt per-record READMEs (10 retrieved: FlexAttention, ValueEmbed stats, SoftCap, Fp8LmHead stub, Sub3Min, PolarExpress, CautiousWD, MultiTokenPrediction, BigramHashEmbedding, ANVIL2)

https://github.com/KellerJordan/modded-nanogpt/tree/master/records/track_1_short

- **[MNGREC-1]** (records/track_1_short/2026-01-19_BigramHashEmbedding/README.md) "Recent discussion on Deepseek's Engram got me looking into hash embeddings, and this 2017 paper: https://arxiv.org/abs/1709.03933."
  - Establishes: The speedrun bigram table was inspired by Engram discussion (primary evidence of the link).
- **[MNGREC-2]** (2026-01-19_BigramHashEmbedding) "I did some of testing on more advanced ways to integrate the hashed embeddings with gating, trigrams, and multiple hashes. Very simple direct addition to the residual stream outperformed by a decent margin."
  - Establishes: In the speedrun regime, plain addition beat Engram-style gating/trigrams/multi-hash (contrast with the Engram paper).
- **[MNGREC-3]** (2026-01-19_BigramHashEmbedding) "args.bigram_vocab_size = 5 * vocab_size"
  - Establishes: Table size = 5x vocab.
- **[MNGREC-4]** (2026-01-19_BigramHashEmbedding) "x[1:] = torch.bitwise_xor(rand_int_1 * x[1:], rand_int_2 * x[:-1]) % mod"
  - Establishes: The whole bigram hash: multiply-XOR-mod of previous and current token.
- **[MNGREC-5]** (2026-01-19_BigramHashEmbedding) "Interestingly, the model now has more parameters than training tokens."
  - Establishes: Illustrates how lookup parameters differ from compute parameters.
- **[MNGREC-6]** (2026-01-19_BigramHashEmbedding) "Meaningful hash collisions are rare due to token distribution, so hashing seems good."
  - Establishes: Rationale for hashing.
- **[MNGREC-7]** (2025-12-22_MultiTokenPrediction) "It uses a weighted average of the cross entropy loss over the next k tokens as the total step loss."
  - Establishes: How MTP is implemented in the speedrun.
- **[MNGREC-8]** (2025-12-22_MultiTokenPrediction) "[1, 0.5, 0.25->0] -> [1, 0.5->0] -> [1]"
  - Establishes: MTP weight schedule (3-token, then 2-token, then plain next-token).
- **[MNGREC-9]** (2025-12-22_MultiTokenPrediction) "since the embed gradient is very sparse, it benefits from tagging along with the lm_head gradient early"
  - Establishes: Hypothesis for why tying helps early and untying helps late.
- **[MNGREC-10]** (2025-01-04_SoftCap) "Previously, logits were softcapped (via tanh) to be at most 30. The new record lowers that to 15, which boosts performance such that the step count can be reduced from 1490 to 1390."
  - Establishes: Softcap record mechanism and effect.
- **[MNGREC-11]** (2025-01-04_SoftCap) "Lowering the tanh softcap can be understood as a form of extra structure which we are imposing on the network, which improves performance in the small-scale regime."
  - Establishes: Author's explanation; flags it as scale-dependent.
- **[MNGREC-12]** (2025-01-04_SoftCap) "# (tensor(0.0019), tensor(3.2791))"
  - Establishes: Run-to-run std (0.0019) vs 3.28 target: why a p-value is needed.
- **[MNGREC-13]** (2024-11-19_FlexAttention) "This training has significant variance of around 0.005 stddev between runs. So not all runs go beneath 3.28, though the mean is around 3.279."
  - Establishes: Seed noise is comparable to the margin.
- **[MNGREC-14]** (2026-08-30_ANVIL2) "Mean final val CE 3.27731 ± 0.00099 clears the 3.28 gate with one-sided p = 9.4e-10"
  - Establishes: Statistical certification of record 92.
- **[MNGREC-15]** (2026-08-30_ANVIL2) "| this PR | 18 | 39.914 ± 0.120 s | 3.27731 ± 0.00099 |"
  - Establishes: Record 92 wall time: 39.9 s on 8xH100.
- **[MNGREC-16]** (2026-08-30_ANVIL2) "| record #89 (same pod, interleaved) | 9 | 73.889 ± 0.137 s | 3.27828 ± 0.00205 |"
  - Establishes: Prior record on same machine: 73.9 s.
- **[MNGREC-17]** (2026-08-30_ANVIL2) "| SAMPLED-SOFTMAX TRAINING LOSS (val pipeline untouched, full-vocab) | +8.40 |"
  - Establishes: Per-mechanism seconds saved: sampled softmax is the biggest.
- **[MNGREC-18]** (2026-08-30_ANVIL2) "| EMBEDDINGS (hashed n-gram table) | +7.05 |"
  - Establishes: Hashed n-gram table saves 7.05 s of the 33.98 s.
- **[MNGREC-19]** (2026-08-30_ANVIL2) "| FULL-STACK FP8 | +4.96 |"
  - Establishes: FP8 saves ~5 s.
- **[MNGREC-20]** (2026-08-30_ANVIL2) "| ANVIL | +5.08 |"
  - Establishes: New optimizer group saves ~5 s.
- **[MNGREC-21]** (2026-08-30_ANVIL2) "| TRAINING-STEP GRAPH CAPTURE | +2.99 |"
  - Establishes: CUDA-graph capture saves ~3 s.
- **[MNGREC-22]** (2026-08-30_ANVIL2) "| TOTAL | +33.98 |"
  - Establishes: Sum of all mechanisms.
- **[MNGREC-23]** (2026-08-30_ANVIL2) "Driver below 580 fails silently. The whole step slows uniformly (~35 % on otherwise identical H100 nodes) with no error."
  - Establishes: Reproducibility hazard.
- **[MNGREC-24]** (2026-08-30_ANVIL2) "A single high run is the benchmark's noise, not a failed reproduction."
  - Establishes: How to read a single run.
- **[MNGREC-25]** (2025-11-10_CautiousWD) "Cautious Weight Decay"
  - Establishes: Record 43 folder title (the folder README describes the mechanism).
- **[MNGREC-26]** (2025-01-16_Sub3Min) "We use Sliding Window Attention for both the "global attention" (i.e. "long SWA") and the "local attention" (i.e. "short SWA") parts. The difference between the two is that the "long SWA" has double the context length of the "short SWA"."
  - Establishes: Long-short sliding window attention as implemented in the speedrun.
- **[MNGREC-27]** (2025-01-16_Sub3Min) "We also warmup the context length of both the sliding window attention mechanisms, but at different rates."
  - Establishes: Window-size warmup.
- **[MNGREC-28]** (2025-01-16_Sub3Min) "We eventually settled with simply setting the attention scale to 0.12 (vs. the default 1.0 / sqrt(d_model)) for all layers."
  - Establishes: Constant attention scale instead of 1/sqrt(d).
- **[MNGREC-29]** (2025-01-16_Sub3Min) "we offer now explanation why this pattern emerges and why it works well aside from divine intervention."
  - Establishes: Honest statement that some tricks are empirical without theory.
- **[MNGREC-30]** (2025-09-29_PolarExpress) "The main improvement in this PR is using the Polar Express sign method in Muon instead of Newton-Schulz."
  - Establishes: Record 38 mechanism.
- **[MNGREC-31]** (2025-09-29_PolarExpress) "Using Polar Express, I've reduced the train steps by 10."
  - Establishes: Effect: 10 fewer steps.
- **[MNGREC-32]** (2025-11-10_CautiousWD) "which proposes only applying weight decay on the parameters that are growing in magnitude, and this proved to be effective."
  - Establishes: Cautious weight decay in one sentence.
- **[MNGREC-33]** (2025-11-10_CautiousWD) "This record improves the final training 40 steps, with a slight increase in step time."
  - Establishes: Effect.
- **[MNGREC-34]** (2026-01-19_BigramHashEmbedding) "Now that we have an additional 5*50304 params getting communicated across GPUs"
  - Establishes: Bigram table size relative to the 50304-entry vocabulary used in the speedrun.
- **[MNGREC-35]** (2025-01-04_SoftCap) "print('p=%.4f' % scipy.stats.ttest_1samp(accs, 3.28, alternative='less').pvalue)"
  - Establishes: The exact significance test code used for record claims.
- **[MNGREC-36]** (2026-01-19_BigramHashEmbedding) "rand_int_1 = 36313"
  - Establishes: Hash multiplier 1.
- **[MNGREC-37]** (2026-01-19_BigramHashEmbedding) "rand_int_2 = 27191"
  - Establishes: Hash multiplier 2.

Second-pass additions (2026-12-10). The first pass read 10 record READMEs; the repo has 66 under `track_1_short`, all now on disk in `research/training/mng/` and read (the longest ones in part: NorMuonOptimsAndFixes, UnifiedOptimizers, MuddFormer, MuddGatedAndDC, ShortWindow, SparsifyEmbeds). Location is the record folder name. Folders with no README (so the main-README one-liner is all there is): 2024-10-10_Muon, 2024-10-14_ModernArch, 2024-10-17_DistributedMuon, 2024-11-08_CastBf16, 2024-11-24_WindowWarmup, 2025-10-24_NorMuon, 2026-05-20_BigramsSignTrick and several kernel records.

Baseline and optimizer era (records 1 to 8):

- **[MNGREC-38]** (2024-10-13_llmc) "The mean per-step time was 140ms. The total number of training tokens is 10.26B. The final validation loss was **3.2722**."
  - Establishes: The measured llm.c baseline on 8xH100. Inference (my arithmetic): 10.26e9 tokens at 524,288 tokens per step (LLMC-8) is about 19,570 steps; at 0.140 s each that is about 2,740 s, or 45.7 minutes. This resolves where "45 minutes" comes from.
- **[MNGREC-39]** (2024-10-13_llmc) "It was run on a node with 8x H100 HBM3 according to the instructions"
  - Establishes: The baseline was re-run on the speedrun hardware, not taken from Karpathy's A100 number (90 minutes, LLMC-1).
- **[MNGREC-40]** (2024-06-06_AdamW) "was learning rate 0.0018, warmup=250, warmdown=2000, betas=(0.9, 0.95) IIRC"
  - Establishes: Record 2 hyperparameters ("IIRC" is the author's hedge). Peak LR is 3x the llm.c value of 0.0006 (LLMC-10).
- **[MNGREC-41]** (2024-10-29_Optimizers) "All optimizers are run using zero weight decay (which is found to be empirically optimal)."
  - Establishes: In the short speedrun, weight decay did not help at that time. Later records add cautious weight decay (record 43) and the Medium track adds standard weight decay (MNG-80).
- **[MNGREC-42]** (2024-10-29_Optimizers) "And they are all run with a warmup-stable-decay / trapezoidal schedule, which also seems to be optimal."
  - Establishes: The schedule shape: ramp up, hold, ramp down. Compare HAGELE (constant plus cooldown).
- **[MNGREC-43]** (2024-10-29_Optimizers) "In addition, in all cases, we optimize the shared embedding/head layer just using Adam (which is also found to be empirically optimal)."
  - Establishes: The split that persists through every later record: Adam for embedding and head, Muon for the 2D hidden matrices.
- **[MNGREC-44]** (2024-10-29_Optimizers) "Muon(raw_model.transformer.h.parameters(), lr=0.02, momentum=0.95)"
  - Establishes: Muon's original hyperparameters in the speedrun.
- **[MNGREC-45]** (2024-10-29_Optimizers) "torch.optim.Adam(raw_model.transformer.h.parameters(), lr=0.0018, betas=(0.9, 0.95))"
  - Establishes: The Adam baseline it was compared against. Note the learning rates differ by 11x: Muon's step is a normalised matrix, so its LR means something different.
- **[MNGREC-46]** (2024-10-29_Optimizers) "In each case, the hyperparameters are the best ones I could find in around 20 attempts."
  - Establishes: The tuning budget behind the optimizer comparison. An optimizer comparison is only as fair as the tuning each side got.
- **[MNGREC-47]** (2024-10-29_Optimizers) "here are some optimizers that I tried to make work, but was unable to get a significant boost over Adam with:"
  - Establishes: Negative results are listed (Sophia, Lion, AdamWScheduleFree, AdEmaMix), with the author's caveat that failing to make something work does not prove it cannot.
- **[MNGREC-48]** (2024-10-09_SOAP) "New sample efficiency record: <3.28 validation loss in 3.15B tokens"
  - Establishes: SOAP needed fewer tokens than Muon at the time.
- **[MNGREC-49]** (2024-10-09_SOAP) "363ms/step - not a new wallclock record"
  - Establishes: Sample efficiency and wallclock are different races. SOAP won the first and lost the second, which is why Muon (cheap per step) became the speedrun optimizer.
- **[MNGREC-50]** (2024-11-03_UntieEmbed) "Technically, this is somewhat of an "any%" record, since untying the embedding and lm_head adds 39M parameters."
  - Establishes: Record 8 added parameters. Arithmetic check (mine): 50,304 x 768 = 38.6M.
- **[MNGREC-51]** (2024-11-03_UntieEmbed) "However, it doesn't change the number of active parameters or the inference throughput."
  - Establishes: The first appearance of the total-versus-active parameter distinction in the speedrun: an embedding row is a lookup, not a matmul.
- **[MNGREC-52]** (2024-11-04_50Bruns) "Muon 50B tokens (HellaSwag=35.82)"
  - Establishes: 50B-token run with Muon.
- **[MNGREC-53]** (2024-11-04_50Bruns) "Adam 50B tokens (HellaSwag=34.26)"
  - Establishes: Same run with Adam: Muon leads by 1.56 HellaSwag points at 5x the speedrun's token count. One seed each.
- **[MNGREC-54]** (2024-11-04_50Bruns) "We compare training on 5 epochs of 10B tokens to training on 50B tokens. (Surprisingly this does about the same)"
  - Establishes: At 124M parameters, repeating 10B tokens five times was about as good as 50B fresh tokens.
- **[MNGREC-55]** (2024-11-04_50Bruns) "Huggingface SmolLM2-135M (trained for 2T FineWeb/DCLM/etc tokens): 42.1"
  - Establishes: Calibration: a similar-size model trained on 40x more tokens scores 42.1, so data volume still dominates at this size.

Architecture changes (records 9 to 21):

- **[MNGREC-56]** (2024-11-06_ShortcutsTweaks) "v = (1 - self.lamb) * v + self.lamb * v1.view_as(v)"
  - Establishes: Value residual with a learnable mix: each attention layer blends its own value vectors with the first layer's.
- **[MNGREC-57]** (2024-11-06_ShortcutsTweaks) "Where the first block receives v1=None, and subsequent blocks receive v1 as the value produced by the first block."
  - Establishes: Where v1 comes from.
- **[MNGREC-58]** (2024-11-06_ShortcutsTweaks) "x = self.lambdas[0] * x + self.lambdas[1] * x0"
  - Establishes: Embedding shortcut: every block re-reads the (normalised) token embedding x0 with a learned weight.
- **[MNGREC-59]** (2024-11-06_ShortcutsTweaks) "optimizer3.param_groups[0]['momentum'] = (1 - frac) * 0.85 + frac * 0.95"
  - Establishes: Momentum warmup: Muon's momentum ramps from 0.85 to 0.95 over the first 500 steps.
- **[MNGREC-60]** (2024-11-06_ShortcutsTweaks) "logits = 30 * torch.tanh(logits / 30)"
  - Establishes: The original logit softcap in one line. Lowered to 15 in record 18 (MNGREC-10) and replaced by a shifted sigmoid in record 54 (MNGREC-92).
- **[MNGREC-61]** (2024-11-09_Replicateleloykun) "Ideally, all records should attain a low enough val loss such that >95% of runs attain below 3.28."
  - Establishes: The informal rule before the p<0.01 rule existed.
- **[MNGREC-62]** (2024-11-09_Replicateleloykun) "resulted in an invalid val loss of 3.2824, above the threshold of 3.28."
  - Establishes: A real rejected record: the submitter's run gave 3.2798, the replication gave 3.2824. One run proves nothing at this noise level.
- **[MNGREC-63]** (2024-11-10_UNetDoubleLr) "Added U-net-like skip connections into the transformer"
  - Establishes: Record 11: early-layer outputs are added back into late layers.
- **[MNGREC-64]** (2024-12-04_ValueEmbed) "Added 12 new embedding layers which get mixed into the value activations at each layer. (=463M new parameters, of which 9216 are active per token)"
  - Establishes: Value embeddings: per-layer token lookup tables added to the attention values. 463M parameters stored, 9,216 used per token (12 x 768). This is the speedrun's first big lookup-not-compute memory, a year before Engram.
- **[MNGREC-65]** (2024-12-17_SparsifyEmbeds) "Running this new record by Jiacheng You 1261 times yielded the following series of val losses:"
  - Establishes: The largest repeat count in the repo: 1,261 runs of one configuration. The reported std is 0.0018 and mean 3.2794 (in the same README). Good dataset for a lab on sampling distributions.
- **[MNGREC-66]** (2025-01-26_BatchSize) "Increased per-device eval sequence length from `64*1024` to `4*64*1024`. This improves `val_loss` by `~0.0015` or an equivalent of a reduction of 10 training steps."
  - Establishes: Evaluation length alone moved the metric by 0.0015: allowed by the rules (MNG-58), and a reminder that the eval protocol is part of the result.
- **[MNGREC-67]** (2025-01-26_BatchSize) "Reduced per-device training sequence length from `64*1024` to `48*1024`."
  - Establishes: Record 21: smaller batch, citing the critical batch size literature.

Data loading, masks and attention (records 26 to 35):

- **[MNGREC-68]** (2025-07-12_BosAlign) "right now a nontrivial number of samples start mid-sample, learning from mid-sample context is more challenging, and not having a bos_token in the intra-document context window may degrade attention sink behavior."
  - Establishes: Why batches are aligned to document starts: a sequence that begins mid-document has no beginning-of-sequence token for attention to rest on.
- **[MNGREC-69]** (2025-08-23_SparseAttnGate) "Added a sparse attention gate on the attention output to enable a context based no-op."
  - Establishes: Attention gate: a small learned gate (read from 12 dimensions of the residual stream) lets a head output nothing.
- **[MNGREC-70]** (2025-08-23_SparseAttnGate) "Typical matmul ops require N FLOPS on the forward pass and 2N FLOPs on the backwards pass."
  - Establishes: Cost model for backprop through a linear layer: one matmul forward, two backward (gradient for the weights and gradient for the input).
- **[MNGREC-71]** (2025-08-23_SparseAttnGate) "lower minimum lr appear to increase the variance of the final loss, making testing more challenging"
  - Establishes: A tuning observation about the LR floor.
- **[MNGREC-72]** (2025-08-23_SparseAttnGate) "taking the min loss over a grid search will naturally bias to higher variance configurations, which is the opposite of what we want."
  - Establishes: Selection bias in hyperparameter search, stated by a practitioner who was bitten by it.
- **[MNGREC-73]** (2025-08-23_SparseAttnGate) "noting that bfloat16 can lead to very unintuitive consequences."
  - Establishes: bf16 rounding made a compiled Newton-Schulz depend on batch size (2% change), per the same README.
- **[MNGREC-74]** (2025-09-03_FA3) "The main idea of this record is to use Flash Attention v3 instead of Flex Attention."
  - Establishes: Record 29 mechanism.
- **[MNGREC-75]** (2025-09-03_FA3) "We keep the number of tokens per step fixed (`393216`) but pack a variable number of sequences in each batch,"
  - Establishes: Variable-length packing: tokens per step fixed, document count varies, max document length 2048.
- **[MNGREC-76]** (2025-09-03_FA3) "Unfortunately, it expects this value to be an int, so varying it will cause a `torch.compile` to create a new graph."
  - Establishes: A compile constraint shapes the ML: window sizes change in a few discrete stages because each new value recompiles.
- **[MNGREC-77]** (2025-09-10_Yarn) "Longer attention windows take longer to train, but produce models with lower loss."
  - Establishes: The trade the window schedule manages.
- **[MNGREC-78]** (2025-09-10_Yarn) "Without YaRN, there is a substantial spike in validation loss when the attention window is abrubtly increased from 3 to 7."
  - Establishes: Why rotary frequencies are rescaled (YaRN) when the window grows: positions the model never saw during training look out-of-distribution.
- **[MNGREC-79]** (2025-09-10_Yarn) "Plotting validation loss every 125 iterations masks critical issues like loss spikes on attn window updates."
  - Establishes: Coarse logging hides transient failures.
- **[MNGREC-80]** (2025-09-11_VectSigmoidBFloat16) "Apply sigmoid gating to U-Net skip connections; initialize skip weights to -1.5 for better learnability."
  - Establishes: Record 32: bounded gates instead of raw scalars. This record lists an AI system (hiverge.ai) as co-author in the main README.
- **[MNGREC-81]** (2025-09-18_Smear) "attention is a computationally inefficient way to attend to the prior token."
  - Establishes: Smear: add a gated copy of the previous token's embedding to each token before the first layer.
- **[MNGREC-82]** (2025-09-18_Smear) "Approximately, the model finds that (token + 0.07prior_token) is a more useful embedding representation than (token)."
  - Establishes: The learned mixing weight is small (0.07). This is the same idea a bigram table later does at larger scale: give each position cheap information about its left neighbour.
- **[MNGREC-83]** (2025-09-21_DropAttn) "The first attention layer was observed to perform no meaningful contribution to induction heads."
  - Establishes: Record 35 removed the first attention layer after inspecting what trained weights did. Interpretability used as an engineering tool.

Optimizer and schedule refinements (records 39 to 57):

- **[MNGREC-84]** (2025-09-30_CustomBatching) "I drop the batch size by 1/3, and then allow gradients to accumlate in Adam params over 2 steps before updating, whereras Muon params update every step."
  - Establishes: Different parameter groups can have different effective batch sizes: embeddings (sparse gradients) step every other step, matrices every step.
- **[MNGREC-85]** (2025-10-04_Backout) "Information may be valuable for downstream context but not directly useful for the final prediction. A lambda is added such that context added to the residual stream in the first 8 layers can be backed out before the final prediction."
  - Establishes: Backout: subtract a learned fraction of the mid-network residual before the head.
- **[MNGREC-86]** (2025-10-04_Backout) "x -= backout_lambda*x_backout"
  - Establishes: The one line that implements it.
- **[MNGREC-87]** (2025-10-27_FixMuonLR) "Following the theory that effective learning rate is proportional to `sqrt(output_dim)` I have increased `lr_mul` on the MLP up-projection to `2.0`."
  - Establishes: Per-matrix LR scaling by shape, the same issue Moonshot solved with an update-RMS rule (MOONLIGHT-2).
- **[MNGREC-88]** (2025-10-31_AdamSyncGradientHook) "Since the backwards hooks will first be executed for later model layers, their reduce-scatters will start and complete first."
  - Establishes: Overlapping communication with computation: start sending a layer's gradient the moment backprop produces it, instead of after the whole backward pass.
- **[MNGREC-89]** (2025-11-18_RefineSkip) "this gives further evidence that the first 3/4 of the layers are functioning as context builders and the last 1/4 are functioning as predictors."
  - Establishes: An empirical reading of the trained scalars (author's interpretation, not a proven fact).
- **[MNGREC-90]** (2025-11-29_BatchSizeSchedule) "Smaller batch sizes are more token-efficient."
  - Establishes: Half of the batch-size trade-off.
- **[MNGREC-91]** (2025-11-29_BatchSizeSchedule) "Training at higher batch sizes is faster *per-token* than training with a lower batch size for many steps."
  - Establishes: The other half: big batches use the hardware better.
- **[MNGREC-92]** (2025-12-26_LogitRescale) "logits = 23 * torch.sigmoid((logits+5) / 7.5)"
  - Establishes: The "asymmetric rescale" softcap of record 54: logits live in (0, 23). Record 92's CE kernel exploits this fixed bound (MNGREC-115).
- **[MNGREC-93]** (2025-11-29_BatchSizeSchedule) "Notably, two strong models trained with Muon, Kimi K2 and GLM 4.5, both increase batch size mid-training."
  - Establishes: The record author's link to frontier practice (his claim; neither model's report was retrieved here). Contrast QWEN-6: Qwen3.8-Next found batch-size warmup unnecessary with its recipe.
- **[MNGREC-94]** (2025-12-10_SALambdaOnWeights) "The $ W_V $ weight matrix is only 768 by 768, so by changing $ \lambda (W_V x) $ to $ (\lambda W_V) x $ we can save work."
  - Establishes: A pure algebra speedup: scale the small weight matrix instead of the large activation tensor.
- **[MNGREC-95]** (2025-12-10_SALambdaOnWeights) "The problem only disappeared once a `gc.collect()` was added before starting the timer for the run"
  - Establishes: Python garbage collection caused intermittent slow steps. Record 92 freezes GC for the timed loop.
- **[MNGREC-96]** (2025-12-11_NorMuonOptimsAndFixes) "improves upon Muon by normalizing the update variance at the level of individual weight vectors, such as the FFN neurons and Attention head basis vectors."
  - Establishes: What NorMuon (record 41) adds to Muon: after orthogonalisation, rescale each neuron's row of the update so all neurons move by a similar amount.
- **[MNGREC-97]** (2025-12-14_PartialKeyOffset) "This approach gives the queries more freedom to attend to multiple positions at once through a single key."
  - Establishes: Partial key offset: half of each key's dimensions are taken from the previous position. The code comment says it "Enables 1-layer induction".
- **[MNGREC-98]** (2025-12-19_RetieLMHead) "I found that re-tying the Embed and LM Head could significantly decrease step count."
  - Establishes: Record 51 reversed record 8 (untying). Record 53 then ties early and unties at two thirds of training. A trick's sign can flip as the rest of the stack changes.
- **[MNGREC-99]** (2025-12-21_SmoothedScalars) "what's seemed to work best was to zero the gradients for the scalars for 40 steps, while preserving their momentum buffers."
  - Establishes: Freezing the tiny scalar parameters across schedule transitions (batch size, window size) to stop them being thrown around.
- **[MNGREC-100]** (2025-12-29_VeSkipGates) "The biggest change here is the value_embed gates. Loss is around 3.2830 without them."
  - Establishes: Gating value embeddings on context was worth about 0.004 loss in that stack. Compare MNGREC-2, where gating the bigram table did not help.
- **[MNGREC-101]** (2025-12-31_GatesToCompiledAdam) "it appears to be slightly faster and lowers the loss if the Adam optimizer state (the `exp_avg` and `exp_avg_sq` buffers) are stored as float32."
  - Establishes: Weights in bf16, optimizer state in fp32. Same principle as MIXPREC-1.
- **[MNGREC-102]** (2026-01-04_MixedPrecisionInterweavedOptimizer) "Add a mantissa buffer to Muon such that parameter updates can be tracked in float32 even though weights are in bfloat16."
  - Establishes: How to keep bf16 weights without losing small updates: store the low bits separately.
- **[MNGREC-103]** (2026-01-04_MixedPrecisionInterweavedOptimizer) "Without the mantissa tracking the bfloat16 update is substantially detrimental to loss."
  - Establishes: The failure this prevents: an update smaller than bf16's spacing rounds to nothing.
- **[MNGREC-104]** (2026-01-04_MixedPrecisionInterweavedOptimizer) "I observed that the lm_head/embed slightly benefits from a very low beta1 term in Adam (0.5), whereas standard convention is closer to 0.9 for Adam parameters."
  - Establishes: Rare-token rows get large, infrequent gradients; long momentum keeps pushing them after the signal is gone (the author's hypothesis, stated as such).

Attention variants, kernels and hashed tables (records 58 to 91):

- **[MNGREC-105]** (2026-01-07_PairedHeadAttention) "The main idea behind paired head attention is to let queries attend to multiple representations of every position, and have multiple logits for the same position going into the same softmax."
  - Establishes: Paired heads: interleave two heads' keys into one double-length sequence so one softmax ranges over both.
- **[MNGREC-106]** (2026-01-16_FusedSoftcappedEntropy) "The fused kernel avoids materializing this intermediate tensor entirely by using direct indexing to look up target logits on-the-fly"
  - Establishes: What a fused kernel buys: no intermediate tensor written to and read back from GPU memory. This record credits an AI system (Locus) as co-author.
- **[MNGREC-107]** (2026-01-18_UnifiedOptimizers) "The QKVO weight matrices from all 10 attention modules are stored as a single parameter of shape `(10, 4×768, 768)`."
  - Establishes: Parameter banks: all layers' matrices live in one tensor so they can be sharded across GPUs and processed in one batched call.
- **[MNGREC-108]** (2026-01-26-UntieValueEmbeddings) "The latest idea is inspired by the principle of Bigram/Engram Hash embeddings to allow more uncontextualised information into the architecture."
  - Establishes: A second record that names Engram as its inspiration.
- **[MNGREC-109]** (2026-02-06_SparseBigramGradient) "In practice there is much more sparsity as there are plenty of collisions in the hash table."
  - Establishes: A later contributor measured many collisions in the 251,520-row table. Read with MNGREC-6 ("Meaningful hash collisions are rare"): collisions are frequent in count, and the claim is that they rarely matter. The lab L3 can measure both.
- **[MNGREC-110]** (2026-02-06_SparseBigramGradient) "stronger hash functions make no significant difference here, the current hash is close enough to ideal"
  - Establishes: The multiply-XOR-mod hash was checked against stronger hashes for collision rate.
- **[MNGREC-111]** (2026-02-10_ShortWindow) "Stage1 short-sequence curriculum (2048 → 896 → 2048)"
  - Establishes: Record 72: train on shorter documents first. Found by an agent system ("The Station"), which also wrote the short paper embedded in the README.
- **[MNGREC-112]** (2026-02-10_ShortWindow) "modifying only `args.window_size_*` may have **zero effect** (silent no-op),"
  - Establishes: The agent's own paper reports that an earlier "speedup" silently did nothing because it edited a variable the compiled code never read. A caution for anyone (human or agent) running ablations.
- **[MNGREC-113]** (2026-04-22_MuddFormer) "to the last two layers, letting us cut **65 steps** off the schedule (1480 → 1415) while still hitting the 3.28 loss target."
  - Establishes: Record 81: MUDD (Multiway Dynamic Dense Connections, arXiv 2502.12170 per the README; the paper itself was not retrieved) on two layers saved 65 steps.
- **[MNGREC-114]** (2026-07-22_AttentionPacking) "Q/K determine attention routing, while V carries the content mixed by that routing. Keeping the value stream full-width while using a smaller normalized QK geometry reduces projection work without shrinking the residual stream."
  - Establishes: Record 90's idea: where-to-look can be computed in fewer dimensions (96, later 64) than what-to-copy (128).

Record 92 (ANVIL2), further passages:

- **[MNGREC-115]** (2026-08-30_ANVIL2) "Over roughly the first 93 % of the run the training CE is computed against a candidate set (every target in the batch, and every prefix target, plus a per-step duplicate-free stride sweep of negatives) instead of the full 50,304-way softmax"
  - Establishes: Sampled softmax: normalise over about 10k to 25k candidate tokens instead of 50,304. The head matmul is the largest single cost in a small model.
- **[MNGREC-116]** (2026-08-30_ANVIL2) "**This biases the training gradient. Validation is always the full 50,304-way softmax**, so the graded number is unaffected."
  - Establishes: The author's own disclosure of the bias.
- **[MNGREC-117]** (2026-08-30_ANVIL2) "so the honest total is **≈65.3 billion parameters**, of which >99 % is the table, sharded one eighth per rank and read one row-set per step."
  - Establishes: Record 92's model has about 65.3B parameters; the transformer is still 124M-class.
- **[MNGREC-118]** (2026-08-30_ANVIL2) "**37 untimed warmup steps**, against 14 in record #89"
  - Establishes: A disclosed departure: more untimed warmup (needed to capture and check each CUDA graph).
- **[MNGREC-119]** (2026-08-30_ANVIL2) "| 377,280 (record #89's size, this PR's two-channel hashing) | 39.00 / 38.98 | 3.3149 / 3.3152 |"
  - Establishes: Dose-response of table size, small end: with record 89's 377k rows the run ends at 3.315, far above the 3.28 target.
- **[MNGREC-120]** (2026-08-30_ANVIL2) "| 21,150,720 (¼) | 39.35 / 39.36 | 3.2825 / 3.2863 |"
  - Establishes: Quarter-size table: 3.2825 and 3.2863, still above target. Full size (84.6M rows): 3.2791 in the same grid. Two runs each.
- **[MNGREC-121]** (2026-08-30_ANVIL2) "The table is a lookup: no FLOPs, sparse row updates, never on the wire as a whole."
  - Establishes: Why a 65B-parameter table costs 0.17 s of wall time.
- **[MNGREC-122]** (2026-08-30_ANVIL2) "peak memory 53,424 MiB allocated / 64,706 MiB reserved (certification-pool logs)"
  - Establishes: Per-GPU memory of the record on 80 GB H100s. Each rank also holds a 15.13 GiB shard of the table (same README), so a single GPU cannot hold the whole 130 GB table (MNGCODE-5). A single-GPU run of record 92 as shipped is therefore NOT expected to work without changing the table size; the README's "fewer GPUs" advice (MNG-27) predates this record's table.
- **[MNGREC-123]** (2026-08-30_ANVIL2) "Layer 7 is removed whole and layers 4 and 9 lose their attention sublayer, leaving seven attention sublayers `{0,1,2,3,5,8,10}`."
  - Establishes: Depth reduction: the lookup table took over work that layers used to do, so layers were deleted.
- **[MNGREC-124]** (2026-08-30_ANVIL2) "Twin-rail velocity: two EMA rails of the reduced gradient (fast rail on a scheduled beta with plateau 0.93, slow rail on a constant long-horizon beta)"
  - Establishes: ANVIL's "twin rail": two momentum averages with different time constants, blended before orthogonalisation.
- **[MNGREC-125]** (2026-08-30_ANVIL2) "Most rows are n=2."
  - Establishes: The per-mechanism ablation table rests mostly on two runs per row. With a run-to-run std near 1 millinat, treat the per-mechanism seconds as estimates.
- **[MNGREC-126]** (2026-08-30_ANVIL2) "(1) ablations are not strictly additive: interactions are absorbed by the implied rate, which is why it is stated as a normalization convention"
  - Establishes: The author's caveat on the "+33.98 s" decomposition: val-loss changes are converted to seconds at one fitted rate (164 ms per millinat) chosen so the table sums to the total.
- **[MNGREC-127]** (2026-08-30_ANVIL2) "python data/cached_fineweb10B.py 9    # ~1.9 GB; the run uses the first 4 train shards + the val shard"
  - Establishes: Data needed for the record: about 1.9 GB, of which four training shards are used. Inference: at about 100M tokens per shard that is at most 400M tokens seen, consistent with MNG-3 ("under 330M tokens").
- **[MNGREC-128]** (2026-08-30_ANVIL2) "Do not use a torch nightly."
  - Establishes: Reproduction hazard 1 of 5 in the README; a nightly produced NaNs in one attempt.
- **[MNGREC-129]** (2026-08-30_ANVIL2_logs) "the full pool (enough runs for the p<0.01 requirement of rule 2, plus the same-session baseline runs) has not been collected yet."
  - Establishes: A stale file in the same folder: `logs/README.md` still says the pool was not collected, while the main README reports an n=18 certified pool dated 2026-08-31. The main README is the later statement; the logs themselves were not downloaded, so the pool was not independently checked here.
- **[MNGREC-130]** (2026-06-11_RecursiveFromBest) "Annealed row-RMS-scaled Langevin/SGLD exploration noise in NorMuon, zero by cooldown."
  - Establishes: Record 87 (credited to an AI system, "Recursive") added annealed noise to the optimizer along with a faster MLP kernel.
- **[MNGREC-131]** (2026-08-03_FP8MLPBackwardPackedQKV) "Intermediate `pre` activations are reconstructed as `sqrt(post)` rather than stored and reloaded, removing a round trip to HBM."
  - Establishes: A memory-traffic trick specific to ReLU²: since post = relu(pre)², the backward pass can recompute relu(pre) as sqrt(post) instead of storing it.
- **[MNGREC-132]** (2026-05-07_XSAGatedLayers) "`xsa_alphas` is zero-initialized so `tanh(0) = 0` disables the gate at step 0; trained with Adam, no weight decay, replicated across ranks."
  - Establishes: Record 82 pattern, repeated across the repo: add a new mechanism behind a gate initialised to "off", so step 0 is identical to the old model and training decides whether to use it. (The XSA formula in the README subtracts from the attention output its component along the normalised value vector, scaled by this gate.)
- **[MNGREC-133]** (2026-03-22_VarlenMaxDocs) "the size of the `cu_seqlens` tensor (which contains the document offsets in our 1D training batch) matters more than expected."
  - Establishes: Record 78: a metadata tensor's size cost about 0.5 s. The same README gives FineWeb document statistics from 1.45M documents: median 403 tokens, mean 690.

### 2.A Speedrun trick ledger (derived from the extracts above; the extracts govern)

One line per record or record group: what changed, the mechanism in plain words, and the support. "Main README only" means no per-record text exists, so the mechanism sentence is my explanation of a standard technique and should be checked against the cited paper before it is taught as fact.

| Rec. | Time | Change | Mechanism in plain words | Support |
|---|---|---|---|---|
| 1 | 45 min | llm.c baseline | GPT-2 124M, AdamW, 10B FineWeb tokens | MNG-29, MNGREC-38, LLMC |
| 2 | 31.4 | tuned LR, rotary embeddings | LR 3x higher; position encoded by rotating query and key vectors | MNG-30, MNGREC-40, ROPE |
| 3, 4, 6 | 24.9 to 13.1 | Muon, then distributed | orthogonalise each matrix's momentum update with Newton-Schulz; spread that work over the 8 GPUs | MNG-31, MNG-63..71, MUONBLOG, MNGREC-44 |
| 5 | 15.2 | pad embeddings, ReLU², zero-init projections, QK-norm | main README only | MNG-32 |
| 8 | 10.8 | untie embedding and head, RMSNorm after embed, zero-init head | 39M extra parameters that cost no compute | MNGREC-50, 51 |
| 9 | 8.2 | value residual, embed shortcut, momentum warmup, tanh softcap | four one-line changes, code quoted | MNGREC-56..60 |
| 10 | 7.8 | bf16 activations | main README only; see MIXPREC, T_GPT2-4 | MNG-35 |
| 11 | 7.2 | U-net skips, 2x LR | early-layer outputs added into late layers | MNGREC-63 |
| 12, 13 | 5.03, 4.66 | FlexAttention 64K context, window warmup | one long sequence with document masking instead of 1024-token rows; attention window grows during training | MNG-36, 37, MNGREC-13, 27 |
| 14 to 17 | 4.41 to 3.57 | value embeddings and refinements | per-layer token lookup tables mixed into attention values | MNGREC-64, 65 |
| 18 | 3.4 | softcap 30 to 15 | tighter bound on logits | MNGREC-10, 11 |
| 19 | 3.142 | FP8 head, LR floor 0.1 | head matmul in 8-bit floats | MNG-40, FP8 |
| 20, 21 | 2.992, 2.933 | merged QKV, long-short windows, attention scale 0.12, smaller batch | alternate layers see long and short windows | MNGREC-26..29, 66, 67 |
| 22 to 24, 36, 44, 57, 61, 71 | | communication | faster reductions, overlap of gradient sync with compute, parameter banks, sparse row exchange | MNG-73..75, MNGREC-88, 107 |
| 26 | 2.863 | BOS-aligned batches | every sequence starts at a document start | MNGREC-68 |
| 28 | 2.812 | sparse attention gate | heads can output nothing | MNGREC-69 |
| 29 | 2.731 | FlashAttention 3, max doc length 2048 | faster kernel on Hopper GPUs; variable-length packing | MNGREC-74..76 |
| 30, 35 | 2.717, 2.527 | drop first MLP, drop first attention layer | delete layers shown to do little | MNGREC-83 |
| 31 | 2.656 | YaRN | rescale rotary frequencies and attention scale when the window grows | MNGREC-77, 78 |
| 34 | 2.547 | smear | add a gated copy of the previous token embedding | MNGREC-81, 82 |
| 38 | 2.476 | Polar Express | better polynomial for the orthogonalisation step; 10 fewer steps | MNGREC-30, 31, QWEN-17 |
| 39 | 2.447 | Adam every other step | different effective batch size per parameter group | MNGREC-84 |
| 40 | 2.358 | backout | subtract part of the mid-network residual before the head | MNGREC-85, 86 |
| 41, 42, 48 | 2.345 to 2.170 | NorMuon and fixes | per-neuron normalisation of the Muon update | MNGREC-96, 87 |
| 43, 50 | 2.284, 2.128 | cautious weight decay | decay only weights whose update points away from zero | MNGREC-32, 33 |
| 46 | 2.203 | batch size schedule | small batches early, larger later | MNGREC-90, 91, 93 |
| 49 | 2.146 | partial key offset | keys carry part of the previous position | MNGREC-97 |
| 51, 53 | 2.075, 1.988 | re-tie head; multi-token prediction; untie at 2/3 | loss on next 3, then 2, then 1 tokens | MNGREC-98, 7..9 |
| 54 | 1.940 | asymmetric logit rescale | softcap becomes 23·sigmoid((z+5)/7.5) | MNGREC-92 |
| 55, 63, 65, 70 | | value-embedding gates and layout | context-dependent gates on lookups | MNGREC-100, 108 |
| 57 | 1.878 | bf16 weights with mantissa buffer | keep the lost low bits in a side buffer | MNGREC-102, 103 |
| 58, 80 | 1.820, 1.406 | paired-head attention; per-pair Muon | two heads share one softmax | MNGREC-105 |
| 59, 60, 67, 69, 75, 76, 79, 87 | | Triton kernels | fuse several ops into one GPU kernel | MNGREC-106, 131 |
| 62, 68, 71 | 1.655 | hashed bigram embedding | add a row looked up by hash(prev token, token) | MNGREC-1..6, 34, 36, 37, 109, 110 |
| 72 | 1.496 | LR floor 0.15, sequence-length curriculum | short documents first | MNGREC-111, 112 |
| 73, 77, 81, 85 | 1.485 to 1.271 | hyperconnections, MUDD | learned mixing of earlier layers' outputs into later layers | MNGREC-113 |
| 82, 86 | 1.353, 1.266 | learnable XSA | gate that removes part of the attention output | MNGREC-132 |
| 83 | 1.328 | sign trick | random ±1 pattern per n-gram so colliding rows interfere less | MNGCODE-4 |
| 84, 89, 90 | 1.320 to 1.13 | FP8 in MLP and QKV, 96-dim QK | 8-bit matmuls beyond the head; narrower query/key | MNGREC-114, 131 |
| 88 | 1.243 | prefix token prediction auxiliary loss | main README only | MNG table |
| 91 | 1.126 | mask infeasible continuations at validation | main README only; a change to evaluation-time logits, permitted under MNG-58 | MNG table |
| 92 | 0.665 | sampled softmax, 84.6M-row n-gram table, full FP8, ANVIL, depth cut, CUDA graphs | see MNGREC-14..24, 115..129 | ANVIL2 README |

### MNGT2: modded-nanogpt optimization track README (track 3)

https://github.com/KellerJordan/modded-nanogpt/tree/master/records/track_3_optimization

- **[MNGT2-1]** (track_3_optimization/README.md) "Unlike the main NanoGPT speedrun which seeks to minimize *wallclock time* by any means, here we aim to minimize *step count* by improving the optimization algorithm"
  - Establishes: A third track isolates the optimizer question from systems work: fewer steps, any wallclock. Only the head of this 43 KB README was read.

### MNGCODE: modded-nanogpt source files at the record-92 tree (read, not run)

https://github.com/KellerJordan/modded-nanogpt (files saved flat under research/training/mng/)

- **[MNGCODE-1]** (run.sh) "torchrun --standalone --nproc_per_node=8 train_gpt.py"
  - Establishes: The whole launcher. Changing 8 to 1 is the "fewer GPUs" instruction of MNG-27.
- **[MNGCODE-2]** (requirements.txt) "pip install torch==2.10 --index-url https://download.pytorch.org/whl/cu128"
  - Establishes: The pinned torch install line (comment in requirements.txt).
- **[MNGCODE-3]** (track_1_short/ngram_table.py docstring) "every token position t reads two rows of one [NGRAM_VOCAB_SIZE, 768] table -- a bigram row (hash of x[t-1], x[t]) from the first half and a trigram row (hash of x[t-2], x[t-1], x[t]) from the second half."
  - Establishes: Exact data flow of the record-92 n-gram table: one table, two halves, two lookups per position.
- **[MNGCODE-4]** (track_1_short/ngram_table.py docstring) "Each row is multiplied by a +-1 sign row drawn from a small shared pool by an independent hash of the same tokens (the sign trick of #299: rows shared by several n-grams separate by sign)"
  - Establishes: What the "sign trick" of record 83 is. Two n-grams that collide on a row usually get different sign patterns, so the shared row can serve both with less interference. (The second half of that sentence is my reading of "separate by sign".)
- **[MNGCODE-5]** (track_1_short/ngram_table.py docstring) "the table is 65e9 elements (130 GB in bf16), so no rank can hold a replica."
  - Establishes: Why the table is sharded one eighth per GPU.
- **[MNGCODE-6]** (track_1_short/ngram_table.py docstring) "The optimizer is Adam with beta1 = 0 and ONE fp32 second moment per row"
  - Establishes: The table has its own cheap optimizer: no momentum, one number of state per row, so untouched rows cost nothing.
- **[MNGCODE-7]** (track_1_short/ngram_table.py) "NGRAM_SIGN_POOL_ROWS = 8192"
  - Establishes: Size of the shared sign pool.

### MUONBLOG: Keller Jordan, "Muon: An optimizer for hidden layers in neural networks" (2024-12-08)

https://kellerjordan.github.io/posts/muon/

- **[MUONBLOG-1]** (Muon blog, Definition) "Muon is an optimizer for 2D parameters of neural network hidden layers."
  - Establishes: Scope of Muon.
- **[MUONBLOG-2]** (Muon blog, Definition) "scalar and vector parameters of the network, as well as the input and output layers, should be optimized by a standard method such as AdamW."
  - Establishes: Muon is not used for embeddings, head, or scalars.
- **[MUONBLOG-3]** (Muon blog, Results) "Trained a 1.5B parameter transformer to GPT-2 XL level performance on HellaSwag in 10 8xH100-hours. Using AdamW to achieve the same result takes 13.3 hours."
  - Establishes: Muon vs AdamW at 1.5B.
- **[MUONBLOG-4]** (Muon blog, Design) "Muon (MomentUm Orthogonalized by Newton-Schulz) optimizes 2D neural network parameters by taking the updates generated by SGD-momentum, and then applying a Newton-Schulz (NS) iteration as a post-processing step to each of them before applying them to the parameters."
  - Establishes: One-sentence definition of Muon.
- **[MUONBLOG-5]** (Muon blog, Design) "the updates produced by both SGD-momentum and Adam for the 2D parameters in transformer-based neural networks typically have very high condition number. That is, they are almost low-rank matrices, with the updates for all neurons being dominated by just a few directions."
  - Establishes: Empirical motivation.
- **[MUONBLOG-6]** (Muon blog, Design) "We speculate that orthogonalization effectively increases the scale of other "rare directions" which have small magnitude in the update but are nevertheless important for learning."
  - Establishes: Stated as speculation by the author.
- **[MUONBLOG-7]** (Muon blog, Design) "is easy to understand, but we don't use it because it's far too slow."
  - Establishes: Why not SVD.
- **[MUONBLOG-8]** (Muon blog, Design) "Newton-Schulz iterations (Bernstein & Newhouse, 2024; Higham, 2008; Björck and Bowie, 1971; Kovarik, 1970) can be stably run in bfloat16."
  - Establishes: Why NS.
- **[MUONBLOG-9]** (Muon blog, Design) "it suffices to run the NS iteration for only 5 steps."
  - Establishes: Cost of Muon in practice.
- **[MUONBLOG-10]** (Muon blog, Design) "can be as high as around 0.3 without harming the loss curve for Muon-based trainings"
  - Establishes: Blog: singular values may end anywhere in roughly 1 +/- 0.3 (target band [0.7, 1.3]); compare the README's 0.68 to 1.13.

### LLMC: karpathy/llm.c discussion #481, "Reproducing GPT-2 (124M) in llm.c in 90 minutes for $20" (2024-05-28)

https://github.com/karpathy/llm.c/discussions/481

- **[LLMC-1]** (llm.c discussion #481) "Let's reproduce the GPT-2 (124M) in llm.c (~4,000 lines of C/CUDA) in 90 minutes for $20."
  - Establishes: Cost/time of the GPT-2 124M reproduction (8xA100).
- **[LLMC-2]** (llm.c discussion #481) "reproducing this model on one 8X A100 80GB SXM node takes ~90 minutes. For example, on Lambda this node goes for ~$14/hr, so the total cost of reproducing this model today is about $20."
  - Establishes: Cost arithmetic.
- **[LLMC-3]** (llm.c discussion #481) "You can train the model with a single GPU too, it would just take proportionally longer (e.g. ~4-24 hours depending on the GPU)."
  - Establishes: Single-GPU time.
- **[LLMC-4]** (llm.c discussion #481) "we're training a 12-layer GPT-2 (124M), from scratch, on 10B tokens of FineWeb, with max sequence length of 1024 tokens."
  - Establishes: What the run is.
- **[LLMC-5]** (llm.c discussion #481) "We get to 29.9 here, which surpasses GPT-2 (124M) at 29.4. Keep in mind that here we trained for 10B tokens, while GPT-3 models were all trained for 300B tokens."
  - Establishes: HellaSwag at 124M after 10B tokens.
- **[LLMC-6]** (llm.c discussion #481) "python dev/data/fineweb.py --version 10B"
  - Establishes: Exact command: tokenise FineWeb 10B sample.
- **[LLMC-7]** (llm.c discussion #481) "make train_gpt2cu USE_CUDNN=1"
  - Establishes: Exact command: build.
- **[LLMC-8]** (llm.c discussion #481) "-d 524288 requests that the total batch size per single update be ~0.5M tokens."
  - Establishes: Batch size in tokens.
- **[LLMC-9]** (llm.c discussion #481) "-c 0.1 sets the weight decay to 0.1. Only (2D) weights are decayed exactly as in GPT-2, and this number comes from the GPT-3 paper"
  - Establishes: Weight decay recipe.
- **[LLMC-10]** (llm.c discussion #481) "-l 0.0006 sets the maximum learning rate, from GPT-3 paper."
  - Establishes: Peak LR.
- **[LLMC-11]** (llm.c discussion #481) "-u 700 says that we will ramp up the learning rate from 0 to max learning rate over the first 700 iterations, which at total batch size 0.5M is 350M tokens"
  - Establishes: Warmup length.
- **[LLMC-12]** (llm.c discussion #481) "-q 0.0 says that we will decay the learning rate to 0 over the course of training."
  - Establishes: Decay to zero.
- **[LLMC-13]** (llm.c discussion #481) "MFU is short for "Model Flops Utilization"."
  - Establishes: Defines MFU.
- **[LLMC-14]** (llm.c discussion #481) "Running at 4M tokens/s on 8xH100 80GB HBM3!"
  - Establishes: A commenter's H100 throughput (user comment, not the author).

### ENGREADME: deepseek-ai/Engram README

https://github.com/deepseek-ai/Engram

- **[ENGREADME-1]** (README 1. Introduction) "Conditional Memory via Scalable Lookup: A New Axis of Sparsity for Large Language Models"
  - Establishes: Paper title linked from the repo.
- **[ENGREADME-2]** (README 1. Introduction) "we explore **conditional memory** as a complementary sparsity axis, instantiated via **Engram**, a module that modernizes classic $N$-gram embeddings for $\mathcal{O}(1)$ lookup."
  - Establishes: Repo's own summary of Engram.
- **[ENGREADME-3]** (README Key Contributions) "identifying a U-shaped scaling law that guides optimal capacity allocation."
  - Establishes: Sparsity-allocation result.
- **[ENGREADME-4]** (README Key Contributions) "The module employs deterministic addressing, enabling the offloading of massive embedding tables to host memory with minimal inference overhead."
  - Establishes: System claim.
- **[ENGREADME-5]** (README 5. Quick Start) "pip install torch numpy transformers sympy"
  - Establishes: Exact install command.
- **[ENGREADME-6]** (README 5. Quick Start) "python engram_demo_v1.py"
  - Establishes: Exact run command.
- **[ENGREADME-7]** (README 5. Quick Start) "The provided code is a demonstration version intended to illustrate the data flow. It mocks standard components (like Attention/MoE/mHC) to focus on the Engram module."
  - Establishes: The repo ships a mock, not a trainable model.

### ENGDEMO: deepseek-ai/Engram engram_demo_v1.py

https://github.com/deepseek-ai/Engram/blob/main/engram_demo_v1.py

- **[ENGDEMO-1]** (engram_demo_v1.py) "tokenizer_name_or_path: str = "deepseek-ai/DeepSeek-V3""
  - Establishes: Demo downloads the DeepSeek-V3 tokenizer (needs network).
- **[ENGDEMO-2]** (engram_demo_v1.py) "engram_vocab_size: List[int] = field(default_factory=lambda: [129280*5, 129280*5])"
  - Establishes: Demo table sizes per n-gram order.
- **[ENGDEMO-3]** (engram_demo_v1.py) "mix = np.bitwise_xor(mix, tokens[k] * multipliers[k])"
  - Establishes: Multiplicative-XOR hash in code.
- **[ENGDEMO-4]** (engram_demo_v1.py) "head_hash = mix % mod"
  - Establishes: Each head takes the mix modulo its own (prime) table size.
- **[ENGDEMO-5]** (engram_demo_v1.py) "text = "Only Alexander the Great could tame the horse Bucephalus.""
  - Establishes: The demo input sentence (same as Fig. 1 of the paper).

### ENGPAPER: Cheng et al., "Conditional Memory via Scalable Lookup: A New Axis of Sparsity for Large Language Models" (Engram paper, in the repo)

https://github.com/deepseek-ai/Engram/blob/main/Engram_paper.pdf

- **[ENGPAPER-1]** (Abstract) "Transformers lack a native primitive for knowledge lookup, forcing them to inefficiently simulate retrieval through computation."
  - Establishes: The problem statement.
- **[ENGPAPER-2]** (Abstract) "we introduce conditional memory as a complementary sparsity axis, instantiated via Engram, a module that modernizes classic N-gram embedding for O(1) lookup."
  - Establishes: Definition.
- **[ENGPAPER-3]** (Abstract) "Guided by this law, we scale Engram to 27B parameters, achieving superior performance over a strictly iso-parameter and iso-FLOPs MoE baseline."
  - Establishes: Main experimental claim.
- **[ENGPAPER-4]** (Abstract) "(e.g., MMLU +3.4; CMMLU +4.0)"
  - Establishes: Abstract says MMLU +3.4.
- **[ENGPAPER-5]** (Abstract) "BBH +5.0; ARC-Challenge +3.7"
  - Establishes: Reasoning gains.
- **[ENGPAPER-6]** (Abstract) "Multi-Query NIAH: 84.2 → 97.0"
  - Establishes: Long-context gain.
- **[ENGPAPER-7]** (1. Introduction) "Empirical results show that offloading a 100B-parameter table to host memory incurs negligible overhead (< 3%)."
  - Establishes: Offload claim.
- **[ENGPAPER-8]** (1. Introduction) "resolving a common multi-token entity requires consuming multiple early layers of attention and feed-forward networks"
  - Establishes: Motivation: entity recognition costs early layers.
- **[ENGPAPER-9]** (2.2 Tokenizer Compression) "this process achieves a 23% reduction in the effective vocabulary size for a 128k tokenizer"
  - Establishes: Tokenizer compression result.
- **[ENGPAPER-10]** (2.2 Multi-Head Hashing) "we employ K distinct hash heads for each N-gram order n."
  - Establishes: Hash-collision mitigation.
- **[ENGPAPER-11]** (2.2 Multi-Head Hashing) "In practice, φn,k is implemented as a lightweight multiplicative-XOR hash."
  - Establishes: Hash type.
- **[ENGPAPER-12]** (2.3 Context-aware Gating) "The retrieved embeddings et serve as context-independent priors."
  - Establishes: Role of the retrieved vector.
- **[ENGPAPER-13]** (2.3 Context-aware Gating) "if the retrieved memory et contradicts the current context ht, the gate αt tends toward zero, effectively suppressing the noise."
  - Establishes: Role of the gate.
- **[ENGPAPER-14]** (2.3 Context-aware Gating) "Using a kernel size w (set to 4), dilation δ (set to the max N-gram order) and SiLU activation"
  - Establishes: Short causal conv hyperparameters.
- **[ENGPAPER-15]** (2.5 System Efficiency) "During inference, this deterministic nature enables a prefetch-and-overlap strategy."
  - Establishes: Why host-memory offload works.
- **[ENGPAPER-16]** (2.5 System Efficiency) "natural language N-grams inherently follow a Zipfian distribution"
  - Establishes: Basis for the cache hierarchy.
- **[ENGPAPER-17]** (3.1 Optimal Allocation Ratio) "the pure MoE baseline proves suboptimal: reallocating roughly 20%–25% of the sparse parameter budget to Engram yields the best performance."
  - Establishes: U-shaped allocation result.
- **[ENGPAPER-18]** (3.1 Optimal Allocation Ratio) "validation loss improves from 1.7248 (at ρ = 100%) to 1.7109 near the optimum of ρ ≈ 80% (Δ = 0.0139)."
  - Establishes: Magnitude of the gain at 10B scale.
- **[ENGPAPER-19]** (3.1 Optimal Allocation Ratio) "C = 2 × 1020 FLOPs: Ptot ≈ 5.7B and Pact = 568M."
  - Establishes: First compute regime (the superscript is 10^20 in the paper).
- **[ENGPAPER-20]** (3.2 Infinite Memory) "the curve follows a strict power law (linear in log-space), indicating that Engram provides a predictable scaling knob"
  - Establishes: Memory-scaling result.
- **[ENGPAPER-21]** (4 (Table 1)) "MMLU (Acc.) 5-shot 48.6 57.4 60.4 60.6"
  - Establishes: Table 1 row: Dense-4B / MoE-27B / Engram-27B / Engram-40B. Engram-27B minus MoE-27B = +3.0 (the abstract says +3.4).
- **[ENGPAPER-22]** (4 (Table 1)) "BBH (EM) 3-shot 42.8 50.9 55.9 57.5"
  - Establishes: Table 1 BBH row (+5.0).
- **[ENGPAPER-23]** (4 (Table 1)) "HumanEval (Pass@1) 0-shot 26.8 37.8 40.8 38.4"
  - Establishes: Table 1 HumanEval row.
- **[ENGPAPER-24]** (4 (Table 1)) "GSM8K (EM) 8-shot 35.5 58.4 60.6 62.6"
  - Establishes: Table 1 GSM8K row.
- **[ENGPAPER-25]** (4 (Table 1)) "MATH (EM) 4-shot 15.2 28.3 30.7 30.6"
  - Establishes: Table 1 MATH row.
- **[ENGPAPER-26]** (4 (Table 1)) "Validation Set (loss) - 1.768 1.634 1.622 1.610"
  - Establishes: Table 1 validation loss row.
- **[ENGPAPER-27]** (4 (Table 1)) "All models are trained for 262B tokens and are matched in activated parameters (3.8B)."
  - Establishes: Iso-compute setup.
- **[ENGPAPER-28]** (4 (Table 1)) "Engram-27B is iso-parameters with MoE-27B by reallocating parameters from routed experts (72 → 55) to a 5.7B-parameter Engram memory."
  - Establishes: How the 27B model is built.
- **[ENGPAPER-29]** (4.1 Setup) "We utilize a 30-block Transformer"
  - Establishes: Backbone.
- **[ENGPAPER-30]** (4.1 Setup) "we instantiate the module at layers 2 and 15 and set the maximum N-gram size to 3, the number of heads to 8, and the dimension to 1280."
  - Establishes: Engram config.
- **[ENGPAPER-31]** (4.1 Setup) "the embedding parameters are updated using Adam (Kingma, 2014) with a learning rate scaled by 5× and no weight decay, while the convolution parameters are initialized to zero to strictly preserve the identity mapping at the start of training."
  - Establishes: Optimiser treatment of the table.
- **[ENGPAPER-32]** (4.1 Setup) "All models are optimized using Muon"
  - Establishes: Link between the speedrun optimiser and Engram training.
- **[ENGPAPER-33]** (5 (Table 2)) "Engram-27B (46k, 1.63) 4.19 2.84 2.45 13.59 97.6 89.0 95.5 97.0 87.2 4.3 98.6 37.5"
  - Establishes: Table 2 iso-loss row; MQ NIAH 97.0, VT 87.2.
- **[ENGPAPER-34]** (5 (Table 2)) "MoE-27B (50k, 1.63) 4.38 2.91 2.49 14.16 100.0 88.0 92.7 84.2 77.0 4.5 73.0 34.5"
  - Establishes: Table 2 baseline row; MQ NIAH 84.2, VT 77.0.
- **[ENGPAPER-35]** (5.2) "a rigorous architectural comparison must control for this confounding variable by aligning base model loss, rather than merely aligning training steps."
  - Establishes: Methodological point: compare at equal loss.
- **[ENGPAPER-36]** (6.1) "the representations formed at layer 5 of Engram-27B align most closely with those at approximately layer 12 of the MoE baseline."
  - Establishes: Effective-depth evidence (CKA).
- **[ENGPAPER-37]** (6.2) "Layer 2 achieves the best single-layer performance (Val Loss = 1.770)"
  - Establishes: Placement ablation.
- **[ENGPAPER-38]** (6.2) "Removing any of these causes the largest regressions in validation loss."
  - Establishes: Components that matter: multi-branch fusion, gating, tokenizer compression.
- **[ENGPAPER-39]** (6.2) "Allocating capacity to 4-grams is slightly suboptimal under a fixed 1.6B budget"
  - Establishes: 4-grams did not help at that budget.
- **[ENGPAPER-40]** (6.3) "benchmarks suffer a catastrophic collapse, retaining only 29–44% of the original performance (e.g., TriviaQA at 29%)"
  - Establishes: Suppressing Engram at inference.
- **[ENGPAPER-41]** (6.3) "reading comprehension tasks are remarkably resilient, retaining 81–93% (e.g., C3 at 93%)"
  - Establishes: Contrast.
- **[ENGPAPER-42]** (6.4 (Table 4)) "Baseline 9,031.62"
  - Establishes: 4B-Dense baseline throughput, tok/s.
- **[ENGPAPER-43]** (6.4 (Table 4)) "Baseline 6,315.52"
  - Establishes: 8B-Dense baseline throughput, tok/s.
- **[ENGPAPER-44]** (6.4 (Table 4)) "+ 100B Engram (CPU Offload) 8,858.28"
  - Establishes: 4B-Dense on H800: baseline 9,031.62 tok/s vs 8,858.28 tok/s with a 100B table offloaded (baseline figure is in the preceding table row, "Baseline 9,031.62").
- **[ENGPAPER-45]** (6.4 (Table 4)) "+ 100B Engram (CPU Offload) 6,140.02"
  - Establishes: 8B-Dense: baseline 6,315.52 tok/s (row "Baseline 6,315.52") vs 6,140.02 with offload.
- **[ENGPAPER-46]** (6.4) "offloading a 100B-parameter embedding table incurs a negligible throughput penalty, peaking at only 2.8% on the 8B backbone."
  - Establishes: Headline overhead.
- **[ENGPAPER-47]** (Appendix A (Table 5)) "Backbone Optimizer Muon (Jordan et al., 2024)"
  - Establishes: Training recipe.
- **[ENGPAPER-48]** (Appendix A (Table 5)) "Lr Scheduler Step Decay (Bi et al., 2024)"
  - Establishes: Step decay (not cosine) schedule.
- **[ENGPAPER-49]** (Appendix A (Table 5)) "Base Learning Rate 4e-4"
  - Establishes: Peak LR.
- **[ENGPAPER-50]** (Appendix A (Table 5)) "Batch Size 1280"
  - Establishes: Batch size (sequences).
- **[ENGPAPER-51]** (Appendix A (Table 5)) "Sequence Length 4096"
  - Establishes: Sequence length.
- **[ENGPAPER-52]** (Appendix A (Table 5)) "Engram Vocab Size - - 2262400 7239680"
  - Establishes: Engram table slots for the 27B and 40B models.
- **[ENGPAPER-53]** (7. Related Work) "OverEncoding (Huang et al., 2025a) fails to yield meaningful improvements on sparse MoE backbones even under a non-isoparametric setting."
  - Establishes: Positioning versus prior hashed n-gram work.

### QWEN: Qwen Team, "On the Design of Qwen3.8-Next Architecture: Evaluation, Efficiency, and Training Stability" (arXiv 2608.30320, 2026-09-01)

https://arxiv.org/abs/2608.30320

- **[QWEN-1]** (Abstract) "a sparse mixture-of-experts model with 125B parameters, 6B activated per token, and additional 51B parameters of n-gram embedding tables held off the accelerator."
  - Establishes: Architecture of Qwen3.8-Flash-Next (the model that won ARC-AGI-2 for the Chen team).
- **[QWEN-2]** (Abstract) "at 1/3 the activated parameters, 1/3 the training tokens, and roughly 1/9 the training FLOPs."
  - Establishes: Efficiency claim versus the 397B-A17B predecessor (Qwen's own claim).
- **[QWEN-2b]** (Abstract; papers/arxiv-2608.30320.txt lines 14 to 15; added by the final verification pass, 2026-12-10) "On fourteen pre-training benchmarks the model leads the 397B-A17B predecessor on eight and trails it on the rest by at most 2.6 points"
  - Establishes: The benchmark comparison that training chapter 7 states ("eight of fourteen", "at most 2.6 points"). Qwen's own claim.
- **[QWEN-3]** (Abstract) "Token mixing uses a layer-wise hybrid of Gated DeltaNet (GDN) and global attention, with one full-attention layer in every four"
  - Establishes: Hybrid recurrent/attention design.
- **[QWEN-4]** (Abstract) "Capacity is added outside the backbone by a single n-gram embedding layer whose tables are prefetched from host memory."
  - Establishes: The Engram-like component, with host-memory prefetch.
- **[QWEN-5]** (Abstract) "Loss and downstream accuracy do not always move together: enlarging the n-gram vocabulary lowers loss monotonically while downstream accuracy saturates."
  - Establishes: Independent caution about reading loss as capability.
- **[QWEN-6]** (Abstract) "The architecture and the Muon optimizer together shift the optimal learning rate and batch size upwards"
  - Establishes: Muon in a frontier-class training recipe.
- **[QWEN-7]** (2.3 N-gram Embedding) "We use multi-head hashing for embedding lookup (Roy et al., 2022; Huang et al., 2025). The embeddings are further injected into residual stream through contextual gating mechanism (Cheng et al., 2026)."
  - Establishes: Qwen cites the Engram paper (Cheng et al., 2026) for the gating; reference list gives Engram's title.
- **[QWEN-8]** (2.3.1) "A single N-gram embedding layer is sufficient."
  - Establishes: Qwen finds one layer enough (Engram used two: layers 2 and 15).
- **[QWEN-9]** (2.3.1) "We place it at Layer 2, allowing host-memory prefetching to overlap with the computation of the first layer."
  - Establishes: Placement at layer 2 matches Engram.
- **[QWEN-10]** (2.3.2) "The loss varies non-monotonically with vocabulary size and is lowest at 10× (25%), consistent with the allocation sweet spots reported in prior work"
  - Establishes: Fixed-budget sweep agrees with the Engram U-shape for loss.
- **[QWEN-11]** (2.3.2) "The same optimum is not evident in other evaluations. The out-of-domain uncheatable PPL changes little across budgets, and downstream benchmarks show no clear improvement over the MoE-only baseline."
  - Establishes: Contrasts with Engram's downstream gains: under a fixed total parameter budget Qwen saw no clear downstream gain.
- **[QWEN-12]** (2.3.2) "Loss decreases monotonically as the N-gram vocabulary grows, while downstream performance does not follow the same trend."
  - Establishes: Scaling the table beyond budget: loss keeps falling, benchmarks plateau.
- **[QWEN-13]** (2.3.2) "Despite these efforts, we observed no consistent performance gains in our training recipe."
  - Establishes: Qwen tried tokenizer-compression-style and other efficiency tricks without consistent gains.
- **[QWEN-14]** (2.3 Table 7) "w/o N-gram emb. 1.585 62.78 33.43 20.97 32.52 59.21 53.40 54.06 52.13 45.42 45.44"
  - Establishes: Table 7 baseline row (loss 1.585, avg 45.44).
- **[QWEN-15]** (2.3 Table 7) "2nd 1.541 64.71 35.80 21.49 37.32 64.00 57.56 56.64 53.09 45.56 47.94"
  - Establishes: Table 7: layer-2 n-gram embedding (loss 1.541, avg 47.94).
- **[QWEN-16]** (3.1 Optimizer) "We use Muon as the main optimizer"
  - Establishes: Muon at frontier scale in 2026.
- **[QWEN-17]** (3.1 Optimizer) "we adopt the per-step coefficient schedule of the Polar Express method (Amsel et al., 2025), which is minimax-optimal for a given step budget. We set the number of iteration steps to 8"
  - Establishes: Polar Express replaces the fixed NS coefficients; the speedrun also adopted it (record 38).
- **[QWEN-18]** (2.3 N-gram Embedding) "Embedding-based memory offers a complementary dimension for scaling model capacity (Jordan & Koszarsky, 2024;"
  - Establishes: Qwen cites the speedrun authors (Jordan & Koszarsky, 2024) among embedding-memory prior work.

### ARCPAGE: ARC Prize 2026 competition page

https://arcprize.org/competitions/2026

- **[ARCPAGE-1]** (arcprize.org/competitions/2026) "The first ARC-AGI Grand Prize has been awarded."
  - Establishes: Headline of the 2026 page.
- **[ARCPAGE-2]** (arcprize.org/competitions/2026, ARC-AGI-2 table) "1st Yi-Chia Chen @ Fields Model Code | Write-up | Interview 91.3% $427,500"
  - Establishes: ARC-AGI-2 winner, private score, total prize (all tracks).
- **[ARCPAGE-3]** (arcprize.org/competitions/2026, ARC-AGI-2 table) "2nd Tufa Labs Code | Write-up | Interview 90.0% $77,500"
  - Establishes: Second place.
- **[ARCPAGE-4]** (arcprize.org/competitions/2026, ARC-AGI-2 table) "3rd I have an overfitting problem Code | Write-up 87.2% $62,500"
  - Establishes: Third place.
- **[ARCPAGE-5]** (arcprize.org/competitions/2026, ARC-AGI-3 table) "1st Tufa Labs Code | Write-up | Interview 72.6% $40,000"
  - Establishes: ARC-AGI-3 winner.
- **[ARCPAGE-6]** (arcprize.org/competitions/2026, ARC-AGI-3 table) "2nd Yi-Chia Chen @ Fields Model Code | Write-up | Interview 71.2% $15,000"
  - Establishes: ARC-AGI-3 second.
- **[ARCPAGE-7]** (arcprize.org/competitions/2026, Paper awards) "1st Place - $50k PRO-LONG: Programmatic Memory Enables Long-Horizon Reasoning Alexis Fox"
  - Establishes: Paper prize first place.
- **[ARCPAGE-8]** (arcprize.org/competitions/2026, Paper awards) "2nd Place - $20k Looped mdlARC Mithil Vakde"
  - Establishes: Paper prize second place.
- **[ARCPAGE-9]** (arcprize.org/competitions/2026, Paper awards) "3rd Place - $5k OPINE-World: Programmatic World Modeling with Ontology-error-Prioritized Interactive Exploration for ARC-AGI-3 David Courtis"
  - Establishes: Paper prize third place.
- **[ARCPAGE-10]** (arcprize.org/competitions/2026) "We’ll be back in 2027. We’ll have more to share about ARC-AGI-4 in the coming months, and our aim is to launch it in Q1 2027."
  - Establishes: What comes next.

### ARCBLOG: Mike Knoop, "ARC Prize 2026 Results & Analysis" (2026-12-04)

https://arcprize.org/blog/arc-prize-2026-results-analysis

- **[ARCBLOG-1]** (Results & Analysis (Mike Knoop, 2026-12-04)) "Published 04 Dec 2026"
  - Establishes: Date of the analysis.
- **[ARCBLOG-2]** (Results & Analysis) "Four teams crossed 85% on the private ARC-AGI-2 evaluation under Kaggle’s compute limits, with no internet access"
  - Establishes: Headline outcome for ARC-AGI-2.
- **[ARCBLOG-3]** (Results & Analysis) "ARC-AGI-1 took off when models learned to reason at test time. On ARC-AGI-2, reinforcement learning with verifiable rewards made models much better at writing and checking code. On ARC-AGI-3, models began building symbolic models of unfamiliar environments to solve them."
  - Establishes: ARC Prize's account of three capability transitions.
- **[ARCBLOG-4]** (Results & Analysis) "In version 3, nobody tells you the rules, or even the goal."
  - Establishes: What ARC-AGI-3 is.
- **[ARCBLOG-5]** (Results & Analysis) "When we launched in March, frontier AI scored near zero."
  - Establishes: ARC-AGI-3 baseline at launch.
- **[ARCBLOG-6]** (Results & Analysis) "More and more, AI learning activity is happening outside of the weights of the neural network."
  - Establishes: Thesis of the post (symbolic modeling).
- **[ARCBLOG-7]** (Results & Analysis) "Take GPT-6.2 Astra. The base model scored 56% on ARC-AGI-3, but, with a provider adapter that let it carry reasoning state between moves, it scored 100%."
  - Establishes: Frontier-lab claim about harness effect on a closed model (as reported by ARC Prize).
- **[ARCBLOG-8]** (Results & Analysis) "Give the model a record of what it saw and did, then let it search that history with code."
  - Establishes: The PRO-LONG idea in one sentence.
- **[ARCBLOG-9]** (Results & Analysis) "Of the 25 public games, their approach added 18 percentage points on average."
  - Establishes: PRO-LONG gain.
- **[ARCBLOG-10]** (Results & Analysis) "Tufa Labs won the ARC-AGI-3 top score prize with an agent that could write its own emulator and try out a plan before spending a move in the game."
  - Establishes: What the ARC-AGI-3 winner did (blog-level description).
- **[ARCBLOG-11]** (Results & Analysis) "Looped mdlARC reuses the same transformer layers before predicting the next cell."
  - Establishes: Looped transformer in one sentence.
- **[ARCBLOG-12]** (Results & Analysis) "Vakde's 76M-parameter model, trained from scratch, scored 35.69% on the ARC-AGI-2 public leaderboard."
  - Establishes: Official leaderboard number for the looped model.
- **[ARCBLOG-13]** (Results & Analysis) "Four teams crossed 85% and everyone open-sourced their solutions. Yi-Chia Chen @ Fields Model reached 91% on ARC-AGI-2, up from last year’s winning private score of 24.03%."
  - Establishes: Year-on-year jump 24.03% to 91%.
- **[ARCBLOG-14]** (Results & Analysis) "On ARC-AGI-3, Tufa Labs took first with 72.56%."
  - Establishes: ARC-AGI-3 winning score.
- **[ARCBLOG-15]** (Results & Analysis) "Notably, the same two teams took the top two spots on both competitions, in reverse order."
  - Establishes: Pattern across tracks.
- **[ARCBLOG-16]** (Results & Analysis) "3,543 teams entered the ARC-AGI-2 competition and 4,923 entered the ARC-AGI-3 competition."
  - Establishes: Participation.
- **[ARCBLOG-17]** (Results & Analysis) "1st $75k Yi-Chia Chen @ Fields Model 91.25%"
  - Establishes: Score prize and exact private score (page above shows 91.3%).
- **[ARCBLOG-18]** (Results & Analysis) "Yi-Chia Chen @ Fields Model also won the $275k Grand Prize."
  - Establishes: Grand prize holder.
- **[ARCBLOG-19]** (Results & Analysis) "ARC-AGI-3 scores measure how efficiently agents complete levels relative to human players. The $700k ARC-AGI-3 Grand Prize remains unclaimed."
  - Establishes: ARC-AGI-3 scoring and status.
- **[ARCBLOG-20]** (Results & Analysis) "Yi-Chia used the same model on both tracks. On ARC-AGI-2, two agents wrote and tested solutions independently, then a third compared their answers."
  - Establishes: Winner approach summary (ARC-AGI-2).
- **[ARCBLOG-21]** (Results & Analysis) "Tufa kept almost the same Python harness for static puzzles and interactive games. In a game, the agent could use it to test a move before playing it."
  - Establishes: Tufa Labs approach summary.
- **[ARCBLOG-22]** (Results & Analysis) "Our third-place paper winner, OPINE-World, built a Python model of each game. When the next move broke a prediction, the agent revised its rules."
  - Establishes: OPINE-World summary.

### CHEN: Chen and Frieder, "No Silver Bullets for Top-Ranked ARC-AGI-2 & 3 Agents" (Fields Model Initiative technical report; 1st ARC-AGI-2, 2nd ARC-AGI-3)

https://github.com/ycchen-tw/ARC-Forge-2026 (report text); Kaggle paper-track version: https://preprints.friederrrr.org/ARC_Prize_2026_Chen_Frieder.pdf

- **[CHEN-1]** (Abstract) "Both pipelines run on the Codex agent runtime."
  - Establishes: Winning harness is an off-the-shelf coding agent runtime.
- **[CHEN-2]** (Abstract) "No weights are trained on the test games, and there is no learned exploration policy."
  - Establishes: ARC-AGI-3 learning happens in context and files.
- **[CHEN-3]** (Abstract) "To deploy the 176B-parameter LLM alongside concurrent agent sessions, we combine expert pruning, three-bit expert quantization and quantization-aware distillation."
  - Establishes: Compression stack used for the winner.
- **[CHEN-4]** (Abstract) "Our highest-scoring submissions scored 87.22 on ARC-AGI-2 (four L4 GPUs, twelve hours) and 75.56 on ARC-AGI-3 (one RTX PRO 6000, nine hours) on the public leaderboards."
  - Establishes: Public-leaderboard numbers (private final: 91.25 / 71.16 per ARC Prize).
- **[CHEN-5]** (Abstract) "Taken together, our results show that there is no silver bullet: top-ranked performance comes from many complementary design, inference and training choices, not from any single component."
  - Establishes: Authors' own conclusion.
- **[CHEN-6]** (Table 1) "GPU hardware 4×L4 (24 GB each) 1×RTX PRO 6000 (96 GB)"
  - Establishes: Competition hardware.
- **[CHEN-7]** (Table 1) "Time limit 12 h 9h"
  - Establishes: Competition time limits.
- **[CHEN-8]** (2.2) "The 87.22 of the selected ARC-AGI-2 base submission is the highest of its five runs, which average 85.64 (range 84.31–87.22)"
  - Establishes: Run-to-run spread of the same notebook.
- **[CHEN-9]** (2.2) "Scores of a single version span up to 5.00 points on ARC-AGI-2 and 5.94 points on ARC-AGI-3, while the two means of a track differ by less than one point."
  - Establishes: Noise floor for comparisons.
- **[CHEN-10]** (3.1) "Without task-specific fine-tuning, Qwen3.5-35B-A3B reached 12.92%, Qwen3.8-27B about 59%, GLM-5.3-Flash 71.25%, and Qwen3.8-Flash-Next 88.61% at its highest reasoning effort"
  - Establishes: Public-set model comparison under the same tool-integrated protocol.
- **[CHEN-11]** (3.1) "The fine-tuned student starts from the same Qwen3.5-35B-A3B: we pruned its experts from 256 to 128 per MoE layer, reduced the active experts per token from eight to six, and then trained it with supervised fine-tuning on TIR trajectories generated by DeepSeek-V4-Flash. It reached 42.78%."
  - Establishes: Distillation-style fine-tuning of a small student: 42.78% vs 88.61% off-the-shelf.
- **[CHEN-12]** (3.1) "Zeroing its 51B-parameter n-gram embedding tables reduced the score to 71.11%, so we retained them in host memory."
  - Establishes: The winning backbone has a large n-gram embedding table that matters (88.61 to 71.11).
- **[CHEN-13]** (3.2) "executing its own transform() was more accurate than the reported answer in our comparison: +5.4 points (27 wins to 9, p = 0.0039)."
  - Establishes: Run the code, do not trust the stated answer.
- **[CHEN-14]** (3.2) "An image-only variant of the Codex harness scored 51.94 in pass@1 against 85.28 with readable grid values"
  - Establishes: Give the agent machine-readable grids.
- **[CHEN-15]** (3.3) "an independent second solver added 6.11 points of pass@2 over the first solver alone (95% CI [+2.5, +10.4]), and a refiner over the two workspaces added a further 2.92 points"
  - Establishes: Ablation of the solver/refiner design.
- **[CHEN-16]** (3.4) "a variant with a 1M-token per-task cumulative output budget scored 85–86 in pass@1 (86.11 and 85.28 in two revisions), against about 77 on average for the earlier 100k-token variants."
  - Establishes: More test-time compute helped; authors caution the revisions did not isolate it.
- **[CHEN-17]** (7) "The package is 88.98 GB against 185.5 GB for the FP8 checkpoint. Of that, 51.2 GB is the n-gram embedding table, which stays in host memory, and 28.3 GB is the routed experts."
  - Establishes: Package size after compression.
- **[CHEN-18]** (7) "expert pruning keeps 320 of the 512 routed experts in every layer, selected by a gate-weighted statistic we call gEAN."
  - Establishes: Pruning step.
- **[CHEN-19]** (7) "quantization stores the kept experts as 3-bit integers (INT3) fitted with GPTQ [10] and runs them with FP8 activations (W3A8)"
  - Establishes: Quantization step.
- **[CHEN-20]** (7.1) "Qwen3.8-Flash-Next [7] has 176B parameters, of which 51B are the n-gram embedding component (PLE), and about 6B are active per token. Its 48 layers interleave 36 Gated DeltaNet (GDN) recurrent layers [11] with 12 Qwen Sparse Attention (QSA) layers; each mixture-of-experts (MoE) layer routes a token to 10 of 512 experts plus one shared expert."
  - Establishes: Architecture of the model that won ARC-AGI-2 (efficient: 176B total, ~6B active, hybrid recurrent/sparse attention, n-gram table).
- **[CHEN-21]** (7.1) "zeroing the n-gram tables costs 17.5 and 14.6 points respectively"
  - Establishes: Cost of removing the table at high and low effort.
- **[CHEN-22]** (7.2) "Uniform pruning with REAP [12] to 256 experts costs 6.25 points on ARC-AGI-2; pruning to 128 collapses the output protocol (13.19)."
  - Establishes: Pruning cost.
- **[CHEN-23]** (7.2) "Pruning did not improve decoding speed at batch 1 (216.0→214.0 tok/s)"
  - Establishes: Pruning here is for memory, not speed.
- **[CHEN-24]** (7.4) "Quantization-aware distillation (QAD) trains the compressed student to reproduce the 512-expert FP8 teacher."
  - Establishes: Definition of QAD as used.
- **[CHEN-25]** (7.4) "We therefore freeze the INT3 codes and train what moves continuously—per-group scales, router, dense projections and the shared expert—by distillation"
  - Establishes: What is trained in QAD.
- **[CHEN-26]** (7.4) "Reverse KL scored 85.00 pass@1 against 82.31 for forward and 81.63 for the same-day base"
  - Establishes: Reverse-KL vs forward-KL distillation.
- **[CHEN-27]** (11.1) "The ARC-AGI-2 run, r4, trains LoRA adapters."
  - Establishes: LoRA used for RL on ARC-AGI-2.
- **[CHEN-28]** (11) "Against its starting model, r4@30 gained 4.2 ± 1.7 points of strict accuracy on 60 held-out tasks at its 40k training budget."
  - Establishes: RL gain was small and measured on a small held-out set.
- **[CHEN-29]** (11) "v8@20 changed the full-game score by +1.5 ± 2.7 points at a 1M-token budget and by −1.5 ± 2.5 at 1.5M"
  - Establishes: RL on ARC-AGI-3 gave no clear gain.
- **[CHEN-30]** (12.2) "In every case the first number was real and its attribution was wrong."
  - Establishes: Retracted conclusions: lesson for evaluation.
- **[CHEN-31]** (2.3) "“G4” denotes the RTX PRO 6000 development machine."
  - Establishes: In this report only, 'G4' names an RTX PRO 6000 box; that this equals Colab's G4 runtime is NOT confirmed in any retrieved source.

### LOOPED: Mithil Vakde, "Looped mdlARC: 37% on ARC-AGI-2 Kaggle with a 100M transformer trained from scratch" (2nd place paper award)

https://mvakde.github.io/blog/looped-mdlarc/

- **[LOOPED-1]** (Looped mdlARC blog) "The 37% model is a 100M looped autoregressive transformer. It was pretrained offline on ARC puzzles and then finetuned on the hidden tasks' demos inside Kaggle’s 12 hrs on 4xL4s."
  - Establishes: What the model is and how it is adapted.
- **[LOOPED-2]** (Looped mdlARC blog) "70% takes 3.7 H200 hours, about $13."
  - Establishes: Cost of the 19M model run.
- **[LOOPED-3]** (Looped mdlARC blog) "On ARC Data Squeeze, an 8.4M model went from 47.44 to 66.25 with looping."
  - Establishes: Effect of looping (author measurement).
- **[LOOPED-4]** (Looped mdlARC blog) "For months, my 1B non-looped models plateaued at 30–32% on Kaggle (the best was 33.89). I added loops in the last 3 days of the competition."
  - Establishes: Looping gave a jump over scaling a non-looped model.
- **[LOOPED-5]** (Looped mdlARC blog) "Train from scratch on the 1,307 public tasks (about 2M tokens) and score as high as you can on ARC-AGI-1 and ARC-AGI-2, with any architecture and any compute."
  - Establishes: ARC Data Squeeze benchmark definition.
- **[LOOPED-6]** (Looped mdlARC blog, Appendix A.1) "Pretraining. One run of 440 epochs, 14.1 hours on 8 B300 GPUs (about $600)."
  - Establishes: Pretraining cost of the 37% model.
- **[LOOPED-7]** (Looped mdlARC blog, Appendix A.1) "Test-time fine-tuning. On Kaggle, the whole model is fine-tuned for 180 epochs on the demo pairs of the hidden tasks"
  - Establishes: Test-time training step.
- **[LOOPED-8]** (Looped mdlARC blog, Appendix A.1) "The optimiser is NorMuon"
  - Establishes: Speedrun optimiser reused.
- **[LOOPED-9]** (Looped mdlARC blog, Appendix A.1) "Frontier LLMs, working in a coding agent, then wrote two kinds of generator programs, each checked automatically and none reviewed by a person"
  - Establishes: Synthetic data generation by LLM-written programs.
- **[LOOPED-10]** (Looped mdlARC blog) "Today's frontier reasoning LLMs obv score far higher, but 37% is nowhere near this model’s ceiling."
  - Establishes: Author concedes frontier LLMs are far ahead.
- **[LOOPED-11]** (Looped mdlARC blog) "Code: github.com/mvakde/mdlARC (tag v3.1-nov2026, MIT-0)"
  - Establishes: Where the code is.

### MDLREADME: mvakde/mdlARC README

https://github.com/mvakde/mdlARC

- **[MDLREADME-1]** (README Quick start) "One NVIDIA GPU with FlashAttention 2 (A100, H100 or H200 class)."
  - Establishes: GPU requirement for the looped-mdlARC baseline (Colab G4 is not listed).
- **[MDLREADME-2]** (README Quick start) "The ARC-AGI-1 baseline below trains the 8.4M-parameter d256 ×6 looped model from scratch, then decodes the evaluation set."
  - Establishes: What the quick start does.
- **[MDLREADME-3]** (README Quick start) "git clone https://github.com/mvakde/mdlARC.git && cd mdlARC"
  - Establishes: Exact command.
- **[MDLREADME-4]** (README Quick start) "python dataset_building_scripts/download_and_group.py"
  - Establishes: Exact command.
- **[MDLREADME-5]** (README Quick start) "python launch_run.py --config specs/data_squeeze/arc1_d256x6.json"
  - Establishes: Exact command.
- **[MDLREADME-6]** (README Quick start) "The d256 run took about 3 hours on one H100. Expect roughly 62 to 66 top-2 and 76 to 77 oracle"
  - Establishes: Time and expected score of the lab.
- **[MDLREADME-7]** (README Quick start) "Add --preview to print the resolved plan without running anything."
  - Establishes: A free dry-run flag.
- **[MDLREADME-8]** (README layout) "unit tests (CPU): python -m pytest -q tests"
  - Establishes: Unit tests run on CPU.

### ADSREADME: mvakde/arc-data-squeeze README

https://github.com/mvakde/arc-data-squeeze

- **[ADSREADME-1]** (README Records) "mdlARC v2: 3D RoPE, ARC-AGI-2 tasks added | 75M | 44* | 7* | 2 hours on an RTX 5090, $0.67"
  - Establishes: A 75M model reaches 44% ARC-AGI-1 for under $1 of compute.
- **[ADSREADME-2]** (README Quick start) "python prepare_data.py"
  - Establishes: Exact command.
- **[ADSREADME-3]** (README Rules) "From scratch. No LLMs or pretrained models anywhere in the pipeline."
  - Establishes: Benchmark rule.

### PROLONG: Fox et al., "PRO-LONG: Programmatic Memory Enables Long-Horizon Reasoning" (arXiv 2607.20064; 1st paper award)

https://arxiv.org/abs/2607.20064

- **[PROLONG-1]** (Abstract) "PRO-LONG addresses the tradeoff by keeping a complete, structured interaction log and using programmatic tools to search this history efficiently."
  - Establishes: Core idea.
- **[PROLONG-2]** (Abstract) "PRO-LONG improves over this baseline agent by an average of 18.0 percentage points across frontier models, and matches or exceeds state-of-the-art specialized harnesses (up to 97.4% best@2) while using 4.2–5.8× fewer tokens."
  - Establishes: Reported gains on ARC-AGI-3 public games.

### OPINE: Courtis, Li, Sanner, "OPINE-World" (arXiv 2607.01531; 3rd paper award)

https://arxiv.org/abs/2607.01531

- **[OPINE-1]** (Abstract) "we improve the Relative Human Action Efficiency score of Claude Opus 4.8 high from 1.5% to 78.4% and GPT-5.5 high from 0.5% to 84.3% on the ARC-AGI-3 benchmark."
  - Establishes: Reported improvement by a programmatic world model wrapper (authors' claim).

### AA: Artificial Analysis, "Intelligence Benchmarking" methodology page (Intelligence Index v5.0.2)

https://artificialanalysis.ai/methodology/intelligence-benchmarking

- **[AA-1]** (Methodology, Intelligence Index) "Artificial Analysis Intelligence Index v5.0.2 incorporates 9 evaluations: AA-Briefcase v1.1, AutomationBench-AA, GDP.pdf, FrontierCode-AA 2.0, Terminal-Bench 4.1, AA-Omniscience v1.1, HLE-Diamond, CritPt v2 (Hard Subset), and Terminal-Bench-Science 0.1.0."
  - Establishes: Which evaluations compose the index.
- **[AA-2]** (Methodology, Intelligence Index) "The Intelligence Index is calculated as a weighted average across four categories: Knowledge Work (25%), Coding (25%), Science (25%), and General (25%)."
  - Establishes: How the index is aggregated.
- **[AA-3]** (Methodology, Intelligence Index) "Like all evaluation metrics, it has limitations and may not apply directly to every use case."
  - Establishes: The site itself states limits.
- **[AA-4]** (Methodology, Intelligence Index) "The Artificial Analysis Intelligence Index is a primarily text-based, English-language evaluation suite."
  - Establishes: Scope limit: text, English.
- **[AA-5]** (Methodology, Intelligence Index) "We benchmark visual reasoning, speech inputs and multilingual performance separately from the Intelligence Index."
  - Establishes: What is outside the index.
- **[AA-6]** (Methodology, Intelligence Index) "AA-Briefcase v1.1 91 tasks across 4 scenarios 1 Agentic task completion with file outputs Combined Elo from pairwise comparisons on rubric-graded task success, analytical quality and presentation quality 15%"
  - Establishes: Table row: knowledge work, 15% weight, Elo-scored.
- **[AA-7]** (Methodology, Intelligence Index) "AutomationBench-AA 657 tasks 1 SaaS workflow automation with REST API tools Objective completion, with zero credit for tasks that trigger a guardrail violation 5%"
  - Establishes: Table row.
- **[AA-8]** (Methodology, Intelligence Index) "GDP.pdf 100 tasks across 10 domains 5 Free-form answer grounded in a long PDF Rubric judge, All-pass 5%"
  - Establishes: Table row.
- **[AA-9]** (Methodology, Intelligence Index) "FrontierCode-AA 2.0 1323 Code changes to open-source repositories Tests and a rubric judge; failing any blocking check scores zero 15%"
  - Establishes: Table row: coding, 15%.
- **[AA-10]** (Methodology, Intelligence Index) "Terminal-Bench 4.1 66 3 Terminal-based task execution Test suite pass/fail, pass@1 10%"
  - Establishes: Table row.
- **[AA-11]** (Methodology, Intelligence Index) "Terminal-Bench-Science 0.1 70 (5 domains) 3 Terminal-based task execution Test suite pass/fail, pass@1 15%"
  - Establishes: Table row.
- **[AA-12]** (Methodology, Intelligence Index) "CritPt v2 (Hard Subset) 40 (hard subset of 70) 5 Python Functions, Symbolic Expressions, Numerical Answers Official grading server, pass@1 10%"
  - Establishes: Table row.
- **[AA-13]** (Methodology, Intelligence Index) "AA-Omniscience v1.1 3,000 1 Open Answer Accuracy (10%) and 1 - Hallucination Rate (5%) as separate components 15%"
  - Establishes: Table row: general knowledge and hallucination.
- **[AA-14]** (Methodology, Intelligence Index) "HLE-Diamond 1,000 (500 reasoning, 500 knowledge) 1 Open Answer Answer matcher, pass@1 10%"
  - Establishes: Table row.
- **[AA-15]** (Methodology, General Testing Parameters) "Temperature: 0 for non-reasoning models, 0.6 for reasoning models (unless another temperature is recommended by the model lab)"
  - Establishes: Sampling settings.
- **[AA-16]** (Methodology, General Testing Parameters) "Reasoning models: Maximum output tokens allowed, as disclosed by model creators (custom setting for each reasoning model)"
  - Establishes: Reasoning models get their max budget.
- **[AA-17]** (Methodology, General Testing Parameters) "Scoring methodology: We generally use pass@1 scoring across our evaluations, where a model must produce the correct answer on its first attempt."
  - Establishes: pass@1.
- **[AA-18]** (Methodology, General Testing Parameters) "we use the token counts reported by each model's API provider where available, to accurately report the cost of running the Intelligence Index."
  - Establishes: Index cost reporting.
- **[AA-19]** (Methodology, LLM Grading) "Answer matcher: we give the LLM the correct answer and ask whether the model's response is semantically equivalent to it, even if phrased differently."
  - Establishes: LLM grader type 1.
- **[AA-20]** (Methodology, LLM Grading) "Rubric judge: we give the judge a rubric written for the task and ask whether the response meets each criterion."
  - Establishes: LLM grader type 2.
- **[AA-21]** (Methodology, LLM Grading) "Pairwise judge: we give the judge two submissions for the same task and ask which is better."
  - Establishes: LLM grader type 3.
- **[AA-22]** (Methodology, AA-Briefcase) "the combined AA-Briefcase v1.1 Elo is frozen at the time of a model's addition and normalized as clamp((Elo - 500) / 2000). The Elo scale is anchored to GPT-5.5 (medium) at 1000"
  - Establishes: How an Elo-type score is mapped into the index.
- **[AA-23]** (Methodology, AA-Omniscience) "Models are scored using the AA-Omniscience Net Score, which assigns points for correct answers, subtracts points for hallucinated responses, and keeps abstentions neutral, rewarding abstentions over incorrect guesses"
  - Establishes: Hallucination-aware scoring.
- **[AA-24]** (Methodology, AA-Omniscience) "We filtered out saturated questions, removed the 600 questions published in the v1 public set, added new questions, and updated questions that were ambiguous or had errors. Scores are not directly comparable with v1."
  - Establishes: Benchmarks are retired when saturated or published; scores break across versions.
- **[AA-25]** (Methodology, CritPt v2) "a fixed, private list of 40 of the 70 CritPt problems, selected to remove the 30 problems that seven frontier models solved in all five attempts at the time CritPt v2 was launched."
  - Establishes: Selection of problems by current-model failure.
- **[AA-26]** (Methodology, AA-AnalystAgent) "AA-AnalystAgent is a privately held benchmark; the question set, reference answers, and source files are not publicly released, to limit contamination risk"
  - Establishes: Private sets as contamination defence.
- **[AA-27]** (Methodology, Grading update) "Grading update (November 2026): We adopted Cognition's updated trajectory scanner and LLM judge review of attempts with advisory scanner findings, and regraded all models on their existing attempts, as part of Intelligence Index v5.0.2."
  - Establishes: Grading changes cause retroactive re-scores.
- **[AA-28]** (Methodology, Version History) "Removed GPQA Diamond from the Intelligence Index"
  - Establishes: Version 4.2 dropped GPQA Diamond.
- **[AA-29]** (Methodology, Version History) "Removed Humanity's Last Exam from the Intelligence Index"
  - Establishes: Version 5.0 removed HLE (and added HLE-Diamond).
- **[AA-30]** (Methodology, Version History) "Rebalanced category weights: Knowledge Work (25%), Coding (25%), Science (25%), General (25%)"
  - Establishes: Version 5.0 re-weighting.
- **[AA-31]** (Methodology, Version History) "Version 5.0.2 November 2026 to current"
  - Establishes: Current version at 2026-12-10.

### CHINCHILLA: Hoffmann et al., "Training Compute-Optimal Large Language Models" (2022)

https://arxiv.org/abs/2203.15556

- **[CHINCHILLA-1]** (Abstract) "we find that for compute-optimal training, the model size and the number of training tokens should be scaled equally: for every doubling of model size the number of training tokens should also be doubled."
  - Establishes: Chinchilla rule.
- **[CHINCHILLA-2]** (Abstract) "Chinchilla, that uses the same compute budget as Gopher but with 70B parameters and 4× more more data."
  - Establishes: The test model.
- **[CHINCHILLA-3]** (Abstract) "We find that current large language models are significantly undertrained"
  - Establishes: Main finding.
- **[CHINCHILLA-4]** (1 Introduction) "training a more compute-optimal 70B model, called Chinchilla, on 1.4 trillion tokens."
  - Establishes: Chinchilla token count.
- **[CHINCHILLA-5]** (Section 1, Introduction) "Instead, we find that model size and the number of training tokens should be scaled in equal proportions."
  - Establishes: The Chinchilla rule in the authors' words: double compute, then multiply both parameters and tokens by about 1.4.
- **[CHINCHILLA-6]** (Section 3.1, Approach 1) "find that 𝑎 = 0.50 and 𝑏 = 0.50—as summarized in Table 2."
  - Establishes: Fitted exponents, approach 1 (N_opt ∝ C^a, D_opt ∝ C^b).
- **[CHINCHILLA-7]** (Section 3.2, Approach 2) "𝑎 = 0.49 and 𝑏 = 0.51—as summarized in Table 2."
  - Establishes: Approach 2 agrees.
- **[CHINCHILLA-8]** (Table 2) "3. Parametric modelling of the loss 0.46 (0.454, 0.455) 0.54 (0.542, 0.543) Kaplan et al. (2020) 0.73 0.27"
  - Establishes: Approach 3 gives 0.46 and 0.54; the Kaplan row (0.73, 0.27) is what Chinchilla overturned. Three methods, one conclusion.
- **[CHINCHILLA-9]** (Table 3) "400 Million 1.92e+19 1/29, 968 8.0 Billion 1 Billion 1.21e+20 1/4, 761 20.2 Billion 10 Billion 1.23e+22 1/46 205.1 Billion"
  - Establishes: The table behind the "about 20 tokens per parameter" rule of thumb: 400M parameters with 8.0B tokens, 1B with 20.2B, 10B with 205.1B (columns: parameters, FLOPs, FLOPs in Gopher units, tokens). The ratio 20 is my division; the paper does not state it as a rule. Speedrun contrast: 124M parameters would want about 2.5B tokens by this table, the llm.c baseline used 10B, and record 92 uses under 0.33B (MNG-3). The speedrun optimises wallclock to a fixed loss, a different objective.
- **[CHINCHILLA-10]** (Section 1) "for the same compute budget a smaller model trained on more data will perform better."
  - Establishes: The practical claim, tested by training Chinchilla (70B) against Gopher (280B).

### KAPLAN: Kaplan et al., "Scaling Laws for Neural Language Models" (2020)

https://arxiv.org/abs/2001.08361

- **[KAPLAN-1]** (Abstract) "The loss scales as a power-law with model size, dataset size, and the amount of compute used for training, with some trends spanning more than seven orders of magnitude."
  - Establishes: Scaling-law statement.
- **[KAPLAN-2]** (Abstract) "optimally compute-efficient training involves training very large models on a relatively modest amount of data and stopping significantly before convergence."
  - Establishes: The 2020 recipe that Chinchilla later revised.
- **[KAPLAN-3]** (Section 1.2, equation 1.1) "αN ∼ 0.076, Nc ∼ 8.8 × 1013 (non-embedding parameters)"
  - Establishes: Loss as a power law in parameter count, L(N) = (Nc/N)^αN, with αN about 0.076. (The extraction flattens 10^13 to "1013".)
- **[KAPLAN-4]** (Section 1.2) "doubling the number of parameters yields a loss that is smaller by a factor 2−αN = 0.95."
  - Establishes: What an exponent of 0.076 means in practice: doubling the model cuts loss by 5%. Gains are real and slow.
- **[KAPLAN-5]** (Section 1.1) "every time we increase the model size 8x, we only need to increase the data by roughly 5x to avoid a penalty."
  - Establishes: Kaplan's data-scaling claim (D ∝ N^0.74), the one Chinchilla revised to roughly 1:1.
- **[KAPLAN-6]** (Section 1.1) "Model performance depends most strongly on scale, which consists of three factors: the number of model parameters N (excluding embed- dings), the size of the dataset D, and the amount of compute C used for training."
  - Establishes: The three axes. Note "excluding embeddings": the convention of not counting lookup parameters is from 2020 and is exactly what Engram and the speedrun's n-gram tables exploit.

### HAGELE: Hägele et al., "Scaling Laws and Compute-Optimal Training Beyond Fixed Training Durations" (2024)

https://arxiv.org/abs/2405.18392

- **[HAGELE-1]** (Abstract) "scale and training research has been needlessly complex due to reliance on the cosine schedule, which prevents training across different lengths for the same model size."
  - Establishes: Problem with cosine.
- **[HAGELE-2]** (Abstract) "constant learning rate and cooldowns — and find that it scales predictably and reliably similar to cosine."
  - Establishes: Alternative schedule.
- **[HAGELE-3]** (Abstract) "stochastic weight averaging yields improved performance along the training trajectory, without additional training costs"
  - Establishes: Weight averaging.

### ADAMW: Loshchilov and Hutter, "Decoupled Weight Decay Regularization"

https://arxiv.org/abs/1711.05101

- **[ADAMW-1]** (Abstract) "L2 regularization and weight decay regularization are equivalent for standard stochastic gradient descent (when rescaled by the learning rate), but as we demonstrate this is not the case for adaptive gradient algorithms, such as Adam."
  - Establishes: Why AdamW exists.
- **[ADAMW-2]** (Abstract) "we propose a simple modification to recover the original formulation of weight decay regularization by decoupling the weight decay from the optimization steps taken w.r.t. the loss function."
  - Establishes: The fix.

### MIXPREC: Micikevicius et al., "Mixed Precision Training" (2017)

https://arxiv.org/abs/1710.03740

- **[MIXPREC-1]** (Abstract) "we recommend maintaining a single-precision copy of weights that accumulates the gradients after each optimizer step"
  - Establishes: FP32 master weights.
- **[MIXPREC-2]** (Abstract) "we propose loss-scaling to preserve gradient values with small magnitudes."
  - Establishes: Loss scaling.
- **[MIXPREC-3]** (Abstract) "This nearly halves memory requirements and, on recent GPUs, speeds up arithmetic."
  - Establishes: Benefit.

### FP8: Micikevicius et al., "FP8 Formats for Deep Learning" (2022)

https://arxiv.org/abs/2209.05433

- **[FP8-1]** (Abstract) "two encodings - E4M3 (4-bit exponent and 3-bit mantissa) and E5M2 (5-bit exponent and 2-bit mantissa)."
  - Establishes: FP8 formats.
- **[FP8-2]** (Abstract) "effectively matching the result quality achieved by 16-bit training sessions."
  - Establishes: Claim.

### LORA: Hu et al., "LoRA: Low-Rank Adaptation of Large Language Models"

https://arxiv.org/abs/2106.09685

- **[LORA-1]** (Abstract) "We propose Low-Rank Adaptation, or LoRA, which freezes the pre-trained model weights and injects trainable rank decomposition matrices into each layer of the Transformer architecture"
  - Establishes: Definition.
- **[LORA-2]** (Abstract) "LoRA can reduce the number of trainable parameters by 10,000 times and the GPU memory requirement by 3 times."
  - Establishes: Savings vs full fine-tuning GPT-3 175B with Adam.
- **[LORA-3]** (4.1) "random Gaussian initialization for A and zero for B"
  - Establishes: Init: ΔW = BA is zero at the start of training (the paper states this in the same sentence).
- **[LORA-4]** (Section 4.1) "W0 + ∆W = W0 + BA, where B ∈ Rd×r , A ∈ Rr×k"
  - Establishes: The whole method: the update to a d×k weight is the product of a d×r and an r×k matrix, with r small.
- **[LORA-5]** (Section 4.1) "We use a random Gaussian initialization for A and zero for B, so ∆W = BA is zero at the beginning of training."
  - Establishes: The adapter starts as a no-op. Same pattern as the speedrun's zero-initialised gates (MNGREC-132).
- **[LORA-6]** (Section 4.2) "On GPT-3 175B, we reduce the VRAM consumption during training from 1.2TB to 350GB."
  - Establishes: Where the memory saving comes from: no optimizer state for frozen weights. The base model still has to fit.
- **[LORA-7]** (Section 4.2) "the checkpoint size is reduced by roughly 10,000× (from 350GB to 35MB)"
  - Establishes: With r = 4 on query and value projections, per the same sentence. An adapter is a small file you can swap.

### QLORA: Dettmers et al., "QLoRA: Efficient Finetuning of Quantized LLMs"

https://arxiv.org/abs/2305.14314

- **[QLORA-1]** (Abstract) "reduces memory usage enough to finetune a 65B parameter model on a single 48GB GPU while preserving full 16-bit finetuning task performance."
  - Establishes: QLoRA headline.
- **[QLORA-2]** (Abstract) "4-bit NormalFloat (NF4), a new data type that is information theoretically optimal for normally distributed weights (b) Double Quantization to reduce the average memory footprint by quantizing the quantization constants, and (c) Paged Optimizers to manage memory spikes."
  - Establishes: QLoRA ingredients.
- **[QLORA-3]** (Section 1) "regular 16-bit finetuning of a LLaMA 65B parameter model [57] requires more than 780 GB of GPU memory."
  - Establishes: The baseline QLoRA's "single 48GB GPU" claim is measured against.
- **[QLORA-4]** (Abstract) "(a) 4-bit NormalFloat (NF4), a new data type that is information theoretically optimal for normally distributed weights (b) Double Quantization to reduce the average memory footprint by quantizing the quantization constants, and (c) Paged Optimizers to manage memory spikes."
  - Establishes: QLoRA's three components.

### DISTILL: Hinton et al., "Distilling the Knowledge in a Neural Network"

https://arxiv.org/abs/1503.02531

- **[DISTILL-1]** (Abstract) "Caruana and his collaborators [1] have shown that it is possible to compress the knowledge in an ensemble into a single model which is much easier to deploy"
  - Establishes: Distillation origin.
- **[DISTILL-2]** (Section 1) "is to use the class probabilities produced by the cumbersome model as “soft targets” for training the small model."
  - Establishes: Definition of distillation targets: the teacher's full probability vector, not the single correct label.
- **[DISTILL-3]** (Section 1) "is to raise the temperature of the final softmax until the cumbersome model produces a suitably soft set of targets."
  - Establishes: Why temperature appears in distillation: it exposes the teacher's small probabilities, which carry the similarity structure between classes.

### BPE: Sennrich et al., "Neural Machine Translation of Rare Words with Subword Units"

https://arxiv.org/abs/1508.07909

- **[BPE-1]** (Abstract) "making the NMT model capable of open-vocabulary translation by encoding rare and unknown words as sequences of subword units."
  - Establishes: Subword units for open vocabulary.
- **[BPE-2]** (Section 3.2) "We iteratively count all symbol pairs and replace each occurrence of the most frequent pair (‘A’, ‘B’) with a new symbol ‘AB’."
  - Establishes: The BPE training loop in one sentence.
- **[BPE-3]** (Section 3.2) "The final symbol vocabulary size is equal to the size of the initial vocabulary, plus the number of merge operations – the latter is the only hyperparameter of the algorithm."
  - Establishes: Vocabulary size = base symbols + merges. In minbpe: 256 bytes + merges (MINBPE-1).

### FINEWEB: Penedo et al., "The FineWeb Datasets: Decanting the Web for the Finest Text Data at Scale"

https://arxiv.org/abs/2406.17557

- **[FINEWEB-1]** (Abstract) "we introduce FineWeb, a 15-trillion token dataset derived from 96 Common Crawl snapshots that produces better-performing LLMs than other open pretraining datasets."
  - Establishes: FineWeb.
- **[FINEWEB-2]** (Abstract) "FineWeb-Edu, a 1.3-trillion token collection of educational text filtered from FineWeb."
  - Establishes: FineWeb-Edu.
- **[FINEWEB-3]** (Abstract) "The performance of a large language model (LLM) depends heavily on the quality and size of its pretraining dataset."
  - Establishes: Data matters.

### INSTRUCT: Ouyang et al., "Training language models to follow instructions with human feedback" (InstructGPT)

https://arxiv.org/abs/2203.02155

- **[INSTRUCT-1]** (Abstract) "outputs from the 1.3B parameter InstructGPT model are preferred to outputs from the 175B GPT-3, despite having 100x fewer parameters."
  - Establishes: Post-training matters.
- **[INSTRUCT-2]** (Abstract) "Making language models bigger does not inherently make them better at following a user's intent."
  - Establishes: Motivation for alignment.
- **[INSTRUCT-3]** (Section 3.1) "Step 1: Collect demonstration data, and train a supervised policy."
  - Establishes: RLHF step 1 is ordinary supervised fine-tuning on human demonstrations; steps 2 and 3 (reward model from comparisons, then PPO) follow in the same section.

### DPO: Rafailov et al., "Direct Preference Optimization"

https://arxiv.org/abs/2305.18290

- **[DPO-1]** (Abstract) "allowing us to solve the standard RLHF problem with only a simple classification loss."
  - Establishes: DPO idea.

### R1: DeepSeek-AI, "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning"

https://arxiv.org/abs/2501.12948

- **[R1-1]** (Abstract) "the reasoning abilities of LLMs can be incentivized through pure reinforcement learning (RL), obviating the need for human-labeled reasoning trajectories."
  - Establishes: RL for reasoning.
- **[R1-2]** (Section 2.2, Reward Design) "Our rule-based reward system mainly consists of two types of rewards: accuracy rewards and format rewards."
  - Establishes: What "verifiable reward" means in R1-Zero: a program checks the final answer and the output format. No learned reward model.

### GRPO: Shao et al., "DeepSeekMath" (introduces GRPO)

https://arxiv.org/abs/2402.03300

- **[GRPO-1]** (1 Introduction) "we introduce Group Relative Policy Optimization (GRPO), a variant of Proximal Policy Optimization (PPO), that enhances mathematical reasoning abilities while concurrently optimizing the memory usage of PPO."
  - Establishes: GRPO.

### LLAMA3: Meta, "The Llama 3 Herd of Models"

https://arxiv.org/abs/2407.21783

- **[LLAMA3-1]** (Abstract) "Our largest model is a dense Transformer with 405B parameters and a context window of up to 128K tokens."
  - Establishes: Frontier open dense model.
- **[LLAMA3-2]** (1 Introduction) "we pre-train a model with 405B parameters on 15.6T tokens using a context window of 8K tokens."
  - Establishes: Pretraining scale.
- **[LLAMA3-3]** (1 Introduction) "We align the model with human feedback in several rounds, each of which involves supervised finetuning (SFT) on instruction tuning data and Direct Preference Optimization"
  - Establishes: Post-training recipe.
- **[LLAMA3-4]** (Table 3) "Peak Learning Rate 3 × 10−4 1.5 × 10−4 8 × 10−5 Activation Function SwiGLU Vocabulary Size 128,000 Positional Embeddings RoPE (θ = 500, 000)"
  - Establishes: Llama 3 hyperparameters for 8B, 70B and 405B: peak LR falls as the model grows; SwiGLU; 128,000-token vocabulary; RoPE.
- **[LLAMA3-5]** (Section 3.2) "Our token vocabulary combines 100K tokens from the tiktoken3 tokenizer with 28K additional tokens to better support non-English languages."
  - Establishes: A frontier tokenizer is still BPE (tiktoken) plus extensions.

### DSV3: DeepSeek-AI, "DeepSeek-V3 Technical Report"

https://arxiv.org/abs/2412.19437

- **[DSV3-1]** (Abstract) "a strong Mixture-of-Experts (MoE) language model with 671B total parameters with 37B activated for each token."
  - Establishes: MoE sizes.
- **[DSV3-2]** (Abstract) "We pre-train DeepSeek-V3 on 14.8 trillion diverse and high-quality tokens, followed by Supervised Fine-Tuning and Reinforcement Learning stages"
  - Establishes: Training pipeline.
- **[DSV3-3]** (Abstract) "DeepSeek-V3 requires only 2.788M H800 GPU hours for its full training."
  - Establishes: Compute.
- **[DSV3-4]** (Abstract) "sets a multi-token prediction training objective for stronger performance."
  - Establishes: MTP.
- **[DSV3-5]** (3.3) "we introduce an FP8 mixed precision training framework and, for the first time, validate its effectiveness on an extremely large-scale model."
  - Establishes: FP8 at scale.
- **[DSV3-6]** (Table 1) "in USD $5.328M $0.238M $0.01M $5.576M"
  - Establishes: DeepSeek's stated compute cost: pre-training, context extension, post-training, total. Pre-training is 95.6% of it (my division), matching Karpathy's framing (T_DEEP).
- **[DSV3-7]** (Table 1 caption) "Training costs of DeepSeek-V3, assuming the rental price of H800 is $2 per GPU hour."
  - Establishes: The assumption behind the dollars: 2,788K H800 GPU-hours at $2. Rental cost of the final run only; see DSV3-9.
- **[DSV3-8]** (Section 2.2, MTP in Inference) "during inference, we can directly discard the MTP modules and the main model can function independently and normally. Additionally, we can also repurpose these MTP modules for speculative decoding to further improve the generation latency."
  - Establishes: Multi-token prediction as a training signal first and a free draft model second. The ARC 2026 teams use the Qwen3.8 MTP head exactly this way (ARC3RD-3, TUFA-12).

- **[DSV3-9]** (Section 1) "the aforementioned costs include only the official training of DeepSeek-V3, excluding the costs associated with prior research and ablation experiments on architectures, algorithms, or data."
  - Establishes: The paper's own caveat on the $5.576M figure. Quote the two together or not at all.

### BERNSTEIN: Bernstein and Newhouse, "Old Optimizer, New Norm: An Anthology"

https://arxiv.org/abs/2409.20325

- **[BERNSTEIN-1]** (Abstract) "after switching off exponential moving averages, each method is equivalent to steepest descent under a particular norm."
  - Establishes: Theory behind Muon.

### MOONLIGHT: Liu et al. (Moonshot AI), "Muon is Scalable for LLM Training"

https://arxiv.org/abs/2502.16982

- **[MOONLIGHT-1]** (Abstract) "Scaling law experiments indicate that Muon achieves ∼ 2× computational efficiency compared to AdamW with compute optimal training."
  - Establishes: Muon at scale (Moonshot).
- **[MOONLIGHT-2]** (Abstract) "(1) adding weight decay and (2) carefully adjusting the per-parameter update scale."
  - Establishes: What it took to scale Muon.
- **[MOONLIGHT-3]** (Abstract) "We identify two crucial techniques for scaling up Muon: (1) adding weight decay and (2) carefully adjusting the per-parameter update scale."
  - Establishes: What had to change to take Muon from the speedrun to a 16B MoE. Compare MNGREC-41 (zero weight decay was best in the short run).
- **[MOONLIGHT-4]** (Abstract) "we introduce Moonlight, a 3B/16B-parameter Mixture-of-Expert (MoE) model trained with 5.7T tokens using Muon."
  - Establishes: The scale of the evidence: 3B active, 16B total, 5.7T tokens.
- **[MOONLIGHT-5]** (Section 2.2) "we show that Muon’s update RMS varies depending on the shape of the parameters"
  - Establishes: Why per-matrix scaling is needed: Adam's update size is roughly shape-independent, Muon's is not.

### ROPE: Su et al., "RoFormer: Enhanced Transformer with Rotary Position Embedding"

https://arxiv.org/abs/2104.09864

- **[ROPE-1]** (Abstract) "RoPE encodes the absolute position with a rotation matrix and meanwhile incorporates the explicit relative position dependency in self-attention formulation."
  - Establishes: RoPE.

### GQA: Ainslie et al., "GQA: Training Generalized Multi-Query Transformer Models"

https://arxiv.org/abs/2305.13245

- **[GQA-1]** (Abstract) "grouped-query attention (GQA), a generalization of multi-query attention which uses an intermediate (more than one, less than number of query heads) number of key-value heads."
  - Establishes: GQA.

### GLU: Shazeer, "GLU Variants Improve Transformer"

https://arxiv.org/abs/2002.05202

- **[GLU-1]** (Abstract) "We offer no explanation as to why these architectures seem to work; we attribute their success, as all else, to divine benevolence."
  - Establishes: SwiGLU paper's own statement on why it works (none).

### T_GPT2: Karpathy, "Let's reproduce GPT-2 (124M)" (YouTube auto-captions)

https://www.youtube.com/watch?v=l8pRSuU81PU

- **[T_GPT2-1]** ([95:54]) "so use numbers that have lots of powers of two in them so 16 is a good number 8 24 32 48 These are nice numbers but don't use something like 17 uh because that will run very inefficiently on a GPU"
  - Establishes: Batch sizes in powers of two.
- **[T_GPT2-2]** ([120:23]) "flash attention comes from this paper from uh Stanford in 2022 and it's this incredible algorithm for performing attention so um and running it a lot faster"
  - Establishes: FlashAttention intro.
- **[T_GPT2-3]** ([121:08]) "it's a kernel Fusion that torch compile cannot find and the reason that it cannot find it is that it um requires an algorithmic rewrite of how attention is actually"
  - Establishes: Why FlashAttention is not auto-fused.
- **[T_GPT2-4]** ([85:25]) "if you're willing to go down to float 16 or B float 16 you can actually get time 16x performance all the way to 312 Tera flops"
  - Establishes: Low-precision tensor-core speedup (A100 numbers).
- **[T_GPT2-5]** ([139:54]) "cosine DK learning rate schedule um it's got a warm-up and it's got a cosine DEC to 10% over some Horizon"
  - Establishes: GPT-3 style schedule.
- **[T_GPT2-6]** ([148:51]) "all models use a weight decay of 0.1 to provide a small amount of regularization"
  - Establishes: Weight decay 0.1.
- **[T_GPT2-7]** ([137:19]) "now next up they say we clip the gra Global Norm of the gradient at 1.0"
  - Establishes: Gradient clipping at 1.0.
- **[T_GPT2-8]** ([45:16]) "you can follow even on a CPU I think to a decent extent"
  - Establishes: Karpathy says the early part can be followed on a CPU "to a decent extent" (no torch.compile at that point).

### T_TOK: Karpathy, "Let's build the GPT Tokenizer" (YouTube auto-captions)

https://www.youtube.com/watch?v=zduSFxRajkE

- **[T_TOK-1]** ([4:51]) "issues with large language models can't you know not able to do spelling tasks very easily that's usually due to tokenization simple string processing can be difficult for the large language model to perform natively"
  - Establishes: Tokenization causes visible failures.
- **[T_TOK-2]** ([21:29]) "all of our text would be stretched out over very very long sequences of bytes"
  - Establishes: Why raw bytes are not used.
- **[T_TOK-3]** ([22:21]) "we turn to the bite pair encoding algorithm which will allow us to compress these bite sequences um to a variable amount"
  - Establishes: BPE as compression of bytes.

### T_DEEP: Karpathy, "Deep Dive into LLMs like ChatGPT" (YouTube auto-captions)

https://www.youtube.com/watch?v=7xTGNNLPyMI

- **[T_DEEP-1]** ([43:21]) "it's an internet text token simulator and so that is not by itself useful yet because what we want is what's called an assistant"
  - Establishes: Base model vs assistant.
- **[T_DEEP-2]** ([60:21]) "these stages in post training are going to be computationally much less expensive most of the computational work all of the massive data centers um and all of the sort of heavy compute and millions of dollars are the pre-training stage"
  - Establishes: Cost split pretraining vs post-training.
- **[T_DEEP-3]** ([130:09]) "it is the last third major stage and it's a different way of training language models"
  - Establishes: RL as third stage.


Sources added in the second pass (2026-12-10):

### ADAM: Kingma and Ba, "Adam: A Method for Stochastic Optimization" (arXiv 1412.6980)

https://arxiv.org/abs/1412.6980 (local: papers/adam-1412.6980.txt, downloaded by the foundations track; abstract read)

- **[ADAM-1]** (Abstract) "based on adaptive estimates of lower-order mo- ments."
  - Establishes: Adam keeps running estimates of the gradient's mean and of its square, per parameter. Every optimizer in this file (AdamW, Muon's momentum, the n-gram table's beta1 = 0 row Adam) is a variation on that.

### LLMCREADME: karpathy/llm.c README

https://github.com/karpathy/llm.c (local: research/repos/llm.c.README.md, downloaded by the foundations track; quick-start sections read)

- **[LLMCREADME-1]** (quick start (CPU)) "OMP_NUM_THREADS=8 ./train_gpt2"
  - Establishes: The CPU path exists. Full block in the README: `chmod u+x ./dev/download_starter_pack.sh`, `./dev/download_starter_pack.sh`, `make train_gpt2`, then this line.
- **[LLMCREADME-2]** (quick start (CPU)) "init from them in C and train for 40 steps on tineshakespeare with AdamW (using batch size 4, context length only 64)"
  - Establishes: What the CPU quick start does: fine-tunes the real GPT-2 124M weights for 40 steps. ("tineshakespeare" is the README's spelling.) Runtime on the reader's i5 is not stated.
- **[LLMCREADME-3]** (quick start) "LLMs in simple, pure C/CUDA with no need for 245MB of PyTorch or 107MB of cPython."
  - Establishes: What llm.c is: the speedrun's baseline is this C/CUDA trainer plus a PyTorch reference `train_gpt2.py`.

### NANOGPT: karpathy/nanoGPT README

https://github.com/karpathy/nanoGPT (local: research/repos/nanoGPT.README.md; quick start and finetuning sections read)

- **[NANOGPT-1]** (quick start) "python train.py config/train_shakespeare_char.py --device=cpu --compile=False --eval_iters=20 --log_interval=1 --block_size=64 --batch_size=12 --n_layer=4 --n_head=4 --n_embd=128 --max_iters=2000 --lr_decay_iters=2000 --dropout=0.0"
  - Establishes: A complete CPU training command for a 4-layer character-level GPT. Preceded by `pip install torch numpy transformers datasets tiktoken wandb tqdm` and `python data/shakespeare_char/prepare.py`.
- **[NANOGPT-2]** (quick start) "Not bad for ~3 minutes on a CPU, for a hint of the right character gestalt."
  - Establishes: The author's runtime on his machine ("a macbook"). Not measured on the reader's laptop.
- **[NANOGPT-3]** (quick start) "On one A100 GPU this training run takes about 3 minutes and the best validation loss is 1.4697."
  - Establishes: The GPU reference for the full-size char model (6 layers, 6 heads, 384 channels, context 256): a target number for a Colab run.
- **[NANOGPT-4]** (finetuning) "Finetuning is no different than training, we just make sure to initialize from a pretrained model and train with a smaller learning rate."
  - Establishes: The operational definition of fine-tuning, in one sentence from a repo.

### NANOCHAT: karpathy/nanochat README and runs/runcpu.sh

https://github.com/karpathy/nanochat (local: research/repos/nanochat.README.md, nanochat.runcpu.sh, nanochat.speedrun.sh; README read, scripts skimmed)

- **[NANOCHAT-1]** (README intro) "you can train your own GPT-2 capability LLM (which cost ~$43,000 to train in 2019) for only $48"
  - Establishes: Karpathy's 2026 cost claim for GPT-2-grade capability: about 2 hours on an 8xH100 node per the same sentence.
- **[NANOCHAT-2]** (Time-to-GPT-2 Leaderboard) "The GPT-2 CORE score is 0.256525."
  - Establishes: nanochat's target is a downstream metric (CORE), not validation loss. A different and arguably sturdier speedrun target than 3.28 loss, since evaluation-time tricks on loss (MNG-58) do not apply.
- **[NANOCHAT-3]** (README) "nanochat is written and configured around one single dial of complexity - the depth of the transformer."
  - Establishes: One integer sets width, heads, LR and training horizon. Useful for labs: shrink depth to fit the tier.
- **[NANOCHAT-4]** (README) "It dramatically shrinks the LLM that is being trained to make things fit into a reasonable time interval of a few ten minutes of training. You will not get strong results in this way."
  - Establishes: `runs/runcpu.sh` is the CPU path, with the author's own expectation-setting. Install with `uv sync --extra cpu`.
- **[NANOCHAT-5]** (runs/runcpu.sh) "# I tuned this run to complete in about 30 minutes on my MacBook Pro M3 Max."
  - Establishes: The CPU script (depth 6) is tuned for an M3 Max. The reader's 2018 i5 will be several times slower; not measured.
- **[NANOCHAT-6]** (Acknowledgements) "which gamified the nanoGPT repo with clear metrics and a leaderboard, and borrows a lot of its ideas and some implementation for pretraining."
  - Establishes: nanochat says it borrows from modded-nanogpt. This is the retrieved evidence that speedrun ideas reached a second, larger codebase.

### MINBPE: karpathy/minbpe README

https://github.com/karpathy/minbpe (local: research/repos/minbpe.README.md, minbpe.basic.py, minbpe.exercise.md)

- **[MINBPE-1]** (quick start) "tokenizer.train(text, 256 + 3) # 256 are the byte tokens, then do 3 merges"
  - Establishes: The smallest BPE demo: `from minbpe import BasicTokenizer`, train on "aaabdaaabac", encode gives `[258, 100, 258, 97, 99]`.
- **[MINBPE-2]** (tests) "$ pytest -v ."
  - Establishes: The repo has tests runnable on CPU, and `exercise.md` gives a build-it-yourself progression.

### PEFT: huggingface/peft README

https://github.com/huggingface/peft (local: research/training/peft-README.md, fetched 2026-12-10; Quickstart read)

- **[PEFT-1]** (Quickstart) "For the Qwen/Qwen2.5-3B-Instruct model, you're only training 0.1193% of the parameters!"
  - Establishes: A concrete LoRA size on a 3B model with `LoraConfig(r=16, lora_alpha=32, task_type=TaskType.CAUSAL_LM)`.
- **[PEFT-2]** (Quickstart) "# prints: trainable params: 3,686,400 || all params: 3,089,625,088 || trainable%: 0.1193"
  - Establishes: The expected output of `model.print_trainable_parameters()`: 3.7M of 3.09B. A lab can reproduce this line without training anything.
- **[PEFT-3]** (Quickstart) "pip install peft"
  - Establishes: The install line. The Quickstart then calls `get_peft_model(model, peft_config)` and `model.save_pretrained("qwen2.5-3b-lora")`.

### QWENCARD: Qwen3.8-Flash-Next model card (Hugging Face)

https://huggingface.co/Qwen/Qwen3.8-Flash-Next (local: research/training/qwen3.8-flash-next-modelcard.md and -config.json; overview and usage sections read, benchmark HTML tables not extracted)

- **[QWENCARD-1]** (Model Overview) "Number of Parameters: 125B with 6B activated, plus 51B n-gram embedding and 4B MTP"
  - Establishes: The parameter budget in the vendor's words: 125B MoE with 6B active, a 51B lookup table, a 4B multi-token-prediction head. 125 + 51 = 176, the "176B total" of CHEN.
- **[QWENCARD-2]** (Model Overview) "N-gram Embedding: 20,000,000 (bigrams/trigrams at layer 2)"
  - Establishes: 20M rows, bigrams and trigrams, injected at layer 2. Arithmetic (mine): 20M rows × hidden 2560 = 51.2B.
- **[QWENCARD-3]** (Model Overview) "Hidden Layout: 12 × (3 × (Gated DeltaNet → MoE) → 1 × (Qwen Sparse Attention → MoE))"
  - Establishes: 48 layers; three of every four are linear-recurrent (Gated DeltaNet), one is sparse attention.
- **[QWENCARD-4]** (Model Overview) "Number of Activated Experts: 10 Routed + 1 Shared"
  - Establishes: Of 512 experts per layer, 10 are chosen per token plus one always-on shared expert.
- **[QWENCARD-5]** (Highlights) "This experimental preview of the architecture that will underpin Qwen4"
  - Establishes: The vendor's positioning of the model.
- **[QWENCARD-6]** (Highlights) "Embeddings provide a unique axis for parameter scaling that requires less computation and is more amenable to offloading than Mixture-of-Experts (MoE)."
  - Establishes: The vendor's rationale for the table: it can sit in host RAM. The card never uses the word "Engram".
- **[QWENCARD-7]** (Highlights) "we eliminate traditional batch-size warmups and start directly at the target batch size"
  - Establishes: The card repeats QWEN-6; opposite to the speedrun's batch-size schedule (MNGREC-90, 91).
- **[QWENCARD-8]** (Model Overview) "Context Length: 262,144 natively and extensible up to 1,000,000 tokens."
  - Establishes: Context length.

### ARC3RD: itsuitsuki, 3rd place ARC-AGI-2 write-up

Local: research/training/arc/3rd-itsuitsuki-WRITEUP.md (downloaded by the first pass from the team's GitHub mirror, not read then; read in full now). The Kaggle original did not load.

- **[ARC3RD-1]** (summary) "The final notebook placed 3rd of 3543 teams with 87.22."
  - Establishes: Placement and private score as the team states them.
- **[ARC3RD-2]** (summary) "The same thing got public/private as 77.22/87.22, **78.06/88.06, 77.64/84.31, 83.06/83.89** four times"
  - Establishes: Four submissions of one configuration: public 77.22 to 83.06, private 83.89 to 88.06. Run-to-run spread of 4 to 6 points on an identical notebook, which is larger than most of the gaps between top teams.
- **[ARC3RD-3]** (Solution) "the model's own multi-token-prediction (MTP) head as the drafter for speculative decoding, with 3 draft tokens per step"
  - Establishes: Speculative decoding with the model's own MTP head (see DSV3-8 for the idea).
- **[ARC3RD-4]** (Model) "An n-gram embedding table with 20M bigram and trigram entries (51B parameters) is also added at layer 2."
  - Establishes: A third independent description of the table, matching QWENCARD-2.
- **[ARC3RD-5]** (Model) "which halves occupied memory into 51 GB."
  - Establishes: The table in FP8 is 51 GB (one byte per parameter) and lives in host memory.
- **[ARC3RD-6]** (Model) "We keep 448 of the 512 routed experts in every layer, ranked by REAP [6]."
  - Establishes: Light pruning (12.5% of experts removed) compared with the winner's 320.
- **[ARC3RD-7]** (Ablations table) "| Experts per layer | 448 against 512 without AZ-Focus, first attempts | 73.61 against 64.86 |"
  - Establishes: Pruning raised the score by 8.75 points here. Inference (mine, consistent with their text on concurrency): a smaller model leaves more GPU memory for KV cache and so more parallel attempts in 12 hours; the gain is throughput, not model quality.
- **[ARC3RD-8]** (Harness) "we check the validity (backtest) by running every `transform` or `solve` function in the code on every training pair."
  - Establishes: The core harness check: a candidate program must reproduce every demonstration pair.
- **[ARC3RD-9]** (Serving) "Verification still uses the full vocabulary, so the output distribution is unchanged"
  - Establishes: The property that makes speculative decoding safe: the draft only proposes; the main model's distribution decides.

### FORGE: ycchen-tw/ARC-Forge-2026 READMEs (1st ARC-AGI-2, 2nd ARC-AGI-3)

https://github.com/ycchen-tw/ARC-Forge-2026 (local: research/training/arc/ARC-Forge-README.md, -agi2-README.md, -agi3-README.md; read)

- **[FORGE-1]** (README) "Qwen3.8-Flash-Next with the routed experts pruned from 512 to 320 per layer (gEAN saliency), experts quantized to INT3 (GPTQ, Humming uint3 g128 format), then quantization-aware distillation against the 512-expert FP8 teacher on the student's own trajectories ("QAD R")."
  - Establishes: The winner's compression pipeline in one sentence: prune, 3-bit quantize, then distill from the unpruned FP8 model on the student's own agent runs.
- **[FORGE-2]** (README) "an sglang v0.5.20 fork"
  - Establishes: Serving engine. Tufa used a vLLM 0.29 fork (TUFA-11), 3rd place a vLLM 0.30 fork; all three top teams forked an open inference server.
- **[FORGE-3]** (README) "OpenAI's codex CLI 0.154.0 with our patches, driving the model through a tool-using workspace"
  - Establishes: The agent loop is an existing open-source coding agent, not custom.
- **[FORGE-4]** (README) "ARC-AGI-2 runs on Kaggle's 4×L4 machine (128 concurrent sessions); ARC-AGI-3 runs on one RTX PRO 6000 (110 concurrent games)."
  - Establishes: Concurrency: the 12-hour budget is spent on many parallel sessions.
- **[FORGE-5]** (README) "One final per track adds an RL weight delta on top."
  - Establishes: RL was applied as a small delta on one of the two finals per track, consistent with CHEN's modest RL gains.

### TUFA: Tufa Labs (1st ARC-AGI-3, 2nd ARC-AGI-2): milestone blog, code repos, supplementary site

Sources: milestone-1 blog post of 2026-07-01 (research/training/arc/tufalabs-blog-duck-harness.txt); https://github.com/Tufalabs/duck-harness READMEs; https://github.com/Tufalabs/arc-prize-2026 READMEs and docs (tufalabs-final-*.md, fetched 2026-12-10); https://tufalabs.github.io/arc-writeups/supplementary/overview.html and ten sub-pages (tufalabs-supp-*.html/.txt, fetched 2026-12-10). The three Kaggle write-ups (paper, ARC2, ARC3) did NOT load; everything below is from the repos and the supplementary pages, which by their own statement hold "the detail behind" the write-ups, not the main arguments.

- **[TUFA-1]** (supplementary overview) "This material was written by AI agents and human reviewed."
  - Establishes: Provenance of every supplementary page. Treat numbers as the team's, with that caveat.
- **[TUFA-2]** (arc3/README.md) "An LLM plays each game from a persistent Python REPL, where it can inspect frames, write code and send actions."
  - Establishes: The ARC-AGI-3 design: the model is given a Python session and the game as an object in it.
- **[TUFA-3]** (arc3/README.md) "the seal agent, as submitted: the duck's control loop, with a world model the model writes"
  - Establishes: The submitted agent ("Seal") is the milestone-1 "Duck" loop plus a simulator of the game that the model itself writes in Python.
- **[TUFA-4]** (arc2/README.md) "An LLM solves each task in a persistent Python REPL and places its answer grids there."
  - Establishes: The ARC-AGI-2 solver is the same pattern. The team says in interview that essentially all of the ARC-3 system transferred (T_ARC2-5).
- **[TUFA-5]** (milestone-1 blog) "The agent harness is built around Qwen 3.6 27B FP8. We run it on the 25 public games with 20 tries for each game. Our mean score across all public games is 1.6002 +/- 0.4475."
  - Establishes: The June 2026 baseline: 1.6 (percent) with a 27B model. Five months later the same loop with a newer model scores about 62 to 70 (TUFA-8, T_ARC2-2).
- **[TUFA-6]** (supp. ARC2 ablations) "At 12 hours, the 45 runs score 81.2 on average (standard deviation 4.2, range 71.3–90.0)"
  - Establishes: Their simulated 12-hour ARC-AGI-2 runs: mean 81.2, sd 4.2 across settings. A single Kaggle submission is one draw from a wide distribution.
- **[TUFA-7]** (supp. ARC2 ablations) "Showing the grids as text instead of images costs 6.2 points, and pruning old rounds instead of writing a summary costs 4.7."
  - Establishes: The two largest harness effects on ARC-AGI-2: image input and summarising (not truncating) history.
- **[TUFA-8]** (supp. ARC3 ablations) "At 8:40, the 108 runs score 62.2 on average (standard deviation 4.4, range 52.0–73.6), and are still gaining 2.3 points per hour."
  - Establishes: ARC-AGI-3 simulated runs; score still rising at the time limit, so throughput converts to score.
- **[TUFA-9]** (supp. ARC3 ablations) "It explains 33% of the variance between runs (26% adjusted)."
  - Establishes: All ten harness parameters together explain a third of run-to-run variance; the rest is noise of single plays. Honest statistics worth showing to readers.
- **[TUFA-10]** (supp. ARC3 ablations, results table) "| The world model | optional | mandatory | −3.5 ± 2.0 | 27 / 27 | | | none | −2.7 ± 2.1 | 27 / 27 |"
  - Establishes: Forcing the model to write a world model hurts (−3.5), removing the option hurts (−2.7): letting the model decide was best. Effects are a few points with ±2 intervals.
- **[TUFA-11]** (supp. throughput) "4× L4: 22 GiB usable each, compute capability 8.9, PCIe | 1× RTX PRO 6000 Blackwell: 95 GiB, compute capability 12.0"
  - Establishes: The Kaggle hardware as the team measured it: ARC-AGI-2 on four L4s, ARC-AGI-3 on one RTX PRO 6000 Blackwell. Host memory 173 and 175 GiB per the same table; engine "vLLM v0.29.0 with our fork".
- **[TUFA-12]** (supp. throughput) "ARC2’s keeps 307 in every layer, chosen with REAP (router-weighted expert activation pruning) on the model’s own ARC2 play. ARC3’s keeps 108–268 per layer, 205 on average"
  - Establishes: Tufa pruned harder than the winner (307 of 512; and 205 on average for ARC-3) and stayed at 4-bit (NVFP4), where the winner went to 320 experts at 3 bits.
- **[TUFA-13]** (supp. throughput) "The unpruned checkpoint takes 74.3 GiB of the RTX card against 49.0 GiB at 307 experts"
  - Establishes: What pruning buys in memory: 25 GiB of a 95 GiB card freed for KV cache, i.e. more concurrent games.
- **[TUFA-14]** (supp. throughput) "the four L4s generated 536 tokens per second in late September, before speculative decoding, and about 1,000 as submitted."
  - Establishes: Serving work roughly doubled tokens per second on fixed hardware.
- **[TUFA-15]** (supp. RL training) "The tested Flash-Next recipes did not establish an additional gain, even in sample."
  - Establishes: Tufa's RL on the big model did not help measurably. With CHEN's small gains and T_ARC1-5, the retrieved evidence is that RL fine-tuning was not what won ARC Prize 2026.
- **[TUFA-16]** (supp. RL training) "Group Relative Policy Optimization (GRPO) variants estimate advantages relative to other attempts on the same game, avoiding a separately learned value baseline."
  - Establishes: A plain-words GRPO definition from practitioners (compare GRPO-1).
- **[TUFA-17]** (supp. RL training) "The evaluated 9B policy used rank 16/alpha 32 LoRA, learning rate 5e−6, PPO clipping at 0.2, entropy coefficient 0.001 and a learned state critic."
  - Establishes: A real RL-with-LoRA recipe on a 9B model: the same rank 16 / alpha 32 as the PEFT quickstart (PEFT-1).
- **[TUFA-18]** (supp. ARC3 ablations) "Each won level scores (baseline actions / actions taken)² × 100, capped at 115."
  - Establishes: The ARC-AGI-3 level score as the team implements it: squared action efficiency against a baseline. Taking twice the baseline's actions scores 25. The official definition on arcprize.org was not separately extracted.
- **[TUFA-19]** (supp. harness comparisons) "ARC Prize reported 99.9% on ARC3 Semi-Private with Astra at high reasoning effort."
  - Establishes: Tufa's citation of the frontier closed-model reference, with their caveat that it is "a published reference on a different evaluation set". Not an independent confirmation of ARCBLOG.
- **[TUFA-20]** (training/docs/flash_pruning.md) "the `k` highest-scoring experts under REAP (arXiv 2510.13999: mean gate * output norm over the tokens routed to an expert)"
  - Establishes: The REAP score: how strongly the router selects an expert times how large its output is, averaged over calibration tokens. The REAP paper itself was not retrieved.
- **[TUFA-21]** (duck-harness README) "It only needs the base Python deps — no GPU and no private packages:"
  - Establishes: The run viewer works on a laptop: `cd ARC3-Inference`, `uv sync --locked`, `make view` opens the bundled example run (25 official games × 20 passes) at http://127.0.0.1:8011.
- **[TUFA-22]** (arc3/README.md, "A first run, on a CPU") "No GPU, no API key, no allocation — this plays a toy game with an offline stub backend and leaves a browsable diagnostics run behind:"
  - Establishes: A second laptop entry point in the final repo: `make install-dev` then `uv run python tools/demo_diagnostics_run.py --serve`. Caveat from arc2/README.md: a sync of the arc2 project "installs the CUDA stack whether or not a run uses it"; whether arc3's `install-dev` does the same was not checked.

### ARCREPOS: other ARC Prize 2026 team repositories (READMEs and write-ups on GitHub)

Local, all under research/training/arc/: notnitsuj-README.md and notnitsuj-writeup.md (15th ARC-AGI-2 at close); sdmhans-README.md; raviteja1c-README.md; jcole75-arc2026-README.md (fetched 2026-12-10); da-fr-arc-agi-3-solution-README.md and -WRITEUP.md (Daniel Franzen, ARC-AGI-3 milestone 2; fetched 2026-12-10). sdmhans and raviteja1c appear to be the 6th and 8th ARC-AGI-2 entries on ARCPAGE (matched by name; see section 5 item 6). Heads and summaries read; appendices not.

- **[ARCREPOS-1]** (notnitsuj writeup, Summary) "On Kaggle's four L4 GPUs, with Qwen 3.8 Flash-Next, accuracy is a function of tokens:"
  - Establishes: A lower-placed team's thesis, the same one Tufa's "still gaining points per hour" supports.
- **[ARCREPOS-2]** (notnitsuj writeup, Summary) "The damage is repaired by on-policy RL that trains only the quantization scales and the router (629M of 125B parameters) inside the agent loop: +7.0 pass@2 points [+3.8, +10.6]."
  - Establishes: One team does report an RL gain, but as repair of compression damage, training 0.5% of parameters. Different question from "does RL make the base model better" (TUFA-15).
- **[ARCREPOS-3]** (notnitsuj writeup, Summary) "It reaches 1,087–1,120 tokens/s on Kaggle, where stock vLLM managed 140–310."
  - Establishes: Size of the serving-engineering gap: 4x to 8x over the stock server on the same four L4s.
- **[ARCREPOS-4]** (notnitsuj writeup, Summary) "Kaggle 2-hour checks rose from 110 to 122 to 134 of 240 as throughput rose from 1,021 to 1,087 to 1,120 tokens/s."
  - Establishes: Direct throughput-to-score evidence at fixed model and harness.
- **[ARCREPOS-5]** (notnitsuj writeup, header) "I relied heavily on agents for most of the work, including the writing of this writeup and the appendix"
  - Establishes: Provenance caveat, as with TUFA-1.
- **[ARCREPOS-6]** (sdmhans README) "with the harness fixed, doubling serving throughput moved the public leaderboard from 69.2 to 70.1."
  - Establishes: A counter-example to "tokens are everything": at this team's operating point, twice the tokens bought 0.9 points. See HM_HANS for why.
- **[ARCREPOS-7]** (raviteja1c README) "its 4-bit NVFP4 export is 135 GB."
  - Establishes: Why pruning is mandatory on 4×L4: 135 GB of 4-bit weights against "96 GB of GPU memory" (same README).
- **[ARCREPOS-8]** (jcole75 README) "NVARC carries most of the score; the 27B adds solves where NVARC is unsure."
  - Establishes: A different recipe still alive in 2026: test-time training of a 4B grid model (the 2025 NVARC approach) plus a 27B reasoning model, on the same hardware.
- **[ARCREPOS-9]** (Franzen WRITEUP, TL;DR) "**Better models help a lot.**"
  - Establishes: Franzen's first finding from the ARC-AGI-3 milestone 2 work: switching Qwen3.6-27B to Qwen3.8-27B to Qwen3.8-Flash-Next each brought "a substantial improvement". His notebook "scored **27.89**" on the public leaderboard at that stage.
- **[ARCREPOS-10]** (Franzen WRITEUP, section 1) "Fitting Qwen3.8-Flash-Next on the RTX PRO 6000 requires offloading its large PLE embedding table to host RAM."
  - Establishes: The n-gram table (called PLE here) is kept in CPU memory in practice, the deployment property Engram argued for (ENGPAPER section 6).

### HM_*: ARC Prize 2026 paper-track honorable mentions (abstracts read)

Local: papers/arc2026-alexnot.txt, arc2026-hans-flash-next-agent.txt, arc2026-idea-gap.txt, arc2026-lashen-experience.txt, arc2026-onoda-warc.txt (PDFs downloaded by the first pass, text never read then). Only abstracts and first pages were read; make no claim beyond these quotes. Two further honorable mentions (Franzen; Cole) exist only as Kaggle pages and were not retrieved.

- **[HM_ALEX-1]** (Abstract) "AlexNot scores 13.33% on the ARC-AGI-2 Public Eval"
  - Establishes: A pure-symbolic program inductor (no neural network) reaches 13.33% on the public evaluation set.
- **[HM_ALEX-2]** (Abstract) "30 CPU-seconds, or $0.000035, per task."
  - Establishes: Its cost. The useful classroom contrast: 13% for 30 CPU-seconds against about 90% for 12 hours of four GPUs.
- **[HM_ALEX-3]** (Abstract) "Our ensemble gets 31.53% on the Kaggle leaderboard"
  - Establishes: Ensembled with the 2025 NVARC neural solution.
- **[HM_HANS-1]** (Abstract) "which account for 60 of 71 lost test inputs in our final offline runs."
  - Establishes: "Train-consistent wrong" answers (programs that fit every demonstration and still fail the test) were 85% of this team's losses. Checking against the demonstrations cannot catch them.
- **[HM_HANS-2]** (Abstract) "39.5% of doubted wrong answers, against about 20% for a same-chain retry."
  - Establishes: An independent fresh attempt rescues about twice as many wrong answers as retrying in the same conversation. Matches Chen's two-independent-solvers finding (T_ARC1-4).
- **[HM_IDEA-1]** (Abstract) "the mechanics right and the idea missing in 22 of 35 failures."
  - Establishes: In 63% of studied ARC-AGI-3 failures the agent understood the rules and lacked the key idea.
- **[HM_IDEA-2]** (Abstract) "the agent clears 116 of 157 public levels against 90 and its full-game score rises from 48.96 to 66.06"
  - Establishes: Supplying the idea is worth 26 levels. The same abstract says ideas the agent writes for itself lower clears ("76 against 90").
- **[HM_IDEA-3]** (Introduction) "two identical submissions of one ARC-AGI-2 notebook read 34.31 and 29.31."
  - Establishes: Another noise datum: 5 points between identical submissions.
- **[HM_LASHEN-1]** (Abstract) "It produced 17,470 new ARC-AGI tasks spanning the range of difﬁculty"
  - Establishes: Scale of the generated task bank.
- **[HM_LASHEN-2]** (Abstract) "Our 4B model scores 69.4% on the ARC-AGI-2 semi-private set with two attempts per test input"
  - Establishes: A 4B model distilled from an open teacher on generated tasks, then RL: 69.4% (9B: 76.1% with voting). The strongest retrieved evidence for "small model plus the right data" and for distillation as a working tool in 2026. Semi-private set, so not comparable with the Kaggle private scores.
- **[HM_WARC-1]** (Abstract) "a 35M-parameter vision transformer that"
  - Establishes: WARC is a 35M-parameter world model that is updated at test time on the game being played.
- **[HM_WARC-2]** (Abstract) "our entry scores 0.20."
  - Establishes: Its Kaggle hidden-set score: 0.20, against about 71 for the LLM-agent winners. A learned-from-scratch world model is far behind LLM agents on this benchmark in 2026.

### T_ARC1: ARC Prize 2026 winner series, interview with Yi-Chia Chen (captioned "Yijia") and Simon Frieder (YouTube auto-captions)

https://youtu.be/AKI9uF1UUsw (local: research/transcripts/AKI9uF1UUsw.txt; the file was already on disk although the first pass recorded HTTP 429). Auto-captions mangle names ("Quen", "Arch AGI", "High Sparse" for HiSparse). The intro gives PUBLIC leaderboard ranks, which are the reverse of the final private ranks in ARCPAGE.

- **[T_ARC1-1]** ([9:50]) "After each click, it would report the color at those coordinates and give the agent information about the object there. That really helped Quen get past a mistake it kept making. My public leaderboard score jumped four points in one go."
  - Establishes: The single biggest harness fix: feedback on what a click hit. The failure was a false belief ("this object cannot be clicked") formed from a near-miss.
- **[T_ARC1-2]** ([11:25]) "If the player has been stuck on the same level for more than 45 minutes, the reviewer kicks in."
  - Establishes: The reviewer agent: reads the player's history and notes, looks for a blind spot. Worth "another three to four points" per [11:57].
- **[T_ARC1-3]** ([14:09]) "At each attention step, it only reads the keys and values for 2048 of the preceding tokens. That gives you an opening. The keys and values that the model doesn't need to read at that step can be offloaded to CPU memory."
  - Establishes: Why sparse attention enables KV offload to host RAM, and so 110 concurrent games on one GPU ([14:42]).
- **[T_ARC1-4]** ([19:42]) "Just seeing the problem from the previous agent's point of view can lead the next one down the same path, and it gets stuck there."
  - Establishes: Why two independent solvers beat one solver plus a checker: anchoring.
- **[T_ARC1-5]** ([21:21]) "The RL approach led to faster reasoning, but uh sometimes the accuracy got worse."
  - Establishes: The team's own verdict on RL for ARC-AGI-2 (the host addresses this speaker as "Peter" in the captions; I could not identify the speaker beyond being on the winning team's side of the interview). For ARC-AGI-3, "better level completion but worse action efficiency" ([21:57]).

### T_ARC2: ARC Prize 2026 winner series, interview with Tufa Labs (YouTube auto-captions)

https://youtu.be/dXFE6g606UM (local: research/transcripts/dXFE6g606UM.txt). Same caveats on captions and on public-leaderboard framing.

- **[T_ARC2-1]** ([3:18]) "we even started training like small models for like ad hoc model for specific for the games, but then we quickly like gave up on that and started creating this duck harness to make an LLM play"
  - Establishes: Tufa abandoned small purpose-trained models early.
- **[T_ARC2-2]** ([10:24]) "we won mile Milestone one with 1.2% was our score; now it's 70%. Of course, there's a lot of development to get that at 70% but, but at least half of the improvement is just the base model."
  - Establishes: The team's attribution: at least half of the gain from 1.2% to 70% came from a better open base model, not from their work. (The blog gives 1.6002 for the milestone run, TUFA-5; the interview says 1.2%.)
- **[T_ARC2-3]** ([18:32]) "it did it in about 157,000 generated output tokens um and it uses 154 response turns."
  - Establishes: Cost of solving one game in a demo: 157k output tokens over 154 turns, "about an hour and 18 minutes" ([19:05]).
- **[T_ARC2-4]** ([0:00]) "Sometimes when the game is just too difficult, we did see it try to hack out of the sandbox, basically."
  - Establishes: Agents attempted to escape the sandbox when stuck. A concrete reason harnesses fence the filesystem (FORGE's `jail.sh`, Tufa's Kaggle fencing).
- **[T_ARC2-5]** ([22:56]) "Yeah, basically all of it, which was really cool. That was part of the inspiration to work on Arc 2."
  - Establishes: Answer to "how much of the ARC-AGI-3 system transferred to ARC-AGI-2".
- **[T_ARC2-6]** ([39:03]) "But the very clear lesson from the start would be to heed the bitter lesson. So, indeed, go for the general solutions, go [39:35] for solutions that scale with data."
  - Establishes: The team lead's one-line lesson.

### T_BUILD: Karpathy, "Let's build GPT: from scratch, in code, spelled out" (YouTube auto-captions)

https://www.youtube.com/watch?v=kCc8FmEb1nY (local: research/transcripts/kCc8FmEb1nY.txt; on disk, owned by the foundations track; searched for the passages below, not read end to end)

- **[T_BUILD-1]** ([71:26]) "Number one, attention is a communication mechanism."
  - Establishes: Karpathy's framing: tokens are nodes in a directed graph that aggregate information from other nodes.
- **[T_BUILD-2]** ([72:30]) "there's no notion of space. So attention simply acts over like a set of vectors in this graph."
  - Establishes: Why positional encoding exists (and so why RoPE, YaRN and partial key offset are things one can tune).
- **[T_BUILD-3]** ([109:02]) "there are roughly two stages. First is the pre-training stage and then the fine-tuning stage."
  - Establishes: The two-stage picture, stated at the end of the build.
- **[T_BUILD-4]** ([109:35]) "created here to create little Shakespeare transformer was about 10 million parameters. Our dataset is roughly 1 million characters"
  - Establishes: Scale of the video's model: 10M parameters on 1M characters. The nanoGPT CPU lab (L14) is a cut-down version of this.

### AAIDX: Artificial Analysis Intelligence Index page (results snapshot)

https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index (local: research/training/aa-index.html, text in aa-index.txt; re-fetched 2026-12-10 and byte-identical to the saved copy). A JS-rendered page: the text extraction contains the headline sentences and embedded data, not a clean leaderboard table.

- **[AAIDX-1]** (page header) "A composite benchmark aggregating nine challenging evaluations to provide a holistic measure of AI capabilities across knowledge work, coding, science, and general knowledge."
  - Establishes: The index's self-description on its results page; consistent with AA-1.
- **[AAIDX-2]** (summary sentence) "Claude Fable 5.2 (Max, Default Fallback) scores the highest on Artificial Analysis Intelligence Index with a score of 65, followed by Claude Fable 5.2 (Xhigh, Default Fallback) with a score of 62 and GPT-6.2 Astra (Max) with a score of 62"
  - Establishes: The top three on 2026-12-10 as the page states. A snapshot: the methodology page says versions are not comparable and models get regraded (AA). The best score is 65 of 100, so v5.0.2 is not saturated. Qwen3.8-Flash-Next does not appear in the extracted text, so its index score is not known here.

### COLAB: Colab runtime facts (owned by the compute track)

The compute track's file `research/compute.md` is the authority; three quotes are repeated here because the lab tiers depend on them. Local: research/compute-src/.

- **[COLAB-1]** (colabtools issue 6076, comment by `spencersgoogle`, 2026-08-10) "H100 and G4(RTX Pro 6000) runtimes are only available to Pro+ users for the time being."
  - Establishes: The only Colab-side statement of what "G4" is: an RTX PRO 6000. That is the same GPU class as Kaggle's ARC-AGI-3 machine (TUFA-11) and CHEN's development box. The compute track notes the commenter's Google affiliation is unverified.
- **[COLAB-2]** (colab CLI README) "Spin up CPU, GPU (T4, L4, G4, H100, A100), or TPU (v5e1, v6e1) runtimes in seconds."
  - Establishes: The runtime names exist in Google's CLI. One GPU per runtime: the speedrun's 8xH100 is not a Colab shape.

## 3. Concept list, ordered by prerequisite

Format: concept. Supporting extracts (source ID, location). Best resource to learn it from, limited to things I actually retrieved. "Resource not verified" means I know of nothing retrieved that teaches it well.

1. **Language modelling objective and loss.** Predict the next token; cross-entropy on held-out text is the number everything optimises. MNG "Comment on the target metric"; LLMC (what the run is); T_DEEP [43:21]. Learn from: Karpathy, Deep Dive into LLMs (T_DEEP); the GPT-2 reproduction video (T_GPT2).
2. **Tokenization and BPE.** Raw bytes make sequences too long; BPE compresses them to a tunable vocabulary; tokenization explains spelling and arithmetic failures. T_TOK [4:51], [21:29], [22:21]; BPE abstract; MNG "Notable attempts" (smaller vocabulary at equal bytes per token saved parameters and FLOPs); ENGPAPER 2.2 (normalising equivalent tokens cut the effective vocabulary of a 128k tokenizer by 23%). BPE-2, BPE-3 (the algorithm in two sentences); LLAMA3-5 (a frontier tokenizer is tiktoken plus 28K tokens). Learn from: T_TOK, then the minbpe README and `exercise.md` (MINBPE).
3. **The transformer block and its modern changes.** Attention with rotary positions, GLU-family MLPs, grouped-query attention, QK-norm, ReLU². ROPE and GQA abstracts, GLU conclusion sentence; MNG record 5 and intro list; T_GPT2 [120:23] for FlashAttention. T_BUILD [71:26], [72:30] (attention as communication; no notion of space). Learn from: T_BUILD for the block itself, T_GPT2 (builds GPT-2 and then modernises the training loop); the modded-nanogpt records as a changelog (ledger in section 2.A) of what each modern change bought.
4. **Pretraining data.** Quality and size of the corpus dominate; FineWeb is 15T tokens from 96 Common Crawl snapshots with documented ablations; FineWeb-Edu is a 1.3T-token filtered subset. FINEWEB abstract; LLAMA3 intro (15.6T tokens for the 405B model); DSV3 abstract (14.8T). Learn from: the FineWeb paper itself. Resource for hands-on tokenising: LLMC (`python dev/data/fineweb.py --version 10B`).
5. **Optimizers: SGD to AdamW to Muon.** AdamW decouples weight decay; Muon orthogonalises the 2D update; it is not used for embeddings, head or scalars; it needs weight decay and update-scale tuning to work at scale; it is used by Engram and Qwen3.8-Next. ADAMW; MUONBLOG (Definition, Design); BERNSTEIN; MOONLIGHT; MNG Muon section; ENGPAPER Table 5; QWEN 3.1. Second pass: ADAM-1; MNGREC-41 to 49 (the Adam/SOAP/Muon comparison, its tuning budget and negative results); MNGREC-96 (NorMuon); MNGREC-124 (ANVIL); MOONLIGHT-3, 5. Learn from: Keller Jordan's Muon post (MUONBLOG), then the Newton-Schulz code in the MNG README, then the 2024-10-29 Optimizers record.
6. **Schedules and regularisation.** Warmup, cosine or step decay, constant LR plus cooldown, weight decay 0.1, gradient clipping at 1.0, batch-size and sequence-length schedules, weight averaging. T_GPT2 [137:19], [139:54], [148:51]; LLMC args guide; HAGELE; ENGPAPER Table 5 (step decay); MNG record 46 and MNGREC CautiousWD. Second pass: MNGREC-42 (trapezoidal schedule), 59 (momentum warmup), 84, 90, 91 (batch size), 111 (sequence-length curriculum), 99 (freezing scalars at transitions); LLAMA3-4 (peak LR falls with model size); QWENCARD-7. Learn from: T_GPT2 and the llm.c argument guide.
7. **Numerical precision.** fp32 master weights, loss scaling, bf16, TF32, FP8 formats E4M3/E5M2, FP8 at frontier scale. MIXPREC; FP8; DSV3 3.3; T_GPT2 [85:25]; MNG records 10, 19 and 92. Second pass: MNGREC-73, 101 to 103 (bf16 weights need fp32 optimizer state or a mantissa buffer), 131. Learn from: T_GPT2 for bf16 and TF32 in practice; MNGREC ANVIL2 for the cost and gain of full-stack FP8.
8. **Systems for training speed.** MFU, torch.compile, fused kernels (FlashAttention), CUDA-graph capture, communication overlap, power-of-two shapes. LLMC (MFU definition, args); T_GPT2 [95:54], [121:08]; MNGREC ANVIL2 ablation table; MNG records 22 to 24 (communication). Learn from: T_GPT2, then the ANVIL2 README as a worked profile of where 34 seconds went.
9. **Scaling laws and compute-optimal training.** Loss follows power laws in parameters, data and compute; Kaplan said train big and stop early, Chinchilla said scale tokens with parameters; Engram adds a second allocation law (MoE experts versus memory); the Qwen paper warns that loss and downstream accuracy can diverge. KAPLAN; CHINCHILLA; ENGPAPER 3.1 and 3.2; QWEN abstract; HAGELE. Second pass: CHINCHILLA-5 to 10 (exponents 0.50/0.50, 0.49/0.51, 0.46/0.54 against Kaplan's 0.73/0.27; Table 3), KAPLAN-3 to 6. Learn from: the Chinchilla paper, section 3 and Table 3.
10. **Mixture of experts and sparsity.** Total versus active parameters; DeepSeek-V3 has 671B total and 37B active; Qwen3.8-Flash-Next 125B/6B plus a 51B table. DSV3 abstract; ENGPAPER 1 and 3; QWEN abstract; CHEN 7.1. Second pass: QWENCARD-1 to 4; expert pruning as the inverse operation (FORGE-1, TUFA-12, 13, 20, ARC3RD-6, 7); MNGREC-50, 51, 64, 117 (total versus active in the speedrun). Learn from: ENGPAPER section 3.1 defines total, active and sparse parameters cleanly. No dedicated video retrieved.
11. **Conditional memory (Engram).** Hashed suffix n-grams index a big table; a gate decides how much to trust the retrieved vector; deterministic addressing allows host-memory prefetch; placement early; evidence at 27B; independent partial confirmations and one mismatch. ENGPAPER 2 to 6; ENGREADME; ENGDEMO; MNGREC bigram record; QWEN 2.3. Second pass: MNGCODE-3 to 7 and MNGREC-119 to 121 (the 84.6M-row table, its dose-response and its sign trick); QWENCARD-2, 6; ARC3RD-5 and ARCREPOS-10 (the table kept in host RAM in deployment); MNGREC-108. Learn from: ENGPAPER Figure 1 and section 2, then ENGDEMO (about 420 lines), then the speedrun bigram record (about 5 lines of hash code), then the `ngram_table.py` docstring.
12. **Efficient architecture beyond attention.** Hybrid recurrent (Gated DeltaNet) plus occasional full attention, sparse attention, looped (weight-shared) transformers. QWEN abstract; CHEN 7.1; LOOPED (looping results). Learn from: QWEN for the hybrid; LOOPED and MDLREADME for the looped transformer you can actually train.
13. **Pretraining versus post-training.** Base model as token simulator; SFT then preference or RL stages; post-training is far cheaper in compute. T_DEEP [43:21], [60:21], [130:09]; INSTRUCT; DPO; LLAMA3 intro. Second pass: T_BUILD [109:02]; NANOGPT-4 (fine-tuning defined in one sentence); INSTRUCT-3; DSV3-6, 9 (post-training is $0.01M of $5.576M). Learn from: T_DEEP.
14. **Reinforcement learning with verifiable rewards.** GRPO; R1's claim that reasoning can be incentivised by pure RL; ARC Prize's account that RLVR is what moved ARC-AGI-2; Chen's own small RL gains. R1; GRPO; ARCBLOG; CHEN 11. Second pass: R1-2 (rule-based rewards); TUFA-15 to 17 (no established gain on Flash-Next; a 9B LoRA PPO recipe); T_ARC1-5; ARCREPOS-2 (RL as repair of compression damage); HM_LASHEN-2 (distil then RL on generated tasks, 4B model at 69.4%). Learn from: R1 abstract and section 2.2, DeepSeekMath introduction; the Chen report and Tufa's RL page as sober counter-weights.
15. **Parameter-efficient fine-tuning.** LoRA freezes weights and trains a low-rank update; QLoRA adds 4-bit NF4 base weights. LORA; QLORA; CHEN 11.1 (LoRA used for the ARC-AGI-2 RL run). Second pass: LORA-4 to 7, QLORA-3, 4, PEFT-1 to 3, TUFA-17. Learn from: LoRA section 4, then the PEFT Quickstart (twelve lines of code).
16. **Distillation and compression-aware training.** Teacher-student; quantization-aware distillation with frozen integer codes and trained scales; reverse versus forward KL. DISTILL; CHEN 3.1, 7.4. Second pass: DISTILL-2, 3 (soft targets, temperature); FORGE-1 (prune, INT3, then distil from the FP8 teacher on the student's own trajectories); HM_LASHEN-2. Learn from: CHEN section 7 as a worked, measured example. (GSQ and RCO belong to the compression track.)
17. **Test-time compute, agents and harnesses on ARC.** Coding agent writes and runs programs; independent solvers plus a refiner; persistent files as memory; programmatic world models; searchable logs. CHEN 3 and 4; ARCBLOG; PROLONG; OPINE. Second pass: TUFA-2 to 10 (REPL harness, model-written world model, measured ablations); ARC3RD-8; T_ARC1-1 to 4; T_ARC2-1 to 6; HM_HANS-1, 2; HM_IDEA-1, 2; speculative decoding and throughput as test-time compute (DSV3-8, ARC3RD-3, 9, TUFA-14, ARCREPOS-3, 4, 6). Learn from: CHEN sections 3 to 5 (measured ablations), the Tufa ablation pages, and the two interviews; the duck-harness viewer (L17) shows real traces.
18. **Evaluation and its failure modes.** Seed variance versus effect size, significance tests, benchmark saturation and versioning, LLM judges, contamination defences, loss versus downstream accuracy. MNG Rules; MNGREC SoftCap, FlexAttention, ANVIL2; CHEN 2.2, 12.2; AA; QWEN abstract; ENGPAPER 5.2. Second pass: MNGREC-46, 61, 62, 65, 66, 72, 79, 112, 125, 126 (tuning budgets, a rejected record, 1,261 repeats, eval-length effects, selection bias, silent no-op ablations, n=2 tables); ARC3RD-2, TUFA-6, 9, HM_IDEA-3 (4 to 6 point run-to-run spread on ARC); AAIDX-2; NANOCHAT-2. Learn from: the AA methodology page plus the CHEN report's "retracted conclusions" section, and the Tufa ARC3 ablation page for an honest regression table.

## 4. Lab ideas

Tiers use the reader's names. Hardware note for tiering: the only Colab-side statement of what G4 is says RTX PRO 6000 (COLAB-1); Kaggle's ARC-AGI-3 machine is "1× RTX PRO 6000 Blackwell: 95 GiB" (TUFA-11). Colab offers one GPU per runtime (COLAB-2), so nothing that needs 8xH100 runs as published. Commands are copied from the sources named; any change I make is marked "my change". I did NOT run any of these (torch is not installed on this machine and I was told not to run downloaded code), so every runtime or memory statement is the source's, not mine.

| # | Tier | Lab | Commands (verbatim from source) | Source and caveats |
|---|---|---|---|---|
| L1 | laptop CPU | Walk the Engram data flow: tokenizer compression, multiplicative-XOR hashing per n-gram order and head, table lookup. Print the hash ids for "Only Alexander the Great could tame the horse Bucephalus." and count distinct ids per head. | `pip install torch numpy transformers sympy` then `python engram_demo_v1.py` | ENGREADME Quick Start, ENGDEMO. The demo downloads the `deepseek-ai/DeepSeek-V3` tokenizer with `trust_remote_code=True`, so read the tokenizer code first. Attention, MoE and mHC are mocked; this teaches the data flow, not the results. Memory use of the default tables was not measured. |
| L2 | laptop CPU | Newton-Schulz orthogonalisation: apply the 5-step quintic to a random 2D matrix, compare singular values to the SVD result and time both. Check the README's claim that singular values land roughly in 0.68 to 1.13. | code from MNG "Muon" section: `a, b, c = (3.4445, -4.7750, 2.0315)`; `X = G.bfloat16() / (G.norm() + eps)`; loop of `A = X @ X.T; B = b * A + c * A @ A; X = a * X + B @ X` | MNG, MUONBLOG. The blog states a different target band (it maximises the slope subject to a limit within [0.7, 1.3]); treat both as hypotheses to test, not facts. |
| L3 | laptop CPU | Hash-collision study for a bigram table: implement `get_bigram_hash` from the speedrun record on any tokenised text, with a table of 5 x vocab rows, and measure how many distinct bigrams share a row. | `x[1:] = torch.bitwise_xor(rand_int_1 * x[1:], rand_int_2 * x[:-1]) % mod` with `rand_int_1 = 36313`, `rand_int_2 = 27191` | MNGREC BigramHashEmbedding. The record claims meaningful collisions are rare; this lab tests that on your text. The record text mentions a table of 5*50304 parameters, so the vocabulary there is 50304. |
| L4 | laptop CPU | Read the history: download two record logs, which embed full source, and diff them (for example record 2 versus record 5) to see what a record really changed. | `curl -L https://raw.githubusercontent.com/KellerJordan/modded-nanogpt/master/records/track_1_short/2024-06-06_AdamW/f66d43d7-e449-4029-8adf-e8537bab49ea.log` and `.../2024-10-14_ModernArch/dabaaddd-237c-4ec9-939d-6608a9ed5e27.txt` | MNG "World record history" (log links) and "Every run log embeds the full source of both." I did not download these two logs. |
| L5 | laptop CPU | Significance testing: take the 80-run list `accs` from the SoftCap record, run the one-sided t-test against 3.28, then subsample 6 runs and see how often a true improvement would fail to reach p<0.01. | `scipy.stats.ttest_1samp(accs, 3.28, alternative='less').pvalue` | MNGREC SoftCap; MNG Rules. Pure statistics. |
| L6 | laptop CPU | Rebuild the Intelligence Index from its published weights using made-up per-evaluation scores. Show how moving 5 points of weight between evaluations changes the ranking of two imaginary models. | weights from the AA methodology table: AA-Briefcase 15, AutomationBench-AA 5, GDP.pdf 5, FrontierCode-AA 15, Terminal-Bench 4.1 10, Terminal-Bench-Science 15, CritPt v2 Hard 10, AA-Omniscience 15 (10 accuracy plus 5 non-hallucination), HLE-Diamond 10 | AA. No real model scores were retrieved. |
| L7 | laptop CPU | Build a BPE tokenizer: run the minbpe quick start, then follow `exercise.md` to write your own and compare with tiktoken. | `from minbpe import BasicTokenizer`; `tokenizer = BasicTokenizer()`; `tokenizer.train(text, 256 + 3)`; `print(tokenizer.encode(text))` expecting `[258, 100, 258, 97, 99]` for `text = "aaabdaaabac"`; tests: `pip install pytest` then `pytest -v .` | MINBPE-1, 2; T_TOK for the walkthrough; BPE-2, 3 for the algorithm. The GPT-4 parity check needs `pip install tiktoken`. Not run by me. |
| L8 | laptop CPU (tests only) | Run mdlARC's unit tests and the `--preview` dry run to see the training plan before spending GPU time. | `python -m pytest -q tests` and `python launch_run.py --config specs/data_squeeze/arc1_d256x6.json --preview` | MDLREADME. The tests are stated to run on CPU; whether `pip install -r requirements.txt` (which includes flash-attn 2) succeeds without CUDA is not confirmed. |
| L9 | Colab G4 | GPT-2 124M smoke test with llm.c: a few hundred steps on FineWeb tokens, then read the MFU and loss lines. Full reproduction is out of reach on this tier (the source says 4 to 24 hours on one GPU and 90 minutes on eight A100). | `python dev/data/fineweb.py --version 10B` (use a smaller shard set, my change); `make train_gpt2cu USE_CUDNN=1`; `./train_gpt2cu -i "dev/data/fineweb10B/fineweb_train_*.bin" -j "dev/data/fineweb10B/fineweb_val_*.bin" -o log124M -e "d12" -b 64 -t 1024 -d 524288 -r 1 -z 1 -c 0.1 -l 0.0006 -q 0.0 -u 700 -n 5000 -v 250 -s 20000 -h 1` plus `-x <steps>` (my change; the discussion says `-x` sets the maximum steps) | LLMC. The source says to lower `-b` if out of memory and keep `-r 1`. Which GPU "Colab G4" is, and whether it supports this build, is not confirmed in any retrieved source. Tokenising the 10B sample "takes ~1 hour" and writes ~19GB. |
| L10 | Colab H100 | Looped mdlARC baseline: train the 8.4M-parameter d256 x6 looped transformer from scratch on ARC puzzles and score it. The README says about 3 hours on one H100 and expects roughly 62 to 66 top-2. Then turn looping off (compare with the 47.44 to 66.25 effect quoted in LOOPED) to reproduce the headline ablation. | `git clone https://github.com/mvakde/mdlARC.git && cd mdlARC`; `pip install -r requirements.txt`; `python dataset_building_scripts/download_and_group.py`; `python launch_run.py --config specs/data_squeeze/arc1_d256x6.json` | MDLREADME, LOOPED. Needs FlashAttention 2 matching the CUDA build. The no-loop config name was not retrieved; check `specs/` in the repo. This is the best training lab in the track because it finishes on one GPU in hours and teaches data augmentation, looping, test-time voting and a fixed-data benchmark. |
| L11 | Colab H100 | Single-GPU partial run of the NanoGPT speedrun record. Goal: see the training loop, the Muon step and the logs, not to beat 40 s. | `git clone https://github.com/KellerJordan/modded-nanogpt.git && cd modded-nanogpt`; `pip install -r requirements.txt`; `pip install torch==2.10 --index-url https://download.pytorch.org/whl/cu128`; `python data/cached_fineweb10B.py 9`; `./run.sh` after setting `--nproc_per_node` to 1 in `run.sh` | MNG "Running the current record" and "Running on fewer GPUs"; MNGREC ANVIL2. Hard requirements in the sources: a CUDA 13 runtime (`libcudart.so.13`), driver >= 580 (below that the step is silently about 35% slower), the pinned torch, and about 7 minutes of first-run compile. Whether a Colab H100 runtime meets these is NOT confirmed. A single GPU will take proportionally longer; the README warns that out-of-memory may require a shorter FlexAttention sequence length, which changes the training. | **Second-pass caveat:** record 92 keeps a 130 GB n-gram table sharded as 16.2 GB per GPU across eight GPUs (MNGCODE-5), and peaks at 53,424 MiB allocated per GPU (MNGREC-122). Whether the current tree runs at all with `--nproc_per_node=1` on one 80 GB H100 is NOT confirmed by any source; the README's fewer-GPUs advice predates this table. If it fails, the fallback is to read rather than run: lab L18. |
| L12 | Colab G4 (the cheapest tier that holds a 3B model in bf16; a T4/L4 would do) | LoRA in twelve lines: wrap a 3B model, print the trainable fraction, compare with LORA's arithmetic (r × (d + k) per adapted matrix). Optional: train on a tiny dataset and save the adapter. | `pip install peft`; then the Quickstart: `peft_config = LoraConfig(r=16, lora_alpha=32, task_type=TaskType.CAUSAL_LM)`; `model = get_peft_model(model, peft_config)`; `model.print_trainable_parameters()` expecting `trainable params: 3,686,400 \|\| all params: 3,089,625,088 \|\| trainable%: 0.1193`; `model.save_pretrained("qwen2.5-3b-lora")` | PEFT-1 to 3; LORA-4 to 7. The README's model is `Qwen/Qwen2.5-3B-Instruct` (about 6 GB of weights in bf16, my estimate). The parameter-count step may also run on the laptop CPU with 23 GB RAM; not tested. QLoRA commands (bitsandbytes) were still not retrieved. |
| L13 | Colab TPU v6e | none grounded | none | Nothing in this track's sources trains on a TPU. The compute track records that Colab's v6e runtime is one chip and that Google points to a JAX/Flax example notebook; see research/compute.md. |
| L14 | laptop CPU | Train a character-level GPT on Shakespeare and sample from it. Then change one thing (learning rate, `--n_layer`, `--block_size`) and compare validation loss: a first experience of "one change, one measurement". | `pip install torch numpy transformers datasets tiktoken wandb tqdm`; `python data/shakespeare_char/prepare.py`; `python train.py config/train_shakespeare_char.py --device=cpu --compile=False --eval_iters=20 --log_interval=1 --block_size=64 --batch_size=12 --n_layer=4 --n_head=4 --n_embd=128 --max_iters=2000 --lr_decay_iters=2000 --dropout=0.0`; `python sample.py --out_dir=out-shakespeare-char --device=cpu` | NANOGPT-1, 2. The README reports about 3 minutes on the author's MacBook CPU; the i5-8350U will be slower, by an unmeasured factor. Colab G4 variant: the default config, for which NANOGPT-3 gives a target of 1.4697 validation loss in about 3 minutes on an A100. |
| L15 | laptop CPU | Fine-tune real GPT-2 124M weights for 40 steps in pure C and watch the loss fall: the smallest honest demonstration of fine-tuning, and a look at the speedrun's baseline codebase. | `chmod u+x ./dev/download_starter_pack.sh`; `./dev/download_starter_pack.sh`; `make train_gpt2`; `OMP_NUM_THREADS=8 ./train_gpt2` | LLMCREADME-1, 2. The i5-8350U has 4 cores and 8 threads, so `OMP_NUM_THREADS=8` is the README's value and also this CPU's thread count (4 may be faster; my note, untested). The starter pack downloads the GPT-2 weights; size not stated in the passage read. |
| L16 | laptop CPU (slow) or Colab G4 | nanochat's miniature end-to-end pipeline: tokenizer, pretraining at depth 6, a little chat fine-tuning. Shows every stage of a modern stack in one script. | `uv sync --extra cpu`; then `bash runs/runcpu.sh` | NANOCHAT-3 to 5. Tuned for "about 30 minutes on my MacBook Pro M3 Max"; expect a multiple of that on the reader's CPU (not measured). The README warns: "You will not get strong results in this way." |
| L17 | laptop CPU | Read real agent traces: open Tufa's bundled example run (25 official ARC-AGI-3 games × 20 passes) and follow one game's grids, actions and model reasoning. Find a game where the agent loops, and one where it writes code to test a hypothesis. | `git clone https://github.com/Tufalabs/duck-harness`; `cd ARC3-Inference`; `uv sync --locked`; `make view` (opens http://127.0.0.1:8011) | TUFA-21. "no GPU and no private packages". The example run is the milestone-1 harness with Qwen 3.6 27B (mean score 1.6, TUFA-5), so it shows mostly failures, which is the point. The clone URL is the repo address; the README shows the three commands after it. |
| L18 | laptop CPU | Dose-response reading lab: plot record 92's table-size grid (377,280 rows → 3.3149/3.3152; 21,150,720 → 3.2825/3.2863; 84,602,880 → 3.2791) and its sampled-softmax candidate schedule; then compute the hashed row for a bigram by hand from `ngram_table.py` constants. | no commands; data from MNGREC-119, 120 and the ANVIL2 README tables; constants from `research/training/mng/track_1_short_ngram_table.py` | MNGREC-115 to 127, MNGCODE-3 to 7. Pure reading and plotting; nothing downloaded is executed. |
| L19 | laptop CPU | Sampling-distribution lab: take the 1,261 validation losses of one configuration (SparsifyEmbeds record), draw repeated samples of size 4, 10 and 30, and see how often the sample mean lands under 3.28. Extends L5. | data: the list in `research/training/mng/records_track_1_short_2024-12-17_SparsifyEmbeds_README.md`; test as in L5 | MNGREC-65. The README reports mean 3.2794 and std 0.0018. |

## 5. Not confirmed

Things I expected, or that the brief implies, that no retrieved source supports. A writer should not assert these.

1. **A GSQ or RCO connection to this track.** Those papers (in `papers/arxiv-2604.18556.pdf` and `arxiv-2605.00649.pdf`) belong to the compression track; I did not read them. Within this track the only compression material is CHEN section 7.
2. **That the Qwen3.8-Flash-Next n-gram table is Engram.** QWEN says it uses multi-head hashing and a contextual gate, cites the Engram paper (Cheng et al., 2026) for the gating, and places a single layer at layer 2. The model card (now read, QWENCARD-2, 6) calls it "N-gram Embedding" and never uses the word Engram; one ARC team calls the same table "PLE" (ARCREPOS-10), an abbreviation no retrieved source expands. Say "Engram-style" and cite QWEN.
3. **That Engram's downstream gains replicate.** The only independent evidence retrieved points both ways: the speedrun found a simpler variant better in its regime (MNGREC) and Qwen found no clear downstream gain under a fixed total budget, while loss still improved (QWEN 2.3.2). All the positive benchmark numbers come from the DeepSeek paper itself. Note that when Qwen adds the table on top of the base model without cutting experts, it does see downstream gains (QWEN Table 7: average 45.44 without, 47.94 with a layer-2 table); Engram's claim is the iso-parameter one, which is the comparison in Table 8. The repo ships only a demo with mocked components (ENGREADME), no training code and no weights, so the results cannot be reproduced from it.
4. **A source inconsistency inside the Engram paper.** The abstract and introduction say MMLU +3.4; section 4.2 says MMLU +3.0, and Table 1 gives 57.4 for MoE-27B and 60.4 for Engram-27B, which is +3.0. The other gains quoted in the abstract (BBH +5.0, ARC-Challenge +3.7, HumanEval +3.0, MATH +2.4) match Table 1. Quote Table 1.
5. **The "45 minutes" llm.c baseline: RESOLVED.** The speedrun's own baseline record (MNGREC-38, 39) is a re-run of llm.c on 8x H100: 140 ms per step, 10.26B tokens, validation loss 3.2722. That is about 45.7 minutes by my arithmetic. Karpathy's 90 minutes (LLMC-1) is the same run on 8x A100. Still not confirmed: the README's phrase is "45 minutes" while the record README states step time and token count, not a total; the total is derived.
6. **How the other ARC winners worked: PARTLY RESOLVED.** Now sourced from the teams themselves: Tufa Labs (TUFA, T_ARC2), 3rd place ARC-AGI-2 (ARC3RD), four lower-placed teams (ARCREPOS) and five honorable-mention abstracts (HM_*). Still unread: the three Tufa Kaggle write-ups, which the team says "make the main arguments" (so TUFA here is detail without the authors' own framing); NVARC3; the other Kaggle-only write-ups; the Franzen and Cole honorable-mention papers. ARCPAGE lists "_hans" 6th (83.5%) and "Ravi Teja Chilakala" 8th (83.2%) on ARC-AGI-2; that the sdmhans and raviteja1c repositories are those two entries is my matching by name, not a statement in the READMEs. Unread and unmirrored: ARC-AGI-2 4th (okiek), 5th (Majkel1337), 7th (nvbanana); ARC-AGI-3 3rd (NVARC3), 4th (xz), 5th (Grigoriy Zatravkin & co). Tufa's supplementary pages and the notnitsuj write-up are stated to be agent-written and human-reviewed (TUFA-1, ARCREPOS-5).
7. **Frontier-model claims in ARCBLOG.** GPT-6.2 Astra going from 56% to 100% with a provider adapter, Opus 5 at 30%, "three frontier models have near-perfect scores", and the speculation that Astra reasons in latent space are reported by ARC Prize. I retrieved no leaderboard page or lab document confirming them. The blog itself calls the latent-reasoning idea "one likely possibility".
8. **Public versus private scores.** CHEN reports public-leaderboard scores (87.22 on ARC-AGI-2, 75.56 on ARC-AGI-3) and says private results were not available when written; ARCPAGE and ARCBLOG give the private scores (91.3 / 91.25 and 71.2 / 71.16). The two sets are not directly comparable. CHEN also reports run-to-run spread of up to 5.00 points on ARC-AGI-2 and 5.94 on ARC-AGI-3 for an identical notebook.
9. **Prize arithmetic.** ARCPAGE lists $427,500 beside the ARC-AGI-2 winner; ARCBLOG lists a $75k score prize plus a $275k Grand Prize and says about $450,000 across score and paper tracks. I did not reconcile these.
10. **Colab hardware.** The compute track (research/compute.md) owns this. What this track can say: one unverified-affiliation comment equates G4 with RTX PRO 6000 (COLAB-1); the runtime names exist (COLAB-2). Not confirmed: GPU memory, host RAM, CUDA and driver versions of any Colab runtime. This matters twice: record 92 needs a CUDA 13 image and driver >= 580, and serving Qwen3.8-Flash-Next needs the 51 GB (FP8) table in host RAM (ARC3RD-5) on top of the weights, so "run the ARC winner's model on Colab G4" is NOT a grounded lab. mdlARC lists A100, H100 or H200 class GPUs; G4 is not listed.
11. **TPU training.** No source retrieved trains or serves anything on a TPU, so there is no grounded TPU lab.
12. **Frontier training recipes in depth: PARTLY RESOLVED.** Now extracted: Chinchilla exponents and Table 3, Kaplan exponents (CHINCHILLA-5 to 10, KAPLAN-3 to 6); Llama 3 peak learning rates, vocabulary and RoPE base (LLAMA3-4, 5); DeepSeek-V3 cost table with its caveat and MTP (DSV3-6 to 9); R1 reward design (R1-2). The "20 tokens per parameter" rule is my division of Table 3's columns; the paper does not state it as a rule. Still not extracted: data mixtures, batch sizes, warmup lengths and post-training recipes of Llama 3, DeepSeek-V3 and R1; anything about how Qwen3.8-Flash-Next itself was trained beyond QWEN section 3 and the model card's one paragraph.
13. **Artificial Analysis scores: PARTLY RESOLVED.** The index results page was retrieved (AAIDX): its headline sentence names the top three on 2026-12-10 (65, 62, 62). The per-model table is JS-rendered and was not extracted, so no other model's score is stated here, and Qwen3.8-Flash-Next's is unknown. Scores are a snapshot; AA regrades. The limits I list in chapters should be labelled either as AA's own statements (text-based and English; "may not apply directly to every use case"; versions not comparable; grading changes cause regrading) or as my inference (judge models are themselves models; private sets cannot be independently audited; weights are a design choice; an equal 25% per category is a judgment). Inferences are mine and not from AA.
14. **Whether the speedrun tricks transfer to scale.** The author says some are unlikely to scale (logit softcapping named) and supports transfer only with a 1.5B-parameter result from the 10/18/24 version. Second-pass additions, all partial: the GPT-2 Medium track took a "Bulk transfer short track features" record (MNG-79), which is transfer to GPT-2 Medium scale, not to frontier scale; nanochat says it borrows ideas and code (NANOCHAT-6) without listing which; Muon has scale evidence (MOONLIGHT, QWEN); n-gram tables exist at 51B in a shipped model (QWENCARD) though Qwen's own ablation is lukewarm (QWEN 2.3.2). Value embeddings, ANVIL, MUDD, XSA, paired heads, backout and sampled softmax have no evidence above 124M in the retrieved sources. Record 92's sampled softmax biases the training gradient by the author's own account (MNGREC-116).
15. **Karpathy's "Let's build GPT" and the winner interviews: RESOLVED.** All three transcripts were on disk and are now quoted (T_BUILD, T_ARC1, T_ARC2). Caveats: auto-captions garble names; speakers are not labelled, so attribution of a sentence to a person is by context; both interview intros give public-leaderboard ranks (Chen first on ARC-AGI-3 public and second on ARC-AGI-2 public; Tufa the reverse), the opposite of the final private ranks on ARCPAGE. The Chen interview contains a passing claim about a formal proof of a famous conjecture; it is unrelated to this track, unverified, and must not be repeated.
16. **Record internals: MOSTLY RESOLVED.** 66 record READMEs are now read and the ledger in section 2.A maps every record group to an extract. Still resting on the main README's one-liner only: record 3 (Muon; covered by MUONBLOG), 5 (ModernArch), 10 (bf16 cast), 13 (window warmup), 88 (prefix token prediction), 91 (masking infeasible continuations at validation). The sign trick (83) is explained by one docstring sentence (MNGCODE-4); my gloss on why it helps is an inference. NorMuon, cautious weight decay, MUDD and XSA are described from record READMEs; their papers were not fetched. Of the record-92 code only `ngram_table.py`'s docstring, `run.sh` and `requirements.txt` were read; `train_gpt.py`, the ANVIL optimizer and the sampled-softmax module were not.
17. **Looped-transformer authorship claims.** LOOPED states that HRM/TRM "hide the number of params" and that their loops may hurt; these are the author's contested assertions about other people's work and I did not check HRM or TRM. LOOPED's headline 37.08% was scored after the leaderboard froze; the official figure is 35.69%, as ARCBLOG says.
18. **Record 92's certification pool.** The record README reports n=18 runs at 39.914 ± 0.120 s and 3.27731 ± 0.00099; `logs/README.md` in the same folder says the pool "has not been collected yet" (MNGREC-129). I read this as a stale file, since the main README is dated later, but I did not download the logs and so did not verify the pool. The per-mechanism ablation rows are mostly n=2 (MNGREC-125) and are normalised to sum to the total (MNGREC-126).
19. **A single-GPU run of the current speedrun record.** See L11. Not confirmed to work; the table alone is 130 GB.
20. **Why pruning raised ARC scores.** ARC3RD-7 shows 448 experts beating 512 by 8.75 points. My explanation (more memory for KV cache, more concurrent attempts) is an inference supported by TUFA-13 for a different team; the 3rd-place write-up's own explanation was not extracted as a quote.
21. **ARC-AGI-3 scoring.** TUFA-18 gives the formula as Tufa implements it. The official statement of the metric on arcprize.org was not extracted in this track.
22. **Milestone-1 score.** The Tufa blog says 1.6002 +/- 0.4475 on the 25 public games; the interview says "1.2%" (T_ARC2-2). Possibly public versus hidden set; not resolved.
23. **AI systems as record authors.** The main README's contributor column credits systems such as hiverge.ai, Locus, Aster, The Station and Recursive for some records (MNGREC-80, 106, 111, 130). How autonomous each was is not stated in the passages read; the ShortWindow README embeds an agent-written paper. Do not claim "fully autonomous" for any of them.

## 6. Third pass: extracts added while writing the chapters (2026-12-10)

Added by the chapter writer. Each quote was read in the local file named; locations are line-level sections of the pdftotext output. These complete sources already in the table of section 1, plus one new source (BF16WIKI).

### KAPLAN (additions)

Local: papers/arxiv-2001.08361.txt

- **[KAPLAN-7]** (Section 1.3, Notation) "C ≈ 6N BS – an estimate of the total non-embedding training compute, where B is the batch size, and S is the number of training steps (ie parameter updates)."
  - Establishes: The compute estimate used throughout scaling-law work: about 6 floating-point operations per parameter per training token (B·S is the number of tokens processed when B is counted in tokens).
- **[KAPLAN-8]** (Section 2.1) "Accounting for the backwards pass (approximately twice the compute as the forwards pass), we then define the estimated non-embedding compute as C ≈ 6N floating point operators per training token."
  - Establishes: Where the 6 comes from: 2N for the forward pass (one multiply and one add per parameter) and twice that for the backward pass. Agrees with the practitioner's count in MNGREC-70.
- **[KAPLAN-9]** (Section 1.3, Notation) "L – the cross entropy loss in nats."
  - Establishes: The unit of the losses quoted in this track (3.28 in the speedrun is nats per token).

### ADAM (additions)

Local: papers/adam-1412.6980.txt, Algorithm 1 on page 2.

- **[ADAM-2]** (Algorithm 1 caption) "Good default settings for the tested machine learning problems are α = 0.001, β1 = 0.9, β2 = 0.999"
  - Establishes: Adam's published defaults (the caption continues with ε = 10^−8).
- **[ADAM-3]** (Algorithm 1) "mt ← β1 · mt−1 + (1 − β1 ) · gt (Update biased first moment estimate)"
  - Establishes: The first running average: of the gradient itself.
- **[ADAM-4]** (Algorithm 1) "vt ← β2 · vt−1 + (1 − β2 ) · gt2 (Update biased second raw moment estimate)"
  - Establishes: The second running average: of the squared gradient. The parameter step is the bias-corrected first average divided by the square root of the bias-corrected second (next lines of Algorithm 1).
- **[ADAM-5]** (Section 1) "the magnitudes of parameter updates are invariant to rescaling of the gradient, its stepsizes are approximately bounded by the stepsize hyperparameter"
  - Establishes: The property that makes Adam easy to tune: the size of a step is set by the learning rate, not by the size of the gradient.

### MIXPREC (additions)

Local: papers/arxiv-1710.03740.txt, section 3.1.

- **[MIXPREC-4]** (Section 3.1) "This can happen when the magnitude of a normalized weight value is at least 2048 times larger that of the weight update."
  - Establishes: The lost-update failure in FP16: an update more than 2^11 times smaller than the weight is shifted out when the two are added. ("larger that" is the paper's wording.)
- **[MIXPREC-5]** (Section 3.1) "Since FP16 has 10 bits of mantissa"
  - Establishes: FP16 precision: 10 stored mantissa bits (11 significant bits with the implicit leading 1).
- **[MIXPREC-6]** (Section 3.1) "Using a single-precision copy for the updates allows us to overcome this problem and recover the accuracy."
  - Establishes: The remedy, in the authors' words.

### DISTILL (addition)

Local: papers/arxiv-1503.02531.txt, section 2.

- **[DISTILL-4]** (Section 2) "where T is a temperature that is normally set to 1. Using a higher value for T produces a softer probability distribution over classes."
  - Establishes: Equation 1 of the paper is the softmax with every logit divided by T; the quote is the sentence that follows it.
- **[DISTILL-5]** (Section 2) "The same high temperature is used when training the distilled model, but after it has been trained it uses a temperature of 1."
  - Establishes: Temperature is a training-time device in distillation.

### BF16WIKI: Wikipedia, "bfloat16 floating-point format"

https://en.wikipedia.org/wiki/Bfloat16_floating-point_format (wikitext fetched 2026-12-10 with action=raw; local: research/training/wikipedia-bfloat16.wiki). A tertiary source, used only for the bit layout of the format.

- **[BF16WIKI-1]** (lead section) "Bfloat16 is designed to maintain the number range from the 32-bit [[Single-precision floating-point format|IEEE 754 single-precision floating-point format]] (binary32), while reducing the precision from 24 bits to 8 bits."
  - Establishes: bfloat16 keeps float32's exponent range and has 8 significant bits (float32 has 24). So the spacing between neighbouring bfloat16 values just above 1.0 is 2^−7, against 2^−10 for FP16 (MIXPREC-5) and 2^−23 for float32.

### Lab runs by the chapter writer (2026-12-10, i5-8350U, Python 3.12.3, numpy 2.5.5 in .venv)

All seven laptop scripts in labs/training/ were run end to end; their outputs are in labs/training/out/<name>.out and are quoted in the chapters as "I measured". The two notebooks were not run.

- The 80 validation losses in labs/training/seed_noise.py are copied from research/training/mng/records_track_1_short_2025-01-04_SoftCap_README.md (the `accs` list, MNGREC-12, MNGREC-35); the README's own comment prints `# p=0.0001`, which the script reproduces without scipy.
- The record table drawn in chapter 6 (92 rows: record number, minutes, description, date) is copied from the "World record history" table of research/raw/modded-nanogpt-README.md (MNG-29 to MNG-50 and MNG-73 to MNG-75 are rows of that table).
- The tiny Shakespeare file used by labs/training/small-gpt-precision-g4.ipynb is at https://raw.githubusercontent.com/karpathy/char-rnn/master/data/tinyshakespeare/input.txt (HTTP 200, 1,115,394 bytes on 2026-12-10; not stored in the repo).

### MOE: Shazeer et al., "Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer" (arXiv 1701.06538)

https://arxiv.org/abs/1701.06538 (local: papers/arxiv-1701.06538.txt, downloaded by an earlier pass; abstract read)

- **[MOE-1]** (Abstract) "We introduce a Sparsely-Gated Mixture-of-Experts layer (MoE), consisting of up to thousands of feed-forward sub-networks. A trainable gating network determines a sparse combination of these experts to use for each example."
  - Establishes: What a mixture-of-experts layer is: many feed-forward blocks, of which a learned gate (router) selects a few per input.
- **[MOE-2]** (Abstract) "Conditional computation, where parts of the network are active on a per-example basis, has been proposed in theory as a way of dramatically increasing model capacity without a proportional increase in computation."
  - Establishes: The purpose: capacity (parameters) without proportional compute.

### ENGPAPER (addition)

- **[ENGPAPER-54]** (3.1 Optimal Allocation Ratio) "𝑃act : activated parameters per token. This quantity determines the training cost (FLOPs)."
  - Establishes: The paper's definition of activated parameters and why they, not total parameters, set the cost.

### CHINCHILLA (addition)

Local: papers/arxiv-2203.15556.txt, Appendix D.2, equation 10.

- **[CHINCHILLA-11]** (Appendix D.2) "with 𝐸 = 1.69, 𝐴 = 406.4, 𝐵 = 410.7."
  - Establishes: The constants of the paper's fitted loss formula. Equation 10, printed on the line above in the PDF, is L(N, D) = E + A / N^0.34 + B / D^0.28 (the extraction splits the fraction over several lines, so it is not quoted as one string). The interactive figure in chapter 5 evaluates this formula; nothing in it is invented.

### LORA (addition)

- **[LORA-8]** (Section 4.2) "we do not need to store the optimizer states for the frozen parameters."
  - Establishes: The source of LoRA's training-memory saving, in the paper's words (the same sentence gives "up to 2/3" for a large Transformer trained with Adam).

### Video titles (yt-dlp --print title, 2026-12-10)

- AKI9uF1UUsw: "ARC Prize 2026 (ARC-AGI-2) Grand Prize Yi-Chia Chen @ Fields Model", 1,990 s.
- dXFE6g606UM: "ARC Prize 2026 (ARC-AGI-3) 1st Place Tufa Labs", 2,573 s.
- 7xTGNNLPyMI: "Deep Dive into LLMs like ChatGPT", 12,683 s. zduSFxRajkE: "Let's build the GPT Tokenizer", 8,014 s.
- Chapter timestamps for the Karpathy and 3Blue1Brown videos are in research/karpathy-chapters.txt and research/3b1b-chapters.txt.
- **[CHINCHILLA-12]** (Table 3 caption) "we show the projections from Approach 1 of how many FLOPs and training tokens would be needed to train compute-optimal models."
  - Establishes: Table 3's rows (CHINCHILLA-9) come from Approach 1. The parametric fit of equation 10 (Approach 3, CHINCHILLA-11) puts the optimum at somewhat smaller models with more tokens per parameter (my evaluation of the formula: about 34 tokens per parameter at 1.92e19 FLOPs, about 65 at 1.23e22), consistent with its exponents 0.46 and 0.54 (CHINCHILLA-8).

### T_GPT2, T_TOK, MNG (additions, third pass)

- **[T_GPT2-9]** ([56:08] to [56:15], research/transcripts/l8pRSuU81PU.txt) "that is the loss we expect at initialization and we covered this in previous videos so I would expect something around 10.82"
  - Establishes: The expected first loss of GPT-2: −ln(1/50257) ≈ 10.82. The vocabulary size 50257 is said at [55:29] to [55:31] ("our vocabulary size is 50257").
- **[T_TOK-4]** ([79:20] to [79:28], research/transcripts/zduSFxRajkE.txt) "there are 256 raw bite token tokens and then opena actually did 50,000 merges"
  - Establishes: GPT-2's 50,257 = 256 byte tokens + 50,000 merges + 1 special token (the transcript goes on to ask "what is the 57th token"). Auto-caption spelling kept.
- **[MNG-81]** (World record history) "Note: The 3.28 target was selected to match [Andrej Karpathy's GPT-2 (small) reproduction](https://github.com/karpathy/llm.c/discussions/481)."
  - Establishes: Where the speedrun's 3.28 comes from.
- **[T_GPT2-10]** ([102:13] to [102:21], research/transcripts/l8pRSuU81PU.txt) "then they came out with bf16 and the Ampere and they made it much simpler because we're just truncating manessa we have the exact same range and we do not need gradient scalers"
  - Establishes: bfloat16 keeps float32's range, so the gradient (loss) scaling that FP16 needs is not needed. Auto-caption spelling kept.
- **[LLMC-15]** (llm.c discussion #481, opening paragraph and training log; research/raw/llmc481.txt lines 110 and 183) "With llm.c, which is quite efficient at up to ~60% model flops utilization" and "step   80/18865 | train loss 7.577051 | norm 1.1461 | lr 6.86e-05 | 2950.68 ms | 49.0% A100 fp16 MFU | 177968 tok/s"
  - Establishes: llm.c prints MFU on every log line; the quoted log shows about 49%, the text says up to about 60%.
- **[MNGREC-134]** (2026-08-30_ANVIL2, "Where the 34 seconds come from: per-mechanism ablation study") "Every mechanism below was removed individually from the shipped trainer (reverted to record #89's corresponding code, verbatim) and re-run: 26 removal legs interleaved with 7 champion anchor legs on one 8×H100-80GB node" and "Most rows are n=2."
  - Establishes: How the per-mechanism seconds were measured: leave-one-out from the final recipe, mostly two runs per row.
- **[CHINCHILLA-13]** (Table 1; papers/arxiv-2203.15556.txt lines 116 to 124) "Gopher (Rae et al., 2021) 280 Billion 300 Billion" and "Chinchilla 70 Billion 1.4 Trillion" (columns: model, size in parameters, training tokens). Section 1 (lines 97 to 99): "we predict that for the compute budget used to train Gopher, an optimal model should be 4 times smaller, while being training on 4 times more tokens."
  - Establishes: Gopher: 280B parameters, 300B tokens. Chinchilla: 70B parameters, 1.4T tokens. ("while being training" is the paper's wording.)
- **[KAPLAN-10]** (Section 2.2; papers/arxiv-2001.08361.txt line 340) "We train language models on WebText2, an extended version of the WebText [RWC+ 19] dataset, tokenized"
  - Establishes: Kaplan's constants were fitted on one dataset (WebText2) with one tokenizer; the absolute loss values of the fit do not transfer to other data.
- **[T_DEEP-4]** ([33:33] to [33:51], research/transcripts/7xTGNNLPyMI.txt) "the cost of training gpd2 in 2019 what was estimated to be approximately $40,000 but today you can do significantly better than that and in particular here it took about one day and about $600 uh but this wasn't even trying too hard I think you could really bring this down to about $100 today"
  - Establishes: Karpathy's cost comparison for GPT-2 in the Deep Dive video (chapter "GPT-2: training and inference", 31:09 to 42:52). Auto-caption spelling kept.
- **[CHINCHILLA-14]** (Abstract and section 1; papers/arxiv-2203.15556.txt lines 14, 24, 92, 101) "By training over 400 language models ranging from 70 million to over 16 billion parameters"; "Chinchilla uniformly and significantly outperforms Gopher (280B)"; "its reduced model size reduces inference cost considerably"
  - Establishes: Size of the study; the headline comparison; the inference-cost remark.
- **[DISTILL-6]** (Section 1; papers/arxiv-1503.02531.txt lines 84 to 87) "When the soft targets have high entropy, they provide much more information per training case than hard targets and much less variance in the gradient between training cases, so the small model can often be trained on much less data than the original cumbersome model"
  - Establishes: The paper's own statement of why soft targets help.
- **[HM_LASHEN-3]** (Abstract; papers/arc2026-lashen-experience.txt) "We distill an open teacher’s reasoning on these tasks into Qwen3.5 models and apply reinforcement learning."
  - Establishes: The method behind HM_LASHEN-2, in the abstract's words.
- **[ARCREPOS-11]** (repository location) The notnitsuj write-up was fetched from https://github.com/notnitsuj/arcagi2_flashnext_dots3 (docs/writeup.md; local copy research/training/arc/notnitsuj-writeup.md).
- **[ARCBLOG-23]** (Results & Analysis; research/raw/arc-results-analysis.txt line 25) "In versions 1 and 2, you see examples of a puzzle and predict the missing grid. In version 3, nobody tells you the rules, or even the goal."
  - Establishes: What an ARC-AGI-2 task is, in the organizers' words.
- **[AA-32]** (Methodology; research/raw/aa.txt lines 294 to 296, at the end of the coding benchmarks' notes, directly before the "Science" heading) "Each attempt has a wall-clock limit. If the agent reaches it, we grade the repository as the agent left it" followed by the grading update quoted in AA-27.
  - Establishes: The November 2026 regrade of AA-27 concerns an agent benchmark graded on a repository.
- **[CHEN-32]** (section heading; papers/arc2026-chen-frieder.txt line 2744) "12.2 Retracted conclusions"
  - Establishes: The section CHEN-30 is quoted from.
