# Track: Compute (Colab G4, H100, TPU v6e) - source extracts

Accessed 2026-12-10. Local copies of every retrieved page are in `research/compute-src/` (plain-text conversions `.txt`, raw `.md`, issue dumps). Quotes below are verbatim from those files; each quote ends with `[[file]]` naming the local file it can be grep-checked in (whitespace and table pipes normalised). Interpretation lines (starting "Establishes:") are mine; quotes are not.

How to read the evidence tiers: **OFFICIAL** = Google/NVIDIA/JAX/HF documentation; **OFFICIAL-REPO** = README or docs in the `googlecolab` GitHub org; **USER-REPORT** = GitHub issue by an ordinary account (not authoritative, shown only because Google publishes no rate table).

Headline finding for writers: **Google does not publish a table of Colab hardware, memory, or compute-unit (CU) rates.** The Colab FAQ says so itself. Everything about G4/H100 inside Colab comes from a CLI README, a GitHub issue, and user reports. Everything about TPU v6e hardware comes from Google Cloud docs; what Colab's single-chip v6e runtime exposes comes from one release note. Write chapters with "check the runtime dialog and `colab usage` yourself" rather than hard numbers for CU cost.

---

## 1. Source table

| # | Source | URL | Type | Retrieved | Local path |
|---|---|---|---|---|---|
| S1 | Colab FAQ | https://research.google.com/colaboratory/faq.html | OFFICIAL | yes (no "last updated" date on page) | `compute-src/colab-faq.txt` |
| S2 | Colab release notes (md view of page) | https://developers.google.com/colab/release-notes.md | OFFICIAL | yes, but the newest entry is 2025-08-27 (page is stale vs. 2026 events) | `compute-src/colab-relnotes.md` |
| S3 | Colab "Past Runtime Versions" FAQ | https://research.google.com/colaboratory/runtime-version-faq.html | OFFICIAL | yes | `compute-src/colab-runtime-faq.txt` |
| S4 | Colab pricing/sign-up page | https://colab.research.google.com/signup | OFFICIAL | **no content**: HTTP 200 but JS shell; only the title "Colab Paid Services Pricing" and "Sign in" came back. Also `/pricing` returned 403 | - (see MISSING.md) |
| S5 | Colab Help Center | https://support.google.com/colab | OFFICIAL | yes, but no article with CU rates found (only link `/colab/answer/11449051` returned a ~1 KB stub) | - |
| S6 | `googlecolab/google-colab-cli` README + design docs | https://github.com/googlecolab/google-colab-cli | OFFICIAL-REPO (Apache-2.0, created 2026-04-17, pushed 2026-12-09 per GitHub API) | yes | `compute-src/colab-cli-README.md`, `colab-cli-01_session_management.md` ... `colab-cli-05_run_command.md`, `colab-cli-demos.md` |
| S7 | colabtools issue #6076 "G4 and H100 unavailable." (2026-08-06, closed) | https://github.com/googlecolab/colabtools/issues/6076 | mostly USER-REPORT; one comment by account `spencersgoogle` (GitHub `author_association` shows NONE, so Google affiliation is by handle only, unverified) | yes | `compute-src/gh-issue-6076.txt` |
| S8 | colabtools issue #6379 CU rate spike (2026-12-03) | https://github.com/googlecolab/colabtools/issues/6379 | USER-REPORT | yes | `compute-src/gh-issue-6379.txt` |
| S9 | colabtools issue #6392 fallback to L4/T4 (2026-12-04) | https://github.com/googlecolab/colabtools/issues/6392 | USER-REPORT | yes | `compute-src/gh-issue-6392.txt` |
| S10 | Cloud TPU: TPU v6e | https://docs.cloud.google.com/tpu/docs/v6e (last updated 2026-12-03 UTC) | OFFICIAL | yes | `compute-src/tpu-v6e.txt` |
| S11 | Cloud TPU: Introduction to Cloud TPU | https://docs.cloud.google.com/tpu/docs/intro-to-tpu (last updated 2026-12-03 UTC) | OFFICIAL | yes | `compute-src/tpu-intro.txt` |
| S12 | Cloud TPU: TPU architecture | https://docs.cloud.google.com/tpu/docs/system-architecture-tpu-vm (last updated 2026-12-03 UTC) | OFFICIAL | yes | `compute-src/tpu-system-arch.txt` |
| S13 | Cloud TPU: PyTorch on Cloud TPU (TorchTPU) | https://docs.cloud.google.com/tpu/docs/pytorch-on-tpu | OFFICIAL | yes | `compute-src/tpu-pytorch-on-tpu.txt` |
| S14 | Cloud TPU: Run a calculation using PyTorch (PyTorch/XLA, deprecated banner) | https://docs.cloud.google.com/tpu/docs/run-calculation-pytorch | OFFICIAL | yes | `compute-src/tpu-pytorch.txt` |
| S15 | Cloud TPU: Run a calculation using JAX | https://docs.cloud.google.com/tpu/docs/run-calculation-jax | OFFICIAL | yes | `compute-src/tpu-jax.txt` |
| S16 | Cloud TPU: JAX AI stack | https://docs.cloud.google.com/tpu/docs/jax-ai-stack | OFFICIAL | yes | `compute-src/tpu-jax-ai-stack.txt` |
| S17 | Cloud TPU release notes | https://docs.cloud.google.com/tpu/docs/release-notes | OFFICIAL | yes | `compute-src/tpu-release-notes.txt` |
| S18 | Cloud TPU pricing | https://cloud.google.com/tpu/pricing | OFFICIAL | yes (no date on page) | `compute-src/tpu-v6e-pricing.txt` |
| S19 | Cloud TPU: supported software versions | https://docs.cloud.google.com/tpu/docs/supported-tpu-versions | OFFICIAL | yes | `compute-src/tpu-supported-versions.txt` |
| S20 | Compute Engine: accelerator-optimized machines (G4 section, H100 row) | https://docs.cloud.google.com/compute/docs/accelerator-optimized-machines | OFFICIAL (Compute Engine, **not Colab**) | yes | `compute-src/gce-accel.txt` |
| S21 | Compute Engine: GPU machine types | https://docs.cloud.google.com/compute/docs/gpus | OFFICIAL (Compute Engine, not Colab) | yes (fetched; G4 numbers taken from S20) | `compute-src/gce-gpus.txt` |
| S22 | Google Developers Blog: TorchTPU (2026-04-07) | https://developers.googleblog.com/en/torchtpu-running-pytorch-natively-on-tpus-at-google-scale/ | OFFICIAL | yes | `compute-src/torchtpu-gblog.txt` |
| S23 | `google-pytorch/torch_tpu` README | https://github.com/google-pytorch/torch_tpu | OFFICIAL-REPO | yes | `compute-src/torchtpu-readme.md` |
| S24 | PyTorch/XLA README (deprecation banner) | https://github.com/pytorch/xla | OFFICIAL-REPO | yes | `compute-src/pytorch-xla-readme.md` |
| S25 | PyTorch blog "Introducing TorchTPU" | https://pytorch.org/blog/introducing-torchtpu/ | OFFICIAL | fetched (75 KB text); **not quoted** below, only S13/S22/S23 used | `compute-src/torchtpu-pytorch-blog.txt` |
| S26 | JAX docs: Just-in-time compilation | https://docs.jax.dev/en/latest/jit-compilation.html | OFFICIAL | yes | `compute-src/jax-jit.txt` |
| S27 | JAX docs: Common gotchas / sharp bits | https://docs.jax.dev/en/latest/notebooks/Common_Gotchas_in_JAX.html | OFFICIAL | yes | `compute-src/jax-sharp-bits.txt` |
| S28 | JAX docs: Installation | https://docs.jax.dev/en/latest/installation.html | OFFICIAL | yes | `compute-src/jax-installation.txt` |
| S29 | JAX docs: Key concepts | https://docs.jax.dev/en/latest/key-concepts.html | OFFICIAL | fetched, not quoted | `compute-src/jax-key-concepts.txt` |
| S30 | "How to Scale Your Model", Part 2 "All About TPUs" (Google DeepMind, published Feb 4 2025, page updated to TPU7x) | https://jax-ml.github.io/scaling-book/tpus/ | OFFICIAL (DeepMind-authored book) | yes | `compute-src/scaling-book.txt` |
| S31 | Hugging Face Hub: upload guide | https://huggingface.co/docs/huggingface_hub/guides/upload | OFFICIAL | yes | `compute-src/hf-upload.txt` |
| S32 | Hugging Face Hub: download guide | https://huggingface.co/docs/huggingface_hub/guides/download | OFFICIAL | yes | `compute-src/hf-download.txt` |
| S33 | Hugging Face Hub: CLI guide | https://huggingface.co/docs/huggingface_hub/guides/cli | OFFICIAL | yes | `compute-src/hf-cli.txt` |
| S34 | colabtools README | https://github.com/googlecolab/colabtools | OFFICIAL-REPO | yes, trivial (1.3 KB) | `compute-src/colabtools-readme.md` |
| - | Third-party search snippets about CU rates (flaviocopes.com, fastero.com, aliteq.com, medium.com, ...) | listed in WebSearch output, **never opened** | third party | **no** | not used for any claim |
| - | YouTube/video for JAX/TPU | none located and transcribed | - | **no** | see MISSING.md |

---

## 2. Extracts by source

### S1 Colab FAQ (https://research.google.com/colaboratory/faq.html)

Resource limits are not published; hardware varies.

> "Colab resources are not guaranteed and not unlimited, and usage limits sometimes fluctuate." [[colab-faq.txt]]

> "This means that overall usage limits as well as idle timeout periods, maximum VM lifetime, GPU types available, and other factors vary over time. Colab does not publish these limits, in part because they can vary over time." [[colab-faq.txt]]

> "The types of GPUs and TPUs that are available in Colab vary over time." [[colab-faq.txt]]

> "You can access premium GPUs subject to availability by purchasing one of our paid plans" [[colab-faq.txt]]

Establishes: no chapter may promise a specific GPU; the FAQ names no G4, H100 or v6e at all.

Session length and idle behaviour (FAQ section "How long can notebooks run in Colab?").

> "Colab prioritizes interactive compute. Runtimes will time out if you are idle." [[colab-faq.txt]]

> "In the version of Colab that is free of charge notebooks can run for at most 12 hours, depending on availability and your usage patterns." [[colab-faq.txt]]

> "Colab Pro+ supports continuous code execution for up to 24 hours if you have sufficient compute units. Idle timeouts only apply if code execution terminates." [[colab-faq.txt]]

> "You can expect to experience backend termination if you exhaust your available compute units on a Pro, Pro+, or Pay As You Go plan." [[colab-faq.txt]]

> "Virtual machines are deleted when idle for a while, and have a maximum lifetime enforced by the Colab service." [[colab-faq.txt]]

Establishes: hard 12 h cap (24 h on Pro+ with units and running code); VM state is not durable, so checkpoint off-VM.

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

Establishes: a "serve a model as SaaS from Colab" lab is against the stated policy for web-service offerings on all managed runtimes; an in-notebook client calling a server process inside the same VM is the safe pattern. Writers should test the engine from a notebook cell, not expose a public endpoint.

Drive behaviour (FAQ "Using Colab").

> "Avoid making many small I/O reads, instead opting to copy data from Drive to the Colab VM in an archive format (e.g. .zip or.tar.gz files) and unarchive the data locally on the VM instead of in the mounted Drive directory." [[colab-faq.txt]]

> "Avoid storing thousands of items in the top-level "My Drive" folder: storing more than approximately ten thousand items in the root directory can cause mounting to fail." [[colab-faq.txt]]

> "If you attempt to move files from one folder to another via Colab and your operation is interrupted, you may lose all of the data in transit." [[colab-faq.txt]]

> "Note that purchasing more space on Drive will not increase the amount of disk available on Colab VMs. Subscribing to Colab Pro will." [[colab-faq.txt]]

> "Colab notebooks are stored in Google Drive, or can be loaded from GitHub." [[colab-faq.txt]]

Establishes: Drive is for notebooks and checkpoints, not for many small files; copy archives to local VM disk.

### S2 Colab release notes (md view; newest entry 2025-08-27)

> "Launched Colab's fastest deep learning accelerator: v6e-1 (Trillium) TPUs!! 2x the high bandwidth memory as v5e-1 (32GB) and a whopping peak rating of 918 BF16 TFLOPS (nearly 3x A100)!️ Try them out with JAX \& Flax in our [example notebook](https://colab.sandbox.google.com/notebooks/jax_tpu_v6e1.ipynb)" [[colab-relnotes.md]] (entry dated 2025-05-12)

Establishes: Colab's v6e runtime is "v6e-1": one chip, 32 GB HBM, 918 BF16 TFLOPS. (The note says "2x the HBM as v5e-1 (32GB)": the parenthesis is ambiguous but S10 confirms 32 GB per v6e chip.)

> "Pro+ Subscriptions give 600 CCUs now: <https://x.com/GoogleColab/status/1913312272967209357>" [[colab-relnotes.md]] (entry dated 2025-05-12)

Establishes: a dated data point (May 2025) that Pro+ gave 600 CCUs. Later numbers (Google AI Ultra 1,000/2,000/2,500 CU) appear only in user reports (S9 and search snippets), not in an official page I could read.

> "TPU v5e-1 Runtimes are now available for selection ([tweet](https://x.com/GoogleColab/status/1869458629230993619))." [[colab-relnotes.md]] (2025-01-13 entry)

> "GPU prices were decreased ([tweet](https://x.com/GoogleColab/status/1869458629230993619))." [[colab-relnotes.md]] (2025-01-13 entry)

> "TPU memory usage and utilization can now be checked with !tpu-info" [[colab-relnotes.md]] (2024-08-20 entry)

Establishes: `!tpu-info` is the Colab-documented device check for TPU runtimes.

> "L4 runtime is now available for paid users" [[colab-relnotes.md]] (2024-04-15 entry)

> "Julia language runtimes available with GPU and TPU support" [[colab-relnotes.md]]

> "Python runtimes upgraded to Python 3.12." [[colab-relnotes.md]] (2025-08-27 entry)

Establishes: G4 and H100 launches are NOT in the official release notes as fetched (the notes end 2025-08-27).

### S3 Colab runtime versions (https://research.google.com/colaboratory/runtime-version-faq.html)

> "Currently, past runtime versions are available for 1 year after their release." [[colab-runtime-faq.txt]]

> "2026.10 Ubuntu 24.04.5 LTS Python 3.13.18 numpy 2.1.3 PyTorch 2.11.0 Jax 0.11.1 TensorFlow 2.21.0 (not included in TPU runtimes)" [[colab-runtime-faq.txt]]

> "2026.07 Ubuntu 22.04.5 LTS Python 3.12.13 numpy 2.0.2 PyTorch 2.11.0 Jax 0.7.2" [[colab-runtime-faq.txt]]

> "Generally, we recommend using the latest runtime version, which all notebooks are configured to do by default, and adding code to your notebook to install specific versions of libraries that you need." [[colab-runtime-faq.txt]]

> "It can take 2-3 minutes to connect to a past runtime version, instead of the few seconds it takes to connect to a default runtime." [[colab-runtime-faq.txt]]

Establishes: the page lists versions "available to pin to", the newest being 2026.10 (the current default may be newer; page does not say which is the default). Labs should pin exact library versions in the first cell. Python 3.13 / JAX 0.11.1 vs earlier Python 3.12 / JAX 0.7.2 means notebook code must tolerate both.

### S6 Colab CLI (official `googlecolab` org)

> "Spin up CPU, GPU (T4, L4, G4, H100, A100), or TPU (v5e1, v6e1) runtimes in seconds." [[colab-cli-README.md]]

> "`colab new [-s NAME] [--gpu GPU] [--tpu TPU] [--high-mem]` | Allocate a new CPU, GPU, or TPU VM runtime (optionally high-RAM)" [[colab-cli-README.md]]

> "`colab usage` | Show account compute-unit usage rate and balance" [[colab-cli-README.md]]

> "Single-shape runtimes (G4, L4, H100, v5e1, v6e1) ignore this flag." [[colab-cli-README.md]]

> "Requires Colab Pro or Pro+ entitlement for supported accelerators (CPU, T4, A100, etc.)." [[colab-cli-README.md]]

> "**Output**: `Current balance: … compute units`, `Usage rate: {rate}/hr`" [[colab-cli-04_automation_and_utility.md]]

Establishes: the in-product way to read your actual CU burn rate is `colab usage` (or the CU readout in the notebook UI); G4, H100 and v6e1 each come in exactly one machine shape (no high-RAM option).

The CLI's design doc describes accelerators (note the G4 description disagrees with Compute Engine, see Not confirmed):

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

Establishes: as of Aug 2026 (official-looking comment) H100 and G4 were gated to Pro+; one user in Sep 2026 still saw both greyed out on Pro. The "G4(RTX Pro 6000)" parenthetical is the only Colab-side statement of what G4 is.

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

Establishes: PyTorch-on-TPU is now TorchTPU, not PyTorch/XLA. Any older tutorial using `torch_xla`/`xm.xla_device()` is obsolete. The page does not say whether Colab's TPU runtime preinstalls torch_tpu.

### S14 + S24 PyTorch/XLA deprecation

> "Deprecated: This page applies to PyTorch/XLA, which is deprecated and replaced by TorchTPU. The PyTorch/XLA repo will be archived on November 15, 2026. Start new PyTorch workloads with TorchTPU and migrate existing PyTorch/XLA workloads to TorchTPU." [[tpu-pytorch.txt]]

> "**Deprecated:** This project is deprecated and" [[pytorch-xla-readme.md]]

> "Note: Builds are available for Python 3.8 to 3.11; please use one of the supported versions." [[pytorch-xla-readme.md]]

Establishes: today (2026-12-10) the PyTorch/XLA repo is past its stated archive date. Do not teach it.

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

Establishes: README's own notebook instructions point to a TPU VM on Compute Engine, not to Colab; no statement that Colab's v6e-1 supports torch_tpu.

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

Establishes: reference point for "what does one v6e chip-hour cost on Google Cloud": $2.70 on demand in us-east1. Useful for comparing against Colab CU spending; the CU-to-dollar conversion is not in any retrieved source.

### S20 Compute Engine G4 (GCE, not Colab)

> "The G4 machine series uses the AMD EPYC Turin CPU platform and features NVIDIA RTX PRO 6000 Blackwell Server Edition GPUs." [[gce-accel.txt]]

> "G4 instances automatically attach NVIDIA RTX PRO 6000 Blackwell Server Edition GPUs, which offer 96 GB GPU memory per GPU." [[gce-accel.txt]]

> "NVIDIA RTX PRO 6000 | G4 | Blackwell | 96 GB GDDR7 (1.597 TBps) | 1/8, 1/4, 1/2, 1, 2, 4, 8 | 200 Gbps | Up to 3,000 GiB | PCIe Gen 5" [[gce-accel.txt]]

> "NVIDIA H100 | A3 Mega, High, Edge | Hopper | 80 GB HBM3 (3.35 TBps) | 1, 2, 4, 8 | Up to 1,000 Gbps" [[gce-accel.txt]]

> "the NVIDIA RTX PRO 6000 GPU includes 24,064 CUDA cores, 752 5th-gen Tensor cores, and 188 4th-gen RT cores." [[gce-accel.txt]]

> "5th-Generation Tensor Cores: these cores introduce support for FP4 precision" [[gce-accel.txt]]

> "The G4 machine series also provide a low-cost solution for performing single host inference and model tuning compared with A series machine types." [[gce-accel.txt]]

Establishes: the Colab "G4" name matches Compute Engine's G4 series (RTX PRO 6000 Blackwell, 96 GB GDDR7, 1.597 TB/s) per the S7 parenthetical "G4(RTX Pro 6000)"; H100 is 80 GB HBM3 at 3.35 TB/s. These are GCE specs; Colab's own page does not restate them.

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

---

## 3. Concept list (by prerequisite) with supporting extracts and best learning source

1. **Accelerator vs CPU (why GPUs/TPUs exist).** Extracts: S12 "How a CPU works / How a GPU works / How a TPU works"; S11 CPU/GPU/TPU guidance lists. Learn from: S12 (read in full, it is short), then S30 Part 2.
2. **Memory is the constraint: HBM/VRAM vs host RAM vs disk.** Extracts: S10 (32 GB HBM per chip, 31.25 GiB usable, 1638 GB/s), S20 (96 GB GDDR7 1.597 TB/s for G4; 80 GB HBM3 3.35 TB/s for H100), S30 PCIe note, S1 "memory refers to system memory". Learn from: S30 Part 2.
3. **Decode is bandwidth-bound: time per token >= weight bytes / HBM bandwidth.** Extracts: S30 question 1 (7.8 ms example), S10/S20 bandwidth figures. Reader can compute it on paper for G4 vs H100 vs v6e-1. Learn from: S30 "All About TPUs" (Part 1 "Intro to Rooflines" is its prerequisite; I opened Part 2 only).
4. **Precision formats (bf16, int8, fp8/fp4) as hardware features.** Extracts: S12 (MXU takes bf16, accumulates fp32; int8 on v5e/v6e; FP8 on v5p/TPU7x), S10 (918 TFLOPs bf16 vs 1836 TOPs int8), S20 (5th-gen tensor cores introduce FP4), S15 (default bf16 with fp32 accumulation on TPU). Note H100 FP8 and Blackwell FP4 support are **not quoted from NVIDIA** here. Learn from: S30.
5. **Compilation model: eager (GPU PyTorch) vs traced/compiled (XLA).** Extracts: S11 XLA paragraph, S26 jit caching, S27 pure functions and static shapes, S13 eager-by-default TorchTPU. Learn from: JAX docs S26, S27 (hands-on on laptop CPU).
6. **Static shapes, padding, recompilation, compile time.** Extracts: S11 (shapes, padding, dimensions multiple of 128 / 8), S15 padding note, S26 static_argnums, S27 dynamic shapes, S22 (head_dim 64 vs 128/256; dynamic sequence length recompiles). Learn from: S27 then S11.
7. **Colab runtime tiers, plans, compute units, limits.** Extracts: S1, S2, S6, S7, S8, S9. Learn from: S1 (official) and `colab usage`.
8. **TPU v6e hardware and topology (v6e-1 vs v6e-8 vs pods).** Extracts: S10, S12, S30. Learn from: S10 then S30 Part 2.
9. **Software stack on TPU: JAX+XLA (native), TorchTPU (new), PyTorch/XLA (deprecated).** Extracts: S13, S14, S22, S23, S24, S16, S28. Learn from: S16 for JAX stack; S13 + S23 README for TorchTPU.
10. **Custom kernels (Pallas, megakernels) as the escape hatch from the compiler.** Extracts: S16 megakernel and Pallas, S13 "custom Pallas kernels". Learn from: S16 (concept only; no kernel tutorial was retrieved).
11. **Moving work: Drive, HF Hub, checkpoints, surviving disconnects.** Extracts: S1 (Drive quotas, 12/24 h limits), S31, S32, S33, S6 (`colab run`, `colab download`, `colab drivemount`). Learn from: S31 and S6 README.

Videos: no video or transcript was retrieved for this track (see MISSING.md). The best learn-from sources found are the Scaling Book (S30) and JAX docs (S26/S27), both text.

---

## 4. Lab ideas grounded in retrieved text

Hardware tags: "laptop CPU", "Colab G4", "Colab H100", "Colab TPU v6e". Commands are copied from the sources above.

**Lab C0, Device check (tier: laptop CPU, then any Colab runtime).**
`python3 -c "import jax; print(jax.devices())"` (S28) on the laptop after `pip install -U jax` (S28). On a Colab TPU runtime run `!tpu-info` (S2, 2024-08-20 entry) and `jax.devices()`. On a Colab GPU runtime the notebook cell should assert the GPU name and memory (no source gives the command; use `torch.cuda.get_device_name(0)`, which appears in the CLI README shebang example: `print("Device Name:", torch.cuda.get_device_name(0))` [[colab-cli-README.md]]). Reason for the assert: S9 reports silent fallback to L4/T4.

**Lab C1, Compile cost and static shapes (tier: laptop CPU; repeat on Colab TPU v6e).**
JAX only. `jax.jit` a small matmul; time first vs second call (S26 caching); change input shape and show recompilation; use `static_argnums` (S26); show the `jnp.nansum` boolean-mask failure and the `jnp.where` fix (S27). Then on v6e-1 compare a matmul with dimension 100 vs 128 vs 256 to see padding (S11, S12). Expected result is the writer's to measure; no source gives a benchmark number for this.

**Lab C2, Bandwidth-bound decode arithmetic (tier: laptop CPU, pure Python).**
Compute weight-bytes / HBM-bandwidth for a given model size on G4 (1.597 TB/s, S20), H100 (3.35 TB/s, S20), v6e chip (1638 GB/s, S10); follow the worked example in S30 (7.8 ms for 200B bf16 over 32 v6e chips). Then compare with measured tokens/s from the serving lab. Limit: the numbers are peak spec, not measured.

**Lab C3, Train a tiny GPT in JAX on TPU v6e (tier: Colab TPU v6e; prototype on laptop CPU).**
Use Flax/Optax from the JAX AI stack (S16). Install per S15/S28: `pip install -U "jax[tpu]"` is for Cloud TPU VMs; on Colab the runtime preinstalls JAX (S3 lists "Jax 0.11.1" in 2026.10; TensorFlow is "not included in TPU runtimes"). Keep sequence length and batch fixed (S11, S27). Pin runtime version via Runtime > Change runtime type (S3).
Caveat: the Colab-supplied v6e example notebook `https://colab.sandbox.google.com/notebooks/jax_tpu_v6e1.ipynb` (named in S2) could not be fetched by curl (404 on the raw GitHub path I guessed); the writer or owner should open it in Colab.

**Lab C4, TorchTPU hello (tier: Colab TPU v6e, only if the runtime has or can install it).**
`pip install torch_tpu` then the `device = torch.device("tpu")` snippet from S13. Marked unverified for Colab: S23 says notebooks need "a TPU VM, a v6e GCE instance is easiest", and no retrieved source states that Colab v6e-1 supports it. Treat as an experiment; fall back to JAX (C3).

**Lab C5, Quantize / evaluate a model (tier: Colab G4 preferred; H100 only if the measurement needs it; laptop CPU for models <= 3B).**
G4's 96 GB (S20) holds a 70B-parameter model's weights only in about 4-bit form; that arithmetic is the reader's exercise (70e9 x 0.5 B = 35 GB), not a retrieved claim. Use `colab run --gpu G4 quantize.py` then `colab download` (S6) so the VM is released automatically; check burn rate with `colab usage` (S6). Upload the quantized result with `hf upload <user>/<repo> ./out .` (S31).

**Lab C6, Serve with a parallel engine (tier: Colab G4 or H100).**
Run the engine inside the notebook and talk to it from a client cell; do not expose a public URL (S1 prohibits "file hosting, media serving, or other web service offerings not related to interactive compute"; also "bypassing the notebook UI to interact primarily via a web UI"). vLLM-on-GPU commands belong to the serving track; for TPU, S13 names vLLM-TorchTPU and vLLM-JAX but gives no Colab-ready command.

**Lab C7, Survive a disconnect (tier: laptop CPU to Colab G4, any).**
Write checkpoints every N steps to local VM disk, sync to HF Hub with `hf upload` (resumable, S31) or to Drive via `from google.colab import drive` (the exact import is not in a retrieved passage; the CLI equivalent is `colab drivemount`, S6). On reconnect, `snapshot_download` (S32) the last checkpoint and resume. Remember the 12 h / 24 h caps (S1) and that Drive is slow with many small files (S1).

**Lab C8, Drive the Colab from the laptop terminal (tier: laptop CPU controlling Colab).**
`uv tool install google-colab-cli`, `colab new -s trainer --gpu A100` (S6; swap `G4`, `H100`, or `--tpu v6e1`), `colab install -s trainer torch transformers`, `colab exec -s trainer -f train.py`, `colab download -s trainer checkpoints/model.bin ./model.bin`, `colab stop -s trainer` (all S6 README). Linux/macOS only (S6).

Decision guide (table; every row is the writer's synthesis from the extracts above, not a quote):

| Handbook lab | Cheapest tier that teaches the point | Why (source) |
|---|---|---|
| Train a small GPT (<= ~50M params, short context) | laptop CPU for correctness; Colab G4 for a real run | S1 advice to avoid GPU unless needed; G4 96 GB (S20) is far more than a small GPT needs, so no reason to pay H100 rates |
| Same GPT in JAX, TPU concepts | Colab TPU v6e | v6e-1 = 1 chip, 32 GB (S2, S10); JAX is the native stack (S16) |
| Quantize a model to ~12-15 GB | Colab G4 (96 GB VRAM, S20) | Needs the full model in memory during calibration; H100 only if the 80 GB HBM3 bandwidth matters (S20); note G4 and H100 were gated to Pro+ (S7) |
| Serve with a parallel engine | Colab G4 / H100 | engine must keep weights plus KV cache on-device; H100 has 2.1x the memory bandwidth of G4 by S20 numbers (3.35 / 1.597 TB/s) |
| Megakernel / PTX inference engineering | NVIDIA GPU runtime (G4 or H100); not TPU | S16 defines megakernel for CUDA; TPU analogue is Pallas |
| Anything needing `bfloat16`-only or FP8/FP4 | not T4/L4 | S9 reports bf16 fails on T4; S20 says FP4 appears with 5th-gen tensor cores |

---

## 5. Not confirmed

- **Compute-unit price per hour for G4, H100, v6e-1 from an official source.** None. S1 says limits are not published; S4 (the pricing page) returned no content to a non-browser fetch. Only user reports: G4 about 8 to 11.2 CU/h (S8, Nov-Dec 2026), A100 13.1 CU/h (S8). **No H100 or v6e-1 rate in any retrieved source.** Third-party search snippets claimed H100 about 18 CU/h and others; I did not open those pages, so they are not used.
- **How many CUs each plan gives today** (Pro, Pro+, Pay As You Go, Google AI Pro/Ultra). Only the dated 2025-05-12 statement "Pro+ Subscriptions give 600 CCUs now" (S2). User posts in S9 mention "2500 Colab compute units" for Ultra and S7 mentions "100 credits" for Pro; not official, not used.
- **Dollar price of a CU or of a plan.** Not retrieved.
- **Whether G4 runs on Pro today.** S7 says Pro+ only "for the time being" (Aug 2026), "looking to bring back G4 to Pro users"; a user reported G4 back after upgrade (Aug 11) and another reported still greyed out on Pro (Sep 8). Current state unknown.
- **Colab-side confirmation of G4 hardware (RTX PRO 6000, 96 GB).** Colab docs do not state it. S7's "G4(RTX Pro 6000)" plus S20 (Compute Engine G4) support it, but the Colab CLI design doc (S6) calls G4 "NVIDIA G4 (entry-level datacenter GPU)", which contradicts that description. The writer should say "G4 (reported as RTX PRO 6000, 96 GB)" and tell the reader to print `nvidia-smi`.
- **H100 memory on Colab** (80 GB HBM3 per S20 is for Compute Engine; Colab may expose the same card, unverified), **Colab host RAM and disk for G4, H100, v6e-1.** Not stated anywhere retrieved (S10's 176 GB for a Cloud 1-chip v6e VM is Compute Engine, not Colab).
- **Whether the Colab v6e-1 runtime preinstalls or supports TorchTPU, `torch_xla`, or `jax[tpu]` of which version.** S3 lists JAX versions and says TensorFlow is "not included in TPU runtimes"; nothing on PyTorch for TPU runtimes.
- **Official Colab release notes for G4, H100 and Google AI-plan CUs.** S2 stops at 2025-08-27; the G4/H100 availability changes of 2026 are only in the issue tracker.
- **The JAX v6e Colab notebook** (`jax_tpu_v6e1.ipynb`): named in S2 but not retrieved.
- **"What runs well and what does not" on TPU with benchmark numbers.** Only qualitative guidance (S11, S22). The Google blog's "50% to 100+%" Fused-vs-Strict figure (S22) is a vendor claim with no methodology in the retrieved text. No retrieved source gives measured tokens/s or MFU for v6e-1 in Colab.
- **Idle timeout length in minutes** and **maximum lifetime for paid tiers other than Pro+ 24 h**: S1 gives only the 12 h and 24 h caps and says the rest is unpublished.
- **Colab background execution details** ("on higher plans, additional capabilities such as background execution", S1): no further text retrieved.
- **NVIDIA primary documents** (H100 / Blackwell specs and FP8/FP4 support) were not fetched; hardware figures for GPUs come only from the Compute Engine docs (S20).
- **Videos / transcripts** for JAX, TPU, XLA: none retrieved.

---

## 6. Extra extracts added by the chapter writer (2026-12-10)

All quotes verbatim from the local copy named in brackets (line breaks in the source joined with a space).

### S12b TPU architecture, "How a CPU / GPU / TPU works" ([[compute-src/tpu-system-arch.txt]], lines 270-330)

> "A CPU is a general-purpose processor based on the von Neumann architecture."

> "A CPU loads values from memory, performs a calculation on the values and stores the result back in memory for every calculation. Memory access is slow when compared to the calculation speed and can limit the total throughput of CPUs. This is often referred to as the Von Neumann bottleneck."

> "To gain higher throughput, GPUs contain thousands of Arithmetic Logic Units (ALUs) in a single processor. A modern GPU usually contains between 2,500–5,000 ALUs."

> "But, the GPU is still a general-purpose processor that has to support many different applications and software."

> "Google designed Cloud TPUs as a matrix processor specialized for neural network workloads. TPUs can't run word processors, control rocket engines, or execute bank transactions, but they can handle massive matrix operations used in neural networks at fast speeds."

> "TPUs contain thousands of multiply-accumulators that are directly connected to each other to form a large physical matrix. This is called a systolic array architecture."

> "To perform the matrix operations, the TPU loads the parameters from HBM into the Matrix Multiplication Unit (MXU)."

> "No memory access is required during the matrix multiplication process."
