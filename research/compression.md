# Track: Compression (quantization and friends) - source extracts

Status: working extracts for chapter writers. This file is the authority; chapters derived from it must be re-checked against it.
Date accessed for every source: 2026-12-10. Raw material is kept next to this file in `research/compression-raw/` (cards, READMEs) and in `papers/` (PDF + pdftotext `.txt`), `research/transcripts/`.
Quotes are verbatim from the retrieved text. "[table]" quotes had their column layout flattened by pdftotext/markdown but the numbers are unchanged.

---------------------------------------------------------------------------
## 1. Source table

| # | Source | URL | Type | Retrieved | Local path |
|---|---|---|---|---|---|
| S1 | Qwen4-35B-A3B base model card | https://huggingface.co/Qwen/Qwen4-35B-A3B | HF model card (raw README via /raw/main/README.md) | yes | research/compression-raw/base-card.md |
| S2 | ISTA-DASLab Qwen4-35B-A3B-GSQ-RCO-GGUF card | https://huggingface.co/ISTA-DASLab/Qwen4-35B-A3B-GSQ-RCO-GGUF | HF model card (raw README) | yes, read fully | research/compression-raw/gguf-card.md |
| S3 | GSQ paper, arXiv 2604.18556v3 (NeurIPS 2026) | https://arxiv.org/abs/2604.18556 | paper | yes (PDF read) | papers/arxiv-2604.18556.pdf / .txt |
| S4 | RCO paper, arXiv 2605.00649v3 | https://arxiv.org/abs/2605.00649 | paper | yes (PDF read) | papers/arxiv-2605.00649.pdf / .txt |
| S5 | GSQ repo README | https://github.com/IST-DASLab/GSQ | README | yes | research/compression-raw/readme-GSQ.md |
| S6 | RCO repo README | https://github.com/IST-DASLab/RCO | README | yes | research/compression-raw/readme-RCO.md |
| S7 | GSQ-RCO-eval repo README | https://github.com/IST-DASLab/GSQ-RCO-eval | README | yes | research/compression-raw/readme-GSQ-RCO-eval.md |
| S8 | llama.cpp PR #33626 "model: qwen4" (metadata only: title/state/dates/first lines of body via GitHub API) | https://github.com/ggml-org/llama.cpp/pull/33626 | PR | yes (metadata; diff not read) | research/compression-raw/llamacpp-pr33626.json |
| S9 | llama.cpp `tools/quantize/README.md` | https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md | README | yes | research/compression-raw/llamacpp-quantize-readme.md |
| S10 | GGUF spec (`docs/gguf.md`) | https://github.com/ggml-org/ggml/blob/master/docs/gguf.md | spec | yes (naming section, type enum and metadata keys read; full binary layout not studied) | research/compression-raw/gguf-spec.md |
| S11 | GPTQ, arXiv 2210.17323 | https://arxiv.org/abs/2210.17323 | paper | yes | papers/arxiv-2210.17323.pdf / .txt |
| S12 | AWQ, arXiv 2306.00978 | https://arxiv.org/abs/2306.00978 | paper | yes | papers/arxiv-2306.00978.pdf / .txt |
| S13 | LLM.int8(), arXiv 2208.07339 | https://arxiv.org/abs/2208.07339 | paper | yes (abstract and outlier passages) | papers/arxiv-2208.07339.pdf / .txt |
| S14 | QLoRA, arXiv 2305.14314 | https://arxiv.org/abs/2305.14314 | paper | yes (abstract) | papers/arxiv-2305.14314.pdf / .txt |
| S15 | BitNet b1.58, arXiv 2402.17764 | https://arxiv.org/abs/2402.17764 | paper | yes (abstract) | papers/arxiv-2402.17764.pdf / .txt |
| S16 | SparseGPT, arXiv 2301.00774 | https://arxiv.org/abs/2301.00774 | paper | yes (abstract, intro) | papers/arxiv-2301.00774.pdf / .txt |
| S17 | Hinton et al., Distilling the Knowledge in a Neural Network, arXiv 1503.02531 | https://arxiv.org/abs/1503.02531 | paper | yes (intro passage) | papers/arxiv-1503.02531.pdf / .txt |
| S18 | Mixed Precision Training, arXiv 1710.03740 | https://arxiv.org/abs/1710.03740 | paper | yes (only the FP16 sentences below were read) | papers/arxiv-1710.03740.pdf / .txt |
| S19 | Julia Turc, "Reverse-engineering GGUF \| Post-Training Quantization", 25:07 | https://www.youtube.com/watch?v=vW30o4U9BFE | video transcript (yt-dlp auto captions) | yes | research/transcripts/compression-vW30o4U9BFE.txt (+ .en.vtt) |
| S20 | "LLM Quantization Explained: GPTQ, AWQ, QLoRA, GGUF and More", 30:14 | https://www.youtube.com/watch?v=WmvZwR4rKJg | video transcript | downloaded, NOT read, no claims made | research/transcripts/compression-WmvZwR4rKJg.txt |
| S21 | "Which Quantization Method is Right for You? (GPTQ vs. GGUF vs. AWQ)", 15:51 | https://www.youtube.com/watch?v=mNE_d-C82lI | video transcript | downloaded, NOT read, no claims made | research/transcripts/compression-mNE_d-C82lI.txt |
| S22 | Maarten Grootendorst, "A Visual Guide to Mixture of Experts (MoE) in LLMs", 19:44 | https://www.youtube.com/watch?v=sOPDGQjFcuM | video transcript | NO (HTTP 429 twice) | - (listed in MISSING.md) |

Notes: ffmpeg is not installed, so transcripts are `.en.vtt` plus a de-duplicated `.txt` made from them, not `.srt`. Auto-caption text contains recognition errors ("Kquans" for K-quants, "Lamo CPP", "Quen"); correct names are used in prose below only where the card or spec confirms them.

---------------------------------------------------------------------------
## 2. Extracts per source

### S1. Qwen4-35B-A3B base card (https://huggingface.co/Qwen/Qwen4-35B-A3B)

**S1-a, section "Model Overview"**
> - Number of Parameters: 35B with 3B activated, plus 20B n-gram embedding and 2B MTP
> - Hidden Dimension: 2048
> - Token Embedding: 248320 (Padded)
> - N-gram Embedding: 10,000,000 (bigrams/trigrams at layer 2)
> - Number of Layers: 40
> - Hidden Layout: 10 × (3 × (Gated DeltaNet → MoE) → 1 × (Qwen Sparse Attention → MoE))
> - Number of Experts: 256
> - Number of Activated Experts: 8 Routed + 1 Shared
> - Expert Intermediate Dimension: 512
> - Context Length: 1,048,576 natively.

Establishes: what "35B-A3B" means in this card (35B parameters, 3B activated per token; 8 routed + 1 shared of 256 experts), and that the 35B figure is separate from a 20B n-gram embedding and a 2B MTP module.

**S1-b, top note**
> Update (2026/12/07): The Multi-Token Prediction (MTP) module has been updated to improve generation speed; the main model weights remain unchanged, so output quality should be unaffected.

Establishes: MTP is a speculative-decoding helper that can be swapped without touching main weights (relevant to why the GGUF card ships a "mtp-patch").

**S1-c, section "Qwen4 Highlights"**
> Combined with n-gram embeddings, the architecture improves model quality without extra compute or accelerator memory overhead.

Establishes: the n-gram table is a lookup, not a matmul (see S2-d); its size does not enter the GPU budget.

**S1-d, section "Thinking Control"**
> The supported reasoning effort levels are:
> - `xhigh`: for complex tasks where quality matters most
> - `high`: for common tasks (default)
> - `low`: for fast responses with minimal thinking
> - `off`: disables thinking entirely

Establishes: the effort levels; the quantization benchmarks (S2) were all run at `xhigh`.

**S1-e, section "Quickstart / Serving"**
> For production workloads or high-throughput scenarios, dedicated serving engines such as SGLang, vLLM, and TokenSpeed are strongly recommended.
> The Qwen4 architecture is supported by general-purpose inference engines such as llama.cpp, ollama, unsloth, mlx-vlm, and LiteRT-LM

Establishes: serving engines named by the vendor (hosting chapter), and that llama.cpp is a supported local route.

**S1-f, section "Best Practices"**
> Thinking Mode: `temperature=1.0`, `top_p=0.95`, `top_k=20`, `min_p=0.0`, `presence_penalty=0.0`, `repetition_penalty=1.0`

Establishes: sampling defaults that the GGUF card also embeds.

Not in S1: any benchmark numbers (the score table is an image at https://qianwen-res.oss-cn-beijing.aliyuncs.com/qwen4-35ba3b/score.png, not read) and any statement defining the "A3B" naming convention in words.

### S2. ISTA-DASLab GGUF card (https://huggingface.co/ISTA-DASLab/Qwen4-35B-A3B-GSQ-RCO-GGUF), read in full

**S2-a, section "Overview"**
> This repository provides GGUF quantizations of **Qwen4-35B-A3B** at four sizes: **IQ2_S (2.75 bits per weight), Q2_K_XL (3.00), IQ3_XXS (3.25) and IQ3_S (3.50)**. In contrast to uniform quantization, which applies a single quantization type to all weight tensors, each model here assigns a separate quantization type to every tensor. The assignment is obtained by a gradient-based search that allocates precision according to per-tensor sensitivity, subject to a total size budget. The resulting files are standard GGUF.

Establishes: the product; "non-uniform" = one quant type per tensor; output is plain GGUF.

**S2-b, "Overview" (where the bytes are)**
> The routed experts hold 32.2B of the 34.5B weights the bit-width is measured over, so they also dominate the size budget, and the search spends most of its freedom there, assigning a quantization type **per layer** (not per expert, which GGUF cannot express), separately for the gate and up projections and for the down projection.

Establishes: 93% of quantized weights are routed experts (32.2/34.5); GGUF cannot express per-expert types, so granularity is per layer per projection.

**S2-c, "Overview" (method summary table)**
> | **GSQ** (Gumbel-Softmax Quantization) | Post-training scalar quantization that jointly learns the per-coordinate grid assignments and the per-group scales via a Gumbel-Softmax relaxation. GSQ closes most of the gap between scalar and vector quantization at 2 to 3 bits while remaining deployable in standard scalar formats such as GGUF. |
> | **RCO** (Riemannian Constrained Optimization) | Assigns one of K quantization types to each of N tensors under a total size budget. The budget constraint is reformulated as a smooth Riemannian manifold in logit space, which permits gradient-based optimization directly on the task loss while enforcing the budget exactly, without constraint-specific hyperparameter tuning. |

Establishes: the one-line definition of each method; GSQ = how to round one tensor at a given type, RCO = which type each tensor gets.

**S2-d, section "Token embedding and n-gram table"**
> Both are lookup tables: one row is read per input token, and neither is ever the operand of a matrix product, so their type has no effect on speed. llama.cpp assigns both to the CPU as input layers, whatever `-ngl` is set to. The token embedding sits in system memory; the n-gram table stays on the SSD, memory-mapped from its file, and only the rows a token needs are read. Neither is ever in VRAM.
> `token_embd.weight` (248,320 x 2048 weights, 1.02 GB) is stored at BF16 in every build
> The n-gram embedding of the second layer (160,003,584 x 128 weights, 20.5B parameters) is stored at BF16 in `ngram/Qwen4-35B-A3B-ngram-BF16.gguf`, 40.96 GB, copied from the checkpoint without any change; all results in this card were measured with it. `ngram/Qwen4-35B-A3B-ngram-Q8_0.gguf` holds the same table at Q8_0 (21.76 GB).

Establishes: IMPORTANT for the "70 GB to 12-15 GB" framing. The 12-15 GB figure counts only the GPU-resident quantized weights; a complete deployment also needs 1.02 GB embedding in RAM plus a 40.96 GB (BF16) or 21.76 GB (Q8_0) n-gram file on SSD.

**S2-e, section "Available files" (table, [table])**
> | File | bpw | On GPU | Embedding | Size | Notes |
> | `...-IQ2_S-00001-of-00002.gguf` | 2.75 | 11.88 GB | 1.02 GB | 13.39 GB | Smallest |
> | `...-Q2_K_XL-00001-of-00002.gguf` | 3.00 | 12.96 GB | 1.02 GB | 14.46 GB | |
> | `...-IQ3_XXS-00001-of-00002.gguf` | 3.25 | 14.03 GB | 1.02 GB | 15.54 GB | Same quality as IQ3_S within noise, 1.1 GB smaller |
> | `...-IQ3_S-00001-of-00002.gguf` | 3.50 | 15.11 GB | 1.02 GB | 16.61 GB | |
> | `ngram/Qwen4-35B-A3B-ngram-BF16.gguf` | n/a | none | n/a | 40.96 GB | N-gram table for every build; recommended |
> | `ngram/Qwen4-35B-A3B-ngram-Q8_0.gguf` | n/a | none | n/a | 21.76 GB | N-gram table at Q8_0, for limited download or disk space |

Establishes: the size/bpw table. Arithmetic a writer may check: 34.53e9 weights x 2.75 bit / 8 = 11.87 GB, matching "On GPU 11.88 GB". Note "Size" = On GPU + Embedding + 0.49 GB MTP (11.88+1.02+0.49 = 13.39).

**S2-f, "Available files" (definition of bpw)**
> The bpw is the average bit-width over every tensor of the model except the token embedding, **34.53B weights**; the n-gram table and the MTP layer are not counted either.
> On GPU is what llama.cpp places in VRAM with `-ngl 99`: the model file without the token embedding and without the MTP layer (0.49 GB), which is loaded only for speculative decoding. ... GB is 10<sup>9</sup> bytes.

Establishes: how bits per weight is defined here (average, so mixed types give fractional values); GB = 10^9 bytes.

**S2-g, section "Results" (benchmark table "Base model vs GSQ-RCO quants", [table])**
> | Variant | bpw | On GPU | AIME25↑ | GPQA-D↑ | LCB v6↑ | TB 2.1↑ | DeepSWE 1.1↑ | Task avg↑ | Recovery |
> | Base (BF16) | 16 | 69.06 GB | 95.33 | 88.72 | 70.86 | 61.8 | 62.8 | 75.91 | 100.0% |
> | **GSQ-RCO IQ2_S** | 2.75 | 11.88 GB | 92.33 | 86.03 | 68.38 | 57.3 | 57.5 | 72.31 | 95.3% |
> | **GSQ-RCO Q2_K_XL** | 3.00 | 12.96 GB | 92.67 | **87.54** | 68.95 | 55.1 | 60.2 | 72.88 | 96.0% |
> | **GSQ-RCO IQ3_XXS** | 3.25 | 14.03 GB | **95.00** | **87.54** | 71.24 | **62.9** | **63.7** | **76.08** | **100.2%** |
> | **GSQ-RCO IQ3_S** | 3.50 | 15.11 GB | 94.33 | 86.20 | **72.19** | 59.6 | 61.1 | 74.67 | 98.4% |

Establishes: the headline numbers. 69.06 GB is the BF16 weights excluding the token embedding (see S2-h), i.e. "about 70 GB". Recovery is task average relative to base.

**S2-h, "Results" (protocol and how to read the noise)**
> AIME25 is averaged over 10 runs, GPQA-Diamond and LiveCodeBench v6 over 3 runs each; Terminal-Bench 2.1 (89 tasks, Terminus-2 agent with the official timeouts) and DeepSWE 1.1 (113 tasks) ran with one seed. Task average is the mean of the five; recovery is the task average relative to the base model.
> All numbers in this card were measured at **reasoning effort `xhigh`**.
> On GPU is the size of the weights without the token embedding, which llama.cpp keeps in system memory (see Token embedding and n-gram table); for the base model, the same 34.53B weights at BF16.
> IQ3_XXS and IQ3_S reach **100.2%** and **98.4%** of the base model's task average over the five benchmarks (75.91). The difference between the two is noise: one AIME25 answer is worth 0.33 points, the standard errors are about 2 points on AIME25 and GPQA-Diamond, and Terminal-Bench 2.1 and DeepSWE 1.1 ran with one seed, where a single task is worth about one point. The Q2_K_XL build trades 3.2 points of task average against IQ3_XXS for another 1.1 GB less.

Establishes: how quality was measured (pass@1-style accuracy on reasoning, code and agentic benchmarks, repeated runs), and that 100.2% is within noise: "nearly lossless" at 3.25 bpw is not "better than the original".
Writer check: 34.53e9 x 16 bit / 8 = 69.06 GB.

**S2-i, section "Usage" (commands as published)**
> Runtime support. These files need llama.cpp with Qwen4 support (ggml-org/llama.cpp#33626).
```bash
# download one build and the n-gram table (requires: pip install -U "huggingface_hub[cli]")
hf download ISTA-DASLab/Qwen4-35B-A3B-GSQ-RCO-GGUF \
  --include "*IQ3_XXS*.gguf" "ngram/*BF16*" --local-dir .
# the n-gram table is the build's second file: link (or copy) it under that name
ln -s ngram/Qwen4-35B-A3B-ngram-BF16.gguf Qwen4-35B-A3B-GSQ-RCO-IQ3_XXS-00002-of-00002.gguf
llama-cli -m Qwen4-35B-A3B-GSQ-RCO-IQ3_XXS-00001-of-00002.gguf \
  -p "Explain mixed-precision quantization." -ngl 99
```
```bash
llama-server -m Qwen4-35B-A3B-GSQ-RCO-IQ3_XXS-00001-of-00002.gguf --ple Qwen4-35B-A3B-ngram-BF16.gguf -ngl 99 \
  --spec-type draft-mtp --spec-draft-n-max 3
```
Establishes: real commands for the lab (S2-lab). The card does not say whether CPU-only execution works or how fast; every example uses `-ngl 99`.

**S2-j, section "Speculative decoding"**
> In a short test with the IQ3_XXS build on one H200 (three prompts, greedy decoding), 42% to 76% of the drafted tokens were accepted, and generation ran at 0.9 to 1.5 times the speed without speculative decoding.

Establishes: the only speed number in the card; speculative decoding with MTP gave 0.9x-1.5x, i.e. can be slower. (Hardware: H200.)

**S2-k, section "Quantization procedure"**
> 1. **Per-tensor database.** Each weight tensor is quantized at every candidate GGUF quantization type with GSQ, yielding a searchable database of quantized tensor variants.
> 2. **RCO search.** The budget-constrained Riemannian search assigns one quantization type per tensor such that the average bit-width meets the target.
> 3. **Assembly.** The selected per-tensor variants are stitched into a standard GGUF file.
> the dense tensors choose among IQ4_XS, Q4_K, Q5_K, Q6_K and Q8_0, the routed experts among Q1_0, IQ1_S, IQ1_M, IQ2_XXS, IQ2_XS, IQ2_S, IQ3_XXS and IQ3_S. The search makes 161 choices per build
> The shared experts and the hyper-connection projections stay at Q8_0 in every build; the key and value projections of the sparse attention, its indexer, the n-gram projections and the remaining small tensors stay at BF16 or F32. The search's teacher is the BF16 checkpoint, and its calibration data was generated by the model.

Establishes: the pipeline GSQ (database) -> RCO (allocation) -> GGUF assembly; the candidate "ladders"; what is never quantized; teacher = BF16 checkpoint; self-generated calibration data.

**S2-l, allocation table ("Quantization procedure", [table])**
> | `IQ2_S` | 3 IQ1_S, 3 IQ1_M, 15 IQ2_XXS, 9 IQ2_XS, 3 IQ2_S, 7 IQ3_S | 3 IQ2_XXS, 10 IQ2_XS, 9 IQ2_S, 2 IQ3_XXS, 16 IQ3_S | 36 IQ4_XS, 19 Q4_K, 24 Q5_K, 2 Q6_K |
> | `IQ3_XXS` | 1 IQ1_M, 5 IQ2_XXS, 4 IQ2_XS, 9 IQ2_S, 3 IQ3_XXS, 18 IQ3_S | 1 IQ2_XXS, 1 IQ2_XS, 4 IQ2_S, 4 IQ3_XXS, 30 IQ3_S | 20 IQ4_XS, 14 Q4_K, 37 Q5_K, 10 Q6_K |
> (columns: gate and up (40) | down (40) | attention, `output.weight` (81))
> At every size the down projections get more bits than the gate and up projections.

Establishes: a concrete mixed-precision allocation (only the IQ2_S and IQ3_XXS rows quoted; Q2_K_XL and IQ3_S rows are in raw/gguf-card.md); attention and head stay at 4-6 bit while experts drop to 1-3 bit.

**S2-m, section "Reproducibility artifacts"**
> `tensor-allocation/Qwen4-35B-A3B-GSQ-RCO-<ID>.rco-allocation.txt` | The quantization type assigned to every tensor of that build (911 tensors, the MTP layer included; the n-gram table is in `ngram/`), with a quant-type histogram and the target bit-width.

Establishes: the allocation files are in the repo (not downloaded; they are in the HF repo, not retrieved here).

### S3. GSQ paper (papers/arxiv-2604.18556.pdf)

**S3-a, Abstract (p1)**
> The state of the art is currently split into simple scalar quantization techniques, such as GPTQ or AWQ, which are widely deployed but plateau in accuracy at 3–4 bits per parameter (bpp), and "second-generation" vector- or trellis-quantized methods, such as QTIP, GPTVQ and AQLM, which push the accuracy frontier but are notoriously hard to implement and to scale.
> GSQ (Gumbel-Softmax Quantization), a post-training scalar quantization method which jointly learns the per-coordinate grid assignments and the per-group scales using a Gumbel-Softmax relaxation of the discrete grid. GSQ matches the cardinality of the relaxation to the small number of levels available in the target bit-width regime (e.g., 3–8 levels for ternary and 3 bpp, respectively), making optimization tractable.
> We further show that the same discrete-assignment optimization can be applied to practical GGUF K-Quant checkpoints: starting from publicly released GGUF models, GSQ improves accuracy while projecting the result back into the same deployment format.

Establishes: GSQ's definition, its place between first-wave scalar and second-wave vector quantizers.

**S3-b, Section 1 (p2)**
> The first wave investigated scalar (1D) quantization methods, with llama.cpp [29], bitsandbytes [16, 17], GPTQ [26], and AWQ [48] being among the most popular methods. These approaches round each weight independently to a small uniform grid, are simple to implement, and benefit from highly optimized unpacking kernels
> Their main limitation is accuracy: scalar quantization has hit an "error wall" around 3–4 bits per parameter (bpp), below which output quality degrades
> Tseng et al. [65] observed that, although VQ and trellis methods yield major memory savings, they lead to only small decoding speedups vs BF16 due to format complexity.
> The key idea is that we want to reformulate layer-wise reconstruction as a differentiable discrete-assignment problem. For each weight coordinate, we introduce a small set of trainable logits over the candidate grid points, and obtain a soft quantized weight via Gumbel-Softmax sampling. ... Sampling allows competing assignments to be explored during optimization, while annealing makes each relaxed sample increasingly discrete. The final model uses deterministic assignments obtained from the learned logits.

Establishes: scalar vs vector quantization, why scalar formats are preferred (kernel speed), the one-paragraph GSQ idea.

**S3-c, Section 3 (p4), objective and Gumbel-Max**
> Given calibration input data x, the objective is to find a parameterization ŵ that satisfies a constraint set C while minimizing the output reconstruction error, measured e.g. in the Frobenius norm: ŵ = arg min ‖f(x; w̄) − f(x; w)‖²_F s.t. w̄ ∈ C. (Eq. 1)
> Independent perturbations gᵢ ∼ Gumbel(0, 1) provide an exact categorical sampler through the Gumbel–Max identity
> Algorithm 1 replaces this hard selection with the differentiable relaxation pᵢ = softmaxᵢ((κℓ + g)/τ) and returns d̃ = Σ pᵢdᵢ. The logit scale κ controls the categorical sampling probabilities, whereas the temperature τ controls the softness of each relaxed sample. For fixed logits and κ, taking τ → 0 recovers a categorical sample. For deployment, we remove the perturbations and select the candidate with the largest learned logit.

Establishes: exact definition of the GSQ loss and of the relaxation; at deployment it is a plain argmax over logits.

**S3-d, Section 3.2 (p6), grids and the local shift**
> Suppose the goal is to quantize the model parameters to b bits using symmetric quantization with a single shared scale factor. ... C_b-bit = {w̄ | w̄ = s · q; s ∈ R, q ∈ G_b^d}, where G_b denotes the ordered quantization grid, with cardinality |G_b| = 2^b
> The 2-bit case. As a direct application, consider 2-bit uniform quantization with G2 = {−2, −1, 0, 1}. In this case, each coordinate is associated with 4 trainable logits for Gumbel–Softmax sampling.
> for b > 2, we use a local shift-based formulation ... we introduce only 5 logits corresponding to a discrete shift δᵢ ∈ {−2, −1, 0, 1, 2}.
> GPTQ supplies the initial assignments and scales. ... RTN prior assignments perform nearly as well as GPTQ, whereas random assignments fail

Establishes: symmetric uniform grid with a scale per group; memory trick for >2 bit; GSQ needs a good starting assignment (GPTQ or RTN).

**S3-e, Section 3.3 (p6-7)**
> this flexibility, however, comes at the cost of additional memory, since GSQ introduces auxiliary trainable logits whose footprint is typically 2-5× that of the weights being quantized. As a result, jointly optimizing the entire model is prohibitively expensive for large Transformers and MoEs.
> We address this differently, by using Lion [10], which is much less sensitive to vanishing gradients.

Establishes: GSQ is a training-like procedure with heavy memory needs (reason it needs H100/H200 class GPUs, see S5).

**S3-f, Section 4.1 (p7)**
> For scalar experiments, we focus on 2-bit and 3-bit weight-only quantization with a group size of 128. GSQ uses a symmetric scalar quantizer, where each group shares a single scale value.
> Unless otherwise stated, we use 4096 sequences of length 4096. For block-wise training, we run 20 epochs for the Llama models and 10 epochs for Kimi-K2.5.
> these methods [GPTQ, QuIP, EfficientQAT] are allowed to use asymmetric quantization with per-group zero-points, giving them strictly more representational freedom than GSQ.

Establishes: calibration budget (4096 x 4096 tokens) and quantizer shape (group 128, symmetric, no zero point).

**S3-g, Table 1 (p8, [table])** zero-shot average accuracy
> FP16/BF16 16 ... Avg. 73.71 (8B) | 78.99 (70B)
> QTIP 3.00 ... 72.81 | 78.17
> GPTQ 3.25 ... 59.18 | 77.01
> GSQ (ours) 3.13 ... 72.32 | 77.99
> GSQ (ours) 2.62NU ... 69.62 | 77.50
> GSQ (ours) 2.37NU ... 69.44 | 77.40
> QTIP 2.00 ... 69.88 | 77.25
> GPTQ 2.25 ... 37.53 | 57.38
> EfficientQAT 2.25 ... 63.79 | 71.43
> GSQ (ours) 2.13 ... 68.55 | 75.57
> (NU = non-uniform bit allocation; benchmarks ARC-C, ARC-E, HellaSwag, PIQA, Winogrande.)

Establishes: at 2 bits GPTQ collapses (37.5 on 8B) while GSQ stays at 68.55; 70B degrades far less than 8B (bigger models quantize better).

**S3-h, Table 2 (p8) speed on L40S, Llama-3.1-70B, vLLM + Humming kernels [table]**
> BF16 (4 GPU) 16.00 60.3 1.00×; Uniform 3-bit 3.13 289.6 4.80×; Non-uniform 2.62 301.1 4.99×; Non-uniform 2.37 329.2 5.46×; Uniform 2-bit 2.13 374.0 6.20×  (TPS/GPU)
> Uniform 2-bit quantization achieves up to 6.2× speedup over BF16

Establishes: the speedup is real but note the BF16 baseline needed 4 GPUs (the per-GPU normalization flatters the ratio).

**S3-i, Table 3 / Section 4.3 (p9) Kimi-K2.5 [table]**
> Base 4.5 bpp: AIME 25 95.33, GPQA Diamond 89.29, LiveCodeBench 61.37, MATH 500 96.68
> GSQ (Ours) 2.13 bpp: AIME 25 93.00, GPQA Diamond 76.57, LiveCodeBench 69.37, MATH 500 97.32
> a 1T-parameter MoE model natively stored in 4-bit format. We quantize only the non-shared expert weights to 2 bits
> We attribute this pattern partly to calibration data: OpenThoughts is skewed toward mathematics and code, whereas GPQA Diamond emphasizes science-heavy question answering.

Establishes: MoE case, and the calibration-data lesson (GPQA fell 12.7 points).

**S3-j, Section 4.4 / Table 4 (p9) GGUF K-Quant on Qwen3-8B [table]**
> BF16 ... Avg. 65.16; Unsloth-Q3_K_M 60.52; GSQ-Q3_K_M 61.61; Unsloth-Q2_K 50.03; GSQ-Q2_K 56.28
> GSQ treats the GGUF checkpoint as the initialization point, improves its discrete assignments, and projects the result back into the same format.
> quantized models tend to produce more tokens for the final answer.

Establishes: GSQ applied to GGUF K-quants; quantization also lengthens reasoning (token counts in the table), so quality must be measured with token cost.

**S3-k, Appendix E (p19)**
> When the corresponding discrete choice has at most four possible values, as in ternary or 2-bit quantization, we optimize over all possible outcomes directly using the full Gumbel-Softmax relaxation. For larger discrete sets, we instead use the local-shift formulation

Establishes: how GSQ is adapted to GGUF types. Not found in S3: how GSQ handles the codebook-based IQ types (IQ1_S...IQ3_S); the card (S2-k) says it does it for every candidate type. See section 5.

### S4. RCO paper (papers/arxiv-2605.00649.pdf)

**S4-a, Abstract (p1)**
> Assigning one of K options to each of N groups under a total cost budget is a recurring problem in efficient AI, for instance in mixed-precision quantization, non-uniform pruning, and expert selection. The objective (model loss) depends on all assignments jointly and does not decompose across groups, which means that combinatorial solvers can only optimize proxy objectives. ... penalty-based methods enforce the budget only approximately and can require heavy hyperparameter tuning. We show that under softmax relaxation, the budget constraint defines a smooth Riemannian manifold in logit space ... we propose Riemannian Constrained Optimization (RCO), which wraps tangent projection, binary-search retraction, and momentum transport around a standard Adam step. Combined with Gumbel straight-through estimation and budget-constrained dynamic programming for discrete feasibility, RCO provides first-order optimization of the actual loss with the expected budget enforced exactly at every iterate, and no constraint-related hyperparameters.

Establishes: the problem RCO solves and its ingredients.

**S4-b, Section 2 (p3), setup**
> Group i carries weight wᵢ > 0 (e.g., the number of parameters in a network layer), and option k has cost c_k > 0 (e.g., bits per parameter). We parameterize the assignment distribution for group i by logits αᵢ ∈ R^K with pᵢ = softmax(αᵢ), and define the total expected cost as C(α) = Σᵢ wᵢ Σ_k p_ik c_k = Σᵢ wᵢ⟨pᵢ, c⟩. (Eq. 1)
> ∇C(α)_ik = wᵢ p_ik (c_k − E_pᵢ[c]) (Eq. 2)

Establishes: exact definition of budget and its closed-form normal.

**S4-c, Section 2 (p3-4), the three operations**
> First, we project the loss gradient g = ∇L(α) onto the tangent space of M by subtracting its component along the normal n = ∇C(α): g_tan = g − (⟨g, n⟩/‖n‖²) n.
> we shift all logits along the cost vector, setting α'_ik = α_ik + t c_k, and binary-search for t such that C(α') = B.
> Proposition 3 (Monotonic retraction). ... C(α + t c̃) is strictly increasing in t whenever the costs are not all equal
> we project Adam's first moment onto the new tangent space (vector transport by projection)

Establishes: step = project gradient, Adam step, retract by binary search, re-project momentum.

**S4-d, Section 3.1 (p5), Algorithm 1 forward pass**
> each forward pass draws Gumbel noise, forms perturbed logits α̂_ik = (α_ik + G_ik)/τ at temperature τ, and solves the constrained assignment z* = arg max Σ z_ik α̂_ik s.t. Σᵢ wᵢ Σ_k z_ik c_k ≤ B, Σ_k z_ik = 1 ∀ i, which is a multiple-choice knapsack problem solved exactly by DP in O(NKB') time
> In the backward pass, the STE ... replaces the non-differentiable arg max with soft probabilities
> After optimization, the final assignment is extracted by solving (4) with α̂_ik = log p_ik (no noise, no temperature).

Establishes: each step the forward pass is a knapsack DP on noisy logits; gradients via straight-through; final discrete answer is one more DP.

**S4-e, Section 1 (p2)**
> Here exact is the continuous expected budget; decoded discrete models are feasible up to a small cost-grid rounding (e.g. 2.251 vs. 2.25 bits; Section 3.1).
> the equal expert count per layer for GGUF export (Gerganov, 2023)

Establishes: "exact budget" is exact in expectation, with small rounding at decode; RCO handles multiple budgets (the GGUF constraint) with no extra coefficients.

**S4-f, Section 4.3 / Table 2 (p7-8) Qwen3-8B mixed precision, perplexity (lower is better) [table]**
> We apply RCO to mixed-precision quantization on Qwen3-8B, assigning one of seven bitwidths (2–8) to each of 252 GPTQ-quantized linear layers to minimize calibration KL divergence over 256 FineWeb-Edu sequences (seq_len=2048)
> FP16: FW=10.96, C4=17.20.  2.25 bits FW/C4:  RCO (g=16, T=200) 20.47 / 32.45; EvoPress (100 gen) 21.40 / 33.92; IMPQ 24.18 / 38.68; HIGGS 32.07 / 53.61. Wall: RCO 62-215 m, EvoPress 11–14 h, HIGGS ∼2 h.
> By 3.5–4.0 bits surrogate methods already solve the problem well (HIGGS within 3% of RCO), and RCO's edge is wall-clock time.

Establishes: gains from RCO concentrate at very low average bit-width; at 3.5-4 bit simple allocation is nearly as good.

**S4-g, Section 4.2 (p7) expert pruning and Table 1**
> Qwen3-Coder-Next, an 80B3A MoE model with 512 experts/layer ... Nonuniform allocation is crucial at high sparsity: at 50%, it recovers 97% of HumanEval versus 55% for uniform
> Uniform: the same expert count in every layer, imposed as one budget per layer (48 budgets, as required for GGUF export)

Establishes: RCO also does pruning (neighbour technique), and the MoE note "80B3A" is the paper's own shorthand for 80B total / 3B active (paper says "an 80B3A MoE model").

**S4-h, Appendix E.1 (p. ~)**
> the format stores a single expert count per model (Gerganov, 2023)

Establishes: why per-layer-uniform expert counts are required for GGUF.

### S5. GSQ repo README (https://github.com/IST-DASLab/GSQ)

**S5-a**
> 1. **GPTQ initialization** — for each transformer layer, GPTQ uses second-order Hessian information from calibration activations to produce initial quantized weights and per-group scales. (`init_method: rtn` is also supported as an ablation.)
> 2. **Gumbel-Softmax refinement** — logits over discrete weight values (signs, sparsity masks, or integer levels) are trained with a differentiable Gumbel-Softmax relaxation. Temperature and logit scale are annealed over epochs so the soft distribution sharpens toward a hard discrete choice.
> 3. **Layer offloading** — each completed layer is saved as compressed `.safetensors` shards and offloaded to a `meta` device, so models much larger than GPU VRAM can be quantized.

Establishes: two-stage algorithm as implemented.

**S5-b, Supported GPU architectures**
> GSQ has only been **tested on NVIDIA Hopper (H100, sm_90)**. Training itself should work on any reasonably modern CUDA GPU (we've also run training on L40S/Ada), but the **vLLM serving / lm-eval step requires Hopper or Ampere** (sm ≥ 80).

Establishes: hardware tier for GSQ labs: H100 (Colab H100). Nothing is said about Colab G4 (see section 5).

**S5-c, per-model recipes (table excerpt) and commands**
> | Llama-3.1-8B-Instruct | `configs/local/config.yaml` (set `model.name`) | `CONFIG_FILE=<cfg> bash scripts/run.sh` | 1× H100/A100 (80 GB) |
> | Qwen3.5-35B-A3B | `configs/qwen35/qwen35_35B_A3B.yaml` | ... | 4× H200 |
```bash
SMOKE_TEST=1 bash scripts/run.sh            # 2-layer smoke test
uv run python main.py --config configs/local/config.yaml --max-layers 2
bash scripts/setup_env.sh        # uv sync + flash-attn + import sanity check
```
Establishes: real commands. A single Colab H100 can plausibly run the 8B recipe and the smoke test; the 35B-A3B recipe needs 4x H200, i.e. is not reproducible on the reader's tier. The README lists Qwen3.5/3.6-MoE wrappers, not a Qwen4 wrapper (not confirmed whether the Qwen4 release used a Qwen4 wrapper).

**S5-d, options cheatsheet**
> | `quantization.gsq_bits` | `2` (default) / `3` / `4` / `"ternary"` | Selects the GSQ quantizer / target precision |
> | `quantization.init_method` | `"gptq"` (default) / `"rtn"` | Initialization before GSQ refinement |
> | `quantization.groupsize` | `128` | Per-group quantization granularity |

### S6. RCO repo README (https://github.com/IST-DASLab/RCO)

**S6-a**
> It applies RCO to two LLM compression problems and ships the full pipeline (build the multi-bitwidth GPTQ database -> RCO search -> materialize a HuggingFace checkpoint):
> - **Mixed-precision quantization** (paper Sec. 4.3-4.4). Groups = linear layers, options = bitwidths in {2,...,8} with c_k = k, w_i = layer parameter count, B = total-bit budget.
> - **MoE expert pruning** (paper Sec. 4.2). Groups = MoE experts, options = {keep, prune} with costs (0, 1), w_i = 1, B = total number of pruned experts.

Establishes: the repo implements HF-checkpoint bitwidths 2-8 and pruning; GGUF type assignment (the Qwen4 use) is not described in this README (section 5).

**S6-b, commands**
```bash
scripts/run_quantize.sh Qwen/Qwen3-8B $RCO_DATA_ROOT/qwen3_8b_db 8
scripts/run_search_quant.sh Qwen/Qwen3-8B $RCO_DATA_ROOT/qwen3_8b_db 2.5
scripts/run_search_prune.sh allenai/OLMoE-1B-7B-0125-Instruct 0.25 mask.pt 300
```
Establishes: real commands. The first uses `torchrun --nproc-per-node=8` in the direct form shown in the README; the hardware needed is not stated in the README.

**S6-c, qparams format**
> W_q = scales[:, group_idx] * (qweight - zeros[:, group_idx]), where group_idx[c] = c // group_size.

Establishes: the dequantization formula for scale + zero-point, group-wise: a good tiny worked example.

### S7. GSQ-RCO-eval README (https://github.com/IST-DASLab/GSQ-RCO-eval)

> We use LightEval for GPQA-Diamond and AIME25, and the LiveCodeBench source runner for code generation on the `v6` subset. All three benchmarks send requests to a local OpenAI-compatible server. The examples use `inkling-2-mini` as the model name.
```bash
lighteval endpoint litellm inkling_vllm_litellm.yaml "gpqa:diamond@n=3|0" --output-dir results
lighteval endpoint litellm inkling_vllm_litellm.yaml "aime25@n=10|0" --output-dir results
```
Establishes: how the quality numbers are produced (LightEval, n=3 for GPQA-D, n=10 for AIME25, up to 128,000 output tokens). NOTE: the README is written around a model named "inkling-2-mini", not Qwen4 (see section 5). The commands are usable with any OpenAI-compatible server.

### S8. llama.cpp PR #33626 (GitHub API metadata)
title "model: qwen4", state closed, merged true, created 2026-12-03T17:59:58Z, merged 2026-12-03T18:18:57Z; body begins "Matching upstream transformers PR: https://github.com/huggingface/transformers/pull/51678" and "AI usage disclosure: yes".

Establishes: Qwen4 support was merged into llama.cpp master on 2026-12-03, so a current llama.cpp build is required (the diff and the llama.cpp release notes were not read).

### S9. llama.cpp quantize README

**S9-a**
> This process however, may introduce some accuracy loss which is usually measured in [Perplexity](https://huggingface.co/docs/transformers/en/perplexity) (ppl) and/or [Kullback–Leibler Divergence]. This can be minimized by using a suitable imatrix file.

Establishes: the two standard quality metrics for quants (perplexity and KL divergence) and that an importance matrix helps.

**S9-b, options**
> * `--pure` disable k-quant mixtures and quantizes all tensors to the same type
> * `--imatrix file_name` use data in file_name as importance matrix for quant optimizations
> * `--tensor-type` quantize specific tensor(s) to specific quant types. Supports regex syntax.
> * `--prune-layers` prune (remove) the layers in the list
> * `--target-bpw` automatically choose quant types to meet an overall bits per weight (bpw) target
> * `--target-size` automatically choose quant types to meet a file size target

Establishes: stock llama.cpp already has per-tensor type control (`--tensor-type`) and automatic size-targeted allocation (`--target-bpw`), the simple cousins of RCO. The README does not say what algorithm `--target-bpw` uses (it only links PR #15550).

**S9-c, commands**
```bash
python convert_hf_to_gguf.py --outfile gemma-4-E2B-it-bf16.gguf --outtype bf16 --remote google/gemma-4-E2B-it
./build/bin/llama-quantize gemma-4-E2B-it-bf16.gguf gemma-4-E2B-it-Q4_K_M.gguf Q4_K_M
./llama-quantize --dry-run input-model-f32.gguf q4_k_m 8
./llama-quantize --target-bpw 4.5678 --state-file --imatrix imatrix.gguf input-model-f32.gguf output-model.gguf
```
Establishes: lab commands (laptop CPU with a small model).

**S9-d, memory table (Llama 3.1, "Original size / Quantized size (Q4_K_M)")**
> 8B | 32.1 GB | 4.9 GB ; 70B | 280.9 GB | 43.1 GB ; 405B | 1,625.1 GB | 249.1 GB
(The "Original size" column is F32 here, 4 bytes/weight.)

**S9-e, quant-type table for Llama-3.1-8B (bits/weight measured, [table])**
> IQ1_S 2.0042 / 1.87 GiB; IQ2_XXS 2.3824 / 2.23; IQ2_S 2.7403 / 2.56; IQ3_XXS 3.2548 / 3.04; IQ3_S 3.6606 / 3.42; IQ4_XS 4.4597 / 4.17; Q2_K 3.1593 / 2.95; Q3_K_M 3.9960 / 3.74; Q4_K_M 4.8944 / 4.58; Q5_K_M 5.7036 / 5.33; Q6_K 6.5633 / 6.14; Q8_0 8.5008 / 7.95; F16 16.0005 / 14.96
> text generation t/s @ 128: Q4_K_M 71.93 ±1.52, Q8_0 50.93 ±0.08, F16 29.17 ±0.04   (hardware not stated in the quoted table)

Establishes: the NAME of a quant (Q2_K, IQ3_XXS) is not its true bits per weight: Q2_K is 3.16 bpw, IQ2_S is 2.74 and IQ3_XXS is 3.25 on this model. Smaller files generate tokens faster (memory-bound), consistent with S12.
Note: the card's IQ3_XXS (3.25) and IQ2_S (2.75) labels match these measured values; the card's Q2_K_XL (3.00) is not in this table (Q2_K_XL not defined in any retrieved source; see section 5).

### S10. GGUF spec

**S10-a**
> GGUF is a file format for storing models for inference with GGML and executors based on GGML. GGUF is a binary format that is designed for fast loading and saving of models, and for ease of reading.
> - Single-file deployment ... - `mmap` compatibility: models can be loaded using `mmap` for fast loading and saving.
> The key difference between GGJT and GGUF is the use of a key-value structure for the hyperparameters (now referred to as metadata), rather than a list of untyped values.

**S10-b, naming convention**
> GGUF follow a naming convention of `[<Sidecar>]<BaseName><SizeLabel><FineTune><Version><Encoding><Type><Shard>.gguf`
> `Grok-100B-v1.0-Q4_0-00003-of-00009.gguf` ... Weight Encoding Scheme: Q4_0 ... Shard: 3 out of 9 total shards
> `mmproj` : Multimodal projector ...  `mtp` : Multi-Token Prediction heads (speculative-decoding draft module ...)
> `Mixtral-8x7B-v0.1-KQ2.gguf`: ... Expert Count: 8, Parameter Count: 7B

Establishes: file name anatomy: size label, encoding (the quant name), shard suffix `00001-of-00002`, and the `mmproj` / `mtp` sidecars the card ships.

**S10-c, type enum (excerpt)**
> GGML_TYPE_F32 = 0, GGML_TYPE_F16 = 1, GGML_TYPE_Q4_0 = 2, GGML_TYPE_Q4_1 = 3, ... GGML_TYPE_Q8_0 = 8, ... GGML_TYPE_Q2_K = 10, GGML_TYPE_Q3_K = 11, GGML_TYPE_Q4_K = 12, GGML_TYPE_Q5_K = 13, GGML_TYPE_Q6_K = 14, ... GGML_TYPE_IQ2_XXS = 16, GGML_TYPE_IQ2_XS = 17, GGML_TYPE_IQ3_XXS = 18, GGML_TYPE_IQ1_S = 19, GGML_TYPE_IQ4_NL = 20, GGML_TYPE_IQ3_S = 21, GGML_TYPE_IQ2_S = 22, GGML_TYPE_IQ4_XS = 23, ... GGML_TYPE_IQ1_M = 29, GGML_TYPE_BF16 = 30, ... GGML_TYPE_MXFP4 = 39, GGML_TYPE_NVFP4 = 40, GGML_TYPE_Q1_0 = 41, GGML_TYPE_Q2_0 = 42, GGML_TYPE_F8_E4M3 = 43
> The `ggml_type` values below mirror `enum ggml_type` in include/ggml.h, which is authoritative and gains new values over time

Establishes: every tensor in a GGUF carries its own `ggml_type`, which is the mechanism that makes a per-tensor mixed-type file legal. Q1_0 (used on the Qwen4 card) is in the enum. "Q2_K_XL" is NOT a ggml_type: it is a naming label (see section 5).

**S10-d**
> **`general.quantization_version: uint32`**: The version of the quantization format. Not required if the model is not quantized ... separate to the quantization scheme ...

### S11. GPTQ (papers/arxiv-2210.17323.pdf)

**S11-a, Abstract (p1)**
> GPTQ, a new one-shot weight quantization method based on approximate second-order information, that is both highly-accurate and highly-efficient. Specifically, GPTQ can quantize GPT models with 175 billion parameters in approximately four GPU hours, reducing the bitwidth down to 3 or 4 bits per weight, with negligible accuracy degradation relative to the uncompressed baseline.

**S11-b, Section 1 (p1)**
> the parameters of GPT3-175B occupy 326GB (counting in multiples of 1024) of memory when stored in a compact float16 format. ... post-training methods ..., which compress the model in one shot, without retraining

**S11-c, Section 4, Step 1-2 (p4-5)**
> The original OBQ method quantizes rows of W independently, in a specific order defined by the corresponding errors. By contrast, we will aim to quantize the weights of all rows in the same order ... This reduces the overall runtime from O(d_row · d_col³) to O(max{d_row · d_col², d_col³})
> Such operations cannot properly utilize the massive compute capabilities of modern GPUs, and will be bottlenecked by the significantly lower memory bandwidth.
> Our entire GPTQ calibration data consists of 128 random 2048 token segments

**S11-d, Section 5 (p7)**
> at 3-bit, RTN collapses, while GPTQ is still able to maintain good performance on most tasks, losing only 0.3 − 0.6 points for more than 5× compression. ... group-size 1024 (≈ 0.02 extra bits) improves perplexities by about 0.2 on average and group-size 128 (≈ 0.15 extra bits) by another 0.1

Establishes (S11 overall): PTQ with a calibration set; quantize column by column and push the rounding error into not-yet-quantized weights using inverse-Hessian information; RTN = naive round-to-nearest baseline; group size costs extra bits (about 0.15 bit at group 128 in this paper's accounting).

### S12. AWQ (papers/arxiv-2306.00978.pdf)

**S12-a, Abstract (p1)**
> AWQ finds that not all weights in an LLM are equally important. Protecting only 1% salient weights can greatly reduce quantization error. To identify salient weight channels, we should refer to the activation distribution, not weights. ... AWQ employs an equivalent transformation to scale the salient weight channels to protect them. ... AWQ does not rely on any backpropagation or reconstruction, so it generalizes to different domains and modalities without overfitting the calibration set.

**S12-b, Section 1 (p2)**
> Quantization-aware training (QAT) is not efficient due to the high training cost, while post-training quantization (PTQ) suffers from large accuracy degradation under a low-bit setting. The closest work is GPTQ, which uses second-order information to perform error compensation. However, it may overfit the calibration set during reconstruction
> Low-bit weight-only quantization (e.g., W4A16), where only weights are quantized into low-bit integers ... We focus on the second setting in this work since it not only reduces the hardware barrier (requiring a smaller memory size) but also speeds up token generation (remedies memory-bound workload).

**S12-c, Section 3.1 (p4)**
> We observe that the weights of LLMs are not equally important: there is a small fraction of salient weights that are much more important for LLMs' performance compared to others.
> (Fig. 2 caption) (a) RTN quantization (PPL 43.2) (b) Keep 1% salient weights in FP16 (PPL 13.0) (c) Scale the weights before quantization (PPL 13.0)

Establishes: AWQ defined; "W4A16" naming; QAT vs PTQ in one sentence; the memory-bound argument (weight-only quantization speeds up decode).

### S13-S17 (neighbours)

**S13 LLM.int8() abstract (p1)**
> we develop a two-part quantization procedure, LLM.int8(). We first use vector-wise quantization with separate normalization constants for each inner product in the matrix multiplication, to quantize most of the features. However, for the emergent outliers, we also include a new mixed-precision decomposition scheme, which isolates the outlier feature dimensions into a 16-bit matrix multiplication while still more than 99.9% of values are multiplied in 8-bit.

Establishes: outlier features are why naive int8 fails and why "keep a few things in high precision" recurs (also AWQ's 1%, and the Qwen4 card keeping some tensors BF16).

**S14 QLoRA abstract**
> (a) 4-bit NormalFloat (NF4), a new data type that is information theoretically optimal for normally distributed weights (b) Double Quantization to reduce the average memory footprint by quantizing the quantization constants, and (c) Paged Optimizers
> QLoRA backpropagates gradients through a frozen, 4-bit quantized pretrained language model into Low Rank Adapters (LoRA).

Establishes: the example of a non-uniform data type (NF4), and "double quantization" (the same idea as K-quant super-blocks per S19).

**S15 BitNet b1.58 abstract**
> BitNet b1.58, in which every single parameter (or weight) of the LLM is ternary {-1, 0, 1}. It matches the full-precision (i.e., FP16 or BF16) Transformer LLM with the same model size and training tokens in terms of both perplexity and end-task performance

Establishes: the quantization-aware-TRAINING extreme: trained ternary from scratch (contrast with PTQ). Reported for the paper's own models, not for converting an existing checkpoint.

**S16 SparseGPT abstract**
> large-scale generative pretrained transformer (GPT) family models can be pruned to at least 50% sparsity in one-shot, without any retraining, at minimal loss of accuracy. ... can reach 60% unstructured sparsity with negligible increase in perplexity: remarkably, more than 100 billion weights from these models can be ignored at inference time. SparseGPT generalizes to semi-structured (2:4 and 4:8) patterns, and is compatible with weight quantization approaches.

**S17 Hinton distillation, Introduction**
> to use the class probabilities produced by the cumbersome model as "soft targets" for training the small model.
> we can train the small model to generalize in the same way as the large model.

**S18 Mixed Precision Training**
> Weights, activations, and gradients are stored in IEEE half-precision format
> Since FP16 has 10 bits of mantissa

Establishes only: FP16 has a 10-bit mantissa and was used to store weights, activations and gradients. Not read for BF16 (BF16 bit layout is NOT in any retrieved source; see section 5).

### S19. Julia Turc, "Reverse-engineering GGUF" (auto-captions; timestamps h:mm:ss)

**S19-a [0:05:28]**
> CPP has seen three major generations of quantization algorithms. Legacy quants, Kquans, and I quants. ... Legacy quans usually end in zero or one, while Kquans and Iquans include their letter in the name. The Q part tells us the bit width. For example, Q4 means the weights are stored as 4bit integers.

**S19-b [0:07:00-0:09:30, type zero vs type one]** (captions fragmentary; key lines) "symmetric and asymmetric quantization" ... "the scale measures how wide one" bin is ... "This is where type one quantization" ... "the zero point" ... "one quants depend on two constants s and z".
Establishes: type-0 = symmetric (scale only), type-1 = asymmetric (scale + zero point/offset); scale = width of one integer bin.

**S19-c [0:10:01-0:10:50]**
> legacy quants use block ... constants for each block of 16 or 32 ... Given a weight matrix W, we'll split it ... each block, we'll find the minimum value ... we'll calculate a separate scales ... When you increase it, you save constants, but you lose granularity.

**S19-d [0:10:58-0:12:08] K-quants**
> Kquans, the second generation of the Llama CBP quantization algorithm, reduces this overhead with a deceptively simple solution. Why not quantise the quantization constants themselves? This time we'll group eight regular blocks into one big super block. ... the scales s and offsets alpha corresponding to each block are stored as int 8. They are themselves quantized values. ... we now need an extra pair of floating point 16 constants for the entire super block. This is a two-level quantization scheme. ... In our 16 billion parameter model, the overhead is only 1 GB instead of two.

Establishes: K-quant = block quantization + super-blocks (two-level scales). Speaker's caveat: "I'm not sure" about the letter K's origin (he thinks it is the author's initial, not "clustering"); the video is a third-party reverse-engineering, not official documentation (he says there is no official paper).

**S19-e [0:14:00-0:15:00] I-quants**
> This third generation of the llama CPP quantization algorithm is quite a big conceptual departure from Kquans. IQ interpret groups of weights as vectors in an n-dimensional space. ... we define a set of fixed reference vectors ... stored in a code book ... Quantizing the three weights ... means finding its nearest reference vector in the code book and then applying a scale to match its norm.

Establishes: IQ types are codebook (vector-style) quantizers living inside GGUF; the group dimension is 8 per the speaker ("primarily uses eight dimensional" vectors). This is relevant: S3 describes GSQ as a scalar method, whereas IQ types are codebook-based (see section 5).

**S19-f [0:17:38-0:18:20] importance matrix**
> Most likely I stands for importance as in importance matrix. The importance matrix was added at the same time with icquans, but it's actually an orthogonal concept that can be applied to legacy and kquans as well. The core idea is that not all model weights are equally important. A weight is considered important if small changes to it cause large changes in the model's output. So it deserves more precise quantization. To estimate importance, we observe model behavior on a calibration data set. Typically a few hundred examples from wiki text

**S19-g [0:23:35-0:24:40] S/M/L suffixes**
> modifier. Be it S for small, M for medium, L for large, and so on. These modifiers are present because not all model weights get quantized down to the same bit width. ... Even though officially the quantization method I used was Q4, we see a variety of precisions across the model. Indeed, some weights are truly in four bits, but some are in full precision like the layer norm ones and some are somewhere in between.

Establishes: a "Q4_K_M" file is already mixed precision; the Qwen4 release generalizes this to a searched allocation.

---------------------------------------------------------------------------
## 3. Concept list, ordered by prerequisite

For each concept: supporting extracts, then best place to learn it (only sources actually retrieved).

1. **Why size matters: memory and bandwidth.** Weights x bytes. Extracts S11-b (175B = 326 GB fp16), S9-d (8B = 32.1 GB at F32), S2-g (69.06 GB BF16). Decode is memory-bound: S12-b. Learn: AWQ intro; llama.cpp table S9-e (smaller type = faster tokens/s).
2. **Floating point and bits per weight.** FP32/FP16/BF16 as the "uncompressed" baselines (S2-g "Base (BF16) 16 bpw"; S18 FP16 has a 10-bit mantissa). BF16 layout not in any retrieved source - writer must cite a source not yet fetched (section 5). bpw as an average including per-block constants: S2-f, S11-d (group 128 ~0.15 extra bits), S9-e (measured bpw above nominal), S19-c.
3. **Round-to-nearest (RTN), scale, zero point, uniform grid.** S19-b/c, S6-c (formula W_q = scales * (q - zeros)), S3-d (symmetric grid G2 = {-2,-1,0,1}), S11 (RTN baseline). Learn: Julia Turc video 0:05-0:10.
4. **Block / group quantization and super-blocks.** S19-c/d, S11-d, S3-f (group 128), S14 (double quantization). Learn: S19.
5. **Non-uniform grids and codebooks.** S14 (NF4), S19-e (IQ codebooks), S3-b (vector/trellis vs scalar). Learn: S19, S3 intro.
6. **Outliers and importance.** S13, S12-a/c (1% salient), S19-f (imatrix). Learn: AWQ Fig. 2, LLM.int8() abstract.
7. **Post-training quantization (PTQ) vs quantization-aware training (QAT).** S12-b (one-sentence contrast), S11-b (PTQ without retraining), S15 (QAT extreme: trained ternary), S3 related work (EfficientQAT, S3 section 2). Learn: AWQ section 1; BitNet abstract.
8. **Calibration-based PTQ: GPTQ, AWQ.** S11-a/c/d, S12-a/c. Learn: the two papers; video S19 for GGUF's own imatrix variant.
9. **GGUF container and quant naming.** S10-a/b/c, S19-a/d/e/g, S9-e. Learn: S10 spec and S19 video; llama.cpp quantize README.
10. **Scalar vs vector quantization; the low-bit "error wall".** S3-a/b/g. Learn: GSQ intro.
11. **GSQ.** S3-c/d/e/f/g/j, S5-a, S2-c. Learn: GSQ paper sections 1 and 3 and the repo's "How GSQ Works".
12. **Mixed precision allocation as a budgeted choice problem.** S19-g, S9-b (`--tensor-type`, `--target-bpw`), S4-a/b/d/f, S2-k/l. Learn: RCO paper sections 1-3 plus Algorithm 1; the README of RCO.
13. **RCO.** S4-a to S4-f, S6-a/b. Learn: RCO README ("The budget manifold", "The optimizer").
14. **MoE and active-parameter naming; why experts dominate the byte budget.** S1-a, S2-b, S4-g; GGUF cannot do per-expert types (S2-b) and needs equal expert counts per layer (S4-e). Learn: the card's Overview. (A general MoE explainer video was not retrieved; S22 missing.)
15. **Quantizing the whole model: what stays high precision.** S2-d/k (embedding BF16, shared experts Q8_0, MTP Q4_K), S9-c (`--output-tensor-type`, `--token-embedding-type`).
16. **How quality is measured after quantization.** Perplexity and KL (S9-a), zero-shot accuracy (S3-g, S11), task accuracy with repeats and noise (S2-g/h, S7), token cost of reasoning (S3-j), calibration-set bias (S3-i), recovery % (S2-g). Learn: GSQ-RCO-eval README.
17. **Neighbours: pruning and distillation.** Pruning S16, S4-g (expert pruning), S9-b (`--prune-layers`); distillation S17 (soft targets). RCO's own teacher-student idea: S2-k ("The search's teacher is the BF16 checkpoint"), S4-f (KL objective). Learn: SparseGPT abstract, Hinton intro.
18. **Running and speeding up the result.** llama.cpp commands S2-i, speculative decoding with MTP S2-j/S1-b, serving engines S1-e, kernel dependence S3-h. Learn: the GGUF card Usage section.

---------------------------------------------------------------------------
## 4. Lab ideas (each tagged with a hardware tier)

All commands below are copied from retrieved READMEs; any adaptation is marked.

**L1. Hand-rolled RTN and group quantization in numpy. Tier: laptop CPU.**
Implement symmetric and zero-point round-to-nearest on a random Gaussian matrix and on a real small weight matrix; measure error vs group size and bits; compute the true bpw including one fp16 scale per group. Grounding: S19-b/c (formulas, block constants), S6-c (reconstruction formula), S11-d and S9-e (bpw above nominal). No external command needed.

**L2. Quantize a small GGUF model and compare types. Tier: laptop CPU.**
```bash
python convert_hf_to_gguf.py --outfile <model>-bf16.gguf --outtype bf16 --remote <small-hf-model>
./build/bin/llama-quantize --dry-run <model>-bf16.gguf q4_k_m 8
./build/bin/llama-quantize <model>-bf16.gguf <model>-Q4_K_M.gguf Q4_K_M
./llama-quantize --tensor-type attn_v=q5_k --tensor-type ffn_down=q5_k <in>.gguf <out>.gguf q4_k_m 8
```
(S9-c; the README example uses `google/gemma-4-E2B-it`; choose a model small enough for 23 GB RAM. Quality measurement tooling (`llama-perplexity`) is not described in any retrieved source; the README only says quality is measured in perplexity/KL. Verify the tool's flags before writing the chapter.) Compare file sizes with S9-e.

**L3. Inspect a GGUF's per-tensor types. Tier: laptop CPU.**
Read the header of a quantized file and histogram `ggml_type` per tensor, using the enum in S10-c. The spec describes the layout; the parsing tool (python `gguf` package) was not retrieved, so write the parser from the spec or check the package before use. Then do the same on the card's `tensor-allocation/*.rco-allocation.txt` (a small text file in the HF repo; not downloaded here) to see the allocation in S2-l.

**L4. Toy RCO: budget-constrained type assignment. Tier: laptop CPU.**
Build a multiple-choice knapsack with N groups, K options, costs c_k and a synthetic non-additive loss; implement the softmax logits, the closed-form normal (S4-b Eq. 2), tangent projection, Adam step, and the binary-search retraction (S4-c), and verify C(alpha) = B to machine precision at every step. Compare with a penalty method. Grounding: S4-b/c/d (Algorithm 1) and S4 section 4.1. Not a published command; written from the paper.

**L5. Calibration matters (small PTQ experiment). Tier: Colab G4 or laptop CPU for a tiny model.**
Quantize a small model with GPTQ via a standard library, calibrating on math/code vs general text, and evaluate on both (S3-i shows the effect on Kimi-K2.5; S12-b claims GPTQ can overfit calibration data). The library choice and commands are not in a retrieved source; decide and fetch its README before writing.

**L6. Run GSQ on a small dense model. Tier: Colab H100.**
```bash
bash scripts/setup_env.sh
SMOKE_TEST=1 bash scripts/run.sh
```
(S5-c, S5-b: tested on H100; 8B recipe needs "1× H100/A100 (80 GB)".) Set `quantization.gsq_bits` to 2 and `init_method` to `gptq` vs `rtn` for the ablation in S3-d. The README says serving/eval step needs sm>=80, so it also excludes a CPU-only laptop. Colab G4 is not covered by the README (section 5).

**L7. RCO mixed-precision search on Qwen3-8B. Tier: Colab H100 (hardware need not stated by the README).**
```bash
scripts/run_quantize.sh Qwen/Qwen3-8B $RCO_DATA_ROOT/qwen3_8b_db 8
scripts/run_search_quant.sh Qwen/Qwen3-8B $RCO_DATA_ROOT/qwen3_8b_db 2.5
```
(S6-b). The paper's wall clock is 62-215 minutes (S4-f, on its own hardware: A6000 for the EvoPress comparison, "4×A100" for a timing table); a Colab session may not fit. The `torchrun --nproc-per-node=8` form in S6-b assumes 8 GPUs.

**L8. Run the released GSQ-RCO GGUF. Tier: Colab H100 (card's tested config is a datacenter GPU) with a disk check.**
Commands: S2-i. Budget: IQ3_XXS needs 14.03 GB VRAM + 1.02 GB RAM + 0.49 GB MTP + a 40.96 GB BF16 n-gram file on disk (S2-d,e), so about 56 GB of disk in total, or about 37 GB with the Q8_0 table (S2-e, not benchmarked by the authors: "We have not benchmarked the Q8_0 table"). A Colab runtime with a recent llama.cpp (the Qwen4 PR merged 2026-12-03, S8) must be built from source. Whether the laptop (23 GB RAM, no GPU) can run it CPU-only is not stated anywhere; the card only shows `-ngl 99`. Treat CPU-only as an unverified experiment, not a lab step.

**L9. Reproduce a benchmark slice on a quant. Tier: Colab H100.**
```bash
python -m pip install 'lighteval[litellm]'
lighteval endpoint litellm <config>.yaml "gpqa:diamond@n=3|0" --output-dir results
```
(S7.) Point the config at a local llama-server running the quant (S2-i). Note S7 sets 128,000 max new tokens and reasoning at `xhigh`; a full run is long. Use a small subset or a small model for the lab, and report the noise (S2-h: one AIME answer = 0.33 points).

**L10. Speculative decoding with the MTP layer. Tier: Colab H100.**
`--spec-type draft-mtp --spec-draft-n-max 3` (S2-i). Measure tokens/s with and without; the card's own result is 0.9x-1.5x (S2-j), so the lab is about checking when it helps.

---------------------------------------------------------------------------
## 5. Not confirmed

Things expected or implied by the brief that no retrieved source establishes. Do not state these as fact in chapters.

1. **"A3B" naming rule.** Neither card defines the suffix in words. What is supported: S1-a "35B with 3B activated", and S4-g calls Qwen3-Coder-Next "an 80B3A MoE model". The pattern "A3B = 3B active" is consistent with those, but it is an inference.
2. **A 70 GB to 12-15 GB claim as stated in the chat.** Supported only after adjustment: BF16 "On GPU" 69.06 GB vs 11.88-15.11 GB for the quants (S2-g). The full deployment also needs 1.02 GB embedding in RAM, 0.49 GB MTP, and a 20.5B-parameter n-gram table of 21.76-40.96 GB on SSD (S2-d,e). The base checkpoint's total size (including 20B n-gram + 2B MTP) was not retrieved.
3. **GSQ vs IQ (codebook) types.** S3 describes GSQ as scalar quantization on a "symmetric scalar grid" and its GGUF extension covers K-Quant checkpoints (Appendix E; Tables 4 and 14 use Q3_K_M and Q2_K). S19-e describes IQ types as codebook (vector-like) quantizers. The Qwen4 card (S2-k) says GSQ is applied "at every candidate GGUF quantization type" including IQ1_S...IQ3_S and Q1_0, but no retrieved source explains how GSQ's logit relaxation is applied to IQ codebooks. The paper (v3, Nov 2026) predates or does not describe this.
4. **How RCO is applied to GGUF Qwen4.** The RCO repo README (S6) implements bitwidths 2-8 over HF checkpoints and expert pruning, not GGUF type ladders. The paper mentions GGUF only as a constraint source (S4-e). The Qwen4 search (161 choices, per-type costs) is described only in S2-k. Whether the code for the Qwen4 GGUF pipeline is public is not confirmed. The paper's experiment on Qwen3-8B uses perplexity; the card's search uses a teacher (BF16) and "calibration data generated by the model" but the loss function for that run is not stated in the card (the paper's Qwen3-8B loss is KL divergence, S4-f).
5. **Q2_K_XL.** It is a name on the card (3.00 bpw) but is not a `ggml_type` (S10-c) and not in the llama.cpp bpw table (S9-e). Its definition as a build label was not found.
6. **Qwen4 wrapper in GSQ.** The README lists wrappers for Llama, Qwen3, Qwen3-MoE, Qwen3.5/3.6(-MoE), Gemma-4, Kimi (S5); Qwen4 is not listed. No source says which GPU count/time the Qwen4 quantization took (the card only thanks Verda and ISTA for compute).
7. **Colab G4 and TPU v6e suitability.** Not mentioned in any retrieved source. GSQ was tested on Hopper and L40S/Ada (S5-b). No source says what hardware a Colab "G4" runtime provides; do not assume.
8. **CPU-only inference of the Qwen4 GGUF, and its speed.** Not stated. The only speed figure is one H200 test (S2-j). The llama.cpp S9-e throughput table does not state the hardware used.
9. **Qwen4 benchmark numbers from the vendor.** The score table of S1 is an image and was not read. The quant card's base-model scores (S2-g) are the authors' own measurements at `xhigh`, a different protocol from any vendor table.
10. **GSQ-RCO-eval repo mismatch.** The README is written for a model named "inkling-2-mini" (with "DSpark" speculation), not Qwen4 (S7). The card links to it as the evaluation guide for these checkpoints, but the Qwen4-specific commands are not given there.
11. **Why `--target-bpw` in llama.cpp is chosen as it is.** S9-b says what it does; the algorithm is only a link (PR #15550), not read.
12. **K-quant internals beyond the video.** Block size 32 weights, 8 blocks per super-block, int8 scales per S19-d are from a third-party video, not from llama.cpp documentation. The k-quants PR #1684 and the ggml source were not retrieved. The video's statement about the origin of the letter K is the speaker's belief, not a fact.
13. **BF16 bit layout and the definition of floating point.** Not in any retrieved source (S18 gives only "IEEE half-precision" / "10 bits of mantissa" for FP16). Needs a source (for example the BF16 paper or a documentation page) before the "floating point" section is written.
14. **QAT of mainstream models.** No retrieved source covers QAT in practice beyond S12-b's one-sentence contrast, S15 (ternary from scratch) and the S3 related-work mention of EfficientQAT. The Qwen team's own QAT/low-precision release plans are not covered.
15. **Distillation of LLMs.** Only the original Hinton idea (S17) was read; nothing about LLM-scale distillation recipes.
16. **imatrix mechanics for the Qwen4 build.** The card does not say whether an imatrix was used; it says calibration data was model-generated (S2-k).
17. **Allocation text files and `mtp-patch` contents.** The HF repo files `tensor-allocation/*.txt` and `mtp-patch/patch_mtp.py` were not downloaded or inspected (only mentioned by the card).
18. **Other videos.** S20 and S21 were downloaded but not read, S22 failed; no claim is drawn from them. A MoE explainer video and a GPTQ/AWQ walkthrough are therefore still missing.
19. **Quality caveat.** All Qwen4 quality figures are from the quantizers' own evaluation (ISTA-DASLab), reported with one seed on two of five benchmarks (S2-h); no independent replication was found.

---------------------------------------------------------------------------
## 6. Additional extracts (added while writing the chapters, 2026-12-10)

Raw files: `research/compression-raw/` (ggml-common.h, perplexity-readme.md, pr1684.json, wiki-bfloat16.txt, wiki-half.txt, gguf-spec.md); transcript `research/transcripts/compression-WmvZwR4rKJg.txt`. Wikipedia quotes had their wiki markup (links, refs) removed; the words are unchanged.

### S23. llama.cpp `ggml/src/ggml-common.h` (https://github.com/ggml-org/llama.cpp/blob/master/ggml/src/ggml-common.h, raw file fetched 2026-12-10)

**S23-a, block sizes**
> // QK = number of values after dequantization
> // QK_K = super-block size
> #define QK_K 256
> #define K_SCALE_SIZE 12

**S23-b, legacy blocks**
> #define QK4_0 32
> typedef struct { ggml_half d; // delta
>     uint8_t qs[QK4_0 / 2]; // nibbles / quants } block_q4_0;
> #define QK8_0 32
> typedef struct { ggml_half d; // delta
>     int8_t  qs[QK8_0]; // quants } block_q8_0;

(struct bodies reflowed; fields are exactly these.) Arithmetic: Q4_0 = 2 + 16 = 18 bytes per 32 weights = 4.5 bits per weight; Q8_0 = 2 + 32 = 34 bytes per 32 = 8.5 bpw (S9-e measures 8.5008 on Llama-3.1-8B).

**S23-c, K-quant blocks (comments are verbatim)**
> // 2-bit quantization
> // weight is represented as x = a * q + b
> // 16 blocks of 16 elements each
> // Effectively 2.625 bits per weight
> typedef struct { uint8_t scales[QK_K/16]; // scales and mins, quantized with 4 bits
>     uint8_t qs[QK_K/4]; // quants
>     ... ggml_half d; // super-block scale for quantized scales
>     ggml_half dmin; // super-block scale for quantized mins } block_q2_K;
> // 4-bit quantization
> // 8 blocks of 32 elements each
> // weight is represented as x = a * q + b
> // Effectively 4.5 bits per weight
> typedef struct { ... ggml_half d; // super-block scale for quantized scales
>     ggml_half dmin; // super-block scale for quantized mins ...
>     uint8_t scales[K_SCALE_SIZE]; // scales and mins, quantized with 6 bits
>     uint8_t qs[QK_K/2]; // 4--bit quants } block_q4_K;
> // 6-bit quantization
> // weight is represented as x = a * q
> // 16 blocks of 16 elements each
> // Effectively 6.5625 bits per weight
> typedef struct { uint8_t ql[QK_K/2]; uint8_t qh[QK_K/4]; int8_t scales[QK_K/16]; // scales, quantized with 8 bits
>     ggml_half d; // super-block scale } block_q6_K;
> // 3-bit quantization ... // Effectively 3.4375 bits per weight ... uint8_t scales[12]; // scales, quantized with 6 bits
> // 5-bit quantization ... // Effectively 5.5 bits per weight

Arithmetic from the struct fields (my computation; the struct has `static_assert`s that fix these sizes): Q4_K = 2·2 + 12 + 128 = 144 bytes per 256 weights = 4.5 bpw; Q2_K = 16 + 64 + 4 = 84 bytes = 2.625 bpw; Q3_K = 32 + 64 + 12 + 2 = 110 bytes = 3.4375 bpw; Q5_K = 4 + 12 + 32 + 128 = 176 bytes = 5.5 bpw; Q6_K = 128 + 64 + 16 + 2 = 210 bytes = 6.5625 bpw.

**S23-d, IQ blocks (comments are verbatim)**
> // (Almost) "true" 2-bit quantization.
> // Due to the need to use blocks as per ggml design, it ends up using
> // 2.0625 bpw because of the 16-bit scale for each block of 256.
> typedef struct { ggml_half d; uint16_t qs[QK_K/8]; } block_iq2_xxs;
> // 2.5625 bpw quants   (block_iq2_s: d, qs[QK_K/4], qh[QK_K/32], scales[QK_K/32])
> // (Almost) "true" 3-bit quantization.
> // Due to the need to use blocks as per ggml design, it ends up using
> // 3.0625 bpw because of the 16-bit scale for each block of 256.
> typedef struct { ggml_half d; uint8_t qs[3*QK_K/8]; } block_iq3_xxs;
> // 3.4375 bpw   (block_iq3_s)
> // 1.5625 bpw   (block_iq1_s: d, qs[QK_K/8], qh[QK_K/32])

Establishes: the *pure* IQ3_XXS format is 3.0625 bpw, IQ2_S 2.5625, IQ3_S 3.4375, IQ2_XXS 2.0625, IQ1_S 1.5625. The Qwen4 card's "IQ3_XXS 3.25 bpw" is therefore the average of a mixed per-tensor allocation (S2-a, S2-f), not the pure format. The IQ block structs carry no `min`: the codebook indices live in `qs`/`qh`; the source of this section does not itself say the table is a codebook (S19-e does).

### S24. llama.cpp `tools/perplexity/README.md` (https://github.com/ggml-org/llama.cpp/blob/master/tools/perplexity/README.md)

**S24-a**
> Perplexity measures how well the model can predict the next token with lower values being better.
> Note that perplexity is **not** directly comparable between models, especially if they use different tokenizers.
> Within llama.cpp the perplexity of base models is used primarily to judge the quality loss from e.g. quantized models vs. FP16.
> The convention among contributors is to use the Wikitext-2 test set for testing unless noted otherwise (can be obtained with `scripts/get-wikitext-2.sh`).

**S24-b, KL divergence workflow**
> More statistics can be obtained by recording the logits from the FP16 version of a model.
> To do this, supply `perplexity` with `--kl-divergence-base path/to/logit/binary/file.kld`.
> The logit file will be very large, 11 GiB for LLaMA 2 or 37 GiB for LLaMA 3 when using the Wikitext-2 test set.
> Once you have the file, supply `perplexity` with the quantized model, the logits file via `--kl-divergence-base`, and finally the `--kl-divergence` argument to indicate that the program should calculate the so-called Kullback-Leibler divergence.
> This is a measure of how similar the FP16 and the quantized logit distributions are with a value of 0 indicating that the distribution are the same.

**S24-c, other statistics**
> * Same top p: Percentage of how often the token was assigned the highest probabilities by both models.
> * Percentiles of change in "correct" token probability. ... If the percentiles are symmetric then the quantization is essentially just adding noise. If the negative values are significantly larger than the positive values then this indicates that the model is actually becoming worse from the quantization.

**S24-d, scoreboard rows (LLaMA 3 8b, CUDA backend, RTX 4090, sorted by KLD; columns Quantization | imatrix | size GiB | PPL | ΔPPL | KLD)**
> | f16 | None | 14.97 | 6.233160 ± 0.037828 | 0.001524 ± 0.000755 | 0.000551 ± 0.000002 |
> | q8_0 | None | 7.96 | 6.234284 ± 0.037878 | 0.002650 ± 0.001006 | 0.001355 ± 0.000006 |
> | q6_K | None | 6.14 | 6.253382 ± 0.038078 | 0.021748 ± 0.001852 | 0.005452 ± 0.000035 |
> | q5_K_M | None | 5.33 | 6.288607 ± 0.038338 | 0.056974 ± 0.002598 | 0.010762 ± 0.000079 |
> | q4_K_M | WT 10m | 4.58 | 6.382937 ± 0.039055 | 0.151303 ± 0.004429 | 0.028152 ± 0.000240 |
> | q4_K_M | None | 4.58 | 6.407115 ± 0.039119 | 0.175482 ± 0.004620 | 0.031273 ± 0.000238 |

Establishes: a real KL-vs-size scoreboard; an importance matrix lowered Q4_K_M's KLD from 0.0313 to 0.0282 on this model. (Rows below q4_K_S, which reach 2-3 bit types, were not quoted.)

### S25. llama.cpp PR #1684 "k-quants" (https://github.com/ggml-org/llama.cpp/pull/1684, body via GitHub API)

**S25-a**
> In "type-0", weights `w` are obtained from quants `q` using `w = d * q`, where `d` is the block scale. In "type-1", weights are given by `w = d * q + m`, where `m` is the block minimum.
> `GGML_TYPE_Q4_K` - "type-1" 4-bit quantization in super-blocks containing 8 blocks, each block having 32 weights. Scales and mins are quantized with 6 bits. This ends up using `4.5` bpw.
> `GGML_TYPE_Q2_K` - "type-1" 2-bit quantization in super-blocks containing 16 blocks, each block having 16 weight. Block scales and mins are quantized with 4 bits. This ends up effectively using `2.5625` bits per weight (bpw)

Note: the PR text says 2.5625 bpw for Q2_K, the current header (S23-c) says "Effectively 2.625" and the struct arithmetic gives 2.625. Use 2.625 and say the PR text differs.

**S25-b, quantization mixes**
> `LLAMA_FTYPE_MOSTLY_Q4_K_M` - uses `GGML_TYPE_Q6_K` for half of the `attention.wv` and `feed_forward.w2` tensors, else  `GGML_TYPE_Q4_K`
> `LLAMA_FTYPE_MOSTLY_Q3_K_S` - uses `GGML_TYPE_Q3_K` for all tensors
> with this PR, all quantization variants use 6-bit quantization for the `output.weight` tensor.

**S25-c**
> the 6-bit quantized perplexity is within `0.1%` or better from the original `fp16` model.

### S26. Wikipedia "bfloat16 floating-point format" (https://en.wikipedia.org/wiki/Bfloat16_floating-point_format, raw wikitext fetched 2026-12-10)

> bfloat16 has the following format: Sign bit: 1 bit. Exponent width: 8 bits. Significand precision: 8 bits (7 explicitly stored, with an implicit leading bit), as opposed to 24 bits in a classical single-precision floating-point format
> It preserves the approximate dynamic range of 32-bit floating-point numbers by retaining 8 exponent bits, but supports only an 8-bit precision rather than the 24-bit significand of the binary32 format.
> The bfloat16 binary floating-point exponent is encoded using an offset-binary representation, with the zero offset being 127
> normalized value: (−1)^signbit × 2^(exponentbits−127) × 1.significandbits
> From bfloat16 to binary32. Since binary32 can represent all exact values in bfloat16, the conversion simply pads 16 zeros in the significand bits.
> Preserving the exponent bits maintains the 32-bit float's range of ≈ 10^−38 to ≈ 3 × 10^38.

### S27. Wikipedia "Half-precision floating-point format" (https://en.wikipedia.org/wiki/Half-precision_floating-point_format, raw wikitext fetched 2026-12-10)

> The IEEE 754 standard specifies a binary16 as having the following format: Sign bit: 1 bit. Exponent width: 5 bits. Significand precision: 11 bits (10 explicitly stored)
> This can express values in the range ±65,504, with the minimum value above 1 being 1 + 1/1024.
> The half-precision binary floating-point exponent is encoded using an offset-binary representation, with the zero offset being 15
> normalized value: (−1)^signbit × 2^(exponent−15) × 1.significantbits

### S28. "LLM Quantization Explained: GPTQ, AWQ, QLoRA, GGUF and More", Tales Of Tensors, 30:13 (https://www.youtube.com/watch?v=WmvZwR4rKJg; auto-captions in research/transcripts/compression-WmvZwR4rKJg.txt, read in full). Recognition errors in captions corrected only where obvious. Numbers are the video's own claims; none was verified against a paper unless noted.

**S28-a [0:21-0:36]**
> Memory equals parameters times bytes per value. A single FP32 parameter costs four bytes. Multiply that by 70 billion parameters and you're looking at 280 GB just to hold the weights.

**S28-b [1:37-2:11]** "for LLMs generating one token at a time, the bottleneck is almost entirely about memory bandwidth. ... At batch size one, generating a single token requires reading all model weights from memory once. That's roughly one multiply add per weight, arithmetic intensity of about one flop per byte."

**S28-c [4:40-5:04]** "In every case, you're doing the same math, mapping continuous values to a discrete grid of levels. The fewer bits you use, the coarser the grid, the larger the errors."

**S28-d [5:12-6:21] worked example** "The scale factor S is just the range divided by 255 ... The zero point Z tells us which int8 value corresponds to real zero. ... This ensures zero is always representable ... To get the value back, we dequantize."

**S28-e [6:44-7:04]** "Asymmetric quantization ... covers the actual data range efficiently. Symmetric quantization forces Z to zero, centering the grid. ... weights are roughly symmetric, so use symmetric quantization. Activations are often one-sided, so use asymmetric."

**S28-f [7:08-7:58 / 8:07-8:16] outliers and granularity** "With per tensor quantization, we use one scale factor for the entire matrix. That scale is dominated by the outliers. ... Per channel quantization gives each row its own scale. ... Per group quantization subdivides further." "For a 4096 by 4096 matrix at group size 128, the scale overhead is only about 3%."

**S28-g [8:40-9:21] formats** "BF16 keeps that same 8-bit exponent, so the same astronomical dynamic range as FP32, but chops the mantissa down to seven bits. FP16 goes the other way. Five exponent bits, but 10 mantissa bits. ... Maximum representable value is just 65,504. ... Pass the value 100,000 through FP16 and you get infinity, overflow."

**S28-h [9:26-10:00] NF4** "NF4, or normal float 4. It's not a floating-point format at all. It's a 4-bit lookup table. Its 16 values are placed at the quantiles of a standard normal distribution. Compare this to int4, which spaces its 16 levels uniformly."

**S28-i [10:13-11:08] QAT vs PTQ** "Quantization-aware training, or QAT, inserts fake quantization nodes directly into the training loop. ... It uses the straight-through estimator to approximate gradients through the non-differentiable rounding operation. The upside is the best possible accuracy. The downside is that you need to retrain the model." "Post-training quantization, or PTQ, works on an already trained model. You take a small calibration data set, typically 128 to 512 samples, and use it to determine quantization parameters. No gradient updates, no retraining."

**S28-j [12:08-12:35] RTN vs GPTQ** "OPT 1.3B at FP16 has a perplexity of 14.63 ... Naive rounding at 4-bit gives 48.24 ... At 3-bit, it jumps to over 13,000 ... GPTQ at 4-bit. 15.47." (video's numbers; the GPTQ paper's Table of OPT results is in papers/arxiv-2210.17323.txt, not re-checked against this video's figures)

**S28-k [12:52-13:48] GPTQ mechanism** "Find a quantized weight matrix W hat that produces the same layer outputs as the original W, measured across calibration inputs X. The Hessian, H = 2XX transpose, captures how sensitive the output is to each weight. ... GPTQ quantizes column by column, left to right. ... instead of accepting that error, GPTQ uses the inverse Hessian to compute exactly how to adjust all remaining weights to compensate."

**S28-l [14:41-15:50] AWQ** "about 1% have magnitudes 10 to 50 times larger than the rest. These are the salient channels. ... Saliency is determined by how much a weight channel is used, not how large the weight itself is. ... AWQ's trick is that instead of mixed precision, it scales the salient weight channels before quantization. ... The activations are divided by two and fused into the preceding layer at zero cost."

**S28-m [24:19-25:12] perplexity and size** "Perplexity measures how surprised the model is by the next token. Lower perplexity means better predictions." "Why do larger models compress better? More parameters means more redundancy in the weight space." (video's explanation, not a cited result; S3-g shows 70B degrading less than 8B)

**S28-n [27:06-28:40] BitNet** "BitNet B1.58 is not a post-training compression technique. ... Log base 2 of 3 = 1.58 bits per weight. ... BitNet must be trained from scratch. It cannot be applied to existing models."

### S11-e. GPTQ Algorithm 1 and setup (papers/arxiv-2210.17323.txt, Section 4 end, p. 5-6)

> Algorithm 1 Quantize W given inverse Hessian H−1 = (2XX> + λI)−1 and blocksize B.
>   Q ← 0drow ×dcol  // quantized output
>   E ← 0drow ×B  // block quantization errors
>   H−1 ← Cholesky(H−1 )>  // Hessian inverse information
>   for i = 0, B, 2B, . . . do
>      for j = i, . . . , i + B − 1 do
>         Q:,j ← quant(W:,j )  // quantize column
>         E:,j−i ← (W:,j − Q:,j ) / [H−1 ]jj  // quantization error
>         W:,j:(i+B) ← W:,j:(i+B) − E:,j−i · H−1 j,j:(i+B)  // update weights in block
>      end for
>      W:,(i+B): ← W:,(i+B): − E · H−1 i:(i+B),(i+B):  // update all remaining weights
>   end for
(pdftotext flattened the subscripts; the algorithm is as printed.)
> Our entire GPTQ calibration data consists of 128 random 2048 token segments from the C4 dataset ... We perform standard uniform per-row asymmetric quantization on the min-max grid
> Our primary baseline, denoted by RTN, consists of rounding all weights to the nearest quantized value on exactly the same asymmetric per-row grid that is also used for GPTQ
> Hence, the quantization process operates not on the layer inputs in the full precision model but on the actual layer inputs in the already partially quantized one.

### S10-e. GGUF binary layout (research/compression-raw/gguf-spec.md, https://github.com/ggml-org/ggml/blob/master/docs/gguf.md)
> Must be `GGUF` at the byte level: `0x47` `0x47` `0x55` `0x46`.   (magic, uint32)
> Must be `3` for version described in this spec  (version, uint32)
> uint64_t tensor_count; uint64_t metadata_kv_count;
> gguf_string_t: uint64_t len; char string[len]   (UTF-8, not null-terminated)
> gguf_tensor_info_t: gguf_string_t name; uint32_t n_dimensions; uint64_t dimensions[n_dimensions]; ggml_type type; uint64_t offset;
> The offset of each tensor's data must be a multiple of `ALIGNMENT`
> If the alignment is **not** specified, assume it is `32`.
> GGUF_METADATA_VALUE_TYPE_ARRAY = 9, GGUF_METADATA_VALUE_TYPE_UINT64 = 10, GGUF_METADATA_VALUE_TYPE_INT64 = 11, GGUF_METADATA_VALUE_TYPE_FLOAT64 = 12
> A string in GGUF. struct gguf_string_t { uint64_t len; char string[len]; }
The lower enum values 0-8 (uint8, int8, uint16, int16, uint32, int32, float32, bool, string) are in the same spec section; see gguf-spec.md lines ~200-230 (the lab `labs/compression/gguf-inspect.py` uses them and checks the layout by writing then re-reading its own file; it is not validated against llama.cpp).
Also, `ggml_type` is stored as a uint32 enum (the numeric values are S10-c).
