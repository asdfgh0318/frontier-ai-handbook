# Track: Compute (Colab G4, H100, TPU v6e) - source extracts

Accessed 2026-12-10. Two passes: a first pass (sections marked S1-S34) and an audit/deepening pass the same day (sections marked S35-S64, plus corrections flagged "AUDIT"). Local copies of every retrieved page are in `research/compute-src/` (plain-text conversions `.txt`, raw `.md`, notebooks `.ipynb` with a `.txt` cell dump, issue dumps); video captions are in `research/transcripts/compute-*.txt`. Quotes below are verbatim from those files; each quote ends with `[[file]]` naming the local file it can be grep-checked in (whitespace and table pipes normalised, markdown backticks/asterisks dropped). Interpretation lines (starting "Establishes:") are mine; quotes are not.

**Audit result (2026-12-10).** All 171 first-pass quotes were machine-checked against their local file (171 of 171 found). The 45 quotes from the Colab FAQ and the TPU v6e page were also checked against a fresh fetch of the live pages (45 of 45 found; one first-pass quote had a text-conversion artefact, "or.tar.gz", corrected below). The second-pass quotes were checked the same way: the file as it stands has 519 tagged quotes and all 519 are found in their named local file (section 6 describes the check).

How to read the evidence tiers: **OFFICIAL** = Google/NVIDIA/JAX/HF documentation or a Google-served product page; **OFFICIAL-REPO** = README, docs or source in an official GitHub org (`googlecolab`, `google-pytorch`, `jax-ml`, `AI-Hypercomputer`); **USER-REPORT** = GitHub issue by an ordinary account (not authoritative).

## Headline findings for writers (read this first; AUDIT: replaces the first-pass headline)

The first pass concluded that Google publishes nothing about Colab hardware or prices. That was too pessimistic. What official sources do and do not say:

1. **What the three runtimes are (official, Colab release notes, S35).** G4 = "Nvidia RTX Pro 6000 Blackwell Server Edition GPUs on G4 machines", "96 GB of VRAM", "960 BF16 TFLOPs" (entry 2026-03-25). TPU v6e = "v6e-1 (Trillium)", one chip, 32 GB HBM, "918 BF16 TFLOPS" (entry 2025-05-12). H100 has only a one-line note, "H100 is being rolled out for more users." (entry 2026-01-20); its memory (80 GB HBM3) comes from NVIDIA and Compute Engine pages, not from Colab.
2. **Which accelerators the Colab UI offers today (official page config, S38):** `"user_visible_accelerator_models": ["T4", "A100", "G4", "H100", "L4", "V5E1", "V6E1"]`.
3. **What a compute unit costs (official pricing page, S36):** Pay As You Go sells 100 CU and 500 CU packs; Colab Pro is "100 compute units per month"; Pro+ adds 500 for 600 per month; units "expire after 90 days". The price strings are rendered server-side per visitor country (the copy fetched here shows "12,29 USD" for 100 CU and "61,49 USD" for 500 CU, apparently tax-inclusive for the fetching country; the page also carries `veryProPriceMicros=49990000`, i.e. 49.99 for Pro+). Google AI plans grant 50 / 200 / 1,000 / 2,000 CU per month (S37).
4. **What each runtime burns per hour: still NOT published.** No official page gives CU/hour per accelerator. The only numbers are one user's readings (G4 about 8 then 11.2 CU/h, A100 13.1 CU/h, S8). The official way to see the rate is the product itself: `colab usage` (S6), the VS Code status bar (S48) or the notebook's resource monitor (S36). No H100 or v6e-1 rate was found anywhere.
5. **Host RAM and disk of each Colab runtime: NOT published.** Compute Engine publishes shapes for the same hardware (G4 with one GPU: 48 vCPU, 180 GB; H100 single-GPU: 26 vCPU, 234 GB; v6e 1-chip VM: 44 vCPU, 176 GB) but nothing says Colab uses those shapes. Labs must print `nvidia-smi`, `tpu-info`, `psutil`, `df -h`.
6. **PyTorch on the Colab TPU runtime is TorchTPU (official, S35, 2026-12-07):** "TorchTPU 0.2.0 is now pre-installed on TPU runtimes, replacing torch-xla". The TPU image ships a CPU-only `torch` wheel plus `torch_tpu==0.2.0`, `jax==0.11.2`, `libtpu==0.0.50` (S44).
7. **Availability is the practical problem (user reports, S7-S9):** G4/H100 gated to Pro+ in Aug 2026 per a Colab account comment, allocation failures and silent fallback to T4/L4 reported in Dec 2026. Every lab needs a device-assert cell.

---

## 1. Source table

"Retrieved" means the text was fetched and is on disk. Date accessed for every row: 2026-12-10.

| # | Source | URL | Type | Retrieved | Local path (under `research/`) |
|---|---|---|---|---|---|
| S1 | Colab FAQ | https://research.google.com/colaboratory/faq.html | OFFICIAL | yes (no "last updated" date on page); re-fetched live for the audit | `compute-src/colab-faq.txt`, `compute-src/colab-faq-live.txt`, `compute-src/colab-faq-refetch.txt` |
| S2 | Colab release notes (md view of developers.google.com page) | https://developers.google.com/colab/release-notes.md | OFFICIAL | yes, but stale: newest entry 2025-08-27. Superseded by S35 | `compute-src/colab-relnotes.md` |
| S3 | Colab "Past Runtime Versions" FAQ | https://research.google.com/colaboratory/runtime-version-faq.html | OFFICIAL | yes | `compute-src/colab-runtime-faq.txt` |
| S4 | Colab pricing/sign-up page | https://colab.research.google.com/signup | OFFICIAL | AUDIT: yes. First pass saw only a JS shell; the HTML carries the price attributes and the linked script carries the plan text. See S36 | `compute-src/colab-signup.html`, `compute-src/colab-signup_binary.js` |
| S5 | Colab Help Center | https://support.google.com/colab | OFFICIAL | yes, no CU article found (only a ~1 KB stub at `/colab/answer/11449051`) | - |
| S6 | `googlecolab/google-colab-cli` README + design docs | https://github.com/googlecolab/google-colab-cli | OFFICIAL-REPO (Apache-2.0, created 2026-04-17, pushed 2026-12-09 per GitHub API) | yes | `compute-src/colab-cli-README.md`, `colab-cli-01_session_management.md` ... `colab-cli-05_run_command.md`, `colab-cli-demos.md` |
| S7 | colabtools issue #6076 "G4 and H100 unavailable." (2026-08-06, closed) | https://github.com/googlecolab/colabtools/issues/6076 | mostly USER-REPORT; one comment by account `spencersgoogle` (GitHub `author_association` NONE; a "Spencer Shumway, Product Manager, Google Colab" signs the Google blog posts S45/S46, so the handle is plausibly him, unverified) | yes | `compute-src/gh-issue-6076.txt` |
| S8 | colabtools issue #6379 CU rate spike (2026-12-03) | https://github.com/googlecolab/colabtools/issues/6379 | USER-REPORT | yes | `compute-src/gh-issue-6379.txt` |
| S9 | colabtools issue #6392 fallback to L4/T4 (2026-12-04) | https://github.com/googlecolab/colabtools/issues/6392 | USER-REPORT | yes | `compute-src/gh-issue-6392.txt` |
| S10 | Cloud TPU: TPU v6e | https://docs.cloud.google.com/tpu/docs/v6e (last updated 2026-12-03 UTC) | OFFICIAL | yes; re-fetched live for the audit | `compute-src/tpu-v6e.txt` |
| S11 | Cloud TPU: Introduction to Cloud TPU | https://docs.cloud.google.com/tpu/docs/intro-to-tpu (last updated 2026-12-03 UTC) | OFFICIAL | yes | `compute-src/tpu-intro.txt` (`tpu-tpus.txt` is a second copy of the same page) |
| S12 | Cloud TPU: TPU architecture | https://docs.cloud.google.com/tpu/docs/system-architecture-tpu-vm (last updated 2026-12-03 UTC) | OFFICIAL | yes | `compute-src/tpu-system-arch.txt` |
| S13 | Cloud TPU: PyTorch on Cloud TPU (TorchTPU) | https://docs.cloud.google.com/tpu/docs/pytorch-on-tpu | OFFICIAL | yes | `compute-src/tpu-pytorch-on-tpu.txt` |
| S14 | Cloud TPU: Run a calculation using PyTorch (PyTorch/XLA, deprecated banner) | https://docs.cloud.google.com/tpu/docs/run-calculation-pytorch | OFFICIAL | yes | `compute-src/tpu-pytorch.txt` |
| S15 | Cloud TPU: Run a calculation using JAX | https://docs.cloud.google.com/tpu/docs/run-calculation-jax | OFFICIAL | yes | `compute-src/tpu-jax.txt` |
| S16 | Cloud TPU: JAX AI stack | https://docs.cloud.google.com/tpu/docs/jax-ai-stack | OFFICIAL | yes | `compute-src/tpu-jax-ai-stack.txt` |
| S17 | Cloud TPU release notes | https://docs.cloud.google.com/tpu/docs/release-notes | OFFICIAL | yes | `compute-src/tpu-release-notes.txt` |
| S18 | Cloud TPU pricing | https://cloud.google.com/tpu/pricing | OFFICIAL | yes (no date on page) | `compute-src/tpu-v6e-pricing.txt` |
| S19 | Cloud TPU: supported software versions | https://docs.cloud.google.com/tpu/docs/supported-tpu-versions | OFFICIAL | yes | `compute-src/tpu-supported-versions.txt` |
| S20 | Compute Engine: accelerator-optimized machines (G4 section, H100 row) | https://docs.cloud.google.com/compute/docs/accelerator-optimized-machines | OFFICIAL (Compute Engine, **not Colab**) | yes | `compute-src/gce-accel.txt` |
| S21 | Compute Engine: GPU machine types | https://docs.cloud.google.com/compute/docs/gpus | OFFICIAL (Compute Engine, not Colab) | yes (G4 numbers taken from S20) | `compute-src/gce-gpus.txt` |
| S22 | Google Developers Blog: TorchTPU (2026-04-07) | https://developers.googleblog.com/en/torchtpu-running-pytorch-natively-on-tpus-at-google-scale/ | OFFICIAL | yes | `compute-src/torchtpu-gblog.txt` |
| S23 | `google-pytorch/torch_tpu` README | https://github.com/google-pytorch/torch_tpu | OFFICIAL-REPO | yes | `compute-src/torchtpu-readme.md` |
| S24 | PyTorch/XLA README (deprecation banner) | https://github.com/pytorch/xla | OFFICIAL-REPO | yes | `compute-src/pytorch-xla-readme.md` |
| S25 | PyTorch blog "Introducing TorchTPU" | https://pytorch.org/blog/introducing-torchtpu/ | OFFICIAL | yes; AUDIT: now quoted (compilation cache tiers) | `compute-src/torchtpu-pytorch-blog.txt` |
| S26 | JAX docs: Just-in-time compilation | https://docs.jax.dev/en/latest/jit-compilation.html | OFFICIAL | yes | `compute-src/jax-jit.txt` |
| S27 | JAX docs: Common gotchas / sharp bits | https://docs.jax.dev/en/latest/notebooks/Common_Gotchas_in_JAX.html | OFFICIAL | yes | `compute-src/jax-sharp-bits.txt` |
| S28 | JAX docs: Installation | https://docs.jax.dev/en/latest/installation.html | OFFICIAL | yes | `compute-src/jax-installation.txt` |
| S29 | JAX docs: Key concepts | https://docs.jax.dev/en/latest/key-concepts.html | OFFICIAL | fetched, not quoted | `compute-src/jax-key-concepts.txt` |
| S30 | "How to Scale Your Model", Part 2 "All About TPUs" (Google DeepMind, published Feb 4 2025, page updated to TPU7x) | https://jax-ml.github.io/scaling-book/tpus/ | OFFICIAL (DeepMind-authored book) | yes | `compute-src/scaling-book.txt` |
| S31 | Hugging Face Hub: upload guide | https://huggingface.co/docs/huggingface_hub/guides/upload | OFFICIAL | yes | `compute-src/hf-upload.txt` |
| S32 | Hugging Face Hub: download guide | https://huggingface.co/docs/huggingface_hub/guides/download | OFFICIAL | yes | `compute-src/hf-download.txt` |
| S33 | Hugging Face Hub: CLI guide | https://huggingface.co/docs/huggingface_hub/guides/cli | OFFICIAL | yes | `compute-src/hf-cli.txt` |
| S34 | colabtools README | https://github.com/googlecolab/colabtools | OFFICIAL-REPO | yes, trivial (1.3 KB) | `compute-src/colabtools-readme.md` |
| S35 | **Colab release notes notebook, complete through 2026-12-07** (the notebook the Colab UI itself shows) | https://colab.research.google.com/v2/external/notebooks/relnotes.ipynb (JSON behind https://colab.research.google.com/notebooks/relnotes.ipynb) | OFFICIAL | yes (byte-identical on re-fetch) | `compute-src/colab-relnotes.ipynb`, `compute-src/colab-relnotes.txt` |
| S36 | Colab pricing page: server-rendered attributes + plan text in the page script | https://colab.research.google.com/signup and https://ssl.gstatic.com/colaboratory-static/common/a5148809e616158531e9f9e267606382/signup_binary.js | OFFICIAL | yes (prices are localised to the country of the fetching IP, an EU country; re-fetch with `?hl=en&gl=US` returned the same strings) | `compute-src/colab-signup.html`, `compute-src/colab-signup_binary.js` |
| S37 | Google AI plans page (Colab compute-unit row) | https://one.google.com/intl/en_us/about/google-ai-plans/ | OFFICIAL | yes (no date on page) | `compute-src/google-ai-plans.html`, `compute-src/google-ai-plans.txt` |
| S38 | Colab web-app config embedded in every notebook page | https://colab.research.google.com/notebooks/relnotes.ipynb (HTML shell; any notebook URL serves the same config) | OFFICIAL (machine-readable page data, not prose) | yes | `compute-src/colab-app-shell-config.html`, `compute-src/colab-app-shell-config.txt` (hex escapes decoded) |
| S39 | Colab notebook "Making the Most of your Colab Subscription" | https://colab.research.google.com/v2/external/notebooks/pro.ipynb | OFFICIAL | yes | `compute-src/colab-pro.ipynb`, `colab-pro.txt` |
| S40 | Colab v6e-1 example notebook (named in the 2025-05-12 release note) | https://colab.research.google.com/v2/external/notebooks/jax_tpu_v6e1.ipynb | OFFICIAL | yes (first pass could not fetch it) | `compute-src/colab-jax_tpu_v6e1.ipynb`, `colab-jax_tpu_v6e1.txt` |
| S41 | Colab notebook "TPUs in Colab" | https://colab.research.google.com/v2/external/notebooks/tpu.ipynb | OFFICIAL | yes | `compute-src/colab-tpu.ipynb`, `colab-tpu.txt` |
| S42 | Colab notebook on external data (local files, Drive, Sheets, GCS) | https://colab.research.google.com/v2/external/notebooks/io.ipynb | OFFICIAL | yes | `compute-src/colab-io.ipynb`, `colab-io.txt` |
| S43 | Colab notebook "Tensorflow with GPU" | https://colab.research.google.com/v2/external/notebooks/gpu.ipynb | OFFICIAL | yes | `compute-src/colab-gpu.ipynb`, `colab-gpu.txt` |
| S44 | `googlecolab/backend-info` (what is installed in the CPU/GPU/TPU images) | https://github.com/googlecolab/backend-info (raw: https://raw.githubusercontent.com/googlecolab/backend-info/main/pip-freeze.tpu.txt etc.) | OFFICIAL-REPO (latest commit 2026-12-08 per GitHub API) | yes | `compute-src/backend-info-README.md`, `backend-info-pip-freeze.tpu.txt`, `backend-info-pip-freeze.gpu.txt`, `backend-info-pip-freeze.txt`, `backend-info-os-info*.txt` |
| S45 | Google Developers Blog "Colab is now part of your Google AI plan" (2026-09-22) | https://developers.googleblog.com/colab-is-now-part-of-your-google-ai-plan | OFFICIAL | yes | `compute-src/colab-gblog-google-ai-plan.txt` |
| S46 | Google Developers Blog "Introducing the Google Colab CLI" (2026-06-05) | https://developers.googleblog.com/introducing-the-google-colab-cli/ | OFFICIAL | yes | `compute-src/colab-gblog-cli.txt` |
| S47 | Colab CLI: changelog, SSH design doc, file-management doc, source for `colab usage`, example script | https://github.com/googlecolab/google-colab-cli (`CHANGELOG.md`, `docs/06_ssh_access.md`, `src/colab_cli/consumption.py`, `examples/finetune_run.py`) | OFFICIAL-REPO | yes | `compute-src/colab-cli-CHANGELOG.md`, `colab-cli-docs_06_ssh_access.md`, `colab-cli-03_file_management.md`, `colab-cli-src_colab_cli_consumption.py`, `colab-cli-src_colab_cli_commands_usage.py`, `colab-cli-examples_finetune_run.py`, others `colab-cli-*` |
| S48 | Colab VS Code extension: README and API types | https://github.com/googlecolab/colab-vscode | OFFICIAL-REPO | yes | `compute-src/colab-vscode-README.md`, `colab-vscode-src_colab_consumption_status-bar.ts`, `colab-vscode-src_colab_client_v1_api.ts`, `colab-vscode-src_colab_types.ts`, `colab-vscode-src_colab_client_v2_colab-api.json` |
| S49 | Colab MCP server README | https://github.com/googlecolab/colab-mcp | OFFICIAL-REPO | yes | `compute-src/colab-mcp-README.md` |
| S50 | NVIDIA H100 product page (spec table) | https://www.nvidia.com/en-us/data-center/h100/ | OFFICIAL (NVIDIA) | yes (first pass had not fetched it) | `compute-src/nvidia-h100.txt` |
| S51 | NVIDIA RTX PRO 6000 Blackwell Server Edition product page (spec table) | https://www.nvidia.com/en-us/data-center/rtx-pro-6000-blackwell-server-edition/ | OFFICIAL (NVIDIA) | yes | `compute-src/nvidia-rtxpro6000.txt` |
| S52 | Compute Engine pricing: accelerator-optimized machines (G4, H100, A100 on-demand prices; Iowa selected by default) | https://cloud.google.com/products/compute/pricing/accelerator-optimized | OFFICIAL (Compute Engine, **not Colab**) | yes (text only; the 5.6 MB HTML was not kept) | `compute-src/gce-accel-pricing.txt` |
| S53 | `tpu-info` CLI README | https://github.com/AI-Hypercomputer/cloud-accelerator-diagnostics/tree/main/tpu_info (raw README) | OFFICIAL-REPO | yes | `compute-src/tpu-info-README.md` |
| S54 | Cloud TPU performance guide | https://docs.cloud.google.com/tpu/docs/performance-guide | OFFICIAL | yes | `compute-src/tpu-performance-guide.txt` |
| S55 | TorchTPU user guide (9 pages: index, intro, get started on a VM, feature set, FAQ, execution model, memory model, dynamic shapes, numerical precision) | https://torchtpu.readthedocs.io/en/latest/ (page slugs = file names, e.g. `/en/latest/intro_to_torchtpu/`, `/en/latest/dynamic_shapes/`) | OFFICIAL (project docs) | yes (first pass had not fetched it) | `compute-src/torchtpu-rtd-*.txt` |
| S56 | Scaling Book, other parts: Part 1 rooflines, Part 7 inference, Part 10 JAX, Part 12 GPUs, index | https://jax-ml.github.io/scaling-book/roofline/ , `/inference/` , `/jax-stuff/` , `/gpus/` | OFFICIAL (DeepMind-authored book) | yes | `compute-src/scaling-book-roofline.txt`, `scaling-book-inference.txt`, `scaling-book-jax.txt`, `scaling-book-gpus.txt`, `scaling-book-index.txt` |
| S57 | JAX docs, more pages: asynchronous dispatch, benchmarking, persistent compilation cache, control flow, GPU memory allocation, FAQ, stateful computations | https://docs.jax.dev/en/latest/async_dispatch.html , `benchmarking.html` , `persistent_compilation_cache.html` , `control-flow.html` , `gpu_memory_allocation.html` , `faq.html` , `stateful-computations.html` | OFFICIAL | yes | `compute-src/jax-async_dispatch.txt`, `jax-benchmarking.txt`, `jax-compilation-cache.txt`, `jax-control-flow.txt`, `jax-gpu-memory.txt`, `jax-faq.txt`, `jax-stateful.txt` |
| S58 | Orbax "Checkpointing with Orbax" | https://orbax.readthedocs.io/en/latest/guides/checkpoint/orbax_checkpoint_101.html | OFFICIAL | yes | `compute-src/orbax-checkpoint-101.txt` |
| S59 | JAX AI Stack tutorial "Train a miniGPT language model with JAX" | https://docs.jaxstack.ai/en/latest/JAX_for_LLM_pretraining.html (notebook: https://github.com/jax-ml/jax-ai-stack/blob/main/docs/source/JAX_for_LLM_pretraining.ipynb) | OFFICIAL-REPO | yes | `compute-src/jaxstack-JAX_for_LLM_pretraining.ipynb`, `jaxstack-JAX_for_LLM_pretraining.txt` |
| S60 | Cloud TPU: Train a model using TPU v6e; Troubleshoot your Cloud TPU workflow | https://docs.cloud.google.com/tpu/docs/v6e-training , https://docs.cloud.google.com/tpu/docs/troubleshooting/troubleshooting | OFFICIAL | yes; both carry a "Cloud TPU API ... no longer under active development" caution; partly read, not quoted | `compute-src/tpu-v6e-train.txt`, `tpu-troubleshooting.txt` |
| S61 | colabtools notebook "Distributed tuning with Gemma using Keras" (TPU) | https://github.com/googlecolab/colabtools/blob/main/notebooks/Gemma_Distributed_Fine_tuning_on_TPU.ipynb | OFFICIAL-REPO | yes; opened, Keras/TF-era, **not used** for any claim | `compute-src/colabtools-Gemma_Distributed_Fine_tuning_on_TPU.txt` |
| S62 | GitHub REST API repo metadata (archived flag, push dates) | https://api.github.com/repos/pytorch/xla and four others | OFFICIAL (API) | yes | `compute-src/gh-api-repos.txt` |
| V1 | Video "Understanding JAX: JIT, XLA, and Pure Functions Explained" (Google for Developers, Yufeng Guo, uploaded 2026-01-15, 10:06) | https://www.youtube.com/watch?v=SMAsCd4W5Z0 | OFFICIAL (Google channel), human-written captions | yes | `transcripts/compute-SMAsCd4W5Z0.en.vtt`, `transcripts/compute-SMAsCd4W5Z0.txt` |
| V2 | Video "Intro to JAX: Accelerating Machine Learning research" (TensorFlow channel, Jake VanderPlas, uploaded 2021-11-11, 10:29) | https://www.youtube.com/watch?v=WdTeDXsOSj4 | OFFICIAL (Google channel), auto captions | yes | `transcripts/compute-WdTeDXsOSj4.en.vtt`, `transcripts/compute-WdTeDXsOSj4.txt` |
| V3 | Video "Introducing TorchTPU: Native PyTorch on Google Cloud TPUs" (Google Cloud Tech, uploaded 2026-10-26, 5:07) | https://www.youtube.com/watch?v=u4n558Ul6w0 | OFFICIAL (Google channel), human-written captions | yes | `transcripts/compute-u4n558Ul6w0.en.vtt`, `transcripts/compute-u4n558Ul6w0.txt` |
| V4 | Video "Trillium TPU, built to power the future of AI" (Google Cloud, uploaded 2024-10-30, 2:06) | https://www.youtube.com/watch?v=RjRQ1DYnuJA | OFFICIAL (marketing), human-written captions | yes | `transcripts/compute-RjRQ1DYnuJA.en.vtt`, `transcripts/compute-RjRQ1DYnuJA.txt` |
| - | Video "TorchTPU: Running PyTorch Natively on Google TPUs - Claudio Basile" (PyTorch Foundation, 2026-11-12, 23:33) | https://www.youtube.com/watch?v=FcJKLVFvjMY | talk | **no**: captions HTTP 429 on 4 attempts with 75 s pauses | see MISSING.md |
| - | Video "TorchTPU: Running PyTorch Natively on TPUs" (OpenXLA, 2026-09-17, 55:35) | https://www.youtube.com/watch?v=k0o1p4plC98 | talk | **no**: captions HTTP 429 | see MISSING.md |
| - | Medium post "The Google Colab API and MCP endpoint for developers and agents" (linked from the 2026-12-07 release note) | https://medium.com/google-colab/the-google-colab-api-and-mcp-endpoint-for-developers-and-agents-65cfef497056 | OFFICIAL blog | **no**: HTTP 403 to curl | see MISSING.md |
| - | X/Twitter posts linked from release notes (CCU changes, price decreases, high-memory A100) | e.g. https://x.com/GoogleColab/status/1913312272967209357 | OFFICIAL account | **no**, not attempted (X blocks unauthenticated fetches) | - |
| - | Third-party pages about CU rates (flaviocopes.com, fastero.com, aliteq.com, medium.com, ...) | seen only as search snippets | third party | **no**, never opened | not used for any claim |

---

## 2. Extracts by source (first pass, S1-S34; corrections marked AUDIT)

### S1 Colab FAQ (https://research.google.com/colaboratory/faq.html)

Resource limits are not published; hardware varies.

> "Colab resources are not guaranteed and not unlimited, and usage limits sometimes fluctuate." [[colab-faq.txt]]

> "This means that overall usage limits as well as idle timeout periods, maximum VM lifetime, GPU types available, and other factors vary over time. Colab does not publish these limits, in part because they can vary over time." [[colab-faq.txt]]

> "The types of GPUs and TPUs that are available in Colab vary over time." [[colab-faq.txt]]

> "You can access premium GPUs subject to availability by purchasing one of our paid plans" [[colab-faq.txt]]

Establishes: no chapter may promise that a specific GPU will be available; the FAQ names no G4, H100 or v6e at all. AUDIT: the release notes notebook (S35) and the page config (S38) do name them.

Session length and idle behaviour (FAQ section "How long can notebooks run in Colab?").

> "Colab prioritizes interactive compute. Runtimes will time out if you are idle." [[colab-faq.txt]]

> "In the version of Colab that is free of charge notebooks can run for at most 12 hours, depending on availability and your usage patterns." [[colab-faq.txt]]

> "Colab Pro+ supports continuous code execution for up to 24 hours if you have sufficient compute units. Idle timeouts only apply if code execution terminates." [[colab-faq.txt]]

> "You can expect to experience backend termination if you exhaust your available compute units on a Pro, Pro+, or Pay As You Go plan." [[colab-faq.txt]]

> "Virtual machines are deleted when idle for a while, and have a maximum lifetime enforced by the Colab service." [[colab-faq.txt]]

Establishes: 12 h cap in general (24 h on Pro+ with units and running code); VM state is not durable, so checkpoint off-VM. AUDIT: see the S1 addendum in section 2b for the sentence that applies the 12 h figure to Pro and Pay As You Go too.

Plans, balance, memory.

> "Paid users whose compute unit balance is exhausted will revert to the free-of-charge tier policies and restrictions until the balance is increased." [[colab-faq.txt]]

> "In paid versions of Colab you are able to access machines with a high memory system profile subject to availability and your compute unit balance." [[colab-faq.txt]]

> "Note that memory refers to system memory. All GPU chips have the same memory profile." [[colab-faq.txt]]

> "Executing code in a GPU or TPU runtime does not automatically mean that the GPU or TPU is being utilized. To avoid hitting your GPU usage limits, we recommend switching to a standard runtime if you are not utilizing the GPU. Choose Runtime > Change Runtime Type and set Hardware Accelerator to None." [[colab-faq.txt]]

> "Consider closing your Colab tabs when you are done with your work, and avoid opting for GPUs or extra memory when it is not needed for your work." [[colab-faq.txt]]

Establishes: develop on CPU runtime or laptop, attach accelerator only for the measured step. (The sentence "All GPU chips have the same memory profile" is about system RAM, not VRAM; do not read it as VRAM parity.)

Google AI plans also grant compute units.

> "Subscribing to an eligible Google AI plan now also unlocks premium Colab benefits, similar to those offered by Colab's own paid plans: a monthly allotment of Colab compute units, access to more powerful GPUs and TPUs, and, on higher plans, additional capabilities such as background execution." [[colab-faq.txt]]

> "A Google AI plan and a Colab-native subscription (such as Colab Pro or Pro+) can be active on the same account at the same time, and the compute units from each are added to the same balance." [[colab-faq.txt]]

Prohibited uses (affects serving labs).

> "remote control such as SSH shells, remote desktops" [[colab-faq.txt]]

> "bypassing the notebook UI to interact primarily via a web UI" [[colab-faq.txt]]

> "The following are disallowed from managed Colab runtimes running free of charge, without a positive Colab compute unit balance, and may be terminated at any time without warning:" [[colab-faq.txt]]

> "file hosting, media serving, or other web service offerings not related to interactive compute with Colab" [[colab-faq.txt]]

Establishes: a "serve a model as SaaS from Colab" lab is against the stated policy for web-service offerings on all managed runtimes; an in-notebook client calling a server process inside the same VM is the safe pattern. Writers should test the engine from a notebook cell, not expose a public endpoint. AUDIT: the four quotes above come from two different lists in the FAQ; the full lists and which one applies to paid users are quoted in the S1 addendum (section 2b). SSH and web-UI use are restricted only "without a positive Colab compute unit balance"; web-service offerings are disallowed "from all managed Colab runtimes".

Drive behaviour (FAQ "Using Colab").

> "Avoid making many small I/O reads, instead opting to copy data from Drive to the Colab VM in an archive format (e.g. .zip or .tar.gz files) and unarchive the data locally on the VM instead of in the mounted Drive directory." [[colab-faq-refetch.txt]]

> "Avoid storing thousands of items in the top-level "My Drive" folder: storing more than approximately ten thousand items in the root directory can cause mounting to fail." [[colab-faq.txt]]

> "If you attempt to move files from one folder to another via Colab and your operation is interrupted, you may lose all of the data in transit." [[colab-faq.txt]]

> "Note that purchasing more space on Drive will not increase the amount of disk available on Colab VMs. Subscribing to Colab Pro will." [[colab-faq.txt]]

> "Colab notebooks are stored in Google Drive, or can be loaded from GitHub." [[colab-faq.txt]]

Establishes: Drive is for notebooks and checkpoints, not for many small files; copy archives to local VM disk.

### S2 Colab release notes (md view; newest entry 2025-08-27)

AUDIT: this page is a stale mirror. The complete notes, through 2026-12-07, are in S35 (section 2b); prefer S35 for every release-note quote.

> "Launched Colab's fastest deep learning accelerator: v6e-1 (Trillium) TPUs!! 2x the high bandwidth memory as v5e-1 (32GB) and a whopping peak rating of 918 BF16 TFLOPS (nearly 3x A100)!️ Try them out with JAX \& Flax in our [example notebook](https://colab.sandbox.google.com/notebooks/jax_tpu_v6e1.ipynb)" [[colab-relnotes.md]] (entry dated 2025-05-12)

Establishes: Colab's v6e runtime is "v6e-1": one chip, 32 GB HBM, 918 BF16 TFLOPS. (The note says "2x the HBM as v5e-1 (32GB)": the parenthesis is ambiguous but S10 confirms 32 GB per v6e chip.)

> "Pro+ Subscriptions give 600 CCUs now: <https://x.com/GoogleColab/status/1913312272967209357>" [[colab-relnotes.md]] (entry dated 2025-05-12)

Establishes: a dated data point (May 2025) that Pro+ gave 600 CCUs. AUDIT: the pricing page still says 600 for Pro+ and 100 for Pro (S36), and the Google AI plans page gives 50 / 200 / 1,000 / 2,000 per month (S37); the "2,500" figure appears only in a user post.

> "TPU v5e-1 Runtimes are now available for selection ([tweet](https://x.com/GoogleColab/status/1869458629230993619))." [[colab-relnotes.md]] (2025-01-13 entry)

> "GPU prices were decreased ([tweet](https://x.com/GoogleColab/status/1869458629230993619))." [[colab-relnotes.md]] (2025-01-13 entry)

> "TPU memory usage and utilization can now be checked with !tpu-info" [[colab-relnotes.md]] (2024-08-20 entry)

Establishes: `!tpu-info` is the Colab-documented device check for TPU runtimes.

> "L4 runtime is now available for paid users" [[colab-relnotes.md]] (2024-04-15 entry)

> "Julia language runtimes available with GPU and TPU support" [[colab-relnotes.md]]

> "Python runtimes upgraded to Python 3.12." [[colab-relnotes.md]] (2025-08-27 entry)

Establishes: G4 and H100 are not in this stale copy (it ends 2025-08-27). AUDIT: they are in the full notebook: G4 on 2026-03-25, H100 on 2026-01-20 (S35).

### S3 Colab runtime versions (https://research.google.com/colaboratory/runtime-version-faq.html)

> "Currently, past runtime versions are available for 1 year after their release." [[colab-runtime-faq.txt]]

> "2026.10 Ubuntu 24.04.5 LTS Python 3.13.18 numpy 2.1.3 PyTorch 2.11.0 Jax 0.11.1 TensorFlow 2.21.0 (not included in TPU runtimes)" [[colab-runtime-faq.txt]]

> "2026.07 Ubuntu 22.04.5 LTS Python 3.12.13 numpy 2.0.2 PyTorch 2.11.0 Jax 0.7.2" [[colab-runtime-faq.txt]]

> "Generally, we recommend using the latest runtime version, which all notebooks are configured to do by default, and adding code to your notebook to install specific versions of libraries that you need." [[colab-runtime-faq.txt]]

> "It can take 2-3 minutes to connect to a past runtime version, instead of the few seconds it takes to connect to a default runtime." [[colab-runtime-faq.txt]]

Establishes: the page lists versions "available to pin to", the newest being 2026.10. AUDIT: the default runtime is newer than 2026.10: the 2026-12-07 release note moves PyTorch to 2.14.1 and TPU JAX to 0.11.2 (S35, S44), while 2026.10 pins PyTorch 2.11.0 and Jax 0.11.1. Labs should pin exact library versions in the first cell. Python 3.13 / JAX 0.11.1 vs earlier Python 3.12 / JAX 0.7.2 means notebook code must tolerate both.

### S6 Colab CLI (official `googlecolab` org)

> "Spin up CPU, GPU (T4, L4, G4, H100, A100), or TPU (v5e1, v6e1) runtimes in seconds." [[colab-cli-README.md]]

> "`colab new [-s NAME] [--gpu GPU] [--tpu TPU] [--high-mem]` | Allocate a new CPU, GPU, or TPU VM runtime (optionally high-RAM)" [[colab-cli-README.md]]

> "`colab usage` | Show account compute-unit usage rate and balance" [[colab-cli-README.md]]

> "Single-shape runtimes (G4, L4, H100, v5e1, v6e1) ignore this flag." [[colab-cli-README.md]]

> "Requires Colab Pro or Pro+ entitlement for supported accelerators (CPU, T4, A100, etc.)." [[colab-cli-README.md]]

> "**Output**: `Current balance: … compute units`, `Usage rate: {rate}/hr`" [[colab-cli-04_automation_and_utility.md]]

Establishes: the in-product way to read your actual CU burn rate is `colab usage` (or the CU readout in the notebook UI); G4, H100 and v6e1 each come in exactly one machine shape (no high-RAM option).

The CLI's design doc describes accelerators (AUDIT: its one-line G4 gloss, "entry-level datacenter GPU", is loose wording in a design note; the release notes (S35) are authoritative: RTX PRO 6000 Blackwell, 96 GB):

> "`G4`: NVIDIA G4 (entry-level datacenter GPU)." [[colab-cli-01_session_management.md]]

> "`H100`: NVIDIA H100 (latest-gen performance GPU)." [[colab-cli-01_session_management.md]]

> "`V6E1`: TPU v6e (1 core, high performance)." [[colab-cli-01_session_management.md]]

> "Added `G4` and `H100` to `HIGH_MEM_ONLY_ACCELERATORS` so `--high-mem` resolves to `Shape.STANDARD` (omitting `shape=hm`) and prints the ignored notice instead of triggering HTTP 400 from `/tun/m/assign`." [[colab-cli-01_session_management.md]]

Commands for the notebook-free workflow (used in labs section 4):

> "colab new -s trainer --gpu A100 colab install -s trainer torch transformers colab exec -s trainer -f train.py colab download -s trainer checkpoints/model.bin ./model.bin colab stop -s trainer" [[colab-cli-README.md]]

> "Provision a fresh VM, execute a local script with forwarded arguments, retrieve output files, and automatically tear down the runtime in a single command." [[colab-cli-README.md]]

> "Sessions stay alive as long as the kernel is active, with the Colab backend automatically maintaining liveness." [[colab-cli-README.md]]

> "`colab drivemount [-s NAME] [PATH]` | Mount Google Drive on the VM (default: `/content/drive`)" [[colab-cli-README.md]]

> "`--timeout` is now an idle limit: the run fails only after that many seconds without output, so a script that keeps printing can run as long as it needs, and `--timeout 0` means no limit." [[colab-cli-05_run_command.md]]

> "**Platform support:** the Colab CLI currently supports **Linux and macOS** only." [[colab-cli-README.md]]

Establishes: the reader's Linux laptop can drive Colab GPUs/TPUs from a terminal; `colab run --gpu G4 script.py` is the "run it, fetch results, release the VM" pattern. Caveat: `colab ssh` conflicts with the FAQ's "remote control such as SSH shells" clause for free/no-balance runtimes (balance must be positive).

### S7 colabtools issue #6076 (2026-08-06 to 2026-11-01)

> "We have made some recent changes to accelerator availability due to increased demand, cost, and upcoming launches. H100 and G4(RTX Pro 6000) runtimes are only available to Pro+ users for the time being. The H100 change is likely permanent, but we are looking to bring back G4 to Pro users in the near future." [[gh-issue-6076.txt]] (comment by `spencersgoogle`, 2026-08-10)

> "I actually haven't been able to try it even once." [[gh-issue-6076.txt]] (user BioMolDynamics on H100 after upgrading to Pro+, 2026-08-11; user report)

> "Hi, here are the GPUs I can choose with Pro plan. I have more than enough compute units. G4 is grayed out along with H100 which is disappointing." [[gh-issue-6076.txt]] (user guzelonur, 2026-09-08; user report)

Establishes: as of Aug 2026 (official-looking comment) H100 and G4 were gated to Pro+; one user in Sep 2026 still saw both greyed out on Pro. AUDIT: the "G4(RTX Pro 6000)" parenthetical agrees with the official release note of 2026-03-25 (S35).

### S8 colabtools issue #6379 (2026-12-03, user report)

> "**G4 rate spike (Dec 1, 2026):** During a brief successful connection to a **G4** runtime, the consumption rate was **11.2 CU/hour** (up from ~8 CU/hour a month ago)." [[gh-issue-6379.txt]]

> "**A100 rate spike (Dec 3, 2026):** After finally managing to connect to an **A100** runtime today, the consumption rate jumped to **13.1 CU/hour** (compared to ~7.5–8.9 CU/hour previously)." [[gh-issue-6379.txt]]

> "There is no official rate table, and users only discover the current consumption rate *after* connecting to a runtime." [[gh-issue-6379.txt]]

> "Repeatedly hitting `CreateAssignment` (POST) failures returning `400 Bad Request` (`AssignFailure [4]`), with the frontend retrying every 30 seconds and failing indefinitely when attempting to connect to high-tier GPUs (G4 / A100)." [[gh-issue-6379.txt]]

Establishes: one user measured ~8 to 11.2 CU/h on G4 in Nov/Dec 2026; H100 rate not in any retrieved source; rates change without notice; the reporter states no official table exists.

### S9 colabtools issue #6392 (2026-12-04, user report)

> "Currently, when requesting a high-tier accelerator (such as **H100, G4, A100, or TPU v6e-1**) and capacity is temporarily unavailable, Colab automatically falls back / routes the session to a much lower-tier runtime (e.g., **L4 or T4**)." [[gh-issue-6392.txt]]

> "Workloads designed for 80–96 GB VRAM (or TPU XLA / native `bfloat16` / high FP16/BF16 throughput) immediately OOM, fail on unsupported precision (e.g., `bfloat16` on T4), or slow down by 3–5×, making the fallback runtime unusable." [[gh-issue-6392.txt]]

> "Also, I was stuck in the queue for what felt like an hour and a half to two hours, and eventually got assigned a G4 instance." [[gh-issue-6392.txt]]

Establishes (user reports, Dec 2026): high-tier runtimes may be silently replaced by T4/L4 and can take long to allocate. Labs must start with a device-check cell that asserts the GPU name and memory and stops if it is not the intended tier.

### S10 TPU v6e (https://docs.cloud.google.com/tpu/docs/v6e, last updated 2026-12-03 UTC)

> "This document describes the architecture and supported configurations of Cloud TPU v6e (Trillium). On all technical surfaces, such as the API and logs, and throughout this document, Trillium will be referred to as v6e." [[tpu-v6e.txt]]

> "Each v6e chip contains one TensorCore and connects to the host through a PCIe Gen5 interface. Each TensorCore contains two 256x256 matrix-multiply units (MXU), a 128x8 vector processing unit (VPU) with 128 lanes x 8 sublanes, two cross-lane units (XLUs), and a scalar processing unit (SPU)." [[tpu-v6e.txt]]

Specification table (rows verbatim, "label | value"):

> "Peak compute per chip (bf16) | 918 TFLOPs" [[tpu-v6e.txt]]

> "Peak compute per chip (Int8) | 1836 TOPs" [[tpu-v6e.txt]]

> "HBM capacity per chip | 32 GB" [[tpu-v6e.txt]]

> "HBM bandwidth per chip | 1638 GBps" [[tpu-v6e.txt]]

> "Bidirectional inter-chip interconnect (ICI) bandwidth (per chip) | 800 GBps" [[tpu-v6e.txt]]

> "DRAM per host | 1536 GiB" [[tpu-v6e.txt]]

> "Chips per host | 8" [[tpu-v6e.txt]]

> "TPU Pod size | 256 chips" [[tpu-v6e.txt]]

> "Interconnect topology | 2D torus" [[tpu-v6e.txt]]

> "Host interface | PCIe Gen5 x8 per chip" [[tpu-v6e.txt]]

> "Special features | SparseCore" [[tpu-v6e.txt]]

> "Monitoring tools and ML frameworks, such as tpu-info, JAX, and PyTorch, report user-allocatable HBM rather than total physical capacity. On TPU v6e, usable HBM is 31.25 GiB out of 32 GiB of physical HBM per chip." [[tpu-v6e.txt]]

Establishes: a Colab v6e-1 runtime should show about 31.25 GiB usable HBM per `tpu-info`/JAX (inference from S2 + S10; not verified on a live Colab runtime).

VM shapes:

> "Each TPU v6e VM can contain 1, 4, or 8 chips." [[tpu-v6e.txt]]

> "v6e-1: A VM with only a single chip, primarily intended for testing" [[tpu-v6e.txt]]

> "v6e-8: A full-host VM that has been optimized for an inference use case with all 8 chips attached to a single VM." [[tpu-v6e.txt]]

> "1-chip VM | 44 | 176 | 1" [[tpu-v6e.txt]] (columns: vCPUs per VM, RAM GB per VM, NUMA nodes)

> "1x1 | 1 | 1/8 | 1 | ct6e-standard-1t | Sub-host" [[tpu-v6e.txt]]

Establishes: Cloud 1-chip v6e VM has 44 vCPU and 176 GB host RAM. Whether Colab's v6e-1 runtime gives the same host RAM is **not stated** anywhere retrieved.

> "This system is optimized for transformer, text-to-image, and convolutional neural network (CNN) training, fine-tuning, and serving." [[tpu-v6e.txt]]

### S11 Introduction to Cloud TPU (updated 2026-12-03)

> "Code that runs on TPUs must be compiled by the accelerated linear algebra (XLA) compiler. XLA is a just-in-time compiler that takes the graph emitted by an ML framework application and compiles the linear algebra, loss, and gradient components of the graph into TPU machine code. The rest of the program runs on the TPU host machine." [[tpu-intro.txt]]

> "The XLA compiler compiles an ML graph just in time for the first batch. If any subsequent batches have different shapes, the model doesn't work. (Re-compiling the graph every time the shape changes is too slow.) Therefore, any model that has tensors with dynamic shapes isn't well suited to TPUs." [[tpu-intro.txt]]

> "A program whose computation is dominated by non-matrix operations such as add, reshape, or concatenate, will likely not achieve high MXU utilization." [[tpu-intro.txt]]

> "When a matrix computation cannot occupy an entire MXU, the compiler pads tensors with zeros." [[tpu-intro.txt]]

> "The XLA compiler attempts to use either the batch size or a feature dimension to maximally use the MXU. Therefore, one of these must be a multiple of 128. Otherwise, the compiler will pad one of them to 128. Ideally, batch size and feature dimensions should be multiples of 8, which enables extracting high performance from the memory subsystem." [[tpu-intro.txt]]

Which hardware for which workload (S11 lists):

> "Quick prototyping that requires maximum flexibility" [[tpu-intro.txt]] (listed under CPUs)

> "Models with a significant number of custom PyTorch/JAX operations that must run at least partially on CPUs" [[tpu-intro.txt]] (listed under GPUs)

> "Models with no custom PyTorch/JAX operations inside the main training loop" [[tpu-intro.txt]] (listed under TPUs)

> "Cloud TPUs are not suited to the following workloads: Linear algebra programs that require frequent branching or contain many element-wise algebra operations Workloads that require high-precision arithmetic Neural network workloads that contain custom operations in the main training loop" [[tpu-intro.txt]]

Establishes: static shapes, padding to multiples of 128/8, no dynamic control flow. Note S11 says the MXU is "a 128x128 systolic array" while S10/S12 say v6e has 256x256 MXUs; S11 is generic, S10/S12 are version-specific.

### S12 TPU architecture

> "An MXU is composed of either 256 x 256 (TPU v6e and TPU7x) or 128 x 128 (TPU versions prior to v6e) multiply-accumulators in a systolic array." [[tpu-system-arch.txt]]

> "All multiplies take bfloat16 inputs, as well as lower-precision formats on supported generations (such as 8-bit integer on TPU v5e and v6e, and FP8 on TPU v5p and TPU7x), while accumulations are performed in FP32 number format." [[tpu-system-arch.txt]]

> "The vector unit is used for general computation such as activations and softmax. The scalar unit is used for control flow, calculating memory addresses, and other maintenance operations." [[tpu-system-arch.txt]]

> "For every calculation in the thousands of ALUs, a GPU must access registers or shared memory to read operands and store the intermediate calculation results." [[tpu-system-arch.txt]]

> "The TPU host streams data into an infeed queue. The TPU loads data from the infeed queue and stores them in High Bandwidth Memory (HBM)." [[tpu-system-arch.txt]]

> "v5p and TPU7x have four SparseCores per chip, and v6e has two SparseCores per chip." [[tpu-system-arch.txt]]

Establishes: GPU vs TPU mental model for the reader: TPU = big matrix unit fed from HBM, XLA-compiled; GPU = general processor, many cores.

### S13 PyTorch on Cloud TPU (TorchTPU)

> "TorchTPU, an open-source, PyTorch-native backend co-developed with the PyTorch team at Meta." [[tpu-pytorch-on-tpu.txt]]

> "Note: TorchTPU replaces PyTorch/XLA. We recommend starting new workloads with TorchTPU and migrating existing PyTorch/XLA workloads to TorchTPU." [[tpu-pytorch-on-tpu.txt]]

> "pip install torch_tpu" [[tpu-pytorch-on-tpu.txt]]

> "import torch device = torch.device("tpu") x = torch.randn((4, 4), device=device) y = torch.ones((4, 4), device=device) result = torch.matmul(x, y).cpu() print(f"Executed on device: {x.device}") print(f"Result shape on CPU: {result.shape}, sum: {result.sum():.4f}")" [[tpu-pytorch-on-tpu.txt]]

> "TorchTPU runs operations eagerly by default using PyTorch's standard one-process-per-device execution model, so existing workloads and libraries run without structural rewrites." [[tpu-pytorch-on-tpu.txt]]

> "torch.compile captures the PyTorch computation graph with TorchDynamo and compiles it into TPU machine code through OpenXLA and StableHLO." [[tpu-pytorch-on-tpu.txt]]

> "Strict (default): dispatches operators individually and asynchronously, with standard imperative PyTorch semantics." [[tpu-pytorch-on-tpu.txt]]

> "torch.compile integration with dynamic shape bounds to reduce recompilations" [[tpu-pytorch-on-tpu.txt]]

> "Both backends run open models such as Qwen, DeepSeek, GLM, Kimi, GPT-OSS, and Gemma 4." [[tpu-pytorch-on-tpu.txt]] (vLLM-TorchTPU and SGLang-TorchTPU)

> "Supported quantization formats include 8-bit (FP8) KV caches and 8-bit (FP8) and 4-bit (MXFP4 and NVFP4) floating-point model checkpoints." [[tpu-pytorch-on-tpu.txt]]

> "Note: vLLM-JAX and SGLang-JAX remain maintained and supported for JAX-based serving workflows." [[tpu-pytorch-on-tpu.txt]]

Establishes: PyTorch-on-TPU is now TorchTPU, not PyTorch/XLA. Any older tutorial using `torch_xla`/`xm.xla_device()` is obsolete. AUDIT: Colab's TPU runtime preinstalls TorchTPU 0.2.0 since 2026-12-07 (S35, S44).

### S14 + S24 PyTorch/XLA deprecation

> "Deprecated: This page applies to PyTorch/XLA, which is deprecated and replaced by TorchTPU. The PyTorch/XLA repo will be archived on November 15, 2026. Start new PyTorch workloads with TorchTPU and migrate existing PyTorch/XLA workloads to TorchTPU." [[tpu-pytorch.txt]]

> "**Deprecated:** This project is deprecated and" [[pytorch-xla-readme.md]]

> "Note: Builds are available for Python 3.8 to 3.11; please use one of the supported versions." [[pytorch-xla-readme.md]]

Establishes: today (2026-12-10) the PyTorch/XLA repo is past its stated archive date. Do not teach it. AUDIT: the GitHub API still reports `archived=false` for pytorch/xla on 2026-12-10 (S62); Colab removed `torch-xla` from the TPU image on 2026-12-07 (S35).

### S22 TorchTPU engineering blog (2026-04-07)

> "A developer should be able to take an existing PyTorch script, change their initialization to “tpu”, and run their training loop without modifying a single line of core logic." [[torchtpu-gblog.txt]]

> "Fused Eager consistently delivers a 50% to 100+% performance increase over Strict Eager, with no setup required by the user." [[torchtpu-gblog.txt]]

> "For example, we frequently see models hardcoding attention head dimensions to 64, while current-generation TPUs achieve peak matrix multiplication efficiency at dimensions of 128 or 256." [[torchtpu-gblog.txt]]

> "A primary focus for our compiler team is reducing recompilations triggered by dynamic sequence lengths and batch sizes." [[torchtpu-gblog.txt]] (listed under road ahead, i.e. still a limitation as of April 2026)

> "First-class support for dynamic shapes directly through torch.compile." [[torchtpu-gblog.txt]] (listed as a goal for the rest of 2026)

Establishes: head_dim 64 under-uses a v6e MXU (256x256); dynamic sequence length still costs recompiles.

### S23 torch_tpu README

> "The notebooks can be opened in Colab. You will need to be running this from a TPU VM, a v6e GCE instance is easiest." [[torchtpu-readme.md]]

> "Currently, **Python 3.11–3.15** is supported" [[torchtpu-readme.md]]

> "pip install torch_tpu --extra-index-url https://download.pytorch.org/whl/cpu" [[torchtpu-readme.md]]

> "A user guide is available at [https://torchtpu.readthedocs.io/](https://torchtpu.readthedocs.io/)." [[torchtpu-readme.md]]

Establishes: the README's notebook instructions point to a TPU VM on Compute Engine. AUDIT: the user guide (S55) says the hello-world can be run "on Colab by enabling the TPU runtime", and Colab preinstalls the package (S35).

### S15 JAX on Cloud TPU VM + S28 JAX install + S26/S27 JAX docs

> "pip install jax[tpu] -f https://storage.googleapis.com/jax-releases/libtpu_releases.html" [[tpu-jax.txt]]

> ">>> import jax Display the number of TPU cores available: >>> jax.device_count()" [[tpu-jax.txt]]

> "Arrays in the Cloud TPU are tiled. This entails padding one of the dimensions to a multiple of 8, and a different dimension to a multiple of 128." [[tpu-jax.txt]]

> "By default, matrix multiplication in JAX on TPUs uses bfloat16 with float32 accumulation." [[tpu-jax.txt]]

> "pip install -U jax" [[jax-installation.txt]] (listed under "CPU-only (Linux/macOS/Windows)")

> "pip install -U "jax[tpu]"" [[jax-installation.txt]] (listed under "TPU (Google Cloud TPU VM)")

> "For users of Colab (https://colab.research.google.com/), be sure you are using TPU v2 and not the older, deprecated TPU runtime." [[jax-installation.txt]]

> "python3 -c "import jax; print(jax.devices())"" [[jax-installation.txt]]

> "pip install -U "jax[cuda13]"" [[jax-installation.txt]] (listed under "GPU (NVIDIA, CUDA 13)")

> "On CUDA 13, JAX supports NVIDIA GPUs that have SM version 7.5 or newer." [[jax-installation.txt]]

> "JAX code used within transforms like jax.jit, jax.vmap, jax.grad, etc. requires all output arrays and intermediate arrays to have static shape: that is, the shape cannot depend on values within other arrays." [[jax-sharp-bits.txt]]

> "JAX transformation and compilation are designed to work only on Python functions that are functionally pure: all the input data is passed through the function parameters, all the results are output through the function results." [[jax-sharp-bits.txt]]

> "JAX arrays are immutable and do not support in-place item assignment. Instead of x[idx] = y, use x = x.at[idx].set(y) or another .at[] method" [[jax-sharp-bits.txt]]

> "When we first invoke f, it will get compiled, and the resulting XLA code will get cached. Subsequent calls of f will reuse the cached code." [[jax-jit.txt]]

> "If we specify static_argnums, then the cached code will be used only for the same values of arguments labelled as static. If any of them change, recompilation occurs." [[jax-jit.txt]]

> "Avoid calling jax.jit() on temporary functions defined inside loops or other Python scopes." [[jax-jit.txt]]

> "To use double-precision numbers, you need to set the jax_enable_x64 configuration variable at startup." [[jax-sharp-bits.txt]]

Establishes: the same JAX code runs on laptop CPU (`pip install -U jax`), Colab GPU (`jax[cuda13]`, Colab preinstalls its own), and v6e; XLA compiles once per shape; pure functions; immutable arrays; float32 default and bf16 matmul on TPU.

### S16 JAX AI stack (also mentions megakernels, relevant to the inference-engineering track)

> "Flax for flexible model authoring, Optax for composable optimization strategies, and Grain for the deterministic data pipelines essential for reproducible large-scale runs." [[tpu-jax-ai-stack.txt]]

> "MaxText as a scalable reference for foundation model training, Tunix for state-of-the-art reinforcement learning (RL) and alignment, and a unified inference solution with vLLM-JAX and the JAX serving runtime." [[tpu-jax-ai-stack.txt]]

> "Qwix for non-intrusive quantization that boosts training and inference speed" [[tpu-jax-ai-stack.txt]]

> "A Megakernel is effectively the entire forward pass (or a large portion) of one specific model, hand-coded using a lower-level API like the CUDA SDK on NVIDIA GPUs." [[tpu-jax-ai-stack.txt]]

> "Pallas | A JAX extension for writing low-level, high-performance custom kernels implemented in Python." [[tpu-jax-ai-stack.txt]]

Establishes: library map for JAX-on-TPU labs; Google's own definition of a megakernel and its TPU analogue (Pallas).

### S30 Scaling Book, Part 2 (How to Scale Your Model)

> "Chips are arranged in sets of 4 on a ‘tray’ connected to a CPU host via PCIe network. This is the format most readers will be familiar with, 4 chips (8 cores on TPU7x since it has two TensorCores per chip, though some older generations combine these into 4 logical megacores) exposed through Colab or a single TPU-VM." [[scaling-book.txt]]

> "TPU v6e | 16x16 | 4x2 | 32GiB | 1.6e12 | 9.20e14 | 1.84e15" [[scaling-book.txt]] (columns: pod size, host size, HBM capacity/chip, HBM BW/chip bytes/s, FLOPs/s/chip bf16, FLOPs/s/chip int8)

> "This nearest-neighbor connectivity is a key difference between TPUs and GPUs. GPUs are connected with a hierarchy of switches that approximate a point-to-point connection between every GPU, rather than using local connections like a TPU." [[scaling-book.txt]]

> "PCIe bandwidth is limited: Like the HBM $\leftrightarrow$ VMEM link, the CPU $\leftrightarrow$ HBM PCIe connection has a specific bandwidth that limits how quickly you can load from host memory to HBM or vice-versa." [[scaling-book.txt]]

> "Answer: We’re loading sizeof(bf16) * 200e9 = 400e9 bytes on 32 chips, meaning 12.5e9 bytes / chip, each with an HBM bandwidth of 1.6e12. So the load takes around 7.8ms." [[scaling-book.txt]]

> "Each sampling step needs to load all parameters from HBM, so it cannot take less than 7.8 ms." [[scaling-book.txt]]

> "TPU v6e can do int8/int4 matrix multiplications 2x/4x faster than bfloat16" [[scaling-book.txt]]

> "Weight matrices need to be padded to size divisible by 256 (128 on generations prior to TPU v6e) in both dimensions to fill up the MXU" [[scaling-book.txt]]

Establishes: the bandwidth-bound decode argument (time per token >= bytes of weights / HBM bandwidth), with v6e numbers; usable for sizing what fits on a single 32 GB v6e-1 chip (about 31.25 GiB usable HBM from S10).

### S17/S18 Cloud TPU release notes and pricing (Cloud pricing is NOT what Colab charges)

> "This Release Note announces General Availability of Trillium AKA v6e." [[tpu-release-notes.txt]] (entry dated December 16, 2024)

> "Double the High Bandwidth Memory (HBM) capacity." [[tpu-release-notes.txt]] (relative to v5e)

> "Prices displayed here are per chip-hour in USD." [[tpu-v6e-pricing.txt]]

> "Trillium | us-east1 | South Carolina | $2.70 | $1.35 / 1 hour | $1.89 / 1 hour | $1.89 | $1.22" [[tpu-v6e-pricing.txt]] (columns in order: On Demand, DWS Flex-start, DWS Calendar Mode, 1-year, 3-year commitment; per chip-hour; page undated)

Establishes: reference point for "what does one v6e chip-hour cost on Google Cloud": $2.70 on demand in us-east1. AUDIT: the CU-to-currency conversion is now available from the pricing page (S36); the CU-per-hour rate of the v6e-1 runtime is still not.

### S20 Compute Engine G4 (GCE, not Colab)

> "The G4 machine series uses the AMD EPYC Turin CPU platform and features NVIDIA RTX PRO 6000 Blackwell Server Edition GPUs." [[gce-accel.txt]]

> "G4 instances automatically attach NVIDIA RTX PRO 6000 Blackwell Server Edition GPUs, which offer 96 GB GPU memory per GPU." [[gce-accel.txt]]

> "NVIDIA RTX PRO 6000 | G4 | Blackwell | 96 GB GDDR7 (1.597 TBps) | 1/8, 1/4, 1/2, 1, 2, 4, 8 | 200 Gbps | Up to 3,000 GiB | PCIe Gen 5" [[gce-accel.txt]]

> "NVIDIA H100 | A3 Mega, High, Edge | Hopper | 80 GB HBM3 (3.35 TBps) | 1, 2, 4, 8 | Up to 1,000 Gbps" [[gce-accel.txt]]

> "the NVIDIA RTX PRO 6000 GPU includes 24,064 CUDA cores, 752 5th-gen Tensor cores, and 188 4th-gen RT cores." [[gce-accel.txt]]

> "5th-Generation Tensor Cores: these cores introduce support for FP4 precision" [[gce-accel.txt]]

> "The G4 machine series also provide a low-cost solution for performing single host inference and model tuning compared with A series machine types." [[gce-accel.txt]]

Establishes: the Colab "G4" name matches Compute Engine's G4 series (RTX PRO 6000 Blackwell, 96 GB GDDR7, 1.597 TB/s) per the S7 parenthetical "G4(RTX Pro 6000)"; H100 is 80 GB HBM3 at 3.35 TB/s. These are GCE specs. AUDIT: Colab's release note restates the G4 GPU model and 96 GB (S35); NVIDIA's own tables are in S50/S51.

### S31-S33 Hugging Face Hub (moving checkpoints between laptop and Colab)

> "Resumable: if the upload is interrupted for any reason, simply re-run the same call. Files already committed are detected and skipped, and chunks already uploaded are deduplicated — re-uploading them transfers (almost) no data. No local state is involved: you can even resume from a different machine." [[hf-upload.txt]]

> "hf upload Wauplin/my-cool-model ./models/model.safetensors model.safetensors" [[hf-upload.txt]]

> "hf upload Wauplin/my-cool-model ./models ." [[hf-upload.txt]]

> "upload_folder() and the hf upload command are the go-to solutions to upload files to the Hub, including for very large folders. Files are streamed to the Hub in several commits and the process resumes automatically if it gets interrupted. Simply re-run the same call and already-uploaded files are skipped." [[hf-upload.txt]]

> "snapshot_download() downloads an entire repository at a given revision." [[hf-download.txt]]

> "snapshot_download(repo_id="lysandre/arxiv-nlp", allow_patterns="*.json")" [[hf-download.txt]]

> "hf auth login" [[hf-cli.txt]]

> "hf auth login --token $HF_TOKEN --add-to-git-credential" [[hf-cli.txt]]

Establishes: HF Hub is the cleanest laptop-to-Colab-to-laptop checkpoint channel; uploads resume after a disconnect.

### S12b Extra extracts added by a chapter writer during the first pass (2026-12-10)

All quotes verbatim from the local copy named in brackets (line breaks in the source joined with a space).

TPU architecture page, "How a CPU / GPU / TPU works" (`compute-src/tpu-system-arch.txt`, lines 270-330):

> "A CPU is a general-purpose processor based on the von Neumann architecture." [[tpu-system-arch.txt]]
> "A CPU loads values from memory, performs a calculation on the values and stores the result back in memory for every calculation. Memory access is slow when compared to the calculation speed and can limit the total throughput of CPUs. This is often referred to as the Von Neumann bottleneck." [[tpu-system-arch.txt]]
> "To gain higher throughput, GPUs contain thousands of Arithmetic Logic Units (ALUs) in a single processor. A modern GPU usually contains between 2,500–5,000 ALUs." [[tpu-system-arch.txt]]
> "But, the GPU is still a general-purpose processor that has to support many different applications and software." [[tpu-system-arch.txt]]
> "Google designed Cloud TPUs as a matrix processor specialized for neural network workloads. TPUs can't run word processors, control rocket engines, or execute bank transactions, but they can handle massive matrix operations used in neural networks at fast speeds." [[tpu-system-arch.txt]]
> "TPUs contain thousands of multiply-accumulators that are directly connected to each other to form a large physical matrix. This is called a systolic array architecture." [[tpu-system-arch.txt]]
> "To perform the matrix operations, the TPU loads the parameters from HBM into the Matrix Multiplication Unit (MXU)." [[tpu-system-arch.txt]]
> "No memory access is required during the matrix multiplication process." [[tpu-system-arch.txt]]

---

## 2b. Second-pass extracts (audit of 2026-12-10)

These sources were either missed by the first pass or downloaded and never read. Where they contradict a first-pass "Establishes" line, the lines above were corrected and marked AUDIT.

### S35 Colab release notes notebook, complete through 2026-12-07 (https://colab.research.google.com/v2/external/notebooks/relnotes.ipynb)

This is the notebook Colab opens from Help > Release notes. It is newer and fuller than the developers.google.com page (S2). Entry dates are the `### YYYY-MM-DD` headings.

G4 (entry 2026-03-25):

> "Added support for Nvidia RTX Pro 6000 Blackwell Server Edition GPUs on G4 machines. With a peak rating of 960 BF16 TFLOPs (~50% more than the A100-80G) and 96 GB of VRAM (20% more than the A100-80G), it’s the most efficient high-performance GPU we’ve ever offered. Select "G4 GPU" in the runtime type menu." [[colab-relnotes.txt]]

Establishes (official, Colab): the G4 runtime is one NVIDIA RTX PRO 6000 Blackwell Server Edition with 96 GB VRAM; the menu label is "G4 GPU". This resolves the first-pass "Not confirmed" item on G4 hardware. Caution on the arithmetic in the note: NVIDIA's own table (S51) lists "FP16 | BF16 Tensor Core | 1 PFLOP", and the Colab TPU note (below) calls 918 TFLOPS "nearly 3x A100" while this note calls 960 TFLOPs "~50% more than the A100-80G"; the two notes cannot both use the same A100 baseline. Quote the numbers, do not build ratios on them.

H100 (entry 2026-01-20):

> "H100 is being rolled out for more users." [[colab-relnotes.txt]]

Establishes: the only official Colab sentence about H100 found. No memory, FLOPS or CU figure for H100 appears in any Colab-authored text. (The wording "more users" implies an earlier limited launch; no earlier entry in the notebook mentions H100.)

TPU v6e-1 (entry 2025-05-12, same text as S2) and its neighbours:

> "Launched Colab's fastest deep learning accelerator: v6e-1 (Trillium) TPUs!! 2x the high bandwidth memory as v5e-1 (32GB) and a whopping peak rating of 918 BF16 TFLOPS (nearly 3x A100)!️ Try them out with JAX & Flax in our [example notebook](https://colab.sandbox.google.com/notebooks/jax_tpu_v6e1.ipynb)" [[colab-relnotes.txt]]

> "TPU v5e-1 Runtimes are now available for selection ([tweet](https://twitter.com/GoogleColab/status/1869458629230993619))." [[colab-relnotes.txt]] (entry 2025-01-13)

> "TPU memory usage and utilization can now be checked with `!tpu-info`" [[colab-relnotes.txt]] (entry 2024-08-20)

Price changes (entry 2025-10-14):

> "Great news for Colab subscribers, we’ve lowered costs for our most popular accelerators. CPU runtime costs were increased slightly to match costs. Enjoy savings on:" [[colab-relnotes.txt]]

> "GPUs (A100, L4, T4) up to 13% cost reduction" [[colab-relnotes.txt]]

> "TPUs (V28, V5E1, V6E1) up to 10% cost reduction" [[colab-relnotes.txt]]

> "Launched [High memory A100s](https://x.com/GoogleColab/status/1965169070485180676) offering double the GPU and system RAM." [[colab-relnotes.txt]]

> "Launched [Runtime Version Selector](https://x.com/GoogleColab/status/1970990455925113118), giving users enhanced reproducibility and letting you reliably execute old code." [[colab-relnotes.txt]]

Establishes: Colab changes CU rates in both directions and announces them only as percentages; CPU runtimes also consume units. "High memory A100" doubles GPU memory as well as system RAM (so an A100 runtime can be 40 GB or 80 GB class; print `nvidia-smi`).

What changed on TPU and GPU runtimes on 2026-12-07 (newest entry):

> "TorchTPU 0.2.0 is now pre-installed on TPU runtimes, replacing torch-xla" [[colab-relnotes.txt]]

> "GPU runtime upgraded from CUDA 12.8 to CUDA 13.0 (RAPIDS, CuPy, and JAX GPU packages moved to their CUDA 13 builds)" [[colab-relnotes.txt]]

> "jax / jaxlib 0.7.2 -> 0.11.2 (CPU/GPU stay on 0.11.1) [t]" [[colab-relnotes.txt]]

> "libtpu 0.0.21.1 -> 0.0.50 [t]" [[colab-relnotes.txt]]

> "torch c/g: 2.11.0 -> 2.14.1; t: 2.9.0 -> 2.14.1" [[colab-relnotes.txt]]

> "torch-xla 2.9.0 (replaced by TorchTPU) [t]" [[colab-relnotes.txt]] (under "Python package removals")

> "[c] CPU, [g] GPU, [t] TPU runtimes. Untagged package entries apply to all three." [[colab-relnotes.txt]]

> "GPU libraries now load in SSH sessions on GPU runtimes, e.g. from the Colab CLI" [[colab-relnotes.txt]]

> "PyTorch CUDA operations no longer crash GPU runtimes when TensorFlow, or a library that imports it such as umap, is imported first" [[colab-relnotes.txt]]

> "The Google Colab API and hosted MCP endpoint let developers and agents create runtimes and run code in Colab without a browser." [[colab-relnotes.txt]]

Establishes: as of 2026-12-07 the Colab TPU runtime ships TorchTPU 0.2.0 and JAX 0.11.2; `torch_xla` is gone. Resolves the first-pass "Not confirmed" item about PyTorch on Colab TPU. Any notebook that does `import torch_xla` breaks on the current TPU runtime unless it pins an older runtime version (S3).

Earlier 2026 entries that matter for this track:

> "Python upgraded from 3.12.13 to 3.13.15 (all images)" [[colab-relnotes.txt]] (entry 2026-09-16)

> "Ubuntu upgraded from 22.04.5 to 24.04 (24.04.4 for CPU/TPU, 24.04.1 for GPU)" [[colab-relnotes.txt]] (entry 2026-09-16)

> "jax / jaxlib 0.7.2 -> 0.11.1 (CPU/GPU; TPU stays on 0.7.2)" [[colab-relnotes.txt]] (entry 2026-09-16)

> "Colab is now part of your Google AI plan, giving subscribers priority access to faster GPUs, more powerful machines, and background execution on Ultra." [[colab-relnotes.txt]] (entry 2026-09-16)

> "Bring the power of Colab straight to your terminal!" [[colab-relnotes.txt]] (entry 2026-06-18, the CLI launch)

> "Compute consumption in the status bar." [[colab-relnotes.txt]] (entry 2026-05-06, under "VS Code Extension updates")

> "Published Colab's CPU Docker runtime image to us-docker.pkg.dev/colab-images/public/cpu-runtime" [[colab-relnotes.txt]] (entry 2026-02-23)

Establishes: the TPU image lags or leads the GPU image in library versions (JAX 0.7.2 on TPU from Nov 2025 until Dec 2026, then 0.11.2), so a JAX notebook must be tested on the TPU runtime itself, not assumed from the GPU runtime. The CPU runtime image is public, so the laptop can run the same environment locally with a container runtime (the note gives the image path only; no run command was retrieved).

### S36 Colab pricing page (https://colab.research.google.com/signup; plan text lives in `signup_binary.js`)

Server-rendered attributes on the page element (fetched from an EU IP; the comma is the locale's decimal separator):

> "freeProductTitle="Colab" proProductTitle="Colab Pro" veryProProductTitle="Colab Pro+" enterpriseProductTitle="Colab Enterprise" ccuProductTitle="Pay As You Go" formattedProSubscriptionPrice="12,29 USD" formattedVeryProSubscriptionPrice="61,49 USD" veryProPriceMicros=49990000 formattedCCU100Price="12,29 USD" formattedCCU500Price="61,49 USD"" [[colab-signup.html]]

Plan and compute-unit text (string literals in the page script, quoted as they appear):

> "100 compute units per month" [[colab-signup_binary.js]] (Pro card title)

> "An additional 500 compute units per month, totaling " [[colab-signup_binary.js]] (Pro+ card; the script appends a bold "600" and " compute units per month.")

> " for 100 Compute Units" [[colab-signup_binary.js]] (Pay As You Go button, prefixed with `formattedCCU100Price`)

> " for 500 Compute Units" [[colab-signup_binary.js]] (Pay As You Go button, prefixed with `formattedCCU500Price`)

> "Compute units expire after 90 days. Purchase more as you need them." [[colab-signup_binary.js]]

> "Compute units give you the ability to run your notebook on powerful Google Cloud VMs. The amount of access a compute unit gives you depends on the configuration of your VM and use of specialized accelerators like TPUs or GPUs." [[colab-signup_binary.js]]

> "You can view your compute unit balance in the resource monitor." [[colab-signup_binary.js]]

> "All users can access Colab resources subject to availability. If you have zero compute units you can use Colab to the degree we can support our users who do not pay fees for the service." [[colab-signup_binary.js]]

> "In order to prevent you from acquiring compute units you may not use, we restrict the purchase of compute units if you already have a substantial compute unit balance." [[colab-signup_binary.js]]

> "You may make another purchase when your balance is below " [[colab-signup_binary.js]] (the threshold is a variable; the component initialises it with `a.C=500`)

> "Except in cases provided for by law (e.g. exercise of your right of withdrawal), compute units purchased from Pay As You Go or granted via Colab Pro or Colab Pro+ are not refundable and not transferable, and expire after 90 days." [[colab-signup_binary.js]]

> "With compute units, your actively running notebook will continue running for up to 24hrs, even if you close your browser." [[colab-signup_binary.js]] (Pro+ card, "Background execution")

> "Pro+ users with a positive Colab compute unit balance automatically have background execution enabled for their notebooks, causing execution to continue after the browser closes up to a maximum runtime limit of up to 24 hours. Background execution only applies during an execution state: idle times will still result in VM deletion." [[colab-signup_binary.js]]

> "After your purchase, we may not be able to preserve your current runtime and may assign a fresh one. Please save your work." [[colab-signup_binary.js]]

> "Priority access to upgrade to more powerful premium GPUs." [[colab-signup_binary.js]] (Pro+ card, "Faster GPUs"; the Pro card says "Upgrade to more powerful GPUs.")

Establishes: the unit economics. A compute unit is a prepaid credit; 100 CU and Colab Pro carry the same displayed price, 500 CU and Pro+ carry the same displayed price, so Pro+ gives 600 CU for the price of 500. `veryProPriceMicros=49990000` is 49.99 in currency units; 61.49 / 49.99 = 1.23, which is consistent with a 23% VAT added for the visitor's country (my arithmetic; the page does not label the difference). Per-unit: 12.29 / 100 = 0.123 USD as displayed here, about 0.10 USD before tax if Pro is 9.99 (the 9.99 figure is an inference from the same 1.23 ratio, not a quoted number). The rate at which a runtime burns units is not on this page. Units expire 90 days after grant, so buy for the labs you will run this quarter.

### S37 Google AI plans page (https://one.google.com/intl/en_us/about/google-ai-plans/)

Plan-comparison table. Column headers in order: "Google AI Plus", "Google AI Pro", "Google AI Ultra 5x", "Google AI Ultra 20x". The Colab row (cells in column order):

> "Google Colab 15 Compute units 50/mo 200/mo 1,000/mo 2,000/mo" [[google-ai-plans.txt]]

> "Access to powerful accelerators, longer runtimes, and Gemini usage limits" [[google-ai-plans.txt]]

> "Google Colab 15 : Get expanded access to powerful accelerators and longer runtimes with 200 compute units per month" [[google-ai-plans.txt]] (in the FAQ answer describing Google AI Pro)

> "Google Colab 15 : Get higher access to powerful accelerators and longer runtimes with 2,000 compute units per month" [[google-ai-plans.txt]] (in the FAQ answer describing Google AI Ultra)

> "15. Google Colab is available in select countries — see full list of countries ." [[google-ai-plans.txt]] (footnote 15)

> "Monthly ($19.99) Annual ($199.99)" [[google-ai-plans.txt]] (Google AI Pro price selector)

> "$99.99/mo - Ultra plans are billed monthly only" [[google-ai-plans.txt]]

Establishes: official monthly CU grants from Google AI plans: Plus 50, Pro 200, Ultra 5x 1,000, Ultra 20x 2,000. The page shows $19.99/mo for Pro and $99.99/mo in the Ultra calculator (which Ultra tier that price belongs to is not labelled in the retrieved text). User posts in S9 that mention "2500" units are not supported by this page.

### S45 Google Developers Blog, "Colab is now part of your Google AI plan" (dated on page "SEPT. 22, 2026")

> "Starting today, Google AI subscribers get premium Google Colab benefits, including priority access to faster accelerators and more powerful machines. Google AI Ultra subscribers also unlock uninterrupted background execution and Premium GPU access, so long training runs can finish without keeping a browser tab open." [[colab-gblog-google-ai-plan.txt]]

> "If you already subscribe to Colab there are no changes to your subscription, Google AI subscription benefits can be stacked giving even more access to premium Colab features." [[colab-gblog-google-ai-plan.txt]]

> "These benefits are rolling out over the next few weeks to Google AI subscribers in Colab supported countries." [[colab-gblog-google-ai-plan.txt]]

Establishes: "Premium GPU access" and background execution are tied to Google AI Ultra (and, per S36/S39, to Colab Pro+). The post does not define which GPUs count as "Premium".

### S38 Colab web-app config (embedded JSON in every notebook page, fetched 2026-12-10)

> ""user_visible_accelerator_models": ["T4", "A100", "G4", "H100", "L4", "V5E1", "V6E1"]" [[colab-app-shell-config.txt]]

> ""deprecated_accelerator_models": ["V28"]" [[colab-app-shell-config.txt]]

> ""runtime_version_names": ["2026.10", "2026.07", "2026.04", "2026.01"]" [[colab-app-shell-config.txt]]

> ""gpu_utilization_check_interval_ms": 600000" [[colab-app-shell-config.txt]]

> ""resource_poll_interval_ms": 10000" [[colab-app-shell-config.txt]]

Establishes: the accelerator menu as served on 2026-12-10 has five GPUs (T4, L4, A100, G4, H100) and two TPUs (v5e-1, v6e-1); the old "TPU v2" 8-core runtime (V28) is deprecated. The GPU-utilisation check runs every 600,000 ms = 10 minutes (the "your GPU is not being utilized" message in S1 follows from this check; the consequence is my reading, the number is quoted). This is page data for an anonymous visitor; what a signed-in account may actually select depends on plan (S7) and capacity (S8, S9).

### S39 Colab notebook "Making the Most of your Colab Subscription"

> "Users who have purchased one of Colab's paid plans have access to faster GPUs and more memory. You can upgrade your notebook's GPU settings in `Runtime > Change runtime type` in the menu to select from several accelerator options, subject to availability." [[colab-pro.txt]]

> "The free of charge version of Colab grants access to Nvidia's T4 GPUs subject to quota restrictions and availability." [[colab-pro.txt]]

> "gpu_info = !nvidia-smi gpu_info = '\n'.join(gpu_info) if gpu_info.find('failed') >= 0: print('Not connected to a GPU') else: print(gpu_info)" [[colab-pro.txt]]

> "Users who have purchased one of Colab's paid plans have access to high-memory VMs when they are available. More powerful GPUs are always offered with high-memory VMs." [[colab-pro.txt]]

> "import psutil ram_gb = psutil.virtual_memory().total / 1e9 print('Your runtime has {:.1f} gigabytes of available RAM\n'.format(ram_gb)) if ram_gb < 20: print('Not using a high-RAM runtime') else: print('You are using a high-RAM runtime!')" [[colab-pro.txt]]

> "All Colab runtimes are reset after some period of time (which is faster if the runtime isn't executing code). Colab Pro and Pro+ users have access to longer runtimes than those who use Colab free of charge." [[colab-pro.txt]]

> "Colab Pro+ users have access to background execution, where notebooks will continue executing even after you've closed a browser tab. This is always enabled in Pro+ runtimes as long as you have compute units available." [[colab-pro.txt]]

> "Anyone can purchase compute units via [Pay As You Go](https://colab.research.google.com/signup); no subscription is required." [[colab-pro.txt]]

> "[Train a miniGPT language model with JAX AI Stack](https://docs.jaxstack.ai/en/latest/JAX_for_LLM_pretraining.html)" [[colab-pro.txt]] (listed under "Machine Learning Examples")

Establishes: Colab's own device-check cells (`!nvidia-smi`, `psutil`); "More powerful GPUs are always offered with high-memory VMs" explains why the CLI treats G4/H100 as single-shape (S6); the notebook's "< 20 GB" threshold implies the standard profile is below 20 GB of host RAM and high-RAM is above (exact sizes are not stated).

### S44 `googlecolab/backend-info`: what is installed (latest commit 2026-12-08)

> "Be aware that these files do not necessarily reflect the current state of the production environment, but rather the state as of the most recent submitted changes. There may be a one or two day delay to see the changes in Colab runtimes." [[backend-info-README.md]]

TPU image (`pip-freeze.tpu.txt`), selected lines:

> "jax==0.11.2" [[backend-info-pip-freeze.tpu.txt]]

> "libtpu==0.0.50" [[backend-info-pip-freeze.tpu.txt]]

> "torch @ https://download.pytorch.org/whl/cpu/torch-2.14.1%2Bcpu-cp313-cp313-manylinux_2_28_x86_64.whl" [[backend-info-pip-freeze.tpu.txt]]

> "torch_tpu==0.2.0" [[backend-info-pip-freeze.tpu.txt]]

> "tpu-info==0.14.2" [[backend-info-pip-freeze.tpu.txt]]

> "flax==0.11.2" [[backend-info-pip-freeze.tpu.txt]]

> "optax==0.2.9" [[backend-info-pip-freeze.tpu.txt]]

> "orbax-checkpoint==0.12.13" [[backend-info-pip-freeze.tpu.txt]]

> "grain==0.2.19" [[backend-info-pip-freeze.tpu.txt]]

> "transformers==5.24.1" [[backend-info-pip-freeze.tpu.txt]]

GPU image (`pip-freeze.gpu.txt`), selected lines:

> "torch==2.14.1+cu130" [[backend-info-pip-freeze.gpu.txt]]

> "jax==0.11.1" [[backend-info-pip-freeze.gpu.txt]]

> "jax-cuda13-plugin==0.11.1" [[backend-info-pip-freeze.gpu.txt]]

> "tensorflow==2.21.0" [[backend-info-pip-freeze.gpu.txt]]

> "triton==3.8.0" [[backend-info-pip-freeze.gpu.txt]]

> "torchao==0.10.0" [[backend-info-pip-freeze.gpu.txt]]

> "peft==0.22.0" [[backend-info-pip-freeze.gpu.txt]]

> "nvidia-ml-py==13.615.71" [[backend-info-pip-freeze.gpu.txt]]

> "huggingface_hub==1.33.0" [[backend-info-pip-freeze.gpu.txt]]

> "hf-xet==1.8.0" [[backend-info-pip-freeze.gpu.txt]]

OS line for the GPU and TPU images:

> "Ubuntu 24.04.5 LTS Python 3.13.18" [[backend-info-os-info-tpu.txt]]

Establishes: on the TPU runtime `torch` is the CPU wheel and the accelerator is reached through `torch_tpu` (so `torch.cuda.is_available()` is False there and `.to("cuda")` fails; use `"tpu"`). JAX, Flax, Optax, Orbax, Grain, `tpu-info` and `huggingface_hub` are preinstalled on the TPU image, so the JAX lab needs no installs. The GPU image has PyTorch built for CUDA 13.0, JAX with its CUDA 13 plugin, Triton and torchao. Neither freeze lists `vllm`, `bitsandbytes` or `llama-cpp-python` (checked by grep on the selected patterns): serving and quantization labs must `pip install` their engine. `tensorflow` is absent from the TPU freeze, consistent with S3.

### S6 addendum and S46/S47: Colab CLI details read in this pass

> "Zero-Friction Accelerator Provisioning: Request high-powered GPUs or TPUs instantly (e.g., colab --gpu A100 or colab --gpu T4)." [[colab-gblog-cli.txt]] (blog dated "JUNE 5, 2026")

> "$ colab new --gpu T4 $ colab install transformers datasets peft trl bitsandbytes accelerate $ colab exec -f finetune_run.py $ colab log --output gemma_finetune_log.ipynb $ colab stop" [[colab-gblog-cli.txt]]

> "uv tool install google-colab-cli" [[colab-cli-README.md]]

> "colab run --gpu T4 train.py" [[colab-cli-README.md]]

> "#!/usr/bin/env -S colab run --gpu L4 --keep import torch print("L4 GPU Available:", torch.cuda.is_available()) print("Device Name:", torch.cuda.get_device_name(0))" [[colab-cli-README.md]]

> "**Transparent Code Execution:** When calling `colab exec -f file.py`, the CLI reads the file locally and transmits its content to the remote kernel. You do not need to manually upload files before execution." [[colab-cli-README.md]]

> "`--gpu` accepts `T4`, `L4`, `G4`, `H100`, and `A100`; `--tpu` accepts `v5e1`" [[colab-cli-01_session_management.md]]

> "2026-11-04: `--gpu` and `--tpu` now reject unknown values instead of silently selecting `A100` (GPU) or `v6e1` (TPU)." [[colab-cli-01_session_management.md]]

> "2026-12-06: Inverted `HIGH_MEM_ONLY_ACCELERATORS` into the `HIGH_MEM_MACHINES` allowlist (`NONE`, `T4`, `A100`) so any other accelerator defaults to omitting `shape=hm`." [[colab-cli-01_session_management.md]]

> "VM liveness is automatically maintained by the Colab backend based on active kernel executions and interactions. The CLI runs no keep-alive daemon. A session persists until explicitly terminated via `colab stop` or until the backend reclaims it due to inactivity." [[colab-cli-01_session_management.md]]

> "**session:** Surface a friendly error message on 412 GPU/TPU allocation failure instead of printing a raw traceback. (#112)" [[colab-cli-CHANGELOG.md]] (release 0.7.0, 2026-09-03)

> "**ssh:** Add `colab ssh` command to provide secure SSH-over-WebSocket direct access to the Colab runtime VM. (#88)" [[colab-cli-CHANGELOG.md]]

> "**ssh:** When the server rejects a connection with HTTP 429 and reports its SSH session limit, `colab ssh` now says the limit is reached (N of N sessions in use on the runtime) and that the limit depends on the Colab plan." [[colab-cli-CHANGELOG.md]] (Unreleased)

> "Host <alias> ProxyCommand <abs-path-to>/colab ssh --proxy-mode -s <name> [--gpu T4] [--rm] User root StrictHostKeyChecking no UserKnownHostsFile /dev/null" [[colab-cli-docs_06_ssh_access.md]]

> "`--proxy-mode` turns `colab ssh` into a transport any SSH-based tool can drive:" [[colab-cli-docs_06_ssh_access.md]]

> "**Timeouts**: Every Contents API request uses a `(connect, read)` timeout of `(30, 300)` seconds." [[colab-cli-03_file_management.md]]

> "**Large Files**: The Contents API might have limitations for very large files. If so, we'll implement a fallback via the kernel (streaming chunks)." [[colab-cli-03_file_management.md]]

How `colab usage` gets its numbers (source):

> "class CcuInfo(BaseModel): """Response from ``GET /tun/m/ccu-info`` (session backend).""" model_config = ConfigDict(populate_by_name=True, extra="ignore") current_balance: float = Field(..., alias="currentBalance") consumption_rate_hourly: float = Field(..., alias="consumptionRateHourly") assignments_count: int = Field(..., alias="assignmentsCount")" [[colab-cli-src_colab_cli_consumption.py]]

> "f"Current balance: {balance} compute units\n" f"Usage rate: {rate}/hr\n" f"Active assignments: {count}"" [[colab-cli-src_colab_cli_consumption.py]]

Establishes: the CU burn rate is a single account-level number, `consumptionRateHourly`, summed over all assigned VMs; there is no API field for a price list. Start a runtime, run `colab usage`, read "Usage rate: N/hr", stop the runtime if N is not acceptable. With `--proxy-mode` in `~/.ssh/config`, `scp`/`rsync`/VS Code Remote-SSH work against the runtime (SSH is allowed only with a positive CU balance, S1). `colab upload`/`colab download` go through the Jupyter Contents API, which the design doc itself flags as possibly limited for very large files, so multi-GB checkpoints should go through HF Hub or Drive rather than `colab download`.

### S48 Colab VS Code extension (official `googlecolab` org)

> "Click `Select Kernel` > `Colab` > `Auto Connect`." [[colab-vscode-README.md]]

> "The current rate of consumption of the user's CCUs (paid or free) based on" [[colab-vscode-src_colab_client_v1_api.ts]] (doc comment on `consumptionRateHourly`, continues "all assigned VMs.")

> "Number of tokens remaining in the "USAGE-mCCUs" quota group (remaining" [[colab-vscode-src_colab_client_v1_api.ts]] (doc comment on `freeCcuQuotaInfo.remainingTokens`, continues "free usage allowance in milli-CCUs).")

> "'\n\nYou currently have zero compute units available. ' + 'Resources offered free of charge are not guaranteed.';" [[colab-vscode-src_colab_consumption_status-bar.ts]]

> "Usage rate: approximately ${rate} per hour" [[colab-vscode-src_colab_consumption_status-bar.ts]]

> "export enum Shape { STANDARD = 0, HIGHMEM = 1, // VERYHIGHMEM (2) is deprecated. }" [[colab-vscode-src_colab_types.ts]]

> "export enum SubscriptionTier { NONE = 0, PRO = 1, PRO_PLUS = 2, }" [[colab-vscode-src_colab_types.ts]]

> ""description": "Required. Runtime accelerator model name (e.g., \"T4\", \"L4\", \"A100\").\nFor CPU runtime specs, this field will be \"NONE\"."," [[colab-vscode-src_colab_client_v2_colab-api.json]]

Establishes: the free tier is metered in the same unit (a hidden allowance counted in milli-CCUs); two machine shapes exist (standard, high-memory); the API reports per-account eligible and ineligible accelerators, which is how the UI greys out G4/H100 for some plans (S7).

### S50 NVIDIA H100 (https://www.nvidia.com/en-us/data-center/h100/), spec table columns "H100 SXM" and "H100 NVL"

> "BFLOAT16 Tensor Core* | 1,979 teraFLOPS | 1,671 teraFLOPS" [[nvidia-h100.txt]]

> "FP8 Tensor Core* | 3,958 teraFLOPS | 3,341 teraFLOPS" [[nvidia-h100.txt]]

> "INT8 Tensor Core* | 3,958 TOPS | 3,341 TOPS" [[nvidia-h100.txt]]

> "TF32 Tensor Core* | 989 teraFLOPS | 835 teraFLOPs" [[nvidia-h100.txt]]

> "FP32 | 67 teraFLOPS | 60 teraFLOPs" [[nvidia-h100.txt]]

> "GPU Memory | 80GB | 94GB" [[nvidia-h100.txt]]

> "GPU Memory Bandwidth | 3.35TB/s | 3.9TB/s" [[nvidia-h100.txt]]

> "Max Thermal Design Power (TDP) | Up to 700W (configurable) | 350-400W (configurable)" [[nvidia-h100.txt]]

> "* With sparsity" [[nvidia-h100.txt]] (footnote to the starred rows)

> "Fourth-generation Tensor Cores speed up all precisions, including FP64, TF32, FP32, FP16, INT8, and now FP8, to reduce memory usage and increase performance while still maintaining accuracy for LLMs." [[nvidia-h100.txt]]

Establishes (NVIDIA primary): H100 SXM has 80 GB and 3.35 TB/s; FP8 is a Hopper feature. The starred Tensor Core figures are "With sparsity": the dense bf16 figure used by the Scaling Book is half, "990 bf16 TC TFLOP/s" (S56). Which H100 variant Colab uses is not stated by Colab; Compute Engine's A3 machines list "80 GB HBM3" (S20).

### S51 NVIDIA RTX PRO 6000 Blackwell Server Edition (the G4 GPU), "Specifications" table

> "GPU Architecture | NVIDIA Blackwell Architecture" [[nvidia-rtxpro6000.txt]]

> "CUDA Parallel Processing Cores | 24,064" [[nvidia-rtxpro6000.txt]]

> "FP4 Tensor Core | 4 PFLOPS" [[nvidia-rtxpro6000.txt]]

> "FP8 Tensor Core | 2 PFLOPS" [[nvidia-rtxpro6000.txt]]

> "FP16 | BF16 Tensor Core | 1 PFLOP" [[nvidia-rtxpro6000.txt]]

> "TF32 Tensor Core | 234 TFLOPS" [[nvidia-rtxpro6000.txt]]

> "Single-Precision Performance (FP32) | 120 TFLOPS" [[nvidia-rtxpro6000.txt]]

> "GPU Memory | 96 GB GDDR7" [[nvidia-rtxpro6000.txt]]

> "Memory Bandwidth | 1597 GB/s" [[nvidia-rtxpro6000.txt]]

> "Max Power Consumption | Up to 600W (configurable)" [[nvidia-rtxpro6000.txt]]

> "Fifth-generation Tensor Cores deliver up to 3x the performance of the previous generation and add support for FP4 precision and DLSS 4 Multi Frame Generation technology." [[nvidia-rtxpro6000.txt]]

> "Multi-Instance GPU (MIG) expands the performance and value of RTX PRO 6000, enabling the creation of up to four fully isolated instances." [[nvidia-rtxpro6000.txt]]

Establishes (NVIDIA primary): the G4 GPU has 96 GB GDDR7 at 1597 GB/s and adds FP4 on top of FP8. Whether these PFLOPS figures are dense or "with sparsity" is not stated on this page (the H100 page has the footnote, this one does not); Colab's own figure for the card is 960 BF16 TFLOPs (S35).

**Side-by-side (every cell quoted above; "-" = not found in a retrieved source):**

| | Colab G4 (RTX PRO 6000 Blackwell SE) | Colab H100 | Colab TPU v6e-1 |
|---|---|---|---|
| Device memory | 96 GB GDDR7 (S35, S51, S20) | 80 GB HBM3 (S50 SXM, S20; not stated by Colab) | 32 GB HBM, 31.25 GiB usable (S10, S35) |
| Memory bandwidth | 1597 GB/s (S51) | 3.35 TB/s (S50) | 1638 GBps (S10) |
| Peak bf16 | 960 TFLOPs per Colab (S35); "1 PFLOP" per NVIDIA (S51) | 1,979 TFLOPS "with sparsity" (S50); 990 dense per Scaling Book (S56) | 918 TFLOPs (S10, S35) |
| Low precision | FP8 2 PFLOPS, FP4 4 PFLOPS (S51) | FP8 3,958 TFLOPS with sparsity (S50) | Int8 1836 TOPs (S10); no FP8 on v6e (S12) |
| Software path | CUDA 13.0, PyTorch 2.14.1+cu130 (S35, S44) | same GPU image | JAX 0.11.2 + libtpu, TorchTPU 0.2.0 (S35, S44) |
| Shapes | single shape (S6) | single shape (S6) | single shape, 1 chip (S6, S35) |
| Compute Engine equivalent and price | g4-standard-48: 48 vCPU, 180 GB, $4.49993/h (S20, S52) | a3-highgpu-1g: 26 vCPU, 234 GB (S20); 8-GPU a3-highgpu-8g $88.49/h (S52) | ct6e-standard-1t: 44 vCPU, 176 GB (S10); $2.70 per chip-hour us-east1 (S18) |
| Colab CU/hour | user report: ~8 then 11.2 (S8) | - | - |

### S52 Compute Engine prices for the same hardware (not Colab prices; region shown by default on the page: Iowa, us-central1)

Columns for the G4 table in order: machine type, GPU, components, on-demand price, Flexible CUD 1 year, Flexible CUD 3 year, DWS Flex-start, DWS Calendar Mode, Spot, Resource CUD 1 year, Resource CUD 3 year.

> "g4-standard-48 NVIDIA RTX PRO 6000 GPUs: 1 vCPUs: 48 Memory: 180GiB $4.49993 / 1 hour" [[gce-accel-pricing.txt]]

> "g4-standard-6 NVIDIA RTX PRO 6000 GPUs: 1/8 vCPUs: 6 Memory: 22GiB $0.64688 / 1 hour" [[gce-accel-pricing.txt]]

> "a3-highgpu-8g Nvidia H100 GPUs: 8 vCPUs: 208 Memory: 1,871GB SSD: 6,000 GiB $88.490000119 / 1 hour" [[gce-accel-pricing.txt]]

> "a2-ultragpu-1g Nvidia A100 GPUs: 1 vCPUs: 12 Memory: 170GB SSD: 275 GiB $5.06879789 / 1 hour" [[gce-accel-pricing.txt]]

Machine shapes behind those prices (S20):

> "g4-standard-48 | 48 | 180 | 1,500 | 1 | 50 | 1 | 96" [[gce-accel.txt]] (columns: vCPU, instance memory GB, max Titanium SSD GiB, NICs, network Gbps, GPU count, GPU memory GB GDDR7)

> "a3-highgpu-1g | 26 | 234 | 750 | 1 | 25 | 1 | 80" [[gce-accel.txt]] (columns: vCPU, instance memory GB, local SSD GiB, NICs, network Gbps, H100 count, GPU memory GB HBM3)

Establishes: a yardstick for what the hardware costs on demand at Google's own list price: about $4.50/h for a full RTX PRO 6000 VM, about $11.06 per H100 per hour in the 8-GPU shape (88.49 / 8, my division; the page lists no on-demand price for a single-H100 shape in the retrieved text), $5.07/h for a one-A100 VM (a2-ultragpu-1g), $2.70 per v6e chip-hour (S18). If one G4 hour on Colab burns about 11 CU (S8, user report) and a CU costs about 0.10 to 0.12 USD (S36), Colab's G4 costs about 1.1 to 1.4 USD/h, a fraction of the Compute Engine list price; this comparison is the writer's arithmetic on one user-reported rate and must be labelled as such.

### S10/S53 Device check on a TPU: `tpu-info`

> "`tpu-info` is a simple CLI tool for detecting Cloud TPU devices and reading runtime metrics from `libtpu`, including memory usage and duty cycle." [[tpu-info-README.md]]

> "**Note**: to access `libtpu` utilization metrics, you must have a workload running with a supported ML framework, such as JAX or PyTorch/XLA." [[tpu-info-README.md]]

> "tpu-info --streaming --rate 2" [[tpu-info-README.md]]

Sample output in the README (a 4-chip v6e VM; Colab's v6e-1 would show one chip):

> "Accelerator type: v6e" [[tpu-info-README.md]]

> "| /dev/vfio/0 | TPU v6e chip | 1 | 1469584 |" [[tpu-info-README.md]] (columns: Chip, Type, Devices, PID)

> "| 0 | 18.45 GiB / 31.25 GiB | 100.00% |" [[tpu-info-README.md]] (columns: Chip, HBM Usage (GiB), Duty cycle)

Establishes: the expected readout on v6e is "31.25 GiB" total per chip (matches S10) and one device per chip (a v6e chip has one TensorCore). `tpu-info` shows nothing useful until a JAX or PyTorch process has touched the TPU, so the check cell must first create an array on the device. On Colab it is preinstalled (`tpu-info==0.14.2`, S44).

JAX-side device check, and what a multi-device listing looks like (from the miniGPT tutorial's recorded output: 8 devices, two cores on each of four chips):

> "import jax jax.devices()" [[jaxstack-JAX_for_LLM_pretraining.txt]]

> "[TpuDevice(id=0, process_index=0, coords=(0,0,0), core_on_chip=0)," [[jaxstack-JAX_for_LLM_pretraining.txt]]

TorchTPU-side device check (S55):

> "import torch device = torch.device("tpu") x = torch.randn((4, 4), device=device) y = torch.ones((4, 4), device=device) result = torch.matmul(x, y).cpu() print(f"Executed on device: {x.device}") print(f"Result shape on CPU: {result.shape}, sum: {result.sum():.4f}")" [[torchtpu-rtd-intro_to_torchtpu.txt]]

### S40 Colab's own v6e-1 example notebook (`jax_tpu_v6e1.ipynb`)

> "# Text classification with a transformer language model using JAX" [[colab-jax_tpu_v6e1.txt]]

> "_This is a fork of a JAX Stack notebook. Find the original [here](https://colab.research.google.com/github/jax-ml/jax-ai-stack/blob/main/docs/source/JAX_transformer_text_classification.ipynb)._" [[colab-jax_tpu_v6e1.txt]]

> "!pip install -U grain tqdm requests matplotlib" [[colab-jax_tpu_v6e1.txt]]

> "**Note:** We are using a single-device setup, so [device parallelism](https://jax.readthedocs.io/en/latest/notebooks/Distributed_arrays_and_automatic_parallelization) or sharding for [Single-Program Multi-Data](https://en.wikipedia.org/wiki/Single_program,_multiple_data) is not needed in this example." [[colab-jax_tpu_v6e1.txt]]

> "embed_dim = 32 # The embedding size for each token. num_heads = 2 # The number of attention heads. ff_dim = 32 # The hidden layer size in the feed-forward network inside the transformer." [[colab-jax_tpu_v6e1.txt]]

> "train_batch_size = 128" [[colab-jax_tpu_v6e1.txt]]

> "@nnx.jit def train_step( model: nnx.Module, optimizer: nnx.ModelAndOptimizer, batch: dict[str, jax.Array] ):" [[colab-jax_tpu_v6e1.txt]]

> "grain.Batch(train_batch_size, drop_remainder=True)," [[colab-jax_tpu_v6e1.txt]]

> "[train] epoch: 0/10, [192/195], loss=0.693 [00:36<00:00]" [[colab-jax_tpu_v6e1.txt]]

> "CPU times: user 27min 44s, sys: 12min 14s, total: 39min 59s Wall time: 8min 19s" [[colab-jax_tpu_v6e1.txt]]

> "The model achieves around 85% accuracy after just 10 epochs." [[colab-jax_tpu_v6e1.txt]]

Establishes: the official v6e-1 demo is a tiny IMDB sentiment transformer in Flax NNX with a jitted train step, fixed batch size (`drop_remainder=True` keeps the shape static) and a single device. Its recorded run took 8 min 19 s wall for 10 epochs of 195 steps with a model whose widths are 32: the progress bars show 35 to 36 s of training per epoch, for a model far too small to load a 256x256 MXU. The notebook contains no TPU-specific code, no `jax.devices()` cell and no timing comparison, so it shows that JAX runs unmodified, not that v6e is fast. A handbook lab should add the device check and make the model wide enough (dimensions that are multiples of 256, S54) to see the accelerator matter. That last sentence is a design inference from S54, not a measured result.

### S41 Colab notebook "TPUs in Colab" (pitfall: written for 8-device TPUs)

> "This tutorial discusses parallelism via `jax.Array`, the unified array object model available in JAX v0.4.1 and newer." [[colab-tpu.txt]]

> "select 'TPU v2' from the Hardware Accelerator drop-down" [[colab-tpu.txt]]

> "⚠️ WARNING: The notebook requires 8 devices to run." [[colab-tpu.txt]]

> "if len(jax.local_devices()) < 8: raise Exception("Notebook requires 8 devices to run")" [[colab-tpu.txt]]

Establishes: Colab's linked TPU tutorial targets the deprecated 8-core "TPU v2" runtime (V28 is in `deprecated_accelerator_models`, S38) and raises on a one-device runtime such as v6e-1. Multi-device sharding cannot be practised on Colab's v6e-1; the miniGPT tutorial says the same of v5e-1:

> "Note that as of October 2025, free-tier Colab only offers TPU v5e-1, which can no longer support SPMD." [[jaxstack-JAX_for_LLM_pretraining.txt]]

### S59 JAX AI Stack "Train a miniGPT language model with JAX" (the natural template for the handbook's JAX GPT lab)

> "!pip install -Uq tiktoken jax-ai-stack[grain] matplotlib" [[jaxstack-JAX_for_LLM_pretraining.txt]]

> "**Note:** If you are using [Kaggle](https://www.kaggle.com/), select the free TPU v5e-8 as the hardware accelerator. If you are using [Google Colab](https://colab.research.google.com/), select the free Google Cloud TPU v5e-1 as the hardware accelerator. You may also use Google Cloud TPUs." [[jaxstack-JAX_for_LLM_pretraining.txt]]

> "!wget https://huggingface.co/datasets/roneneldan/TinyStories/resolve/main/TinyStories-train.txt?download=true -O TinyStories-train.txt" [[jaxstack-JAX_for_LLM_pretraining.txt]]

> "vocab_size = tokenizer.n_vocab num_transformer_blocks = 8 maxlen = 256 embed_dim = 256 num_heads = 8 feed_forward_dim = 256 batch_size = 144 * jax.device_count() / 2 # divide by 2 in case of model parallelism if jax.device_count() == 1: batch_size = 144" [[jaxstack-JAX_for_LLM_pretraining.txt]]

> "### For free-tier Colab TPU, which only has a single TPU core if jax.device_count() == 1: mesh = Mesh(mesh_utils.create_device_mesh((1, 1)), ("batch", "model"))" [[jaxstack-JAX_for_LLM_pretraining.txt]]

> "Start training. It takes ~50 minutes on Colab." [[jaxstack-JAX_for_LLM_pretraining.txt]]

> "Step 200, Loss: 4.541538715362549, Elapsed Time: 119.14 seconds" [[jaxstack-JAX_for_LLM_pretraining.txt]]

> "Step 1000, Loss: 1.8924535512924194, Elapsed Time: 76.64 seconds" [[jaxstack-JAX_for_LLM_pretraining.txt]]

> "import orbax.checkpoint as orbax" [[jaxstack-JAX_for_LLM_pretraining.txt]]

> "checkpointer = orbax.PyTreeCheckpointer() checkpointer.save('/content/save', args=orbax.args.PyTreeSave(state), force=True)" [[jaxstack-JAX_for_LLM_pretraining.txt]]

Establishes: a complete, Google-maintained JAX GPT that already handles the single-device Colab case, uses TinyStories (1.79 GB text file), tiktoken, Flax NNX, Optax, Grain and an Orbax checkpoint to `/content/save`. Its recorded outputs are from an 8-device TPU run (the device list shows `core_on_chip` 0 and 1 on four chips) with a `wget` log dated 2024-11-01, so the step times quoted are not v6e-1 numbers. Note `embed_dim = 256`, a multiple of the v6e MXU size; `batch_size = 144` is a multiple of 8 but not of 128.

### S54 Cloud TPU performance guide: shapes, padding, host memory

> "To achieve peak FLOPs, dimensions of matrix multiplication should be larger than the MXU size for the TPU version you are using. MXU size is 256 x 256 for v6e and TPU7x (Ironwood), and 128 x 128 for versions prior to v6e." [[tpu-performance-guide.txt]]

> "To use TPU memory efficiently, structure your data so that it can be tiled into 128 x 8 chunks. When the data for a matrix computation does not fill an entire 128 x 8 chunk, the XLA compiler pads tensors." [[tpu-performance-guide.txt]]

> "Padding increases the amount of on-chip memory storage required for a tensor and can lead to an out-of-memory error." [[tpu-performance-guide.txt]]

> "The total batch size should be a multiple of 64 (8 per TPU core), and feature dimension sizes should be a multiple of 128." [[tpu-performance-guide.txt]]

> "The total batch size should be a multiple of 1024 (128 per TPU core), and feature dimension sizes should be a multiple of 8." [[tpu-performance-guide.txt]]

> "Note: Feature dimension refers to the hidden size of a fully-connected layer or the number of output channels in a convolution. Not all layers can conform to this rule, especially the first and last layers of the network. This is fine, most models require some amount of padding." [[tpu-performance-guide.txt]]

> "The TPU runtime splits a batch across all 8 cores of a TPU device (for example v2-8 or v3-8). If you specify a global batch size of 128, each core receives a batch size of 16 (128 / 8)." [[tpu-performance-guide.txt]]

> "TPUs perform calculations very fast. To ensure the TPU is not idle, it is important to make sure there is a steady stream of data being loaded onto the TPU." [[tpu-performance-guide.txt]]

Establishes: the shape rules. The "64" and "1024" batch rules are written for 8-core devices ("8 per TPU core" / "128 per TPU core"); on a one-core v6e-1 the per-core rule is the usable one: batch a multiple of 8 with feature sizes multiples of 128, or batch a multiple of 128 with feature sizes multiples of 8, and matmul dimensions at least 256 to fill the MXU. Input pipelines are a first-order bottleneck ("Input-bound models").

Fusion and broadcasting (why element-wise chains are cheap when fused and expensive when not):

> "Fusion is a general technique the XLA compiler uses to optimize programs. A fused operation is the combination of multiple constituent operations that are to be executed in combination." [[tpu-performance-guide.txt]]

> "It reduces memory transfers by removing the need to store intermediate results in main memory, which is slow." [[tpu-performance-guide.txt]]

> "While broadcasts can often be fused with their consumers, forcing a broadcast may result in poor performance and increased memory usage." [[tpu-performance-guide.txt]]

> "Models written in PyTorch, JAX, or TensorFlow generate an XLA high-level operation (HLO) graph, which XLA compiles to a TPU executable." [[tpu-performance-guide.txt]]

Host RAM pitfalls (the "host RAM" item in the brief):

> "TPU_PREMAPPED_BUFFER_SIZE sets the size of the host memory buffer (in bytes) that is pre-mapped and pinned for use by the TPU runtime for data transfers (for example, DMA). The default value is 4294967296 bytes." [[tpu-performance-guide.txt]]

> "Increasing this size can potentially improve data transfer performance between the host and TPU device, especially for workloads with large tensors or frequent host-device communication. However, it also increases the amount of pinned host memory, reducing memory available for other processes." [[tpu-performance-guide.txt]]

> "If the pre-mapped buffer region isn't large enough to allocate memory during program runtime, the workload will fail and return a RESOURCE_EXHAUSTED error similar to:" [[tpu-performance-guide.txt]]

> ""Allocating buffer from premmaped region failed with: RESOURCE_EXHAUSTED: Attempting to allocate allocation_size. That was not possible. There are available_size free."" [[tpu-performance-guide.txt]]

> "If the buffer is excessively large, TPU initialization can take much longer (potentially more than 15 seconds), making it seem as if the TPU is stuck." [[tpu-performance-guide.txt]]

> "You can find the logs at /tmp/tpu_logs/tpu_driver.INFO or print them directly to the console by setting the environment variable TPU_STDERR_LOG_LEVEL=0." [[tpu-performance-guide.txt]]

> "CreateTpuSystemState: TPU initialization is successful and it took 5.583190661s" [[tpu-performance-guide.txt]] (sample log line)

> "Use unpinned_host (or copy_to_host_async()) when transferring data to the host for CPU consumption—such as logging, metrics, NumPy conversion, or checkpoint serialization—or when allocating new host buffers on every step." [[tpu-performance-guide.txt]]

> "The tcmalloc library is used by default on Cloud TPU VMs to improve performance for models with sizable, frequent memory allocations." [[tpu-performance-guide.txt]]

Establishes: the TPU runtime pins 4 GiB of host RAM by default for host-to-device transfers; a `RESOURCE_EXHAUSTED ... premmaped region` error (the misspelling is in the source) is a host-buffer problem, not HBM exhaustion; TPU initialisation itself takes seconds (5.58 s in the sample log). These are Cloud TPU VM statements; they were not verified on a Colab runtime.

### S57 JAX docs: timing, async dispatch, control flow, compile cache, GPU memory

Benchmarking correctly (applies to GPU and TPU alike):

> "Keep in mind that the first time you run JAX code, it will be slower because it is being compiled. This is true even if you don’t use jit in your own code, because JAX’s builtin functions are also JIT compiled." [[jax-benchmarking.txt]]

> "JAX has asynchronous dispatch. This means that you need to call .block_until_ready() to ensure that computation has actually happened" [[jax-benchmarking.txt]]

> "Transferring data between CPUs and accelerators takes time. If you only want to measure how long it takes to evaluate a function, you may want to transfer data to the device on which you want to run it first." [[jax-benchmarking.txt]]

> "To get maximum performance from JAX, you should apply jax.jit() on your outer-most function calls." [[jax-benchmarking.txt]]

> "When an operation such as jnp.dot(x, x) is executed, JAX does not wait for the operation to complete before returning control to the Python program. Instead, JAX returns a jax.Array value, which is a future," [[jax-async_dispatch.txt]]

> "269µs is a surprisingly small time for a 1000x1000 matrix multiplication on CPU! However it turns out that asynchronous dispatch is misleading us and we are not timing the execution of the matrix multiplication, only the time to dispatch the work." [[jax-async_dispatch.txt]]

> ">>> %time np.asarray(jnp.dot(x, x)) CPU times: user 61.1 ms, sys: 0 ns, total: 61.1 ms Wall time: 8.09 ms" [[jax-async_dispatch.txt]]

Establishes: a JAX timing without `.block_until_ready()` measures dispatch, not compute (269 µs vs 8.09 ms in the docs' own example). Every timing cell in the handbook must warm up once and block.

Control flow under `jit`:

> "In a nutshell, Python control flow and logical operators are evaluated at JIT compile time, such that the compiled function represents a single path through the control flow graph (logical operators affect the path via short-circuiting). If the path depends on the values of the inputs, the function (by default) cannot be JIT compiled. The path may depend on the shape or dtype of the inputs, and the function is re-compiled every time it is called on an input with a new shape or dtype." [[jax-control-flow.txt]]

> "TracerBoolConversionError: Attempted boolean conversion of traced array with shape bool[]." [[jax-control-flow.txt]]

> "static_argnames can be handy if length in our example rarely changes, but it would be disastrous if it changed a lot!" [[jax-control-flow.txt]]

> "In effect, the loop gets statically unrolled." [[jax-control-flow.txt]]

Summary table from the same page (columns: construct, jit, grad), rows as printed:

> "\textrm{if} & ❌ & ✔ \\ \textrm{for} & ✔* & ✔\\ \textrm{while} & ✔* & ✔\\ \textrm{lax.cond} & ✔ & ✔\\ \textrm{lax.while_loop} & ✔ & \textrm{fwd}\\ \textrm{lax.fori_loop} & ✔ & \textrm{fwd}\\ \textrm{lax.scan} & ✔ & ✔\\" [[jax-control-flow.txt]]

Establishes: the exact error a newcomer hits (`TracerBoolConversionError`), why (one traced path), and the structured replacements (`lax.cond`, `lax.while_loop`, `lax.fori_loop`, `lax.scan`). "re-compiled every time it is called on an input with a new shape or dtype" is the JAX-level statement of the static-shape pitfall.

Persistent compilation cache (how to stop paying compile time after every Colab disconnect):

> "JAX has an optional disk cache for compiled programs. If enabled, JAX will store copies of compiled programs on disk, which can save recompilation time when running the same or similar tasks repeatedly." [[jax-compilation-cache.txt]]

> "jax.config.update("jax_compilation_cache_dir", "/tmp/jax_cache")" [[jax-compilation-cache.txt]]

> "export JAX_COMPILATION_CACHE_DIR="/tmp/jax_cache"" [[jax-compilation-cache.txt]]

> "jax_persistent_cache_min_compile_time_secs: A computation will only be written to the persistent cache if the compilation time is longer than the specified value. It is defaulted to 1.0 second." [[jax-compilation-cache.txt]]

> "The compilation cache is considered trusted. Do not share a compilation cache with users you do not trust." [[jax-compilation-cache.txt]]

> "Note: if the compilation cache is not on a local filesystem, etils needs to be installed." [[jax-compilation-cache.txt]]

Establishes: pointing `jax_compilation_cache_dir` at a mounted Drive folder would let a reconnected runtime reuse compiled programs; this is a plausible lab step, not something a retrieved source demonstrates on Colab (Drive's slow small-file I/O, S1, may eat the gain; measure it). The cache is executable content: keep it private.

GPU memory behaviour of JAX (matters on G4/H100 when JAX and PyTorch share one GPU):

> "JAX will preallocate 75% of the total GPU memory when the first JAX operation is run, and the default pool can grow beyond that as needed." [[jax-gpu-memory.txt]]

> "XLA_PYTHON_CLIENT_PREALLOCATE=false" [[jax-gpu-memory.txt]]

> "This disables the preallocation behavior. JAX will instead allocate GPU memory as needed, potentially decreasing the overall memory usage." [[jax-gpu-memory.txt]]

> "XLA_PYTHON_CLIENT_ALLOCATOR=platform" [[jax-gpu-memory.txt]]

> "Running multiple JAX processes concurrently." [[jax-gpu-memory.txt]] (listed first under "Common causes of OOM failures")

Establishes: `nvidia-smi` shows about 75% of VRAM "used" the moment JAX runs one op; that is preallocation, not model size. On a 96 GB G4 that is 72 GB reserved (my multiplication).

### V1/V2 Videos on the JAX mental model (captions retrieved; timestamps are caption-block starts)

V1, "Understanding JAX: JIT, XLA, and Pure Functions Explained" (Google for Developers, 2026-01-15):

> "It really forces the idea of "functional purity." We're using the word "pure" here to describe a function that always does the same thing for the same set of inputs, no matter what." [[../transcripts/compute-SMAsCd4W5Z0.txt]] (01:03)

> "JAX arrays cannot be modified in place." [[../transcripts/compute-SMAsCd4W5Z0.txt]] (02:01)

> "The typical JAX pattern is to explicitly "thread" state through functions. This means a function needing to read or modify a state must accept the current state as an input and then return the new updated state as part of its output." [[../transcripts/compute-SMAsCd4W5Z0.txt]] (03:31)

> "samples, you must explicitly split that PRNG key into new subkeys before each use. The general rule of thumb here is to never reuse keys unless you are trying to generate identical outputs." [[../transcripts/compute-SMAsCd4W5Z0.txt]] (06:00)

> "It compiles JAX-compatible Python functions into highly optimized machine code using a library called XLA, which stands for Accelerated Linear Algebra." [[../transcripts/compute-SMAsCd4W5Z0.txt]] (06:31)

> "When just-in-time compilation is performed, it compiles your code during that first invocation, and only the first invocation. It uses a process called tracing, where JAX executes the function with an abstract tracer object to record operations into what's called a jaxpr, or a JAX expression." [[../transcripts/compute-SMAsCd4W5Z0.txt]] (07:01)

> "You're writing Python that gets traced during JIT, compiled by XLA, and then that machine code is what gets actually run." [[../transcripts/compute-SMAsCd4W5Z0.txt]] (07:31)

> "this means that if else statements and loops that depend on runtime values of JAX arrays within a jitted function can lead to errors or unexpected behaviors," [[../transcripts/compute-SMAsCd4W5Z0.txt]] (08:02)

> "One is called jax.lax.cond, as in conditional, or jax.lax.while_loop for any kind of dynamic control within" [[../transcripts/compute-SMAsCd4W5Z0.txt]] (08:30)

V2, "Intro to JAX: Accelerating Machine Learning research" (TensorFlow channel, 2021-11-11; auto-generated captions, so spellings such as "xlaa" and "Jack" are caption errors):

> "so the key ideas here is in Jax python code is traced to an intermediate representation and Jax knows how to transform this intermediate representation" [[../transcripts/compute-WdTeDXsOSj4.txt]] (04:32)

> "and the gist of how Jax works is that it traces python functions" [[../transcripts/compute-WdTeDXsOSj4.txt]] (05:31)

Establishes: two short first-party videos that teach the trace-compile-run model in about ten minutes each. V1 is the better one for this handbook (current, clean captions, covers purity, state threading, PRNG keys, JIT, control flow). Neither video discusses TPUs specifically.

### S55 TorchTPU user guide (torchtpu.readthedocs.io): the PyTorch path on v6e

What it is, and that Colab is a supported place to try it:

> "TorchTPU is an open-source, native PyTorch backend for Google Cloud TPUs, developed in collaboration between Google and the PyTorch team at Meta." [[torchtpu-rtd-intro_to_torchtpu.txt]]

> "Porting a workload from a GPU to a TPU starts with changing device="cuda" to device="tpu" and backend="nccl" to backend="tpu_dist". Your unmodified PyTorch model runs immediately in eager mode, with clear error messages when diagnosing runtime or compiler issues." [[torchtpu-rtd-intro_to_torchtpu.txt]]

> "In the following cell, you can see a simple example of a PyTorch program running on TPU. You can run this example on Colab by enabling the TPU runtime." [[torchtpu-rtd-intro_to_torchtpu.txt]]

> "Supports 450 core ATen operators (both forward and backward passes) and is continuously validated across 5,000 popular HuggingFace models spanning LLMs (Llama, Qwen, Gemma, DeepSeek, Mistral), vision models (ViT, ResNet, ConvNeXt, DINOv2), audio models (Whisper, Wav2Vec2), and diffusion pipelines (FLUX, Stable Diffusion)." [[torchtpu-rtd-intro_to_torchtpu.txt]]

> "TorchTPU actively supports v5e, v5p, Trillium (TPU v6e) and Ironwood (TPU v7x)." [[torchtpu-rtd-faq.txt]]

> "Pytorch/XLA historically served as a bridging framework, heavily dependent on JAX runtime components and specialized APIs. TorchTPU offers a native Pytorch backend for Google Cloud TPUs and zero JAX runtime dependencies, and existing PyTorch workloads run out of the box with trivial code changes (e.g., .to("cuda") → .to("tpu"))" [[torchtpu-rtd-faq.txt]]

> "No. TorchTPU is designed to complement the TPU ecosystem by providing a native PyTorch entry point to Cloud TPUs." [[torchtpu-rtd-faq.txt]] (answer to "Is TorchTPU replacing JAX?")

Establishes: with S35 (preinstalled on Colab TPU runtimes) this resolves the first-pass doubt: TorchTPU on Colab v6e-1 is supported and documented. The feature table also lists "Colab" under validated community engagement items.

Execution modes (the eager-vs-compiled trade, with the knobs):

> "Strict (default): Dispatches one ATen operator at a time asynchronously to the TPU, matching standard PyTorch eager behavior on GPUs." [[torchtpu-rtd-intro_to_torchtpu.txt]]

> "Debug (TORCH_TPU_LAUNCH_BLOCKING=1): Runs each operator synchronously with the CPU and enables runtime bounds checking to simplify debugging." [[torchtpu-rtd-intro_to_torchtpu.txt]]

> "DeferAndFuse (TORCH_TPU_DEFER_AND_FUSE=1): Defers and fuses sequences of ATen operators into optimized computation blocks up to a materialization point (such as .cpu() or .item()), significantly reducing High Bandwidth Memory (HBM) traffic and accelerating eager execution." [[torchtpu-rtd-intro_to_torchtpu.txt]]

> "Graph compilation with torch.compile: Registers the "tpu" Dynamo backend (torch.compile(model)) to lower entire PyTorch FX graphs into StableHLO and compile them with the OpenXLA compiler." [[torchtpu-rtd-intro_to_torchtpu.txt]]

> "When a PyTorch operation (or just an "op") is executed on the TorchTPU backend, initially, no work is performed on the TPU itself. Instead, the logical result of the computation is packaged into a deferred op." [[torchtpu-rtd-torchtpu_execution_model.txt]]

> "These single-op execution graphs have minimal optimization potential, and so are compiled with the lower -O1 compilation level to maximize compile speed." [[torchtpu-rtd-torchtpu_execution_model.txt]]

> "Note that while this mode executes eagerly and continuously, it still does so asynchronously; a synchronization is still necessary to wait for the TPU to finish if you want to observe the results, and any runtime errors may surface much later than the op which created them." [[torchtpu-rtd-torchtpu_execution_model.txt]]

> "which will pause your Python code until the TPU signals completion." [[torchtpu-rtd-torchtpu_execution_model.txt]] (said of `torch.Event.synchronize`, `torch.Stream.synchronize`, `torch.accelerator.synchronize`)

> "While not as optimized as torch.compile mode, optimized eager mode shows up to 50% performance improvement over eager default, with no change to model code." [[torchtpu-rtd-torchtpu_execution_model.txt]]

> "For minimum compile time: use strict eager mode (the default). This mode begins immediate execution and parallelizes compilation to achieve the fastest possible time-to-first-result." [[torchtpu-rtd-torchtpu_execution_model.txt]]

> "For maximum warmed-up throughput and minimal latency: use torch.compile. This eliminates almost all eager mode overhead and maximizes compiler optimization potential." [[torchtpu-rtd-torchtpu_execution_model.txt]]

Establishes: even "eager" TorchTPU compiles every op with XLA (per-op, -O1, cached); timings need `torch.accelerator.synchronize()` for the same reason JAX timings need `block_until_ready()`. Note the user guide says "up to 50%" for defer-and-fuse while the April 2026 blog (S22) says "50% to 100+%"; quote whichever source you cite and name it.

Pitfalls (what runs badly):

> "An operation like "if my_tensor.all()" will silently construct a boolean-valued tensor, synchronize the stream, and copy that boolean to the CPU before continuing with the control flow." [[torchtpu-rtd-torchtpu_execution_model.txt]]

> "Similar behavior can also occur with PyTorch operations that have data-dependent output shapes, such as torch.masked_select." [[torchtpu-rtd-torchtpu_execution_model.txt]]

> "Enqueueing an executable with PjRt takes a small amount of time; usually, 50 microseconds or less." [[torchtpu-rtd-torchtpu_execution_model.txt]]

> "However, if too many executables are enqueued that are below this threshold–such as when using strict eager mode with small tensor sizes–this can lead to TPU starvation. When TPU runs faster than the CPU can enqueue more work, the TPU execution will be interrupted by tiny but frequent "microbubbles" as it bottlenecks on dispatch speed." [[torchtpu-rtd-torchtpu_execution_model.txt]]

> "torch.compile sets dynamic=False by default on TorchTPU. dynamic=None or dynamic=True are not yet supported for production." [[torchtpu-rtd-intro_to_torchtpu.txt]]

> "As example, running decode/generate step on Hugging Face LLMs will involve recompilations at each step unless bounded dynamism is enabled." [[torchtpu-rtd-intro_to_torchtpu.txt]]

> "View ops may be expensive on TPU (see TorchTPU memory model)." [[torchtpu-rtd-intro_to_torchtpu.txt]]

> "TorchTPU does not currently have native FlexAttention support" [[torchtpu-rtd-intro_to_torchtpu.txt]]

> "Current generation TPUs do not support matmul accumulation in lower precision than fp32 (e.g., tf32)." [[torchtpu-rtd-intro_to_torchtpu.txt]]

> "Only one process can access a TPU device, limiting support for co-located RL" [[torchtpu-rtd-intro_to_torchtpu.txt]]

> "Eager modes have a non-zero warmup time | Enable persistent compilation cache" [[torchtpu-rtd-intro_to_torchtpu.txt]] (table: Limitation | Recommendation)

> "CNN in PyTorch default using channel-first layout is very inefficient on TPU" [[torchtpu-rtd-intro_to_torchtpu.txt]]

Establishes: the concrete "does not run well" list for PyTorch on TPU: data-dependent Python branches, data-dependent output shapes, tiny tensors in strict eager mode, growing shapes under `torch.compile` (LLM decode), view-heavy code, channel-first CNNs, FlexAttention, multi-process sharing of one device. "Only one process can access a TPU device" matters on Colab v6e-1: a notebook kernel holding the TPU blocks a second process (for example a server started with `!python serve.py &`) from using it; this consequence is my inference from the quoted sentence.

Why TPU and GPU code differ (memory model):

> "A GPU is in many ways similar to a CPU; however, a GPU has many more threads than a CPU. A modern high-power CPU may have a few dozen threads; but a high-power GPU has thousands." [[torchtpu-rtd-torchtpu_memory_model.txt]]

> "However, the TensorCore is fundamentally single-threaded; it is not possible to subdivide a systolic array to do multiple simultaneous computations. Additionally, having wide registers means that a TensorCore is very poor at performing sparse, random-access read-write operations, as a large memory block needs to be loaded at once." [[torchtpu-rtd-torchtpu_memory_model.txt]]

> "A CUDA kernel is an imperative procedure–a void function, to use the C terminology. Each thread is provided with pointers to some buffers, and is able to read from any offset into any buffer, and write back into them, byte-by-byte." [[torchtpu-rtd-torchtpu_memory_model.txt]]

> "This programming model does not work for TPUs. Memory on TPUs is aligned not as one-dimensional byte arrays, but as two-dimensional register-aligned tiles." [[torchtpu-rtd-torchtpu_memory_model.txt]]

> "Instead, the TPU compiler, XLA, uses a declarative, functional model. XLA accepts programs written in a language called Multi-Level Intermediate Representation (MLIR) which contains multiple dialects. Using the StableHLO dialect, it is possible to describe the desired logical tensor output of a program." [[torchtpu-rtd-torchtpu_memory_model.txt]]

Establishes: the cleanest retrieved statement of the GPU/TPU programming difference: CUDA = imperative kernels over byte buffers and thousands of threads; TPU = a declarative program (StableHLO) compiled by XLA for a single-threaded systolic array with tiled memory. This is why megakernel/PTX work (inference track) is a GPU topic and has no direct TPU equivalent except Pallas (S16).

Dynamic shapes, with the guide's own measurements (the best retrieved numbers on recompilation cost):

> "With static-shape compilation (dynamic=False), Dynamo guards on the exact sequence length of the KV cache. Every decode step changes the tensor shape, invalidates the guard, and triggers a full XLA recompilation on every generated token—turning millisecond decode steps into multi-second compilations unless you rewrite the model to preallocate static buffers and perform in-place mutations." [[torchtpu-rtd-dynamic_shapes.txt]]

> "To support dynamic shapes without constant recompilations, TorchTPU uses Bounded Dynamism, where the compile-time upper bounds of dynamic dimensions are fixed while the actual runtime dimension sizes are tracked dynamically by XLA." [[torchtpu-rtd-dynamic_shapes.txt]]

> "divides that range into contiguous buckets aligned to multiples of bucket_size (default 128, matching the TPU's 128-lane tile dimension), up to num_dynamic_buckets (default 1, maximum 8):" [[torchtpu-rtd-dynamic_shapes.txt]]

> "[dynamic=False] Step 10/10 (seq_len=26): 37.75 ms" [[torchtpu-rtd-dynamic_shapes.txt]]

> "[dynamic=None] Step 2/10 (seq_len=18): 206.68 ms" [[torchtpu-rtd-dynamic_shapes.txt]]

> "[dynamic=None] Step 10/10 (seq_len=26): 0.37 ms" [[torchtpu-rtd-dynamic_shapes.txt]]

> "With dynamic=None, only the first 3 iterations incur compilation overhead, and from step 4 onward execution drops to about 0.4 ms per step (~100x faster) with zero recompilations:" [[torchtpu-rtd-dynamic_shapes.txt]]

> "call torch._dynamo.mark_dynamic(kv_cache, 2, min=16, max=128) before the first step." [[torchtpu-rtd-dynamic_shapes.txt]]

> "Unbounded dynamism is not supported yet—if a dynamic dimension grows past the highest compiled bucket's upper bound, a recompilation is triggered." [[torchtpu-rtd-dynamic_shapes.txt]]

> "Compute and HBM overhead up to the bucket upper bound: Because execution runs on buffers padded to the bucket's static upper bound U, HBM footprint and FLOPs scale with U rather than the actual runtime size." [[torchtpu-rtd-dynamic_shapes.txt]]

> "No persistent compilation cache (AOTAutogradCache): Bounded-dynamic executables are not serialized to AOTAutogradCache yet, so they are recompiled on each new process start." [[torchtpu-rtd-dynamic_shapes.txt]]

> "Data-dependent dynamism: Operations whose output shapes depend on runtime tensor values (such as torch.nonzero) are not supported." [[torchtpu-rtd-dynamic_shapes.txt]]

Establishes: a reproducible micro-experiment (a `torch.cat` decode loop on a `[1, 8, 16, 128]` bf16 tensor) where recompiling every step costs about 38 ms per step and bounded dynamism brings it to about 0.4 ms. The hardware the sample output was produced on is not stated on the page. The same idea in JAX is "pad to a fixed maximum length", which the JAX docs imply but do not benchmark.

Numerical precision on TPU (what "bf16 by default" means for PyTorch users):

> "Matrix Multiply Unit (MXU): Executes contracting operations (such as torch.matmul, torch.mm, torch.bmm, and convolutions) using native bfloat16 inputs (8-bit significand) with 32-bit float32 accumulation." [[torchtpu-rtd-numerical_precision.txt]]

> "Vector Execution Unit (VPU): Executes non-contracting operations (such as element-wise arithmetic, activations, layer normalization, and softmax) in full IEEE-754 float32 (24-bit significand)." [[torchtpu-rtd-numerical_precision.txt]]

> ""medium" / Precision.DEFAULT (1-pass): Default. Rounds float32 inputs to bfloat16 (multiplying the top 8 bits of significand) and accumulates in float32. Recommended for nearly all training and inference workloads." [[torchtpu-rtd-numerical_precision.txt]]

> ""highest" / Precision.HIGHEST (6-pass): Splits float32 inputs into three bfloat16 components and computes six cross-terms (multiplying all 24 bits of significand) to approximate full IEEE-754 float32 accuracy at roughly 6x the MXU compute cost." [[torchtpu-rtd-numerical_precision.txt]]

> "Default precision mode | "highest" (pure float32) | "medium" (Precision.DEFAULT)" [[torchtpu-rtd-numerical_precision.txt]] (table columns: Dimension | PyTorch on CUDA | PyTorch on TPU (TorchTPU))

> "Fast math bits | 1 sign + 8 exponent + 10 mantissa bits (19-bit TF32) | 1 sign + 8 exponent + 7 mantissa bits (16-bit bfloat16)" [[torchtpu-rtd-numerical_precision.txt]]

> "Greatest absolute difference: 0.006596 at index (3, 9) (up to 1e-05 allowed)" [[torchtpu-rtd-numerical_precision.txt]] (sample `assert_close` report)

> "Match data types on both devices: Compare bfloat16 on TPU against bfloat16 on CPU, or float32 on TPU (with Precision.HIGHEST) against float32 on CPU. Comparing bfloat16 against float32 measures quantization error rather than hardware drift." [[torchtpu-rtd-numerical_precision.txt]]

Establishes: a float32 matmul on TPU is silently computed with bf16 inputs unless precision is raised (3x or 6x cost); a float32 matmul on CUDA defaults to true float32. A GPU-vs-TPU numerical parity lab will show small mismatches by design. Relevant to the compression track: quantization-error measurements should be run on GPU or with matched dtypes.

Feature table (validated vs experimental, "as of the initial open-source release"):

> "Transformer (Dense + MoE): Qwen, Llama, Muse Glimmer, Gemma" [[torchtpu-rtd-feature_set.txt]] (Model Architectures, Validated)

> "Full tensor FP8/FP4 Per-channel FP8" [[torchtpu-rtd-feature_set.txt]] (Quantization, Validated)

> "Dynamic ops (recompilation)" [[torchtpu-rtd-feature_set.txt]] (Basic functionality, Validated; "Dynamic ops (no recompilation)" is listed under near-term focus)

> "Block-wise FP8/FP4 w/ torchao (peak perf on TPUv8t)" [[torchtpu-rtd-feature_set.txt]] (Quantization, near-term focus)

### S25 PyTorch blog on TorchTPU: compilation cache tiers (the one passage that names Colab)

> "Tier-3: Persistent cache backed by a remote file system (e.g., Google Cloud Storage), allowing reuse across hosts, programs, and job restarts. This is useful when running TPU programs in execution environments like Colab and data centers." [[torchtpu-pytorch-blog.txt]]

> "The tier-1 cache is always enabled. By default, tier-2 is enabled for distributed programs and disabled for single-device programs. The user can override this behavior as needed. Tier-3 is disabled by default, but can be explicitly enabled by specifying a shared storage path." [[torchtpu-pytorch-blog.txt]]

Establishes: on Colab, TorchTPU's compile cache is in-process only by default and is lost on every restart; a persistent cache path is the documented remedy. The option name for setting that path was not found in the pages read.

### V3 Video "Introducing TorchTPU" (Google Cloud Tech, 2026-10-26): demo on one Trillium chip

> "And now, with the release of TorchTPU, the TPU is a native PyTorch device, so Cloud TPUs join other accelerators as a native option for PyTorch." [[../transcripts/compute-u4n558Ul6w0.txt]] (00:32)

> "So under the hood, TorchTPU is a C++ backend plugged into the PyTorch dispatcher. Every PyTorch operation is lowered to StableHLO and compiled by the XLA compiler, which has been building programs for TPUs for years." [[../transcripts/compute-u4n558Ul6w0.txt]] (01:30)

> "example running on one Trillium TPU chip. This example script just has a small PyTorch model, a timing loop, and the device is set to tpu like we discussed before." [[../transcripts/compute-u4n558Ul6w0.txt]] (02:01)

> "When we run it again, the first step compiles the whole model into one program for the chip, and from then on, every step runs that program." [[../transcripts/compute-u4n558Ul6w0.txt]] (02:32)

> "Peak performance on TPU can take a little bit more tuning, but we'll talk about that a little bit later on." [[../transcripts/compute-u4n558Ul6w0.txt]] (01:02)

Establishes: a five-minute first-party walkthrough of exactly the single-chip eager-vs-`torch.compile` experiment a Colab v6e-1 lab would run. The step times are shown on screen only; the captions contain no numbers.

### V4 Video "Trillium TPU, built to power the future of AI" (Google Cloud, 2024-10-30; marketing)

> "Trillium TPU-- our sixth generation TPU is changing the game, delivering over 4x increase in training performance and almost 2x perf per dollar improvement over TPU v5e for compute-bound AI workloads." [[../transcripts/compute-RjRQ1DYnuJA.txt]] (00:30)

> "With double the ICI bandwidth and HBM bandwidth," [[../transcripts/compute-RjRQ1DYnuJA.txt]] (00:30)

Establishes: vendor launch claims versus v5e, with no methodology. Usable only as "Google says".

### S56 Scaling Book, other parts: rooflines, GPUs, inference (the theory the decision guide rests on)

Rooflines (Part 1):

> "When we run algorithms on hardware, we're bounded by three things: how fast our computer can do math (OPs/second), the bandwidth available for moving data around (bytes/second), and the total memory available to store data (bytes)." [[scaling-book-roofline.txt]]

> "Communication within a chip: Within an accelerator, tensors need to be transferred between accelerator memory (HBM) and the compute cores. You’ll see the bandwidth of this link referred to as “HBM bandwidth”.NVIDIA also calls this "memory bandwidth." On an H100, this is about 3.35TB/s and on TPU v6e this is about 1.6TB/s." [[scaling-book-roofline.txt]]

> "Definition: the arithmetic intensity of an algorithm is given by the ratio of the total FLOPs it performs to the number of bytes it needs to communicate — either within a chip or between chips." [[scaling-book-roofline.txt]]

> "The point where this crossover happens is the “peak arithmetic intensity” of our hardware, the ratio of peak accelerator FLOPs/s to accelerator bandwidth." [[scaling-book-roofline.txt]]

> "So the dot product has an arithmetic intensity of $\frac{1}{2}$ or, put another way, the dot product does 0.5 floating point operations per byte loaded. This means our arithmetic intensity is lower than that of our hardware and we will be communication-bound." [[scaling-book-roofline.txt]]

GPUs (Part 12), with the H100 numbers the book uses:

> "A modern ML GPU (e.g. H100, B200) is basically a bunch of compute cores that specialize in matrix multiplication (called Streaming Multiprocessors or SMs) connected to a stick of fast memory (called HBM)." [[scaling-book-gpus.txt]]

> "Tensor Core (TC): each subpartition has its own Tensor Core, which is a dedicated matrix multiplication unit like a TPU MXU. The Tensor Core represents the vast majority of the GPU’s FLOPs/s (e.g. on an H100, we have 990 bf16 TC TFLOP/s compared to just 66 TFLOPs/s from the CUDA cores)." [[scaling-book-gpus.txt]]

> "Like TPUs, GPUs can do lower precision matmuls at higher throughput (e.g. H100 has 2x fp8 FLOPs/s vs. fp16). Low-precision training or serving can be significantly faster." [[scaling-book-gpus.txt]]

> "| H100 | Hopper | 1.59GHz/1.98GHz | 132 | 256kB | 50MB | 80GB" [[scaling-book-gpus.txt]] (columns: GPU, Generation, Clock Speed, SMs/chip, SMEM capacity/SM, L2 capacity/chip, HBM capacity/chip)

> "| H100 | Hopper | 3.4e12 | 9.9e14 | 2.0e15 | —" [[scaling-book-gpus.txt]] (columns: GPU, Generation, HBM BW/chip, FLOPs/s/chip (bf16/fp16), FLOPs/s/chip (fp8/int8), FLOPs/s/chip (fp4))

> "| Tensor Core | MXU | Matrix multiplication unit" [[scaling-book-gpus.txt]] (GPU-to-TPU glossary table: GPU | TPU | What is it?; other rows map SM to Tensor Core, Warp Scheduler to VPU, SMEM to VMEM, HBM to HBM)

> "GPUs are more modular. TPUs have 1-2 big Tensor Cores, while GPUs have hundreds of small SMs." [[scaling-book-gpus.txt]]

> "Answer: For an H100, we have a peak 990e12 fp16 FLOPs and 3.35e12 bytes / s of bandwidth. So the critical intensity is 990e12 / 3.35e12 = 295, fairly similar to the 240 in a TPU." [[scaling-book-gpus.txt]]

Inference (Part 7): why batch size decides whether you use the FLOPs you pay for:

> "Takeaway: Transformer matmuls are compute-bound iff the per-replica token batch size is greater than $B_\text{crit} = C / W_\text{hbm} \cdot (\text{bits per param} / \text{bits per activation}) = \beta \cdot \alpha_\text{hbm}$. For bf16 activations on TPU v5e, this is 240 tokens. For an H100, it is about 280 tokens." [[scaling-book-inference.txt]]

> "Takeaway: During prefill, all matrix multiplications are basically always compute-bound." [[scaling-book-inference.txt]]

> "Takeaway: During generation, the total token batch size must be greater than $B_{\text{crit}}$ to be compute-bound on the linear/feed-forward operations (240 for bf16 params on TPU v5e). Because generation happens serially, token-by-token, this requires us to batch multiple requests together, which is hard!" [[scaling-book-inference.txt]]

> "Takeaway: during prefill, attention is usually compute bound for any reasonable sequence length (roughly $\gt 480$ tokens) while during generation our arithmetic intensity is low and constant, so we are always memory bandwidth-bound." [[scaling-book-inference.txt]]

> "Edge inference (e.g. llama.cpp on your laptop) only needs to service one user at a time at the lowest possible latency, potentially with heavy hardware constraints." [[scaling-book-inference.txt]]

Establishes: the quantitative decision rule. Critical intensity = peak FLOPs/s divided by memory bandwidth. With the quoted figures: H100 990e12 / 3.35e12 = 295 (book's own answer); v6e 918e12 / 1.638e12 = 560 and G4 960e12 / 1.597e12 = 601 (these two are my divisions from S10 and S35/S51 figures, not quoted). Reading: single-stream decode (batch 1) is bandwidth-bound on all three, so tokens/s per stream tracks memory bandwidth, where H100 (3.35 TB/s) is about 2x G4 (1.597 TB/s) and v6e (1.638 TB/s); G4's advantage is capacity (96 GB) and price, not speed per stream. A parallel serving engine pays off because batching many requests raises intensity towards the compute-bound regime.

### S58 Orbax (JAX checkpointing that survives a disconnect)

> "checkpointer = ocp.StandardCheckpointer() # 'checkpoint_name' must not already exist. checkpointer.save(path / 'checkpoint_name', my_tree) checkpointer.restore(path / 'checkpoint_name/', abstract_my_tree)" [[orbax-checkpoint-101.txt]]

> "# Keeps a maximum of 3 checkpoints, and only saves every other step. options = ocp.CheckpointManagerOptions(max_to_keep=3, save_interval_steps=2) mngr = ocp.CheckpointManager( path, options=options, item_names=('state', 'extra_params') )" [[orbax-checkpoint-101.txt]]

> "mngr.wait_until_finished() restored = mngr.restore(10)" [[orbax-checkpoint-101.txt]]

> "mngr.latest_step() 10" [[orbax-checkpoint-101.txt]]

> "Beware: CheckpointManager.save(...) happens in a background thread by default." [[orbax-checkpoint-101.txt]]

Establishes: the resume pattern for JAX labs: a `CheckpointManager` with `max_to_keep`, `save_interval_steps`, `latest_step()` and `restore()`. Because saves are asynchronous, call `wait_until_finished()` before copying the directory off the VM, or the copy can be partial (inference from the quoted "background thread" warning).

### S42 Colab I/O notebook: the Drive snippet (first pass had no retrieved source for it)

> "from google.colab import drive drive.mount('/content/drive')" [[colab-io.txt]]

> "with open('/content/drive/My Drive/foo.txt', 'w') as f: f.write('Hello Google Drive!')" [[colab-io.txt]]

> "drive.flush_and_unmount() print('All changes made in this colab session should now be visible in Drive.')" [[colab-io.txt]]

> "`files.download` will invoke a browser download of the file to your local computer." [[colab-io.txt]]

> "!gsutil cp /tmp/to_upload.txt gs://{bucket_name}/" [[colab-io.txt]]

Establishes: the mount path is `/content/drive`, files appear under `/content/drive/My Drive/`, and `drive.flush_and_unmount()` is the call that guarantees writes have reached Drive: call it (or wait) before the runtime is released, or a checkpoint written seconds before a disconnect may not be in Drive. Caveat: the backend-info commit of 2026-12-08 is titled "Remove p7zip-full (7z), gsutil, and Go gcloud-crc32c from ba..." (GitHub API, S62), so `gsutil` may no longer be on the image; the notebook text predates that.

### S1 addendum: FAQ passages the first pass did not quote (from the audit re-fetch)

> "The following are disallowed from all managed Colab runtimes: file hosting, media serving, or other web service offerings not related to interactive compute with Colab downloading torrents or engaging in peer-to-peer file-sharing connecting to remote proxies mining cryptocurrency running denial-of-service attacks password cracking using multiple accounts to work around access or resource usage restrictions creating deepfakes employing techniques such as containerization to circumvent anti-abuse policies" [[colab-faq-refetch.txt]]

> "You can remove these types of restrictions by purchasing one of our paid plans here and maintaining a positive compute unit balance." [[colab-faq-refetch.txt]] (refers to the second list: SSH shells, web UIs, distributed computing workers)

> "You can purchase guaranteed resources without Colab-enforced usage limitations via GCP Marketplace or Colab Enterprise or use your own compute via a local runtime you control. Note that Google Drive mounting on the runtime filesystem will not work with these approaches." [[colab-faq-refetch.txt]]

> "In general, notebooks can run for at most 12 hours, depending on availability and your usage patterns." [[colab-faq-refetch.txt]] (said after naming Pro, Pro+ and Pay As You Go)

> "You can fully relax any runtime limits and idle timeouts by purchasing a dedicated VM at GCP Marketplace." [[colab-faq-refetch.txt]]

> "Files stored in Google Drive may be stored in a distant region from your Colab runtime. To maximize performance, reduce read/writes from Drive." [[colab-faq-refetch.txt]]

> "Selecting Runtime > Disconnect and delete runtime to return all managed virtual machines assigned to you to their original state." [[colab-faq-refetch.txt]]

> "Your Google One compute units are deposited each month based on when your Google AI plan entitlement began." [[colab-faq-refetch.txt]]

Establishes: two separate prohibition lists. List one applies to every managed runtime, paid or not, and includes "file hosting, media serving, or other web service offerings" and "containerization to circumvent anti-abuse policies"; list two (SSH, web-UI-driven use, "running distributed computing workers") applies only without a positive CU balance. So with a positive balance, `colab ssh` and a server process driven from a notebook are allowed; exposing a public web service is not, on any plan. Session ceiling: 12 hours in general on Pro and Pay As You Go; 24 hours is stated only for Pro+ background execution (S1, S36); Google AI Ultra also includes background execution (S45), with no hour figure given.

### S62 Repository status (GitHub API, 2026-12-10)

> "pytorch/xla: archived=false, pushed_at=2026-10-20T15:55:20Z, created_at=2018-11-05T22:42:04Z" [[gh-api-repos.txt]]

> "google-pytorch/torch_tpu: archived=false, pushed_at=2026-12-10T01:20:33Z, created_at=2026-03-09T16:59:42Z; /releases returned an empty list" [[gh-api-repos.txt]]

Establishes: on 2026-12-10 the PyTorch/XLA repository is not yet flagged archived on GitHub although the Google doc (S14) says it "will be archived on November 15, 2026"; its last push was 2026-10-20. `torch_tpu` was pushed the day of this audit. (`gh-api-repos.txt` is my transcription of the API fields, not a raw dump.)

---

## 3. Concept list (by prerequisite) with supporting extracts and best learning source

AUDIT: rewritten. Each concept names the extracts that support it and the single best thing to learn it from. "Hands-on" names the lab in section 4.

1. **Why accelerators exist: CPU vs GPU vs TPU.** A CPU does one memory round trip per operation; a GPU has thousands of general-purpose threads; a TPU is a matrix unit (systolic array) fed from HBM. Extracts: S12 and S12b (von Neumann bottleneck, 2,500-5,000 ALUs, systolic array), S55 memory model ("thousands" of GPU threads vs a "fundamentally single-threaded" TensorCore), S56 GPU chapter (SMs, Tensor Cores, the GPU-to-TPU glossary table). Learn from: S12 (short page), then Scaling Book Part 12 (S56) for the GPU side. Video: none retrieved that covers hardware; V4 is marketing only.
2. **The three budgets: FLOPs/s, bytes/s, bytes.** Roofline model, arithmetic intensity, compute-bound vs bandwidth-bound. Extracts: S56 Part 1 (definitions, T_math, T_comms, dot product = 0.5 FLOPs/byte), S30 (TPU numbers), S50/S51/S10 (bandwidth and FLOPs for H100, G4 GPU, v6e). Learn from: Scaling Book Part 1 (S56). Hands-on: C2.
3. **Memory tiers on one runtime: device memory (VRAM/HBM), host RAM, local disk, Drive.** Extracts: S35 (96 GB G4, 32 GB v6e-1), S50 (80 GB H100), S10 (31.25 GiB usable), S20 (host shapes on Compute Engine), S39 (`psutil` check, high-RAM), S54 (4 GiB pinned host buffer on TPU), S57 (JAX preallocates 75% of GPU memory), S1 (Drive limits). Learn from: S39 notebook cells plus S10. Hands-on: C0.
4. **Precision formats are hardware features.** bf16 on the TPU MXU with fp32 accumulation; int8 on v6e; FP8 on H100; FP8 and FP4 on Blackwell (G4). Extracts: S12, S10, S50 ("and now FP8"), S51 ("add support for FP4 precision"), S55 numerical precision (bf16 = 7 mantissa bits vs TF32 = 10; 3x/6x cost for higher precision), S15. Learn from: S55 "Manage numerical precision" page (has runnable code). Hands-on: C4.
5. **Eager execution vs tracing and compilation.** PyTorch-on-CUDA runs op by op; JAX traces a Python function once into a graph and XLA compiles it; TorchTPU sits in between (per-op compile in eager, whole-graph with `torch.compile`). Extracts: S26, S27, S57 (control flow), V1 (07:01-08:30), V2 (04:32-05:31), S11 (XLA), S55 execution model, V3 (01:30-02:32). Learn from: **V1** (10 min, Google for Developers), then S26. Hands-on: C1.
6. **Static shapes, padding, recompilation, compile time.** Extracts: S11 and S54 (padding rules, MXU 256x256 on v6e, multiples of 8/128), S27 and S57 ("re-compiled every time it is called on an input with a new shape or dtype", `TracerBoolConversionError`, `lax.cond`/`scan`), S55 dynamic shapes (38 ms vs 0.4 ms per step), S22 (head_dim 64). Learn from: S57 control-flow page, then S55 "Dynamic shapes". Hands-on: C1, C4.
7. **Timing asynchronous devices honestly.** Extracts: S57 (`block_until_ready`, 269 µs vs 8.09 ms), S55 (`torch.accelerator.synchronize`), S54 (TPU init time in logs). Learn from: S57 benchmarking page. Hands-on: C1.
8. **Colab as a product: runtimes, plans, compute units, limits, policy.** Extracts: S35 (what G4/H100/v6e-1 are, price-change notes), S38 (accelerator list), S36 (CU packs, 90-day expiry, Pro 100/Pro+ 600, background execution), S37 (Google AI plan grants), S1 (12 h/24 h, two prohibition lists), S39, S6/S47 (`colab usage`, single-shape runtimes), S7-S9 (gating, fallback, rate reports). Learn from: S36 + S1, then run `colab usage`. Hands-on: C0, C8.
9. **TPU v6e specifically: one chip on Colab, 8 per host and 256 per pod on Cloud.** Extracts: S10 (full spec table, VM shapes), S12 (MXU 256x256, two SparseCores), S30 (topology), S35 (v6e-1 in Colab), S53 (`tpu-info` readout), S41 and S59 (multi-device tutorials do not apply to a one-device runtime). Learn from: S10 then Scaling Book Part 2 (S30). Hands-on: C0, C3.
10. **Software stacks per runtime.** GPU runtimes: CUDA 13.0, PyTorch 2.14.1+cu130, JAX with CUDA plugin. TPU runtime: JAX 0.11.2 + libtpu, TorchTPU 0.2.0, CPU-only `torch` wheel, no TensorFlow. PyTorch/XLA is deprecated. Extracts: S35, S44, S3, S13, S14, S23, S24, S55, S16 (JAX AI stack map), S62. Learn from: S44 freeze files (ground truth) and V3 for TorchTPU. Hands-on: C0, C4.
11. **What runs well and badly on TPU.** Well: big dense matmuls with fixed shapes, bf16, wide layers. Badly: data-dependent branches and shapes, tiny ops in eager mode, growing sequences without bucketing, view-heavy code, channel-first CNNs, anything needing more than one process on the device, high-precision arithmetic. Extracts: S11 (workload lists), S54, S55 (pitfalls and limitations), S22. Learn from: S55 intro "Limitations" plus execution-model "Pitfalls". Hands-on: C4.
12. **Serving economics on one accelerator: prefill is compute-bound, decode is bandwidth-bound, batching fixes utilisation.** Extracts: S56 Part 7 takeaways (B_crit about 240-280 tokens), S30 (7.8 ms example), S50/S51/S10 bandwidths. Learn from: Scaling Book Part 7 (S56). Hands-on: C2, C6.
13. **Custom kernels as the escape hatch.** CUDA megakernels on GPU; Pallas (and Tokamax, Helion) on TPU. Extracts: S16 (megakernel definition, Pallas), S55 (Pallas via `torch.tpu.pallas.jax_op`, Helion experimental), S55 memory model (why CUDA-style kernels do not map to TPU). Learn from: S16 for the concept only; no kernel tutorial was retrieved for this track.
14. **Moving work and surviving disconnects.** Extracts: S42 (`drive.mount`, `flush_and_unmount`), S1 (Drive quotas, VM deletion, 12/24 h), S31-S33 (HF Hub resumable upload, `hf download`), S58 (Orbax `CheckpointManager`), S59 (Orbax in a GPT lab), S6/S46/S47 (`colab run`, `colab exec -f`, `colab download`, `colab ssh --proxy-mode`), S57 (JAX persistent compile cache), S25 (TorchTPU tier-3 cache), S36 ("we may not be able to preserve your current runtime ... Please save your work."). Learn from: S6 README and S31. Hands-on: C7, C8.

Best video per topic (all captions on disk): JAX model, V1 `SMAsCd4W5Z0` (best) and V2 `WdTeDXsOSj4`; TorchTPU, V3 `u4n558Ul6w0`. Best repos: `jax-ml/jax-ai-stack` (miniGPT notebook, S59), `googlecolab/google-colab-cli` (S6), `google-pytorch/torch_tpu` (S23, S55 docs), `googlecolab/backend-info` (S44). Best text: the Scaling Book (S30, S56).

---

## 4. Lab ideas grounded in retrieved text

AUDIT: rewritten. Hardware tags: "laptop CPU", "Colab G4", "Colab H100", "Colab TPU v6e". Commands are copied from the sources named; anything marked "writer to measure" has no number in any retrieved source.

**Lab C0, Know your runtime (tier: laptop CPU first, then each Colab runtime; costs a few minutes of units).**
First cell of every later lab. GPU runtimes: the S39 cell (`gpu_info = !nvidia-smi` ... `print(gpu_info)`) and `print("Device Name:", torch.cuda.get_device_name(0))` (S6 README), then assert the name and memory match the intended tier and stop otherwise (S9 reports silent fallback to L4/T4; S35 says G4 is an RTX PRO 6000 with 96 GB). Host RAM: the S39 `psutil` cell. TPU runtime: `import jax; jax.devices()` (S59 shows the `TpuDevice(...)` format; expect one device on v6e-1), then create an array and run `!tpu-info` (S35, S53; expect "Accelerator type: v6e" and "31.25 GiB" total per S53/S10). TorchTPU: the `torch.device("tpu")` snippet (S55). Laptop: `python3 -c "import jax; print(jax.devices())"` after `pip install -U jax` (S28). Record the CU burn with `colab usage` (S6) or the resource monitor (S36). Deliverable: a table the reader fills in (GPU name, VRAM, host RAM, disk, CU/h); the handbook cannot pre-fill host RAM, disk or CU/h (section 5).

**Lab C1, Trace, compile, cache: JAX on the laptop (tier: laptop CPU; optional repeat on Colab TPU v6e).**
`pip install -U jax` (S28). Time a `jax.jit` function: first call vs second call (S26), with and without `.block_until_ready()` to reproduce the dispatch-vs-compute gap (S57: 269 µs vs 8.09 ms in the docs' CPU example). Change the input shape and watch it recompile (S57). Trigger `TracerBoolConversionError` with an `if` on a traced value and fix it with `jnp.where` or `lax.cond` (S57, S27, V1 at 08:02). Use `static_argnames` and see the unrolled loop (S57). Turn on the persistent cache with `jax.config.update("jax_compilation_cache_dir", "/tmp/jax_cache")` and `jax_persistent_cache_min_compile_time_secs` set to 0 (S57), restart Python, confirm the second process skips compilation. All of this teaches the TPU mental model with no accelerator.

**Lab C2, Roofline on paper (tier: laptop CPU, pure Python).**
Compute peak arithmetic intensity (FLOPs/s over bytes/s) for H100 (book's answer: 295, S56), v6e and the G4 GPU (reader computes from S10 and S35/S51 figures). Compute a lower bound on per-token decode time for a model of N bytes: N / bandwidth, following the 7.8 ms worked example (S30), for 1.597 TB/s, 1.638 TB/s and 3.35 TB/s. Compare a 70 GB model with a 14 GB compressed one (ties to the compression track: 5x fewer bytes per token read). Then predict B_crit (S56 Part 7) and state why a parallel engine helps. Limit: peak spec numbers, not measurements; the NVIDIA H100 FLOPS row is "with sparsity" (S50), so use the book's 990e12.

**Lab C3, Train a small GPT in JAX on one v6e chip (tier: Colab TPU v6e; prototype on laptop CPU with a tiny config).**
Start from the JAX AI Stack miniGPT notebook (S59): `!pip install -Uq tiktoken jax-ai-stack[grain] matplotlib`, TinyStories via the notebook's `wget`, config `maxlen = 256`, `embed_dim = 256`, `num_heads = 8`, 8 blocks, `batch_size = 144` on one device, and the notebook's own single-device branch (`if jax.device_count() == 1:`). The Colab TPU image already has JAX 0.11.2, Flax, Optax, Orbax and Grain (S44), so the install line mostly adds tiktoken. Additions the handbook should make: the C0 device check; batch 128 or 256 instead of 144 and widths in multiples of 256 to test the padding rules (S54); a timing cell that blocks; an Orbax `CheckpointManager` (S58) writing to `/content/ckpt` and synced off-VM (C7). The notebook's "~50 minutes on Colab" and its step times come from an 8-device TPU run recorded in 2024 (S59), so v6e-1 timing is the writer's to measure. Also available: Colab's own v6e-1 notebook (S40), but it is an IMDB classifier with widths of 32 and shows nothing TPU-specific.

**Lab C4, Same PyTorch model on GPU and on TPU (tier: Colab TPU v6e, then Colab G4 for the comparison).**
TorchTPU 0.2.0 is preinstalled on Colab TPU runtimes (S35, S44). Run the `torch.device("tpu")` hello (S55). Then reproduce V3's experiment: a small model in strict eager mode, then with `torch.compile` (first step compiles, later steps reuse; V3 at 02:32); time with `torch.accelerator.synchronize()` (S55). Try `TORCH_TPU_DEFER_AND_FUSE=1` (S55; "up to 50%" per the guide). Reproduce the dynamic-shape decode loop from S55 with `dynamic=False` vs `dynamic=None` (the guide's sample: about 38 ms vs 0.4 ms per step) while noting the guide's warning that `dynamic=None` is "not yet supported for production". Finish with the numerical-parity cell (S55): same `nn.Linear` on CPU and TPU, `torch.testing.assert_close`, and the three matmul precision modes. Whether the guide's snippets run unchanged on TorchTPU 0.2.0 in Colab is unverified.

**Lab C5, Quantize and evaluate a model (tier: Colab G4; laptop CPU for inspection of the result; H100 not needed).**
Why G4: 96 GB VRAM (S35) is the largest single-GPU memory Colab lists and the cheapest of the big-memory tiers by the one user-reported rate (S8); the method's memory needs belong to the compression track. Arithmetic the reader does: a 70 GB model does not fit in 31.25 GiB of v6e HBM and fits in 96 GB only with little headroom; a 12-15 GB result fits anywhere, including the laptop's 23 GB RAM. Run it as a job so the VM is released on completion: `colab run --gpu G4 quantize.py` (S6 syntax; S6's example uses T4), check `colab usage`, then push the result with `hf upload <user>/<repo> ./out .` (S31) rather than `colab download`, since the CLI's download path is flagged for large-file limits (S47). The GPU image has torchao 0.10.0 and peft but no `bitsandbytes`, `llama-cpp-python` or `vllm` (S44): install what the method needs. FP8 and FP4 are hardware-accelerated on the G4 GPU (S51); T4 lacks bf16 per a user report (S9).

**Lab C6, Serve with a parallel engine and measure batching (tier: Colab G4 for capacity, Colab H100 for per-stream speed; one of them is enough).**
Run the engine inside the runtime and drive it from client cells in the same notebook or over `colab ssh` (allowed with a positive CU balance, S1); do not publish an endpoint ("file hosting, media serving, or other web service offerings" are disallowed on all managed runtimes, S1). Measure tokens/s at 1, 8, 32, 128 concurrent requests and compare with the C2 prediction (decode is bandwidth-bound until the batch passes B_crit, S56). Expectation to test, not to assert: H100 gives about 2x the single-stream speed of G4 (bandwidth ratio 3.35 / 1.597 from S50/S51), G4 holds a larger model or more KV cache. Engine install commands belong to the inference track. On TPU, vLLM-TorchTPU and SGLang-TorchTPU are named (S13) but no Colab-ready command was retrieved, and "Only one process can access a TPU device" (S55) complicates a server-plus-notebook setup on v6e-1.

**Lab C7, Survive a disconnect (tier: any Colab runtime plus laptop CPU).**
Checkpoint every N steps to local VM disk, then sync off the VM. Option A, HF Hub: `hf auth login` (S33), `hf upload <user>/<repo> ./ckpt .` (S31; re-running resumes, "you can even resume from a different machine"), and on the laptop `hf download <user>/<repo>` or `snapshot_download` (S32). Option B, Drive: `from google.colab import drive; drive.mount('/content/drive')`, copy one archive per checkpoint (S1: avoid many small files), `drive.flush_and_unmount()` at the end (S42). JAX state: Orbax `CheckpointManager(max_to_keep=3, save_interval_steps=...)`, `mngr.wait_until_finished()` before syncing, `mngr.restore(mngr.latest_step())` on restart (S58). Then kill the runtime on purpose (Runtime > Disconnect and delete runtime, S1) and resume. Budget: 12 h per session in general, up to 24 h with Pro+ background execution (S1, S36); buying units mid-run may replace the runtime (S36).

**Lab C8, Drive Colab from the laptop terminal (tier: laptop CPU controlling any Colab runtime).**
`uv tool install google-colab-cli` (S6). Interactive: `colab new -s trainer --gpu G4` (or `--gpu H100`, `--tpu v6e1`; accepted values per S47), `colab install -s trainer ...`, `colab exec -s trainer -f train.py` (the file is read locally and sent to the kernel, S47), `colab usage`, `colab download ...`, `colab stop -s trainer`. One-shot: `colab run --gpu T4 train.py` (S6) or a shebang `#!/usr/bin/env -S colab run --gpu L4 --keep` (S6). SSH tools: the `~/.ssh/config` `ProxyCommand ... colab ssh --proxy-mode -s <name>` block (S47) makes `rsync` and editor remoting work. Linux and macOS only (S6). The blog's end-to-end example fine-tunes Gemma 3 1B with QLoRA on a T4 in five commands (S46); `examples/finetune_run.py` from the repo is on disk.

**Decision guide.** Every row is the writer's synthesis from the extracts cited, not a quote. "Cheapest" uses the only rate data available (user reports, S8) plus list prices (S52); treat cost ordering as provisional and tell the reader to check `colab usage`.

| Handbook lab | Cheapest tier that teaches the point | Why (sources) |
|---|---|---|
| Build and debug a small GPT (correctness, tiny config) | laptop CPU | S1: avoid accelerators when not needed; JAX and PyTorch both run on CPU (S28) |
| Train the small GPT for real in PyTorch | Colab G4 (T4/L4 also work if G4 is unavailable) | 96 GB is far more than needed, so no reason to pay for H100; G4 may be Pro+ only (S7) |
| Same GPT in JAX; learn tracing, static shapes, XLA | laptop CPU for the concepts (C1), Colab TPU v6e for the run (C3) | v6e-1 = 1 chip, 31.25 GiB usable (S10, S35); JAX stack preinstalled (S44) |
| PyTorch on TPU (TorchTPU) | Colab TPU v6e | preinstalled since 2026-12-07 (S35) |
| Quantize a ~70 GB model to 12-15 GB | Colab G4 | only Colab GPU with 96 GB (S35); v6e-1 has 32 GB, H100 80 GB (S50) |
| Evaluate or chat with the 12-15 GB result | laptop CPU (23 GB RAM) or any Colab GPU | size arithmetic; "Edge inference (e.g. llama.cpp on your laptop)" is a named regime (S56) |
| Serve with a parallel engine, study batching | Colab G4 (capacity) or Colab H100 (bandwidth 3.35 vs 1.597 TB/s) | S50, S51, S56 Part 7 |
| Megakernel / PTX / CUDA-level inference engineering | Colab G4 or H100 (NVIDIA only) | megakernel is defined for CUDA (S16); TPU has no CUDA-style kernel model (S55) |
| FP8 experiments | Colab H100 or G4; FP4 only on G4 | S50 ("and now FP8"), S51 (FP4 on 5th-gen Tensor Cores) |
| Multi-device sharding (data/tensor parallel) | not on Colab v6e-1 (one device); Kaggle "TPU v5e-8" is what the JAX tutorial names | S41, S59 |
| Anything long-running (> 12 h) | split into resumable chunks; 24 h is offered only with Pro+ background execution (Google AI Ultra also has background execution, hours not stated) | S1, S36, S45 |

---

## 5. Not confirmed (after the audit)

Resolved since the first pass (no longer open): what G4 is (S35: RTX PRO 6000 Blackwell SE, 96 GB); whether Colab's TPU runtime supports TorchTPU (S35, S44: preinstalled 0.2.0); the v6e-1 example notebook (S40, retrieved); release notes after 2025-08-27 (S35, through 2026-12-07); NVIDIA primary specs (S50, S51); CU allotments per plan (S36, S37); the Drive mount snippet (S42); a JAX video (V1, V2); the TorchTPU user guide (S55).

Still open:

- **CU per hour for each runtime, from Google.** Not published anywhere retrieved. Only user readings: G4 "~8 CU/hour a month ago" then "11.2 CU/hour" on 2026-12-01, A100 "13.1 CU/hour" on 2026-12-03 (S8). **No H100 rate and no v6e-1 rate in any source.** Release notes confirm rates move ("up to 13% cost reduction", "CPU runtime costs were increased slightly", S35). Writers must not print a rate table; print the method (`colab usage`).
- **US-dollar list price of Colab Pro, Pro+ and the CU packs.** The retrieved page shows country-localised strings ("12,29 USD", "61,49 USD") and `veryProPriceMicros=49990000`. That Pro is 9.99 and that the gap is tax are inferences. A fetch from a US IP or a browser screenshot would settle it.
- **Host RAM, vCPU count and disk size of the Colab G4, H100 and v6e-1 runtimes.** Not stated by Colab. Compute Engine shapes (S20, S10) are candidates only. Needs a live runtime (see MISSING.md).
- **Which H100 variant Colab uses and its VRAM as reported in the runtime.** Colab says only "H100" (S35). 80 GB is the SXM/Compute Engine figure (S50, S20).
- **Current plan gating of G4 and H100.** Pro+ only "for the time being" as of 2026-08-10, with G4 to return to Pro "in the near future" (S7, account `spencersgoogle`); a Pro user still saw both greyed out on 2026-09-08 (S7). Whether Google AI Pro (200 CU) can select G4, and what "Premium GPU access" (S45) covers, is not stated.
- **Idle timeout length** and **whether Pay As You Go or Pro can exceed 12 hours.** S1 says limits are unpublished and "In general, notebooks can run for at most 12 hours".
- **Measured performance of Colab v6e-1 on a GPT workload** (tokens/s, step time, compile time) and **any G4 vs H100 vs v6e-1 benchmark.** None retrieved. Vendor claims only: Trillium "over 4x" training performance vs v5e (V4), defer-and-fuse "up to 50%" (S55) or "50% to 100+%" (S22), bounded dynamism "~100x" on a toy loop (S55). The one official v6e-1 notebook run (S40) is a toy model.
- **Whether the peak-FLOPS figures are comparable across vendors.** Colab's notes use inconsistent A100 baselines (S35), NVIDIA's H100 Tensor Core rows are "with sparsity" (S50), and the RTX PRO 6000 page has no such footnote (S51).
- **Whether the TorchTPU guide's snippets (dynamic shapes, precision API) work on the 0.2.0 build in Colab**, and the option name for TorchTPU's persistent (tier-3) compile cache. Not found in the pages read; `torch_tpu` has no GitHub releases listed (S62).
- **Whether JAX's persistent compile cache gives a net win when stored on mounted Drive.** No source tests it.
- **vLLM or SGLang on Colab v6e-1.** Named for Cloud TPU (S13, S55); no Colab instructions retrieved; single-process device access (S55) may block the notebook-plus-server pattern.
- **Colab API and hosted MCP endpoint** (release note 2026-12-07): the linked Medium post returned HTTP 403; no details retrieved.
- **Whether `gsutil` is still on the image** (a 2026-12-08 backend-info commit title says it was removed, S62; the I/O notebook still uses it, S42).
- **Two long TorchTPU talks** (PyTorch Foundation `FcJKLVFvjMY`, OpenXLA `k0o1p4plC98`): captions blocked by HTTP 429; nothing claimed from them.

---

## 6. Audit log (2026-12-10)

- **Quote verification.** Script: for every line of the form `> "..." [[file]]`, normalise whitespace, drop table pipes, backticks and asterisks, lowercase, and test substring membership in the named local file. First-pass quotes: 171 checked, 171 found. Live re-fetch of S1 (FAQ) and S10 (TPU v6e, "Last updated 2026-12-03 UTC"): 45 first-pass quotes checked, 45 found (6 differed only by spaces around inline links). One correction made: the FAQ quote read "(e.g. .zip or.tar.gz files)" because of a text-conversion artefact; the live page has ".zip or .tar.gz" and the quote now points at `colab-faq-refetch.txt`. The Colab release notes notebook (S35) was re-fetched and is byte-identical to the local copy.
- **First-pass conclusions overturned.** (1) "Google does not publish Colab hardware": false for G4 and v6e-1 (S35). (2) "G4/H100 launches are not in the release notes": they are in the notebook version (S35); the developers.google.com page (S2) is stale. (3) "No statement that Colab v6e-1 supports torch_tpu": S35 and S44 say it is preinstalled, S55 says the hello-world runs on Colab. (4) "Pricing page returned no content": the content is in HTML attributes and the page script (S36). (5) "v6e notebook could not be fetched": Colab serves built-in notebooks as JSON under `/v2/external/notebooks/` (S40). (6) "No video": V1-V4.
- **First-pass conclusions that stand.** No official per-accelerator CU rate; no official host RAM or disk figures; availability and fallback problems known only from user reports; PyTorch/XLA deprecated.
- **Files downloaded earlier but unread until this pass** (now read and quoted): all `torchtpu-rtd-*`, `nvidia-*`, `colab-relnotes.txt`, `colab-pro.txt`, `colab-io.txt`, `colab-tpu.txt`, `colab-jax_tpu_v6e1.txt`, `colab-signup*`, `backend-info-*`, `tpu-info-README.md`, `tpu-performance-guide.txt`, `scaling-book-{roofline,gpus,inference}.txt`, `jax-{async_dispatch,benchmarking,compilation-cache,control-flow,gpu-memory}.txt`, `orbax-checkpoint-101.txt`, `jaxstack-JAX_for_LLM_pretraining.txt`, `colab-gblog-*`, `colab-cli-*` extras, `colab-vscode-*`. Read and not quoted: `tpu-troubleshooting.txt`, `tpu-supported-versions.txt`, `colab-gpu.txt` (TensorFlow-only demo), `colab-mcp-README.md`. Only searched or skimmed, not read in full, and not quoted: `scaling-book-jax.txt`, `scaling-book-index.txt`, `jax-faq.txt`, `jax-stateful.txt`, `tpu-v6e-train.txt` (first 3 KB read), `colabtools-Gemma_Distributed_Fine_tuning_on_TPU.txt` (first cells read), `colab-cli-AGENTS.md`, `colab-cli-skills_colab-operator_SKILL.md`, `colab-cli-docs_public_api_migration_plan.md`, `colab-cli-demos.md`, `colab-cli-examples_finetune_run.py`, the `colab-cli-src_*` and `colab-vscode-src_*` files other than the passages quoted, `gce-gpus.txt`, `hf-cli.txt` beyond the quoted commands. A writer who needs Part 10 of the Scaling Book (JAX sharding) should read `scaling-book-jax.txt` directly.
- **New fetches in this pass:** `google-ai-plans.{html,txt}`, `gce-accel-pricing.txt`, `colab-app-shell-config.{html,txt}`, `colab-faq-refetch.txt`, `gh-api-repos.txt`, captions for V1, V3, V4 and the text conversion of V2.

---

## 7. Extracts added by the chapter writer (2026-12-10, second writing pass)

Verbatim from the local copies named in brackets; checked by substring match after the same normalisation as section 6. "Establishes" lines are mine.

### S56b Scaling Book, Part 1 (rooflines) and Part 7 (inference): passages the chapters lean on

> "These "roofline" constraints let us upper and lower bound the time of a given computation." [[scaling-book-roofline.txt]]

> "This means we can lower-bound training and inference time by using the maximum of computation and communication time." [[scaling-book-roofline.txt]]

> "at least some fraction of our accelerator FLOPs/s is wasted waiting for data to be passed around." [[scaling-book-roofline.txt]]

> "To do the matmul we need to load $2DF + 2BD$ bytes, perform $2BDF$ FLOPs, and write $2BF$ bytes back." [[scaling-book-roofline.txt]]

> "Again assuming B is small, we have 2BDF bfloat16 FLOPs but only DF weights (instead of 2DF in bfloat16). This means we become compute-bound when \(2B > 240\) or \(B > 120\)." [[scaling-book-roofline.txt]]

> "For instance, if we quantize our weights to int8 or fp8, $B_\text{crit}$ decreases by 2x." [[scaling-book-inference.txt]]

> "Takeaway: if you care about generation throughput, use the largest per-chip batch size possible." [[scaling-book-inference.txt]]

> "Smaller batch sizes will allow you to improve latency at the cost of throughput." [[scaling-book-inference.txt]]

> "During training, we’ll have a high intensity during all our matrix multiplications because we reuse the same weights over a very large batch." [[scaling-book-inference.txt]]

Establishes: the matmul roofline the handbook uses. For a batch of B tokens against a D x F bf16 weight matrix with B much smaller than D and F: 2BDF FLOPs over about 2DF bytes, so the intensity is about B FLOPs per byte and the step is compute-bound when B exceeds peak FLOPs/s divided by bandwidth. Weights stored in one byte each halve the bytes and so halve the critical batch. Training is compute-bound because its batches are large.

### S30b Scaling Book, Part 2, Appendix B: how a systolic array works

> "At its core, the systolic array is a 2D 256x256 (=65,536) grid of ALUs each capable of performing a multiply and add operation." [[scaling-book.txt]]

> "You’ll notice that the weights (RHS) are partially loaded first, diagonally, and then the activations are fed in, also diagonally. In each frame below, we multiply all the overlapped green and blue units, sum the result with any residual passed in from above, and then pass the result in turn down one unit." [[scaling-book.txt]]

> "TPUs, and their systolic arrays in particular, are such powerful hardware accelerators because matrix multiplication is one of the few algorithms that uses $O(n^3)$ compute for $O(n^2)$ bytes." [[scaling-book.txt]]

### S12c TPU architecture page: the multiply-accumulate chain

> "As each multiplication is executed, the result is passed to the next multiply-accumulator. The output is the summation of all multiplication results between the data and parameters. No memory access is required during the matrix multiplication process." [[tpu-system-arch.txt]]

> "Each 256 x 256 MXU (TPU v6e and TPU7x) performs 128K bfloat16 multiply-accumulate operations per cycle." [[tpu-system-arch.txt]]

Establishes: the model drawn in the chapter 7 figure (weights held in a grid, activations entering one row later per row, partial sums passed down a column) is the Scaling Book's own simplified description; the real MXU differs in detail (the book says it multiplies 8 rows of activations per 4 clock cycles).

### L1 Laptop measurements made for the chapters (not a source; a record)

Run on the reference laptop on 2026-12-10 (Linux, 8 threads, Python 3.12.3, numpy 2.5.5, jax 0.12.1 CPU build), scripts in `labs/compute/`. Timings vary from run to run by tens of percent; counts and fingerprints do not.

- `matmul_flops.py`: pure-Python 64 x 64 matmul 18.0 ms (29.1 million FLOPs/s); numpy float32 1024 x 1024 9.1 ms (235.3 billion FLOPs/s); numpy float64 23.6 ms (91.0 billion FLOPs/s).
- `jax_trace_and_time.py`: jitted 8-layer toy, first call 113 to 138 ms, later calls 1.01 to 1.09 ms, un-jitted 1.39 to 1.76 ms (the run printed in chapter 5: 113.35 / 1.01 / 1.39 ms, break-even 298 calls); 2000 x 2000 matmul 0.016 to 0.029 ms when the clock stops on return, 84 to 104 ms after `block_until_ready()`; `if x > 0` under jit raises `TracerBoolConversionError`.
- `jax_shapes.py`: 200 seeded request lengths (138 distinct, 22,275 tokens). Bucket 1: 138 compilations, 3.43 s. Bucket 8: 40, 1.18 s. Bucket 32: 13, 0.56 s, 12.4% padding. Bucket 128: 4, 0.57 s, 38.9%. Bucket 512: 1, 0.96 s, 78.2%. A second run gave wall times 3.67, 1.22, 1.02, 0.48, 0.78 s with identical counts. With bucket 32 the one unused multiple of 32 up to 448 is 384. Model used in chapter 6's figure, fitted to the first run's rows 1 and 512: 23.4 ms per compilation, 9.15 microseconds per padded token. Snippets run for chapter 6: `jnp.where` and `jax.lax.cond` versions of the branch return 3.0 and -0.0 for inputs 1.0 and -1.0; `float(x)` inside jit raises `ConcretizationTypeError`.
- `bf16_matmul.py`: [8, 1024] @ [1024, 16], greatest absolute difference from a float64 reference: float32 path 0.000001, bfloat16 inputs with float32 sums 0.005402, bfloat16 running sums 0.108377.
- `resume_demo.py`: uninterrupted run and crash-at-750-then-resume run end with the same weight fingerprint `07478e4ffdaf`; resuming without the generator state gives `0d670abd7a99`.

### S26b JAX jit page: why a function redefined in a loop recompiles

> "However, because the cache relies on the hash of the function, it becomes problematic when equivalent functions are redefined." [[jax-jit.txt]]

A snippet run for chapter 5 on the reference laptop (jax 0.12.1, CPU) printed `running the Python body, x = JitTracer(float32[3])` once for three calls, the jaxpr of `tanh(x @ w)` as quoted in the chapter, and 0.083 ms (clock stopped on return) against 251.049 ms (after `block_until_ready()`) for a 2000 x 2000 matmul.

### S63 Python standard library, `os.replace` (https://docs.python.org/3/library/os.html#os.replace, fetched 2026-12-10)

> "If dst exists and is a file, it will be replaced silently if the user has permission. The operation may fail if src and dst are on different filesystems. If successful, the renaming will be an atomic operation (this is a POSIX requirement)." [[python-os-replace.txt]]

Establishes: writing a checkpoint to a temporary file and calling `os.replace(tmp, final)` leaves either the old file or the new one, never a partial one, provided both paths are on the same filesystem. Whether a rename on a mounted Google Drive folder is atomic is **not** stated by any retrieved source; write and rename on the VM's local disk, then copy.

### D1 Checkpoint interval (a derivation by the chapter writer, not a source)

If writing a checkpoint takes C seconds, checkpoints are tau seconds of work apart, and the machine is lost on average once per M seconds, then the fraction of time spent writing is about C / tau and the expected work lost per loss is about tau / 2, i.e. a fraction tau / (2 M) of the time. The sum C / tau + tau / (2 M) is smallest where the two terms are equal: tau = sqrt(2 C M). Example: C = 30 s, M = 6 h = 21,600 s gives sqrt(1,296,000) = 1,138 s, about 19 minutes, with 2.6% + 2.6% overhead. Assumes losses arrive at random and C is much smaller than tau. No retrieved source gives M for Colab; the reader has to supply it.
