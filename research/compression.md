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
| S8 | llama.cpp PR #33626 "model: qwen4" (metadata and changed-file list via GitHub API; diff text itself not read) | https://github.com/ggml-org/llama.cpp/pull/33626 | PR | yes (metadata + file list) | research/compression-raw/llamacpp-pr33626.json, pr33626-files.json |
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
| S20 | "LLM Quantization Explained: GPTQ, AWQ, QLoRA, GGUF and More", 30:14 | https://www.youtube.com/watch?v=WmvZwR4rKJg | video transcript | yes, read (extracts are under S28 in section 6; same video) | research/transcripts/compression-WmvZwR4rKJg.txt |
| S21 | "Which Quantization Method is Right for You? (GPTQ vs. GGUF vs. AWQ)", 15:51 | https://www.youtube.com/watch?v=mNE_d-C82lI | video transcript | yes, read in full (S21 in section 7) | research/transcripts/compression-mNE_d-C82lI.txt |
| S22 | Maarten Grootendorst, "A Visual Guide to Mixture of Experts (MoE) in LLMs", 19:44 | https://www.youtube.com/watch?v=sOPDGQjFcuM | video transcript (auto captions, json3) | yes, read in full (retry succeeded; S22 in section 7) | research/transcripts/compression-sOPDGQjFcuM.cues.txt (+ .txt, json3) |
| S23 | llama.cpp `ggml/src/ggml-common.h` | https://github.com/ggml-org/llama.cpp/blob/master/ggml/src/ggml-common.h | source file | yes | research/compression-raw/ggml-common.h |
| S24 | llama.cpp `tools/perplexity/README.md` | https://github.com/ggml-org/llama.cpp/blob/master/tools/perplexity/README.md | README | yes | research/compression-raw/perplexity-readme.md |
| S25 | llama.cpp PR #1684 "k-quants" | https://github.com/ggml-org/llama.cpp/pull/1684 | PR body (GitHub API) | yes | research/compression-raw/pr1684.json |
| S26 | Wikipedia "bfloat16 floating-point format" | https://en.wikipedia.org/wiki/Bfloat16_floating-point_format | encyclopedia (raw wikitext) | yes | research/compression-raw/wiki-bfloat16.txt |
| S27 | Wikipedia "Half-precision floating-point format" | https://en.wikipedia.org/wiki/Half-precision_floating-point_format | encyclopedia (raw wikitext) | yes | research/compression-raw/wiki-half.txt |
| S28 | Same video as S20 (Tales Of Tensors) | https://www.youtube.com/watch?v=WmvZwR4rKJg | video transcript | yes | research/transcripts/compression-WmvZwR4rKJg.txt |
| S29 | llama.cpp PR #4773 "SOTA 2-bit quants" (IQ2_XXS) | https://github.com/ggml-org/llama.cpp/pull/4773 | PR body (GitHub API) | yes | research/compression-raw/pr4773.json |
| S30 | llama.cpp PR #4861 "Importance Matrix calculation" | https://github.com/ggml-org/llama.cpp/pull/4861 | PR body | yes | research/compression-raw/pr4861.json |
| S31 | llama.cpp PR #5676 "IQ3_S: a much better alternative to Q3_K" | https://github.com/ggml-org/llama.cpp/pull/5676 | PR body | yes | research/compression-raw/pr5676.json |
| S32 | llama.cpp PR #5999 "1.5 bit: we can do even better" (IQ1_S) | https://github.com/ggml-org/llama.cpp/pull/5999 | PR body | yes | research/compression-raw/pr5999.json |
| S33 | llama.cpp PR #15550 `--target-bpw` / `--target-size` | https://github.com/ggml-org/llama.cpp/pull/15550 | PR body | yes | research/compression-raw/pr15550.json |
| S34 | llama.cpp `include/llama.h` (`llama_ftype` enum) | https://github.com/ggml-org/llama.cpp/blob/master/include/llama.h | source file | yes | research/compression-raw/llama.h |
| S35 | llama.cpp `tools/imatrix/README.md` and `gguf-py/README.md` | https://github.com/ggml-org/llama.cpp/blob/master/tools/imatrix/README.md | README | yes (read; no extract beyond lab commands) | research/compression-raw/imatrix-readme.md, gguf-py-readme.md |
| S36 | The four released GGUF files: headers only, by HTTP Range request (first 13 MB of each `-00001-of-00002.gguf`) | https://huggingface.co/ISTA-DASLab/Qwen4-35B-A3B-GSQ-RCO-GGUF/tree/main | binary header, parsed with own stdlib parser | yes (IQ2_S, Q2_K_XL, IQ3_XXS, IQ3_S) | research/compression-raw/hf/IQ3_XXS.gguf-metadata.txt, IQ3_XXS.gguf-tensors.tsv, parse_gguf_header.py.txt (header binaries kept only in scratch) |
| S37 | `tensor-allocation/*.rco-allocation.txt` (4 files) from the GGUF repo | same repo, `tensor-allocation/` | text | yes | research/compression-raw/hf/*.rco-allocation.txt; derived table hf/alloc-by-layer.tsv |
| S38 | `mtp-patch/patch_mtp.py` and its manifest | same repo, `mtp-patch/` | script (read, NOT run) + JSON | yes | research/compression-raw/hf/patch_mtp.py.txt, mtp-patch-20261207.json |
| S39 | HF API file trees for the GGUF repo and the base repo; base `config.json`; base model API record | https://huggingface.co/api/models/Qwen/Qwen4-35B-A3B | JSON | yes | research/compression-raw/hf/gguf-tree.json, base-tree.json, base-config.json, base-model-api.json |
| S40 | Hugging Face blog "Qwen4" | https://huggingface.co/blog/qwen4 | blog (text) | yes | research/compression-raw/hf/blog-qwen4.txt |
| S41 | Vendor score image and the quant card's benchmark bar image | https://qianwen-res.oss-cn-beijing.aliyuncs.com/qwen4-35ba3b/score.png ; GGUF repo `assets/` | images (read visually) | yes | research/compression-raw/hf/base-score.png, gguf-benchmarks_bars.png |
| S42 | ggml-org official GGUF repo card and file tree | https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF | HF card + API tree | yes | research/compression-raw/hf/ggml-org-card.md, ggml-org-tree.json |
| S43 | ISTA-DASLab repo discussions #10, #14, #17, #20, #22, #23, #26, #28, #30, #35, #37, #48 (and the list of all) | https://huggingface.co/ISTA-DASLab/Qwen4-35B-A3B-GSQ-RCO-GGUF/discussions | forum threads (HF API JSON) | yes (those twelve; others only by title) | research/compression-raw/hf/ista-discussions.json, hf/discussions/d*.json |
| S44 | Sibling ISTA-DASLab cards: Qwen3.8-27B, Inkling-2-Mini, DeepSeek-V4.1-Flash-1017, Qwen3.8-Flash-Next (+ Coder), Qwen3.5-4B-GGUF-GSQ; collection and model list | https://huggingface.co/collections/ISTA-DASLab/gsq-rco-gguf | HF cards (raw README) | yes (method sections read; result tables only for Qwen3.8-27B and Qwen3.5-4B) | research/compression-raw/hf/card-*.md, collection-gsq-rco-gguf.json, ista-models.json |
| S45 | GSQ and RCO repo file trees and selected source: `rco/manifold.py`, GSQ `gumbel_quantizer_int.py`, `configs/smoke` | https://github.com/IST-DASLab/RCO ; https://github.com/IST-DASLab/GSQ | GitHub API tree + raw files (read, NOT run) | yes (`gumbel_quantizer_2bit.py` and `config_local.yaml` downloaded, not read) | research/compression-raw/gsq-tree.json, rco-tree.json, eval-tree.json, rco-manifold.py.txt, gsq-gumbel_quantizer_int.py.txt, gsq-config_smoke.yaml |
| S46 | Gholami et al., A Survey of Quantization Methods, arXiv 2103.13630 | https://arxiv.org/abs/2103.13630 | paper | yes (Section III passages on uniform quantization, QAT, STE, PTQ) | papers/arxiv-2103.13630.pdf / .txt |
| S47 | Jacob et al., Quantization and Training of NNs for Efficient Integer-Arithmetic-Only Inference, arXiv 1712.05877 | https://arxiv.org/abs/1712.05877 | paper | yes (Sections 2.1, 3) | papers/arxiv-1712.05877.pdf / .txt |
| S48 | EfficientQAT, arXiv 2407.11062v3 | https://arxiv.org/abs/2407.11062 | paper | yes (abstract only) | papers/arxiv-2407.11062.pdf / .txt |
| S49 | Jang et al., Categorical Reparameterization with Gumbel-Softmax, arXiv 1611.01144 | https://arxiv.org/abs/1611.01144 | paper | yes (abstract, Section 2) | papers/arxiv-1611.01144.pdf / .txt |
| S50 | Shazeer et al., Outrageously Large Neural Networks: the Sparsely-Gated MoE Layer, arXiv 1701.06538 | https://arxiv.org/abs/1701.06538 | paper | yes (abstract, Section 2.1) | papers/arxiv-1701.06538.pdf / .txt |
| S51 | QuIP#, arXiv 2402.04396v2 | https://arxiv.org/abs/2402.04396 | paper | yes (abstract, intro) | papers/arxiv-2402.04396.pdf / .txt |
| S52 | QTIP, arXiv 2406.11235 | https://arxiv.org/abs/2406.11235 | paper | yes (abstract) | papers/arxiv-2406.11235.pdf / .txt |
| S53 | Han et al., Deep Compression, arXiv 1510.00149 | https://arxiv.org/abs/1510.00149 | paper | yes (abstract) | papers/arxiv-1510.00149.pdf / .txt |
| S54 | DistilBERT, arXiv 1910.01108 | https://arxiv.org/abs/1910.01108 | paper | yes (abstract, Section 2) | papers/arxiv-1910.01108.pdf / .txt |
| S55 | Unsloth docs "Qwen4" (third-party quantizer's guide; markdown version) | https://unsloth.ai/docs/models/qwen4.md | vendor docs | yes (hardware guidance and "Engram Table Swaps" read; rest skimmed by grep) | research/compression-raw/hf/unsloth-qwen4.md |

Second-pass audit (2026-12-10): more than ten first-pass quotes were re-checked against the raw files (GGUF card re-fetched and byte-identical; S1, S2, S3, S4, S11-S17, S19, S25-S28). One number was wrong (S28-j, corrected in place) and one note used the wrong pronoun (S19-d, corrected). S4-f elides a citation and "(Eq. 6)" from the paper's sentence; the content is unchanged. Section 7 was added and sections 3, 4 and 5 were revised by this pass; section 6 was added by an earlier chapter-writing pass and is kept. Where a note in section 2 or 6 says something was "not retrieved" or "not read", section 5 governs.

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

Establishes: K-quant = block quantization + super-blocks (two-level scales). Speaker's caveat: "I'm not sure" about the letter K's origin (the speaker, Julia Turc, thinks it is the author's initial, not "clustering"); the video is a third-party reverse-engineering, not official documentation (the speaker says there is no official paper). The primary source for K-quants is PR #1684 (S25) and `ggml-common.h` (S23).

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

For each concept: supporting extracts, then best place to learn it (only sources actually retrieved). Revised in the second pass; S-numbers above 28 and suffixes k-p are in section 7.

1. **Why size matters: memory and bandwidth.** Weights x bytes. Extracts S11-b (175B = 326 GB fp16), S9-d (8B = 32.1 GB at F32), S2-g (69.06 GB BF16). Decode is memory-bound: S12-b. Learn: AWQ intro; llama.cpp table S9-e (smaller type = faster tokens/s).
2. **Floating point and bits per weight.** FP32/FP16/BF16 as the "uncompressed" baselines (S2-g "Base (BF16) 16 bpw"; S18 FP16 has a 10-bit mantissa). BF16 and FP16 bit layouts: S26, S27 (Wikipedia). Real-file anchor: the base checkpoint is 56.82B BF16 parameters = 113.6 GB (S39-a). bpw as an average including per-block constants: S2-f, S11-d (group 128 ~0.15 extra bits), S9-e (measured bpw above nominal), S19-c.
3. **Round-to-nearest (RTN), scale, zero point, uniform grid.** S19-b/c, S6-c (formula W_q = scales * (q - zeros)), S3-d (symmetric grid G2 = {-2,-1,0,1}), S11 (RTN baseline). Formal definitions: S46-a (Q(r) = Int(r/S) − Z), S47-a (r = S(q − Z)), S12 Eq. 1. Learn: Julia Turc video 0:05-0:10 (S19), then the survey S46 Section III.
4. **Block / group quantization and super-blocks.** S19-c/d, S11-d, S3-f (group 128), S14 (double quantization). Primary sources: S25 (k-quants PR), S23 (block structs), S47-a (why one range per tensor fails: channel range mismatch and outliers). Learn: S19, then PR #1684 (S25).
5. **Non-uniform grids and codebooks.** S14 (NF4), S19-e (IQ codebooks), S3-b (vector/trellis vs scalar). Primary sources: S29-a (IQ2_XXS bit budget, E8 lattice, sign trick), S31-a (IQ3_S vs IQ3_XXS), S32-a (IQ1_S), S23 additions (codebook tables, `kvalues_iq4nl`), S51-a (QuIP# origin), S52-a (why codebooks stop at 8 dimensions). Learn: PR #4773 text (S29) read next to S19.
6. **Outliers and importance.** S13, S12-a/c/d (0.1%-1% salient), S19-f (imatrix), S30-a (imatrix = diagonal of activation second moments, from its author), S47-a (outliers as a PTQ failure mode). Learn: AWQ Fig. 2 and intro, PR #4861 "Details" (S30), LLM.int8() abstract.
7. **Post-training quantization (PTQ) vs quantization-aware training (QAT).** S12-b (one-sentence contrast), S11-b (PTQ without retraining), S15 (QAT extreme: trained ternary), S46-a (definitions of QAT, STE, PTQ), S47-a (fake quantization in the forward pass), S48-a (LLM-scale QAT cost: 41 h on one A100-80GB for 2-bit Llama-2-70B). GSQ sits between the two: post-training, but it learns discrete assignments by gradient (S3-c). Learn: survey S46 Section III-B; Jacob et al. Section 3; BitNet abstract.
8. **Calibration-based PTQ: GPTQ, AWQ, imatrix.** S11-a/c/d, S11-e (Algorithm 1), S11-f (Table 3: RTN vs GPTQ at 4 and 3 bits), S12-a/c/d/e, S30-a. Learn: the two papers; video S28 (Tales Of Tensors) as a walkthrough, but take numbers from the papers (S28-j had one wrong); video S19 and S30 for GGUF's imatrix variant; S21 only as a notebook tour.
9. **GGUF container and quant naming.** S10-a/b/c, S10-e (binary layout), S19-a/d/e/g, S9-e, S34/S36-b (file-level `llama_ftype` label vs per-tensor `ggml_type`: the "Q2_K_XL" build has file_type MOSTLY_Q2_K and no Q2_K tensor), S36-c (13 storage types in one file), S33-a ("two different models quantized at the same Q4_K_M level can end up with very different bpw"), S42 (official quants are hand-mixed too). Learn: S10 spec and S19 video; llama.cpp quantize README; then open a real header (lab L3).
10. **Scalar vs vector quantization; the low-bit "error wall".** S3-a/b/g. Learn: GSQ intro.
11. **GSQ.** S3-c/d/e/f/g/j, S3-k (local shift), S3-l (runtime: 10 h for 8B on 8×H200), S3-m (limitations), S3-o (GGUF scope = K-Quant), S5-a, S2-c, S44-f (GSQ-only GGUF release), S49-a (the Gumbel-Softmax trick itself). Learn: Jang et al. Section 2 first (S49), then GSQ paper sections 1 and 3 and the repo's "How GSQ Works".
12. **Mixed precision allocation as a budgeted choice problem.** S19-g, S9-b (`--tensor-type`, `--target-bpw`), S33-a (llama.cpp's allocator: additive per-tensor proxy + Lagrangian relaxation), S4-a/b/d/f, S4-j (knapsack benchmark: Lagrangian stuck at a 37.6% gap), S2-k/l, S36-d and S37 (the real allocation, as data). Learn: PR #15550 (S33) for the simple version, then RCO paper sections 1-3 plus Algorithm 1.
13. **RCO.** S4-a to S4-f, S4-h (hardware and the ~159 GB RAM for cached log-probs), S4-i (defaults), S4-k (limitations: feasible, not optimal), S6-a/b, S45 (code default tolerance), S44-a (three-step pipeline), S44-e (same optimizer used for expert pruning, loss = KL). Learn: RCO README ("The budget manifold", "The optimizer").
14. **MoE and active-parameter naming; why experts dominate the byte budget.** S1-a, S2-b, S4-g; GGUF cannot do per-expert types (S2-b) and needs equal expert counts per layer (S4-e). Counts for this model: S36-a (256 experts, 8 used), S39-b (config), S36-d (routed experts = 93.3% of counted weights), S40-a (~35B main, ~3.8B active, ~56B total). Vocabulary "sparse vs active parameters": S22-a/b; original layer: S50-a. Learn: Maarten Grootendorst's MoE video (S22), especially 10:30-13:30, then the card's Overview.
15. **Quantizing the whole model: what stays high precision.** S2-d/k (embedding BF16, shared experts Q8_0, MTP Q4_K), S9-c (`--output-tensor-type`, `--token-embedding-type`), S36-d (measured bpw per tensor family), S42 (official rule: small non-expert tensors at Q8_0), S43-a (n-gram table: quantized under the assumption it stays BF16), S43-c (KV-cache quantization interacts with weight quantization), S30-a (imatrix not used for `output.weight` by default).
16. **How quality is measured after quantization.** Perplexity and KL (S9-a), zero-shot accuracy (S3-g, S11), task accuracy with repeats and noise (S2-g/h, S7), token cost of reasoning (S3-j), calibration-set bias (S3-i), recovery % (S2-g). Tool mechanics: S24 (`llama-perplexity --kl-divergence`, scoreboard). Which metric can see the damage: S44-c (zero-shot average above 100% while AIME/LCB drop). Noise and protocol: S43-d (one seed), S41 (vendor vs quantizer baselines differ), S45 (scores may come from dequantized weights under vLLM), S44-f (baseline run with thinking off), S43-e (#23: no KL/top-1 published; #10: a negative user report). Learn: llama.cpp perplexity README, then GSQ-RCO-eval README.
17. **Neighbours: pruning and distillation.** Pruning S16, S4-g (expert pruning), S9-b (`--prune-layers`); distillation S17 (soft targets). RCO's own teacher-student idea: S2-k ("The search's teacher is the BF16 checkpoint"), S4-f (KL objective). Also S44-e (expert pruning with RCO, and the vision-loss calibration failure), S53-a (pruning + quantization + coding compose), S54-a (DistilBERT: 40% smaller, 97% retained). Learn: SparseGPT abstract, Hinton intro, DistilBERT Section 2.
18. **Running and speeding up the result.** llama.cpp commands S2-i, speculative decoding with MTP S2-j/S1-b, serving engines S1-e, kernel dependence S3-h, S31-a (codebook lookups slow on some CPUs), S43-b (`--ple`), S40-b (MTP +22% on one machine), S43-e (user speed anecdotes). Learn: the GGUF card Usage section.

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
(S9-c; the README example uses `google/gemma-4-E2B-it`; choose a model small enough for 23 GB RAM.) Compare file sizes with S9-e. Quality measurement is lab L11.

**L3. Inspect a GGUF's per-tensor types. Tier: laptop CPU.**
Read the header of a quantized file and histogram `ggml_type` per tensor, using the enum in S10-c and the layout in S10-e. Done in this pass on the real release without downloading 15 GB: an HTTP Range request for the first 13 MB of each `-00001-of-00002.gguf` contains the whole header (it ends at byte 11,006,722), parsed with a stdlib-only script (`research/compression-raw/hf/parse_gguf_header.py.txt`; results S36). The lab can ship that parser, or use the official package: `pip install gguf` and `gguf/scripts/gguf_dump.py` ("Dumps a GGUF file's metadata to the console", gguf-py README, S35; not run here). Reader tasks: (a) find `general.file_type` and compare with the file name (S36-b); (b) histogram the types (S36-c); (c) compute bpw per tensor family (S36-d); (d) draw the per-layer allocation of all four builds from `hf/alloc-by-layer.tsv` (S37).

**L4. Toy RCO: budget-constrained type assignment. Tier: laptop CPU.**
Build a multiple-choice knapsack with N groups, K options, costs c_k and a synthetic non-additive loss; implement the softmax logits, the closed-form normal (S4-b Eq. 2), tangent projection, Adam step, and the binary-search retraction (S4-c), and verify C(alpha) = B to machine precision at every step. Compare with a penalty method. Grounding: S4-b/c/d (Algorithm 1) and S4 section 4.1. Not a published command; written from the paper.

**L5. Calibration matters (small PTQ experiment). Tier: Colab G4 or laptop CPU for a tiny model.**
Quantize a small model with GPTQ via a standard library, calibrating on math/code vs general text, and evaluate on both (S3-i shows the effect on Kimi-K2.5; S12-b claims GPTQ can overfit calibration data). The library choice and commands are not in a retrieved source; decide and fetch its README before writing.

**L6. Run the GSQ smoke test (2 layers). Tier: Colab H100 (smoke test only; a full run is out of reach).**
```bash
bash scripts/setup_env.sh
SMOKE_TEST=1 bash scripts/run.sh
```
(S5-c, S5-b: tested on H100; 8B recipe needs "1× H100/A100 (80 GB)".) Set `quantization.gsq_bits` to 2 and `init_method` to `gptq` vs `rtn` for the ablation in S3-d. The README says serving/eval step needs sm>=80, so it also excludes a CPU-only laptop. Colab G4 is not covered by the README (section 5). Scale check: the paper's full 8B run took 10 hours on 8×H200 (S3-l), so only `SMOKE_TEST=1` ("a 2-layer dry run", S45) is a realistic lab; present the full method as a read-along, not a run. A laptop-CPU substitute is a toy: learn 2-bit assignments for one small matrix with Gumbel-Softmax logits against RTN (written from S3-c/d and S49-a, not a published command).

**L7. RCO mixed-precision search on Qwen3-8B. Tier: Colab H100 for the GPU, but host RAM is the blocker; treat as read-along unless the runtime's RAM is confirmed.**
```bash
scripts/run_quantize.sh Qwen/Qwen3-8B $RCO_DATA_ROOT/qwen3_8b_db 8
scripts/run_search_quant.sh Qwen/Qwen3-8B $RCO_DATA_ROOT/qwen3_8b_db 2.5
```
(S6-b). The paper's wall clock is 62-215 minutes (S4-f, on its own hardware: A6000 for the EvoPress comparison, "4×A100" for a timing table); a Colab session may not fit. The `torchrun --nproc-per-node=8` form in S6-b assumes 8 GPUs. Second pass: the paper ran its ablations on one RTX 3090 (24 GB) and Table 2 on an RTX A6000 (48 GB), but caching teacher log-probabilities needs "∼159 GB for 256 samples" of RAM (S4-h). Fewer calibration samples scale that down proportionally (128 is inside the paper's "robust range", S4-i), still far above 23 GB. The laptop-sized version of this idea is L12.

**L8. Run the released GSQ-RCO GGUF. Tier: Colab H100 (card's tested config is a datacenter GPU) with a disk check.**
Commands: S2-i. Budget: IQ3_XXS needs 14.03 GB VRAM + 1.02 GB RAM + 0.49 GB MTP + a 40.96 GB BF16 n-gram file on disk (S2-d,e), so about 56 GB of disk in total, or about 37 GB with the Q8_0 table (S2-e, not benchmarked by the authors: "We have not benchmarked the Q8_0 table"). A Colab runtime with a recent llama.cpp (the Qwen4 PR merged 2026-12-03, S8) must be built from source. Whether the laptop (23 GB RAM, no GPU) can run it CPU-only is not stated anywhere; the card only shows `-ngl 99`. Treat CPU-only as an unverified experiment, not a lab step. Second pass: loading with a separate n-gram file is `--ple <ngram.gguf>` (S43-b); the lab says the table is read from disk (S43-a), but one user with 30.6 GiB RAM and a 4 GB GPU reports collapse to 0.5-2.5 t/s when IQ2_S plus the Q8_0 table exceeded RAM (S43-e #22). The smallest reported working machines all have a GPU (4 GB RX 550 at about 11 tok/s; GTX 1070 8 GB at 20-25 tok/s; anecdotes). No CPU-only report was found. Unsloth's page states RAM guidance for its own quants (S55-b), which is the only published sizing advice near the laptop's range.

**L9. Reproduce a benchmark slice on a quant. Tier: Colab H100.**
```bash
python -m pip install 'lighteval[litellm]'
lighteval endpoint litellm <config>.yaml "gpqa:diamond@n=3|0" --output-dir results
```
(S7.) Point the config at a local llama-server running the quant (S2-i). Note S7 sets 128,000 max new tokens and reasoning at `xhigh`; a full run is long. Use a small subset or a small model for the lab, and report the noise (S2-h: one AIME answer = 0.33 points).

**L10. Speculative decoding with the MTP layer. Tier: Colab H100.**
`--spec-type draft-mtp --spec-draft-n-max 3` (S2-i). Measure tokens/s with and without; the card's own result is 0.9x-1.5x (S2-j), so the lab is about checking when it helps.

**L11. Measure what quantization did: perplexity and KL divergence. Tier: laptop CPU (small model).**
```bash
./llama-imatrix -m ggml-model-f16.gguf -f calibration-data.txt -ngl 99
./llama-quantize --imatrix imatrix.gguf ggml-model-f16.gguf ./ggml-model-q4_k_m.gguf q4_k_m
```
(imatrix README, S35; drop `-ngl 99` on a CPU-only machine.) Then the perplexity README's procedure (S24): run `llama-perplexity` on the unquantized model with `--kl-divergence-base <file>` to save its logits, and again on each quant with the same `--kl-divergence-base` plus `--kl-divergence` to get KL divergence and the top-token agreement statistics. Compare Q8_0, Q4_K_M, IQ3_XXS, IQ2_XXS with and without `--imatrix`; PR #4773 warns the IQ2 types need it (S29, S19-f). Expected shape of the result: the S24 scoreboard. Disk warning from the same README: "The logit file will be very large, 11 GiB for LLaMA 2 or 37 GiB for LLaMA 3 when using the Wikitext-2 test set", so use a short text file (size scales with tokens times vocabulary). Cost anchor: imatrix collection took about 10 minutes for 50k tokens on a 7B model on a 32-core CPU (S30-a); on 4 cores use a model of 1-2B parameters and fewer chunks (`--chunks`). No timing on the reader's laptop has been measured.

**L12. Budgeted mixed precision with stock llama.cpp. Tier: laptop CPU (small model).**
```bash
./llama-quantize --target-bpw 4.5678 --state-file --imatrix imatrix.gguf input-model-f32.gguf output-model.gguf
```
(quantize README line 145, S9.) Build a 3.0 bpw file with `--target-bpw` and a uniform file of similar size, then compare them with L11 and inspect both with L3. Caveats from the PR (S33-a): 5x-10x slower than a normal quantize, needs an imatrix that contains activation statistics, and optimizes a per-tensor proxy. This is the runnable stand-in for RCO: same question (which tensor gets which type under a byte budget), simpler objective.

**L13. Read a real allocation. Tier: laptop CPU (no model download).**
Data: `research/compression-raw/hf/alloc-by-layer.tsv` and the four `*.rco-allocation.txt` (S37), plus the IQ3_XXS tensor table (S36). Questions for the reader: which layers get the lowest types; does the down projection get more bits than gate/up (S36-d: 3.250 vs 2.886 bpw in IQ3_XXS); how the allocation changes from 2.75 to 3.50 bpw; what fraction of bytes the non-expert tensors take. Pure data lab; nothing to run but a plot.

---------------------------------------------------------------------------
## 5. Not confirmed (rewritten in the second pass, 2026-12-10)

Do not state anything in 5a as fact in chapters. 5b lists first-pass doubts that are now settled, with the extract that settles them.

### 5a. Still not confirmed

1. **"A3B" naming rule.** No retrieved source defines the suffix in words. Supported: S1-a "35B with 3B activated"; S42 "35B MoE (3B active)"; S4-g "an 80B3A MoE model"; S22-a/b for the general terms sparse vs active parameters. Unresolved discrepancy: the HF blog says "~3.8B active parameters per token" (S40-a) for a model named A3B. Say "the name advertises about 3B active; the blog counts about 3.8B" and do not explain the gap.
2. **How GSQ is applied to IQ (codebook) types.** The paper's GGUF extension covers K-Quant checkpoints only (S3-o, Appendix E); IQ types are E8-lattice codebook quantizers (S29-a, S31-a). The Qwen4 card says each tensor is quantized "at every candidate GGUF quantization type" with GSQ, and the ladder is mostly IQ types (S2-k). No paper, README, card, discussion or repo file read explains how Gumbel-Softmax assignment learning works over a codebook index. Both public repo trees contain no GGUF code (S45). A chapter may say that it is done, not how.
3. **The Qwen4 pipeline code and its cost.** Not public as of the fetched trees: no Qwen4 wrapper in GSQ, no GGUF database/assembly code in either repo (S45). The loss used for the Qwen4 search is not stated on its card; the paper's quantization experiments use KL to the full-precision model (S4-f, Eq. 6) and a sibling card states KL for expert pruning (S44-e). GPU count, hours and RAM for the Qwen4 run are not stated anywhere (the card only thanks its compute donors). The calibration set is named only as a file name in metadata (`calib_qwen4-35b-a3b.tokids`, S36-a) and described as model-generated (S2-k); its contents and the imatrix file are not published (S43-e #26 unanswered).
4. **What "Q2_K_XL" means as a name.** Now known: it is a build label; the file is tagged `LLAMA_FTYPE_MOSTLY_Q2_K` and has no Q2_K tensor (S36-b); the same lab uses "UD-Q2_K_XL" as the name of an Unsloth build (S44-f). Not found: any definition of the "_XL" suffix. Unsloth's Qwen4 page (S55) uses names like `UD-Q4_K_XL` and links "Dynamic v3.1 GGUFs" (https://unsloth.ai/docs/basics/dynamic-3.0-ggufs.md), which was not fetched; do not define "UD" or "_XL" from the names alone.
5. **Colab G4, H100 and TPU v6e fit for these labs.** No source in this track says what those runtimes provide (GPU memory, host RAM, disk, session length). Tier tags in section 4 rest on the method's stated needs (S3-l, S4-h, S5-b), not on a checked Colab spec. A TPU is not mentioned by any tool in this track (llama.cpp, GSQ, RCO, vLLM); assume none of these labs use it.
6. **CPU-only inference of the Qwen4 GGUF on the reader's laptop.** No source reports it. All speed figures are GPU or GPU-assisted: one H200 test on the card (S2-j), +22% MTP on an Apple M5 (S40-b), and user anecdotes (S43-e). Whether 23 GB of RAM suffices for IQ2_S (13.4 GB) with the n-gram table on disk is untested; one user report suggests RAM pressure is the failure mode (S43-e #22).
7. **Independent replication of the quality numbers.** None found. All Qwen4 figures come from the quantizers (S2-g/h), with one seed on the agentic benchmarks and the authors calling them "pretty noisy" (S43-d). No KL or top-1 agreement numbers are published (S43-e #23). User reports go both ways (S43-e). The evaluation guide is written for another model (S7) and may evaluate dequantized BF16 weights under vLLM rather than the GGUF under llama.cpp (S45); which path produced the Qwen4 table is not stated.
8. **Effect of quantizing the n-gram table and the KV cache.** Only statements without numbers: the lab recommends BF16 and says "We have not benchmarked the Q8_0 table" (S2-e) and reports "noticeable degradation" with a Q4 KV cache (S43-c). Unsloth's own page gives KLD numbers for table swaps (S55-a: Q8_0 vs IQ4_NL table changes mean KLD by about 6% on one 4-bit build; BF16 no better than Q8_0), measured on Unsloth's quants, not on the GSQ-RCO files; the lab member disputes that KLD is the right test ("if you’re willing to go beyond KLD and run more serious evaluations", discussion #14). No task-level measurement of the table's precision exists in any retrieved source.
9. **LLM-scale distillation recipes.** Only Hinton (S17) and DistilBERT (S54) were read. Nothing retrieved on distilling current LLMs.
10. **QAT in shipped LLMs.** Definitions and one cost figure are covered (S46-S48, abstract only for S48); no retrieved source says whether Qwen4 or any current release was trained quantization-aware. A forum user's claim that Qwen4 was trained for a 4-bit KV cache is unsourced (the lab member only says "There are some reports", S43-c).
11. **The Qwen4 llama.cpp diff.** Only metadata and the file list of PR #33626 were read (9 files; `conversion/qwen4exp.py` +30 −4, `src/models/qwen4exp.cpp` +19 −2), which shows the `qwen4exp` architecture already existed before that PR. The earlier PR that introduced it was not identified.
12. **Throughput table hardware.** The llama.cpp quantize README speed columns (S9-e) do not state the machine.
13. **Images.** S41-a numbers were read by eye from a PNG; re-check against the image before printing any of them.
14. **Unread downloads.** `gsq-gumbel_quantizer_2bit.py.txt` and `gsq-config_local.yaml` are on disk and were not read; the GSQ quantizer source that was read is not quoted, so no claim rests on it.

### 5b. Settled since the first pass

- Base checkpoint size: 56.82B BF16 parameters, 113.6 GB (S39-a). "70 GB to 12-15 GB" is the GPU-resident part only (S2-g).
- imatrix for the Qwen4 build: recorded in the GGUF metadata (S36-a).
- Allocation files and the MTP patch script: read (S37, S38).
- `--target-bpw` algorithm: S33-a.
- K-quant and IQ internals from primary sources: S25, S23, S29-S32 (the third-party video S19 is no longer the only source; its guess about the letter K stays a guess).
- BF16 and FP16 layouts: S26, S27.
- `llama-perplexity` / KL tooling: S24.
- Vendor score table: S41-a (by eye).
- Videos: S20/S28, S21 and S22 all read.
- GSQ-RCO-eval mismatch: confirmed and explained by S44 (the guide was written for the sibling Inkling-2-Mini release).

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

**S28-j [12:08-12:35] RTN vs GPTQ** "OPT 1.3B at FP16 has a perplexity of 14.63 ... Naive rounding at 4-bit gives 48.24 ... At 3-bit, it jumps to over 13,000 ... GPTQ at 4-bit. 15.47." CORRECTION (second pass, checked against the paper): the GPTQ paper's Table 3 gives RTN 4-bit OPT-1.3B = **48.17**, not 48.24; the other three numbers match the paper (full 14.63, GPTQ 4-bit 15.47, RTN 3-bit 1.3e4; the paper also gives GPTQ 3-bit 20.97). See S11-f in section 7. Use the paper's numbers, never the video's.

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

---------------------------------------------------------------------------
## 7. Second-pass extracts (audit of 2026-12-10)

Everything here was read from a file on disk in this pass. Lines marked "Computed" are my own arithmetic on retrieved data, not a quotation; they say what they were computed from. Community forum posts (S43) are anecdotes from unverified users and are labelled as such.

### S36. The released GGUF files, read directly (header via HTTP Range; own parser `research/compression-raw/hf/parse_gguf_header.py.txt`)

**S36-a, metadata of `Qwen4-35B-A3B-GSQ-RCO-IQ3_XXS-00001-of-00002.gguf` (`hf/IQ3_XXS.gguf-metadata.txt`)**
> general.architecture = qwen4exp
> general.size_label = 256x23B
> qwen4exp.expert_count = 256
> qwen4exp.expert_used_count = 8
> qwen4exp.block_count = 41
> quantize.imatrix.file = imatrix.gguf
> quantize.imatrix.dataset = calib_qwen4-35b-a3b.tokids
> quantize.imatrix.entries_count = 632
> quantize.imatrix.chunks_count = 1000
> general.file_type = 23

Establishes: the file records that an importance matrix was used (file name, a token-id calibration set, 1000 chunks). 256 experts, 8 used per token, 41 blocks (40 layers plus the MTP block). The header is GGUF version 3 with 911 tensors and 68 key-value pairs (parsed; same in all four builds). The imatrix file itself is not in the repo: a user asks for it in discussion #26 ("would you mind to ptovide the imatrix.gguf which was used to make these quants?") and there is no reply as of 2026-12-10.

**S36-b, `general.file_type` in the four builds vs `llama.h` (S34)**
Parsed values: IQ2_S build = 28, Q2_K_XL build = 10, IQ3_XXS build = 23, IQ3_S build = 26. `llama.h`:
> LLAMA_FTYPE_MOSTLY_Q2_K          = 10, // except 1d tensors
> LLAMA_FTYPE_MOSTLY_IQ3_XXS       = 23, // except 1d tensors
> LLAMA_FTYPE_MOSTLY_IQ3_S         = 26, // except 1d tensors
> LLAMA_FTYPE_MOSTLY_IQ2_S         = 28, // except 1d tensors
> LLAMA_FTYPE_MOSTLY_Q1_0          = 40, // except 1d tensors

Establishes: the build name is the file-level `llama_ftype` label, not the type of the tensors. The "Q2_K_XL" build is labelled MOSTLY_Q2_K and, by my parse of its header, contains no tensor of `ggml_type` Q2_K at all. No build contains a Q1_0 tensor although Q1_0 is on the card's ladder (S2-k). This is the cleanest worked example of "the name on the file is a label, the truth is in the tensor table".

**S36-c, per-tensor type histogram, IQ3_XXS build. Computed from the tensor table (`hf/IQ3_XXS.gguf-tensors.tsv`); matches the histogram in the release's own allocation file (S37).**
F32 335, Q8_0 280, BF16 78, IQ3_S 66, Q5_K 37, Q4_K 31, IQ2_S 22, IQ4_XS 20, IQ2_XXS 11, Q6_K 10, IQ3_XXS 10, IQ2_XS 9, IQ1_M 2 (total 911).
Establishes: a "3.25 bpw IQ3_XXS" file holds only 10 tensors of type IQ3_XXS; thirteen different storage types coexist.

**S36-d, where the bytes go, IQ3_XXS build. Computed from the same table.**
- Counted weights (everything except `token_embd` and the MTP block `blk.40`): 34,529,047,680 weights in 14,022,996,480 bytes = 3.249 bpw (the allocation file says "3.25 (measured: 3.2490)").
- Routed experts: 32,212,254,720 weights, i.e. 93.3% of the counted weights (three matrices of 10,737,418,240 per kind; shapes 2048x512x256 for gate and up, 512x2048x256 for down).
- Average bpw by tensor family: `ffn_down_exps` 3.250; `ffn_gate_exps` and `ffn_up_exps` 2.886 each; `attn_qkv_gate` 4.883; `attn_q` 4.650; `attn_output` 5.312; `ssm_out` 5.481; `output.weight` 6.5625 (Q6_K); shared experts and hyper-connection tensors 8.5 (Q8_0); router `ffn_gate_inp` F32.
- MTP block: 30 tensors, 858,624,768 weights, 486,792,192 bytes (4.536 bpw), which is exactly the size of `mtp-patch` binary in the repo tree (S39).
- Measured bytes-per-weight by storage type in this file: IQ1_M 1.75, IQ2_XXS 2.0625, IQ2_XS 2.3125, IQ2_S 2.5625, IQ3_XXS 3.0625, IQ3_S 3.4375, IQ4_XS 4.25, Q4_K 4.5, Q5_K 5.5, Q6_K 6.5625, Q8_0 8.5. These equal the struct comments in S23 and the PR texts (S29, S31).
- In every layer the gate and up expert matrices carry the same type (checked for all four builds), consistent with the card's "one for the gate and up projections" (S2-k).
Establishes: the expert matrices are 93% of the weights, so the average bpw is decided almost entirely by 80 choices; the non-expert tensors can stay at 4.6 to 8.5 bpw at almost no cost.

### S37. `tensor-allocation/*.rco-allocation.txt`
**S37-a, header lines of the four files**
> # Target bpw (all tensors except token_embd, the n-gram table and the MTP layer): 2.75 (measured: 2.7505)
> # Target bpw (all tensors except token_embd, the n-gram table and the MTP layer): 3.00 (measured: 2.9999)
> # Target bpw (all tensors except token_embd, the n-gram table and the MTP layer): 3.25 (measured: 3.2490)
> # Target bpw (all tensors except token_embd, the n-gram table and the MTP layer): 3.50 (measured: 3.4983)

(in order IQ2_S, Q2_K_XL, IQ3_XXS, IQ3_S). Establishes: what the budget counts and how tightly the search hits it. `hf/alloc-by-layer.tsv` (derived by me from these four files) has one row per layer 0-39 with the gate/up type, down type and attention in/out types per build; last row `output.weight` (Q5_K in IQ2_S, Q6_K in the other three). It is ready-made data for a heat-map widget.

### S38. `mtp-patch/patch_mtp.py` (read, not run)
A stdlib-only script that overwrites the 30 `blk.40` tensors of an already-downloaded GGUF in place, by offset, and checks SHA-256 before and after against a JSON manifest. Establishes (as a description of the file read, no quote needed): the MTP block can be replaced without re-downloading the model because GGUF tensor data sits at fixed offsets. Context: discussion #27 title, "Qwen has just updated the MTP weights for Qwen4 35B; will there be an update here as well?".

### S39. HF API records
**S39-a, base model API record (`hf/base-model-api.json`)**
> "safetensors":{"parameters":{"BF16":56823261808,"I64":35},"total":56823261843}

Establishes: the base checkpoint holds 56.82B parameters stored as BF16. Computed: at 2 bytes each that is 113.65 GB, and the 33 safetensors shards in `hf/base-tree.json` sum to 113,646,722,552 bytes. So the honest "before" size is about 113.6 GB for the whole checkpoint, against 69.06 GB for the 34.53B weights the card counts as "On GPU" (S2-g).

**S39-b, base `config.json` (`hf/base-config.json`, key = value)**
> text_config.dtype = bfloat16; text_config.num_experts = 256; text_config.num_experts_per_tok = 8; text_config.moe_intermediate_size = 512; text_config.hidden_size = 2048; text_config.num_hidden_layers = 40; text_config.full_attention_interval = 4; text_config.ngram_size = 3; text_config.ngram_vocab_size_base = 10000000; text_config.heads_per_ngram = 8; text_config.split_ngram_parts = 128; text_config.mamba_ssm_dtype = float32; text_config.mtp.num_hidden_layers = 1; model_type = qwen4_moe; transformers_version = 5.26.0.dev0

Establishes: 8 of 256 experts per token; expert hidden width 512 on a 2048-wide model; every 4th layer is full attention (hence the card's 30 linear-attention + 10 attention layers, S2-k).

**S39-c, file sizes in the GGUF repo (`hf/gguf-tree.json`), bytes**
IQ2_S 13,386,391,840; Q2_K_XL 14,462,927,136; IQ3_XXS 15,537,914,144; IQ3_S 16,613,949,728; n-gram BF16 40,960,917,696; n-gram Q8_0 21,760,487,616; mmproj 902,822,048; MTP patch binary 486,792,192.

### S40. Hugging Face blog "Qwen4" (`hf/blog-qwen4.txt`)
**S40-a (line 71)**
> It is a natively multimodal Mixture-of-Experts (MoE) model with ~35B main parameters and ~3.8B active parameters per token and ~20.5B Per-Layer N-gram Embedding (PLE) parameters (~56B total).

Establishes: three different counts for one model: ~35B "main", ~3.8B active per token, ~56B total. Discrepancy to keep visible: the model name and both cards say 3B active (S1-a; S42 "35B MoE (3B active)"), the blog says ~3.8B.

**S40-b (lines 203-209)**
> Qwen4-35B-A3B comes with day-0 llama.cpp and Llama App support. We ship 3 quantized versions to the Hub, specifically Q4_K_M 4-bit, Q6_K 6-bit and Q8_0 8-bit.
> MTP speculative decoding is supported out of the box. You simply need to enable it using the --spec-type and --spec-draft-n-max options. We got great results using 3 draft tokens: generation speed increased 22% on an Apple Silicon M5 with the Q4 quant.
> llama serve -hf ggml-org/Qwen4-35B-A3B-GGUF:Q4_K_M --spec-type draft-mtp --spec-draft-n-max 3

Establishes: the stock quant set and a second, vendor-side speed figure for MTP (+22%, one machine).

### S41. Images (read visually; numbers transcribed by eye, re-check before printing)
**S41-a, vendor score image `hf/base-score.png`, Qwen4-35B-A3B bars:** DeepSWE v1.1 61.8; Terminal Bench 4.1 21.2; FrontierCode-AA 2.0 16.1; NL2Repo 51.7; Work360 42.9; APEX Agents v1.1 59.0; AA-Briefcase v1.1 Elo 1486; AutomationBench-AA 57.9; HealthBench Professional 47.4; GPQA 86.9; Chartography 27.8; VideoIndex 52.9. Compared in the image with Qwen3.8-Flash-Next, Qwen3.8-27B and Inkling2 Mini.
Establishes: the vendor's numbers differ from the quantizers' own base-model measurements (S2-g: DeepSWE 1.1 62.8, GPQA-D 88.72), so a "recovery %" is only meaningful against a baseline run under the same protocol.

**S41-b, `hf/gguf-benchmarks_bars.png` footer**
> How we ran it: reasoning effort xhigh · AIME25 avg@10 · GPQA-D, LCB v6: 3 samples · TB 2.1, DeepSWE 1.1: 1 seed
> GB = GPU weights, without the optional MTP

### S42. ggml-org official GGUF card (`hf/ggml-org-card.md`), Notes section
> - 35B MoE (3B active) with 256 routed + 1 shared expert per layer, and 1 MTP layer.
> - `Q8_0` and `Q4_K_M`, without an imatrix; the 20B PLE n-gram table is at IQ4_NL.
> - `Q2_K`: the routed gate/up experts are at Q2_K, the routed down experts stay at Q4_K.
> - The gate/up expert tensors of `Q2_K` are calibrated with the imatrix from https://huggingface.co/pcuenq/qwen4-imatrix
> - Small non-expert tensors (embeddings, attention, shared experts, PLE) are kept at Q8_0, the hyper-connections at BF16.
> - The PLE n-gram table is lazy-loaded from disk under the default `--lazy-mode auto`, so it is not resident in RAM.

Establishes: even the "plain" official quants are mixed-precision by hand-written rule (experts low, everything small at Q8_0), which is the baseline RCO replaces with a search. File tree (`hf/ggml-org-tree.json`, bytes): Q2_K shards 10,948,256 + 23,459,811,904 + 4,393,913,760; Q4_K_M 10,948,032 + 27,989,660,224 + 4,897,230,240; Q8_0 10,948,032 + 42,619,392,576 + 6,373,625,248. Note: the blog (S40-b) says Q4_K_M, Q6_K, Q8_0 are shipped; the tree fetched 2026-12-10 has Q2_K, Q4_K, Q4_K_M, Q8_0 and no Q6_K.

### S43. Repo discussions (HF API; `hf/discussions/`). Lab member = account `anm2211`, flagged as organisation member by the API.
**S43-a, #14 "Clarification on N-gram Quantization and Recommended Usage" (anm2211, 2026-12-06)**
> The N-gram lives on disk, so using higher quants only comes at the cost of increased disk usage, with no additional VRAM or RAM usage.
> For this reason, we recommend using the BF16 N-gram, which you can find in the `ngram` folder. Also, keep in mind that these models were quantized under the assumption that the N-gram is in BF16.
> The other thing is that in our method, we need to choose which ngram table we’re going with during the quantization process. Had we chosen Q8 instead of BF16, the models we released would have been different.

Establishes: quantization here is conditional on the rest of the model (the n-gram table was part of the teacher/student setup); swapping it afterwards changes the conditions the weights were optimized under.

**S43-b, same thread, the two ways to load**
> llama-server -m Qwen4-35B-A3B-GSQ-RCO-IQ3_XXS-00001-of-00002.gguf --ple Qwen4-35B-A3B-ngram-BF16.gguf -ngl 99 \
>   --spec-type draft-mtp --spec-draft-n-max 3
> You can simply rename the N-gram file to act as the second shard of the model.

**S43-c, #35 "KV-cache Quantization" (anm2211, 2026-12-08)**
> In our tests with llama.cpp, we've seen noticeable degradation when using our models with a Q4 KV-cache, so we definitely don't recommend that. Q8 is the safest option here if you really need to expand your context length
> Also, more aggressively quantized models tend to be more sensitive to KV-cache quantization.

Establishes: weight quantization and KV-cache quantization are separate knobs that interact (lab's own statement, no numbers given).

**S43-d, #17 "Agentic Benchmarks" (anm2211)**
> Running these benchmarks takes so much time and we couldn't afford to run them with more than one seed, so the results are pretty noisy but should give you a rough idea of what each model is capable of.
> Since we didn’t quantize the model for any specific reasoning effort, we expect its performance to remain close to that of the base model at other reasoning levels as well. However, we haven’t benchmarked those settings.
> Even with much larger quants, people are reporting the same looping issues (both tool-call and reasoning loops), so it seems to be an issue with the base model itself.

Establishes: the authors themselves call the agentic numbers noisy (one seed) and untested outside `xhigh`.

**S43-e, community reports (anecdotes; unverified users; quote only as "one user reports")**
- #23 title: "Could you please provide the test results for Top-1 agreement and KL divergence?" (no reply). The release publishes task scores but no KL/top-1 figures.
- #10 (MasterYoba): "On an RTX-3060, peak speed went from 48 tps to 70 ... UD-Q4_K_M NEVER made critical errors in medium-difficulty game parodies in html ... IQ3_S failed to render Tanki Online on both tries". A negative user report: a 3.5 bpw build compared with a larger Q4_K_M build.
- #22 (deivilsan), AMD RX 550 4 GB, Ryzen 7 5700G, 30.6 GiB RAM, IQ2_S: "experts | 9.39 GiB | DDR4, streamed per token (`-ncmoe 40`)", "dense / attention / shared | 1.67 GiB | GPU", "11.19 / 11.24 / 11.41" tok/s, and "IQ2_S is 13.4 GB, but the `--ple` ngram table at Q8_0 is **21.8 GB** → 35.2 GB total, and this machine has 30.6 GiB. With the pair resident, generation collapsed to 0.5–2.5 t/s from page I/O." The closest thing to a low-end data point; it is still a GPU-assisted run, and this user reports the n-gram table competing for RAM on that setup, whereas S43-a and S42 say it stays on disk.
- #48 (gademanyak), GTX 1070 8 GB + 16 GB RAM + i7-8750H, IQ3_XXS: "Averaging  20-25 tkn/s and prefill is around 250-300 tkn/s."
- #20 (jackhe1975): "The IQ1_M has no optimized ops in prefill path on llama.cpp, but IQ1_S does." (unverified claim about kernels; shows why a storage type's speed depends on which kernels exist, cf. S3-h.)
No discussion read reports a CPU-only run.

### S44. Sibling ISTA-DASLab releases (cards in `hf/card-*.md`)
**S44-a, Qwen3.8-27B-GSQ-RCO-GGUF card, "Quantization procedure"**
> 1. **Per-tensor database.** Each weight tensor is quantized at every candidate GGUF quantization type with GSQ, yielding a searchable database of quantized tensor variants.
> 2. **RCO search.** The budget-constrained Riemannian search assigns one quantization type per tensor such that the whole-file average bit-width meets the target.
> 3. **Assembly.** The selected per-tensor variants are stitched into a single standard GGUF file.

Establishes: the three-step pipeline in the authors' words (database, search, assembly). This is the clearest pipeline statement retrieved.

**S44-b, same card, artifacts table**
> | `imatrix-qwen3.8-27b.gguf` | The importance matrix used during quantization (1000 chunks of 4096 tokens). |

Establishes: for the dense sibling the imatrix is published and sized (1000 chunks of 4096 tokens); the Qwen4 file's metadata records the same chunk count (S36-a).

**S44-c, same card, results on a dense 27B model [table rows]**
> | BF16 | 16.00 | 53.8 | 7.05 | 11.45 | 8.14 | 74.34 | 100.0% | 100.00 | 89.90 | 85.71 |
> | **GSQ-RCO IQ2_XS** | 2.50 | 8.4 | 7.69 | 12.98 | 9.19 | 74.54 | 100.3% | 96.67 | 84.85 | 76.57 |
> | **GSQ-RCO IQ3_S** | 3.50 | 11.8 | **7.07** | 11.76 | 8.34 | 74.47 | 100.2% | **100.00** | 89.39 | **85.71** |
> | UD-IQ2_S | 2.49 | 8.4 | 8.02 | 12.78 | 9.08 | 73.80 | 99.3% | 86.67 | 76.26 | 72.00 |
> | UD-IQ3_S | 3.52 | 12.0 | 7.16 | 11.75 | 8.34 | 75.49 | 101.5% | 96.67 | **89.90** | 84.00 |

(columns: Variant, bpw, GB, wiki ppl, c4 ppl, fineweb ppl, zero-shot avg, recovery, AIME25, GPQA-D, LCB v6.) Establishes: perplexity moves monotonically with bpw while zero-shot "recovery" is above 100% for all four GSQ-RCO builds (and 99.3% for the weakest baseline), i.e. the easy zero-shot average cannot rank these quants; the hard tasks (AIME25, LCB) can. Good teaching example for "which metric can see the damage".

**S44-d, Inkling-2-Mini card**
> the `ffn_down_exps` matrices between Q2_0 and IQ4_NL, the only low-bit types that fit their rows of 1152 weights.
> The search's teacher is the released checkpoint itself, and its calibration data was generated by the model.

Establishes: GGUF block types constrain which tensors they fit (row length must suit the block size); the ladder is chosen per tensor family for format reasons, not only quality.

**S44-e, Qwen3.8-Flash-Next-GSQ-RCO-Coder card (expert pruning + quantization)**
> Expert pruning removes entire experts from the model. It is therefore distinct from quantization, which retains every parameter and reduces the precision at which it is stored.
> The two techniques are complementary and are combined here: 50% of experts are removed, and the remaining weights are quantized to 3.5 bpw.
> Selection was done with **RCO** ..., optimizing the KL divergence between the pruned and unpruned model on calibration data, rather than ranking experts by a heuristic importance score.
> The GGUF format constrains the problem in a particular way. It stores **a single expert count for the entire model**, so every layer must retain the same number of experts.
> An initial search used code and agentic calibration data only. It removed the experts on which the vision pathway depends, and image capability degraded substantially while coding scores were unaffected.

Establishes: pruning vs quantization in one paragraph; the search loss for that release is stated as KL divergence; and a concrete calibration-bias failure (vision lost when calibration had no images).

**S44-f, Qwen3.5-4B-GGUF-GSQ card (GSQ alone, K-quant format)**
> **Pipeline:** Unsloth GGUF init → GSQ Gumbel-Softmax refinement → re-pack into the same format
> This file is **bit-for-bit standard GGUF Q2_K**. GSQ only changes the *values* of the quantized weights by relearning the discrete grid assignments inside each K-Quant block.
> | Unsloth `UD-Q2_K_XL` | 26.67 | 56.06 | 76.14 | 79.61 | 66.78
> | GSQ-refined `Q2_K_XL` | **60.00** | **67.17** | **82.97** | **88.48** | **70.87**
> The Unsloth `UD-Q2_K_XL` model was evaluated with **thinking disabled** on all tasks, because its thinking mode was found to be broken and produced worse results.

(columns AIME 25, GPQA Diamond, IFEval, GSM8K, MMLU-Pro.) Establishes: "Q2_K_XL" is used by this lab as the name of an Unsloth-style build label ("UD-Q2_K_XL"), stored as standard Q2_K blocks; and that the comparison is not like-for-like (baseline run with thinking off).

### S45. Repos: trees and code (read, not run)
- `gsq-tree.json`: model wrappers are `src/models/{llama,qwen3,qwen3_moe,qwen35,qwen35_moe,gemma4,kimi_k2,kimi_k25}.py` plus `_dist` variants. No Qwen4 wrapper. The only path containing "gguf" is `assets/qwen3_8b_gguf.png`. `rco-tree.json`: no path containing "gguf".
Establishes: as of the trees fetched 2026-12-10, neither public repo contains the GGUF per-type database or assembly code, nor Qwen4 support. The Qwen4 pipeline cannot be reproduced from public code.
- `rco-manifold.py.txt` lines 68-73:
> def retraction(alpha: torch.Tensor, costs: torch.Tensor, target: float, weights: Optional[torch.Tensor] = None, max_iter: int = 60, tol: float = 0.05) -> float:

(signature joined onto one line.) Establishes: the released code's default retraction tolerance is 0.05 with at most 60 bisection steps, looser than the 1e-8 feasibility the paper reports for the knapsack benchmark (S4 section 4.1); a toy lab should set its own tolerance and say so.
- GSQ README line 104:
> GSQ has only been **tested on NVIDIA Hopper (H100, sm_90)**. Training itself should work on any reasonably modern CUDA GPU (we've also run training on L40S/Ada), but the **vLLM serving / lm-eval step requires Hopper or Ampere** (sm ≥ 80).

and hardware column: Llama-3.1-8B "1× H100/A100 (80 GB)"; Llama-3.1-70B "4× H100 (80 GB)"; Kimi-K2.5 "**8× H100/H200 (full node), typically 1–2 nodes**"; `SMOKE_TEST=1` is "a 2-layer dry run".
- GSQ-RCO-eval README line 24:
> For faster evaluation, we usually dequantize the GGUF weights and save them as a Hugging Face BF16 checkpoint with the model's tokenizer and chat template.

Establishes: the published scores may come from dequantized weights served by vLLM, not from llama.cpp kernels; numerically the weights are the same values, but it is a different inference stack from the one a reader runs.

### S3 additions (GSQ paper, `papers/arxiv-2604.18556.txt`; line numbers of the .txt)
**S3-k, Section 3, local shift (l. 340-344)**
> To address this, for b > 2, we use a local shift-based formulation ... The key observation is that, each coordinate typically remains close to its initialized quantized value, and large jumps across the quantization grid rarely happen (see Appendix L.3). Instead of assigning a logit to every value in Gb , we only learn a small relative shifts.

**S3-l, Appendix G.4 runtime (l. 1236-1240)**
> Table 11 summarizes the end-to-end runtime of GSQ across different models using 8×H200 GPUs. As expected, the total runtime increases with model size. The 8B model completes in 10 hours, while Llama-3.1-70B-Instruct requires 68 hours. Interestingly, although Kimi-K2.5 is substantially larger than Llama-3.1-70B-Instruct, it completes in only 24 hours. This is mainly due to two factors. First, we do not quantize the attention layers for Kimi-K2.5, which decreases its computational cost.

Establishes: GSQ is a multi-GPU, many-hour method even for an 8B model. Not a laptop or single-Colab-session lab beyond the smoke test.

**S3-m, Appendix F Limitations (l. 1160-1170)**
> First, the method introduces auxiliary logits during optimization, with memory overhead proportional to the number of candidate grid values considered per weight. Although this overhead is temporary and does not affect the final deployed model, it makes full-model end-to-end optimization impractical for large LLMs and motivates our block-wise, expert-wise, and local-shift training procedures.
> Second, GSQ depends on a good initialization. In our experiments we warm-start from GPTQ or from an existing GGUF checkpoint, and the local-shift formulation assumes that most useful assignment changes remain near the initialized grid point.

**S3-n, Appendix K (l. 1345-1348)**
> Limitations. Furthermore, we want to highlight that many issues occurred while evaluating GGUF models, making it infeasible to run more challenging evaluations with them. Templating often failed, and evaluating Kimi-K2.5 became extremely slow and impractical for evaluation purposes.

**S3-o, scope of the GGUF extension (abstract l. 38-40; Section 1 l. 87-88; l. 126-129)**
> starting from publicly released GGUF models, GSQ improves accuracy while projecting the result back into the same deployment format.
> GSQ starts from a GGUF model, optimizes its assignments, and projects the result back into the same K-Quant format
> The gains are especially large in the aggressive Q2_K setting, where the average score across AIME25, GPQA Diamond, and MMLU-Pro improves from 50.03 to 56.28.

Establishes: the paper's GGUF claim is about K-Quant checkpoints only. The word "codebook" in the IQ sense does not appear as a GSQ target anywhere in the paper; see section 5 item 3.

**S3-p, table caption (l. 442)** "Bit/param excludes non-quantized tensors." Establishes: paper bit counts are not whole-file bpw.

### S4 additions (RCO paper, `papers/arxiv-2605.00649.txt`)
**S4-h, hardware (l. 464-466, 1784-1785, 1962-1964)**
> Wall-clock comparisons against EvoPress (quantization) use matched hardware (RTX A6000)
> Hardware. All ablation sweeps use an RTX 3090 (24 GB). The baseline comparison (Table 2) reports wall times from an RTX A6000 (48 GB).
> More calibration sequences produce a less noisy KL objective but require proportionally more RAM for cached reference log-probabilities (∼159 GB for 256 samples).

Establishes: the search itself runs on one 24-48 GB GPU, but the default calibration size needs about 159 GB of host RAM for cached teacher log-probabilities. That RAM figure, not the GPU, is what rules out a default-settings run on the laptop or an ordinary Colab runtime.

**S4-i, Table 24, recommended defaults (Appendix F.11)**
> Gumbel samples (g)        16–32            4–64           More is better; diminishing returns
> Steps (T )               50–200           50–400          Non-monotonic; fewer is fine with more samples
> τmin                       0.01         0.005–0.05        Too low: premature decisions
> Learning rate               0.1          0.05–0.2         Robust due to manifold projection
> Calibration                256           128–512          Not the bottleneck

**S4-j, knapsack benchmark (l. 526-528)**
> the DP optimum in 594 steps; vanilla Lagrangian plateaus at a 37.6% gap from step ∼500 onward and never improves; augmented Lagrangian narrows the gap monotonically but does not reach 1% within 5000 steps (Table 26, Appendix H).

Establishes: the toy comparison a lab can reproduce (manifold method vs Lagrangian penalty on a multiple-choice knapsack). Relevant contrast: llama.cpp's own `--target-bpw` uses Lagrangian relaxation on an additive per-tensor proxy (S33).

**S4-k, Limitations (l. 726-730)**
> RCO is a heuristic for the discrete problem: it guarantees feasibility (exact for the expected cost, up to the solver’s cost grid once decoded; Section 3.1) but not optimality, with quality resting on the Gumbel-STE gradient’s uncharacterized tangential bias. Preserved capabilities follow the calibration domain (Table 1)

### S11-f. GPTQ Table 3, OPT perplexity on WikiText2 (`papers/arxiv-2210.17323.txt` l. 466-473) [table]
> OPT        Bits      125M       350M        1.3B      2.7B        6.7B      13B          30B        66B         175B
> full        16       27.65      22.00       14.63     12.47      10.86      10.13        9.56       9.34        8.34
> RTN          4       37.28      25.94       48.17     16.92      12.10      11.32        10.98      110         10.54
> GPTQ         4       31.12      24.24       15.47     12.87      11.39      10.31         9.63      9.55         8.37
> RTN          3       1.3e3      64.57       1.3e4     1.6e4      5.8e3      3.4e3        1.6e3     6.1e3        7.3e3
> GPTQ         3       53.85      33.79       20.97     16.88      14.86      11.61        10.27     14.16        8.68

Establishes: the 4-bit to 3-bit cliff for RTN and how much error compensation recovers. Also that damage is not monotone in model size for RTN (1.3B and 66B are outliers at 4 bits), a good "read the table" exercise. Corrects S28-j.

### S12 additions (AWQ, reading-order text of `papers/arxiv-2306.00978.pdf`)
**S12-d, Introduction**
> There is a small fraction (0.1%-1%) of salient weights; skipping the quantization of these salient weights will significantly reduce the quantization loss (Table 1). To find the salient weight channels, the insight is that we should refer to the activation distribution instead of the weight distribution, despite we are doing weightonly quantization: weight channels corresponding to larger activation magnitudes are more salient since they process more important features. To avoid the hardware-inefficient mixed-precision implementation, we analyze the error from weight quantization and derive that scaling up the salient channels can reduce their relative quantization error (Equation 2).

**S12-e, Section 3.2, after Eq. 5 (`α∗ = arg min L(sX α)`)**
> sX is the average magnitude of activation (per-channel), and we use a single hyper-parameter α to balance between the protection of salient and non-salient channels. We can find the best α by a fast grid search over the interval of [0, 1] (0 means we do not scale; 1 corresponds to the most aggressive scaling in our search space). We further apply weight clipping to minimize the MSE error of quantization.

Establishes: AWQ in two sentences: importance comes from activations, protection is done by per-channel scaling with one searched exponent, no backpropagation.

### S25/S29-S33. llama.cpp pull requests (primary sources for GGUF quant types; all by GitHub API body)
**S29-a, PR #4773 "SOTA 2-bit quants" (ikawrakow, merged 2024-01-08): IQ2_XXS**
> This PR adds new "true" 2-bit quantization (but due to being implemented within the block-wise quantization approach of `ggml/llama.cpp` we end up using 2.0625 bpw, see below for more details). The approach achieves perplexities similar to QuIP#
> They force an even number of positive (or negative) quant signs in a group of 8 quants. This allows to use 7 bits for 8 quants to record their sign.
> They use the `E8` lattice ... to encode the magnitude of the quants in a group of 8. For 3 allowed quant values `(1/2, 3/2, 5/2)` there are `3^8 = 6561` grid points. After taking into account the `E8` requirement that the sum of the grid point coordinates is even, one is left with 3281 possible choices.
> Recall that we have spent 7 bits to record the signs and 8 bits to record the grid point index ("codebook") for a group of 8 quants, so we have one spare bit, which gives 4 spare bits in a block of 32. I use this for a 4-bit scale, ending up with exactly 64 bits per block of 32, so a "true" 2-bit quantization.
> As with k-quants, there are super-blocks of 256 weights, and each such super-block has one `fp16` super-block scale, so this adds `16/256 = 0.0625` bits per weight
> I have not used any of the "fancy" QuiP# stuff (incoherent processing, Hadamard transforms, and such).

Establishes: the full bit budget of IQ2_XXS from its author: per 8 weights 8 bits codebook index (256 chosen points of the E8 lattice) + 7 bits signs + 1 spare; 4-bit scale per 32; fp16 per 256; total 2.0625 bpw. IQ types are vector (codebook) quantizers borrowed from QuIP# (S51), unlike the scalar K-quants.

**S30-a, PR #4861 "Importance Matrix calculation" (ikawrakow, merged 2024-01-12)**
> To minimize the impact of the quantization we want to minimize, e.g., `F = [Sum_j (q_j - w_j) a_j]^2`.
> Hence, we can greatly simplify things by computing just the diagonal elements `<a_i^2>`, which we can store consecutively in an array of size given by the hidden dimension of the tensor. We can then use these `<a_i^2>` as importances (weights) in a weighted RMSE minimization when quantizing the tensor.
> On my 32-core Ryzen-5975WX CPU one needs ~10 minutes to gather data for 50k tokens (the typical number of training tokens I have been using) for a 7B model, and about one hour for LLaMA-v2-70B.
> My experience is that it is better to not utilize the importance matrix when quantizing `output.weight`, so this is set to `false` by default.

Establishes: the imatrix is the diagonal of the activation second-moment matrix, one number per input column, used as weights in a weighted rounding error. It is the cheap cousin of GPTQ's Hessian (S11) and AWQ's activation magnitudes (S12-d). The timing gives a CPU cost anchor (32 cores; the laptop has 4 cores/8 threads, so expect much longer; no measured figure for it).

**S31-a, PR #5676 "IQ3_S" (merged 2024-02-24)**
> This PR adds `IQ3_S`, a 3.4375 bpw quantization (i.e., the exact same size as `Q3_K`)
> The `IQ` series of quants use "codebooks" to encode groups of 4 or 8 weights. For `IQ3_S` this requires 4 memory loads from a lookup table of 2048 bytes to setup one 128-bit SIMD register.
> Using a "codebook" with 512 entries for `IQ3_S` instead of 256 for `IQ3_XXS`. This adds 1 bit per 4 weights, so 0.25 bpw.
> Not enforcing an even number of signs in a group of 8 weights. This adds 1 bit per 8 quants, so 0.125 bpw.
> Performance on the M2 Max CPU with ARM_NEON intrinsics is pathetic - only about 10 t/s for a 7B model compared to 22.5 t/s for `Q3_K_S`.

Establishes: the 0.375 bpw between IQ3_XXS (3.0625) and IQ3_S (3.4375) itemized; and that codebook types cost table lookups at inference, so equal bpw does not mean equal speed.

**S32-a, PR #5999 "1.5 bit: we can do even better" (merged 2024-03-11): IQ1_S**
> instead of the quants being `{-1, 0, 1}`, use `{-1+delta, delta, 1+delta}`, where `delta` is `± some_value`, and we use the spare bit to encode the sign. It turns out that this improves PPL quite a bit with `some_value = 0.125`.
> | LLaMA-v2-7B  | 13.51  | 11.86 | 1.875e-5 |
> | LLaMA-v2-70B | 5.343 | 5.211 | 3e-5 |

Establishes: IQ1_S is ternary with a per-block shift (`ggml-common.h` puts the comment `// 1.5625 bpw` above `block_iq1_s` and `// 1.75 bpw` above `block_iq1_m`); perplexity at 1.5625 bpw is far worse on a 7B than on a 70B model (11.86 vs 5.211), the "bigger models tolerate lower bits" pattern.

**S33-a, PR #15550 `--target-bpw` (EAddario, merged 2026-11-23)**
> The function solves a constrained optimization problem to minimize quantization error, subject to a global size budget.
> 1.  **Error estimation via Monte Carlo sampling:** For every applicable tensor, the function computes the quantization error, dequantizing a subset of rows weighted by an importance matrix (imatrix).
> 2.  **Pareto Frontier analysis:** For each tensor, it identifies the Pareto frontier discarding types that increase size without sufficiently decreasing error.
> 3.  **Lagrangian optimization:** It uses Lagrangian relaxation to find an optimal distribution of bits across the entire model.
> An evaluation of 34 models across 238 tests shows that `target_bpw_type()` optimization matched or exceeded the quality of standard quantization in **93%** of cases, as indicated by lower KLD metrics
> This approach can take 5x-10x longer as it quantizes a sample of most tensors into 15 different formats, dequantizes them back, computes error diffs, and selects the best size/error option
> The process minimizes a per-tensor estimated error computed from sampled rows, not actual perplexity or divergence of output distributions. Since errors interact nonlinearly across layers, there are no guarantees it will select the best possible mix subject to the file/bpw size constraint.
> Standard quantization uses hardcoded rules like: *"use Q4_K_M, except bump some tensors up/down, except fall back if incompatible, except keep some tensors unquantized..."* and consquently, two different models quantized at the same Q4_K_M level can end up with very different bpw (e.g. 4.75 and 4.30).
> The algorithm requires an imatrix generated by `llama-imatrix` commit 0504396 or newer

Establishes: stock llama.cpp now has a CPU-runnable mixed-precision allocator. It differs from RCO in exactly one teachable way: it minimizes a sum of independent per-tensor errors (additive proxy, Lagrangian), while RCO optimizes the end-to-end KL of the whole model (non-additive, S4-f). This is the laptop-sized stand-in for the RCO idea.

**S23 additions, `ggml-common.h`**
> #define QK1_0 128
> static_assert(sizeof(block_q1_0) == sizeof(ggml_half) + QK1_0 / 8, "wrong q1_0 block size/padding");
> static_assert(sizeof(block_iq4_xs) == sizeof(ggml_half) + sizeof(uint16_t) + QK_K/64 + QK_K/2, "wrong iq4_xs block size/padding");

Computed: Q1_0 = (2 + 16) bytes per 128 weights = 1.125 bpw; IQ4_XS = (2 + 2 + 4 + 128) bytes per 256 weights = 4.25 bpw (matches S36-d). The file also declares the codebook tables `iq2xxs_grid` (256 entries), `iq2xs_grid` (512), `iq2s_grid` (1024), `iq3xxs_grid` (256), `iq3s_grid` (512) and `kvalues_iq4nl` (16 non-linear levels).

### S46-S48. QAT sources
**S46-a, Gholami et al. survey, Section III (two-column PDF; sentences re-joined across the column break, words unchanged)**
> One popular approach is to use Quantization-Aware Training (QAT), in which the usual forward and backward pass are performed on the quantized model in floating point, but the model parameters are quantized after each gradient update (similar to projected gradient descent).
> Performing the backward pass with floating point is important, as accumulating the gradients in quantized precision can result in zerogradient or gradients that have high error, especially in low-precision
> Without any approximation, the gradient of this operator is zero almost everywhere, since the rounding operation in Eq. 2 is a piece-wise flat operator.
> An alternative to the expensive QAT method is Post-Training Quantization (PTQ) which performs the quantization and the adjustments of the weights, without any fine-tuning ... As such, the overhead of PTQ is very low and often negligible. Unlike QAT, which requires a sufficient amount of training data for retraining, PTQ has an additional advantage that it can be applied in situations where data is limited or unlabeled. However, this often comes at the cost of lower accuracy as compared to QAT, especially for low-precision quantization.
> Q(r) = Int r/S − Z, (2) where Q is the quantization operator, r is a real valued input (activation or weight), S is a real valued scaling factor, and Z is an integer zero point.

(The equation is typeset with large brackets that pdftotext drops: read it as Int(r/S) − Z.) Establishes: textbook definitions of QAT, the straight-through-estimator problem (rounding has zero gradient almost everywhere), PTQ, and the uniform quantizer with scale and zero point.

**S47-a, Jacob et al., Sections 2.1 and 3**
> r = S(q − Z) (1) for some constants S and Z. Equation (1) is our quantization scheme and the constants S and Z are our quantization parameters.
> We propose an approach that simulates quantization effects in the forward pass of training. Backpropagation still happens as usual, and all weights and biases are stored in floating point so that they can be easily nudged by small amounts.
> Common failure modes for simple posttraining quantization include: 1) large differences (more than 100×) in ranges of weights for different output channels ... and 2) outlier weight values that make all remaining weights less precise after quantization.

Establishes: the origin of "fake quantization" QAT and the two classic PTQ failure modes (range mismatch across channels, outliers), which are what per-group scales (S11-d) and AWQ scaling (S12-e) address.

**S48-a, EfficientQAT abstract**
> Although quantization-aware training (QAT) offers a solution by reducing memory consumption through low-bit representations with minimal accuracy loss, it is impractical due to substantial training resources.
> EfficientQAT involves two consecutive phases: Block-wise training of all parameters (Block-AP) and end-to-end training of quantization parameters (E2E-QP).
> For instance, EfficientQAT obtains a 2-bit Llama-2-70B model on a single A100-80GB GPU in 41 hours, with less than 3 points accuracy degradation compared to the full precision (69.48 vs. 72.41).

Establishes: what LLM-scale QAT costs in practice (one 80 GB GPU, 41 hours for 70B at 2 bits). Only the abstract was read.

### S49-S54. Background papers (short anchors)
**S49-a, Gumbel-Softmax (Jang et al.), abstract and Section 2**
> we present an efficient gradient estimator that replaces the non-differentiable sample from a categorical distribution with a differentiable sample from a novel Gumbel-Softmax distribution. This distribution has the essential property that it can be smoothly annealed into a categorical distribution.
> As the softmax temperature τ approaches 0, samples from the GumbelSoftmax distribution become one-hot
> we discretize y using arg max but use our continuous approximation in the backward pass by approximating ∇θ z ≈ ∇θ y. We call this the Straight-Through (ST) Gumbel Estimator

Establishes: the trick both GSQ (choice of grid value per weight) and RCO (choice of type per tensor) are built on, and why both anneal a temperature (S3-f tau 2 to 0.05; S4 tau 1.0 to 0.01).

**S50-a, Shazeer et al. (sparsely-gated MoE)**
> We introduce a Sparsely-Gated Mixture-of-Experts layer (MoE), consisting of up to thousands of feed-forward sub-networks. A trainable gating network determines a sparse combination of these experts to use for each example.
> Before taking the softmax function, we add tunable Gaussian noise, then keep only the top k values, setting the rest to −∞ (which causes the corresponding gate values to equal 0).

**S51-a, QuIP#**
> we introduce a set of hardware-efficient codebooks based on the highly symmetric E8 lattice, which achieves the optimal 8-dimension unit ball packing.
> For example, Llama 2 70B only requires < 20GB of memory when quantized to 2 bits.

Establishes: the academic origin of the E8 codebook that llama.cpp's IQ2 types adapted (S29-a).

**S52-a, QTIP**
> Recent state-of-the-art PTQ approaches use vector quantization (VQ) to quantize multiple weights at once, which improves information utilization through better shaping. However, VQ requires a codebook with size exponential in the dimension.

**S53-a, Deep Compression (Han et al.)**
> a three stage pipeline: pruning, trained quantization and Huffman coding, that work together to reduce the storage requirement of neural networks by 35× to 49× without affecting their accuracy.
> Quantization then reduces the number of bits that represent each connection from 32 to 5.

Establishes: the historical statement that pruning, quantization and entropy coding compose.

**S54-a, DistilBERT**
> it is possible to reduce the size of a BERT model by 40%, while retaining 97% of its language understanding capabilities and being 60% faster.
> The student is trained with a distillation loss over the soft target probabilities of the teacher

Establishes: one concrete language-model distillation result with numbers (pre-LLM scale).

### S21. Maarten Grootendorst, "Which Quantization Method is Right for You?" (transcript, auto captions)
**S21-a [10:31-10:46]**
> to use a pre- quantized model is through gdf which was formerly known as ggl ... the focus here is on CPU and although a GPU is much more faster than using a CPU these models are becoming smaller and smaller easier to use

**S21-b [11:22-11:37]**
> GPU layers and what that means is that we can upload some of the initial model to the GP so we can do a mix of CPU and GPU so although this ggf format is focused on the CPU we can still leverage a GPU

(captions mis-hear "GGUF" as "gdf"/"ggf" and "GGML" as "ggl".) Establishes: a notebook tour (bitsandbytes 4-bit, GPTQ, GGUF, AWQ on a 7B model). Practical pointer only; it explains no algorithm and predates IQ quants. Do not use for definitions.

### S22. Maarten Grootendorst, "A Visual Guide to Mixture of Experts (MoE) in LLMs" (transcript with 30 s cues)
**S22-a [10:30-11:02]**
> since only a subset of experts are used at a given time we have access to more parameters than we're actually using although a given Mo has more parameters to load which we call the sparse parameters fewer are activated since we only use some experts during inference and we call these the active parameters in other words we still need to load the entire model onto your device these are the sparse parameters but when we run inference we only need to use a subset

**S22-b [12:00-13:01], worked example Mixtral 8x7B**
> the router has a set number of parameters per expert and it's actually quite small with only 32,000 parameters ... each expert bir actually has 5.6 billion parameters and not the suggested 7 billion ... the total parameters of all experts is 45 billion but since the model only activates two experts at a time the active parameters are only 11 billion ... we can see that the model has 47 billion parameters when loaded during inference it only needs to activate roughly 13 billion parameters

Establishes: the vocabulary "sparse parameters" (all loaded) vs "active parameters" (used per token) with a full worked count. This is the best retrieved explanation of what a "35B-A3B" style name is counting; it predates Qwen4 and does not define the "A3B" suffix itself. Earlier parts of the video cover experts as feed-forward networks, the router, KeepTopK with noise and load balancing (same content as S50-a).

### S55. Unsloth docs "Qwen4" (`hf/unsloth-qwen4.md`; a competing quantizer's guide, its own measurements)
**S55-a, "Engram Table Swaps" (l. 384-397) [table]**
> | `Qwen4-35B-A3B-engram-BF16.gguf_file`   | BF16       | 40.96 GB |                     0 |                     0.0352 | lossless |
> | `Qwen4-35B-A3B-engram-Q8_0.gguf_file`   | Q8\_0      | 21.76 GB |                0.0053 |                     0.0352 | same table as in UD-Q6\_K, UD-Q6\_K\_XL, UD-Q8\_K\_XL |
> | `Qwen4-35B-A3B-engram-IQ4_NL.gguf_file` | IQ4\_NL    | 11.52 GB |                0.0758 |                     0.0375 | same table as in UD-IQ1\_S up to UD-Q4\_K\_XL |
> A Q8\_0 table reduced mean KLD by about 6% on `UD-Q4_K_XL` and BF16 showed no improvement vs Q8\_0. Dropping `UD-Q8_K_XL` to IQ4\_NL raised mean KLD by 33%.

(columns: File, Table type, Size, Relative RMSE vs BF16, Mean KLD with UD-Q4_K_XL, Notes.) Establishes: one published measurement of n-gram table precision, in KL divergence, on Unsloth's builds. It disagrees in emphasis with the ISTA lab's advice (S43-a); the two were measured differently and on different files. A good "two sources disagree, here is what each measured" box.

**S55-b, hardware guidance (l. 11, 37, 45, 69, 256, 276)**
> 3-bit GGUFs run on **18GB RAM**, with 20GB engram on SSD.
> For **18 GB** total memory, try **3-bit** `UD-IQ3_XXS` with a short context.
> For 12GB RAM+VRAM devices, use UD-IQ2\_XXS.
> When using smaller quants like UD-IQ1\_S, UD-IQ1\_M and UD-IQ2\_XXS, set `min_p=0.01` and use a `presence_penalty=1.5` - Unsloth auto does this. We found smaller quants to sometimes loop.
> Use `-DGGML_CUDA=OFF` for CPU only or Apple Mac / Metal devices
> `--load-mode mmap --lazy-mode on -ot per_layer_token_embd=CPU` reads the engram from SSD on demand.

Establishes: a vendor claim that a 3-bit build fits "18 GB total memory" with the table on SSD, and that a CPU-only build is supported; no CPU-only speed is given. Applies to Unsloth's files; it makes a CPU-only attempt on a 23 GB laptop plausible but still unmeasured (section 5a item 6).

---------------------------------------------------------------------------
## 8. Third-pass extracts (added while writing the chapters, 2026-12-10)

Everything here was read from a file on disk in this pass. S57 is this repository's own lab output, not a quotation.

### S56. 3Blue1Brown, "Cross-entropy: Compression ratios as loss functions | Compression is Intelligence, part 2" (https://www.youtube.com/watch?v=GlYgs6v2YfU, 33:51; captions in research/transcripts/GlYgs6v2YfU.cues.txt; title from research/foundations/yt-description-GlYgs6v2YfU.txt). The foundations track read 0:00-8:26 and 14:55-26:13; the two passages below (26:13-28:10 and 31:35-33:23) were read in this pass.

**S56-a [26:30-27:28], distillation**
> It's something called distillation. The setup here is that you might want to train a relatively small model where its goal is to approximate the performance of some larger, presumably much smarter, model.
> But now, instead of just comparing it to the true next token in the data, you compare it to the larger model's prediction, its full distribution across all the tokens at that same point. You define the loss at this token to be the cross entropy of the small model's distribution relative to the big model's.

**S56-b [27:38-27:48]**
> As an analogy, it's the difference between trying to learn chess just by watching a game versus having someone better than you talk through all the possible good moves and how heavily they would weight them at each new turn.

**S56-c [31:35-32:41], KL divergence**
> Remember that key property of cross entropy that I want you to come away remembering, the fact that it takes on a minimal value when P and Q are the same, and that that minimum is equal to the entropy of P. This makes it very natural to want to give a name to describe the difference between these two values. And indeed, this difference has the special name, it is the Kullback-Leibler divergence, commonly abbreviated to KL divergence. In the language of compression, you would think of it as describing how many bits per symbol are you wasting by using a poorly optimized code.
> In the machine learning setting, KL divergence acts as a kind of distance measure between distributions. It's zero when both of them are the same, but it grows as they differ. It's not exactly a difference though, because it's asymmetric. The KL divergence of Q relative to P is not the same as that of P relative to Q.

Establishes: KL divergence = cross-entropy minus entropy; zero when the two distributions are equal; asymmetric. Distillation = train the small model on the large model's full next-token distribution.

### S3 additions (GSQ paper, `papers/arxiv-2604.18556.txt`)
**S3-q, Section 3 (l. 229-236), why noise, and what is differentiated**
> For deployment, we remove the perturbations and select the candidate with the largest learned logit. The perturbations allow alternative assignments to be sampled throughout optimization. In contrast, a deterministic relaxation can concentrate around early choices and provide weak gradients for reconsidering them. At finite temperature, GSQ uses soft weights in the forward pass and differentiates through the relaxation

**S3-r, Section 3.2 "Initialization" (l. 360-368) and Appendix A (l. 929-937)**
> GPTQ supplies the initial assignments and scales. We initialize the assignment logits with a Gaussian-like prior over candidate distance, centered on the selected grid value for 2-bit quantization and on zero shift for higher bit-widths (Appendix A). This prior favors the initial assignment while assigning greater probability to nearby alternatives than to distant ones.
> Thus, GSQ needs a meaningful initial assignment, though not GPTQ specifically, and benefits from a distance-aware logit initialization.
> Equivalently, candidates closer to µi receive larger initial logits.

**S3-s, Section 3.3 (l. 383-388), joint optimization**
> In GSQ, the discrete assignments and their associated continuous parameters are optimized jointly.

**S3-t, Table 8 (l. 1144-1147), Llama hyperparameters [table]**
> 2/3-bit     1e-4        5e-5           1.0        (0.9, 0.95)     20     4096     4096       64        128       linear: 2 → 0.05 linear: 100 → 500 6 0.01

(columns: Bit-width, Logits lr, Group scales lr, Weight decay, Betas, Epochs, # Seqs., Seq. len., Batch size, Group size, τ schedule, κ schedule, α, std.) Establishes: temperature is annealed linearly from 2 to 0.05 and the logit scale from 100 to 500; 20 epochs over 4096 sequences of 4096 tokens.

**S3-u, Table 17 and Appendix L.2 (l. 1390-1407)**
> Random           22.95     28.91        26.37    52.01    51.22   36.29
> RTN              44.71     72.18        65.73    75.30    68.67   65.32
> GPTQ             44.20     72.18        66.70    76.44    68.19   65.54
> Random initialization substantially degrades performance, indicating that a meaningful initial assignment is important for effective optimization. In contrast, RTN and GPTQ achieve comparable downstream accuracy

(columns: Initialization, ARC-C, ARC-E, HellaSwag, PIQA, Winogrande, Avg.; 2-bit GSQ on Llama-3.1-8B-Instruct, before end-to-end fine-tuning.)

### S5 additions (GSQ repository; README plus three small files read, NOT run)
Files fetched 2026-12-10 from https://raw.githubusercontent.com/IST-DASLab/GSQ/main/: `scripts/run.sh`, `scripts/_common.sh`, `configs/local/verify_qwen3_06b_humming.yaml` (stored as research/compression-raw/gsq-scripts_run.sh.txt, gsq-scripts__common.sh.txt, gsq-configs_local_verify_qwen3_06b_humming.yaml.txt).

**S5-e, README "Installation" and "Run GSQ on Your Model"**
> GSQ uses **[uv](https://docs.astral.sh/uv/getting-started/installation/)** for environment management.
> Each run is assigned a unique ID (e.g. `20260306-143025_a1b2c3`) and checkpoints are stored under `training.checkpoint_dir/<run_id>/`.
> Set `CONFIG_FILE=<path>` (relative to the repo root or absolute), `NPROC=<n>` to override GPU count, `RESUME=latest|<run_id>` to resume, or `SMOKE_TEST=1` for a 2-layer dry run.
> | `GSQ_CHECKPOINT_DIR` | Overrides `training.checkpoint_dir`. |

**S5-f, README default config (`configs/local/config.yaml`)**
> name: "moonshotai/Kimi-K2.5"   # HuggingFace model ID or local path
> temperature: [2, 0.05]          # annealed 2.0 -> 0.05 over training
> scale: [100, 500]               # logit scale annealed 100 -> 500

Establishes: the default config targets Kimi-K2.5 (the README's table calls it "~260 GB"), so a lab must pass its own `CONFIG_FILE`.

**S5-g, `scripts/run.sh`**
> CONFIG_FILE="${CONFIG_FILE:-configs/local/config.yaml}"
> [[ "${SMOKE_TEST}" = "1" ]] && EXTRA_ARGS+=(--max-layers 2)

Establishes: `SMOKE_TEST=1` passes `--max-layers 2` to `main.py`; it swaps in a smoke config only if `configs/config_smoke.yaml` exists, and that path is not in the repository tree fetched on 2026-12-10 (S45), so the config stays whatever `CONFIG_FILE` names.

**S5-h, `configs/local/verify_qwen3_06b_humming.yaml`**
> name: "Qwen/Qwen3-0.6B"
> dataset_name: "c4" ... num_samples: 32 ... max_length: 512
> gsq_bits: 2 ... init_method: "gptq" ... temperature: [2, 0.5] ... scale: [10, 50] ... groupsize: 128
> num_epochs: 1 ... checkpoint_dir: "runtime/checkpoints/verify-qwen3-06b-humming"

Establishes: the repository ships a small-model config (a 0.6B model, 32 calibration samples of 512 tokens, one epoch). README line 480 mentions "a Qwen3-0.6B 2-bit smoke run". This is the config the Colab lab uses. Not run by anyone in this project.

### S11-g. GPTQ, Section 3 "Layer-Wise Quantization" (`papers/arxiv-2210.17323.txt` l. 183-192)
> performing quantization layer-by-layer, solving a corresponding reconstruction problem for each layer. Concretely, let Wℓ be the weights corresponding to a linear layer ℓ and let Xℓ denote the layer input corresponding to a small set of m data points running through the network. Then, the objective is to find a matrix of quantized weights Ŵ which minimizes the squared error, relative to the full precision layer output. Formally, this can be restated as argmin_Ŵ ||WX − ŴX||²₂. (1)

(pdftotext scrambles the equation; it is Eq. 1 of the paper.)

### S12-f. AWQ, Section 3.2 (page 4 of the PDF, reading-order text)
> Now consider a weight element w ∈ w, if we multiply w with s > 1 and the inversely scale x, we will have Q(w · s)(x/s)
> To verify the idea, we multiply the 1% salient channels with s > 1 for the OPT-6.7B model ... the perplexity improves from 23.54 for s = 1 (simply RTN) to 11.92 for s = 2.
> if we use a very large s, it will increase the relative error for the nonsalient channels when ∆ increases

### S6-d. RCO README, "The budget manifold" and "The optimizer"
> Because L does not factor across groups, dynamic programming alone can only optimize per-group proxies of the true objective, and penalty / Lagrangian relaxations satisfy the budget only approximately.
> M = { alpha in R^(NK)  :  C(alpha) = B }, a smooth (NK - 1)-dimensional Riemannian submanifold of full unconstrained logit space (paper Sec. 2, Prop. 1).
> **Tangent projection.** Subtract the gradient's component along the closed-form budget normal ... Every Adam step is then budget-preserving by construction.
> **Retraction.** Curvature and Adam's per-coordinate scaling produce residual drift off M. RCO corrects it by shifting all logits along the cost vector, alpha' = alpha + t * c, and binary-searching the scalar t so that C(alpha') = B.
> **Vector transport.** After retraction, Adam's first moment is re-projected onto the new tangent plane via the same inner product, so momentum stays tangent across iterations.

### S57. Measurements made by this repository's labs (2026-12-10, i5-8350U, Python 3.12, numpy 2.5.5)
Not quotations: output of scripts in `labs/compression/`, each run end to end on the reference laptop. The chapters print the same numbers and say "I measured".
- `gguf-inspect.py --qwen4 IQ3_XXS` (header fetched by HTTP Range, 16 MiB): GGUF version 3, 68 metadata keys, 911 tensors, header ends at byte 11,006,722; `general.file_type = 23`; IQ3_XXS tensors 10 of 911 (7.5% of the weights in the file); whole-file average 3.4604 bpw over 35,896,231,808 weights (this count includes `token_embd` and the MTP block, which the card's 3.25 excludes); tensors named `*_exps` are 92.0% of the weights in the file. `--qwen4 Q2_K_XL`: `general.file_type = 10` (MOSTLY_Q2_K) and no tensor of type Q2_K. Agrees with S36.
- `bits-and-bytes.py`: 56,823,261,808 x 16 bit = 113.65 GB; 34,529,047,680 x 16 bit = 69.06 GB; x 2.75 / 3.00 / 3.25 / 3.50 bit = 11.87 / 12.95 / 14.03 / 15.11 GB; routed-expert weights on one token's path 8 x 3,145,728 x 40 = 1.01B, other counted weights 2.32B, together about 3.3B (my arithmetic from the card's shapes; neither the card's "3B" nor the blog's "~3.8B" is explained by a source).
- `grid-and-clip.py`, `rtn-groups.py`, `codebook-vs-grid.py`, `gptq-vs-rtn.py`, `kl-and-perplexity.py`, `benchmark-noise.py`, `toy-gsq.py`, `toy-rco.py`: synthetic data, fixed seeds; outputs are reproduced in the chapters that carry their lab cards.
