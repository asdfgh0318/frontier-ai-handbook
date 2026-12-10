# Track: Training and architecture. Source extracts

Status: WORKING DRAFT of research extracts, written 2026-12-10. It is a derived document. The downloaded files named in section 1 are authoritative; where this file and a source disagree, the source governs. Re-check this file if any source or `research/MISSING.md` entry changes.

Scope: how to train a good model, how to build an efficient one. Primary sources named in the brief: modded-nanogpt, Engram, ARC Prize 2026, and the Artificial Analysis Intelligence Index methodology. Standard ingredients are covered with primary papers and Karpathy transcripts.

## 0. How to use this file

- Every quoted passage in section 2 was checked by script against the local copy of its source. The check ignores whitespace, hyphenation at line breaks, punctuation, markdown link syntax and Unicode math-italic letters (PDF text extraction produces those). Numbers and words must match exactly. Tables from PDFs are quoted as the run of cells in row order, because the extraction flattens the columns.
- "Establishes" lines are my one-line readings. Where I add something the quote does not say, it is marked as inference.
- Depth of reading is stated per source in the source table. For papers marked "abstract read" I make no claim beyond the quoted passages.
- Dates inside sources run to December 2026. Names such as Qwen3.8-Flash-Next, GPT-6.2 Astra or Opus 5 come from the sources, not from my memory. I could not check any of them independently.

## 0.1 What the sources say, in six points

1. The NanoGPT speedrun fixes the task (3.28 validation loss on FineWeb, 8xH100) and has gone from 45 minutes (llm.c baseline) to 0.665 minutes (record 92, about 39.9 s) in 92 records. Record 92 lists its own ablation: sampled softmax, a hashed n-gram table, FP8, a new optimizer and CUDA-graph capture are the biggest items. Every ML change must show a mean val loss at or below 3.28 with p<0.01. See MNG and MNGREC.
2. Muon (orthogonalise the momentum update of each 2D hidden weight with a five-step Newton-Schulz iteration run in bfloat16) is the optimizer that started the speedrun's fast phase, and it is used in the Engram paper, in the Qwen3.8-Next architecture paper and in the Moonshot scaling paper. See MUONBLOG, MOONLIGHT, ENGPAPER, QWEN.
3. Engram adds hashed n-gram embedding lookups (2-grams and 3-grams, 8 hash heads, a context gate, a short causal convolution) at layers 2 and 15 of a 30-layer MoE. At 27B parameters it beats an iso-parameter, iso-FLOPs MoE baseline on the paper's benchmarks. Two independent signals temper this: the speedrun author found that plain addition of a hashed bigram table beat gating, trigrams and multiple hashes; and the Qwen team found no clear downstream gain from n-gram tables under a fixed total parameter budget while loss improved. See ENGPAPER, MNGREC, QWEN.
4. ARC Prize 2026 was won on ARC-AGI-2 (91.25% private) and placed second on ARC-AGI-3 (71.16%) by one team running one open model (Qwen3.8-Flash-Next, 176B total, about 6B active, with a 51B n-gram table) inside a coding-agent harness, after expert pruning, 3-bit quantization and quantization-aware distillation to fit four 24 GB L4 GPUs (ARC-AGI-2) or one 96 GB RTX PRO 6000 (ARC-AGI-3). The authors' own conclusion is that there is no silver bullet. A 100M-parameter looped transformer trained from scratch has a 37.08% Kaggle public score (scored after the leaderboard froze; the official leaderboard shows 35.69%). See ARCBLOG, CHEN, LOOPED, QWEN.
5. Post-training, not pretraining, is where an assistant comes from: the sources cover SFT, RLHF, DPO and RL with verifiable rewards (GRPO). Karpathy's framing is that pretraining is where most of the compute goes. See T_DEEP, INSTRUCT, DPO, R1, GRPO.
6. The Artificial Analysis Intelligence Index v5.0.2 is a weighted average of 9 evaluations in four equal-weight categories. The site itself says it is text-based and English, and its history shows evaluations being swapped and models regraded. See AA.


## 1. Source table

All accessed 2026-12-10. "Retrieved yes" means the full text is on disk and was read at the depth stated. Local paths are relative to `/home/adam/ŻYCIE/VIBECODING/FRONTIER/`.

| ID | Source | Type | URL | Retrieved | Local path |
|---|---|---|---|---|---|
| MNG | modded-nanogpt README (speedrun, record history, rules, Muon) | GitHub README | https://github.com/KellerJordan/modded-nanogpt | yes | research/raw/modded-nanogpt-README.md |
| MNGREC | modded-nanogpt per-record READMEs (10 retrieved: FlexAttention, ValueEmbed stats, SoftCap, Fp8LmHead stub, Sub3Min, PolarExpress, CautiousWD, MultiTokenPrediction, BigramHashEmbedding, ANVIL2) | GitHub record READMEs | https://github.com/KellerJordan/modded-nanogpt/tree/master/records/track_1_short | yes | research/raw/mng-records/ |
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
| CHINCHILLA | Hoffmann et al., "Training Compute-Optimal Large Language Models" (2022) | arXiv PDF (abstract/intro read) | https://arxiv.org/abs/2203.15556 | yes | papers/arxiv-2203.15556.pdf |
| KAPLAN | Kaplan et al., "Scaling Laws for Neural Language Models" (2020) | arXiv PDF (abstract read) | https://arxiv.org/abs/2001.08361 | yes | papers/arxiv-2001.08361.pdf |
| HAGELE | Hägele et al., "Scaling Laws and Compute-Optimal Training Beyond Fixed Training Durations" (2024) | arXiv PDF (abstract/intro read) | https://arxiv.org/abs/2405.18392 | yes | papers/arxiv-2405.18392.pdf |
| ADAMW | Loshchilov and Hutter, "Decoupled Weight Decay Regularization" | arXiv PDF (abstract read) | https://arxiv.org/abs/1711.05101 | yes | papers/arxiv-1711.05101.pdf |
| MIXPREC | Micikevicius et al., "Mixed Precision Training" (2017) | arXiv PDF (abstract read) | https://arxiv.org/abs/1710.03740 | yes | papers/arxiv-1710.03740.pdf |
| FP8 | Micikevicius et al., "FP8 Formats for Deep Learning" (2022) | arXiv PDF (abstract read) | https://arxiv.org/abs/2209.05433 | yes | papers/arxiv-2209.05433.pdf |
| LORA | Hu et al., "LoRA: Low-Rank Adaptation of Large Language Models" | arXiv PDF (abstract/method read) | https://arxiv.org/abs/2106.09685 | yes | papers/arxiv-2106.09685.pdf |
| QLORA | Dettmers et al., "QLoRA: Efficient Finetuning of Quantized LLMs" | arXiv PDF (abstract read) | https://arxiv.org/abs/2305.14314 | yes | papers/arxiv-2305.14314.pdf |
| DISTILL | Hinton et al., "Distilling the Knowledge in a Neural Network" | arXiv PDF (abstract read) | https://arxiv.org/abs/1503.02531 | yes | papers/arxiv-1503.02531.pdf |
| BPE | Sennrich et al., "Neural Machine Translation of Rare Words with Subword Units" | arXiv PDF (abstract read) | https://arxiv.org/abs/1508.07909 | yes | papers/arxiv-1508.07909.pdf |
| FINEWEB | Penedo et al., "The FineWeb Datasets: Decanting the Web for the Finest Text Data at Scale" | arXiv PDF (abstract/intro read) | https://arxiv.org/abs/2406.17557 | yes | papers/arxiv-2406.17557.pdf |
| INSTRUCT | Ouyang et al., "Training language models to follow instructions with human feedback" (InstructGPT) | arXiv PDF (abstract read) | https://arxiv.org/abs/2203.02155 | yes | papers/arxiv-2203.02155.pdf |
| DPO | Rafailov et al., "Direct Preference Optimization" | arXiv PDF (abstract read) | https://arxiv.org/abs/2305.18290 | yes | papers/arxiv-2305.18290.pdf |
| R1 | DeepSeek-AI, "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning" | arXiv PDF (abstract read) | https://arxiv.org/abs/2501.12948 | yes | papers/arxiv-2501.12948.pdf |
| GRPO | Shao et al., "DeepSeekMath" (introduces GRPO) | arXiv PDF (intro read) | https://arxiv.org/abs/2402.03300 | yes | papers/arxiv-2402.03300.pdf |
| LLAMA3 | Meta, "The Llama 3 Herd of Models" | arXiv PDF (abstract/intro read only) | https://arxiv.org/abs/2407.21783 | yes | papers/arxiv-2407.21783.pdf |
| DSV3 | DeepSeek-AI, "DeepSeek-V3 Technical Report" | arXiv PDF (abstract and one FP8 passage read) | https://arxiv.org/abs/2412.19437 | yes | papers/arxiv-2412.19437.pdf |
| BERNSTEIN | Bernstein and Newhouse, "Old Optimizer, New Norm: An Anthology" | arXiv PDF (abstract read) | https://arxiv.org/abs/2409.20325 | yes | papers/arxiv-2409.20325.pdf |
| MOONLIGHT | Liu et al. (Moonshot AI), "Muon is Scalable for LLM Training" | arXiv PDF (abstract read) | https://arxiv.org/abs/2502.16982 | yes | papers/arxiv-2502.16982.pdf |
| ROPE | Su et al., "RoFormer: Enhanced Transformer with Rotary Position Embedding" | arXiv PDF (abstract read) | https://arxiv.org/abs/2104.09864 | yes | papers/arxiv-2104.09864.pdf |
| GQA | Ainslie et al., "GQA: Training Generalized Multi-Query Transformer Models" | arXiv PDF (abstract read) | https://arxiv.org/abs/2305.13245 | yes | papers/arxiv-2305.13245.pdf |
| GLU | Shazeer, "GLU Variants Improve Transformer" | arXiv PDF (conclusion sentence read) | https://arxiv.org/abs/2002.05202 | yes | papers/arxiv-2002.05202.pdf |
| T_GPT2 | Karpathy, "Let's reproduce GPT-2 (124M)" (YouTube auto-captions) | video transcript | https://www.youtube.com/watch?v=l8pRSuU81PU | yes | research/transcripts/l8pRSuU81PU.txt (timestamps [m:ss]) |
| T_TOK | Karpathy, "Let's build the GPT Tokenizer" (YouTube auto-captions) | video transcript | https://www.youtube.com/watch?v=zduSFxRajkE | yes | research/transcripts/zduSFxRajkE.txt |
| T_DEEP | Karpathy, "Deep Dive into LLMs like ChatGPT" (YouTube auto-captions) | video transcript | https://www.youtube.com/watch?v=7xTGNNLPyMI | yes | research/transcripts/7xTGNNLPyMI.txt |

Sources attempted or listed in the brief that were NOT retrieved (also appended to `research/MISSING.md`):

| Source | URL | Retrieved | What failed |
|---|---|---|---|
| Karpathy, "Let's build GPT" transcript | https://www.youtube.com/watch?v=kCc8FmEb1nY | no | yt-dlp HTTP 429 |
| ARC Prize 2026 winner interviews (youtu.be/AKI9uF1UUsw, youtu.be/dXFE6g606UM) | https://youtu.be/AKI9uF1UUsw | no | yt-dlp HTTP 429 |
| Tufa Labs writeup (1st ARC-AGI-3) | https://www.kaggle.com/competitions/arc-prize-2026-arc-agi-3/writeups/general-approaches-now-beat-domain-specific-tricks | no | Kaggle JS page: only title returned |
| ARC-AGI-2 3rd to 8th and ARC-AGI-3 3rd to 5th writeups; honorable-mention papers | https://arcprize.org/competitions/2026 (links) | no | Kaggle JS pages / not attempted |
| Colab G4 / H100 / TPU v6e runtime specs | https://research.google.com/colaboratory/faq.html | no | fetched, no hardware table |
| karpathy/llm.c README | https://github.com/karpathy/llm.c | no | not fetched |
| Qwen3.8-Flash-Next model card | huggingface.co/Qwen | no | not fetched |
| Per-record README for records 3, 5 (Muon, ModernArch), 13 (WindowWarmup), 41 (NorMuon), 83 (sign trick) | .../records/track_1_short/<folder>/README.md | no | 404: those folders have no README.md; only the one-line description in the main README exists |
| Artificial Analysis leaderboard (model scores) | https://artificialanalysis.ai/ | no | not fetched; methodology only |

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

### KAPLAN: Kaplan et al., "Scaling Laws for Neural Language Models" (2020)

https://arxiv.org/abs/2001.08361

- **[KAPLAN-1]** (Abstract) "The loss scales as a power-law with model size, dataset size, and the amount of compute used for training, with some trends spanning more than seven orders of magnitude."
  - Establishes: Scaling-law statement.
- **[KAPLAN-2]** (Abstract) "optimally compute-efficient training involves training very large models on a relatively modest amount of data and stopping significantly before convergence."
  - Establishes: The 2020 recipe that Chinchilla later revised.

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

### QLORA: Dettmers et al., "QLoRA: Efficient Finetuning of Quantized LLMs"

https://arxiv.org/abs/2305.14314

- **[QLORA-1]** (Abstract) "reduces memory usage enough to finetune a 65B parameter model on a single 48GB GPU while preserving full 16-bit finetuning task performance."
  - Establishes: QLoRA headline.
- **[QLORA-2]** (Abstract) "4-bit NormalFloat (NF4), a new data type that is information theoretically optimal for normally distributed weights (b) Double Quantization to reduce the average memory footprint by quantizing the quantization constants, and (c) Paged Optimizers to manage memory spikes."
  - Establishes: QLoRA ingredients.

### DISTILL: Hinton et al., "Distilling the Knowledge in a Neural Network"

https://arxiv.org/abs/1503.02531

- **[DISTILL-1]** (Abstract) "Caruana and his collaborators [1] have shown that it is possible to compress the knowledge in an ensemble into a single model which is much easier to deploy"
  - Establishes: Distillation origin.

### BPE: Sennrich et al., "Neural Machine Translation of Rare Words with Subword Units"

https://arxiv.org/abs/1508.07909

- **[BPE-1]** (Abstract) "making the NMT model capable of open-vocabulary translation by encoding rare and unknown words as sequences of subword units."
  - Establishes: Subword units for open vocabulary.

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

### DPO: Rafailov et al., "Direct Preference Optimization"

https://arxiv.org/abs/2305.18290

- **[DPO-1]** (Abstract) "allowing us to solve the standard RLHF problem with only a simple classification loss."
  - Establishes: DPO idea.

### R1: DeepSeek-AI, "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning"

https://arxiv.org/abs/2501.12948

- **[R1-1]** (Abstract) "the reasoning abilities of LLMs can be incentivized through pure reinforcement learning (RL), obviating the need for human-labeled reasoning trajectories."
  - Establishes: RL for reasoning.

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


## 3. Concept list, ordered by prerequisite

Format: concept. Supporting extracts (source ID, location). Best resource to learn it from, limited to things I actually retrieved. "Resource not verified" means I know of nothing retrieved that teaches it well.

1. **Language modelling objective and loss.** Predict the next token; cross-entropy on held-out text is the number everything optimises. MNG "Comment on the target metric"; LLMC (what the run is); T_DEEP [43:21]. Learn from: Karpathy, Deep Dive into LLMs (T_DEEP); the GPT-2 reproduction video (T_GPT2).
2. **Tokenization and BPE.** Raw bytes make sequences too long; BPE compresses them to a tunable vocabulary; tokenization explains spelling and arithmetic failures. T_TOK [4:51], [21:29], [22:21]; BPE abstract; MNG "Notable attempts" (smaller vocabulary at equal bytes per token saved parameters and FLOPs); ENGPAPER 2.2 (normalising equivalent tokens cut the effective vocabulary of a 128k tokenizer by 23%). Learn from: T_TOK. (The minbpe repo was not retrieved.)
3. **The transformer block and its modern changes.** Attention with rotary positions, GLU-family MLPs, grouped-query attention, QK-norm, ReLU². ROPE and GQA abstracts, GLU conclusion sentence; MNG record 5 and intro list; T_GPT2 [120:23] for FlashAttention. Learn from: T_GPT2 (builds GPT-2 and then modernises the training loop); the modded-nanogpt records as a changelog of what each modern change bought.
4. **Pretraining data.** Quality and size of the corpus dominate; FineWeb is 15T tokens from 96 Common Crawl snapshots with documented ablations; FineWeb-Edu is a 1.3T-token filtered subset. FINEWEB abstract; LLAMA3 intro (15.6T tokens for the 405B model); DSV3 abstract (14.8T). Learn from: the FineWeb paper itself. Resource for hands-on tokenising: LLMC (`python dev/data/fineweb.py --version 10B`).
5. **Optimizers: SGD to AdamW to Muon.** AdamW decouples weight decay; Muon orthogonalises the 2D update; it is not used for embeddings, head or scalars; it needs weight decay and update-scale tuning to work at scale; it is used by Engram and Qwen3.8-Next. ADAMW; MUONBLOG (Definition, Design); BERNSTEIN; MOONLIGHT; MNG Muon section; ENGPAPER Table 5; QWEN 3.1. Learn from: Keller Jordan's Muon post (MUONBLOG), then the Newton-Schulz code in the MNG README.
6. **Schedules and regularisation.** Warmup, cosine or step decay, constant LR plus cooldown, weight decay 0.1, gradient clipping at 1.0, batch-size and sequence-length schedules, weight averaging. T_GPT2 [137:19], [139:54], [148:51]; LLMC args guide; HAGELE; ENGPAPER Table 5 (step decay); MNG record 46 and MNGREC CautiousWD. Learn from: T_GPT2 and the llm.c argument guide.
7. **Numerical precision.** fp32 master weights, loss scaling, bf16, TF32, FP8 formats E4M3/E5M2, FP8 at frontier scale. MIXPREC; FP8; DSV3 3.3; T_GPT2 [85:25]; MNG records 10, 19 and 92. Learn from: T_GPT2 for bf16 and TF32 in practice; MNGREC ANVIL2 for the cost and gain of full-stack FP8.
8. **Systems for training speed.** MFU, torch.compile, fused kernels (FlashAttention), CUDA-graph capture, communication overlap, power-of-two shapes. LLMC (MFU definition, args); T_GPT2 [95:54], [121:08]; MNGREC ANVIL2 ablation table; MNG records 22 to 24 (communication). Learn from: T_GPT2, then the ANVIL2 README as a worked profile of where 34 seconds went.
9. **Scaling laws and compute-optimal training.** Loss follows power laws in parameters, data and compute; Kaplan said train big and stop early, Chinchilla said scale tokens with parameters; Engram adds a second allocation law (MoE experts versus memory); the Qwen paper warns that loss and downstream accuracy can diverge. KAPLAN; CHINCHILLA; ENGPAPER 3.1 and 3.2; QWEN abstract; HAGELE. Learn from: the Chinchilla paper (abstract and introduction retrieved; the fitted tables were not extracted).
10. **Mixture of experts and sparsity.** Total versus active parameters; DeepSeek-V3 has 671B total and 37B active; Qwen3.8-Flash-Next 125B/6B plus a 51B table. DSV3 abstract; ENGPAPER 1 and 3; QWEN abstract; CHEN 7.1. Learn from: ENGPAPER section 3.1 defines total, active and sparse parameters cleanly. No dedicated video retrieved.
11. **Conditional memory (Engram).** Hashed suffix n-grams index a big table; a gate decides how much to trust the retrieved vector; deterministic addressing allows host-memory prefetch; placement early; evidence at 27B; independent partial confirmations and one mismatch. ENGPAPER 2 to 6; ENGREADME; ENGDEMO; MNGREC bigram record; QWEN 2.3. Learn from: ENGPAPER Figure 1 and section 2, then ENGDEMO (about 420 lines), then the speedrun bigram record (about 5 lines of hash code).
12. **Efficient architecture beyond attention.** Hybrid recurrent (Gated DeltaNet) plus occasional full attention, sparse attention, looped (weight-shared) transformers. QWEN abstract; CHEN 7.1; LOOPED (looping results). Learn from: QWEN for the hybrid; LOOPED and MDLREADME for the looped transformer you can actually train.
13. **Pretraining versus post-training.** Base model as token simulator; SFT then preference or RL stages; post-training is far cheaper in compute. T_DEEP [43:21], [60:21], [130:09]; INSTRUCT; DPO; LLAMA3 intro. Learn from: T_DEEP.
14. **Reinforcement learning with verifiable rewards.** GRPO; R1's claim that reasoning can be incentivised by pure RL; ARC Prize's account that RLVR is what moved ARC-AGI-2; Chen's own small RL gains. R1; GRPO; ARCBLOG; CHEN 11. Learn from: R1 abstract and DeepSeekMath introduction; note the Chen report as a sober counter-weight.
15. **Parameter-efficient fine-tuning.** LoRA freezes weights and trains a low-rank update; QLoRA adds 4-bit NF4 base weights. LORA; QLORA; CHEN 11.1 (LoRA used for the ARC-AGI-2 RL run). Learn from: the two papers; no tutorial or notebook retrieved.
16. **Distillation and compression-aware training.** Teacher-student; quantization-aware distillation with frozen integer codes and trained scales; reverse versus forward KL. DISTILL; CHEN 3.1, 7.4. Learn from: CHEN section 7 as a worked, measured example. (GSQ and RCO belong to the compression track.)
17. **Test-time compute, agents and harnesses on ARC.** Coding agent writes and runs programs; independent solvers plus a refiner; persistent files as memory; programmatic world models; searchable logs. CHEN 3 and 4; ARCBLOG; PROLONG; OPINE. Learn from: CHEN sections 3 to 5 (measured ablations) and ARCBLOG for the overview.
18. **Evaluation and its failure modes.** Seed variance versus effect size, significance tests, benchmark saturation and versioning, LLM judges, contamination defences, loss versus downstream accuracy. MNG Rules; MNGREC SoftCap, FlexAttention, ANVIL2; CHEN 2.2, 12.2; AA; QWEN abstract; ENGPAPER 5.2. Learn from: the AA methodology page plus the CHEN report's "retracted conclusions" section.

## 4. Lab ideas

Tiers use the reader's names. Commands are copied from the sources named; any change I make is marked "my change". I did NOT run any of these (torch is not installed on this machine and I was told not to run downloaded code), so every runtime or memory statement is the source's, not mine.

| # | Tier | Lab | Commands (verbatim from source) | Source and caveats |
|---|---|---|---|---|
| L1 | laptop CPU | Walk the Engram data flow: tokenizer compression, multiplicative-XOR hashing per n-gram order and head, table lookup. Print the hash ids for "Only Alexander the Great could tame the horse Bucephalus." and count distinct ids per head. | `pip install torch numpy transformers sympy` then `python engram_demo_v1.py` | ENGREADME Quick Start, ENGDEMO. The demo downloads the `deepseek-ai/DeepSeek-V3` tokenizer with `trust_remote_code=True`, so read the tokenizer code first. Attention, MoE and mHC are mocked; this teaches the data flow, not the results. Memory use of the default tables was not measured. |
| L2 | laptop CPU | Newton-Schulz orthogonalisation: apply the 5-step quintic to a random 2D matrix, compare singular values to the SVD result and time both. Check the README's claim that singular values land roughly in 0.68 to 1.13. | code from MNG "Muon" section: `a, b, c = (3.4445, -4.7750, 2.0315)`; `X = G.bfloat16() / (G.norm() + eps)`; loop of `A = X @ X.T; B = b * A + c * A @ A; X = a * X + B @ X` | MNG, MUONBLOG. The blog states a different target band (it maximises the slope subject to a limit within [0.7, 1.3]); treat both as hypotheses to test, not facts. |
| L3 | laptop CPU | Hash-collision study for a bigram table: implement `get_bigram_hash` from the speedrun record on any tokenised text, with a table of 5 x vocab rows, and measure how many distinct bigrams share a row. | `x[1:] = torch.bitwise_xor(rand_int_1 * x[1:], rand_int_2 * x[:-1]) % mod` with `rand_int_1 = 36313`, `rand_int_2 = 27191` | MNGREC BigramHashEmbedding. The record claims meaningful collisions are rare; this lab tests that on your text. The record text mentions a table of 5*50304 parameters, so the vocabulary there is 50304. |
| L4 | laptop CPU | Read the history: download two record logs, which embed full source, and diff them (for example record 2 versus record 5) to see what a record really changed. | `curl -L https://raw.githubusercontent.com/KellerJordan/modded-nanogpt/master/records/track_1_short/2024-06-06_AdamW/f66d43d7-e449-4029-8adf-e8537bab49ea.log` and `.../2024-10-14_ModernArch/dabaaddd-237c-4ec9-939d-6608a9ed5e27.txt` | MNG "World record history" (log links) and "Every run log embeds the full source of both." I did not download these two logs. |
| L5 | laptop CPU | Significance testing: take the 80-run list `accs` from the SoftCap record, run the one-sided t-test against 3.28, then subsample 6 runs and see how often a true improvement would fail to reach p<0.01. | `scipy.stats.ttest_1samp(accs, 3.28, alternative='less').pvalue` | MNGREC SoftCap; MNG Rules. Pure statistics. |
| L6 | laptop CPU | Rebuild the Intelligence Index from its published weights using made-up per-evaluation scores. Show how moving 5 points of weight between evaluations changes the ranking of two imaginary models. | weights from the AA methodology table: AA-Briefcase 15, AutomationBench-AA 5, GDP.pdf 5, FrontierCode-AA 15, Terminal-Bench 4.1 10, Terminal-Bench-Science 15, CritPt v2 Hard 10, AA-Omniscience 15 (10 accuracy plus 5 non-hallucination), HLE-Diamond 10 | AA. No real model scores were retrieved. |
| L7 | laptop CPU | Build a BPE tokenizer from scratch by following the video, then compare your tokenisation of a paragraph with the GPT-2 one. | follow T_TOK | T_TOK transcript only; Karpathy's code repo was not retrieved. |
| L8 | laptop CPU (tests only) | Run mdlARC's unit tests and the `--preview` dry run to see the training plan before spending GPU time. | `python -m pytest -q tests` and `python launch_run.py --config specs/data_squeeze/arc1_d256x6.json --preview` | MDLREADME. The tests are stated to run on CPU; whether `pip install -r requirements.txt` (which includes flash-attn 2) succeeds without CUDA is not confirmed. |
| L9 | Colab G4 | GPT-2 124M smoke test with llm.c: a few hundred steps on FineWeb tokens, then read the MFU and loss lines. Full reproduction is out of reach on this tier (the source says 4 to 24 hours on one GPU and 90 minutes on eight A100). | `python dev/data/fineweb.py --version 10B` (use a smaller shard set, my change); `make train_gpt2cu USE_CUDNN=1`; `./train_gpt2cu -i "dev/data/fineweb10B/fineweb_train_*.bin" -j "dev/data/fineweb10B/fineweb_val_*.bin" -o log124M -e "d12" -b 64 -t 1024 -d 524288 -r 1 -z 1 -c 0.1 -l 0.0006 -q 0.0 -u 700 -n 5000 -v 250 -s 20000 -h 1` plus `-x <steps>` (my change; the discussion says `-x` sets the maximum steps) | LLMC. The source says to lower `-b` if out of memory and keep `-r 1`. Which GPU "Colab G4" is, and whether it supports this build, is not confirmed in any retrieved source. Tokenising the 10B sample "takes ~1 hour" and writes ~19GB. |
| L10 | Colab H100 | Looped mdlARC baseline: train the 8.4M-parameter d256 x6 looped transformer from scratch on ARC puzzles and score it. The README says about 3 hours on one H100 and expects roughly 62 to 66 top-2. Then turn looping off (compare with the 47.44 to 66.25 effect quoted in LOOPED) to reproduce the headline ablation. | `git clone https://github.com/mvakde/mdlARC.git && cd mdlARC`; `pip install -r requirements.txt`; `python dataset_building_scripts/download_and_group.py`; `python launch_run.py --config specs/data_squeeze/arc1_d256x6.json` | MDLREADME, LOOPED. Needs FlashAttention 2 matching the CUDA build. The no-loop config name was not retrieved; check `specs/` in the repo. This is the best training lab in the track because it finishes on one GPU in hours and teaches data augmentation, looping, test-time voting and a fixed-data benchmark. |
| L11 | Colab H100 | Single-GPU partial run of the NanoGPT speedrun record. Goal: see the training loop, the Muon step and the logs, not to beat 40 s. | `git clone https://github.com/KellerJordan/modded-nanogpt.git && cd modded-nanogpt`; `pip install -r requirements.txt`; `pip install torch==2.10 --index-url https://download.pytorch.org/whl/cu128`; `python data/cached_fineweb10B.py 9`; `./run.sh` after setting `--nproc_per_node` to 1 in `run.sh` | MNG "Running the current record" and "Running on fewer GPUs"; MNGREC ANVIL2. Hard requirements in the sources: a CUDA 13 runtime (`libcudart.so.13`), driver >= 580 (below that the step is silently about 35% slower), the pinned torch, and about 7 minutes of first-run compile. Whether a Colab H100 runtime meets these is NOT confirmed. A single GPU will take proportionally longer; the README warns that out-of-memory may require a shorter FlexAttention sequence length, which changes the training. |
| L12 | Colab G4 or H100 | LoRA or QLoRA fine-tune of a small open model, then compare memory with full fine-tuning. | none retrieved | LORA, QLORA give the claims (LoRA: 10,000x fewer trainable parameters and 3x less GPU memory than full fine-tuning of GPT-3 175B with Adam; QLoRA: 65B on a single 48GB GPU). No library README was retrieved, so the commands must be taken from the peft and bitsandbytes docs. Idea only. |
| L13 | Colab TPU v6e | none grounded | none | Nothing in the retrieved sources trains on a TPU. See section 5. |

## 5. Not confirmed

Things I expected, or that the brief implies, that no retrieved source supports. A writer should not assert these.

1. **A GSQ or RCO connection to this track.** Those papers (in `papers/arxiv-2604.18556.pdf` and `arxiv-2605.00649.pdf`) belong to the compression track; I did not read them. Within this track the only compression material is CHEN section 7.
2. **That the Qwen3.8-Flash-Next n-gram table is Engram.** QWEN says it uses multi-head hashing and a contextual gate, cites the Engram paper (Cheng et al., 2026) for the gating, and places a single layer at layer 2. It does not say it is the Engram code or recipe, and no Qwen3.8 model card was retrieved. Say "Engram-style" and cite QWEN.
3. **That Engram's downstream gains replicate.** The only independent evidence retrieved points both ways: the speedrun found a simpler variant better in its regime (MNGREC) and Qwen found no clear downstream gain under a fixed total budget, while loss still improved (QWEN 2.3.2). All the positive benchmark numbers come from the DeepSeek paper itself. Note that when Qwen adds the table on top of the base model without cutting experts, it does see downstream gains (QWEN Table 7: average 45.44 without, 47.94 with a layer-2 table); Engram's claim is the iso-parameter one, which is the comparison in Table 8. The repo ships only a demo with mocked components (ENGREADME), no training code and no weights, so the results cannot be reproduced from it.
4. **A source inconsistency inside the Engram paper.** The abstract and introduction say MMLU +3.4; section 4.2 says MMLU +3.0, and Table 1 gives 57.4 for MoE-27B and 60.4 for Engram-27B, which is +3.0. The other gains quoted in the abstract (BBH +5.0, ARC-Challenge +3.7, HumanEval +3.0, MATH +2.4) match Table 1. Quote Table 1.
5. **The "45 minutes" llm.c baseline.** The speedrun README says the llm.c replication "attains that loss after running for 45 minutes". The discussion #481 headline retrieved says about 90 minutes on one 8xA100 node. A reader's comment reports 4M tokens/s on 8xH100, and 10B tokens at that rate is about 42 minutes (my arithmetic, not a statement in either source). I did not find the 45-minute figure stated in the discussion text.
6. **How the other ARC winners worked.** Tufa Labs (1st on ARC-AGI-3, 2nd on ARC-AGI-2), 3rd to 8th on ARC-AGI-2, 3rd to 5th on ARC-AGI-3 and the honorable-mention papers are known here only from one-sentence summaries in ARCBLOG. Their Kaggle write-ups did not load (MISSING.md). ARCBLOG's descriptions of Tufa Labs (own emulator, test a move before playing it, one Python harness for both tracks) are ARC Prize's words, not the team's.
7. **Frontier-model claims in ARCBLOG.** GPT-6.2 Astra going from 56% to 100% with a provider adapter, Opus 5 at 30%, "three frontier models have near-perfect scores", and the speculation that Astra reasons in latent space are reported by ARC Prize. I retrieved no leaderboard page or lab document confirming them. The blog itself calls the latent-reasoning idea "one likely possibility".
8. **Public versus private scores.** CHEN reports public-leaderboard scores (87.22 on ARC-AGI-2, 75.56 on ARC-AGI-3) and says private results were not available when written; ARCPAGE and ARCBLOG give the private scores (91.3 / 91.25 and 71.2 / 71.16). The two sets are not directly comparable. CHEN also reports run-to-run spread of up to 5.00 points on ARC-AGI-2 and 5.94 on ARC-AGI-3 for an identical notebook.
9. **Prize arithmetic.** ARCPAGE lists $427,500 beside the ARC-AGI-2 winner; ARCBLOG lists a $75k score prize plus a $275k Grand Prize and says about $450,000 across score and paper tracks. I did not reconcile these.
10. **Colab hardware.** Nothing retrieved specifies the Colab G4, H100 or TPU v6e runtimes (memory, CUDA or driver version, session limits). CHEN uses "G4" for an RTX PRO 6000 development machine; that this is Colab's G4 is not confirmed. mdlARC lists A100, H100 or H200 class GPUs; G4 is not listed.
11. **TPU training.** No source retrieved trains or serves anything on a TPU, so there is no grounded TPU lab.
12. **Frontier training recipes in depth.** I read only the abstract and introduction of the Llama 3 paper, the DeepSeek-V3 abstract and one FP8 passage, the DeepSeek-R1 abstract and the DeepSeekMath introduction. Data mixtures, learning-rate settings, batch sizes and post-training details of those models were not extracted. The Chinchilla and Kaplan fitted exponents and the "tokens per parameter" rule of thumb were not extracted either (the Chinchilla text I searched does not contain the phrase "20 tokens" or "tokens per parameter"). The only retrieved ratio is Qwen's "300 tokens per active parameter" setting for its ablations.
13. **Artificial Analysis scores.** I retrieved the methodology only, not model results. The limits I list in chapters should be labelled either as AA's own statements (text-based and English; "may not apply directly to every use case"; versions not comparable; grading changes cause regrading) or as my inference (judge models are themselves models; private sets cannot be independently audited; weights are a design choice; an equal 25% per category is a judgment). Inferences are mine and not from AA.
14. **Whether the speedrun tricks transfer to scale.** The author says some are unlikely to scale (logit softcapping named) and supports transfer only with a 1.5B-parameter result from the 10/18/24 version. Later tricks (value embeddings, hashed tables, ANVIL, MUDD, XSA) have no scale evidence in the retrieved sources, other than Muon (MOONLIGHT, QWEN) and the fact that QWEN cites Jordan & Koszarsky (2024) among embedding-memory prior work.
15. **Karpathy's "Let's build GPT" and the winner interviews.** Transcripts could not be fetched (HTTP 429). I make no claim from them.
16. **Muon records 3 and 5 internals.** There are no per-record READMEs for records 3 (Muon), 5, 13 (window warmup), 41 (NorMuon) or 83 (sign trick); their mechanisms here rest on the one-line descriptions in MNG and, for Muon, on MUONBLOG. I did not read any training script from the repo.
17. **Looped-transformer authorship claims.** LOOPED states that HRM/TRM "hide the number of params" and that their loops may hurt; these are the author's contested assertions about other people's work and I did not check HRM or TRM. LOOPED's headline 37.08% was scored after the leaderboard froze; the official figure is 35.69%, as ARCBLOG says.
