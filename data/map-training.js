/* Knowledge map, chapter list and review prompts for the "training" track.
 * Rules and field reference: CONTRACT.md, section "Registering chapters, map nodes and review prompts".
 * Every fact in a summary or a prompt is stated, with its citation, in the chapter that places it.
 */
window.HANDBOOK.register({
  track: 'training',

  chapters: [
    { path: 'chapters/training/01-what-a-training-run-is.html', title: 'What a training run is', minutes: 25 },
    { path: 'chapters/training/02-data-and-tokenizers.html', title: 'Data and tokenizers', minutes: 25 },
    { path: 'chapters/training/03-optimizers-and-schedules.html', title: 'Optimizers and schedules', minutes: 40 },
    { path: 'chapters/training/04-precision-and-speed.html', title: 'Cheaper arithmetic: precision and speed', minutes: 30 },
    { path: 'chapters/training/05-scaling-laws.html', title: 'Scaling laws: how big, how long', minutes: 25 },
    { path: 'chapters/training/06-the-speedrun.html', title: 'The speedrun: 45 minutes to 40 seconds', minutes: 40 },
    { path: 'chapters/training/07-memory-instead-of-compute.html', title: 'Parameters that cost no compute', minutes: 40 },
    { path: 'chapters/training/08-from-base-model-to-assistant.html', title: 'After pretraining: fine-tuning, LoRA, distillation, RL', minutes: 35 },
    { path: 'chapters/training/09-measuring-models.html', title: 'Measuring models: ARC Prize 2026 and the Intelligence Index', minutes: 35 }
  ],

  nodes: [
    // ---- chapter 1 ----
    {
      id: 'training.training-run',
      title: 'The training run',
      track: 'training',
      summary: 'One loop repeated tens of thousands of times: take a batch of token sequences, measure the next-token loss, step the weights against the gradient. Its size is counted in tokens seen, not in passes over the data.',
      prereqs: ['foundations.language-model', 'foundations.cross-entropy', 'foundations.gradient-descent'],
      chapter: 'chapters/training/01-what-a-training-run-is.html#loop',
      videos: [
        { title: "Let's reproduce GPT-2 (124M)", url: 'https://www.youtube.com/watch?v=l8pRSuU81PU', by: 'Andrej Karpathy', minutes: 241 },
        { title: 'Large Language Models explained briefly', url: 'https://www.youtube.com/watch?v=LPZh9BOjkQs', by: '3Blue1Brown', minutes: 8 }
      ],
      repos: [
        { name: 'karpathy/nanoGPT', url: 'https://github.com/karpathy/nanoGPT', note: 'train.py is one readable training loop; the README has a CPU command' },
        { name: 'karpathy/llm.c', url: 'https://github.com/karpathy/llm.c', note: 'the GPT-2 124M baseline of the speedrun; discussion #481 explains every flag' }
      ]
    },
    {
      id: 'training.held-out-loss',
      title: 'Held-out loss',
      track: 'training',
      summary: 'The loss on text the model never trained on. It is the number a run is judged by, because training loss also falls when the model merely memorizes its training text.',
      prereqs: ['training.training-run'],
      chapter: 'chapters/training/01-what-a-training-run-is.html#held-out',
      videos: [],
      repos: []
    },
    {
      id: 'training.compute-budget',
      title: 'The compute bill',
      track: 'training',
      summary: 'Training a transformer with N parameters on D tokens takes about 6·N·D floating-point operations. Wall-clock time is the number of steps times the time per step. Everything in this track attacks one of those factors.',
      prereqs: ['training.training-run', 'foundations.parameters-and-memory'],
      chapter: 'chapters/training/01-what-a-training-run-is.html#bill',
      videos: [],
      repos: []
    },

    // ---- chapter 2 ----
    {
      id: 'training.pretraining-data',
      title: 'Pretraining data',
      track: 'training',
      summary: 'The text a model is pretrained on: filtered web crawl measured in trillions of tokens. Its quality and size bound what the model can learn, whatever the architecture.',
      prereqs: ['training.training-run'],
      chapter: 'chapters/training/02-data-and-tokenizers.html#data',
      videos: [
        { title: 'Deep Dive into LLMs like ChatGPT', url: 'https://www.youtube.com/watch?v=7xTGNNLPyMI', by: 'Andrej Karpathy', minutes: 211 }
      ],
      repos: []
    },
    {
      id: 'training.vocabulary-size',
      title: 'Vocabulary size trade-off',
      track: 'training',
      summary: 'A larger BPE vocabulary means fewer tokens per byte of text and so less sequence to process, but more rows in the embedding table and the output layer. Vocabulary size is a training-cost decision.',
      prereqs: ['foundations.tokenization', 'foundations.embeddings', 'training.compute-budget'],
      chapter: 'chapters/training/02-data-and-tokenizers.html#vocabulary',
      videos: [
        { title: "Let's build the GPT Tokenizer", url: 'https://www.youtube.com/watch?v=zduSFxRajkE', by: 'Andrej Karpathy', minutes: 134 }
      ],
      repos: [
        { name: 'karpathy/minbpe', url: 'https://github.com/karpathy/minbpe', note: 'a minimal BPE tokenizer and exercise.md, a build-it-yourself progression' }
      ]
    },
    {
      id: 'training.batch-construction',
      title: 'Packing text into batches',
      track: 'training',
      summary: 'How a stream of documents becomes fixed-size training batches: where sequences start, how long they are, and how many tokens go into one step. These choices change both the loss and the time per step.',
      prereqs: ['training.training-run', 'foundations.tokenization'],
      chapter: 'chapters/training/02-data-and-tokenizers.html#batches',
      videos: [],
      repos: []
    },

    // ---- chapter 3 ----
    {
      id: 'training.momentum-and-adam',
      title: 'Momentum and Adam',
      track: 'training',
      summary: 'Momentum steps along a running average of recent gradients. Adam also divides each parameter\'s step by a running size of its gradient, so the step length is set by the learning rate and not by the gradient\'s scale.',
      prereqs: ['foundations.gradient-descent', 'training.training-run'],
      chapter: 'chapters/training/03-optimizers-and-schedules.html#adam',
      videos: [
        { title: "Let's reproduce GPT-2 (124M)", url: 'https://www.youtube.com/watch?v=l8pRSuU81PU', by: 'Andrej Karpathy', minutes: 241 }
      ],
      repos: []
    },
    {
      id: 'training.weight-decay',
      title: 'Weight decay (AdamW)',
      track: 'training',
      summary: 'At every step, shrink each weight matrix towards zero by a small fixed fraction, separately from the gradient step. A mild regularizer; whether it helps depends on the scale and length of the run.',
      prereqs: ['training.momentum-and-adam'],
      chapter: 'chapters/training/03-optimizers-and-schedules.html#schedule',
      videos: [],
      repos: []
    },
    {
      id: 'training.lr-schedule',
      title: 'Learning-rate schedule',
      track: 'training',
      summary: 'The learning rate is not constant: it ramps up over the first steps, stays high, then decays. The ramp lets a run use a peak rate that would wreck it from a cold start.',
      prereqs: ['training.momentum-and-adam'],
      chapter: 'chapters/training/03-optimizers-and-schedules.html#schedule',
      videos: [],
      repos: []
    },
    {
      id: 'training.muon',
      title: 'Muon: orthogonalized updates',
      track: 'training',
      summary: 'An optimizer for the 2D weight matrices of hidden layers. It replaces each matrix\'s momentum update by a nearly orthogonal matrix, computed with five Newton-Schulz iterations, so that rare directions move as far as dominant ones.',
      prereqs: ['training.momentum-and-adam', 'foundations.matrix-multiplication'],
      chapter: 'chapters/training/03-optimizers-and-schedules.html#muon',
      videos: [],
      repos: [
        { name: 'KellerJordan/modded-nanogpt', url: 'https://github.com/KellerJordan/modded-nanogpt', note: 'README section "Muon": the Newton-Schulz loop in eight lines' }
      ]
    },

    // ---- chapter 4 ----
    {
      id: 'training.mixed-precision',
      title: 'Mixed precision training',
      track: 'training',
      summary: 'Do the matrix arithmetic in 16-bit floats, keep what accumulates (the weights the optimizer updates, its running averages) in 32 bits. Roughly halves memory traffic and speeds up arithmetic without losing small updates.',
      prereqs: ['foundations.floating-point', 'training.training-run'],
      chapter: 'chapters/training/04-precision-and-speed.html#lost',
      videos: [
        { title: "Let's reproduce GPT-2 (124M)", url: 'https://www.youtube.com/watch?v=l8pRSuU81PU', by: 'Andrej Karpathy', minutes: 241 }
      ],
      repos: []
    },
    {
      id: 'training.fp8-training',
      title: 'FP8 training',
      track: 'training',
      summary: 'Matrix multiplications in 8-bit floats (formats E4M3 and E5M2). Used for parts of training at frontier scale and across the whole step in the fastest speedrun record; needs scaling factors and higher-precision accumulation around it.',
      prereqs: ['training.mixed-precision'],
      chapter: 'chapters/training/04-precision-and-speed.html#fp8',
      videos: [],
      repos: []
    },
    {
      id: 'training.throughput',
      title: 'Training throughput',
      track: 'training',
      summary: 'Time per step, once the arithmetic is fixed: compiled graphs, fused kernels that skip intermediate tensors, communication between GPUs overlapped with computation. The second factor of wall-clock time.',
      prereqs: ['training.compute-budget'],
      chapter: 'chapters/training/04-precision-and-speed.html#throughput',
      videos: [],
      repos: []
    },

    // ---- chapter 5 ----
    {
      id: 'training.power-law-scaling',
      title: 'Loss as a power law',
      track: 'training',
      summary: 'Held-out loss falls as a power of model size, data and compute: a straight line on log-log axes. Doubling the parameters cuts the loss by a few percent, reliably, over many orders of magnitude.',
      prereqs: ['training.held-out-loss', 'training.compute-budget'],
      chapter: 'chapters/training/05-scaling-laws.html#power-law',
      videos: [],
      repos: []
    },
    {
      id: 'training.compute-optimal',
      title: 'Compute-optimal training',
      track: 'training',
      summary: 'For a fixed compute budget there is a best split between model size and training tokens. The Chinchilla result: grow both in equal proportion, about 20 tokens per parameter by its own table.',
      prereqs: ['training.power-law-scaling'],
      chapter: 'chapters/training/05-scaling-laws.html#split',
      videos: [],
      repos: []
    },

    // ---- chapter 6 ----
    {
      id: 'training.speedrun',
      title: 'The NanoGPT speedrun',
      track: 'training',
      summary: 'A public contest with everything fixed except the method: reach 3.28 validation loss on FineWeb with 8 H100 GPUs as fast as possible. 92 records took it from 45 minutes to 40 seconds, each one a documented change.',
      prereqs: ['training.held-out-loss', 'training.muon', 'training.fp8-training', 'training.throughput'],
      chapter: 'chapters/training/06-the-speedrun.html#rules',
      videos: [],
      repos: [
        { name: 'KellerJordan/modded-nanogpt', url: 'https://github.com/KellerJordan/modded-nanogpt', note: 'README: record table and rules. records/track_1_short/<date>_<name>/README.md: what each record changed' }
      ]
    },
    {
      id: 'training.architecture-tweaks',
      title: 'Modern transformer tweaks',
      track: 'training',
      summary: 'Small changes to the GPT-2 block that the speedrun measured one at a time: rotary positions, zero-initialized projections, extra skip paths, value embeddings, bounded logits, windowed attention. Most cut the number of steps needed.',
      prereqs: ['foundations.transformer-block', 'foundations.residual-connections', 'foundations.positional-encoding', 'training.speedrun'],
      chapter: 'chapters/training/06-the-speedrun.html#fewer-steps',
      videos: [],
      repos: []
    },
    {
      id: 'training.seed-noise',
      title: 'Seed noise and significance',
      track: 'training',
      summary: 'Two runs of identical code end at different losses because of the random seed. An improvement smaller than that spread is not shown by one run; it takes repeated runs and a test on the mean.',
      prereqs: ['training.held-out-loss', 'foundations.probability'],
      chapter: 'chapters/training/06-the-speedrun.html#noise',
      videos: [],
      repos: []
    },

    // ---- chapter 7 ----
    {
      id: 'training.total-vs-active',
      title: 'Total vs active parameters',
      track: 'training',
      summary: 'Total parameters are what must be stored; active parameters are what one token is multiplied through. Compute follows the active count. Efficient architectures grow the first while holding the second.',
      prereqs: ['foundations.parameters-and-memory', 'foundations.embeddings', 'training.compute-budget'],
      chapter: 'chapters/training/07-memory-instead-of-compute.html#two-counts',
      videos: [],
      repos: []
    },
    {
      id: 'training.mixture-of-experts',
      title: 'Mixture of experts',
      track: 'training',
      summary: 'Replace one feed-forward block by many, and let a small learned router send each token through only a few of them. Most of the layer\'s parameters sit idle for any given token.',
      prereqs: ['training.total-vs-active', 'foundations.transformer-block'],
      chapter: 'chapters/training/07-memory-instead-of-compute.html#moe',
      videos: [],
      repos: []
    },
    {
      id: 'training.ngram-memory',
      title: 'Hashed n-gram memory (Engram)',
      track: 'training',
      summary: 'A very large embedding table addressed by a hash of the last two or three token ids, added into the residual stream. A lookup instead of a computation: billions of parameters, a few rows read per token, and the table can live in host RAM.',
      prereqs: ['training.total-vs-active', 'foundations.embeddings', 'foundations.residual-connections'],
      chapter: 'chapters/training/07-memory-instead-of-compute.html#engram',
      videos: [],
      repos: [
        { name: 'deepseek-ai/Engram', url: 'https://github.com/deepseek-ai/Engram', note: 'Engram_paper.pdf, and engram_demo_v1.py: the hashing and lookup data flow with the rest of the model mocked' },
        { name: 'KellerJordan/modded-nanogpt', url: 'https://github.com/KellerJordan/modded-nanogpt', note: 'records/track_1_short/2026-01-19_BigramHashEmbedding/README.md: the same idea in five lines' }
      ]
    },
    {
      id: 'training.looped-and-hybrid',
      title: 'Looped and hybrid stacks',
      track: 'training',
      summary: 'Two other ways to spend less per unit of capability: apply the same layers several times (more computation, no new parameters), or replace most attention layers by cheaper recurrent ones and keep full attention in a few.',
      prereqs: ['foundations.transformer-block', 'foundations.attention', 'training.total-vs-active'],
      chapter: 'chapters/training/07-memory-instead-of-compute.html#loops',
      videos: [],
      repos: [
        { name: 'mvakde/mdlARC', url: 'https://github.com/mvakde/mdlARC', note: 'README quick start: an 8.4M-parameter looped transformer trained from scratch on ARC puzzles' }
      ]
    },

    // ---- chapter 8 ----
    {
      id: 'training.fine-tuning',
      title: 'Fine-tuning and post-training',
      track: 'training',
      summary: 'Continuing to train a pretrained model on a small, chosen dataset with a small learning rate. It turns a text continuer into an assistant, for a tiny fraction of the pretraining compute.',
      prereqs: ['training.training-run', 'training.pretraining-data'],
      chapter: 'chapters/training/08-from-base-model-to-assistant.html#fine-tuning',
      videos: [
        { title: 'Deep Dive into LLMs like ChatGPT', url: 'https://www.youtube.com/watch?v=7xTGNNLPyMI', by: 'Andrej Karpathy', minutes: 211 }
      ],
      repos: [
        { name: 'karpathy/nanoGPT', url: 'https://github.com/karpathy/nanoGPT', note: 'README section "finetuning"' }
      ]
    },
    {
      id: 'training.lora',
      title: 'LoRA adapters',
      track: 'training',
      summary: 'Freeze the pretrained weights and train a low-rank correction B·A beside chosen matrices. A rank-r adapter on a d×k matrix has r·(d+k) trainable numbers, starts as an exact no-op, and is a small file you can swap.',
      prereqs: ['training.fine-tuning', 'foundations.matrix-multiplication'],
      chapter: 'chapters/training/08-from-base-model-to-assistant.html#lora',
      videos: [],
      repos: [
        { name: 'huggingface/peft', url: 'https://github.com/huggingface/peft', note: 'README Quickstart: LoRA on a 3B model in twelve lines' }
      ]
    },
    {
      id: 'training.distillation',
      title: 'Distillation',
      track: 'training',
      summary: 'Train a smaller or compressed student to reproduce a teacher model\'s output probabilities instead of only the correct labels. The teacher\'s small probabilities carry what it knows about which answers are similar.',
      prereqs: ['training.fine-tuning', 'foundations.softmax', 'foundations.cross-entropy'],
      chapter: 'chapters/training/08-from-base-model-to-assistant.html#distillation',
      videos: [],
      repos: []
    },
    {
      id: 'training.rl-post-training',
      title: 'RL with verifiable rewards',
      track: 'training',
      summary: 'Let the model attempt tasks whose results a program can check, and push up the probability of the attempts that scored well. No human labels; the reward is computed.',
      prereqs: ['training.fine-tuning', 'foundations.sampling'],
      chapter: 'chapters/training/08-from-base-model-to-assistant.html#rl',
      videos: [],
      repos: []
    },

    // ---- chapter 9 ----
    {
      id: 'training.benchmarks',
      title: 'Benchmarks and their limits',
      track: 'training',
      summary: 'A benchmark score is a task set, a protocol and a grader. It saturates, leaks into training data, changes between versions and carries run-to-run noise; each of those limits what a number can tell you.',
      prereqs: ['training.held-out-loss', 'training.seed-noise'],
      chapter: 'chapters/training/09-measuring-models.html#benchmark',
      videos: [],
      repos: []
    },
    {
      id: 'training.composite-index',
      title: 'Composite indexes',
      track: 'training',
      summary: 'One headline number made by weighting several benchmarks, such as the Artificial Analysis Intelligence Index. The weights are a judgment: change them and the ranking can change with no model changing.',
      prereqs: ['training.benchmarks'],
      chapter: 'chapters/training/09-measuring-models.html#index',
      videos: [],
      repos: []
    },
    {
      id: 'training.arc-prize-2026',
      title: 'ARC Prize 2026 results',
      track: 'training',
      summary: 'What won on ARC-AGI-2 and ARC-AGI-3 in 2026: one open-weight model, pruned and quantized to fit the contest GPUs, served fast, inside a coding-agent harness that tests its own programs. No single trick, by the winners\' own account.',
      prereqs: ['training.benchmarks', 'training.mixture-of-experts', 'training.distillation'],
      chapter: 'chapters/training/09-measuring-models.html#arc',
      videos: [
        { title: 'ARC Prize 2026 (ARC-AGI-2) Grand Prize Yi-Chia Chen @ Fields Model', url: 'https://www.youtube.com/watch?v=AKI9uF1UUsw', by: 'ARC Prize', minutes: 33 },
        { title: 'ARC Prize 2026 (ARC-AGI-3) 1st Place Tufa Labs', url: 'https://www.youtube.com/watch?v=dXFE6g606UM', by: 'ARC Prize', minutes: 43 }
      ],
      repos: [
        { name: 'ycchen-tw/ARC-Forge-2026', url: 'https://github.com/ycchen-tw/ARC-Forge-2026', note: 'README: the winning pipeline in one page' },
        { name: 'Tufalabs/arc-prize-2026', url: 'https://github.com/Tufalabs/arc-prize-2026', note: 'arc2/README.md and arc3/README.md: the REPL harness' }
      ]
    }
  ],

  prompts: [
    // ---- chapter 1 ----
    { id: 'training.training-run.steps-from-tokens',
      q: 'A training run processes 10 billion tokens in batches of half a million tokens. Roughly how many optimizer steps is that?',
      a: 'About 20,000: tokens seen divided by tokens per step.' },
    { id: 'training.training-run.initial-loss',
      q: 'A language model with a vocabulary of V tokens has not been trained yet. What cross-entropy loss should its first batch show, and why?',
      a: 'About ln(V) nats: an untrained model spreads its probability evenly, 1/V per token.',
      why: 'For V = 50,257 that is 10.8. A first loss far above it points to a bug or a bad initialization.' },
    { id: 'training.held-out-loss.why',
      q: 'Why is a language model judged by its loss on text it was not trained on, and not by its training loss?',
      a: 'Training loss also falls when the model memorizes its training text. Only the loss on unseen text shows that it predicts new text.' },
    { id: 'training.held-out-loss.gap',
      q: 'During a run the training loss keeps falling while the held-out loss turns and starts to rise. What is happening?',
      a: 'Overfitting: the model is now fitting particulars of the training text that do not carry over to other text.',
      why: 'Typical when the training set is small for the model. More data, a smaller model or stopping earlier are the remedies.' },
    { id: 'training.compute-budget.six-nd',
      q: 'What is the rule of thumb for the floating-point operations needed to train a transformer with N parameters on D tokens?',
      a: 'About 6·N·D: roughly 2N per token for the forward pass and twice that for the backward pass.' },

    // ---- chapter 2 ----
    { id: 'training.pretraining-data.scale',
      q: 'To the nearest order of magnitude, how many tokens of text were the largest open models of 2024 (Llama 3 405B, DeepSeek-V3) pretrained on?',
      a: 'About 15 trillion tokens (15.6T and 14.8T).' },
    { id: 'training.vocabulary-size.what-grows',
      q: 'When a tokenizer\'s vocabulary gets larger, which parts of a transformer grow with it?',
      a: 'The embedding table and the output layer: each has one row per token.' },
    { id: 'training.vocabulary-size.what-shrinks',
      q: 'A BPE tokenizer is retrained with more merges. What happens to the number of tokens needed for the same text, and why does training cost depend on it?',
      a: 'It falls, because each token covers more bytes. The model then runs fewer positions per byte of text.',
      why: 'Returns diminish: each further merge joins a rarer pair than the one before.' },
    { id: 'training.vocabulary-size.merges',
      q: 'A byte-level BPE tokenizer was trained with 3,000 merges and has no special tokens. How large is its vocabulary?',
      a: '3,256: the 256 byte values plus one new token per merge.' },
    { id: 'training.batch-construction.bos',
      q: 'Why do language-model training pipelines prefer to start each training sequence at the beginning of a document, not at an arbitrary point of the token stream?',
      a: 'A sequence cut in mid-document must be predicted without its beginning and has no beginning-of-sequence token; that makes its first positions harder to learn from.' },

    // ---- chapter 3 ----
    { id: 'training.momentum-and-adam.two-averages',
      q: 'The Adam optimizer keeps two running averages for every parameter. Averages of what?',
      a: 'Of the gradient, and of the squared gradient.' },
    { id: 'training.momentum-and-adam.step-size',
      q: 'In Adam, the gradient of one parameter becomes 100 times larger and stays that large. What happens to the size of that parameter\'s steps?',
      a: 'Almost nothing: Adam divides by the running root-mean-square of the gradient, so the step stays close to the learning rate.',
      why: 'In plain gradient descent the step would also be 100 times larger.' },
    { id: 'training.weight-decay.what',
      q: 'Apart from the gradient update, what does decoupled weight decay (the W in AdamW) do to a weight at every step?',
      a: 'It multiplies the weight by a number slightly below 1, pulling it towards zero by a fixed small fraction that does not depend on the gradient.' },
    { id: 'training.lr-schedule.warmup',
      q: 'Why do training runs ramp the learning rate up from near zero over the first few hundred steps instead of starting at the peak value?',
      a: 'Steps from a random start are erratic, and full-size ones can throw the weights somewhere bad. A short ramp avoids that and makes a higher peak rate usable.' },
    { id: 'training.lr-schedule.shape',
      q: 'Name the three phases of the learning-rate schedule used in most language-model pretraining runs, in order.',
      a: 'Warm up from near zero, stay at or near the peak, decay towards a small value by the end.' },
    { id: 'training.muon.what',
      q: 'What does the Muon optimizer do to a weight matrix\'s momentum update before applying it?',
      a: 'It orthogonalizes it: pushes all of the update\'s singular values to about 1, keeping its directions.',
      why: 'Raw updates are dominated by a few directions; this gives the weak directions the same step.' },
    { id: 'training.muon.which-params',
      q: 'Which parameters of a transformer is the Muon optimizer meant for?',
      a: 'The 2D weight matrices of the hidden layers',
      choices: ['Every parameter of the model', 'The embedding table and the output layer', 'Scalar gains and biases'],
      why: 'Embeddings, the output layer and scalars stay on Adam or AdamW.' },
    { id: 'training.muon.why-not-svd',
      q: 'Muon wants the matrix U·Vᵀ from the singular value decomposition of an update. Why does it run Newton-Schulz iterations instead of computing the SVD?',
      a: 'An SVD is far too slow on a GPU. The iteration is a handful of matrix multiplications and runs stably in 16-bit floats.' },

    // ---- chapter 4 ----
    { id: 'training.mixed-precision.lost-update',
      q: 'A weight of 1.0 is stored in bfloat16 and receives an update of +0.001 at every step. What is it after 1,000 steps, and why?',
      a: 'Still 1.0. Neighbouring bfloat16 values near 1 are about 0.008 apart, so every small update is rounded away.' },
    { id: 'training.mixed-precision.master-copy',
      q: 'In mixed-precision training, which numbers are kept in 32-bit floats while the matrix arithmetic runs in 16 bits?',
      a: 'What accumulates over steps: the copy of the weights that the optimizer adds updates to, and the optimizer\'s running averages.' },
    { id: 'training.mixed-precision.why-faster',
      q: 'Why does doing a model\'s matrix multiplications in 16-bit instead of 32-bit floats make training faster?',
      a: 'Half as many bytes move through memory per number, and GPUs multiply 16-bit matrices faster.' },
    { id: 'training.fp8-training.formats',
      q: 'FP8 comes in two encodings, E4M3 and E5M2. What do the names say?',
      a: 'How the seven bits after the sign are split: 4 exponent and 3 mantissa bits, or 5 exponent and 2 mantissa bits.' },
    { id: 'training.throughput.fused-kernel',
      q: 'What does a fused GPU kernel save, compared with running the same operations one after another?',
      a: 'Writing each intermediate result to GPU memory and reading it back: the fused kernel does the whole chain in one pass over the data.' },
    { id: 'training.throughput.two-factors',
      q: 'A training run must reach a fixed loss. Its wall-clock time is the product of which two factors?',
      a: 'The number of steps needed, and the time one step takes.',
      why: 'Optimizer and architecture changes attack the first; precision, kernels and communication attack the second.' },

    // ---- chapter 5 ----
    { id: 'training.power-law-scaling.doubling',
      q: 'In Kaplan et al.\'s scaling-law fit the loss falls with parameter count with exponent 0.076. By how much does doubling the parameters lower the loss?',
      a: 'By about 5 percent: a factor of 2 to the power −0.076, which is 0.95.' },
    { id: 'training.power-law-scaling.log-log',
      q: 'How do you recognize a power law in a plot of loss against model size?',
      a: 'It is a straight line when both axes are logarithmic.' },
    { id: 'training.compute-optimal.rule',
      q: 'According to the Chinchilla paper, if your training compute grows 4 times, how should model size and number of training tokens change?',
      a: 'Each should about double: both grow in equal proportion, roughly as the square root of compute.' },
    { id: 'training.compute-optimal.what-changed',
      q: 'Kaplan et al. (2020) and the Chinchilla paper (2022) disagree about what to do with extra compute. What did Chinchilla change?',
      a: 'Spend it equally on a bigger model and on more data, not mostly on a bigger model.',
      why: 'Its conclusion was that the large models of the time were undertrained for their size.' },
    { id: 'training.compute-optimal.ratio',
      q: 'In the Chinchilla paper\'s table of compute-optimal runs, roughly how many training tokens go with each parameter?',
      a: 'About 20: for example 1 billion parameters with 20.2 billion tokens.' },

    // ---- chapter 6 ----
    { id: 'training.speedrun.task',
      q: 'In the NanoGPT speedrun, what is minimized, and what is the condition a run must meet?',
      a: 'Wall-clock training time on 8 H100 GPUs, for a run whose mean validation loss on FineWeb is at most 3.28.' },
    { id: 'training.speedrun.biggest-saving',
      q: 'Record 92 of the NanoGPT speedrun ran in 40 seconds, against 74 for record 89 on the same machine. Which mechanism does its own ablation list as the largest saving?',
      a: 'Sampled softmax: for most of training the loss is computed over a subset of candidate tokens instead of the full 50,304-token vocabulary.' },
    { id: 'training.architecture-tweaks.zero-init',
      q: 'Speedrun records often add a new mechanism behind a gate or projection that is initialized to zero. Why?',
      a: 'At step 0 the model then computes exactly what the old model did, and training switches the new part on only as far as it helps.' },
    { id: 'training.architecture-tweaks.softcap',
      q: 'A model squashes its output logits with `30 * tanh(logits / 30)`. What does that guarantee about the logits?',
      a: 'They stay between −30 and +30 however large the raw values get; small values pass through almost unchanged.' },
    { id: 'training.architecture-tweaks.value-embeddings',
      q: 'Value embeddings added 463 million parameters to the 124M-parameter speedrun model while barely changing the compute per token. How is that possible?',
      a: 'They are lookup tables indexed by token id. A token reads one row per table (9,216 numbers in total); nothing is multiplied through the rest.' },
    { id: 'training.seed-noise.single-run',
      q: 'A speedrun recipe has a mean final loss of 3.2791 with a run-to-run standard deviation of 0.0019, and the target is 3.28. About what share of single runs miss the target?',
      a: 'About a third (26 of the 80 runs listed by the record).' },
    { id: 'training.seed-noise.standard-error',
      q: 'Run-to-run standard deviation is s. How uncertain is the mean of n independent runs?',
      a: 'Its standard error is s divided by the square root of n: four times the runs halve the uncertainty.' },
    { id: 'training.seed-noise.selection',
      q: 'You try 20 hyperparameter settings with one run each and keep the one with the lowest loss. Why is that reported loss too optimistic?',
      a: 'Taking the minimum of noisy runs selects for lucky noise as well as for a good setting; a re-run of the winner will usually score worse.' },

    // ---- chapter 7 ----
    { id: 'training.total-vs-active.which-sets-compute',
      q: 'DeepSeek-V3 has 671 billion parameters in total and 37 billion activated per token. Which number determines the compute per token?',
      a: 'The 37 billion activated parameters. The others are stored but not used for that token.' },
    { id: 'training.mixture-of-experts.router',
      q: 'In a mixture-of-experts layer, what decides which experts process a given token?',
      a: 'A small learned router (gating network) that scores all experts from the token\'s vector and keeps the top few.' },
    { id: 'training.mixture-of-experts.pruning',
      q: 'The ARC Prize 2026 winners removed 192 of the 512 experts in every layer of their model. What did that buy them on a fixed set of GPUs?',
      a: 'Memory: the model fitted with room left for many concurrent agent sessions. Decoding speed at batch size 1 did not improve.' },
    { id: 'training.ngram-memory.address',
      q: 'How does an Engram-style n-gram memory decide which row of its table to read at a token position?',
      a: 'It hashes the ids of the last two or three tokens into a row number. The address is computed from the input alone; nothing is searched.' },
    { id: 'training.ngram-memory.hash-heads',
      q: 'Engram uses several hash heads per n-gram order, each with its own table, instead of one larger table. What problem does that address?',
      a: 'Hash collisions: two n-grams that share a row in one head almost never share rows in all heads, so their combined vectors still differ.' },
    { id: 'training.ngram-memory.offload',
      q: 'Why can a 51-billion-parameter n-gram embedding table be kept in ordinary host RAM, off the GPU, with little slowdown?',
      a: 'The rows needed depend only on the input token ids, so they can be fetched ahead of time while the first layers run.' },
    { id: 'training.ngram-memory.evidence',
      q: 'The Qwen team tested n-gram embedding tables under a fixed total parameter budget (table size traded against experts). What did they find?',
      a: 'Training loss improved, downstream benchmarks showed no clear gain',
      choices: ['Loss and downstream benchmarks both improved clearly', 'Neither loss nor benchmarks changed'],
      why: 'Engram\'s own paper reports downstream gains in the same kind of comparison. The independent evidence is mixed.' },
    { id: 'training.looped-and-hybrid.looped',
      q: 'What is a looped transformer?',
      a: 'A model that applies the same block of layers several times in a row with the same weights: more computation per token without more parameters.' },

    // ---- chapter 8 ----
    { id: 'training.fine-tuning.definition',
      q: 'Operationally, what distinguishes fine-tuning from training from scratch?',
      a: 'The starting point and the learning rate: the weights start from a pretrained model and are trained with a smaller learning rate, usually on far less data.' },
    { id: 'training.fine-tuning.cost-split',
      q: 'DeepSeek reported about $5.6M of GPU rental for the final training of DeepSeek-V3. About what share of that was pretraining?',
      a: 'About 95 percent ($5.3M). Post-training was about $0.01M.' },
    { id: 'training.lora.param-count',
      q: 'A LoRA adapter of rank r sits beside a weight matrix with d outputs and k inputs. How many trainable parameters does it add?',
      a: '`r × (d + k)`: a d×r matrix B and an r×k matrix A.' },
    { id: 'training.lora.zero-init',
      q: 'A LoRA adapter computes B·A. Why is B initialized to zero?',
      a: 'So that B·A is zero at the start and the adapted model begins as exactly the pretrained model.' },
    { id: 'training.lora.memory',
      q: 'During LoRA training the whole frozen base model must still be loaded. Where does the memory saving come from?',
      a: 'The frozen weights need no gradients kept for updates and no optimizer state; only the small adapter matrices are trained.' },
    { id: 'training.distillation.soft-targets',
      q: 'In knowledge distillation, what does the student model train on instead of the single correct label?',
      a: 'The teacher\'s whole probability distribution over the possible outputs (soft targets).' },
    { id: 'training.distillation.temperature',
      q: 'Why is the softmax temperature set higher than 1 when a teacher\'s outputs are turned into targets for distillation?',
      a: 'It flattens the distribution, so the small probabilities the teacher gives to wrong-but-plausible answers become large enough to learn from.' },
    { id: 'training.rl-post-training.verifiable',
      q: 'What makes a reward "verifiable" in reinforcement learning for language models?',
      a: 'A program computes it from the model\'s output (is the final answer right, is the format right). No human rater and no learned reward model.' },

    // ---- chapter 9 ----
    { id: 'training.benchmarks.saturation',
      q: 'Artificial Analysis rebuilt one of its test sets by dropping the questions that every frontier model solved every time. What problem was it fixing?',
      a: 'Saturation: a question that all strong models get right no longer separates them.' },
    { id: 'training.benchmarks.private-set',
      q: 'Why do benchmark maintainers keep some test sets private?',
      a: 'Published questions end up in training data (contamination). A high score then shows memory, not ability.' },
    { id: 'training.benchmarks.same-notebook',
      q: 'An unchanged ARC Prize 2026 notebook was submitted several times. By about how much did its score differ between submissions?',
      a: 'By about 4 to 6 points out of 100.',
      why: 'That is more than the gap between first and second place.' },
    { id: 'training.composite-index.what',
      q: 'Computationally, what is the Artificial Analysis Intelligence Index (v5)?',
      a: 'A weighted average of scores on nine evaluations, grouped into four categories that count 25 percent each.' },
    { id: 'training.composite-index.versions',
      q: 'Why can a model\'s Intelligence Index score under one version of the index not be compared with a score under a later version?',
      a: 'The component evaluations, their weights and the grading change between versions, so the same model would get a different number.' },
    { id: 'training.arc-prize-2026.same-model',
      q: 'What did the top ARC Prize 2026 teams with retrievable write-ups have in common in their choice of model?',
      a: 'They ran the same open-weight model (Qwen3.8-Flash-Next) and competed on compressing it, serving it fast and the agent harness around it.' },
    { id: 'training.arc-prize-2026.backtest',
      q: 'ARC-AGI-2 agents write a program for each puzzle. What is the standard check before a program\'s answer is trusted?',
      a: 'Run it on every demonstration pair and require that it reproduces every given output.' },
    { id: 'training.arc-prize-2026.rl',
      q: 'By the top two ARC Prize 2026 teams\' own measurements, what did reinforcement-learning fine-tuning of the large model contribute?',
      a: 'A small gain or none that could be established',
      choices: ['Most of the final score', 'About half of the improvement over the base model'],
      why: 'One team attributes at least half of its improvement to the better base model.' }
  ]
});
