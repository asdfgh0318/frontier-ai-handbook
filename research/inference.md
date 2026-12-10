# Research extracts: Hosting and inference engineering

Track: "Hosting and inference engineering" (frontier AI handbook). Accessed 2026-12-10. This file is a source-extract file, not chapter text.

**How to read it.** Every quoted passage was machine-extracted from a local copy of the source, whitespace-collapsed (line breaks and table layout flattened; Markdown and HTML tags are as they appear in the text copy). Each quote is followed by one "Establishes" line. Text in "Establishes" lines is my reading, not the source's; where it goes beyond the quote it is flagged. Where a quote comes from a PDF, the pdf page index is given. Where the source and my prior belief disagreed, the source is used.

**Authority.** The sources govern. If a chapter and this file disagree, re-open the source. This file is a derived document of the sources listed below and goes stale if they change.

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
| S24 | ModelScope models | website | https://www.modelscope.ai/models | 2026-12-10 | NO (JS shell, title only) | research/inference-src/modelscope.html |
| S25 | r/LocalLLaMA | website | https://www.reddit.com/r/LocalLLaMA/ | 2026-12-10 | NO (blocked) | research/inference-src/reddit.html (stub) |
| S26 | Hazy Research megakernel blog | blog | https://hazyresearch.stanford.edu/blog/2025-05-27-no-bubbles | 2026-12-10 | yes (text; figures not) | research/inference-src/hazy-nobubbles.html/.txt |
| S27 | HazyResearch/Megakernels README | repo README | https://github.com/HazyResearch/Megakernels | 2026-12-10 | yes (README only; code not read) | research/inference-src/megakernels-readme.md |
| S28 | ThunderKittens README | repo README | https://github.com/HazyResearch/ThunderKittens | 2026-12-10 | yes | research/inference-src/tk-readme.md |
| S29 | Mirage README | repo README | https://github.com/mirage-project/mirage | 2026-12-10 | yes | research/inference-src/mirage-readme.md |
| S30 | MPK paper (arXiv 2512.22219v2) | paper | https://arxiv.org/abs/2512.22219 | 2026-12-10 | yes | papers/mpk-2512.22219.pdf |
| S31 | NVIDIA PTX ISA 9.5 | NVIDIA docs | https://docs.nvidia.com/cuda/parallel-thread-execution/index.html | 2026-12-10 | yes | research/inference-src/ptx-isa.html/.txt |
| S32 | NVIDIA nvcc guide | NVIDIA docs | https://docs.nvidia.com/cuda/cuda-compiler-driver-nvcc/index.html | 2026-12-10 | yes | research/inference-src/nvcc.html/.txt |
| S33 | NVIDIA CUDA Binary Utilities 13.5 | NVIDIA docs | https://docs.nvidia.com/cuda/cuda-binary-utilities/index.html | 2026-12-10 | yes | research/inference-src/cuobjdump.html/.txt |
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
| V1 | YouTube loZ4xQ5RZuU, GPU MODE "Lecture 112: Production Megakernels for Real-World Inference" (58:05) | video | https://www.youtube.com/watch?v=loZ4xQ5RZuU | 2026-12-10 | NO (HTTP 429 on subtitles, 3 tries) | none |
| V2 | YouTube 9ih0EmcXRHE, PyTorch Foundation, "vLLM: Easy, Fast, and Cheap LLM Serving for Everyone" (23:33), Woosuk Kwon and Xiaoxuan Liu | video | https://www.youtube.com/watch?v=9ih0EmcXRHE | 2026-12-10 | NO (HTTP 429) | none |
| P1 | arXiv 2610.35336, 2609.12379, 2605.11581, 2604.13327, 2606.09682, 2605.00686, 2610.00671, 2611.27765 (later megakernel papers found via arXiv API title search) | papers | arxiv.org/abs/<id> | 2026-12-10 | NO (titles only, not downloaded) | none |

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

-> Establishes: Actual tagline is "Run powerful AI on your own computer. Chat, code and work with images, locally." The phrase "big AI models on any consumer hardware" from the chat is not in the README.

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

**S24 ModelScope** (https://www.modelscope.ai/models): HTTP 200 but the page is a JavaScript shell; the extracted text is only the title `Models - ModelScope` and the meta description "Browse open-source models on ModelScope, filterable by task, framework and language." No model list retrieved. The site's /docs returned 5 KB of shell. No claims made from it.

**S25 r/LocalLLaMA** (https://www.reddit.com/r/LocalLLaMA/): the HTML retrieved was a bare stub; `about.json` returned "Your request has been blocked due to a network policy." No content retrieved. Logged in MISSING.md.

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

-> Establishes: Headline numbers: H100 ~2.5x vs vLLM, >1.5x vs SGLang; B200 >3.5x vs vLLM. The bar-chart values themselves are an image on the page and were not retrievable as text.

**S26 - B200 breakdown (verbatim, continuous)**

> A breakdown of the runtime of our current B200 forward pass (total runtime 600 microseconds): 250 microseconds are spent storing activations, awaiting consistency, and loading them. This is about 20% higher than a simple model would suggest: since each instruction has a dependence on the last one, we need to pay two load latencies (check ready, and then load activations) and two store latencies (store activations, then mark ready) per instruction. Using ~500 nanoseconds latency per load / store, this would impose about 200 microseconds of overhead. (We suspect some of the remaining 50 microseconds comes from time spent processing atomics in global memory.) 200 microseconds are spent actually running RMS norm and matrix-vector computations. 95% of this portion is devoted to matrix-vector. On Blackwell, we find that using the tensor cores is marginally helpful for this; on Hopper, we find it better to simply run on the CUDA cores. This difference comes from the fact that both GPUs have relatively similar CUDA core performance, but Blackwell tensor cores are much faster. 30 microseconds are spent awaiting weights from global memory (pipelining works!) Of these, 40% are spent in the LM head, which is the best-pipelined part of the whole megakernel due to its homogeneity and huge size. 40 microseconds are spent on low-level synchronization overhead across warps. A key issue here is that CUDA's asynchronous barriers are relatively slow, even when they're already in the "pass" state, requiring about 60 nanoseconds each time.

-> Establishes: Where the remaining time goes: 250 us activations/consistency, 200 us compute, 30 us weight waits, 40 us warp sync, 80 us setup.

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

-> Establishes: `-Xptxas` passes options to ptxas (e.g. `-Xptxas -v` for register usage is NOT quoted here; see Not confirmed).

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

-> Establishes: SASS is documented separately (the Instruction Set Reference page was not fetched).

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

Format: concept - supporting extracts - best thing to learn it from (only items I opened; items I found but did not read are marked).

1. **Prefill vs decode.** Prefill processes the whole prompt in parallel and is compute-bound even at batch 1; decode emits one token per step. - S8 (sec 2), S39 (sec 3.1), S45. - Learn from: Sarathi sec 3 for the arithmetic-intensity argument (S39); S45 for a 4-minute picture.
2. **Why decode is memory-bound; the bandwidth roofline.** Every token reads all (active) weights; speed bound = bandwidth / bytes read. - S45 (140 GB for 70B at 16 bit), S26 (3.35 TB/s / 2.48 GB = ~1350 passes/s), S35, S36 sec 1, S39. - Learn from: S26 "To illustrate the magnitude of the problem" paragraph.
3. **Weights footprint and tiers of memory.** VRAM vs RAM vs SSD, expert offload for MoE. - S16 (pack sizes), S17, S20 (Table 1, Figure 1, sec 3.1-3.2), S42 (HBM per chip), S43. - Learn from: Strata HOW_IT_WORKS (plain language) then paper sec 2-3 (S17, S20). Quantisation itself belongs to the compression track.
4. **KV cache and its size.** 2 x hidden x layers x bytes per token; 800 KB/token for OPT-13B. - S8 (sec 3), S18 (KV options table: int8, q4_0, k8v4). - Learn from: S8 sec 3 worked example; lab 8 below.
5. **Running a model locally: GGUF, threads, offload.** - S1, S2, S4, S5, S6. - Learn from: llama.cpp README quick start and S4's thread advice.
6. **Static -> continuous batching.** Iteration-level scheduling; a new request waits one iteration, not a whole batch. - S37 (origin), S8 sec 2.2, S45 (clearest 4-minute explanation), S2 (`-cb`, `-np`). - Learn from: S45, then Orca abstract/intro (S37).
7. **PagedAttention and block tables.** KV cache in fixed-size blocks mapped like virtual memory; copy-on-write for shared prefixes; preemption by recompute or swap. - S8 (sec 3-4), S7, S9 (preemption). Caution: vLLM's own design page for the kernel says it "no longer describes the code used in vLLM today" (S7c, quoted above). - Learn from: S8 figures; the vLLM blog post linked from S7 was not fetched.
8. **Prefix caching and RadixAttention.** Hash each block with its whole prefix; reuse the longest cached run from the prompt start; radix tree + LRU in SGLang. - S10, S38, S8 sec 4.4, S22 (cache-read price tier). - Learn from: vLLM design/prefix_caching.md (S10).
9. **Chunked prefill.** Split long prefills so decodes keep running; TTFT-vs-ITL knob `max_num_batched_tokens`. - S39, S9. - Learn from: S9 for the knobs, S39 sec 1/3 for the why.
10. **Speculative decoding.** Draft cheaply, verify in one pass; output unchanged; gain depends on acceptance and on being memory-bound. - S36, S3, S11, S17 (MTP drafts), S20 sec 3.3, S12 (ITL vs TPOT under speculation). - Learn from: S36 sec 1-3 (original); S11 table for the menu of methods; S20 for a concrete engine.
11. **Latency/throughput metrics.** TTFT, ITL, TPOT, tokens/s, goodput, SLO attainment. - S12, S40, S18 (TTFT = prompt length / prompt speed). - Learn from: S12 "Understanding the Latency Metrics" and S40 intro.
12. **Disaggregation of prefill and decode.** Separate GPUs per phase; tunes TTFT/ITL, does not raise throughput (vLLM) vs 7.4x requests (DistServe paper claim). - S13, S40. - Learn from: S13 (short).
13. **Serving stack: OpenAI-compatible server, metrics endpoint, autoscaling, multi-tenancy.** - S15, S2 (`/metrics`), S12/design metrics, S41, S10 (cache salts), S7 (multi-LoRA). - Learn from: S15 commands then S41 parameters. For multi-tenancy the sources give only cache-salt isolation and the multi-LoRA claim (S7, S10); no end-to-end multi-tenant design was retrieved.
14. **Cost per million tokens.** Buyer side: S22 price sheet (input, output, cache-read). Seller side: cost per token = GPU-hour price / (tokens per hour at the SLO); S40 ties goodput to "lower cost per query". The formula is my derivation, and no retrieved source gives a GPU-hour price (see Not confirmed). - Learn from: S22 + S40.
15. **The GPU execution model for kernels.** Kernels, SMs, thread blocks, launch overhead, CUDA graphs, PDL. - S26 (launch numbers), S30 sec 1. - Learn from: S26 (readable by a programmer).
16. **CUDA -> PTX -> SASS.** PTX = virtual ISA, text; ptxas -> cubin (SASS); fatbinary; JIT. - S31, S32 (sec 5.3-5.6), S33, S34. - Learn from: nvcc guide sec 5 (S32) then cuobjdump sample (S33). The PTX ISA is a reference, not a tutorial.
17. **Megakernels / persistent kernels.** Fuse a whole forward pass; on-GPU interpreter; paged shared memory; counter-based sync. Limited to the regime where launch gaps matter (small models, batch ~1, fast GPUs). - S26, S27, S30, S28. - Learn from: S26 (13 min), then S30 sec 1 and 6.2 for the compiler view and the honest 1.0-1.7x range.
18. **Hardware tiers.** H100 HBM bandwidth 3.35 TB/s (S26); TPU v6e 1638 GBps HBM, 32 GB/chip (S42); G4 = RTX PRO 6000 Blackwell on Google Cloud (S43). - Learn from: S42 table.

Videos found by title, not read (do not cite as sources): V1 GPU MODE lecture 112 on production megakernels; V2 the vLLM talk by Woosuk Kwon and Xiaoxuan Liu. Ask the owner or retry transcripts later.

## 4. Lab ideas, grounded in retrieved commands

Tier tags use the brief's four names. "Run by the reader" means the command is copied from the cited source; I have not run any of them.

1. **Roofline calculator** (`laptop CPU`, pure Python). Reproduce S26's arithmetic (3.35 TB/s / 2.48 GB ~ 1350 forward passes/s; with 7 kernels x 16 layers x 5 us -> ~770/s) and S45's 70B x 2 bytes = 140 GB; then plug in the laptop's own measured bandwidth (reader measures) to predict tokens/s. Then compare with lab 2.
2. **llama.cpp on the laptop CPU** (`laptop CPU`). Build per S6: `cmake -B build` and `cmake --build build --config Release -j 8`. Run `llama cli -hf ggml-org/Qwen3.5-0.8B-GGUF` and `llama serve -hf ggml-org/Qwen3.5-0.8B-GGUF` (S1). Sweep threads with `llama-bench` (S5; flags `-p`, `-n`, `-t`) and read S4's advice to set threads to physical cores. Expected shape of result: prompt processing (pp) much faster per token than generation (tg).
3. **Continuous batching on CPU** (`laptop CPU`). Start `llama-server -np 2 --metrics` (S2 options table) and fire two concurrent `curl` requests; read `/metrics` and `/slots` (S2: `llamacpp:requests_processing`, `n_busy_slots_per_decode`). Compare latency with `-np 1`. Mark: S2 states continuous batching is on by default; the effect size on this CPU is for the reader to measure.
4. **Speculative decoding on CPU** (`laptop CPU`). `llama-server -m <target>.gguf -md <draft>.gguf` (S3 syntax; the page documents `--spec-type` variants). Read the acceptance counters in `/metrics` (S2: `spec_decode_num_accepted_tokens_total`). Pair choice (small draft + larger target from the same family) is the reader's; S3 lists EAGLE-3/DFlash checkpoints only for specific models. A speed-up is not guaranteed on a CPU where compute may already be the limit; S11 says gains are for memory-bound, medium-to-low QPS.
5. **KV cache calculator** (`laptop CPU`). Use S8's formula (2 x hidden x layers x bytes) for OPT-13B (800 KB/token, 1.6 GB per 2048 tokens) and then for any config.json from a model card; compare with S18's KV option table (int8, k8v4 23% less).
6. **vLLM serving and benchmarking** (`Colab G4`). `uv pip install vllm` (S7), `vllm serve Qwen/Qwen2.5-1.5B-Instruct` (S15), then `vllm bench serve --backend vllm --model ... --dataset-name sharegpt --num-prompts 10` (S12). Report TTFT, ITL, TPOT using S12's definitions and the `/metrics` endpoint. (Trying vLLM on the laptop CPU is possible per S14 with AVX2 "Limited features"; unverified, so treat as an experiment, tag `laptop CPU`, not guaranteed.)
7. **Prefix cache A/B** (`Colab G4`). Same vLLM server; send requests sharing a long system prompt with prefix caching on vs off (`enable_prefix_caching=True`, S10; default state in current vLLM was not verified) and compare TTFT. Add a request differing at token 1 to see S10's "every later block recomputed" behaviour.
8. **Chunked prefill knob** (`Colab G4`). Vary `max_num_batched_tokens` (S9: smaller -> better ITL, larger -> better TTFT) while mixing one long prompt with several short chats.
9. **PTX/SASS reading** (`Colab G4` if the toolkit is present; if `nvcc` exists on the laptop it can emit PTX without a GPU, not verified). Write a tiny vector add `.cu`; run `nvcc --ptx x.cu` (S32 4.2.2.10), `nvcc -src-in-ptx --generate-line-info --ptx x.cu` (S32 4.2.8.2), build an object and run `cuobjdump -ptx -sass add.o` (S33), then compare PTX `.target` with the SASS arch (S33 sample). Add one `asm("add.s32 %0, %1, %2;" ...)` (S34) and find it in the PTX. Whether `nvcc` is installed on Colab images was not checked.
10. **Megakernel demo** (`Colab H100`). Follow S27 exactly: install with uv + cu128 torch, `export GPU=H100`, `make` in `demos/low-latency-llama`, then `python megakernels/scripts/generate.py mode=mk prompt="tell me a funny joke about cookies" ntok=100`, and the same with the repo's baseline mode (the README shows only `mode=mk`; other mode names were not read). It targets Llama-3.2-1B batch 1 (S26). Risk: the build needs the ThunderKittens submodule and a specific Python/CUDA stack; unverified on Colab.
11. **MPK demo** (`Colab H100`). S29: `git clone --recursive --branch mpk https://www.github.com/mirage-project/mirage`, `pip install -e . -v`, `python demo/qwen3/demo.py` then `python demo/qwen3/demo.py --use-mirage` (Qwen3-8B). Compare per-token latency; S30 reports 14.5 -> 12.5 ms on an A100 (not H100; do not expect the same number).
12. **TPU path** (`Colab TPU v6e`). `uv pip install vllm-tpu` (S15), then `vllm serve` as in lab 6. Whether this works inside a Colab TPU v6e runtime was not checked; S42 gives chip specs for Cloud TPU, not Colab.
13. **Read-only Strata lab** (no tier; reading). Strata needs a 6 GiB+ GPU or a 16 GiB Mac (S16), so it cannot run on the laptop CPU; its Colab support was not checked and RTX PRO 6000 is not in its hardware table (S16). Use S17/S18/S20 as a case study of tiered memory, MoE offload and speculation. Exercise: check S18's own statement "Time to first token is prompt length divided by prompt speed ... about 4 s at 4K, 25 s at 32K" against its Q2_0 table (32,768 tokens / 2,171 tok/s is about 15 s, not 25 s): a good example of a documented number that does not match the neighbouring table, so the reader should always recompute.
14. **Cost model** (`laptop CPU`). Using S22 per-million prices and the reader's measured tokens/s from lab 6, compute break-even GPU-hour price against buying API tokens. GPU-hour prices are not in any retrieved source; the reader supplies them.
15. **Autoscaling toy** (`laptop CPU`). Simulate S41's rule (`target_ongoing_requests`, `min_replicas`, `max_replicas`) against a synthetic arrival curve with a 60 s cold start. S41 does not state LLM cold-start times; the cold start is an assumption of the toy.

## 5. Not confirmed

Things the brief implies or I expected that no retrieved source supports. Chapters must not state these as fact.

- **"llama.cpp is single-thread / single-request."** Contradicted by S2 (continuous batching, parallel slots). No source calls it single-thread.
- **"Strata: big AI models on any consumer hardware."** The README tagline is "Run powerful AI on your own computer." (S16). Hardware table lists GPUs and Apple Silicon only. Strata's engine is "written for this one model" per its paper abstract (S20: "an inference engine written for this one model"); the README now lists several models, so the paper (Sept 2026) may be out of date. No comparison against llama.cpp on the same machine was found; S20's "leaves most of the machine idle" is the authors' claim. CPU-only operation is not documented in anything I read (a community entry runs on an Intel iGPU, S16b COMMUNITY_BENCHMARKS line 29-30; not read further).
- **Colab runtime facts.** Which physical GPU a "Colab G4" or "Colab H100" runtime is, how many TPU chips a "Colab TPU v6e" runtime has, VRAM, and prices/compute-unit rates: S44 says types vary and names none of them. The G4 = RTX PRO 6000 Blackwell mapping is from Google Cloud (S43), not Colab. H100 80 GB is the Cloud A3 name (S43).
- **GPU-hour prices and a worked cost-per-million-tokens example.** Only buyer-side API prices (S22). No source on GPU rental price, utilisation, or margins.
- **Autoscaling LLM replicas.** S41 is generic Ray Serve. Nothing retrieved on GPU cold starts, model-load time, or vLLM-specific autoscaling signals (queue depth, KV usage). vLLM's k8s/production-stack docs were downloaded but not read.
- **Multi-tenancy beyond cache salts and multi-LoRA.** Rate limiting, isolation, fair scheduling: not retrieved. (S10 cache salts and S7 multi-LoRA bullet only.)
- **Megakernel numbers in figures.** S26 Figure 1 bar values (tokens/s for vLLM, SGLang, megakernel) are images; only the prose ratios were retrieved. The Megakernels repo source (kernels, interpreter) was not read, only its README. The GPU MODE lecture (V1) and later megakernel papers (P1) were not read. "Production megakernel" claims, e.g. support for batch >1, MoE, or serving, are therefore unverified except what S30 says (continuous batching and paged attention are implemented in MPK, one task graph per power-of-two batch size).
- **When people hand-inspect PTX.** S31 states PTX is meant to facilitate hand-coding performance kernels and S34 documents inline PTX; no retrieved source lists the practical situations (checking vectorised loads, register spills, instruction selection) or shows a worked PTX reading of a real inference kernel. `-Xptxas -v` appears only as "specify options directly to ptxas"; the verbose flag's output was not read. SASS instruction set reference (NVIDIA's separate page) not fetched. The statement in the PTX doc that translation happens "at install time" vs the nvcc doc's run-time JIT is as quoted; the exact relationship should be taken from S32.
- **PagedAttention in current vLLM code.** S8 describes the 2023 design; vLLM's own docs say the kernel description is historical (S7c). Current block size, default prefix-caching state, and V1 engine architecture were not verified.
- **FlashAttention-3/FlashInfer/other attention kernels, TensorRT-LLM, SGLang engine docs, Triton Inference Server, Ollama, MLX.** Not opened (S7 README names several in a list; that is the only evidence).
- **MiniMax.** The homepage claims (S21) were not checked against a model card or weights; whether M4 is open-weight is not stated on the page. No MiniMax model card or paper was opened.
- **ModelScope and r/LocalLLaMA.** No content retrieved (S24, S25); no claim about what they host or how to use them beyond "named in the chat". Hugging Face: only the listing shell (S23).
- **Unsloth, ISTA-DASLab GSQ-RCO, Inkling-2-Mini, Qwen3.8-Flash-Next, Qwen4.** They appear in Strata's docs (S16-S18) as model/pack names; I did not open their model cards, so nothing about them is claimed beyond "Strata lists them". The compression track owns GSQ/RCO.
- **Engram, harness topics.** Outside this track.
- **YouTube transcripts for the megakernel and vLLM talks.** HTTP 429 from YouTube on three attempts; see MISSING.md.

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
