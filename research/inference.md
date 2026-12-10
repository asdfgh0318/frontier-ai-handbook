# Research extracts: Hosting and inference engineering

Track: "Hosting and inference engineering" (frontier AI handbook). Accessed 2026-12-10. This file is a source-extract file, not chapter text.

**How to read it.** Every quoted passage was machine-extracted from a local copy of the source, whitespace-collapsed (line breaks and table layout flattened; Markdown and HTML tags are as they appear in the text copy). Each quote is followed by one "Establishes" line. Text in "Establishes" lines is my reading, not the source's; where it goes beyond the quote it is flagged. Where a quote comes from a PDF, the pdf page index is given. Where the source and my prior belief disagreed, the source is used.

**Authority.** The sources govern. If a chapter and this file disagree, re-open the source. This file is a derived document of the sources listed below and goes stale if they change.

**Second pass (2026-12-10).** This file was audited and deepened in a second pass: all 141 blockquotes of sections 2 and 6 were re-checked by script against the local copies (all verbatim), sections 1, 3, 4 and 5 were rewritten, and section 7 holds the new extracts (GPU execution model from NVIDIA's CUDA guide, a paired PTX/SASS listing, megakernel code and follow-up posts, eight 2026 megakernel papers, current vLLM engine facts, multi-tenancy, autoscaling, GPU prices, ModelScope and MiniMax model cards). The audit log is 7.0. Where section 2 and section 7 differ, section 7 is newer.

**Evidence tiers.** [V] = read at source in full or in the quoted section. [S] = secondary/video, read as a transcript. [-] = not retrieved. Only [V]/[S] material was quoted.

**Reader hardware tags** used in the lab section: `laptop CPU` (i5-8350U, 8 threads, 23 GB, no GPU; `lscpu` on this machine shows avx2, fma, f16c and no avx512f), `Colab G4`, `Colab H100`, `Colab TPU v6e`. The brief names these tiers; no retrieved Colab page confirms which GPU or how many TPU chips each runtime has (see Not confirmed).

## 1. Source table

| ID | Source | Type | URL | Accessed | Retrieved | Local path |
|---|---|---|---|---|---|---|
| S1 | llama.cpp README | repo README | https://github.com/ggml-org/llama.cpp/tree/master | 2026-12-10 | yes | research/inference-src/llamacpp-readme.md |
| S2 | llama.cpp server README | repo doc | https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md | 2026-12-10 | yes | research/inference-src/llama-server-README.md |
| S3 | llama.cpp speculative decoding | repo doc | .../docs/speculative.md | 2026-12-10 | yes | research/inference-src/llama-speculative.md |
| S4 | llama.cpp token generation tips | repo doc | .../docs/development/token_generation_performance_tips.md | 2026-12-10 | yes | research/inference-src/llama-tokgen-perf.md |
| S5 | llama-bench README | repo doc | .../tools/llama-bench/README.md | 2026-12-10 | yes | research/inference-src/llama-bench-README.md |
| S6 | llama.cpp build guide | repo doc | .../docs/build.md | 2026-12-10 | yes | research/inference-src/llama-build.md |
| S7 | vLLM README | repo README | https://github.com/vllm-project/vllm | 2026-12-10 | yes | research/inference-src/vllm-readme.md |
| S8 | Kwon et al., PagedAttention / vLLM (SOSP 2023) | paper | https://arxiv.org/abs/2309.06180 | 2026-12-10 | yes | papers/vllm-pagedattention-2309.06180.pdf (+ .txt, .raw.txt) |
| S9 | vLLM docs: optimization | docs | docs/configuration/optimization.md (vllm main) | 2026-12-10 | yes | research/inference-src/vllm-configuration_optimization.md |
| S10 | vLLM docs: automatic prefix caching + design | docs | docs/features/automatic_prefix_caching.md, docs/design/prefix_caching.md | 2026-12-10 | yes | research/inference-src/vllm-features_automatic_prefix_caching.md, vllm-design_prefix_caching.md |
| S11 | vLLM docs: speculative decoding | docs | docs/features/speculative_decoding/README.md | 2026-12-10 | yes | research/inference-src/vllm-features_speculative_decoding_README.md |
| S12 | vLLM docs: benchmarking CLI, metrics | docs | docs/benchmarking/cli.md, docs/design/metrics.md | 2026-12-10 | yes | research/inference-src/vllm-benchmarking_cli.md, vllm-design_metrics.md |
| S13 | vLLM docs: disaggregated prefill | docs | docs/features/disagg_prefill.md | 2026-12-10 | yes | research/inference-src/vllm-features_disagg_prefill.md |
| S14 | vLLM docs: CPU install (x86) | docs | docs/getting_started/installation/cpu.x86.inc.md | 2026-12-10 | yes | research/inference-src/vllm-getting_started_installation_cpu.x86.inc.md |
| S15 | vLLM docs: quickstart | docs | docs/getting_started/quickstart.md | 2026-12-10 | yes | research/inference-src/vllm-getting_started_quickstart.md |
| S7c | vLLM docs: design/paged_attention.md (header warning quoted) | docs | docs/design/paged_attention.md | 2026-12-10 | yes | research/inference-src/vllm-design_paged_attention.md |
| (S7b) | vLLM docs also fetched, not quoted: design/paged_attention.md (self-labelled historical), design/metrics.md, deployment/k8s.md, production-stack.md, features/lora.md, kv_offloading_usage.md, cpu.md | docs | docs/... | 2026-12-10 | yes | research/inference-src/vllm-*.md |
| S16 | Strata README | repo README | https://github.com/niko1221/strata (redirects to Niko1221/Strata) | 2026-12-10 | yes | research/inference-src/strata-readme.md |
| S17 | Strata HOW_IT_WORKS | repo doc | .../docs/HOW_IT_WORKS.md | 2026-12-10 | yes | research/inference-src/strata-HOW_IT_WORKS.md |
| S18 | Strata DETAILS (engine reference) | repo doc | .../docs/DETAILS.md | 2026-12-10 | yes | research/inference-src/strata-DETAILS.md |
| S19 | Strata BATCHING | repo doc | .../docs/BATCHING.md | 2026-12-10 | yes | research/inference-src/strata-BATCHING.md |
| S20 | Strata paper (8 pp, Sept 2026) | PDF | .../docs/paper/Strata-Paper.pdf | 2026-12-10 | yes | papers/strata-paper.pdf |
| (S16b) | Strata MODELS, COMMUNITY_BENCHMARKS, AGENTS, repo tree | repo docs | .../docs/*.md, GitHub API tree | 2026-12-10 | yes, only skimmed | research/inference-src/strata-*.md, strata-api.json |
| S21 | MiniMax homepage | website | https://www.minimax.io/ | 2026-12-10 | yes | research/inference-src/minimax.html, minimax.plain.txt |
| S22 | MiniMax API pricing | website | https://platform.minimax.io/docs/guides/pricing-paygo | 2026-12-10 | yes | research/inference-src/minimax-pricing.html/.txt |
| S23 | Hugging Face model hub | website | https://huggingface.co/models | 2026-12-10 | yes (listing shell only) | research/inference-src/hf-models.html, hf-models.plain.txt |
| S24 | ModelScope models (web page) | website | https://www.modelscope.ai/models | 2026-12-10 | NO for the HTML (JS shell, title only); listing retrieved through the JSON API instead, see S59 | research/inference-src/modelscope.html |
| S25 | r/LocalLLaMA | website | https://www.reddit.com/r/LocalLLaMA/ (also tried old.reddit.com HTML and .rss) | 2026-12-10 | NO (stub page; HTTP 403 on old.reddit.com) | research/inference-src/reddit.html (stub) |
| S26 | Hazy Research megakernel blog ("Look Ma, No Bubbles!") | blog | https://hazyresearch.stanford.edu/blog/2025-05-27-no-bubbles | 2026-12-10 | yes (text; Figures 1 and 2 as images, see S52) | research/inference-src/hazy-nobubbles.html/.txt |
| S27 | HazyResearch/Megakernels README | repo README | https://github.com/HazyResearch/Megakernels | 2026-12-10 | yes (README; code see S51) | research/inference-src/megakernels-readme.md |
| S28 | ThunderKittens README | repo README | https://github.com/HazyResearch/ThunderKittens | 2026-12-10 | yes | research/inference-src/tk-readme.md |
| S29 | Mirage README | repo README | https://github.com/mirage-project/mirage | 2026-12-10 | yes | research/inference-src/mirage-readme.md |
| S30 | MPK paper (arXiv 2512.22219v2) | paper | https://arxiv.org/abs/2512.22219 | 2026-12-10 | yes | papers/mpk-2512.22219.pdf |
| S31 | NVIDIA PTX ISA 9.5 | NVIDIA docs | https://docs.nvidia.com/cuda/parallel-thread-execution/index.html | 2026-12-10 | yes | research/inference-src/ptx-isa.html/.txt |
| S32 | NVIDIA nvcc guide | NVIDIA docs | https://docs.nvidia.com/cuda/cuda-compiler-driver-nvcc/index.html | 2026-12-10 | yes | research/inference-src/nvcc.html/.txt |
| S33 | NVIDIA CUDA Binary Utilities 13.5 (cuobjdump, nvdisasm, and section 4 Instruction Set Reference = the SASS opcode tables) | NVIDIA docs | https://docs.nvidia.com/cuda/cuda-binary-utilities/index.html | 2026-12-10 | yes | research/inference-src/cuobjdump.html/.txt |
| S34 | NVIDIA Inline PTX Assembly 13.5 | NVIDIA docs | https://docs.nvidia.com/cuda/inline-ptx-assembly/index.html | 2026-12-10 | yes | research/inference-src/inline-ptx.html/.txt |
| (S33b) | NVIDIA CUDA C++ Programming Guide landing | NVIDIA docs | https://docs.nvidia.com/cuda/cuda-c-programming-guide/index.html | 2026-12-10 | landing page only (4 KB) | research/inference-src/cuda-guide.html |
| S35 | Dao et al., FlashAttention | paper | https://arxiv.org/abs/2205.14135 | 2026-12-10 | yes | papers/flashattention-2205.14135.pdf |
| S36 | Leviathan et al., Speculative Decoding | paper | https://arxiv.org/abs/2211.17192 | 2026-12-10 | yes | papers/specdec-leviathan-2211.17192.pdf |
| S37 | Yu et al., Orca (OSDI 2022) | paper | https://www.usenix.org/system/files/osdi22-yu.pdf | 2026-12-10 | yes | papers/orca-osdi22.pdf |
| S38 | Zheng et al., SGLang | paper | https://arxiv.org/abs/2312.07104 | 2026-12-10 | yes | papers/sglang-radixattention-2312.07104.pdf |
| S39 | Agrawal et al., Sarathi | paper | https://arxiv.org/abs/2308.16369 | 2026-12-10 | yes | papers/sarathi-chunked-prefill-2308.16369.pdf |
| S40 | Zhong et al., DistServe | paper | https://arxiv.org/abs/2401.09670 | 2026-12-10 | yes | papers/distserve-2401.09670.pdf |
| S41 | Ray Serve autoscaling guide | docs | https://docs.ray.io/en/latest/serve/autoscaling-guide.html | 2026-12-10 | yes | research/inference-src/ray-autoscaling.html/.txt |
| S42 | Cloud TPU v6e | Google docs | https://cloud.google.com/tpu/docs/v6e | 2026-12-10 | yes | research/inference-src/tpu-v6e.html/.txt |
| S43 | Google Cloud GPU machine types | Google docs | https://cloud.google.com/compute/docs/gpus | 2026-12-10 | yes | research/inference-src/gcp-gpus.html/.txt |
| S44 | Colab FAQ | Google docs | https://research.google.com/colaboratory/faq.html | 2026-12-10 | yes | research/inference-src/colab-faq.html/.txt |
| S45 | YouTube X8CwAqYxH1E, DataMListic, "Continuous Batching - How LLM Servers Keep the GPU Full" (4:14) | video transcript (auto-captions) | https://www.youtube.com/watch?v=X8CwAqYxH1E | 2026-12-10 | yes | research/transcripts/inference-X8CwAqYxH1E.en.vtt, .txt |
| V1 | YouTube loZ4xQ5RZuU, GPU MODE "Lecture 112: Production Megakernels for Real-World Inference" (58:05) | video | https://www.youtube.com/watch?v=loZ4xQ5RZuU | 2026-12-10 | NO (HTTP 429 on captions; first pass 3 tries, second pass 4 more with default/android/ios clients and pauses) | none |
| V2 | YouTube 9ih0EmcXRHE, PyTorch Foundation, "vLLM: Easy, Fast, and Cheap LLM Serving for Everyone" (23:33), Woosuk Kwon and Xiaoxuan Liu | video | https://www.youtube.com/watch?v=9ih0EmcXRHE | 2026-12-10 | NO (HTTP 429 on captions, both passes) | none |
| P1a | Jin et al., "Event Tensor: A Unified Abstraction for Compiling Dynamic Megakernel" (MLSys 2026) | paper | https://arxiv.org/abs/2604.13327 | 2026-12-10 | yes (abstract + intro read) | papers/inf-2604.13327.pdf/.txt |
| P1b | Oh and Singh, "Eliminating Hidden Serialization in Multi-Node Megakernel Communication" (Perseus) | paper | https://arxiv.org/abs/2605.00686 | 2026-12-10 | yes (abstract + intro read) | papers/inf-2605.00686.pdf/.txt |
| P1c | Dong et al. (Baidu), "Ada-MK: Adaptive MegaKernel Optimization via Automated DAG-based Search for LLM Inference" | paper | https://arxiv.org/abs/2605.11581 | 2026-12-10 | yes (abstract + intro read) | papers/inf-2605.11581.pdf/.txt |
| P1d | Jaber and Jaber, "AutoMegaKernel: A Statically-Checked Agent Harness for Self-Retargeting Megakernel Synthesis" | paper | https://arxiv.org/abs/2606.09682 | 2026-12-10 | yes (abstract + intro read) | papers/inf-2606.09682.pdf/.txt |
| P1e | Li et al., "ForgeMegakernel: A General Framework for Efficient Auto-Regressive Model Decode Megakernels" | paper | https://arxiv.org/abs/2609.12379 | 2026-12-10 | yes (abstract + intro read) | papers/inf-2609.12379.pdf/.txt |
| P1f | Yao et al. (Princeton, NVIDIA), "MegaFlux: Skew-Resilient MoE Megakernels via Pipelined Expert Replication" | paper | https://arxiv.org/abs/2610.00671 | 2026-12-10 | yes (abstract + intro read) | papers/inf-2610.00671.pdf/.txt |
| P1g | Chatterjee et al. (NVIDIA), "One Megakernel is Not Enough: Predicting Where to Cut for Streaming Inference" | paper | https://arxiv.org/abs/2610.35336 | 2026-12-10 | yes (abstract + intro read) | papers/inf-2610.35336.pdf/.txt |
| P1h | Huang et al., "Weave: Routing-Adaptive Runtime Warp Scheduling for MoE Megakernels" | paper | https://arxiv.org/abs/2611.27765 | 2026-12-10 | yes (abstract + intro read) | papers/inf-2611.27765.pdf/.txt |
| S46 | Karpathy, "Let's reproduce GPT-2 (124M)" (quoted in section 6) | video transcript | https://www.youtube.com/watch?v=l8pRSuU81PU | 2026-12-10 | yes (transcript from an earlier track) | research/transcripts/l8pRSuU81PU.txt |
| S48 | Hazy Research, "How Many Llamas Can Dance in the Span of a Kernel?" (2025-09-28, intro post) | blog | https://hazyresearch.stanford.edu/blog/2025-09-28-tp-llama-intro | 2026-12-10 | yes | research/inference-src/hazy-2025-09-28-tp-llama-intro.html/.txt |
| S49 | Hazy Research, "We Bought the Whole GPU, So We're Damn Well Going to Use the Whole GPU" (2025-09-28, main post) | blog | https://hazyresearch.stanford.edu/blog/2025-09-28-tp-llama-main | 2026-12-10 | yes (text; result chart as image) | research/inference-src/hazy-2025-09-28-tp-llama-main.html/.txt, hazy-tp-results.png |
| S50 | Hazy Research, "ThunderMLA: FlashMLA, Faster and Fused-er!" (2025-03-04) | blog | https://hazyresearch.stanford.edu/blog/2025-03-04-thundermla | 2026-12-10 | yes | research/inference-src/hazy-thundermla.html/.txt |
| (S50b) | Hazy Research, "ThunderKittens 2.0" (2026-02-19) | blog | https://hazyresearch.stanford.edu/blog/2026-02-19-tk-2 | 2026-12-10 | yes, opening paragraphs only; not quoted | research/inference-src/hazy-2026-02-19-tk-2.html/.txt |
| S51 | HazyResearch/Megakernels source files (megakernel.cuh, config.cuh, controller/*.cuh, instructions.py, scheduler.py, dispatch.py, scripts/generate.py, demos/low-latency-llama/Makefile and .cu files) | repo code | https://github.com/HazyResearch/Megakernels (raw files) | 2026-12-10 | yes (23 files; the ones listed in 7.3 were read) | research/inference-src/megakernels-code/, megakernels-tree.json |
| S52 | Figures of the S26 post: result.png (Figure 1), kernel_boundaries.png (Figure 2) | images | https://hazyresearch.stanford.edu/static/posts/2025-05-27-no-bubbles/result.png, .../kernel_boundaries.png | 2026-12-10 | yes (viewed; values read off the chart) | research/inference-src/hazy-result.png, hazy-kernel_boundaries.png |
| S53 | NVIDIA CUDA Programming Guide v13.5: 1.2 Programming Model, 2.3 Writing SIMT Kernels, 2.5 Asynchronous Execution, 2.7 NVCC, 3.2 Advanced Kernel Programming, 4.2 CUDA Graphs, 4.5 Programmatic Dependent Launch, 4.11 Asynchronous Barriers | NVIDIA docs | https://docs.nvidia.com/cuda/cuda-programming-guide/ (per-chapter pages; exact page URLs were not recorded by the pass that downloaded them) | 2026-12-10 | yes (1.2, 2.3, 2.7, 4.2, 4.5 quoted; 2.5, 3.2, 4.11 downloaded, not read) | research/inference-src/cudapg-*.html/.txt |
| S54 | vLLM docs, second batch: design/arch_overview.md, design/cuda_graphs.md, design/fusions.md, design/metrics.md, design/hybrid_kv_cache_manager.md, configuration/optimization.md, serving/parallelism_scaling.md, usage/security.md, usage/v1_guide.md, features/sleep_mode.md, features/quantization/quantized_kvcache.md, features/speculative_decoding/{draft_model,mtp,n_gram,acceptance_metrics}.md | docs | github.com/vllm-project/vllm, docs/ (main) | 2026-12-10 | yes (sections quoted in 7.3-7.5 read; other downloaded vllm-*.md files not read) | research/inference-src/vllm-*.md |
| S55 | vLLM launch blog "vLLM: Easy, Fast, and Cheap LLM Serving with PagedAttention" (2023-06-20) | blog | https://vllm.ai/blog/2023-06-20-vllm | 2026-12-10 | yes | research/inference-src/vllm-blog-2023.html/.txt |
| S56 | llm-d docs: autoscaling; flow control; model loading and startup; precise prefix-cache routing | docs | https://llm-d.ai/docs/operations/autoscaling, https://llm-d.ai/docs/operations/traffic/flow-control, https://llm-d.ai/docs/operations/startup/model-loading-and-startup, https://llm-d.ai/docs/well-lit-paths/foundations/precise-prefix-cache-routing | 2026-12-10 | yes | research/inference-src/llmd-*.html/.txt |
| S57 | Lambda GPU cloud pricing | vendor page | https://lambda.com/pricing | 2026-12-10 | yes | research/inference-src/lambda-pricing.html/.txt |
| S58 | RunPod pricing | vendor page | https://www.runpod.io/pricing | 2026-12-10 | yes (flattened text) | research/inference-src/runpod-pricing.html/.txt |
| (S58b) | Google Cloud Compute pricing | vendor page | https://cloud.google.com/products/compute/pricing | 2026-12-10 | page fetched, but no H100/G4 price in the text (JS table); not quoted | research/inference-src/gcp-gpu-pricing.html/.txt |
| S59 | ModelScope JSON API (model listing; one model record) | API | PUT https://www.modelscope.ai/api/v1/models ; GET https://www.modelscope.cn/api/v1/models/Qwen/Qwen3-0.6B | 2026-12-10 | yes | research/inference-src/modelscope-api-models.json, modelscope-api-qwen3-0.6b.json |
| S60 | MiniMax model cards and Hub API (MiniMax-M3, MiniMax-M3.1-Flash, org listing) | model cards / API | https://huggingface.co/MiniMaxAI/MiniMax-M3 , https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash , https://huggingface.co/api/models?author=MiniMaxAI | 2026-12-10 | yes (M3 card in full; M3.1-Flash card deployment and spec lines) | research/inference-src/hf-minimax-MiniMax-M3-README.md, hf-minimax-MiniMax-M3.1-Flash-README.md, hf-api-minimax-m3.json, hf-api-minimaxai-models.json |
| S61 | GitHub REST API repository metadata (Strata, llama.cpp, vLLM, Megakernels, mirage) | API | https://api.github.com/repos/<owner>/<repo> | 2026-12-10 | yes (Strata JSON saved; the others read from the response, values recorded in 7.7) | research/inference-src/strata-repo-api.json |
| (S62) | SGLang README | repo README | https://github.com/sgl-project/sglang | 2026-12-10 | downloaded, skimmed, not quoted | research/inference-src/sglang-readme.md |
| (X1) | Colab runtime facts (G4, H100, v6e-1) | other track | research/compute.md | 2026-12-10 | cross-reference only; the compute track owns these extracts | research/compute.md, research/compute-src/ |

## 2. Extracts by source

Reading note on the chat's characterisations. The chat called llama.cpp "the single-thread baseline" and vLLM "the baseline for parallel requests". The retrieved sources partly contradict the first: llama-server documents continuous batching and parallel slots (S2). The defensible contrast, from the sources, is hardware reach and setup effort (S1) versus GPU-server throughput features (S7).

### S1 llama.cpp README (master)  [https://github.com/ggml-org/llama.cpp/tree/master]

**S1 - README, Description**

> The main goal of `llama.cpp` is to enable LLM (and MLLM) inference with minimal setup and state-of-the-art performance on a wide range of hardware - locally and in the cloud. The `llama.cpp` project is built on top of the [ggml](https://github.com/ggml-org/ggml) library.

-> Establishes: Stated purpose of llama.cpp: minimal setup, wide hardware range, local and cloud; built on ggml. Nothing in the README calls it "single-thread".

**S1 - README, Quick start (verbatim block)**

```
# curl
curl -LsSf https://llama.app/install.sh | sh

# powershell
irm https://llama.app/install.ps1 | iex
```

- Visit https://llama.app and follow the instructions
- Run with Docker - see our [Docker documentation](docs/docker.md)
- Download pre-built binaries from the [releases page](https://github.com/ggml-org/llama.cpp/releases)
- Build from source by cloning this repository - check out [our build guide](docs/build.md)

```

-> Establishes: The current install and run commands. NB: the CLI is invoked as `llama cli` / `llama serve` (space), `-hf` pulls a GGUF from Hugging Face. Older tutorials use `llama-cli` / `llama-server` binaries; the server README below still uses `llama-server`.

### S2 llama.cpp server README  [tools/server/README.md, raw.githubusercontent.com]

**S2 - Features list (top of file)**

```
**Features:**
 * LLM inference of F16 and quantized models on GPU and CPU
 * [OpenAI API](https://github.com/openai/openai-openapi) compatible chat completions, responses, and embeddings routes
 * [Anthropic Messages API](https://docs.anthropic.com/en/api/messages) compatible chat completions
 * Reranking endpoint (https://github.com/ggml-org/llama.cpp/pull/9510)
 * Parallel decoding with multi-user support
 * Continuous batching
 * Multimodal ([documentation](../../docs/multimodal.md)) / with OpenAI-compatible API support
 * Monitoring endpoints
 * Schema-constrained JSON response format
 * Prefilling of assistant messages similar to the Claude API
 * [Function calling](../../docs/function-calling.md) / tool use for ~any model
 * Speculative decoding
 * Llama Chat, an easy-to-use built-in chat app

For the full list of features, please refer to [server's changelog](https://github.com/ggml-org/llama.cpp/issues/9291)
```

-> Establishes: llama-server is NOT single-request: it advertises parallel decoding with multi-user support and continuous batching. The chat thread's label "single-thread baseline" is therefore loose; the accurate statement is that vLLM is built for large GPU batches while llama.cpp targets minimal setup on any hardware (S1).

**S2 - Option table rows**

```
| `-t, --threads N` | number of CPU threads to use during generation (default: -1)<br/>(env: LLAMA_ARG_THREADS) |
| `-np, --parallel N` | number of server slots (default: -1, -1 = auto)<br/>(env: LLAMA_ARG_N_PARALLEL) |
| `-cb, --cont-batching, -nocb, --no-cont-batching` | whether to enable continuous batching (a.k.a dynamic batching) (default: enabled)<br/>(env: LLAMA_ARG_CONT_BATCHING) |
| `-kvu, --kv-unified, -no-kvu, --no-kv-unified` | use single unified KV buffer shared across all sequences (default: enabled if number of slots is auto)<br/>(env: LLAMA_ARG_KV_UNIFIED) |
| `--cache-reuse N` | min chunk size to attempt reusing from the cache via KV shifting, requires prompt caching to be enabled (default: 0)<br/>[(card)](https://ggml.ai/f0.png)<br/>(env: LLAMA_ARG_CACHE_REUSE) |
| `--metrics` | enable prometheus compatible metrics endpoint (default: disabled)<br/>(env: LLAMA_ARG_ENDPOINT_METRICS) |
```

-> Establishes: Concrete flags for threads, number of parallel slots, unified KV buffer, KV reuse and a Prometheus endpoint: the llama.cpp equivalents of vLLM batch/prefix-cache/metrics knobs.

**S2 - GET /metrics, "Available metrics" (table rows)**

```
| `llamacpp:prompt_tokens_total` | Counter | Number of prompt tokens processed. |
| `llamacpp:prompt_seconds_total` | Counter | Prompt process time in seconds. |
| `llamacpp:prompt_tokens_seconds` | Gauge | Average prompt throughput in tokens/s. |
| `llamacpp:tokens_predicted_total` | Counter | Number of generation tokens processed. |
| `llamacpp:tokens_predicted_seconds_total` | Counter | Predict process time in seconds. |
| `llamacpp:predicted_tokens_seconds` | Gauge | Average generation throughput in tokens/s. |
| `llamacpp:requests_processing` | Gauge | Number of requests processing. |
| `llamacpp:requests_deferred` | Gauge | Number of requests deferred. |
| `llamacpp:n_tokens_max` | Counter | High watermark of the context size observed. |
| `llamacpp:n_decode_total` | Counter | Total Number of llama_decode() calls. |
| `llamacpp:n_busy_slots_per_decode` | Gauge | Average number of busy slots per llama_decode() call. |
| `llamacpp:spec_decode_num_draft_tokens_total` | Counter | Total draft tokens generated (0 when spec-decode is off). |
```

-> Establishes: llama-server exports prompt and generation throughput separately, requests processing/deferred, and speculative-decoding accept counters.

**S2 - Example with slots**

```
llama-server -ctx 8192 -n 1024 -np 2
```

-> Establishes: A real command line using 2 slots (`-np 2`).

### S3 llama.cpp speculative decoding doc  [docs/speculative.md]

**S3 - Intro**

> llama.cpp supports speculative decoding, a technique that can significantly accelerate token generation by predicting multiple tokens ahead of the main model. [Speculative decoding](https://en.wikipedia.org/wiki/Transformer_(deep_learning)#Speculative_decoding) leverages the fact that computing n tokens in a batch (as in prompt processing) is more efficient than computing n sequentially (as in response generation).

-> Establishes: llama.cpp definition: computing n tokens in one batch is cheaper than n sequential steps, which is the premise of speculation.

**S3 - Intro (cont.)**

> By generating draft tokens quickly and then verifying them with the target model in a single batch, this approach can achieve substantial speedups when the draft predictions are frequently correct.

-> Establishes: Draft quickly, verify in one batch; gain depends on draft acceptance.

**S3 - Section "Draft Model (`draft`)" and EAGLE-3 command (verbatim)**

```
### Draft Model (`draft`)

A much smaller model (called the _draft model_) generates drafts.
A draft model is the most used approach in speculative decoding.
...
llama-server -m Qwen3-4B.gguf -md Qwen3-4B-eagle3.gguf --spec-type draft-eagle3
```

-> Establishes: Supported implementations: draft model, EAGLE-3, DFlash and others; real flags `-md` and `--spec-type`.

### S4 llama.cpp token-generation performance tips  [docs/development/token_generation_performance_tips.md]

**S4 - Verifying that the CPU is not oversaturated**

> llama accepts a `-t N` (or `--threads N`) parameter. It's extremely important that this parameter is not too large. If your token generation is extremely slow, try setting this number to 1. If this significantly improves your token generation speed, then your CPU is being oversaturated and you need to explicitly set this parameter to the number of the physical CPU cores on your machine (even if you utilize a GPU). If in doubt, start with 1 and double the amount until you hit a performance bottleneck, then scale the number down.

-> Establishes: Thread count must be the PHYSICAL core count; oversubscription hurts. Relevant to the i5-8350U (4 physical cores / 8 threads; the 4/8 split is from the owner's brief "8 threads" and is not itself in any retrieved source).

**S4 - Result table (A6000 + 7 cores, 30B q4_0)**

```
| command | tokens/second (higher is better) |
| - | - |
| -ngl 2000000 | N/A (less than 0.1) |
| -t 7 | 1.7 |
| -t 1 -ngl 2000000 | 5.5 |
| -t 7 -ngl 2000000 | 8.7 |
| -t 4 -ngl 2000000 | 9.1 |
```

-> Establishes: Quoted numbers: thread tuning changed 30B q4_0 speed from 1.7 to 9.1 tok/s on that machine. Use as an illustration of tuning, not as a prediction for the reader's laptop.

### S5/S6 llama.cpp build and llama-bench  [docs/build.md, tools/llama-bench/README.md]

**S6 - build.md, CPU Build**

```
## CPU Build

Build llama.cpp using `CMake`:

```bash
cmake -B build
cmake --build build --config Release
```
```

-> Establishes: CPU-only build commands.

**S5 - llama-bench README, example**

```
$ ./llama-bench -m models/7B/ggml-model-q4_0.gguf -m models/13B/ggml-model-q4_0.gguf -p 0 -n 128,256,512
$ ./llama-bench -n 0 -p 1024 -b 128,256,512,1024
```

-> Establishes: `tg N` = token generation, `pp N` = prompt processing in the output; shows the tool that measures both phases separately.

**S5 - llama-bench README, output rows**

```
| model                          |       size |     params | backend    | ngl | test       |              t/s |
| ------------------------------ | ---------: | ---------: | ---------- | --: | ---------- | ---------------: |
| llama 7B mostly Q4_0           |   3.56 GiB |     6.74 B | CUDA       |  -1 | tg 128     |    132.19 ± 0.55 |
| llama 7B mostly Q4_0           |   3.56 GiB |     6.74 B | CUDA       |  -1 | tg 256     |    129.37 ± 0.54 |
| llama 7B mostly Q4_0           |   3.56 GiB |     6.74 B | CUDA       |  -1 | tg 512     |    123.83 ± 0.25 |
```

-> Establishes: Reference output format and the order of magnitude on a CUDA GPU (not the reader's hardware).

### S7 vLLM README  [https://github.com/vllm-project/vllm]

**S7 - README, About**

> vLLM is a fast and easy-to-use library for LLM inference and serving. Originally developed in the [Sky Computing Lab

-> Establishes: Identity and origin (UC Berkeley Sky lab).

**S7 - README, "vLLM is fast with" (verbatim bullets)**

```
vLLM is fast with:

- State-of-the-art serving throughput
- Efficient management of attention key and value memory with [**PagedAttention**](https://blog.vllm.ai/2023/06/20/vllm.html)
- Continuous batching of incoming requests, chunked prefill, prefix caching
- Fast and flexible model execution with piecewise and full CUDA/HIP graphs
- Quantization: FP8, MXFP8/MXFP4, NVFP4, INT8, INT4, GPTQ/AWQ, GGUF, compressed-tensors, ModelOpt, TorchAO, and [more](https://docs.vllm.ai/en/latest/features/quantization/index.html)
- Optimized attention kernels including FlashAttention, FlashInfer, TRTLLM-GEN, FlashMLA, and Triton
- Optimized GEMM/MoE kernels for various precisions using CUTLASS, TRTLLM-GEN, CuTeDSL
- Speculative decoding including n-gram, suffix, EAGLE, DFlash
- Automatic kernel generation and graph-level transformations using torch.compile
- Disaggregated prefill, decode, and encode
```

-> Establishes: The feature list a chapter should explain: PagedAttention, continuous batching, chunked prefill, prefix caching, CUDA graphs, quantization formats, speculative decoding (n-gram, suffix, EAGLE, DFlash), disaggregated prefill/decode.

**S7 - README, hardware and API bullets**

```
- OpenAI-compatible API server, plus Anthropic Messages API and gRPC support
- Efficient multi-LoRA support for dense and MoE layers
- Support for NVIDIA GPUs, AMD GPUs, Intel GPUs, and x86/ARM/PowerPC CPUs. Additionally, diverse hardware plugins such as Google TPUs, Intel Gaudi, IBM Spyre, Huawei Ascend, Rebellions NPU, Apple Silicon, MetaX GPU, Iluvatar CoreX GPU, and more.
```

-> Establishes: API compatibility, multi-LoRA and hardware coverage including CPUs and Google TPUs via plugin.

**S7 - README, Getting Started**

```
Install vLLM with [`uv`](https://docs.astral.sh/uv/) (recommended) or `pip`:

```bash
uv pip install vllm
vllm download-kernels  # precompiled kernels for faster startup
```
```

-> Establishes: Install commands.

**S15 - docs/getting_started/quickstart.md, Online Serving**

> vLLM can be deployed as a server that implements the OpenAI API protocol. This allows vLLM to be used as a drop-in replacement for applications using OpenAI API. By default, it starts the server at `http://localhost:8000`. You can specify the address with `--host` and `--port` arguments. The server currently hosts one model at a time

-> Establishes: OpenAI-compatible server; one model per server process.

**S15 - quickstart: serve command**

```
vllm serve Qwen/Qwen2.5-1.5B-Instruct
curl http://localhost:8000/v1/models
```

-> Establishes: Real commands for the smallest lab.

**S15 - quickstart: Google TPU install**

```
=== "Google TPU"

    To run vLLM on Google TPUs, you need to install the `vllm-tpu` package.

    ```bash
    uv pip install vllm-tpu
    ```

```

-> Establishes: TPU path uses a separate package `vllm-tpu`.

**S14 - docs/getting_started/installation/cpu.x86.inc.md, Requirements**

> vLLM supports basic model inferencing and serving on x86 CPU platform, with data types FP32, FP16 and BF16. --8<-- [end:installation] --8<-- [start:requirements] - OS: Linux - CPU flags: `avx512f` (Recommended), `avx2` (Limited features)

-> Establishes: vLLM does run on x86 CPU with AVX2 in a limited mode; AVX512 recommended. This laptop's `lscpu` (checked 2026-12-10 on this machine) lists avx2, fma, f16c and no avx512f, so it falls in the "Limited features" case. The CPU path's exact limits are not read here.

**S14 - CPU wheel install (verbatim)**

```
Pre-built vLLM wheels for x86 with AVX512/AVX2 are available since version 0.17.0. To install release wheels:

```bash
export VLLM_VERSION=$(curl -s https://api.github.com/repos/vllm-project/vllm/releases/latest | jq -r .tag_name | sed 's/^v//')

# use uv
uv pip install "https://github.com/vllm-project/vllm/releases/download/v${VLLM_VERSION}/vllm-${VLLM_VERSION}+cpu-cp38-abi3-manylinux_2_34_x86_64.whl" --torch-backend cpu
```
```

-> Establishes: Real install command for CPU wheels; also needs LD_PRELOAD of Intel OpenMP (same file).

### S8 vLLM paper (PagedAttention), arXiv 2309.06180  [papers/vllm-pagedattention-2309.06180.pdf]

**S8 - Abstract** [pdf page 1]

> High throughput serving of large language models (LLMs) requires batching sufficiently many requests at a time. However, existing systems struggle because the key-value cache (KV cache) memory for each request is huge and grows and shrinks dynamically. When managed inefficiently, this memory can be significantly wasted by fragmentation and redundant duplication, limiting the batch size. To address this problem, we propose PagedAttention, an attention algorithm inspired by the classical virtual memory and paging techniques in operating systems. On top of it, we build vLLM, an LLM serving system that achieves (1) near-zero waste in KV cache memory and (2) flexible sharing of KV cache within and across requests to further reduce memory usage. Our evaluations show that vLLM improves the throughput of popular LLMs by 2-4×

-> Establishes: Core claim: KV cache memory limits batch size; PagedAttention fixes fragmentation; 2-4x throughput at same latency vs FasterTransformer and Orca.

**S8 - Sec 1 (Fig. 1 discussion)** [pdf page 1]

> Approximately 65% of the memory is allocated for the model weights, which remain static during serving. Close to 30% of the memory is used to store the dynamic states of the requests. For Transformers, these states consist of the key and value tensors associated with the attention mechanism, commonly referred to as KV cache [41]

-> Establishes: On a 13B model on a 40 GB A100: ~65% weights, ~30% KV cache.

**S8 - Sec 3 "Large KV cache"** [pdf page 4]

> for the 13B parameter OPT model [62], the KV cache of a single token demands 800 KB of space, calculated as 2 (key and value vectors) × 5120 (hidden state size) × 40 (number of layers) × 2 (bytes per FP16). Since OPT can generate sequences up to 2048 tokens, the memory required to store the KV cache of one request can be as much as 1.6 GB. Concurrent GPUs have memory capacities in the tens of GBs. Even if all available memory was allocated to KV cache, only a few tens of requests could be accommodated

-> Establishes: Worked KV-cache size formula: 2 x 5120 x 40 x 2 bytes = 800 KB/token; 1.6 GB per 2048-token request.

**S8 - Sec 1** [pdf page 2]

> only 20.4% - 38.2% of the KV cache memory is used to store the actual token states in the existing systems

-> Establishes: Waste in pre-PagedAttention systems.

**S8 - Sec 2.2 (batching)** [pdf page 3]

> fine-grained batching mechanisms, such as cellular batching [16] and iteration-level scheduling [60], have been proposed. Unlike traditional methods that work at the request level, these techniques operate at the iteration level. After each iteration, completed requests are removed from the batch, and new ones are added. Therefore, a new request can be processed after waiting for a single iteration, not waiting for the entire batch to complete.

-> Establishes: Definition of iteration-level (continuous) batching as used by vLLM.

**S8 - Sec 4.4 (shared prefix)** [pdf page 8]

> many user prompts share a prefix, thus the LLM service provider can store the KV cache of the prefix in advance to reduce the redundant computation spent on the prefix. In vLLM, this can be conveniently achieved by reserving a set of physical blocks for a set of predefined shared prefixes by the LLM service provider, as how OS handles shared library across processes. A user input prompt with the shared prefix can simply map its logical blocks to the cached physical blocks (with the last block marked copy-on-write). The prompt phase computation only needs to execute on the user’s task input.

-> Establishes: Prefix caching via shared physical blocks and copy-on-write (the original, manual form).

**S8 - Sec 4.5 (recomputation)** [pdf page 8]

> Recomputation. In this case, we simply recompute the KV cache when the preempted sequences are rescheduled. Note that recomputation latency can be significantly lower than the original latency, as the tokens generated at decoding can be concatenated with the original user prompt as a new prompt—their KV cache at all positions can be generated in one prompt phase iteration.

-> Establishes: Preemption by recomputation; swapping is the alternative.

**S8 - Sec 6.3** [pdf page 11]

> For example, as shown in Fig. 13a, for OPT-13B vLLM processes 2.2× more requests at the same time than Orca (Oracle) and 4.3× more requests than Orca (Max). Compared to FasterTransformer, vLLM can sustain up to 22× higher request rates

-> Establishes: Quantified batch-size advantage: 2.2x vs Orca (Oracle), 4.3x vs Orca (Max).

### S9 vLLM docs: optimization (chunked prefill, preemption)  [docs/configuration/optimization.md]

**S9 - Preemption**

> Due to the autoregressive nature of transformer architecture, there are times when KV cache space is insufficient to handle all batched requests. In such cases, vLLM can preempt requests to free up KV cache space for other requests. Preempted requests are recomputed

-> Establishes: Running out of KV space triggers preemption with recompute.

**S9 - Chunked Prefill**

> Chunked prefill allows vLLM to process large prefills in smaller chunks and batch them together with decode requests. This feature helps improve both throughput and latency by better balancing compute-bound (prefill) and memory-bound (decode) operations.

-> Establishes: Chunked prefill mixes compute-bound prefill with memory-bound decode in one batch.

**S9 - Chunked prefill tuning bullets**

```
- Smaller values (e.g., 2048) achieve better ITL because there are fewer prefills slowing down decodes.
- Higher values achieve better time to first token (TTFT) as you can process more prefill tokens in a batch.
- For optimal throughput, we recommend setting `max_num_batched_tokens > 8192` especially for smaller models on large GPUs.
```

-> Establishes: `max_num_batched_tokens` trades ITL (small) against TTFT (large).

**S9 - Preemption mitigation bullets**

```
- Decrease `max_num_seqs` or `max_num_batched_tokens`. This reduces the number of concurrent requests in a batch, thereby requiring less KV cache space.
```

-> Establishes: Knobs: max_num_seqs, max_num_batched_tokens.

### S10 vLLM docs: prefix caching  [docs/features/automatic_prefix_caching.md, docs/design/prefix_caching.md]

**S10 - features/automatic_prefix_caching.md, Introduction**

> Automatic Prefix Caching (APC in short) caches the KV cache of existing queries, so that a new query can directly reuse the KV cache if it shares the same prefix with one of the existing queries, allowing the new query to skip the computation of the shared part. APC reuses only the longest run of full blocks at the start of the prompt that is already cached. Each block's hash covers every token before it, so a prompt that differs at one token recomputes that block and every block after it, even if the later text is identical.

-> Establishes: APC definition and its limit: only the longest cached run of full blocks from the START of the prompt is reused.

**S10 - design/prefix_caching.md, intro**

> Prefix caching kv-cache blocks is a popular optimization in LLM inference to avoid redundant prompt computations. The core idea is simple – we cache the kv-cache blocks of processed requests, and reuse these blocks when a new request comes in with the same prefix as previous requests. Since prefix caching is almost a free lunch and won’t change model outputs, it has been widely used by many public endpoints (e.g., OpenAI, Anthropic, etc.) and most open source LLM inference frameworks (e.g., SGLang). While there are many ways to implement prefix caching, vLLM chooses a hash-based approach. Specifically, we hash each kv-cache block by the tokens in the block and the tokens in the prefix before the block:

-> Establishes: Hash-based block cache; "almost a free lunch and won't change model outputs" (the doc's words continue past the cut).

**S10 - design/prefix_caching.md, Extra hashes**

> Extra hashes: Other values required to make this block unique, such as LoRA IDs, multi-modality input hashes (see the example below), and cache salts to isolate caches in multi-tenant environments.

-> Establishes: Multi-tenancy hook: cache salts isolate tenants' caches.

### S11 vLLM docs: speculative decoding  [docs/features/speculative_decoding/README.md]

**S11 - Intro**

> This document shows how to use [Speculative Decoding](https://arxiv.org/pdf/2302.01318) with vLLM to reduce inter-token latency under medium-to-low QPS (queries per second), memory-bound workloads.

-> Establishes: When spec decoding helps: medium-to-low QPS, memory-bound.

**S11 - Method selection table (verbatim)**

```
| Method | Low QPS (latency focused) | High QPS (throughput focused) | Notes |
| --- | --- | --- | --- |
| EAGLE | High gain | Medium to high gain | Strong general-purpose model-based method. |
| MTP | High gain | Medium to high gain | Best when the target model has native MTP support. |
| Draft model | High gain | Medium gain | Needs a separate draft model. |
| N-gram | Low to medium gain | Medium gain | Lightweight and easy to enable. |
| Suffix decoding | Low to medium gain | Medium gain | No extra draft model; matches against prior responses too. |
```

-> Establishes: Qualitative: model-based methods best at low QPS; n-gram/suffix need no draft model.

### S12 vLLM docs: benchmarking and metrics  [docs/benchmarking/cli.md, docs/design/metrics.md]

**S12 - benchmarking/cli.md, Understanding the Latency Metrics**

```
- **Time to first token (TTFT)** is the time from sending a request to receiving
  its first streamed output.
- **Inter-token latency (ITL)** records the time between consecutive streamed
  outputs. The reported ITL statistics aggregate these individual gaps across
  all successful requests.
- **Time per output token (TPOT)** is calculated once per request, excluding the
  first token, and then aggregated across requests:

    $$
    \text{TPOT} =
```

-> Establishes: Authoritative definitions of TTFT, ITL, TPOT in vLLM (formula in LaTeX).

**S12 - benchmarking/cli.md**

> In this example, the benchmark observes two 40 ms ITL samples. The three tokens in the second streamed output do not create additional ITL samples, so mean ITL is 40 ms. TPOT is `(180 ms - 100 ms) / (5 - 1) = 20 ms/token`.

-> Establishes: Worked example: speculative decoding makes ITL and TPOT differ (40 ms vs 20 ms).

**S12 - benchmarking/cli.md, vllm bench serve example**

```
vllm bench serve \
  --backend vllm \
  --model NousResearch/Hermes-3-Llama-3.1-8B \
  --endpoint /v1/completions \
  --dataset-name sharegpt \
  --dataset-path <your data path>/ShareGPT_V3_unfiltered_cleaned_split.json \
  --num-prompts 10
```

```

-> Establishes: Real benchmark command (needs a running server and ShareGPT data).

**S12 - benchmarking/cli.md, note**

> Metric terminology is not standardized across benchmarking tools. When comparing results, use the measurement points and formulas rather than the metric names alone. This section explains how we refer to them in vLLM.

-> Establishes: Caution to quote: names differ between tools.

### S13 vLLM docs: disaggregated prefill  [docs/features/disagg_prefill.md]

**S13 - Why disaggregated prefilling?**

> Tuning time-to-first-token (TTFT) and inter-token-latency (ITL) separately**. Disaggregated prefilling put prefill and decode phase of LLM inference inside different vLLM instances.

-> Establishes: Disaggregation puts prefill and decode in different instances so TTFT and ITL can be tuned separately.

**S13 - Note**

> Disaggregated prefill DOES NOT improve throughput.

-> Establishes: vLLM docs: disaggregation is not a throughput feature (experimental).

### S16 Strata README  [https://github.com/niko1221/strata, redirects to Niko1221/Strata]

**S16 - README header**

```
<h3 align="center">Run powerful AI on your own computer.</h3>
<p align="center">Chat, code and work with images, locally.</p>
```

-> Establishes: Actual README tagline is "Run powerful AI on your own computer. Chat, code and work with images, locally." The phrase "big AI models on any consumer hardware" from the chat is not in the README; it is the GitHub repository description (S61, section 7.7). [gloss corrected in the second pass]

**S16 - README, Models (Qwen4-35B-A3B)**

> | Pack | Size | Made for | | --- | --- | --- | | **Strata Compact** | 11.49 GB | 12 GiB graphics card | | **Strata Balanced** | 22.64 GB | 24 GiB graphics card | | **Strata Ultra** | 28.08 GB | 32 GiB graphics card | **Unsloth:** UD-Q4_K_XL, UD-IQ4_XS, UD-IQ3_XXS. Every pack starts on a 6 GiB graphics card or a Mac with 16 GiB, and runs faster with more memory.

-> Establishes: Pack sizes vs GPU memory: 11.49 / 22.64 / 28.08 GB for 12 / 24 / 32 GiB cards. Minimum is a 6 GiB GPU or a 16 GiB Mac.

**S16 - README, Inkling 2 Mini**

> | **Strata** | SQ-20 (19.37 GB), SQ-15 (14.35 GB), SQ-10 (10.47 GB) | | **GSQ-RCO** | IQ3\_S (11.43 GB) | | **Unsloth** | UD-Q4\_K\_XL (17.63 GB) | SQ-20 is made for a 24 GiB graphics card, SQ-15 for 16 GiB and SQ-10 for 12 GiB. A 4 GiB card is enough to start.

-> Establishes: Strata table lists "GSQ-RCO IQ3_S (11.43 GB)" as a provider choice next to Strata packs and Unsloth: this is where the chat's "GSQ and RCO" appears in the Strata README.

**S16 - README, Hardware**

> | **NVIDIA GeForce RTX 20 / 30 / 40 / 50 series** | [NVIDIA setup](docs/INSTALL.md#what-you-need) | | **AMD Radeon RX 7700 / 7800 / 7900, RX 9060 / 9070, AI PRO R9700** | [AMD setup](docs/AMD_HIP.md) | | **AMD Radeon RX 6800 / 6900 · experimental** | [RX 6000 setup](docs/AMD_HIP.md#rdna2-gfx1030) | | **Intel Arc · Linux** | [Intel setup](docs/INTEL_ARC.md) | | **Apple Silicon · M1 or newer** | [Mac setup](docs/MAC.md) | | **AMD Ryzen AI Max · Strix Halo** | [Strix Halo setup](docs/STRIX_HALO.md) | | **NVIDIA DGX Spark · Linux**

-> Establishes: Supported hardware list is GPUs and Apple Silicon only. CPU-only laptops are not listed.

**S16 - README, Terminal install and run (verbatim)**

```
curl -fsSL --connect-timeout 15 --max-time 120 https://github.com/Niko1221/Strata/releases/latest/download/install.sh -o install.sh && sh install.sh
Prefer the terminal? Install Strata, then run **`strata launch`**.
```

-> Establishes: Real commands (not to be run by this research step; the install script is downloaded and executed by the user).

**S16 - README intro**

> Free, open source, and yours to run.** Use Strata on your desktop or with your favorite coding tools. No account needed.

-> Establishes: MIT, free, no account; OpenAI- and Anthropic-compatible APIs (see Tools section).

### S17 Strata docs/HOW_IT_WORKS.md

**S17 - Intro**

> Models like Qwen3.8-Flash-Next normally run on servers with hundreds of gigabytes of graphics memory. Your graphics card has 12-24 GB. Strata makes it fit by **sharing the work across your whole PC

-> Establishes: Strata's approach: split work across GPU, CPU, RAM and SSD.

**S17 - Who does what (verbatim bullets)**

```
- **The model is a team of 24,576 small specialists ("experts"),** and each word it writes needs only 10 of them.
  So it doesn't have to have all of them on the graphics card at once.
- **Your graphics card** does the part of the work needed for every word, and keeps the few thousand experts that
  are asked most often. It keeps learning which ones those are while you use it.
- **Your RAM** holds every expert. When a word needs one the card doesn't have, **your processor** works on it -
  at the same time as the graphics card, so neither waits for the other.
- **Your SSD** holds a big lookup table; the model only reads a few small rows of it per word.

The same in technical terms:
```

-> Establishes: Mixture-of-experts: 24,576 experts, 10 used per token; GPU holds the always-used part and the hottest experts, RAM holds all experts, CPU computes the rest in place.

**S17 - Technical bullets**

> More VRAM matters more than a faster GPU: every extra GB holds ~700 more experts, and every expert on the GPU is one the CPU does not have to compute.

-> Establishes: Design rule: every extra GB of VRAM holds ~700 more experts.

**S17 - Guess, then check**

> **Guess, then check.** A small, fast helper built into the model guesses the next few words, and the big model checks all the guesses in one go. It keeps the ones it agrees with and writes the next word itself - so one step often produces several words. The helper only guesses - the big model decides every word - so you get the same quality answer, 1.6-1.8x sooner.

-> Establishes: Speculative decoding with the model's own multi-token-prediction (MTP) layer; same output, 1.6-1.8x faster per Strata.

**S17 - Guess, then check (technical)**

> the model's own MTP layer drafts up to 3 tokens; one pass over all 48 layers checks them, 2.4-3.2 tokens per pass on average. When the reply repeats the context (code edits, quoted text), **prompt lookup** drafts up to 5 tokens from the earlier copy, but only where its measured acceptance and cost say it pays: code edits 6-11% faster, other text unchanged. The drafts are checked like the MTP's, so the output is the same.

-> Establishes: Mechanics: 2.4-3.2 tokens per verification pass; prompt-lookup drafting for repeated text.

**S17 - Reading long texts**

> **Long texts are read in big pieces** (up to 8,192 tokens - pieces of words - at a time), which is why a long document or code base is read at over 1,000 tokens per second. The experts of the next layer stream to the GPU over PCIe while the current layer's attention runs. After the first message, Strata keeps the conversation and reads only what is new, so follow-ups start in seconds.

-> Establishes: Chunked prefill up to 8,192 tokens; conversation cache for follow-ups.

### S18 Strata docs/DETAILS.md  [engine reference]

**S18 - Speed (measured) setup line**

```
**Measured on:** RTX 5070 12 GB, Ryzen 5 7600 (6 cores), 64 GB DDR5-5200, Windows, Qwen3.8-Flash-Next ISTA-DASLab packs,
engine 0.1.26 with the settings setup writes (`--prefill auto`, 8-bit KV above 4K, KV streaming from 64K). One
code-agent prompt per length, 256 generated tokens, MTP speculative decoding on. "262K" is the full context window (a
```

-> Establishes: Measurement hardware: RTX 5070 12 GB, Ryzen 5 7600, 64 GB DDR5-5200. Not comparable to the reader's laptop.

**S18 - Prompt processing table**

```
| Model | 1K | 4K | 32K | 64K | 128K | 262K |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| **Q2_0** | 536 | 1,299 | 2,171 | 2,126 | 2,107 | 1,304† |
| **IQ2_XS** | 534 | 1,256 | 2,092 | 1,754 | 1,752 | 1,181*† |
| **IQ3_XXS** | 482 | 1,007 | 1,745 | 1,609 | 1,602 | - |
| **IQ3_S** | 427 | 913 | 1,624 | 1,640 | 1,443 | - |
| **Coder** | 656 | 1,583 | 2,177 | 2,236 | 2,208 | 1,034** |
```

-> Establishes: Prefill speed in tokens/s by prompt length.

**S18 - Output (tokens/s) table**

```
### Output (tokens/s)

| Model | 1K | 4K | 32K | 64K | 128K | 262K |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| **Q2_0** | 87.3 | 93.0 | 81.8 | 76.2 | 73.7 | 60.3† |
| **IQ2_XS** | 79.6 | 78.6 | 76.3 | 63.7 | 62.7 | 52.8† |
| **IQ3_XXS** | 61.9 | 61.6 | 58.5 | 57.2 | 49.0 | - |
| **IQ3_S** | 52.4 | 53.3 | 48.3 | 46.3 | 45.5 | - |
| **Coder** | 58.9 | 55.1 | 54.9 | 53.2 | 43.0 | 42.8† |
```

-> Establishes: Decode speed. Decode runs at roughly 45-93 tok/s while prompt processing runs at 536-2,236 tok/s (S18 tables): decode is the memory-bound phase.

**S18 - Notes under tables**

> Time to first token is prompt length divided by prompt speed. With Q2_0 that is about 4 s at 4K, 25 s at 32K, under 2 minutes at 128K and 4.5 minutes at 262K.

-> Establishes: Strata's definition of TTFT for a single request, with worked numbers.

**S18 - Notes under tables**

> Output speed depends on the text. Speculative decoding runs faster when more drafted tokens are accepted, so a different answer to the same prompt moves it by several percent.

-> Establishes: Acceptance rate makes tokens/s content-dependent.

**S18 - KV cache options table**

```
| `--kv int8` (default) | 8-bit KV cache. |
| `--kv q4_0` | Half the KV memory with a Hadamard rotation before 4-bit rounding. About 4% faster at 128K, measurably less precise on long documents (perplexity +8-12%; needle tests still pass). Setup asks above 8K context. |
| `--kv k8v4` | Keys at 8 bits, values as rotated 4-bit: 23% less KV memory than 8-bit, so more experts fit in VRAM. More precise than `q4_0` on long documents. Prompts are 2-5% slower. |
| `--kv-streaming on\|off\|auto` | Keeps the context's KV cache in RAM and only the part attention reads in VRAM (`--kv-resident 32768`), so more experts fit on the GPU. Costs about 13.7 KB of RAM per context token (1.7 GB at 128K). Setup turns it on from 64K when the RAM has room; `on` overrides the RAM test with a note. Never under WSL. |
```

-> Establishes: KV-cache quantization options with measured trade-offs (perplexity +8-12% for q4_0 at long context).

**S18 - Draft layer**

> Use the model's MTP draft layer (setup passes it). The server also runs without it: drafts then come from the suffix and prompt-lookup drafter only, every token is still verified

-> Establishes: Drafting is optional; verification keeps output exact.

### S19 Strata docs/BATCHING.md

**S19 - Intro**

> By default Strata serves **one request at a time**: the others wait in the server's queue. With `"parallel": N` (the engine's `--batch N`, also spelled `--slots N`) the engine keeps up to N conversations open and decodes them **together**: every verify window then carries one token of each conversation, so the dense weights, the shared expert, the head and every routed expert two conversations share are read once per window for all of them.

-> Establishes: Strata is the thing in the chat that really is single-stream by default; batch slots are opt-in. It also shows the batching principle in one sentence: weights are read once per step for all conversations.

### S20 Strata paper (docs/paper/Strata-Paper.pdf, 8 pp., September 2026)  [papers/strata-paper.pdf]

**S20 - Abstract** [pdf page 1]

> Qwen3.8-Flash-Next is a 125-billion-parameter mixture-of-experts model that activates only 6 billion parameters per token[1–3]. Its smallest good-quality quantization is a 66 GB file[4], five and a half times the memory of a 12 GB graphics card. Strata is an inference engine written for this one model: it keeps the small, always-used part of the network on the GPU, keeps all 24,576 experts in system RAM, computes the experts the GPU does not hold on the CPU in the same instant, and uses the model's own multi-token-prediction layer to verify several tokens per pass. On an RTX 5070 (12 GB), a Ryzen 5 7600 and 64 GB of DDR5, it generates 95 tokens per second at a 4K context with the 2-bit Q2_0 file

-> Establishes: Strata is an engine written for ONE model (Qwen3.8-Flash-Next, 125B total / 6B active), on 12 GB GPU + 64 GB RAM.

**S20 - Sec 1** [pdf page 1]

> A large language model produces text one token (roughly one word piece) at a time, and for every token the hardware has to read the model's weights that the token uses. On a normal PC the fastest memory is the graphics card's VRAM (hundreds of GB/s), the next is system RAM (tens of GB/s) and the slowest is the SSD. A 66 GB model cannot live in a 12 GB card. The usual answer, running the rest from system RAM on the CPU with a general-purpose engine such as llama.cpp[9], works but leaves most of the machine idle most of the time. Strata's answer is to specialize: to write the engine around the exact shape of this model and this kind of PC, so that the GPU, the CPU, the RAM and the PCIe link are all busy with the work each is best at, at the same time.

-> Establishes: The problem statement and the claim that llama.cpp-style offload "leaves most of the machine idle". This is Strata's own claim; no head-to-head llama.cpp number was located (see Not confirmed).

**S20 - Sec 3.2** [pdf page 2]

> For every layer the GPU runs the mixer and the router and writes the ten chosen expert ids into a small block of pinned host memory (a “doorbell”). The CPU, which spins on that doorbell instead of waiting on the driver, immediately splits the experts: the ones already in the VRAM cache go to the GPU, a share of the others is copied to the GPU over PCIe by its copy engine while everything else runs (55% of the misses for the i-quant files, 20% for Q2_0, whose CPU needs the RAM bandwidth itself), and the rest are computed by the CPU's cores next to the RAM. The CPU writes its results back into mapped memory, the GPU adds everything up, and the next layer starts. The whole 48-layer pass is one captured CUDA graph per window size

-> Establishes: Per-layer GPU/CPU/PCIe co-execution; whole 48-layer pass as one CUDA graph (not a megakernel).

**S20 - Sec 3.3** [pdf page 3]

> Reading 3.5 GB of dense weights for every single token is the GPU's main cost, and it barely grows when four tokens are processed together. Qwen3.8-Flash-Next ships a one-layer multi-token-prediction (MTP) head[1, 12] that guesses the next tokens cheaply. The GGUF files do not include it, so Strata fetches only its tensors (5 GB) from the original BF16 checkpoint[3] and keeps it in VRAM with its experts in 2-bit form and a reduced output head over 40,525 likely tokens[7, 8]. Each round, the last accepted token and up to three drafts go through all 48 layers as one verify window; the engine keeps every draft the full model agrees with and one more token from the model itself[11]. A draft only enters the window while the MTP layer is at least 50% confident. The result is exact: the text is identical, token for token, to plain greedy decoding

-> Establishes: Why speculation works (weight reads dominate and barely grow with 4 tokens per pass) and the exactness claim.

### S21 MiniMax homepage  [https://www.minimax.io/, fetched 2026-12-10]

**S21 - Hero text (page text, fetched HTML)**

> 2.74T total parameters | 66B active parameters | 1M context window Scaling Model Intelligence Under Compute Constraints

-> Establishes: Homepage headline spec for the featured model (MiniMax M4): 2.74T total / 66B active / 1M context. Total vs active parameters = mixture-of-experts framing. The page does not say M4 is open-weight; the one phrase "An open-weight multimodal model" sits beside the H3 family.

**S21 - Model list**

> MiniMax Research LLM MiniMax M4 MiniMax M3.1 Flash MiniMax M3 Multimodal MiniMax H3 MiniMax H3 Image MiniMax Speech 2.8

-> Establishes: Current model names on the homepage (M4, M3.1 Flash, M3, H3, H3 Image, Speech 2.8).

### S22 MiniMax API pricing  [https://platform.minimax.io/docs/guides/pricing-paygo]

**S22 - LLM price table (page text, lines 20-25)**

```
Recharge NowModelInput$ / M tokensOutput$ / M tokensPrompt caching Read$ / M tokens
MiniMax-M4$0.80$3.10$0.05
MiniMax-M4$0.80$3.10$0.05
MiniMax-M3.1-Flash$0.15$0.60$0.015
Token to English word ratio (estimate): approximately 750 English words consume 1000 tokens
```

-> Establishes: A real SaaS price sheet: per million tokens, input vs output priced differently, a third price for prompt-cache reads (M4: $0.80 in, $3.10 out, $0.05 cache read per M tokens; M3.1-Flash $0.15/$0.60/$0.015). 750 English words ~ 1000 tokens (MiniMax's estimate). Use to teach "cost per million tokens" from the buyer's side.

**S22 - Priority tier**

```
* Priority provides priority admission for faster response times and improved request reliability. Set service_tier to priority to enable it. Pricing is 1.5x standard.
```

-> Establishes: Tiered service: priority = 1.5x standard.

### S23-S25 "places to follow"

**S23 - huggingface.co/models (page text)**

> Models 3,314,108 div]:translate-x-2 peer-focus-visible:ring-3 cursor-pointer ring-gray-400 hover:bg-gray-400 peer-focus-visible:ring-offset-1 shrink-0 items-center rounded-full bg-gray-300 px-0.5 py-1 shadow-inner transition-all dark:bg-gray-600"> Base only Inference Available Inference Add filters Sort: Trending

-> Establishes: Hub model count on 2026-12-10 and the existence of a "Sort: Trending" view.

**S23 - filters**

> Apps vLLM llama.cpp MLX LM LM Studio Ollama Jan Llama Draw Things DiffusionBee + 9 + 11

-> Establishes: The hub lets you filter by the apps that can run a model (vLLM, llama.cpp, Ollama...), i.e. the hardware/runtime fit.

**S24 ModelScope** (https://www.modelscope.ai/models; second pass: the listing was retrieved through the site's JSON API, see S59 in section 7.7): HTTP 200 but the page is a JavaScript shell; the extracted text is only the title `Models - ModelScope` and the meta description "Browse open-source models on ModelScope, filterable by task, framework and language." No model list retrieved. The site's /docs returned 5 KB of shell. No claims made from it.

**S25 r/LocalLLaMA** (https://www.reddit.com/r/LocalLLaMA/): the HTML retrieved was a bare stub; `about.json` returned "Your request has been blocked due to a network policy." No content retrieved (second pass: old.reddit.com HTML and RSS also returned HTTP 403). Logged in MISSING.md.

**S7c - docs/design/paged_attention.md, header warning**

> This is a historical document based on the [original paper for vLLM](https://arxiv.org/abs/2309.06180). It no longer describes the code used in vLLM today.

-> Establishes: vLLM's own warning: the kernel walk-through there is historical. Chapters should present PagedAttention from S8 as the idea and not as a description of current vLLM kernels.

### S26 Hazy Research, "Look Ma, No Bubbles! Designing a Low-Latency Megakernel for Llama-1B", 2025-05-27  [https://hazyresearch.stanford.edu/blog/2025-05-27-no-bubbles]

**S26 - Intro**

> It turns out that popular LLM inference engines – vLLM and SGLang – are only able to use at most 50% of available GPU bandwidth when running this workload on an H100. The root of the problem, which we'll describe more below, is that existing systems break down a model forward pass into around a hundred separate kernels that each implement a few operations (e.g. RMS norm, attention, an MLP layer + activation, rotary).

-> Establishes: The central diagnosis: ~100 kernels per forward pass, each with setup/teardown; vLLM and SGLang reach at most 50% of H100 bandwidth in this single-sequence workload.

**S26 - Intro**

> In this post, we show how we can bypass this problem by merging the entire Llama-1B forward pass into a single "megakernel" that eliminates kernel boundaries altogether. Doing this achieves brr – on an H100, we use 78% of memory bandwidth and outperform existing systems by over 1.5x.

-> Establishes: Result: one megakernel, 78% memory bandwidth on H100, >1.5x faster than existing systems.

**S26 - Separate Kernels Kill the Vibe (stragglers)**

> First: GPU kernels are launched with a strict ordering, so that a thread block in one kernel can't start until all thread blocks in previous kernels have completely finished. Consequently, every time we start a kernel, we have to wait for all the straggler thread blocks from the prior one to finish. For example, if a kernel runs 512 thread blocks (like our Llama-1B down projection), but we only have 148 streaming multiprocessors (like on a B200), we end up with 80 empty SM's at the end.

-> Establishes: Mechanism 1: kernel boundaries make every kernel wait for the previous one's stragglers.

**S26 - (launch cost)**

> Second, as we've previously highlighted, each kernel launch and teardown incurs costs. In principle, NVIDIA's CUDA graphs can help hide costs, but by our measurements they still leave a lot on the table. For a simple dummy kernel (which dumps a start time, sleeps, and dumps an end time) on an H100, we find that running on a CUDA stream incurs a launch cost of about 2.1 microseconds, and with CUDA graphs the launch cost only decreases to around 1.3 microseconds – time spent with the GPU doing no useful work! We'd like to have the GPU spend all of its time doing useful work.

-> Establishes: Measured: ~2.1 microseconds launch on a CUDA stream, ~1.3 microseconds with CUDA graphs (dummy kernel, H100).

**S26 - (memory latency, PDL)**

> Finally, even after we start the next kernel, we still have to wait to load weights and activations before any compute can start. These latencies leave the GPU sitting idle for thousands of cycles! Ideally, we'd start loading the next weights while the previous computations and stores are happening. NVIDIA has also built a mechanism for this called Programmatic Dependent Launch (PDL), which allows the next kernel to start preparing while the previous kernel is running, but we found it still introduces unnecessary stalls because the PDL synchronization mechanism (cudaGridDependencySynchronize) is very coarse.

-> Establishes: Mechanism 3: weight/activation load latency after each kernel start; Programmatic Dependent Launch (PDL) only partially fixes it.

**S26 - (roofline arithmetic, verbatim)**

> To illustrate the magnitude of the problem: for single-sequence generation in 16-bit precision on a single H100, the memory limit is 3.35TB/s / 2.48GB = ~1350 forward passes per second. But with 7 kernel launches per layer, and 16 layers, even with an optimistic 5 us of stalling per kernel (counting stragglers, kernel launch, and memory latencies), generation would run at just ~770 forward passes per second.

-> Establishes: Worked bandwidth-bound bound: 3.35 TB/s / 2.48 GB = ~1350 forward passes/s; with 7 launches x 16 layers x 5 us stalls only ~770/s.

**S26 - Issue 1/3**

> Our approach is built on an on-GPU interpreter – essentially a more sophisticated version of our infrastructure underlying ThunderMLA. Our interpreter is designed such that each streaming multiprocessor (SM) within the GPU receives a sequence of instructions (each implemented using the same CUDA template) and executes them. We schedule each SM's instruction sequence ahead of time on the Python side, and notably we can reuse each schedule for hundreds of forward passes!

-> Establishes: Architecture: an on-GPU interpreter; each SM gets an instruction sequence scheduled ahead of time in Python.

**S26 - Issue 1/3 (instruction set start)**

> For our end-to-end Llama forwards pass megakernel, we define the following set of instructions: A fused RMS norm & QKV & RoPE instruction.

-> Establishes: The megakernel instruction set begins with a fused RMSNorm+QKV+RoPE instruction (list continues: attention, attention reduction, O-proj+residual, RMSNorm+up-gate+SiLU, down-proj+residual, RMSNorm+LM head).

**S26 - Issue 2/3**

> We accomplish this by paging shared memory. We first divide the first 213kB of shared memory on an H100 into 13 16KiB pages, and use remaining shared memory for special purposes, like storing instruction parameters. To use one of these pages, instructions have to explicitly request and release them from the interpreter.

-> Establishes: Shared memory paging: first 213 kB of H100 shared memory split into 13 pages of 16 KiB, requested/released by instructions.

**S26 - Issue 3/3**

> We accomplish this with a simple counter system. Before the megakernel launches, we initialize an array of counters (i.e. integers) in GPU global memory with a starting value of zero. Whenever an instruction completes, it increments one of these counters. Similarly, whenever a new instruction starts, it must wait for some of these counters to reach a target value, indicating that all of its dependencies have finished.

-> Establishes: Synchronisation without kernel boundaries: global-memory counters, increment on completion, wait to reach target before start.

**S26 - Putting it all together**

> To our knowledge, our H100 megakernel represents the first time anyone has run the forward pass for a 16-bit 1B+ parameter language model in under one millisecond on a GPU. Our B200 implementation pushes this even further to under 680 microseconds per forward pass!

-> Establishes: Claim: <1 ms per Llama-1B forward pass on H100; under 680 microseconds on B200.

**S26 - Putting it all together**

> On an H100, our megakernel runs almost 2.5x faster than vLLM and over 1.5x faster than SGLang. On a B200, the gap with vLLM rises to over 3.5x, and we remain more than 1.5x faster than SGLang, too.

-> Establishes: Headline numbers: H100 ~2.5x vs vLLM, >1.5x vs SGLang; B200 >3.5x vs vLLM. The bar-chart values are an image; the second pass read them off the chart (S52, section 7.3: H100 about 480 / 690 / 1,010 forward passes/s for vLLM / SGLang / megakernel). [gloss corrected in the second pass]

**S26 - B200 breakdown (verbatim, continuous)**

> A breakdown of the runtime of our current B200 forward pass (total runtime 600 microseconds): 250 microseconds are spent storing activations, awaiting consistency, and loading them. This is about 20% higher than a simple model would suggest: since each instruction has a dependence on the last one, we need to pay two load latencies (check ready, and then load activations) and two store latencies (store activations, then mark ready) per instruction. Using ~500 nanoseconds latency per load / store, this would impose about 200 microseconds of overhead. (We suspect some of the remaining 50 microseconds comes from time spent processing atomics in global memory.) 200 microseconds are spent actually running RMS norm and matrix-vector computations. 95% of this portion is devoted to matrix-vector. On Blackwell, we find that using the tensor cores is marginally helpful for this; on Hopper, we find it better to simply run on the CUDA cores. This difference comes from the fact that both GPUs have relatively similar CUDA core performance, but Blackwell tensor cores are much faster. 30 microseconds are spent awaiting weights from global memory (pipelining works!) Of these, 40% are spent in the LM head, which is the best-pipelined part of the whole megakernel due to its homogeneity and huge size. 40 microseconds are spent on low-level synchronization overhead across warps. A key issue here is that CUDA's asynchronous barriers are relatively slow, even when they're already in the "pass" state, requiring about 60 nanoseconds each time.

-> Establishes: Where the remaining time goes: 250 us activations/consistency, 200 us compute, 30 us weight waits, 40 us warp sync; the fifth item, 80 us of setup, is quoted in S26b (section 7.3).

**S26 - Cinematic Universe**

> In this blog, we focus narrowly on designing a megakernel for low-latency, batch-size one LLM inference. However, we believe that the ability to more precisely control GPU execution with megakernels can more generally be applied to accelerate a much broader set of AI workloads.

-> Establishes: Scope limit: batch size one, low latency. Not a recipe for high-throughput multi-tenant serving.

### S27 HazyResearch/Megakernels repo README  [raw.githubusercontent.com/HazyResearch/Megakernels/main/README.md]

**S27 - README, install + demo (verbatim)**

```
# Megakernels!

## Installation

Clone this repo and run:

```bash
git submodule update --init --recursive
pip install uv
uv pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu128
uv pip install -e .
```

## Low-Latency Llama Demo

First, to compile the megakernel, run:

```bash

# from the repo root
export THUNDERKITTENS_ROOT=$(pwd)/ThunderKittens
export MEGAKERNELS_ROOT=$(pwd)
export PYTHON_VERSION=3.12 # adjust if yours is different
export GPU=H100 # options are {H100, B200}, else defaults to B200
cd demos/low-latency-llama
make

```

To start an interactive chat session with the model, run:

```bash

# from the repo root
python megakernels/scripts/llama_repl.py

```

To benchmark the megakernel, run:

```bash

# from the repo root
python megakernels/scripts/generate.py mode=mk prompt="tell me a funny joke about cookies" ntok=100

```
```

-> Establishes: Entire README: install with uv and the cu128 PyTorch index; `export GPU=H100` (options H100, B200; else defaults to B200); `make` in demos/low-latency-llama; `python megakernels/scripts/llama_repl.py`; benchmark `python megakernels/scripts/generate.py mode=mk prompt=... ntok=100`.

### S28 ThunderKittens README  [HazyResearch/ThunderKittens]

**S28 - Intro**

> **ThunderKittens** is a framework to make it easy to write fast deep learning kernels in CUDA. It is built around three key principles: 1. **Simplicity**. ThunderKittens is stupidly simple to write. 2. **Extensibility**. ThunderKittens is natively embedded into CUDA, so that if you need more than ThunderKittens can offer, it won’t get in your way of building it yourself. 3. **Speed**. Kernels written in ThunderKittens should be at least as fast as those written from scratch

-> Establishes: The tile-primitive CUDA framework the megakernel is built on.

**S28 - Overview**

> Tensor cores. ThunderKittens can call fast tensor core functions, including asynchronous WGMMA calls on H100 GPUs and TCGEN05 calls on B200 GPUs.

-> Establishes: ThunderKittens wraps WGMMA (Hopper) and TCGEN05 (Blackwell) tensor-core instructions - these are PTX-level instructions (see S31).

**S28 - Links**

> [Look Ma, No Bubbles! Designing a Low-Latency Megakernel for Llama-1B, May 2025](https://hazyresearch.stanford.edu/blog/2025-05-27-no-bubbles)

-> Establishes: The ThunderKittens README itself points to the megakernel blog.

### S29 Mirage README, MPK branch pointer  [mirage-project/mirage]

**S29 - README news**

> We released [Mirage Persistent Kernel (MPK)](https://github.com/mirage-project/mirage/tree/mpk

-> Establishes: MPK ships on the `mpk` branch.

**S29 - Quickstart commands (verbatim)**

```
git clone --recursive --branch mpk https://www.github.com/mirage-project/mirage
cd mirage
pip install -e . -v
export MIRAGE_HOME=$(pwd)
...
python demo/qwen3/demo.py
python demo/qwen3/demo.py --use-mirage
```

-> Establishes: Real commands: build from source on the mpk branch, run the Qwen3-8B demo with native Triton+FlashInfer kernels, then with `--use-mirage`.

### S30 MPK paper, arXiv 2512.22219v2  [papers/mpk-2512.22219.pdf]

**S30 - Abstract** [pdf page 1]

> We introduce Mirage Persistent Kernel (MPK), the first compiler and runtime system that automatically transforms multiGPU model inference into a single high-performance megakernel. MPK introduces an SM-level graph representation that captures data dependencies at the granularity of individual streaming multiprocessors (SMs), enabling cross-operator software pipelining, fine-grained overlap of computation and communication, and other optimizations that are infeasible under the conventional kernel-per-operator execution model. The MPK compiler lowers tensor programs into optimized SM-level task graphs and generates fast CUDA implementations for each task, while the MPK in-kernel parallel runtime executes these tasks within a single persistent mega-kernel using decentralized scheduling across SMs. Together, these components provide end-to-end kernel fusion with minimal developer effort, while preserving the flexibility of existing programming models. Our evaluation shows that MPK significantly outperforms existing kernel-per-operator LLM serving systems, achieving up to 1.7× lower end-to-end inference latency

-> Establishes: Compiler + runtime that turns multi-GPU model inference into one megakernel; up to 1.7x lower latency.

**S30 - Sec 1** [pdf page 2]

> Mega-kernels address the limitations of kernel-per-operator execution in several ways. First, they eliminate repeated kernel launch overhead by replacing many operator-level launches with a single kernel invocation. Second, by fusing all operators into one kernel, they enable cross-operator software pipelining, allowing data for the next operator to be prefetched while computation for the current operator is still in progress. Third, they support fine-grained overlap of computation and inter-GPU communication, enabling concurrent execution that more effectively hides communication latency.

-> Establishes: Three benefits: no repeated launches, cross-operator software pipelining, compute/communication overlap.

**S30 - Sec 1** [pdf page 1]

> First, modern GPUs impose an implicit kernel barrier between consecutive launches on the same stream to ensure that all threads from the previous kernel complete before any thread from the next kernel begins. While this mechanism correctly enforces data dependencies, it prevents crossoperator software pipelining and forces dependent operators to execute strictly sequentially. NVIDIA recently introduced programmatic dependent launch (PDL) [11], which allows partial overlap between kernels on the same stream. However, adopting PDL requires significant engineering effort

-> Establishes: The implicit kernel barrier and PDL.

**S30 - Sec 1** [pdf page 1]

> Finally, kernel-per-operator execution may require launching hundreds to thousands of kernels for each inference iteration. To reduce launch overhead, current systems rely heavily on CUDA Graphs, which capture a sequence of GPU operations and replay them with low overhead. However, CUDA Graphs are largely static: any changes to control flow, tensor shapes, or data dependencies require re-instantiating or modifying the captured graph, limiting their flexibility for the dynamic workloads commonly seen in model inference.

-> Establishes: CUDA Graphs help launch overhead but are largely static.

**S30 - Sec 6.2** [pdf page 10]

> For single-batch inference, MPK improves serving performance by 1.0–1.7× across models and hardware. The improvements are most significant for smaller models and newer GPU generations. This trend is expected because three overheads become more significant as the amount of computation per token decreases and GPU hardware becomes faster: (1) kernelper-operator approaches incur kernel-switch overheads, even when using CUDA Graphs; (2) kernel boundaries introduce pipeline bubbles and prevent cross-task pipelining (Figure 2); and (3) SGLang and vLLM perform page allocation and request scheduling on the CPU, adding CPU–GPU synchronization delays. § 6.6 quantifies the impact of these optimizations. These results show that MPK is well-suited for latencysensitive serving scenarios, such as single-batch decoding, where reducing per-token latency is critical. For example, on Qwen3-8B running on an A100 GPU, MPK reduces pertoken decoding latency from 14.5 ms, achieved by highly optimized systems such as vLLM and SGLang, to 12.5 ms.

-> Establishes: Quantified: 1.0-1.7x; Qwen3-8B on A100 14.5 ms -> 12.5 ms per token vs vLLM/SGLang. Gains largest for small models and newer GPUs.

**S30 - Sec 6.1 (dynamism)** [pdf page 10]

> we extend the system with mechanisms required for LLM serving, including continuous batching [44] and paged attention [27]. When processing the start event of a tGraph, the scheduler prepares a new decoding iteration by (1) removing completed requests from the previous iteration, (2) admitting newly arrived requests, and (3) updating per-request KV-cache metadata. This logic executes as a single task, and the KV-cache metadata is stored in device memory for direct access by attention tasks. To handle the dynamic batch sizes intrinsic to LLM serving, MPK generates multiple tGraphs specialized for representative batch sizes, using powers of two up to the maximum batch size. At runtime, the scheduler selects the appropriate tGraph based on the current batch size.

-> Establishes: Megakernels need extra machinery for serving: continuous batching and paged attention, with one task graph per power-of-two batch size.

### S31 NVIDIA PTX ISA 9.5  [https://docs.nvidia.com/cuda/parallel-thread-execution/index.html, fetched 2026-12-10]

**S31 - 1. Introduction**

> This document describes PTX, a low-level parallel thread execution virtual machine and instruction set architecture (ISA). PTX exposes the GPU as a data-parallel computing device.

-> Establishes: Definition: PTX is a virtual machine and ISA.

**S31 - 1.1**

> PTX defines a virtual machine and ISA for general purpose parallel thread execution. PTX programs are translated at install time to the target hardware instruction set. The PTX-to-GPU translator and driver enable NVIDIA GPUs to be used as programmable parallel computers.

-> Establishes: PTX is translated to the target hardware instruction set; "install time" is the doc's phrase (the nvcc doc, S32, adds JIT at load time).

**S31 - 1.2 Goals of PTX**

> High level language compilers for languages such as CUDA and C/C++ generate PTX instructions, which are optimized for and translated to native target-architecture instructions.

-> Establishes: CUDA/C++ compilers emit PTX, which is then translated to native instructions.

**S31 - 1.2 Goals of PTX**

> Provide a stable ISA that spans multiple GPU generations. Achieve performance in compiled applications comparable to native GPU performance. Provide a machine-independent ISA for C/C++ and other compilers to target. Provide a code distribution ISA for application and middleware developers. Provide a common source-level ISA for optimizing code generators and translators, which map PTX to specific target machines. Facilitate hand-coding of libraries, performance kernels, and architecture tests.

-> Establishes: Design goals, including that PTX is meant to allow hand-coding of performance kernels.

**S31 - 4.1 Source Format**

> Each PTX module must begin with a .version directive specifying the PTX language version, followed by a .target directive specifying the target architecture assumed.

-> Establishes: Every PTX file starts with `.version` and `.target`.

**S31 - 4.1 Source Format**

> The ptxas optimizing backend compiler optimizes and assembles PTX source modules to produce corresponding binary object files.

-> Establishes: `ptxas` is the PTX -> binary assembler/optimizer.

**S31 - 4.3 Statements**

> A PTX statement is either a directive or an instruction. Statements begin with an optional label and end with a semicolon.

-> Establishes: Syntax basics.

**S31 - Examples in the PTX doc (verbatim lines; instruction syntax)**

```
        .reg     .b32 r1, r2;
        .global  .f32  array[N];
...
ld.global.v4.f32  {a,b,c,d}, [addr+16];
ld.global.v2.u32  V2, [addr+8];
...
@p    add.s32      j, j, 1;    // if i < n, add 1 to j
```

-> Establishes: Register declarations (`.reg`), memory state spaces (`.global`, `ld.global`), vector loads, and predication (`@p`) as they appear in the spec.

**S31 - 9.7.17 wgmma**

> The warpgroup level matrix multiply and accumulate operation has either of the following forms, where matrix D is called accumulator: D = A * B + D D = A * B, where the input from accumulator D is disabled. The wgmma instructions perform warpgroup level matrix multiply-and-accumulate operation by having all threads in a warpgroup collectively perform the following actions: Load matrices A, B and D into registers or into shared memory. Perform the following fence operations: wgmma.fence operations to indicate that the register/shared-memory across the warpgroup have been written into. fence.proxy.async operation to make the generic proxy operations visible to the async proxy. Issue the asynchronous matrix multiply and accumulate operations using the wgmma.mma_async operation on the input matrices. The wgmma.mma_async operation is performed in the async proxy. Create a wgmma-group and commit all the prior outstanding wgmma.mma_async operations into the group, by using wgmma.commit_group operation. Wait for the completion of the required wgmma-group. Once the wgmma-group completes

-> Establishes: Sequence of the Hopper-era asynchronous tensor-core matmul: fences, `wgmma.mma_async`, commit group, wait.

**S31 - 9.7.17.1**

> A warpgroup is a set of four contiguous warps such that the warp-rank of the first warp is a multiple of 4.

-> Establishes: Definition of warpgroup.

**S34 - Inline PTX Assembly in CUDA 13.5, 1.1**

> Assembler statements, asm(), provide a way to insert arbitrary PTX code into your CUDA program. A simple example is: asm("membar.gl;");

-> Establishes: CUDA C++ can embed PTX with `asm()`.

**S34 - 1.1.1 Parameters**

> asm("add.s32 %0, %1, %2;" : "=r"(i) : "r"(j), "r"(k)); Each %n in the template string is an index into the following list of operands, in text order. So %0 refers to the first operand, %1 to the second operand, and so on. Since the output operands are always listed ahead of the input operands, they are assigned the smallest indices. This example is conceptually equivalent to the following: add.s32 i, j, k;

-> Establishes: Operand syntax; `%0` is the first operand, outputs first. The doc then shows the compiler's output: ld.s32, add.s32, st.s32.

### S32 NVIDIA CUDA Compiler Driver NVCC  [https://docs.nvidia.com/cuda/cuda-compiler-driver-nvcc/index.html]

**S32 - 5.3**

> This situation is different for GPUs, because NVIDIA cannot guarantee binary compatibility without sacrificing regular opportunities for GPU improvements. Rather, as is already conventional in the graphics programming domain, nvcc relies on a two stage compilation model for ensuring application compatibility with future GPU generations.

-> Establishes: Why PTX exists at all: no binary compatibility across GPU generations; two-stage compilation.

**S32 - 5.4 Virtual Architectures**

> GPU compilation is performed via an intermediate representation, PTX, which can be considered as assembly for a virtual GPU architecture. Contrary to an actual graphics processor, such a virtual GPU is defined entirely by the set of capabilities, or features, that it provides to the application. In particular, a virtual GPU architecture provides a (largely) generic instruction set, and binary instruction encoding is a non-issue because PTX programs are always represented in text format.

-> Establishes: PTX is "assembly for a virtual GPU architecture", always text.

**S32 - 5.4**

> Hence, a nvcc compilation command always uses two architectures: a virtual intermediate architecture, plus a real GPU architecture to specify the intended processor to execute on. For such an nvcc command to be valid, the real architecture must be an implementation of the virtual architecture. This is further explained below. The chosen virtual architecture is more of a statement on the GPU capabilities that the application requires: using a smaller virtual architecture still allows a wider range of actual architectures for the second nvcc stage.

-> Establishes: Virtual (compute_XX) vs real (sm_XX) architecture.

**S32 - 5.6.1 JIT**

> By specifying a virtual code architecture instead of a real GPU, nvcc postpones the assembly of PTX code until application runtime, at which time the target GPU is exactly known. For instance, the command below allows generation of exactly matching GPU binary code, when the application is launched on an sm_90 or later architecture. nvcc x.cu --gpu-architecture=compute_90 --gpu-code=compute_90

-> Establishes: JIT: PTX is assembled by the driver at run time for the actual GPU.

**S32 - 5.6.2 Fatbinaries**

> nvcc x.cu --gpu-architecture=compute_80 --gpu-code=compute_80,sm_86,sm_89 This command generates exact code for two architectures, plus PTX code for use by JIT in case a next-generation GPU is encountered. nvcc organizes its device code in fatbinaries, which are able to hold multiple translations of the same GPU source code. At runtime, the CUDA driver will select the most appropriate translation when the device function is launched.

-> Establishes: A fatbinary can hold SASS for several GPUs plus PTX for future ones.

**S32 - 4.2.2.10**

> Compile all .cu input files to device-only .ptx files. Note that when the input is a CUDA source file, the Tile code will not be part of the PTX. nvcc discards the host code for each .cu input file with this option. Default Output File Name The source file name extension is replaced by .ptx to create the default output file name. For example, the default output file name for x.cu is x.ptx.

-> Establishes: `nvcc --ptx x.cu` writes x.ptx (device code only).

**S32 - 4.2.8.2**

> Interleave source in PTX. May only be used in conjunction with --device-debug or --generate-line-info.

-> Establishes: `-src-in-ptx` (with `--device-debug` or `--generate-line-info`) interleaves source lines in PTX: the way to read PTX next to the C++ it came from.

**S32 - 4.2.4.4**

> Specify options directly to ptxas, the PTX optimizing assembler.

-> Establishes: `-Xptxas` passes options to ptxas. The ptxas options themselves (`--verbose`, `--warn-on-spills`) and a sample of the statistics are quoted in S32c, section 7.2.

### S33 NVIDIA CUDA Binary Utilities  [https://docs.nvidia.com/cuda/cuda-binary-utilities/index.html]

**S33 - 1.1**

> A CUDA binary (also referred to as cubin) file is an ELF-formatted file which consists of CUDA executable code sections as well as other sections containing symbols, relocators, debug info, etc. By default, the CUDA compiler driver nvcc embeds cubin files into the host executable file. But they can also be generated separately by using the “-cubin” option of nvcc. cubin files are loaded at run time by the CUDA driver API.

-> Establishes: Definition of cubin; embedded in host executables by nvcc.

**S33 - 1.2**

> CUDA provides two binary utilities for examining and disassembling cubin files and host executables: cuobjdump and nvdisasm. Basically, cuobjdump accepts both cubin files and host binaries while nvdisasm only accepts cubin files; but nvdisasm provides richer output options.

-> Establishes: cuobjdump vs nvdisasm.

**S33 - 2.1.1 commands (verbatim)**

```
cuobjdump -sass <input file>
cuobjdump -ptx <host binary>
$ cuobjdump -ptx -sass add.o
Fatbin elf code:
================
arch = sm_100
code version = [1,8]
host = linux
compile_size = 64bit
     code for sm_100
     .target sm_100
             Function : _Z3addPfS_S_
     .headerflags    @"EF_CUDA_SM100 EF_CUDA_VIRTUAL_SM(EF_CUDA_SM100)"
     /*0000*/                   LDC R1, c[0x0][0x37c] ;       /* 0x0000df00ff017b82 */
                                                              /* 0x000fe20000000800 */
     /*0010*/                   S2R R9, SR_TID.X ;            /* 0x0000000000097919 */
                                                              /* 0x000e2e0000002100 */
     /*0020*/                   S2UR UR6, SR_CTAID.X ;        /* 0x00000000000679c3 */
[... sample continues in the source; truncated here by the extractor]
```

-> Establishes: `-sass` shows native GPU assembly (SASS); `-ptx` extracts PTX text from a host binary. The sample output shows real SASS (`LDC`, `S2R`, `IMAD`...) beside PTX `.target sm_100`.

**S33 - 2.1.1**

> For a list of CUDA assembly instruction set of each GPU architecture, see Instruction Set Reference.

-> Establishes: SASS opcodes are documented in the Instruction Set Reference, which is section 4 of this same page and is in the local copy (S33c, section 7.2). [gloss corrected in the second pass; the first pass wrongly said it was not fetched]

### S35 FlashAttention, arXiv 2205.14135  [papers/flashattention-2205.14135.pdf]

**S35 - Abstract** [pdf page 1]

> We argue that a missing principle is making attention algorithms IOaware—accounting for reads and writes between levels of GPU memory. We propose FlashAttention, an IO-aware exact attention algorithm that uses tiling to reduce the number of memory reads/writes between GPU high bandwidth memory (HBM) and GPU on-chip SRAM.

-> Establishes: Attention is bound by memory traffic between HBM and on-chip SRAM; tiling reduces it, results are exact.

**S35 - Sec 1** [pdf page 2]

> GPUs, compute speed has out-paced memory speed [61, 62, 63], and most operations in Transformers are bottlenecked by memory accesses [43].

-> Establishes: Memory-bound claim for transformer ops.

### S36 Speculative decoding (Leviathan et al.), arXiv 2211.17192  [papers/specdec-leviathan-2211.17192.pdf]

**S36 - Sec 1** [pdf page 1]

> We additionally observe that inference from large models is often not bottlenecked on arithmetic operations, but rather on memory bandwidth and communication, so additional computation resources might be available. Therefore we suggest increasing concurrency as a complementary approach to using an adaptive amount of computation. Specifically, we are able to accelerate inference with

-> Establishes: Premise: decoding is memory-bandwidth bound, so spare compute exists.

**S36 - Sec 1** [pdf page 2]

> accepting all those that can lead to an identical distribution, and (3) sampling an additional token from an adjusted distribution to fix the first one that was rejected, or to add an additional one if they are all accepted. That way, each parallel run of the target model Mp will produce at least one new token (so the number of serial runs of the target model can never, even in the worst case, be larger than the simple autoregressive method), but it can potentially generate many new tokens, up to γ + 1

-> Establishes: Algorithm: target model verifies draft tokens in parallel, accepts those preserving the distribution, resamples at the first rejection; each target run yields 1..gamma+1 tokens.

### S37 Orca (OSDI 2022)  [papers/orca-osdi22.pdf]

**S37 - Abstract / Sec 1** [pdf page 2]

> we propose iteration-level scheduling, a new scheduling mechanism that schedules execution at the granularity of iteration (instead of request) where the scheduler invokes the execution engine to run only a single iteration of the model on the batch. In addition, to apply batching and iteration-level scheduling to a Transformer model at the same time, we suggest selective batching, which applies batching only to a selected set of operations. Based on these two techniques, we have implemented a distributed serving system called O RCA, with additional designs for scalability to models with hundreds of billions of parameters. Our evaluation on a GPT-3 175B model shows that O RCA can significantly outperform NVIDIA FasterTransformer in terms of both latency and throughput: 36.9× throughput improvement at the same level of latency.

-> Establishes: Origin of iteration-level scheduling (continuous batching) and selective batching; 36.9x throughput vs FasterTransformer on GPT-3 175B at same latency.

### S38 SGLang, arXiv 2312.07104  [papers/sglang-radixattention-2312.07104.pdf]

**S38 - Sec 1** [pdf page 2]

> our system maintains an LRU cache of the KV cache for all requests within a radix tree. This approach manages the KV cache as a traditional cache and uses a radix tree for efficient matching, insertion, and eviction. It allows the runtime to handle various reuse patterns with a cache-aware scheduling policy efficiently.

-> Establishes: RadixAttention: KV cache as an LRU cache in a radix tree, with cache-aware scheduling.

**S38 - Abstract** [pdf page 1]

> Experiments show that SGLang achieves up to 6.4× higher throughput compared to state-of-the-art inference systems on various large language and multi-modal models on tasks including agent control, logical reasoning, few-shot learning benchmarks, JSON decoding, retrieval-augmented generation pipelines, and multi-turn chat.

-> Establishes: Paper-reported speedup (workload-dependent).

### S39 Sarathi, arXiv 2308.16369  [papers/sarathi-chunked-prefill-2308.16369.pdf]

**S39 - Sec 1** [pdf page 1]

> employs chunked-prefills, which splits a prefill request into equal sized chunks, and decode-maximal batching, which constructs a batch using a single prefill chunk and populates the remaining slots with decodes. During inference, the prefill chunk saturates GPU compute, while the decode requests ‘piggyback’ and cost up to an order of magnitude less compared to a decode-only batch.

-> Establishes: Chunked prefill + decode-maximal batching: prefill chunk saturates compute, decodes piggyback.

**S39 - Sec 3.1** [pdf page 4]

> As shown, in prefill phase, all operations have high arithmetic intensity, even at a batch size of one. On the other hand, the arithmetic intensity of these operations drop by more than two orders of magnitude in the decode phase. Only at a very large batch size of 256, the decode phase starts becoming compute-intensive. However, scaling up the batch size to such high values is infeasible due to the KV-cache footprint of each request.

-> Establishes: Prefill is compute-bound at batch 1; decode arithmetic intensity falls by >2 orders of magnitude and becomes compute-intensive only around batch 256, which KV memory prevents.

### S40 DistServe, arXiv 2401.09670  [papers/distserve-2401.09670.pdf]

**S40 - Abstract** [pdf page 1]

> LLM applications often emphasize individual latency for each phase: time to first token (TTFT) for the prefill phase and time per output token (TPOT) of each request for the decoding phase.

-> Establishes: TTFT = prefill-phase latency; TPOT = decode-phase latency per token.

**S40 - Sec 1** [pdf page 2]

> goodput, defined as the maximum request rate that can be served adhering to the SLO attainment goal (say, 90%) for each GPU provisioned – higher per-GPU goodput directly translates into lower cost per query.

-> Establishes: Goodput definition (max request rate meeting the SLO per GPU) and why it ties to cost per query.

**S40 - Abstract** [pdf page 1]

> DistServe can serve 7.4× more requests or 12.6× tighter SLO, compared to state-of-the-art systems, while staying within latency constraints for > 90% of requests.

-> Establishes: Reported gain from disaggregating prefill and decode: 7.4x more requests or 12.6x tighter SLO.

### S41 Ray Serve autoscaling guide  [docs.ray.io/en/latest/serve/autoscaling-guide.html]

**S41 - Autoscaling parameters (verbatim)**

```
target_ongoing_requests is the average number of ongoing requests per replica that the Serve autoscaler tries to ensure. You can adjust it based on your request processing length (the longer the requests, the smaller this number should be) as well as your latency objective (the shorter you want your latency to be, the smaller this number should be).
max_ongoing_requests is the maximum number of ongoing requests allowed for a replica. Note this parameter is not part of the autoscaling config because it’s relevant to all deployments, but it’s important to set it relative to the target value if you turn on autoscaling for your deployment.
min_replicas is the minimum number of replicas for the deployment. Set this to 0 if there are long periods of no traffic and some extra tail latency during upscale is acceptable. Otherwise, set this to what you think you need for low traffic.
max_replicas is the maximum number of replicas for the deployment. Set this to ~20% higher than what you think you need for peak traffic.
```

-> Establishes: Autoscaling is driven by ongoing requests per replica; min_replicas=0 permitted when extra tail latency during upscale is acceptable (cold start problem for LLM replicas is not in this page).

### S42 Cloud TPU v6e  [https://cloud.google.com/tpu/docs/v6e]

**S42 - System architecture and spec table (verbatim, whitespace kept)**

```
Each v6e chip contains one TensorCore and connects to the host through a PCIe
Gen5 interface. Each TensorCore contains two 256x256 matrix-multiply units
(MXU), a 128x8 vector processing unit (VPU) with 128 lanes x 8 sublanes, two
cross-lane units (XLUs), and a scalar processing unit (SPU). The following
table shows the key specifications and their values for TPU v6e.
        Specification
...
        Peak compute per chip (bf16)
        918 TFLOPs
        Peak compute per chip (Int8)
        1836 TOPs
        HBM capacity per chip
        32 GB
        HBM bandwidth per chip
        1638 GBps
...
        Chips per host
        8
...
usable HBM is 31.25 GiB out of 32 GiB of physical HBM per chip.
```

-> Establishes: v6e (Trillium): 918 TFLOPs bf16, 32 GB HBM per chip, 1638 GBps HBM bandwidth, 8 chips per host. These are Cloud TPU numbers; what a Colab TPU v6e runtime exposes (chips per runtime) was not confirmed.

### S43 Google Cloud GPU doc (G4 / H100)  [https://cloud.google.com/compute/docs/gpus]

**S43 - G4 section**

> G4 accelerator-optimized machine types use NVIDIA RTX PRO 6000 Blackwell Server Edition GPUs (nvidia-rtx-pro-6000) and are suitable for NVIDIA Omniverse simulation workloads, graphics-intensive applications, video transcoding, and virtual desktops. G4 machine types also provide a low-cost solution for performing single host inference and model tuning compared with A series machine types.

-> Establishes: Google Cloud G4 = NVIDIA RTX PRO 6000 Blackwell Server Edition; positioned as a low-cost single-host inference option. Whether Colab's "G4" runtime is this GPU is inference, not stated in the Colab FAQ.

**S43 - A3 section**

> A3 High: these machine types have H100 SXM GPUs (nvidia-h100-80gb) and are well-suited for both training and serving tasks.

-> Establishes: H100 SXM, 80 GB (`nvidia-h100-80gb`) naming in the A3 family.

### S44 Colab FAQ  [https://research.google.com/colaboratory/faq.html]

**S44 - FAQ**

> What types of GPU/TPUs are available in Colab?The types of GPUs and TPUs that are available in Colab vary over time. This is necessary for Colab to be able to provide access to these resources free of charge.

-> Establishes: Colab itself says the GPU/TPU types vary over time; the FAQ does not name G4, H100 or v6e. Lab hardware tags in this file come from the owner's brief, not from Colab.

### S45 Video transcript (secondary): "Continuous Batching - How LLM Servers Keep the GPU Full", DataMListic, 4:14  [research/transcripts/inference-X8CwAqYxH1E.txt, YouTube X8CwAqYxH1E]

**S45 - transcript [00:00:02]**

> To generate one single token, the GPU has to read every weight of the model from memory. For a 70 billion parameter model, that's about 140 GB streamed through the chip just to pick the next word.

-> Establishes: Decode reads all weights per token (memory-bound). Its example: 70B parameters, "about 140 GB" (FP16 arithmetic: 70e9 x 2 B).

**S45 - transcript [00:00:50]**

> Take four requests, stack them into a batch, and run them through the same decode step together. Now, one weight load produces four tokens instead of one. Same cost, four times the throughput.

-> Establishes: Batching amortises one weight read over several requests.

**S45 - transcript [00:01:22]**

> With static batching, the batch is locked from start to finish. So, when request B finishes after just two tokens, it can't leave, and the requests waiting in the queue can't take its place. Its slot just sits there step after step doing nothing while the longest request grinds on. And by the end, the damage is real. 14 of our 32 slots produced nothing at all. Nearly half the batch was dead weight

-> Establishes: Static batching wastes slots when requests finish at different times (its example: 14 of 32 slots idle).

**S45 - transcript [00:02:09]**

> Decide it at every single step. The moment a request finishes, evict it and let the next request in the queue take that slot at the very next iteration. Watch the same workload again. When B finishes, E slides right into its row. When D finishes, F takes over. When A finishes, G fills in. No dead slots and the grid stays completely full. This is continuous batching. The schedule runs per token, not per batch.

-> Establishes: Continuous batching in the video's words.


## 3. Concepts for this track, ordered by prerequisite

Rewritten in the second pass. Format: concept - what the sources say - supporting extracts - best thing to learn it from. Only sources that were opened are named. Sections 7.x are the second-pass extracts.

**Part A. One request on one machine**

1. **Prefill vs decode.** Prefill processes the whole prompt in parallel and is compute-bound even at batch 1; decode emits one token per step and its arithmetic intensity is over two orders of magnitude lower. - S39 sec 3.1, S8 sec 2, S45, S49 ("matrix-vector" vs "matrix-matrix"). - Learn from: S45 (4 minutes), then Sarathi sec 3 (S39).
2. **Why decode is memory-bound: the bandwidth roofline.** Each token reads every (active) weight once; time floor = weight bytes / memory bandwidth. - S26 (3.35 TB/s / 2.48 GB = ~1,350 passes/s), P1d ("the latency floor is weights/HBM bandwidth"), S45 (70B at 16 bit = 140 GB per token), S36 sec 1, S46 (Karpathy on bandwidth), S20 (3.5 GB of dense weights per token). - Learn from: the S26 roofline paragraph; lab 1.
3. **Memory tiers and where the weights live.** VRAM (hundreds of GB/s), RAM (tens of GB/s), SSD; MoE models touch a few experts per token so most weights can sit in the slower tier. - S20/S20b, S17, S16, S42 (TPU v6e HBM 32 GB, 1,638 GB/s). - Learn from: Strata HOW_IT_WORKS (S17), then Strata paper sec 3 (S20).
4. **KV cache and its size.** 2 x hidden x layers x bytes per token; 800 KB per token for OPT-13B; ~30% of GPU memory in the paper's example. KV can be quantised (FP8 in vLLM, int8/4-bit in Strata). - S8 sec 1 and 3, S54h, S18. - Learn from: S8 sec 3 worked example; lab 5.
5. **Running a model locally.** GGUF files, thread count = physical cores, GPU offload, measuring pp vs tg. - S1, S2, S4, S5, S6, S23b. - Learn from: llama.cpp README quick start (S1) and S4.

**Part B. Many requests on one server**

6. **Batching: one weight read serves many requests.** - S45, S19 ("read once per window for all of them"), S49 Table 1 (throughput 18,676 -> 31,516 tokens/s as batch goes 1,024 -> 8,192: sub-linear). - Learn from: S45.
7. **Static -> continuous batching (iteration-level scheduling).** - S37 (origin, Orca), S8 sec 2.2, S45, S2 (`-cb`, `-np`), S54b (vLLM's token-budget loop: the implementation today). - Learn from: S45, then the S54b scheduler paragraph for how it is really coded.
8. **PagedAttention: KV cache in fixed-size blocks with a block table.** Internal/external fragmentation, allocation on demand, waste bounded by one block per request; 60-80% waste before, under 4% after. - S8, S8b, S55, S54e (block arithmetic). Caution S7c: the kernel walk-through in vLLM's docs is historical. - Learn from: S55 blog (plain language), then S8 sec 3-4.
9. **Preemption when KV memory runs out.** Free the blocks, recompute later (FCFS or priority). - S9, S54b, S8 sec 4.5 (swap vs recompute, historical). - Learn from: S54b.
10. **Prefix caching.** Hash each block with all tokens before it; reuse the longest cached run from the start; on by default in vLLM V1; radix tree + LRU in SGLang; priced as "cache read" by API vendors. - S10, S54d, S38, S8 sec 4.4, S22, S19b (Strata follow-up TTFT 2.2-2.4 s -> 0.17-0.22 s). - Learn from: vLLM design/prefix_caching.md (S10).
11. **Chunked prefill and decode-first scheduling.** - S39, S9, S54c. - Learn from: S9 knobs; S39 for why.
12. **Speculative decoding.** Draft cheaply, verify in one pass, output distribution unchanged; expected tokens per round (1 - alpha^(gamma+1)) / (1 - alpha); helps when memory-bound and at low to medium load. Variants: draft model, n-gram/prompt lookup, MTP head, EAGLE. - S36, S47, S3, S11, S54g, S17/S20 (MTP, 2.4-3.2 tokens per pass), S12 (ITL vs TPOT). - Learn from: S47 formulas; S11 table; S20 sec 3.3 as a worked engine.
13. **Latency and throughput metrics.** TTFT, ITL, TPOT, tokens/s, goodput, SLO attainment; names differ between tools. - S12, S40, S18, S54d (metric names). - Learn from: S12 "Understanding the Latency Metrics".

**Part C. A service**

14. **The serving stack.** OpenAI-compatible HTTP server; API server / engine core / GPU worker processes; `/metrics`. - S15, S54b, S2, S54d. - Learn from: S15 commands, then S54b.
15. **Models bigger than one GPU.** Tensor, pipeline and data parallelism; needs a fast interconnect; all-gather / reduce-scatter traffic. - S54f, S49 (anatomy of tensor-parallel Llama-70B), S60 (a 428B-parameter open-weight MoE). - Learn from: S54f; S49 "Anatomy of a Llama".
16. **Disaggregated prefill and decode.** - S13, S40. - Learn from: S13.
17. **Multi-tenancy.** No isolation inside one engine process; prefix-cache timing side channel and `cache_salt`; per-tenant queues, priority bands, fairness vs throughput, backpressure; identity from the gateway; multi-LoRA. - S54i, S10, S56 (flow control), S7. - Learn from: S54i "Multi-Tenant Deployments" and the cache-salting section; S56 flow-control page.
18. **Routing across replicas.** Cache-aware routing (send a conversation to the replica that holds its KV blocks) traded against load. - S56 (precise prefix-cache routing), S38 (cache-aware scheduling). - Learn from: S56.
19. **Autoscaling and cold start.** GPU utilisation is a useless signal; scale on in-flight requests, queue depth, KV occupancy or token backlog / prefill throughput; scale to zero; cold-start parts and countermeasures (weight cache, compilation cache, snapshots, sleep mode). - S56, S41 (generic Ray Serve knobs), S54h (sleep mode). - Learn from: S56 autoscaling page.
20. **Cost per million tokens.** Buyer side: price sheets with input / output / cache-read prices and a priority tier (S22). Seller side: GPU-hour price / tokens per hour at the SLO; goodput ties to cost (S40). Retrieved GPU-hour prices S57, S58; derived worked example in 7.6. - Learn from: 7.6, lab 14.

**Part D. Inference engineering at the GPU level**

21. **The GPU execution model.** Kernel, launch, grid, thread block, warp (32 threads), SM, registers, shared memory vs global memory, occupancy, register spills. - S53 (7.1), S31 (warpgroup), P1c (shared memory 128 KB Ada vs 227 KB H100). - Learn from: S53 chapters 1.2 and 2.3 (NVIDIA's own tutorial text).
22. **Why many small kernels waste a fast GPU.** Per-launch overhead (S53: fixed cost; S26: 2.1 us on a stream, 1.3 us in a CUDA graph; P1a: 5-10 us host-launched; P1c: 14.6% of inference time; P1e: 280-448 launches per token); the implicit barrier between kernels and stragglers (S26, S30, S53 2.3); memory-load latency after each start. - Learn from: S26 "Separate Kernels Kill the Vibe".
23. **Partial fixes: kernel fusion, CUDA Graphs, PDL.** Fusion of 2-3 ops (S46, S54a fusions: 1-20% each); CUDA Graphs = define once, replay (S53 4.2), static (S30), keep kernel boundaries (P1a), vLLM default `FULL_AND_PIECEWISE` (S54a); PDL overlaps preambles, needs CC 9.0, opportunistic, whole-grid sync with a newer sentinel-based refinement (S53 4.5, S26). - Learn from: S53 4.2 and 4.5.
24. **CUDA -> PTX -> SASS.** PTX = text assembly for a virtual GPU; `ptxas` -> cubin (SASS) per `sm_XY`; fatbinary; driver JIT of embedded PTX; `nvcc --ptx`, `-src-in-ptx`, `--keep`, `--resource-usage`, `-Xptxas --verbose --warn-on-spills`; `cuobjdump -ptx -sass`, `nvdisasm -cfg`. - S31, S31b, S32, S32b, S32c, S33, S33c, S34, S53 2.7. - Learn from: nvcc guide sec 5 (S32), then the paired PTX/SASS `add` listing in 7.2 (S33c).
25. **Reading PTX and SASS.** Statement anatomy (label, `@p` guard, opcode with type suffix, destination first), state spaces (`.reg`, `.global`, `.shared`, `.param`), special registers (`%tid`, `%ctaid`, `%ntid`), virtual vs physical registers, the opcode vocabulary of 7.2. When people do it: register spills in big fused kernels (S51 Makefile flags, S49), instructions with no C++ spelling (S51 inline `fence.proxy.async`, S34), emulating missing hardware features (P1c), tensor-core protocols (`wgmma`, S31; TK wraps WGMMA/TCGEN05, S28). - Learn from: 7.2, lab 9.
26. **Megakernels.** One persistent kernel for the whole forward pass: an on-GPU interpreter per SM, instructions with load/compute/store sections, warp specialisation (loader / consumer / storer / controller), paged shared memory, counter- or semaphore-based dependencies, schedules built on the CPU. Latency flavour (batch 1, static per-SM queues, S26/S51) vs throughput flavour (batch thousands, global work queue, interleaving, in-kernel multi-GPU communication, S48/S49). Compilers and generators (S30, P1a, P1d, P1e); MoE megakernels (P1b, P1f, P1h); limits (P1d, P1g; S49 "research code"). - Learn from: S26 (13-minute read), then S49, then the code in S51 (`megakernel.cuh`, `controller.cuh`, `demos/latency/instructions.py`).
27. **Hardware tiers.** H100: 3.35 TB/s HBM (S26), 80 GB (S43); B200: 148 SMs (S26), 180 GB (S57/S58); TPU v6e: 1,638 GB/s, 32 GB per chip (S42); G4 on Google Cloud = RTX PRO 6000 Blackwell (S43), 96 GB per S58's card. Colab-specific facts are in `research/compute.md` (the compute track owns them).

Videos found by title and still unread (do not cite as sources): V1 GPU MODE lecture 112 on production megakernels; V2 the vLLM talk by Woosuk Kwon and Xiaoxuan Liu. The only video transcripts available to this track are S45 and S46.

## 4. Lab ideas, grounded in retrieved commands

Tier tags use the brief's four names. Commands are copied from the cited sources; none was run by me. Where a lab's feasibility on the tier is not established by a source, it says so.

1. **Roofline calculator** (`laptop CPU`, pure Python or in-page JS). Reproduce S26: 3.35 TB/s / 2.48 GB = ~1,350 passes/s; subtract 7 kernels x 16 layers x 5 us -> ~770/s; compare with the chart read-offs (S52: about 480 / 690 / 1,010 on H100). Then P1d's floor formula for other sizes, S45's 70B x 2 bytes = 140 GB, and TPU v6e's 1,638 GB/s (S42). Let the reader plug in bandwidth and model size. Interactive candidate: sliders for weight bytes, bandwidth, kernels per token and stall per kernel.
2. **llama.cpp on the laptop** (`laptop CPU`). Build per S6 (`cmake -B build`, `cmake --build build --config Release`). Run `llama cli -hf ggml-org/Qwen3.5-0.8B-GGUF` and `llama serve -hf ggml-org/Qwen3.5-0.8B-GGUF` (S1). Benchmark with `llama-bench` (`-p`, `-n`, `-t`; S5) and follow S4 on threads. Expected shape: pp (prompt) tokens/s far above tg (generation) tokens/s.
3. **Continuous batching on CPU** (`laptop CPU`). `llama-server -np 2 --metrics` vs `-np 1` (S2); two concurrent curl requests; read `llamacpp:requests_processing`, `llamacpp:n_busy_slots_per_decode` and `/slots`.
4. **Speculative decoding on CPU** (`laptop CPU`). `llama-server -m <target>.gguf -md <draft>.gguf` (S3); read `llamacpp:spec_decode_num_draft_tokens_total` and `llamacpp:spec_decode_num_accepted_tokens_total` (S2) and compute the acceptance rate alpha; compare measured tokens per round with S47's (1 - alpha^(gamma+1)) / (1 - alpha). A speed-up is not guaranteed on a CPU (S11: gains are for memory-bound workloads).
5. **KV cache calculator** (`laptop CPU`). S8's formula on OPT-13B (800 KB per token, 1.6 GB per 2,048 tokens), then on any `config.json`; then how many 2,048-token requests fit in the ~30% of a 40 GB card (S8), with and without FP8 KV (S54h).
6. **Continuous-batching simulator** (`laptop CPU`, in-page). Implement S54b's rule exactly: each step hand out at most `max_num_batched_tokens` tokens, decodes first (S54c), prefill chunks with what is left; requests leave when done; KV blocks of 16 tokens (S54e's example value) from a fixed pool; preempt the last-admitted request when blocks run out (S54b). Show TTFT/ITL as the budget changes (S9: small budget -> better ITL, large -> better TTFT) and compare with static batching (S45's 14 of 32 idle slots).
7. **vLLM serving and benchmarking** (`Colab G4`). `uv pip install vllm` (S7); `vllm serve Qwen/Qwen2.5-1.5B-Instruct` (S15); `vllm bench serve --backend vllm --model ... --dataset-name sharegpt --dataset-path ... --num-prompts 10` (S12). Report TTFT, ITL, TPOT with S12's definitions; watch `vllm:kv_cache_usage_perc` and `vllm:num_requests_running` on `/metrics`.
8. **Prefix cache A/B and the timing side channel** (`Colab G4`). Same server with `--no-enable-prefix-caching` vs default (S54d: on by default; S10 names the flags). Long shared system prompt, compare TTFT; change the first token and watch every later block recompute (S10). Then reproduce S54i's leak in miniature: time TTFT for a guessed prefix that another "tenant" has or has not sent; then add `"cache_salt"` per tenant and show the signal disappears.
9. **PTX and SASS reading** (`Colab G4`, or any machine with the CUDA toolkit; a GPU is not needed to compile, not verified on the laptop). Write the same `add` kernel as S33c; `nvcc --ptx add.cu` (S32); `nvcc -src-in-ptx --generate-line-info --ptx add.cu` (S32); `nvcc --resource-usage add.cu -arch sm_80` (S32c); build an object and `cuobjdump -ptx -sass add.o` (S33); compare with the listing in 7.2 line by line; `nvdisasm -cfg` on an extracted cubin (S33c). Then add an `asm("add.s32 %0, %1, %2;" ...)` (S34) and find it in the PTX. Then make a kernel spill: lower `-maxrregcount` (S53 2.3.3.3) with `-Xptxas --warn-on-spills` (S32c) and read the warning. Whether `nvcc` is present in Colab images is not confirmed; a no-toolkit fallback is to read the 7.2 listing on the page.
10. **CUDA graph vs eager on a tiny model** (`Colab G4`). In vLLM, switch `cudagraph_mode` between `NONE` and the default `FULL_AND_PIECEWISE` (S54a names the knob in `CompilationConfig`; the exact CLI spelling was not retrieved, so check `vllm serve --help`) on a small model at batch 1 and compare TPOT: launch overhead is largest for small models (S30, S54a).
11. **Megakernel demo** (`Colab H100`). S27: install with uv and the cu128 torch index, `export GPU=H100`, `make` in `demos/low-latency-llama`, then `python megakernels/scripts/generate.py mode=mk prompt="tell me a funny joke about cookies" ntok=100`, and the same with `mode=torch` and `mode=pyvm` (S51) for the baseline and the Python reference interpreter. The model is `meta-llama/Llama-3.2-1B-Instruct` (gated on Hugging Face; needs an accepted licence and token). Risks: needs the ThunderKittens submodule, a matching CUDA toolkit and `sm_90a`; the authors call the code sensitive (S49); the repo was last pushed 2026-05-26 (S61); not verified on Colab. The Makefile has no G4 branch (S51), so do not plan this for `Colab G4`.
12. **Read the megakernel interpreter** (no tier; reading lab). Walk `megakernel.cuh` (warp roles), `config.cuh` (13 pages, 2 pipeline stages, 20 warps), `controller.cuh` (steps 0-4), `demos/latency/instructions.py` (opcodes 1-7 and their `cost()`), all in `research/inference-src/megakernels-code/`. Exercise: map each opcode to a red box of the kernel-boundary figure (S52).
13. **Megakernel timeline visualization** (`laptop CPU`, in-page). Rebuild S49's single-SM timeline (loader / consumer / storer / controller tracks, the +0.51 ... +12.38 us events) with a toggle for "no inter-instruction pipelining" (gap 3.4 us vs 10.2 us), and a second view with the kernel-per-operator barrier (S26, S30).
14. **MPK demo** (`Colab H100`). S29: `git clone --recursive --branch mpk https://www.github.com/mirage-project/mirage`, `pip install -e . -v`, `python demo/qwen3/demo.py`, then `--use-mirage`. S30 reports 14.5 -> 12.5 ms per token on an A100 for Qwen3-8B; expect a different number on H100.
15. **Cost model** (`laptop CPU`). Re-derive 7.6: tokens/s x 3,600 vs GPU-hour price (S57, S58), then add utilisation (fraction of the day the GPUs are busy) and an SLO derating, and compare with API list prices (S22). Then plug in the reader's own lab-7 numbers for a G4 and the RTX Pro 6000 price (S58).
16. **Autoscaling toy** (`laptop CPU`). Simulate two policies against a bursty arrival trace with mixed prompt lengths: (a) requests-per-replica target (S41 `target_ongoing_requests`), (b) token backlog / prefill throughput against a TTFT SLO (S56). Show S56's point that an 8,192-token prompt is 16x the prefill work of a 512-token one. Cold-start time is a free parameter of the toy (no source gives a number).
17. **TPU path** (`Colab TPU v6e`). `uv pip install vllm-tpu` then `vllm serve` (S15). Not verified inside a Colab v6e runtime; `research/compute.md` has the Colab-side facts (one chip, 32 GB).
18. **Strata case study** (no tier; reading). Strata needs a GPU (6 GiB card or 16 GiB Mac minimum, S16) and cannot run on the laptop CPU. Use S17/S18/S20 to study tiered memory, MoE expert offload and MTP speculation. Exercise: recompute S18's "about 4 s at 4K, 25 s at 32K" from its own Q2_0 row (4,096 / 1,299 = 3.2 s; 32,768 / 2,171 = 15 s; 131,072 / 2,107 = 62 s; 262,144 / 1,304 = 201 s = 3.4 min vs the stated 4.5 min): the prose and the table do not agree, so always recompute.

## 5. Not confirmed

Chapters must not state these as fact. Items the second pass resolved have been removed from this list and are answered in section 7 (prefix caching default, `-Xptxas` flags, SASS reference, megakernel figure values, megakernels beyond batch 1, generate.py modes, GPU-hour prices, LLM autoscaling signals, multi-tenancy patterns, MiniMax open weights, the origin of the Strata slogan, ModelScope listing).

- **"llama.cpp is the single-thread baseline."** No source says this; S2 documents parallel slots and continuous batching, and the repo describes itself as "LLM inference in C/C++" (S61). The defensible contrast is minimal-setup, any-hardware (S1) vs "high-throughput ... serving engine" (S61, S7). No head-to-head llama.cpp vs vLLM benchmark was retrieved.
- **Strata vs llama.cpp.** S20's "leaves most of the machine idle most of the time" is the authors' claim; no same-machine comparison was retrieved. CPU-only operation is not documented in what was read; "any consumer hardware" is the repo slogan (S61).
- **Both YouTube talks (V1, V2).** Transcripts unretrievable; nothing is claimed from them. In particular, whatever "production megakernels" the GPU MODE lecture describes is unknown here; the production claims in this file come from P1c (Baidu, its own claim), P1f (TensorRT-LLM MegaMoE, as described by that paper) and S49 (research code integrated into Tokasaurus).
- **TensorRT-LLM, DeepGEMM-MegaMoE, FlashMoE, mKernel, NanoFlow, Tokasaurus, FlashInfer, KTransformers, TokenSpeed.** Named inside retrieved sources (P1f, P1h, S49, S60); none of their own pages or papers was opened. Say "according to <paper>" or do not mention them.
- **Megakernel numbers.** S52 values are read off a chart by eye. Launch-overhead figures differ by setup (1.3-2.1 us, 5-10 us, about 2 us average) and must not be merged. No megakernel result on the reader's tiers (Colab H100 runtime, G4) was retrieved or measured. The P1 papers were read at abstract + introduction depth only, except where a quote says otherwise; their evaluation sections were not checked.
- **PDL "coarseness" today.** S26 (May 2025) calls PDL synchronisation very coarse; the CUDA 13.5 guide documents a sentinel-based fine-grained variant (S53 4.5.2). Whether that removes the stalls Hazy measured is not established by any retrieved source.
- **Where register spills go.** S53 says "global memory", S32c "local memory", S31b "memory". Not reconciled; quote the source used.
- **A worked PTX reading of a real inference kernel.** Not found. The retrieved evidence for hand-inspection is indirect (build flags and inline `asm` in S51, P1c's statement, S49's mention of spills). The only fully annotated PTX/SASS pair is NVIDIA's `add` sample (S33c), and the PTX-to-SASS opcode correspondence in 7.2 is my reading.
- **`nvcc` on Colab images and on the laptop without a GPU.** Not checked.
- **PagedAttention details in current vLLM.** Default `block_size`, the current attention kernels and how blocks are addressed inside FlashAttention/FlashInfer backends were not read (S7c: the old kernel doc is historical). S54e's 16 is an example value.
- **Cold-start durations, real utilisation, margins.** No source gives model-load times or the utilisation real services achieve; the cost example in 7.6 is a derived floor.
- **Price pages.** S57/S58 are list prices on 2026-12-10; RunPod's flattened text does not make the billing mode of each card certain. Google Cloud's pricing page text copy (`gcp-gpu-pricing.txt`) contains no H100 or G4 price (JavaScript-rendered table), so no Google price is quoted.
- **Colab runtime facts** (which GPU "G4"/"H100" is, CU rates, availability). Owned by `research/compute.md`; this track only notes Google Cloud's naming (S43) and must defer to that file.
- **MiniMax.** M4 claims (2.74T total / 66B active) are homepage text only (S21); no M4 weights repo appears in the Hugging Face org listing (S60). The `minimax-community` licence text and the sparse-attention paper (arXiv 2606.13392) were not read. Hardware needed to serve M3 was not retrieved (the vLLM recipe page was not opened).
- **The timing side-channel paper** (arXiv 2411.18191) is cited by vLLM's security page; not opened, so the "ROC AUC of 0.99 at 8 tokens" figure is vLLM's summary.
- **ModelScope beyond the API JSON** (how to download, the SDK, what the 55,784 counter includes) and **r/LocalLLaMA** (any content): not retrieved.
- **Unsloth, ISTA-DASLab GSQ-RCO, Inkling-2-Mini, Qwen3.8-Flash-Next, Qwen4, Hy4-Flash.** Appear in Strata's docs as model/pack names; their model cards were not opened by this track. The compression track owns GSQ/RCO.
- **Engram, harness topics.** Outside this track.

## 6. Additional extracts (chapter-writing pass, 2026-12-10)

Added while writing the chapters. Each quote was checked by script against the local copy (whitespace collapsed, transcript timestamps removed). "Establishes" lines are my reading.

**S46 - Karpathy, "Let's reproduce GPT-2 (124M)" (YouTube l8pRSuU81PU), transcript [114:43]-[115:25]**

> torch compile sees your entire code it will come here and it will realize wait all of these are elementwise operations and actually what I'm going to do is I'm going to do a single trip of input to the GPU then for every single element I'm going to do all of these operations while that memory is on the GPU or chunks of it rather and then I'm going to write back a single time so we're not going to have these round trips and that's one example of what's called kernel fusion and is a major way in which everything is sped up

-> Establishes: Kernel fusion in Karpathy's words: one trip to the GPU memory for a chain of element-wise operations instead of one round trip per operation. The watch box points to [110:01]-[115:30].

**S46 - same, [113:22]-[113:46]**

> it's this uh travel time that actually causes a lot of issues so here remember this memory bandwidth we can communicate about 2 terabytes per second which is a lot but also we have to Traverse this link and it's very slow so here on the GPU we're on chip and everything is super fast within the chip but going to the memory is extremely expensive takes extremely long amount of time

-> Establishes: Why round trips to GPU memory dominate: on-chip is fast, going to memory is the expensive part.

**S46 - same, [86:42]-[87:16]**

> not only do we have a finite capacity of the number of bits that our GPU can store but in addition to that there's a speed with which you can access this memory um and you have a certain memory bandwidth it's a very precious resource

-> Establishes: Memory bandwidth as a limited resource (watch box for chapter 1).

**S47 - Leviathan et al., arXiv 2211.17192, Sec 2.3, pdf p. 3 (two-column text, whitespace collapsed; the fraction p(x)/q(x) is typeset as a stacked fraction in the PDF)**

> To sample x ∼ p(x), we instead sample x ∼ q(x), keeping it if q(x) ≤ p(x), and in case q(x) > p(x) we reject the

-> Establishes: Acceptance rule of speculative sampling: draft token x from q is kept if q(x) <= p(x); otherwise it is rejected with probability 1 - p(x)/q(x) (fraction typeset in the PDF) and a replacement is drawn from the adjusted distribution norm(max(0, p(x) - q(x))). The PDF text flattens the fraction, so the exact formula is read from the typeset page, not from this fragment alone.

**S47 - same, pdf p. 3**

> adjusted distribution p0 (x) = norm(max(0, p(x) − q(x))) instead. It’s easy to show (see Appendix A.1) that for any distributions p(x) and q(x), and x sampled in this way, indeed x ∼ p(x).

-> Establishes: The adjusted distribution; the sampled token is distributed exactly as the target p.

**S47 - same, Sec 3.2, pdf p. 3**

> βs are i.i.d., and denote α = E(β), then the number of tokens produced by a single run of Algorithm 1 is a capped geometric variable, with success probability 1 − α and cap γ + 1, and the expected number of tokens generated by Algorithm 1 satisfies Equation (1).

-> Establishes: Equation (1), typeset on the page as E(# generated tokens) = (1 - alpha^(gamma+1)) / (1 - alpha). alpha is the average acceptance rate, gamma the number of drafted tokens per round. The i.i.d. assumption is the authors' simplification.

**S47 - same, Sec 3.4, pdf p. 4**

> Theorem 3.8. The expected improvement factor in total 1−αγ+1 walltime by Algorithm 1 is (1−α)(γc+1)

-> Establishes: Theorem 3.8, typeset: improvement factor = (1 - alpha^(gamma+1)) / ((1 - alpha)(gamma c + 1)), with c the cost of one draft run relative to one target run (Definition 3.7). The formula lines are stacked in the PDF; verified on the typeset page via the proof text on the same page ("overall expected cost for producing a token ... (c gamma + 1)(1 - alpha) / (1 - alpha^(gamma+1)) T").

**S47 - same, Sec 3.4, pdf p. 4**

> In our experiments where Mq is typically a couple of orders of magnitude smaller than Mp , c was always less than 0.05 and often negligibly close to 0.

-> Establishes: Draft cost coefficient c reported by the authors.

**S47 - same, Sec 3.4, pdf p. 4**

> Unlike the total number of arithmetic operations, the total number of memory accesses can go down with our method. Specifically, the target model’s weights and KV cache can be read once per execution of Algorithm 1

-> Establishes: Speculative decoding spends extra arithmetic to cut memory reads (the target reads weights and KV once per round).

**S8b - Kwon et al., PagedAttention, Sec 1, pdf p. 2**

> PagedAttention divides the request’s KV cache into blocks, each of which can contain the attention keys and values of a fixed number of tokens. In PagedAttention, the blocks for the KV cache are not necessarily stored in contiguous space.

-> Establishes: Definition of the block idea.

**S8b - same, Sec 1, pdf p. 2**

> one can think of blocks as pages, tokens as bytes, and requests as processes. This design alleviates internal fragmentation by using relatively small blocks and allocating them on demand. Moreover, it eliminates external fragmentation as all blocks have the same size.

-> Establishes: Page/byte/process analogy; small blocks on demand cut internal fragmentation.

**S8b - same, Sec 3, pdf p. 4**

> they statically allocate a chunk of memory for a request based on the request’s maximum possible sequence length, irrespective of the actual input or eventual output length of the request.

-> Establishes: The pre-paging baseline: reserve for the maximum length.

**S8b - same, Sec 4.2, pdf p. 6**

> a new physical block is only allocated when all previous blocks are full, vLLM limits all the memory wastes for a request within one block, so it can effectively utilize all the memory

-> Establishes: Waste per request is bounded by one block. Same page: "a larger block size also increases memory fragmentation".

**S8b - same, Sec 4.2, pdf p. 6**

> However, a larger block size also increases memory fragmentation.

-> Establishes: Block-size trade-off (the paper studies it in Sec 7.2, not read here).

**S32b - NVIDIA nvcc guide, 5.1 GPU Generations**

> An example of the latter is that code compiled for the target sm_80 will run on all other CC 8.x GPUs, such as sm_86 or sm_89.

-> Establishes: Binary (SASS) compatibility within a major compute capability; the doc says it holds "under certain conditions".

**S32b - same, 5.1**

> a CUDA application that has been compiled for a CC 9.0 GPU will not run on a CC 10.0 GPU (and vice versa). This is because the instruction set and instruction encodings are different between different major compute capabilities.

-> Establishes: No binary compatibility across major compute capabilities.

**S32b - same, 5.4**

> the virtual architecture should always be chosen as low as possible, thereby maximizing the actual GPUs to run on. The real architecture should be chosen as high as possible

-> Establishes: Design rule for --gpu-architecture (virtual, low) vs --gpu-code (real, high).

**S32b - same, 5.7.2.1 Shorthand 1**

> --gpu-code arguments can be virtual architectures. In this case the stage 2 translation will be omitted for such virtual architecture, and the stage 1 PTX result will be embedded instead. At application launch, and in case the driver does not find a better alternative, the stage 2 compilation will be invoked by the driver with the PTX as input.

-> Establishes: Embedded PTX is the fallback: the driver compiles it only when no better (exact binary) alternative exists.

**S32b - same, 5.6.1 JIT**

> The disadvantage of just-in-time compilation is increased application startup delay, but this can be alleviated by letting the CUDA driver use a compilation cache

-> Establishes: Cost of JIT: startup delay; mitigated by the driver cache.

**S31b - NVIDIA PTX ISA, 4.3 Statements (example block)**

> start: mov.b32 r1, %tid.x; shl.b32 r1, r1, 2; // shift thread id by 2 bits ld.global.b32 r2, array[r1]; // thread[tid] gets array[tid] add.f32 r2, r2, 0.5; // add 1/2

-> Establishes: The doc's own example statements, used verbatim in chapter 7 (the doc lists them one per line, preceded by `.reg .b32 r1, r2;` and `.global .f32 array[N];`).

**S31b - same, 4.3.2 Instruction Statements**

> Instructions are formed from an instruction opcode followed by a comma-separated list of zero or more operands, and terminated with a semicolon. Operands may be register variables, constant expressions, address expressions, or label names. Instructions have an optional guard predicate which controls conditional execution. The guard predicate follows the optional label and precedes the opcode, and is written as @p, where p is a predicate register. The guard predicate may be optionally negated, written as @!p. The destination operand is first, followed by source operands.

-> Establishes: Anatomy of a PTX instruction: [label] [@guard] opcode operands; destination first.

**S31b - same, State Spaces, Table 6**

> .reg Registers, fast.

-> Establishes: State space .reg = registers.

**S31b - same, State Spaces, Table 6**

> .global Global memory, shared by all threads. .local Local memory, private to each thread.

-> Establishes: State spaces .global and .local.

**S31b - same, Registers (.reg state space)**

> The number of registers is limited, and will vary from platform to platform. When the limit is exceeded, register variables will be spilled to memory, causing changes in performance.

-> Establishes: Register spilling, stated by the PTX doc.

**S31b - same, Sec 1.2 Goals of PTX**

> Facilitate hand-coding of libraries, performance kernels, and architecture tests.

-> Establishes: PTX is designed to allow hand-coding of performance kernels (quoted already in S31 above).

**S23b - Hugging Face Hub docs, GGUF**

> GGUF format, a binary format that is optimized for quick loading and saving of models, making it highly efficient for inference purposes. GGUF is designed for use with GGML and other executors.

-> Establishes: What GGUF is, per the Hub docs.

**S23b - same, Finding GGUF files**

> You can browse all models with GGUF files filtering by the GGUF tag: hf.co/models?library=gguf.

-> Establishes: How to find GGUF files on the Hub.

**S20b - Strata paper, Sec 1, pdf p. 1 (already quoted as S20); the memory-tier sentence**

> On a normal PC the fastest memory is the graphics card's VRAM (hundreds of GB/s), the next is system RAM (tens of GB/s) and the slowest is the SSD.

-> Establishes: The three memory tiers of a consumer PC by speed, as the Strata authors state them.

**S19b - Strata docs/BATCHING.md, "Measured on" block**

> first token 2.2 to 2.4 s became 0.17 to 0.22 s at 2,500 tokens

-> Establishes: Strata reports that keeping a conversation in a cache slot cut time to first token on a follow-up request (measured on an RTX A4000 16 GB with Inkling-2-Mini SQ-15, --parallel 2; see the quoted block). This is a cache-slot routing fix, not a general number.

## 7. Audit and deepening pass (second pass, 2026-12-10)

Everything in this section was added by the second pass. Each blockquote was checked by script against the local copy named in its heading (whitespace-insensitive substring match; see the audit log in 7.0). "Establishes" lines are my reading. Chart read-offs are marked as such: they are estimates from an image, not text.

### 7.0 Audit log

- **Quote check.** All 141 blockquotes of sections 2 and 6 were matched by script against the local source copies. 141 of 141 are verbatim (after removing transcript timestamps and Markdown line-continuation `>` marks). No quote had to be corrected. After the second pass the file holds 289 blockquotes; all 289 match their local source (the matcher ignores whitespace, transcript timestamps, line-break hyphens and the heading-anchor glyph NVIDIA's HTML puts after section titles). Lines inside code fences in section 7 were matched line by line as well, except the three condensed table rows in S54a, which are marked as condensed.
- **"Establishes" lines corrected in place** (the quotes were right, the gloss was stale): S16 (the phrase "Big AI models on any consumer hardware" is the GitHub repository description, see S61), S26 (figure values now read from the image, see S52), S33 (the SASS Instruction Set Reference is section 4 of the same NVIDIA page and was in the local copy all along, see S33c).
- **Files that had been downloaded but never read, now read and quoted:** the eight megakernel papers (P1a-P1h), the Megakernels source files (S51), the two Hazy throughput posts (S48, S49), the ThunderMLA post (S50), the CUDA Programming Guide chapters (S53), further vLLM docs (S54), the 2023 vLLM blog (S55), llm-d docs (S56), Lambda and RunPod price pages (S57, S58).
- **Newly retrieved:** ModelScope listing through its JSON API (S59), MiniMax model cards on Hugging Face (S60), GitHub API repository descriptions (S61).
- **Still not retrievable:** both YouTube transcripts (HTTP 429 on the caption endpoint with the default, android, ios, tv, web_safari and mweb clients, with pauses); r/LocalLLaMA (HTTP 403 on old.reddit.com HTML and RSS); the Chrome browser extension was not connected, so the browser route was not available. See MISSING.md.

### 7.1 GPU execution model, from NVIDIA's CUDA Programming Guide v13.5 (S53)

Local copies: `research/inference-src/cudapg-programming-model.txt`, `cudapg-writing-cuda-kernels.txt`, `cudapg-cuda-graphs.txt`, `cudapg-programmatic-dependent-launch.txt`, `cudapg-nvcc.txt`. Section numbers are the guide's own.

**S53 - 1.2 Programming Model (kernel, launch)**

> The code an application executes on the GPU is referred to as device code, and a function that is invoked for execution on the GPU is, for historical reasons, called a kernel. The act of starting a kernel running is called launching the kernel. A kernel launch can be thought of as starting many threads executing the kernel code in parallel on the GPU.

-> Establishes: NVIDIA's definition of "kernel" and "launch". A megakernel is one launch that does the work usually spread over many launches.

**S53 - 1.2 Programming Model (SM)**

> For the purposes of CUDA programming, the GPU can be considered to be a collection of Streaming Multiprocessors (SMs) which are organized into groups called Graphics Processing Clusters (GPCs). Each SM contains a local register file, a unified data cache, and a number of functional units that perform computations. The unified data cache provides the physical resources for shared memory and L1 cache.

-> Establishes: The hardware picture a programmer needs: a GPU is many SMs; each SM has registers, a data cache (which also is the shared memory), and compute units.

**S53 - 1.2.2.1 Thread Blocks and Grids**

> When an application launches a kernel, it does so with many threads, often millions of threads. These threads are organized into blocks. A block of threads is referred to, perhaps unsurprisingly, as a thread block. Thread blocks are organized into a grid.

-> Establishes: kernel launch = grid of thread blocks.

**S53 - 1.2.2.1 (block to SM)**

> All threads of a thread block are executed in a single SM. This allows threads within a thread block to communicate and synchronize with each other efficiently. Threads within a thread block all have access to the on-chip shared memory, which can be used for exchanging information between threads of a thread block.

-> Establishes: one thread block lives on one SM and shares that SM's shared memory. This is why the Hazy megakernel talks about "each SM" running an interpreter: it launches one persistent block per SM.

**S53 - 1.2.2.2 Warps and SIMT**

> Within a thread block, threads are organized into groups of 32 threads called warps. A warp executes the kernel code in a Single-Instruction Multiple-Threads (SIMT) paradigm.

-> Establishes: warp = 32 threads. (PTX adds "warpgroup" = 4 warps, S31.)

**S53 - 2.3 Writing SIMT Kernels (scheduling)**

> Once the kernel is launched, the scheduler assigns thread blocks to SMs. The details of which thread blocks are scheduled to execute on which SMs cannot be controlled or queried by the application and no ordering guarantees are made by the scheduler, so programs cannot rely on a specific scheduling order or scheme for correct execution.

-> Establishes: with ordinary kernels the application does not choose which SM runs what. A megakernel takes that decision back by scheduling instructions per SM itself (S26, S49).

**S53 - 2.3 (stragglers, in NVIDIA's words)**

> If at some point no SM has the capacity to accept another thread block, the scheduler will wait until the SMs complete previously assigned thread blocks. Once this happens, SMs are free to accept more work, and the scheduler assigns thread blocks to them.

-> Establishes: the waves in which blocks are placed on SMs; the tail of the last wave is the "straggler" problem S26 describes (512 blocks on 148 SMs).

**S53 - 2.3 Shared memory**

> Shared memory is a memory space that is accessible by all threads in a thread block. It is physically located on each SM and uses the same physical resource as the L1 cache, the unified data cache. The data in shared memory persists throughout the kernel execution. Shared memory can be considered a user-managed scratchpad for use during kernel execution. While small in size compared to global memory, because shared memory is located on each SM, the bandwidth is higher and the latency is lower than accessing global memory.

-> Establishes: shared memory = small, fast, per-SM scratchpad; global memory = the big, slow one (HBM). Megakernels page this scratchpad (S26: 13 pages of 16 KiB).

**S53 - 2.3.3.3 Registers and spilling**

> When compiling C++ code, NVCC allows the developer to specify a maximum number of registers to be used by a kernel via the -maxrregcount option. Using this option to reduce the number of registers a kernel can use may result in more thread blocks being scheduled on the SM concurrently, but may also result in more register spilling. Register spilling means that values currently stored on-chip in registers must be written out to global memory and then read back later to make space for other values.

-> Establishes: what a register spill is and why kernel authors watch for it. (NB: this passage says spills go to "global memory"; the ptxas option text in S32c says "spilled to local memory" and the PTX ISA, S31b, says "spilled to memory". Quote whichever source you cite; do not merge them.)

**S53 - 2.3 Occupancy**

> The occupancy of a CUDA kernel is the ratio of the number of active warps to the maximum number of active warps supported by the SM.

-> Establishes: definition of occupancy.

**S53 - 4.2 CUDA Graphs**

> CUDA Graphs present another model for work submission in CUDA. A graph is a series of operations such as kernel launches, data movement, etc., connected by dependencies. A graph is defined separately from its execution. This allows a graph to be defined once and then launched repeatedly. Separating the definition of a graph from its execution enables a number of optimizations: first, CPU launch costs are reduced compared to streams, because much of the setup is done in advance; second, presenting the whole workflow to CUDA enables optimizations which might not be possible with the piecewise work submission mechanism of streams.

-> Establishes: NVIDIA's definition of a CUDA graph: define once, launch repeatedly, lower CPU launch cost.

**S53 - 4.2 CUDA Graphs (why launches cost)**

> when you place a kernel into a stream, the host driver performs a sequence of operations in preparation for the execution of the kernel on the GPU. These operations, necessary for setting up and launching the kernel, are an overhead cost which must be paid for each kernel that is issued. For a GPU kernel with a short execution time, this overhead cost can be a significant fraction of the overall end-to-end execution time.

-> Establishes: per-launch overhead is a fixed cost, so it dominates when kernels are short. This is NVIDIA stating the premise of the megakernel argument.

**S53 - 4.2 (stages)**

> Work submission using graphs is separated into three distinct stages: definition, instantiation, and execution.

-> Establishes: the three stages; a captured graph is replayed, which is why it is "largely static" (S30).

**S53 - 4.5.1 Programmatic Dependent Launch, Background**

> Even if secondary_kernel is dependent on primary_kernel, there is some potential for concurrent execution. For example, almost all the kernels have some sort of preamble section during which tasks such as zeroing buffers or loading constant values are performed.

-> Establishes: the idea of PDL: the next kernel's preamble can overlap the previous kernel's tail.

**S53 - 4.5.1**

> Note that concurrent launch also allows us to hide the launch latency of secondary_kernel behind the execution of primary_kernel.

-> Establishes: PDL also hides launch latency.

**S53 - 4.5.1 / 4.5.2**

> These APIs require at least compute capability 9.0 to provide overlapping execution.

-> Establishes: PDL overlap needs compute capability 9.0 (Hopper) or newer.

**S53 - 4.5.2 API (verbatim code)**

```
__global__ void primary_kernel() {
 // Initial work that should finish before starting secondary kernel
 // Trigger the secondary kernel
 cudaTriggerProgrammaticLaunchCompletion();
 // Work that can coincide with the secondary kernel
}
__global__ void secondary_kernel()
{
 // Independent work
 // Will block until all primary kernels the secondary kernel is dependent on have completed and flushed results to global memory
 cudaGridDependencySynchronize();
 // Dependent work
}
```

-> Establishes: the two PDL calls. `cudaGridDependencySynchronize()` blocks until ALL primary kernels have completed: this whole-grid granularity is what S26 calls "very coarse".

**S53 - 4.5.2 (not guaranteed)**

> Please note that these methods provide the opportunity for the primary and secondary kernels to execute concurrently, however this behavior is opportunistic and not guaranteed to lead to concurrent kernel execution.

-> Establishes: PDL overlap is opportunistic.

**S53 - 4.5.2 (fine-grained variant)**

> When fine-grained synchronization is used to do so, the secondary kernel is still launched with Programmatic Dependent Launch and still calls cudaGridDependencySynchronize, but it checks the produced data for a sentinel value before that call. It can therefore consume each part of the data as soon as that part is written, before it calls cudaGridDependencySynchronize, instead of waiting for the entire primary grid.

-> Establishes: CUDA 13.5 documents a finer-grained scheme (sentinel values) on top of PDL. This post-dates the May 2025 Hazy post's complaint; a chapter should say PDL "was" coarse in that post and that NVIDIA now documents a sentinel-based refinement, without claiming it closes the gap (no measurement retrieved).

### 7.2 CUDA to PTX to SASS, deepened (S32c, S33c, S53)

**S53 - 2.7 NVCC chapter of the Programming Guide**

> The GPU compiler compiles the C/C++ device code to PTX assembly code. The GPU compiler is run for each virtual machine instruction set architecture (e.g. compute_90) specified in the compilation command line.

-> Establishes: stage 1, C++ to PTX, per virtual architecture.

**S53 - 2.7**

> Individual PTX code is then passed to the ptxas tool, which generates Cubin for the target hardware ISAs. The hardware ISA is identified by its SM version.

-> Establishes: stage 2, PTX to cubin via `ptxas`, per `sm_XY`.

**S53 - 2.7**

> nvcc drives offline compilation of CUDA code, in contrast to online or Just-in-Time (JIT) compilation driven by the CUDA runtime compiler nvrtc.

-> Establishes: nvcc = offline; nvrtc = runtime compiler. (Driver-side JIT of embedded PTX is S32 5.6.1.)

**S53 - 2.7.3.1 (verbatim command list)**

```
nvcc --list-gpu-code # list all supported real GPU architectures
nvcc --list-gpu-arch # list all supported virtual GPU architectures
nvcc example.cu -arch=compute_<XY> # e.g. -arch=compute_80 for NVIDIA Ampere GPUs and later
 # PTX-only, GPU forward compatible
nvcc example.cu -arch=sm_<XY> # e.g. -arch=sm_80 for NVIDIA Ampere GPUs and later
 # PTX and Cubin, GPU forward compatible
nvcc example.cu -arch=native # automatically detects and generates Cubin for the current GPU
 # no PTX, no GPU forward compatibility
```

-> Establishes: what each `-arch` form puts in the binary (PTX only / PTX + cubin / cubin only). Useful table for the PTX chapter.

**S32c - nvcc guide, 4.2.9.1 Ptxas Options** (`research/inference-src/nvcc.txt`)

> 4.2.9.1.27. --verbose (-v) Enable verbose mode which prints code generation statistics.

> 4.2.9.1.32. --warn-on-spills (-warn-spills) Warning if registers are spilled to local memory.

> 4.2.9.1.31. --warn-on-local-memory-usage (-warn-lmem-usage) Warning if local memory is used.

-> Establishes: resolves the first pass's open item on `-Xptxas -v`: the flags exist and are documented. `-Xptxas --verbose` prints code-generation statistics; `--warn-on-spills` warns when registers spill.

**S32c - nvcc guide, 8.4 Printing Code Generation Statistics (verbatim)**

```
$ nvcc --resource-usage acos.cu -arch sm_80
ptxas info    : 1536 bytes gmem
ptxas info    : Compiling entry function 'acos_main' for 'sm_80'
ptxas info    : Function properties for acos_main
    0 bytes stack frame, 0 bytes spill stores, 0 bytes spill loads
ptxas info    : Used 6 registers, 1536 bytes smem, 32 bytes cmem[0]
```

-> Establishes: NVIDIA's own sample of what the statistics look like: registers used, shared memory (smem), constant memory (cmem), spill stores/loads. This is the first thing a kernel author reads before opening the PTX.

**S32c - nvcc guide, 8.2**

> Option --keep makes nvcc store these intermediate files in the current directory or in the directory specified by --keep-dir instead, with names as described in Supported Phases.

-> Establishes: `--keep` keeps the intermediate files (including the .ptx) of a normal build.

**S33c - CUDA Binary Utilities, 2.1.1: the same function as SASS and as PTX** (`research/inference-src/cuobjdump.txt`, lines 80-190; hex-encoding comment columns and the trailing NOP padding omitted here, nothing else changed)

SASS (native code for `sm_100`) as printed by `cuobjdump -ptx -sass add.o`:

```
             Function : _Z3addPfS_S_
     .headerflags    @"EF_CUDA_SM100 EF_CUDA_VIRTUAL_SM(EF_CUDA_SM100)"
     /*0000*/                   LDC R1, c[0x0][0x37c] ;
     /*0010*/                   S2R R9, SR_TID.X ;
     /*0020*/                   S2UR UR6, SR_CTAID.X ;
     /*0030*/                   LDCU.64 UR4, c[0x0][0x358] ;
     /*0040*/                   LDC R0, c[0x0][0x360] ;
     /*0050*/                   LDC.64 R2, c[0x0][0x380] ;
     /*0060*/                   LDC.64 R4, c[0x0][0x388] ;
     /*0070*/                   IMAD R9, R0, UR6, R9 ;
     /*0080*/                   LDC.64 R6, c[0x0][0x390] ;
     /*0090*/                   IMAD.WIDE R2, R9, 0x4, R2 ;
     /*00a0*/                   LDG.E R2, desc[UR4][R2.64] ;
     /*00b0*/                   IMAD.WIDE R4, R9, 0x4, R4 ;
     /*00c0*/                   LDG.E R5, desc[UR4][R4.64] ;
     /*00d0*/                   IMAD.WIDE R6, R9, 0x4, R6 ;
     /*00e0*/                   FADD R9, R2, R5 ;
     /*00f0*/                   STG.E desc[UR4][R6.64], R9 ;
     /*0100*/                   EXIT ;
     /*0110*/                   BRA 0x110;
```

PTX for the same function, from the same sample output:

```
.version 8.8
.target sm_100
.address_size 64
//
.visible .entry _Z3addPfS_S_(
.param .u64 .ptr .align 1 _Z3addPfS_S__param_0,
.param .u64 .ptr .align 1 _Z3addPfS_S__param_1,
.param .u64 .ptr .align 1 _Z3addPfS_S__param_2
)
{
.reg .b32 %r<5>;
.reg .f32 %f<4>;
.reg .b64 %rd<11>;
ld.param.u64 %rd1, [_Z3addPfS_S__param_0];
ld.param.u64 %rd2, [_Z3addPfS_S__param_1];
ld.param.u64 %rd3, [_Z3addPfS_S__param_2];
cvta.to.global.u64 %rd4, %rd3;
cvta.to.global.u64 %rd5, %rd2;
cvta.to.global.u64 %rd6, %rd1;
mov.u32 %r1, %tid.x;
mov.u32 %r2, %ctaid.x;
mov.u32 %r3, %ntid.x;
mad.lo.s32 %r4, %r2, %r3, %r1;
mul.wide.s32 %rd7, %r4, 4;
add.s64 %rd8, %rd6, %rd7;
ld.global.f32 %f1, [%rd8];
add.s64 %rd9, %rd5, %rd7;
ld.global.f32 %f2, [%rd9];
add.f32 %f3, %f1, %f2;
add.s64 %rd10, %rd4, %rd7;
st.global.f32 [%rd10], %f3;
ret;
}
```

-> Establishes: a complete, NVIDIA-published PTX/SASS pair for one tiny kernel (`add(float*, float*, float*)`, mangled `_Z3addPfS_S_`). This is the best worked example for the "how to read PTX" chapter. Reading it (my gloss, line by line from the two listings): the index is `ctaid.x * ntid.x + tid.x` (`mad.lo.s32`; in SASS `IMAD R9, R0, UR6, R9`), it is scaled by 4 bytes (`mul.wide.s32 ..., 4`; SASS `IMAD.WIDE ..., 0x4, ...`), two floats are loaded from global memory (`ld.global.f32`; SASS `LDG.E`), added (`add.f32`; SASS `FADD`) and stored (`st.global.f32`; SASS `STG.E`). PTX uses unlimited virtual registers (`%r<5>`, `%f<4>`, `%rd<11>`); SASS uses physical ones (`R0`..`R9`, uniform `UR4`, `UR6`). The mapping of opcodes is my reading of the two listings side by side; NVIDIA prints them together but does not annotate the correspondence.

**S33c - CUDA Binary Utilities, 4. Instruction Set Reference** (same file, from line 747)

> This section contains instruction set reference for NVIDIA® GPU architectures.

> The Turing architecture (Compute Capability 7.5) have the following instruction set format: (instruction) (destination) (source1), (source2) ... Valid destination and source locations include: RX for registers URX for uniform registers SRX for special system-controlled registers PX for predicate registers c[X][Y] for constant memory

-> Establishes: the SASS reference exists, is on the same page (section 4), and gives the operand notation: `RX` registers, `URX` uniform registers, `SRX` special registers, `PX` predicates, `c[X][Y]` constant memory. The page has four tables: Turing, "NVIDIA Ampere GPU and Ada", Hopper, and "Blackwell and Rubin".

Opcode meanings needed to read the sample above, from the Hopper and "Blackwell and Rubin" tables (each is an opcode cell followed by its description cell; copied pairwise):

| Opcode | NVIDIA's description |
|---|---|
| `LDC` | Load Constant |
| `LDCU` | Load a Value from Constant Memory into a Uniform Register |
| `S2R` | Move Special Register to Register |
| `S2UR` | Move Special Register to Uniform Register |
| `IMAD` | Integer Multiply And Add |
| `LDG` | Load from Global Memory |
| `STG` | Store to Global Memory |
| `FADD` | FP32 Add |
| `EXIT` | Exit Program |
| `BRA` | Relative Branch |
| `NOP` | No Operation |
| `HMMA` | Matrix Multiply and Accumulate |
| `LDGSTS` | Asynchronous Global to Shared Memcopy |
| `LDS` / `STS` | Load within Shared Memory Window / Store to Shared Memory |
| `UTMALDG` | Tensor Load from Global to Shared Memory |
| `UTCHMMA` (Blackwell and Rubin table) | Uniform Matrix Multiply and Accumulate |

-> Establishes: enough vocabulary to read a SASS dump of an inference kernel: `LDG`/`STG` are global-memory traffic (the bandwidth-bound part), `LDGSTS` and `UTMALDG` are the asynchronous global-to-shared copies that pipelines are built from, `HMMA`/`UTCHMMA` are the tensor-core matmuls. The table gives one-line descriptions only; operand semantics and timing are not documented there.

**S33c - nvdisasm features**

> nvdisasm is capable of generating control flow of CUDA assembly in the format of DOT graph description language.

```
nvdisasm -cfg a.cubin | dot -ocfg.png -Tpng
```

-> Establishes: `nvdisasm -cfg` draws a kernel's control-flow graph; the same section lists "Register life range information (-plr)" and "Source line information (-g / -gi / -gp)".

**S51 - when people hand-inspect PTX: evidence from a real inference kernel build** (`research/inference-src/megakernels-code/demos_low-latency-llama_Makefile.txt`, Hazy Megakernels repo, `demos/low-latency-llama/Makefile`)

> NVCCFLAGS=-DNDEBUG -Xcompiler=-fPIE --expt-extended-lambda --expt-relaxed-constexpr -Xcompiler=-Wno-psabi -Xcompiler=-fno-strict-aliasing --use_fast_math -forward-unknown-to-host-compiler -O3 -Xnvlink=--verbose -Xptxas=--verbose -Xptxas=--warn-on-spills -std=c++20 -x cu -lrt -lpthread -ldl -lcuda -lcudadevrt -lcudart_static -lcublas -lineinfo

-> Establishes: a primary example of the practice. The megakernel's own build passes `-Xptxas=--verbose -Xptxas=--warn-on-spills` (the two ptxas options documented in S32c), i.e. its authors watch register use and spills on every build. Together with S49 ("our megakernel still has register spills and other low-level problems") this is the retrieved evidence for "when people look below C++": register pressure in very large fused kernels.

**S51 - inline PTX in the megakernel source** (`megakernels-code/include_megakernel.cuh.txt`)

> asm volatile("fence.proxy.async.shared::cta;\n" ::: "memory");

> asm volatile("trap;");

-> Establishes: the megakernel interpreter itself contains hand-written PTX (`fence.proxy.async`, the instruction S31 9.7.17 lists as part of the async-proxy protocol, and `trap`). Inline PTX (S34) is used where CUDA C++ has no spelling for the instruction.

**P1c - Ada-MK (arXiv 2605.11581), Sec 1** (`papers/inf-2605.11581.txt`)

> the Ada architecture natively lacks TMA hardware support, requiring PTX assembly and hand-crafted software pipelines to emulate asynchronous data movement; its on-chip shared memory is only half that of the H100 (128 KB vs. 227 KB)

-> Establishes: a second retrieved case of hand-written PTX in production inference work: on Ada-generation GPUs (L20) the authors write PTX to emulate asynchronous copies that Hopper has in hardware. Also gives shared-memory sizes per SM as these authors state them: 128 KB (Ada) vs 227 KB (H100).

### 7.3 Megakernels, deepened

#### S52 Figure 1 of the Hazy "No Bubbles" post, read from the image

Local copy: `research/inference-src/hazy-result.png` (the post's `/static/posts/2025-05-27-no-bubbles/result.png`). Title on the chart: "Llama-1B (BF16) Batch-Size 1, Decoding Throughput"; y axis "Fwd/s" (forward passes per second); x axis GPU.

| GPU | vLLM | SGLang | Megakernel |
|---|---|---|---|
| H100 | about 480 | about 690 | about 1,010 |
| B200 | about 415 | about 975 | about 1,495 |

-> Establishes: the chart values, as **read off the bars by eye** (gridlines every 200; error of perhaps +/-15). They are consistent with the post's prose: 1,010/480 = 2.1 ("almost 2.5x" in the prose is generous), 1,010/690 = 1.46 ("over 1.5x" is slightly generous), 1,495/415 = 3.6 ("over 3.5x"), 1,495/975 = 1.53; under 1 ms on H100 (1/1,010 s = 0.99 ms) and "under 680 microseconds" on B200 (1/1,495 s = 0.67 ms). Against S26's own roofline of ~1,350 passes/s on H100, 1,010 is 75%, matching the "78% of memory bandwidth" claim to within read-off error. A chapter may plot these values only if it labels them "read from the published chart".

`research/inference-src/hazy-kernel_boundaries.png` is the post's Figure 2: one Llama-1B block drawn as Input -> RMS Norm -> QKV Matmul -> RoPE -> Attention -> O Proj -> + -> RMS Norm -> Up Proj / Gate Proj -> SiLU -> Down Proj -> +, with red boxes marking example kernel boundaries (RMS Norm; QKV Matmul; RoPE; Attention; O Proj with the residual add; RMS Norm; Up Proj; Gate Proj; SiLU; Down Proj with the residual add). A site visualization can redraw this from the description.

#### S26b further passages from the same post (`hazy-nobubbles.txt`)

> As we described earlier, decoding a single sequence with Llama-1B is a purely memory-bound workload: our performance depends on being able to always be loading weights from GPU global memory.

-> Establishes: the workload class the first megakernel targets.

> Taken together, these form the "memory pipeline bubbles" our title references – and they represent a key reason that we're not always loading from memory.

-> Establishes: the term "pipeline bubble" = a period in which the SM is not loading from memory because of a kernel boundary.

> Traditional kernel fusion generally merges just two or three operations together. In contrast, we need to fuse about a hundred.

-> Establishes: the difference between ordinary kernel fusion (S46, S54 fusions) and a megakernel is scale: 2-3 ops vs ~100.

> The reason why a megakernel lets us solve this problem is that we can pipeline memory loads across instructions: our interpreter will start loading the model weights for an instruction as soon as it can, even if a previous instruction is still finishing up (e.g. storing out its results to global memory).

-> Establishes: the mechanism that actually buys the speed: cross-instruction pipelining of weight loads.

> In a naive implementation using PDL, one must await completing the whole hidden state before beginning the down projection matrix multiply. We instead produce and consume the intermediate state in four chunks, each with their own counter. This way, an instruction for the down projection only needs to wait for its input chunk to finish.

-> Establishes: a concrete example of fine-grained dependency (four chunks, four counters) that a kernel boundary cannot express.

> 80 microseconds are on setup and various other overheads (e.g. passing instruction barriers, marking pages as complete, etc.)

-> Establishes: the fifth item of the B200 breakdown (the first pass's gloss mentioned it without the quote). The five items as the post gives them: 250 + 200 + 30 + 40 + 80 = 600 microseconds.

#### S51 Megakernels source (HazyResearch/Megakernels, files fetched from raw.githubusercontent.com into `research/inference-src/megakernels-code/`)

Read: `include/megakernel.cuh`, `include/config.cuh`, `include/controller/controller.cuh`, `megakernels/instructions.py`, `megakernels/demos/latency/instructions.py`, `megakernels/scheduler.py` (function list), `megakernels/dispatch.py`, `megakernels/scripts/generate.py` (mode switch), `demos/low-latency-llama/Makefile`. Not read line by line: the per-instruction `.cu` files, loader/storer/consumer headers (not downloaded).

**S51 - include/config.cuh (default_config)**

> static constexpr int INSTRUCTION_PIPELINE_STAGES = 2;

> static constexpr int INSTRUCTION_WIDTH = 32; // 128 bytes per instruction.

> // One controller warp, one load warp, one store warp, and one mma warp. static constexpr int NUM_CONSUMER_WARPS = 16; static constexpr int NUM_WARPS = 4 + NUM_CONSUMER_WARPS;

> static constexpr int PAGE_SIZE = 16384; static constexpr int NUM_PAGES = DYNAMIC_SHARED_MEMORY / PAGE_SIZE; static_assert(NUM_PAGES == 13, "NUM_PAGES must be 13");

> static constexpr int CONSUMER_REGISTERS = 104; static constexpr int NON_CONSUMER_REGISTERS = 64;

-> Establishes: the interpreter's shape, from code: an instruction is 32 ints (128 bytes); the instruction pipeline is 2 stages deep (the next instruction is set up while the current one runs); each SM's block has 20 warps = 16 "consumer" warps that compute plus 4 specialised warps; shared memory is cut into 13 pages of 16,384 bytes (matches the post's "13 16KiB pages"); consumer warps get 104 registers per thread and the others 64.

**S51 - include/megakernel.cuh (warp specialisation, verbatim excerpt)**

```
    if (kittens::warpid() < config::NUM_CONSUMER_WARPS) {
        kittens::warpgroup::increase_registers<config::CONSUMER_REGISTERS>();
        ::megakernel::consumer::main_loop<config, globals, ops...>(g, mks);
    } else {
        kittens::warpgroup::decrease_registers<config::NON_CONSUMER_REGISTERS>();
        switch (kittens::warpgroup::warpid()) {
        case 0:
            ::megakernel::loader::main_loop<config, globals, ops...>(g, mks);
            break;
        case 1:
            ::megakernel::storer::main_loop<config, globals, ops...>(g, mks);
            break;
        case 2:
            ::megakernel::launcher::main_loop<config, globals, ops...>(g, mks);
            break;
        case 3:
            ::megakernel::controller::main_loop<config, globals, ops...>(g,
                                                                         mks);
            break;
```

-> Establishes: "warp specialisation" in code: inside one thread block, warps take fixed roles (consumer, loader, storer, launcher, controller), each running its own loop for the life of the kernel. The loader pulls weights from global memory, consumers compute, the storer writes results, the controller fetches and decodes instructions.

**S51 - include/megakernel.cuh (the kernel entry)**

> __launch_bounds__(config::NUM_THREADS, 1) __cluster_dims__(config::CLUSTER_BLOCKS) __global__ void mk(const __grid_constant__ globals g) {

-> Establishes: the whole model runs inside one `__global__` function `mk`, templated on the list of instruction types (`ops...`). `__launch_bounds__(NUM_THREADS, 1)` asks for one block per SM.

**S51 - include/controller/controller.cuh (controller loop comments, in order)**

> // Step 0. if the slot was used in the previous iteration, wait for the // previous instruction to complete & invalidate its semaphores

> // Step 1. Load instructions (no semaphores used)

> // Step 2. Establish physical page order

> // Step 3. Construct semaphores

> // Step 4. Let the rest of the world know that next instruction is // ready to roll!

-> Establishes: the fetch-decode loop of the on-GPU interpreter: fetch the instruction, remap shared-memory pages from the previous instruction, build semaphores, signal the other warps. This is the "controller" row of the timeline in S49.

**S51 - megakernels/demos/latency/instructions.py (opcodes)**

The file defines one Python dataclass per instruction with a fixed opcode: `LayerNorm_QKV_MatVecRopeAppend` (opcode 1), `PartialAttention` (2), `AttentionReduction` (3), `O_ProjResidual` (4), `LayerNormDoubleMatVecSiLU` (5), `DownProjResidual` (6), `RMS_LM_Head` (7); `NoOp` is opcode 0 in `megakernels/instructions.py`. Docstring of the first:

> attention: layernorm + qkv matvec + rope on q and k + append k and v to kv cache

-> Establishes: the seven instructions of S26 exist as opcodes 1-7, and the first one also appends K and V to the KV cache. Each instruction class has a `cost()` method (e.g. blocks x block size x hidden size) that the Python scheduler uses to balance SM queues.

**S51 - megakernels/scheduler.py and scripts/generate.py**

The scheduler file defines `assign_dag_to_sms`, `round_robin_assign_to_sms`, `zig_zag_assign_to_sms`, `wave_assign_to_sms` and `pool_assign_to_sms`. `generate.py` switches on `config.mode`:

```
    match config.mode:
        case "torch":
            gen = PyTorchGenerator(model)
        case "pyvm":
            interpreter = make_pyvm_interpreter(config.setting)
            gen = PyVM_Generator(model, interpreter, schedule)
        case "mk":
            interpreter = make_mk_interpreter(config.setting, config.mk_dir)
```

-> Establishes: resolves the first pass's open question about other modes. Three modes: `torch` (plain PyTorch), `pyvm` (a Python interpreter that executes the same instruction schedule, useful as a readable reference), `mk` (the CUDA megakernel). `megakernels/dispatch.py` maps two settings, `"latency"` and `"throughput"`, to their own schedule builders and interpreters. Default model in the script is `meta-llama/Llama-3.2-1B-Instruct`; an `l8` helper selects `meta-llama/Llama-3.1-8B-Instruct`.

**S51 - Makefile GPU targets (verbatim)**

```
ifeq ($(GPU),4090)
NVCCFLAGS+= -DKITTENS_4090 -arch=sm_89
else ifeq ($(GPU),A100)
NVCCFLAGS+= -DKITTENS_A100 -arch=sm_80
else ifeq ($(GPU),H100)
NVCCFLAGS+= -DKITTENS_HOPPER -arch=sm_90a
else
NVCCFLAGS+= -DKITTENS_HOPPER -DKITTENS_BLACKWELL -arch=sm_100a
endif
```

-> Establishes: the Makefile has branches for `4090` (sm_89) and `A100` (sm_80) besides `H100` (sm_90a) and the default (sm_100a), although the README (S27) lists only H100 and B200. There is no branch for the RTX PRO 6000 Blackwell that Google Cloud's G4 uses (S43); whether the default `sm_100a` build runs on it is not confirmed. Whether the 4090/A100 branches still build is not confirmed either (the README does not mention them).

#### S50 ThunderMLA (Hazy Research, 2025-03-04): where the megakernel idea first appears

URL https://hazyresearch.stanford.edu/blog/2025-03-04-thundermla, local `research/inference-src/hazy-thundermla.txt`.

> ThunderMLA is a completely fused "megakernel" for decode that's 20-35% faster than DeepSeek's FlashMLA on diverse workloads.

> With 4 new tokens, FlashMLA runs in 52 us on an SXM H100, achieving just 144 TFLOPS and 1199 GB/s (out of the 939 TFLOPS / 3300 GB/s advertised by NVIDIA).

> Instead of launching separate kernels, we fuse them into a single "megakernel," and then pass this megakernel its instructions at runtime through an instruction tensor, which in turn can dramatically modify its behavior. Within the megakernel, GPU SMs read from this instruction tensor, decide what work to perform next, and then execute it.

-> Establishes: the earliest Hazy use of "megakernel" (attention decode only), the instruction-tensor idea, and a concrete utilisation number: a good attention kernel on an H100 used 144 of 939 TFLOPS and 1,199 of 3,300 GB/s on a small decode workload.

#### S48/S49 Hazy throughput megakernel (2025-09-28): tensor-parallel Llama-70B on 8 H100s

S48 intro post "How Many Llamas Can Dance in the Span of a Kernel?" https://hazyresearch.stanford.edu/blog/2025-09-28-tp-llama-intro (`hazy-2025-09-28-tp-llama-intro.txt`); S49 main post "We Bought the Whole GPU, So We're Damn Well Going to Use the Whole GPU" https://hazyresearch.stanford.edu/blog/2025-09-28-tp-llama-main (`hazy-2025-09-28-tp-llama-main.txt`, 24 min read). Authors Spector, Juravsky, Sul, Lim, Dugan, Arora, Ré.

**S48 - what the second megakernel handles**

> Today, we're excited to release code for a throughput-focused, tensor-parallel, Llama-70B megakernel, and have integrated it into a state-of-the-art inference engine.

> 8-GPU tensor parallel, 16-bit inference. Arbitrary batch sizes. Mixed prefill + decode. Paged KV caching. Overlapped compute + inter-GPU communication. CPU-side pipelining to hide batch scheduling costs.

-> Establishes: megakernels are no longer batch-1 only. This is the answer to the first pass's "production megakernel claims are unverified": batching, mixed prefill and decode, paged KV cache and multi-GPU are all implemented in the released research code.

**S49 - TLDR and honesty note**

> When integrated into the Tokasaurus inference engine, our megakernel can outperform SGLang by >22% on end-to-end throughput (measured as time to finish 65,536 prompts from the ShareGPT benchmark). We're releasing the code here; please be warned that this really is research code; it is sensitive to compiler versions, GPU setup, and sometimes even being looked at the wrong way, and we have no intention whatsoever of supporting it.

-> Establishes: headline (+22% vs SGLang end to end) and the authors' own warning that this is unsupported research code.

**S49 - Table 4 (verbatim rows)**

```
System | Input Throughput (Tokens/s) | Output Throughput (Tokens/s) | Total Throughput (Tokens/s) |
SGLang | 11,783 | 7,387 | 19,170 |
Megakernel | 14,425 | 9,043 | 23,468 |
```

-> Establishes: Llama-70B, 8 x H100, 65,536 ShareGPT prompts: SGLang 19,170 total tokens/s, megakernel 23,468 (ratio 1.224). These are the only absolute large-model, multi-GPU throughput numbers in this file, and they feed the cost example in section 7.6. The chart `hazy-tp-results.png` ("Llama-70B Throughput on 64k ShareGPT Prompts") shows the same six values.

**S49 - why throughput is a different problem**

> With large-batch Llama-70B inference, our workload is much more heterogeneous. Large portions of it (e.g. matrix multiplies, attention prefill) are compute-bound. Other parts (e.g. attention decode, RMS norm) are still bottlenecked by global memory bandwidth. Additionally, by distributing our model across multiple GPUs, we now need to perform cross-GPU communication that throttles the NVLink connections between devices. By running these components sequentially, we've paid for the whole GPU, but are only using little bits and pieces of it at a time.

-> Establishes: at large batch the goal changes from "never stop loading weights" to "use tensor cores, memory bandwidth and NVLink at the same time".

**S48 - the three kinds of overlap and what each replaces**

> Intra-SM overlapping. Traditional systems use CUDA Graphs to minimize kernel launch overhead and keep the SMs busy. You trace your computation graph once, then replay it with new inputs. In our megakernel approach, we simply eliminate all kernel launches—we explicitly schedule when each warp performs each operation, overlapping memory transfers with computation.

> Cross-SM overlapping. When you need producer-consumer patterns across different SMs, traditional approaches use sequential kernels, which leads to stragglers while each kernel finishes execution. Our megakernel handles this through dynamically scheduled instruction assignments.

> Cross-GPU overlapping. Multi-GPU systems traditionally use CUDA streams to overlap communication with computation. While one stream runs NCCL allreduce, another processes the next layer. This requires the CPU scheduler to carefully manage dependencies and timing. In our approach, we issue remote loads and stores directly from within the kernel.

-> Establishes: a three-row table for a chapter: level (within SM / across SMs / across GPUs), conventional tool (CUDA Graphs / sequential kernels / CUDA streams + NCCL), megakernel replacement (warp-level scheduling / instruction queue / in-kernel remote loads and stores).

**S48 - why an interpreter is affordable**

> What makes this possible is that our instructions are really big, operating at the granularity of dozens of microseconds, which helps amortize the modest overhead of the interpreter.

-> Establishes: the interpreter overhead is amortised because each instruction is tens of microseconds of work.

**S49 - instruction definition**

> Each instruction specifies a unit of work that would traditionally be performed by a thread block, e.g. compute an output tile for a matrix multiplication. Furthermore, each instruction is organized into dedicated sections, e.g. a load function that reads from global memory, a compute function, and a store function that writes out results.

-> Establishes: instruction = one thread block's worth of work, with load / compute / store sections.

**S49 - latency vs throughput instruction sets**

> Most of our instructions for low-latency centered around matrix-vector multiplication, rather than the matrix-matrix multiplications we do here.

> For example, our QKV matrix-vector product fused the RMS norm into its beginning, saving an instruction boundary, but performing identical RMS computations over a hundred times. When focusing on throughput, this recomputation is not worth it.

-> Establishes: batch 1 is matrix x vector (memory-bound); a batch is matrix x matrix (compute-bound, tensor cores). The latency kernel even recomputes the RMS norm over a hundred times to avoid a memory round trip, which makes sense only when memory traffic, not arithmetic, is the limit.

**S49 - measured transition between two instructions (profile, single SM)**

> In this ablated profile, the store must finish, instruction be torn down, next instruction set up, and memory loaded, before matrix multiplies can begin again. Whereas with instruction pipelining enabled, the extra gap between consecutive matrix multiply stages is just 3.4 microseconds, without the pipeline, this gap jumps to 10.2 microseconds -- meaning this optimization alone reduces runtime by over 7% on these instructions.

-> Establishes: a measured bubble: 10.2 microseconds between matmul stages without inter-instruction pipelining vs 3.4 with it. The post's timeline table (same file, lines 101-149) gives event-by-event timings over about 12 microseconds (loader issues loads, controller sets up the next instruction at +3.23 us, storer releases pages at +9.09 and +10.18 us); a visualization can be built from that table.

**S49 - Table 1, pipelining ablation (verbatim)**

```
Batch size | Best config | Best config minus pipelining | % Difference |
1024 | 18,676 | 18,201 | 2.5% |
2048 | 26,388 | 24,641 | 6.6% |
4096 | 29,214 | 28,426 | 2.7% |
8192 | 31,516 | 29,607 | 6.1% |
```

-> Establishes: decode tokens/s on 8 H100s for a short test workload at batch 1,024 to 8,192, and that pipelining is worth 2.5-6.6%. Also a clean illustration of throughput saturating with batch size: 18,676 -> 26,388 -> 29,214 -> 31,516 tokens/s for 1x, 2x, 4x, 8x the batch. The workload is the authors' toy ("Prefill "tell me a funny joke about cookies", 30 decode tokens"), not a serving trace.

**S49 - global work queue**

> When an SM needs to fetch a new instruction to run, it atomically increments a global instruction counter that keeps track of the next instruction to be assigned. This approach is automatically robust to jitter in the execution across different SMs; if one SM is slow to finish its instruction relative to others, it will simply delay its request for new work, allowing other SMs to pick up the slack. This solution wasn't possible for our low-latency megakernel, because the runtime of each instruction was so fast that the latency of this atomic increment would be prohibitive.

**S49 - Table 2 (verbatim; the first row is printed in the source with the columns apparently swapped)**

```
Batch size | Best config | Best config without GWQ | % Difference |
1024 | 18,320 | 18,676 | -1.9% |
2048 | 26,388 | 25,518 | 3.3% |
4096 | 29,214 | 27,372 | 6.3% |
8192 | 31,516 | 27,033 | 14.2% |
```

-> Establishes: dynamic work stealing (one atomic counter) beats static per-SM queues by 14.2% at batch 8,192 and loses slightly at batch 1,024. Static scheduling for latency, dynamic for throughput.

**S49 - Table 3, interleaving ablation (verbatim)**

```
Batch size | Best config | Best config minus interleaving | % Difference |
1024 | 18,676 | 18,663 | 0.1% |
2048 | 26,388 | 26,388 | 0.0% |
4096 | 29,214 | 28,520 | 2.4% |
8192 | 31,516 | 29,492 | 6.4% |
```

-> Establishes: letting different SMs run different instruction types at the same moment (memory-bound RMS norm beside compute-bound matmul) is worth 6.4% at batch 8,192 and nothing at small batch.

**S49 - CPU side and remaining problems**

> To evaluate our megakernel, we integrated it into Tokasaurus, which helps schedule batches of prefill and decode, alongside KV pages. This also allows us to schedule megakernel instructions on the CPU while the previous batch is running on the GPUs; with 64 threads generating instructions in C++, we generally find >90% CPU idle time.

> Our scheduling heuristics are quite simple, our instructions frequently stall on synchronizations that could likely be hidden better, and our megakernel still has register spills and other low-level problems.

> a key challenge of writing megakernels is that there is tremendous complexity in both designing these custom instruction sets, and coordinating (and especially debugging) synchronization patterns across GPUs.

-> Establishes: the engine (batching, KV pages) stays on the CPU and feeds the kernel an instruction schedule per batch; the authors list register spills and synchronisation stalls as open problems and name complexity and debugging as the main cost of the approach.

**S49 - design trade stated with a number**

> When using 8 GPUs, this reduces the network traffic by a factor of 8, which makes it much easier to hide the cost of communication cost by overlapping it with matrix multiplications. Note that the downside of this approach is it reduces the maximum batch size by about 15%, because replicating the O projection weights consumes an additional 9 GB of memory per GPU.

-> Establishes: an example of a systems trade: replicate one weight matrix on every GPU (9 GB each, about 15% less batch) to cut inter-GPU traffic 8x.

#### P1 The 2026 megakernel papers (all eight PDFs downloaded to `papers/inf-<id>.pdf`; abstract and first page of the introduction read for each; bodies not read unless a section is cited)

**P1a - Event Tensor, arXiv 2604.13327v2 (CMU, SJTU, NVIDIA and others; "Proceedings of the 9 th MLSys Conference, Bellevue, WA, USA, 2026")**

> Recent megakernel techniques fuse multiple operators into a single persistent kernel to eliminate launch gaps and expose inter-kernel parallelism, but struggle to handle dynamic shapes and data-dependent computation in real workloads. We present Event Tensor, a unified compiler abstraction for dynamic megakernels.

> Each kernel launch typically incurs 5–10 µs of latency, while the fastest kernels may complete in 2 µs, making the launch overhead dominant.

> However, CUDA Graphs preserve kernel boundaries and thus cannot expose inter-kernel parallelism.

-> Establishes: a compiler line of work (dynamic shapes, data-dependent control such as MoE routing); a second, independent launch-cost figure (5-10 us per launch when launched from the host, vs Hazy's 2.1 us on a stream / 1.3 us in a CUDA graph for a dummy kernel on H100: different measurement setups, do not average them); and the crisp statement of what CUDA Graphs cannot do.

**P1b - Perseus, "Eliminating Hidden Serialization in Multi-Node Megakernel Communication", arXiv 2605.00686 (Cornell)**

> Recent megakernel designs for Mixture-of-Experts (MoE) inference fuse expert computation with fine-grained, GPUinitiated communication into a single persistent GPU kernel, and outperform collective-based MoE on a single node by overlapping data transfer with compute at tile granularity. This benefit does not carry over cleanly to multi-node inference, where experts span many nodes connected by an RDMA fabric. Communication-bound MoE models regress by up to 10× on 8 nodes, and the regression worsens with node count.

-> Establishes: MoE megakernels exist and work within one node; across nodes they can regress up to 10x until the network signalling is fixed (the paper's contribution, "up to 10.3× end-to-end speedup" on proxy-based transports per its abstract).

**P1c - Ada-MK, arXiv 2605.11581 (Baidu)**

> Yet every token generated during the decode phase triggers thousands of kernel launches, and kernel launch overhead alone can account for 14.6% of end-toend inference time.

> Profiling Qwen2.51.5B with Nsight Systems under TensorRT-LLM reveals that kernel launch overhead accounts for approximately 14.6% of end-to-end inference time (1,655,550 launches consuming ∼3.3 s).

> On an NVIDIA L20, Ada-MK improves single-batch throughput by up to 23.6% over vanilla TensorRT-LLM and 50.2% over vLLM, achieving positive gains across all tested scenarios—the first industrial deployment of MegaKernel in a commercial online advertising system.

> MegaKernel achieves single-launch persistent computation through Persistent Kernels, constructs producer– consumer pipelines via Warp Specialization, and overlaps computation with memory access through TMA and asynchronous I/O [9].

-> Establishes: (1) a measured launch-overhead share on a small model: 1,655,550 launches taking about 3.3 s = 14.6% of inference time (about 2 us per launch by division; my arithmetic); (2) a claimed production deployment (advertising, 1-5 ms latency budget per the introduction) on a mid-range GPU (L20), with gains of up to 23.6% over TensorRT-LLM and 50.2% over vLLM at batch 1; (3) a one-sentence definition of the three ingredients: persistent kernel, warp specialisation, asynchronous memory movement. The text extraction drops a hyphen/space in "end-toend" and "Qwen2.51.5B" (Qwen2.5-1.5B); quote as extracted or re-read the PDF page.

**P1d - AutoMegaKernel, arXiv 2606.09682 (RightNow AI)**

> Single-stream LLM decode is bandwidth-bound: each token streams the whole weight set through the SMs once, so the latency floor is weights/HBM bandwidth. Standard execution launches one kernel per operator and round-trips activations through HBM between every op.

> It trails cuBLAS on the training-class A100/H100, where the harness localizes the crossSM-sync bottleneck, the honest boundary, which we disclose rather than hide.

> The optimized bf16 GEMV reaches ≈460 GB/s (63% of measured peak) versus a cuBLAS ceiling of ≈90%; we report the gap plainly.

-> Establishes: the cleanest one-line statement of the roofline (latency floor = weight bytes / HBM bandwidth), and a negative result worth teaching: an automatically generated megakernel beat CUDA-graphed cuBLAS on inference-class GPUs (L4 up to 1.33x, L40S 1.25-1.27x, per the abstract, in a W8A16-vs-bf16 comparison on random weights) but lost on A100/H100. Megakernels are not automatically faster.

**P1e - ForgeMegakernel, arXiv 2609.12379 (Tsinghua and others)**

> On an H100 GPU, this approach requires 280–448 kernel launches per decoded token. Each kernel launch incurs startup and retirement overhead, making the decoding step take 1.06–1.45× than a single persistent-kernel execution that transfers the same number of bytes. Moreover, in the 280-launch case, 158 launches execute small RMSNorm, RoPE, or KV-store kernels. These kernels induce memory transfer of intermediate values between HBM and shared memory, which accounts for one-fifth of the per-token decoding latency.

> The generated megakernels achieved 50.5–85.9% MBU and geometric mean speedups of 1.21× over SGLang 0.5.18 and 1.54× over a megakernel compiler under identical configurations.

> Handwritten implementations [11, 12], built on optimized operators and tile-based programming languages [13–15], achieve 74–78% of H100 memory bandwidth. However, these implementations lack reusability: each targets a single model, and adapting it to a different model requires weeks of specialist effort.

-> Establishes: counts for a chapter: 280-448 kernel launches per decoded token in vLLM/SGLang-style engines on H100 (this paper's measurement), 158 of 280 being tiny norm/RoPE/KV-store kernels; the metric MBU (memory bandwidth utilisation); megakernels generated by coding agents with a test oracle reaching 50.5-85.9% MBU and 1.21x over SGLang 0.5.18 (geometric mean, 14 decode operations, models 0.6B-13B).

**P1f - MegaFlux, arXiv 2610.00671 (Princeton, NVIDIA)**

> MegaFlux extends TensorRT-LLM’s CuTeDSL MegaMoE forward kernel and introduces a new backward MoE megakernel.

> Integrated into vLLM for DeepSeek-V4-Pro prefill, MegaFlux delivers 1.13–1.26× median end-to-end speedups over fixed placement.

-> Establishes: by autumn 2026 an MoE megakernel ("MegaMoE", written in CuTeDSL) ships inside NVIDIA's TensorRT-LLM according to this paper, and megakernels are being integrated into vLLM for MoE layers. (vLLM's README, S7, independently lists "Optimized GEMM/MoE kernels ... using CUTLASS, TRTLLM-GEN, CuTeDSL".) "TensorRT-LLM ships MegaMoE" rests on this paper's sentence; TensorRT-LLM's own docs were not opened.

**P1g - "One Megakernel is Not Enough", arXiv 2610.35336 (NVIDIA)**

> A megakernel is a large monolithic kernel that fuses multiple kernels/operators into a single persistent kernel. We show that the best configuration is a composition of multiple megakernels with no overlapping conventional graph component, or a fully conventional graph.

> Existing megakernel designs usually fuse the decode phase and leave prefill to conventional execution or out of scope.

> Qwen3-TTS [6] needs four up to batch 32 and none from batch 48, where the same cuts make it slower.

-> Establishes: a compact definition; the observation that megakernels usually cover decode only; and evidence that the right number of megakernels depends on batch size (four at batch <= 32, zero from batch 48 for one model). Fusion boundaries are a tuning decision, not a rule.

**P1h - Weave, arXiv 2611.27765 (SJTU and others)**

> Under expert parallelism (EP), state-of-the-art systems fuse each MoE layer into a persistent megakernel for high performance.

> under EP8 over DeepGEMM-MegaMoE, it speeds up the MoE layer by 1.30× geomean and up to 1.97× on SM103, and by 1.24× geomean and up to 1.72× on SM90

-> Establishes: by November 2026 a paper describes per-layer MoE megakernels as the state of the art under expert parallelism and competes on warp-level scheduling inside them.

**Reading of P1 as a whole (mine):** the megakernel idea moved in about 18 months from a hand-written batch-1 demo (S26, May 2025) to (a) compilers and generators (MPK S30, Event Tensor, AutoMegaKernel, ForgeMegakernel), (b) throughput and multi-GPU (S49), (c) MoE layers inside production engines (P1f, P1h, by those papers' account), (d) reported industrial use at small scale (P1c). Reported gains are modest and regime-dependent: 1.0-1.7x (S30), about 1.2x (S49, P1e), up to about 1.5x at batch 1 on small models (S26, P1c), and sometimes below 1 (P1d on A100/H100, P1g at large batch).

#### S54a vLLM's own position: CUDA graphs and small fusions, not a megakernel (`vllm-design_cuda_graphs.md`, `vllm-design_fusions.md`)

> `FULL_AND_PIECEWISE` — (default mode) full CUDA Graph for uniform decode, piecewise CUDA Graphs for others; generally the most performant setting, especially for low latency with small models or MoEs, but also requires the most memory and takes the longest to capture.

> In this document, we refer to pure decode (`max_query_len=1`) or speculative decode (`max_query_len =1+num_spec_tokens`) as **uniform decode** batches, and the opposite would be **non-uniform** batches (i.e., prefill or mixed prefill-decode batches).

-> Establishes: current vLLM replays a full CUDA graph for decode-only batches and piecewise graphs otherwise (default). CUDA graphs cost memory and capture time at startup.

> vLLM applies a set of kernel/operator fusions at compile time (via custom [`torch.compile`](torch_compile.md) Inductor passes) to separate optimizations from model definitions and avoid breaking layer abstractions in model code.

Rows from the Quick Reference table (verbatim cells: fusion, fused operations, default, E2E speedup):

```
| AllReduce + RMSNorm | All-reduce → RMSNorm (+residual_add) (→ quant) | O2 (Hopper/Blackwell + TP > 1) | 5-20% |
| QK Norm + RoPE      | Q/K RMSNorm → rotary embedding                 | Off by default                 | 2-3%  |
| RMSNorm + Quant     | RMSNorm (+residual add) → FP8/FP4 quant        | O1 (conditional)               | 1-4%  |
```

(Cells copied from the table; link markup and the flag, Fullgraph and num_tokens columns omitted.)

> Speedup depends heavily on the exact model, batch size, and hardware.

-> Establishes: the mainstream engine fuses two or three operators at a time and reports 1-20% end-to-end per fusion. This is the "traditional kernel fusion" S26b contrasts with fusing about a hundred operations.

### 7.4 Serving as a SaaS: current vLLM engine facts (S54, S55)

**S55 - vLLM launch blog, 2023-06-20** (https://vllm.ai/blog/2023-06-20-vllm, linked from the README as blog.vllm.ai/2023/06/20/vllm.html; `vllm-blog-2023.txt`)

> We find that existing systems waste 60% – 80% of memory due to fragmentation and over-reservation.

> Because the blocks do not need to be contiguous in memory, we can manage the keys and values in a more flexible way as in OS’s virtual memory: one can think of blocks as pages, tokens as bytes, and sequences as processes. The contiguous logical blocks of a sequence are mapped to non-contiguous physical blocks via a block table. The physical blocks are allocated on demand as new tokens are generated.

> In PagedAttention, memory waste only happens in the last block of a sequence. In practice, this results in near-optimal memory usage, with a mere waste of under 4%.

> To ensure safe sharing, PagedAttention keeps track of the reference counts of the physical blocks and implements the Copy-on-Write mechanism.

> In our experiments, vLLM achieves up to 24x higher throughput compared to HF and up to 3.5x higher throughput than TGI.

-> Establishes: the plain-language version of S8: 60-80% waste before, under 4% after; block table; reference counts and copy-on-write; 24x vs Hugging Face Transformers and 3.5x vs TGI in 2023 (LLaMA-7B on A10G, LLaMA-13B on A100 40 GB, ShareGPT lengths). Historical numbers; baselines have changed since.

**S54b - design/arch_overview.md: processes and the scheduler**

> The API server process handles HTTP requests (e.g., the OpenAI-compatible API), performs input processing (tokenization, multi-modal data loading), and streams results back to clients. It communicates with the engine core process(es) via ZMQ sockets.

> The engine core process runs the scheduler, manages KV cache, and coordinates model execution across GPU workers. It runs a busy loop that continuously schedules requests and dispatches work to the GPU workers.

> Each GPU is managed by a dedicated worker process. The worker process loads model weights, executes forward passes, and manages GPU memory.

-> Establishes: the three process kinds in vLLM V1: API server (HTTP, tokenisation, streaming), engine core (scheduler + KV cache manager, a busy loop), one worker per GPU.

> The scheduler is **token-budget-based**: each step, it fills a budget of `max_num_batched_tokens` across both running and waiting requests. There are no separate prefill and decode phases. Each request tracks how many of its tokens have been computed, and the scheduler assigns it tokens to close the gap. This single loop handles chunked prefill, prefix caching and speculative decoding.

-> Establishes: how continuous batching is implemented today: one loop, one token budget per step, prefill and decode mixed. This is the best single paragraph for a continuous-batching simulator: each request has "tokens computed so far" and "tokens needed"; every step hands out at most `max_num_batched_tokens`.

> - **FCFS** (default): requests are scheduled first-come, first-served. When the KV cache is exhausted, the last-admitted running request is preempted. - **Priority**: requests carry an integer `priority` field. When the KV cache is exhausted, the running request with the lowest priority (highest `priority` value, then latest arrival time) is preempted.

> 3. When re-admitted, it is recomputed rather than swapped back from CPU memory. Prefix caching or a KV connector can restore part of its progress immediately.

-> Establishes: scheduling policies (`--scheduling-policy`: FCFS default, or priority) and that preemption today means free the blocks and recompute; swapping to CPU (S8 sec 4.5) is no longer what the engine does.

**S54c - configuration/optimization.md: chunked prefill default and memory sizing**

> In V1, **chunked prefill is enabled by default whenever possible**. With chunked prefill enabled, the scheduling policy prioritizes decode requests. It batches all pending decode requests before scheduling any prefill operations.

> On CUDA and ROCm, vLLM sizes the KV cache from the memory actually free after CUDA graph capture and warmup (the extensible KV cache, `--enable-extensible-kv-cache`). It keeps the transient memory it measured free, plus a safety margin, so `gpu_memory_utilization` defaults to 1.0 there and doesn't need tuning to avoid out-of-memory errors.

-> Establishes: decode-first scheduling with chunked prefill on by default; the KV cache gets all GPU memory left after weights, graphs and warm-up (so "the GPU is full" at idle is normal for a vLLM server).

**S54d - design/metrics.md: prefix caching is on by default in V1** (resolves a first-pass open item)

> In V1, with prefix caching being better (zero over head) and therefore on by default, the preemption and recompute strategy should work better.

-> Establishes: prefix caching is on by default in the V1 engine, per vLLM's metrics design doc. The APC feature page (S10) still says "Set `enable_prefix_caching=True` in vLLM engine to enable APC"; the server flag pair `--enable-prefix-caching` / `--no-enable-prefix-caching` appears in the same page. For the A/B lab, turn it off explicitly with `--no-enable-prefix-caching` instead of relying on a default.

Metric names seen in `vllm-design_metrics.md` / `vllm-usage_metrics.md` (names only, copied): `vllm:time_to_first_token_seconds`, `vllm:inter_token_latency_seconds`, `vllm:request_time_per_output_token_seconds`, `vllm:request_queue_time_seconds`, `vllm:request_prefill_time_seconds`, `vllm:request_decode_time_seconds`, `vllm:num_requests_running`, `vllm:kv_cache_usage_perc`, `vllm:prefix_cache_queries`, `vllm:prefix_cache_hits`, `vllm:request_num_preemptions`, `vllm:spec_decode_num_draft_tokens`, `vllm:spec_decode_num_accepted_tokens`. (`vllm:num_requests_waiting` is named in the llm-d doc, S56.)

**S54e - design/hybrid_kv_cache_manager.md: block arithmetic**

> 3. **block size**: number of tokens inside a block

> Assume `block_size` 16, sliding window size 32, request length 112, then for the above example model, we need to allocate 11 blocks (0-6 for full, 7-8 for sw group 1, 9-10 for sw group 2).

-> Establishes: a block holds `block_size` tokens; the doc's worked example uses 16 (112 tokens -> 7 full-attention blocks). It is an example value in the doc, not a statement of the default.

**S54f - serving/parallelism_scaling.md: how a model too big for one GPU is split**

> - **Single-node multi-GPU using tensor parallel inference:** if the model is too large for a single GPU but fits on a single node with multiple GPUs, use *tensor parallelism*. For example, set `tensor_parallel_size=4` when using a node with 4 GPUs.

> if the GPUs on the node do not have NVLINK interconnect (e.g. L40S), leverage pipeline parallelism instead of tensor parallelism

-> Establishes: tensor parallelism (split each layer across GPUs, needs a fast interconnect), pipeline parallelism (split along layers), and data parallelism (replicas; `--data-parallel-size`, arch_overview). Flag: `vllm serve ... --tensor-parallel-size 4`.

**S54g - speculative decoding, real commands** (`vllm-features_speculative_decoding_draft_model.md`, `_mtp.md`, `_n_gram.md`, `_acceptance_metrics.md`)

```
vllm serve Qwen/Qwen3-4B-Thinking-2507 \
    ...
    --speculative-config '{"model": "Qwen/Qwen3-0.6B", "num_speculative_tokens": 5, "method": "draft_model"}'
```

```
vllm serve <target-model> \
  --speculative-config '{"method": "ngram", "num_speculative_tokens": 3, "prompt_lookup_min": 1, "prompt_lookup_max": 3}' \
  --per-request-spec-decode-metrics summary
```

> When speculative decoding is enabled, vLLM can report per-request acceptance metrics in the response, under `metrics.speculative_decoding`.

-> Establishes: the flag is `--speculative-config` with a JSON value; methods include `draft_model`, `ngram`, `mtp`; a per-request acceptance report exists (marked experimental in the doc). The first command is abbreviated here (lines between are in the source file, lines 31-37).

**S54h - KV cache quantisation and sleep mode**

> Quantizing the KV (Key-Value) cache to FP8 format can significantly reduce its memory footprint. This optimization enables you to store more tokens in memory, leading to improved throughput and support for longer context windows.

> vLLM's Sleep Mode allows you to temporarily release most GPU memory used by a model, including model weights and KV cache, without stopping the server or unloading the Docker container.

> Level 1 sleep will offload the model weights and discard the KV cache.

-> Establishes: FP8 KV cache (compare Strata's int8 / q4_0 / k8v4, S18); sleep mode keeps the process warm with weights in CPU RAM (level 1), which is one of the cold-start tools named in S56.

### 7.5 Multi-tenancy, routing and autoscaling (S54i, S56)

**S54i - vLLM usage/security.md, "Multi-Tenant Deployments"** (`vllm-usage_security.md`, line 658 on)

> vLLM does not provide isolation between tenants that share the same server process. Requests from different callers are scheduled together and share the same caches. Options such as `cache_salt` reduce specific cross-tenant risks, but they are not an isolation boundary.

> - Run a dedicated vLLM instance per tenant. - Place a gateway in front of vLLM that authenticates callers and scopes client-supplied cache identifiers, such as `cache_salt` and multimodal `uuid` values, per tenant.

-> Establishes: the engine's own statement on multi-tenancy: no isolation inside one server process; isolate by instance or by a gateway.

> Prefix caching reuses KV cache blocks across requests that share a common prompt prefix. In multi-tenant deployments, that reuse is a timing side channel ([CVE-2025-46570](https://github.com/vllm-project/vllm/security/advisories/GHSA-4qjh-9fv9-r85r)).

> An attacker sharing the same backend can measure differences in Time to First Token (TTFT) to infer whether a guessed prompt prefix matches another user's cached prompt: when the prefix is already cached, prefill is faster. Research has shown this signal is nearly perfectly distinguishable (ROC AUC of 0.99) at prefix lengths of just 8 tokens.

> The salt is mixed into the hash of the first KV cache block, so only requests carrying the same salt can share cached prefix blocks.

> Treat the salt as a secret.

-> Establishes: prefix caching leaks through timing across tenants (a CVE exists); the fix is a per-tenant secret `cache_salt` hashed into the first block. This is the concrete security cost of the "free lunch" in S10, and a strong teaching example of why a shared cache is a side channel. The ROC AUC figure is vLLM citing arXiv 2411.18191, which was not opened.

> The `--api-key` flag (or `VLLM_API_KEY` environment variable) provides authentication for vLLM's HTTP server, but **only for endpoints under the `/v1`, `/v2`, `/inference`, and `/cohere` path prefixes**.

> **Important:** Do not rely exclusively on `--api-key` for securing access to vLLM. Additional security measures are required for production deployments.

-> Establishes: a vLLM server is not safe to expose directly; rate limiting and authentication belong in a reverse proxy/gateway (the doc says so at lines 345 and 365).

**S56 - llm-d docs** (a Kubernetes serving stack that fronts vLLM/SGLang; pages fetched: https://llm-d.ai/docs/operations/autoscaling, https://llm-d.ai/docs/operations/traffic/flow-control, https://llm-d.ai/docs/operations/startup/model-loading-and-startup, https://llm-d.ai/docs/well-lit-paths/foundations/precise-prefix-cache-routing; local `llmd-*.txt`)

Autoscaling:

> Traditional autoscaling indicators like resource utilization metrics (CPU/GPU) are often lagging indicators — they only reflect saturation after it has already occurred, by which point latency has spiked and requests may be failing. For LLM inference, this problem is compounded by the fact that GPU utilization is often pegged near 100% during active batching regardless of actual load, making it an entirely unreliable signal.

> Effective LLM autoscaling requires proactive, SLO-aware signals that reflect the true state of the inference system — queue depth, in-flight request counts, and KV cache pressure — so that capacity can be added before end-user latency is impacted.

> An 8192-token prompt is 16x the prefill work of a 512-token one, and a request or queue-depth counter rates them the same, so the same request rate can mean a third of a replica or three replicas of prefill work.

> prefill divides the EPP's in-flight token backlog by a calibrated peakPrefillThroughput to get seconds of queue wait, comparable directly against a share of your TTFT SLO, while decode reads per-pod KV cache occupancy.

-> Establishes: resolves the first pass's "nothing retrieved on LLM-specific autoscaling signals". GPU utilisation is useless as a signal (pegged near 100% while batching); use in-flight requests, queue depth, KV cache occupancy, or better, tokens of backlog divided by measured prefill throughput (= seconds of queue, comparable to a TTFT SLO). The doc names the vLLM metrics to watch: `vllm:num_requests_waiting`, `vllm:kv_cache_usage_perc`. It also states that the KEDA-based paths support scale to zero.

Cold start:

> File caches reduce repeated downloads and JIT caches reuse compiled artifacts; backend-specific settings are noted below. These caches are separate from KV-cache management.

> vLLM's compilation cache (JIT cache) stores compiled artifacts, not model weights, to reduce compilation overhead on later starts.

The page's table of further start-up accelerators (cells copied): "Peer-to-peer weight transfer | Loading weights from storage on every replica: one seed replica loads them, peers receive them over GPU-to-GPU NIXL/RDMA", "Pod snapshots | Model download and engine initialization: new Pods restore a checkpointed, initialized model server", "Warm instances (sleep/wake) | Process start and module import: resident instances sleep and wake, and a pre-warmed launcher spawns new ones", "Warm instances with scale from zero | Idle GPU cost while keeping fast actuation".

-> Establishes: the parts of a cold start (download weights, load them to GPU, compile/capture graphs, start the process) and the named countermeasures (weight cache, compilation cache, peer-to-peer weight transfer, snapshots, sleeping warm instances). No cold-start durations are given on the page; do not invent any.

Multi-tenant flow control:

> Requests arrive at the proxy with headers expressing their tenant ID and traffic priority. The EPP classifies each request by a FlowKey (Fairness ID + Priority), maintains separate in-memory queues for each flow, and assigns each flow to a PriorityBand (several tenants can share the same priority).

> By default, the EPP uses a global-strict policy. Because the system is work-conserving, it will never artificially throttle traffic if GPUs have spare capacity. However, enforcing strict fairness (like Round-Robin) during periods of saturation constrains the scheduler's ability to pick the globally optimal request for batching or cache reuse, thereby bounding the maximum explorable latency-throughput frontier.

> Trust Boundary: In a production system, allowing end-users to self-assert their tenant ID or traffic priority (premium-traffic) is an abuse vector.

> Unlike legacy admission mode which immediately drops negative-priority requests when the pool is full, Flow Control safely buffers them.

-> Establishes: resolves "multi-tenancy beyond cache salts: not retrieved". The pattern: a router in front of the model servers keeps one queue per (tenant, priority), dispatches by priority band and fairness, holds requests while the pool is saturated (backpressure) and sheds load only at queue limits. Fairness costs throughput (it limits batching and cache reuse). Tenant identity must come from the gateway's authentication, not from client headers. (EPP = llm-d's "Endpoint Picker".)

Prefix-cache-aware routing:

> Each model server pod (vLLM or SGLang) publishes KV-cache events over ZMQ, and every router replica subscribes to every pod (pod discovery) to build an index of resident KV blocks.

> the prefix-cache-affinity-filter keeps each prefix group on its cache-warm endpoints (gated by a calibrated peakPrefillThroughput), and the token-load-scorer picks the least token-loaded endpoint among them.

-> Establishes: with several replicas, a prefix cache only helps if the router sends a conversation back to the replica that holds its blocks. The router therefore tracks which KV blocks live where and trades cache affinity against load. The page's reference deployment: "Qwen/Qwen3-32B on NVIDIA GPUs with two replicas at tensor parallelism 2", "H100 80 GB reference".

### 7.6 Cost per million tokens: retrieved prices and a derived example (S57, S58, S22, S49)

**S57 - Lambda pricing page** (https://lambda.com/pricing, `lambda-pricing.txt`; on-demand instances table, 1-GPU shape)

> NVIDIA H100 SXM | 80 GB | 26 | 225 GiB | 2.75 TiB SSD | $4.89 |

> NVIDIA B200 SXM6 | 180 GB | 26 | 360 GiB | 2.75 TiB SSD | $7.99 |

> NVIDIA A100 SXM | 40 GB | 30 | 220 GiB | 512 GiB SSD | $1.99 |

Columns per the page header: "Plan | VRAM/GPU | vCPUs | RAM | STORAGE | PRICE/GPU/HR*". The 8-GPU shape lists "NVIDIA HGX H100 | 80 GB | 208 | 1800 GiB | 22 TiB SSD | $4.59 |". Reserved clusters: "NVIDIA H100 | 2 weeks – 1 year | 16 | $6.16 |".

**S58 - RunPod pricing page** (https://www.runpod.io/pricing, `runpod-pricing.txt`; the text copy flattens cards, so each quote is a run of card fields)

> H100 SXM 80 GB VRAM 125 GB RAM 20 vCPUs $4.39/hr

> H100 PCIe 80 GB VRAM 188 GB RAM 16 vCPUs $2.89/hr

> RTX Pro 6000 96 GB VRAM 188 GB RAM 16 vCPUs $2.69/hr

> B200 180 GB VRAM 283 GB RAM 28 vCPUs $8.99/hr

-> Establishes (S57, S58): resolves "no GPU-hour price retrieved". On 2026-12-10 an H100 80 GB rented on demand for $2.89-$4.89 per GPU-hour on these two vendors, a B200 for about $8-$9, an RTX Pro 6000 (96 GB; the GPU Google Cloud's G4 uses, S43) for $2.69. Prices are list prices on the day of access and change; quote them with the date. The RunPod page also has a serverless section with per-hour worker prices (e.g. "80 GB H100 PRO Extreme throughput for big models. $ 5.89/hr"); which billing mode a card belongs to should be re-read on the page before quoting.

**Derived example (my arithmetic, clearly not from a source).** Take S49's Table 4: Llama-70B on 8 H100s, SGLang, 19,170 total tokens/s of which 7,387 output tokens/s. Rent 8 H100 SXM at $4.39 per GPU-hour (S58): $35.12 per hour. Tokens per hour: 19,170 x 3,600 = 69.0 million total, 26.6 million output. Cost: $35.12 / 69.0 = about **$0.51 per million total tokens**, or $35.12 / 26.6 = about **$1.32 per million output tokens** if input is given away. With the megakernel's 23,468 tokens/s the same hardware gives $35.12 / 84.5 = about $0.42 per million total tokens. Caveats a chapter must state: (1) this is an offline run of 65,536 queued prompts at 100% utilisation with no latency SLO, i.e. a floor on cost, where a real service pays for idle capacity and SLO headroom (goodput, S40); (2) the throughput and the price come from different sources and possibly different H100 variants; (3) Llama-70B is not the model MiniMax sells. For scale only: MiniMax lists M3.1-Flash at $0.15 in / $0.60 out per million tokens and M4 at $0.80 / $3.10 (S22).

### 7.7 Places to follow, resolved where possible (S59, S60, S61)

**S61 - GitHub API repository descriptions** (https://api.github.com/repos/<owner>/<repo>, fetched 2026-12-10; `strata-repo-api.json` saved for Strata)

- `Niko1221/Strata`, description field: "Big AI models on any consumer hardware: one-click install for Windows / Linux / Mac. Strata inference engine supports all Intel, AMD, Nvidia and Apple hardware." Language C++, MIT, 58,871 stars, last push 2026-12-08.
- `ggml-org/llama.cpp`: "LLM inference in C/C++"; 138,438 stars.
- `vllm-project/vllm`: "A high-throughput and memory-efficient inference and serving engine for LLMs"; 98,566 stars.
- `HazyResearch/Megakernels`: "Kernels, of the mega variety :)"; 891 stars; last push 2026-05-26.
- `mirage-project/mirage`: "Mirage Persistent Kernel: Compiling LLMs into a MegaKernel"; 2,655 stars; last push 2026-12-04.

-> Establishes: the chat's phrase for Strata is its repository description, word for word (first clause). The description claims support for "all Intel, AMD, Nvidia and Apple hardware"; the README hardware table (S16) lists specific GPU families and Apple Silicon and no CPU-only path, so "any consumer hardware" should be reported as the project's slogan, not as a verified property. The repo descriptions also give the two engines' self-descriptions: llama.cpp "LLM inference in C/C++", vLLM "high-throughput and memory-efficient inference and serving engine". The Hazy Megakernels repo has not been pushed since May 2026; MPK is active.

Strata README models section today (S16, `strata-readme.md` lines 28-107) lists five model families: Qwen4-35B-A3B, Qwen3.8-Flash-Next, Tencent Hy4-Flash, Qwen3.6-35B-A3B / Ornith-1.5-35B-A3B, and Inkling 2 Mini. So the paper's "an inference engine written for this one model" (S20, September 2026) describes the engine's origin, not its current scope.

**S59 - ModelScope, through its JSON API** (listing: `PUT https://www.modelscope.ai/api/v1/models` with body `{"PageSize":10,"PageNumber":1,"SortBy":"Default"}`, saved as `modelscope-api-models.json`; one model: `GET https://www.modelscope.cn/api/v1/models/Qwen/Qwen3-0.6B`, saved as `modelscope-api-qwen3-0.6b.json`. Note the single-model call went to the `.cn` host.)

- The listing response reports `TotalCount` 55784 and returns model records with fields such as `Path` (organisation), `Name`, `Downloads`, `Stars`, `Tasks`, `Libraries`, `License`. First page on 2026-12-10 (default sort) included `nanbeige/Nanbeige4.3-3B`, `MiniMax/MiniMax-H3-Image`, `moonshotai/Kimi-K3.1-Pro`, `baidu/ERNIE-5.5-Flash-Preview`, `meituan-longcat/LongCat-2.5`.
- The `Qwen/Qwen3-0.6B` record reports `Downloads` 6255607, `License` apache-2.0, and a `BackendSupport` object: `{'deploy_task': ['text', 'emb'], 'lmdeploy_turbomind': {'text': '0.9.1'}, 'sglang': {'text': '0.5.2'}, 'vllm': {'emb': '0.9.2', 'text': '0.9.2'}, 'ollama': None}`.

-> Establishes: ModelScope is a model hub with tens of thousands of models on the international site's API (55,784 by that counter; what the counter includes is not documented in anything retrieved), carrying Chinese labs' releases, and each record says which serving backends (vLLM, SGLang, LMDeploy) and minimum versions can deploy it. vLLM can pull from it: "For vLLM, set VLLM_USE_MODELSCOPE=True" (S56, model-startup page, which recommends it when pods cannot reach the Hugging Face Hub). The website's own pages are still a JavaScript shell to curl; these facts come from the API JSON.

**S60 - MiniMax model cards on Hugging Face** (`https://huggingface.co/MiniMaxAI/MiniMax-M3/raw/main/README.md`, `.../MiniMax-M3.1-Flash/raw/main/README.md`, `https://huggingface.co/api/models/MiniMaxAI/MiniMax-M3`, org listing `https://huggingface.co/api/models?author=MiniMaxAI`; local `hf-minimax-*.md`, `hf-api-minimax-m3.json`, `hf-api-minimaxai-models.json`)

> MiniMax-M3 is a native multimodal model with 1M context. It has ~428B parameters and ~23B activated parameters.

> We recommend the following inference frameworks to serve the model: - [SGLang](https://docs.sglang.io/) - see [SGLang cookbook](https://docs.sglang.io/cookbook/autoregressive/MiniMax/MiniMax-M3). - [vLLM](https://github.com/vllm-project/vllm) - see [vLLM recipes](https://recipes.vllm.ai/MiniMaxAI/MiniMax-M3).

> Building on MiniMax-M3, M3.1-Flash improves task performance and inference efficiency with sparse attention throughout the model, quantization-aware training, and DSpark speculative decoding.

> The model supports a context window of up to 1M tokens. Usable context length and throughput depend on GPU memory and the serving configuration.

-> Establishes: resolves "whether MiniMax models are open-weight; no model card opened". MiniMax publishes weights for M3 and M3.1-Flash on Hugging Face under a custom licence (`license: other`, `license_name: minimax-community` in the card header; the licence text was not read). M3: about 428B total / 23B active parameters (the HF API reports 427,040,140,160 parameters, almost all BF16, and about 1.7 TB of stored files), 1M context. The vendor's recommended serving engines are SGLang and vLLM (then Transformers, KTransformers, Unsloth, ATOM for M3; SGLang, vLLM and TokenSpeed for M3.1-Flash). The MiniMaxAI org listing on 2026-12-10 contains MiniMax-H3, M2, M2.1, M2.5, M2.7, M3, M3-MXFP8, M3.1-Flash, H3-Image, Music3 and older M1/Text-01 repos, and **no MiniMax-M4**: the homepage's featured M4 (S21, 2.74T total / 66B active) has no weights repo in that listing, so treat M4 as API-only as of this date. This is the chat's point in miniature: a frontier open-weight model is a 428B-parameter MoE that one serves with vLLM or SGLang on a multi-GPU node, not on a laptop.

**r/LocalLLaMA**: still not retrievable (HTTP 403 for `old.reddit.com/r/LocalLLaMA/.rss` and the HTML listing; `www.reddit.com` stub as before). No claims.

## 8. Extracts added by the chapter-writing pass (third pass, 2026-12-10)

Added while writing `chapters/inference/01` to `09`. Each quote was copied from the local copy named with it. "Establishes" lines are my reading.

**S31c - NVIDIA PTX ISA, 9.7.1.3 "Integer Arithmetic Instructions: mul"** (`research/inference-src/ptx-isa.txt`, line 4735 on)

> If .wide is specified, then d is twice as wide as a and b to receive the full result of the multiplication.

-> Establishes: `mul.wide.s32 d, a, b` multiplies two 32-bit values into a 64-bit result. In the `add` listing (S33c) it turns the element index into a 64-bit byte offset (`mul.wide.s32 %rd7, %r4, 4`).

**S31c - same, 9.7.1.4 "Integer Arithmetic Instructions: mad"**

> Multiplies two values, optionally extracts the high or low half of the intermediate result, and adds a third value. Writes the result into a destination register.

-> Establishes: `mad.lo.s32 d, a, b, c` computes the low 32 bits of a*b, plus c. In the listing: `mad.lo.s32 %r4, %r2, %r3, %r1` = ctaid.x * ntid.x + tid.x.

**S31c - same, 9.7.10.23 "Data Movement and Conversion Instructions: cvta"**

> Convert a const, Kernel Function Parameters (.param), global, local, or shared address to a generic address, or vice-versa.

-> Establishes: `cvta.to.global.u64 p, a` converts a generic address to a global-state-space address; it moves no data. The lab interpreter (`labs/inference/ptx_interp.py`) treats it as a copy, which is a simplification of mine (one flat address space).

**S31c - same, 10.1, 10.2, 10.6 Special Registers**

> Thread identifier within a CTA.

> Number of thread IDs per CTA.

> CTA identifier within a grid.

-> Establishes: `%tid` = thread index inside its block, `%ntid` = threads per block, `%ctaid` = block index in the grid. "CTA" (cooperative thread array, PTX ISA section 2.2.1) is the PTX manual's name for what the CUDA guide calls a thread block (S53 1.2.2.1); the identification of the two is the standard reading and is how the CUDA built-ins `threadIdx`, `blockDim`, `blockIdx` appear in compiled PTX (my statement; the listing S33c shows only the PTX side).

**V16 (foundations track's source table) - 3Blue1Brown, "Attention in transformers, step-by-step", Deep Learning chapter 6, YouTube eMlx5fFNoYc, transcript [7:47]-[8:16]** (`research/transcripts/eMlx5fFNoYc.txt`, auto-captions, timestamps removed)

> associated with this is a second Matrix called the key Matrix which you also multiply by every one of the embeddings this produces a second sequence of vectors that we call the keys

-> Establishes: each token position gets a key vector (and, at [14:07] on, a value vector) computed from its embedding. Used only for the "watch" box of chapter 3; the KV-cache argument itself is S8.

**Measurements made in this repository (not sources; "I measured" in the chapters refers to these).** Reference laptop i5-8350U, Python 3.12, numpy 2.5.5, 2026-12-10, machine not idle (other jobs running), so timings vary by tens of percent between runs.

- `labs/inference/decode_bandwidth.py`: one 4096 x 4096 float32 matrix-vector product 2.85 ms (weights pass at 23.5 GB/s, 11.8 GFLOP/s); 2048 x 2048 matrix product 131 GFLOP/s; batched step 7.33 ms at B=4, 7.51 ms at B=8, 9.47 ms at B=16, 13.31 ms at B=32, 18.83 ms at B=64. An earlier run the same hour gave 2.46 ms and 228 GFLOP/s.
- `labs/inference/batching_sim.py`, `paged_kv_sim.py`, `spec_decode_sim.py`, `kv_cache_calc.py`, `token_budget_sim.py`, `cost_per_million.py`, `autoscale_toy.py`, `kernel_boundaries.py`, `ptx_interp.py`: deterministic; outputs are quoted in the chapters as printed.

**Arithmetic of mine used in chapter 1 (not from a source).** A dense layer does one multiply and one add per weight per token, so a decode step costs about 2 FLOP per parameter and a batch of B costs 2 x P x B. With peak arithmetic F and bandwidth BW, the batch size at which arithmetic time equals weight-read time is B* = F x (bytes per parameter) / (2 x BW). With S50's "939 TFLOPS" and S26's 3.35 TB/s at 2 bytes per parameter: B* = 939e12 x 2 / (2 x 3.35e12) = about 280. With S42's v6e figures (918 TFLOPs, 1,638 GB/s): about 560. This is an idealised model (it ignores attention over the KV cache, activations and everything that is not a weight read); S39's "Only at a very large batch size of 256, the decode phase starts becoming compute-intensive" is the same order of magnitude, measured on different hardware.

### 8.x Leviathan et al. (arXiv 2211.17192), further extracts for the speculative-decoding chapter  [papers/specdec-leviathan-2211.17192.pdf, read with pdftotext 2026-12-10]

**Sec 3.2, pdf p. 3-4**

> Corollary 3.6. α = 1 − E(DLK (p, q)) = E(min(p, q))

-> Establishes: the acceptance rate is the expected overlap of the two distributions (the sum over tokens of min(p, q), averaged over positions). The sum sign is dropped by pdftotext; Lemma 3.3 on the same page reads "DLK (p, q) = 1 − Σx min(p(x), q(x))".

**Sec 3.4, pdf p. 4 (two columns interleaved by pdftotext; the fraction is stacked)**

> Corollary 3.9. If α > c, there exists γ for which we'll get an improvement, and the improvement factor will be at least 1+α / 1+c .

-> Establishes: speculation pays whenever the acceptance rate exceeds the relative cost of a draft run; lower bound (1+α)/(1+c).

**Sec 4.1, pdf p. 6**

> We measure walltime improvements with a batch size of 1 on a single TPU-v4 for both argmax sampling (temp=0) and standard sampling (temp=1).

-> Establishes: the paper's measurements are at batch size 1. Table 2's individual rows were NOT transcribed (pdftotext scatters the columns); no row values are claimed in the chapter.
