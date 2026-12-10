/* Knowledge map and chapter list for the "compression" track.
 * Rules and field reference: CONTRACT.md, section "Registering chapters, map nodes and review prompts".
 */
window.HANDBOOK.register({
  track: 'compression',

  chapters: [
    { path: 'chapters/compression/01-where-the-gigabytes-go.html', title: 'Where the gigabytes go', minutes: 30 },
    { path: 'chapters/compression/02-rounding-to-a-grid.html', title: 'Rounding weights to a grid', minutes: 30 },
    { path: 'chapters/compression/03-blocks-and-outliers.html', title: 'Blocks, outliers and the true cost per weight', minutes: 30 },
    { path: 'chapters/compression/04-bent-grids-and-codebooks.html', title: 'Bent grids and codebooks', minutes: 30 },
    { path: 'chapters/compression/05-calibration-gptq-awq.html', title: 'Rounding with data: calibration, AWQ and GPTQ', minutes: 40 },
    { path: 'chapters/compression/06-gguf-container-and-names.html', title: 'Inside a GGUF file: the label and the truth', minutes: 30 },
    { path: 'chapters/compression/07-measuring-the-damage.html', title: 'Measuring the damage', minutes: 35 },
    { path: 'chapters/compression/08-gsq-learning-the-rounding.html', title: 'GSQ: learning which way to round', minutes: 35 },
    { path: 'chapters/compression/09-rco-and-the-qwen4-release.html', title: 'Spending the bit budget: RCO and the Qwen4 release', minutes: 45 }
  ],

  nodes: [
    // ---- chapter 1 ----
    {
      id: 'compression.bits-per-weight',
      title: 'Bits per weight',
      track: 'compression',
      summary: 'The size of a set of tensors is its number of weights times the average bits stored per weight, divided by 8 for bytes. The average may be fractional, because it is total bits over total weights across tensors stored at different precisions.',
      prereqs: ['foundations.parameters-and-memory', 'foundations.floating-point'],
      chapter: 'chapters/compression/01-where-the-gigabytes-go.html#size',
      videos: [],
      repos: []
    },
    {
      id: 'compression.sixteen-bit-floats',
      title: 'FP16 and BF16',
      track: 'compression',
      summary: 'Two ways to spend 16 bits on a number. FP16 gives more digits over a small range; BF16 keeps the full range of a 32-bit float with fewer digits. Open models are commonly released in BF16, so 16 bits per weight is the baseline a quantized file is compared with.',
      prereqs: ['foundations.floating-point'],
      chapter: 'chapters/compression/01-where-the-gigabytes-go.html#floats',
      videos: [],
      repos: []
    },
    {
      id: 'compression.active-parameters',
      title: 'Total vs active parameters',
      track: 'compression',
      summary: 'In a mixture-of-experts model each token passes through only a few of the expert sub-networks. Memory follows the total parameter count, because any expert may be needed next; the arithmetic per token follows the active count.',
      prereqs: ['foundations.transformer-block', 'foundations.parameters-and-memory'],
      chapter: 'chapters/compression/01-where-the-gigabytes-go.html#moe',
      videos: [
        { title: 'A Visual Guide to Mixture of Experts (MoE) in LLMs', url: 'https://www.youtube.com/watch?v=sOPDGQjFcuM', by: 'Maarten Grootendorst', minutes: 20 }
      ],
      repos: []
    },
    {
      id: 'compression.size-accounting',
      title: 'What a size claim counts',
      track: 'compression',
      summary: 'A size or bits-per-weight figure is only meaningful with the list of tensors it covers. Leaving large tensors that stay at 16 bits out of the count lowers the average without changing the file.',
      prereqs: ['compression.bits-per-weight', 'compression.active-parameters'],
      chapter: 'chapters/compression/01-where-the-gigabytes-go.html#budget',
      videos: [],
      repos: []
    },

    // ---- chapter 2 ----
    {
      id: 'compression.uniform-quantization',
      title: 'Uniform quantization',
      track: 'compression',
      summary: 'Replace each weight by a small integer code: divide by a shared scale, round, clip to the range the bits allow. The weight is rebuilt as code times scale. An optional zero point shifts the grid for values that are not centered on zero.',
      prereqs: ['compression.bits-per-weight', 'foundations.floating-point'],
      chapter: 'chapters/compression/02-rounding-to-a-grid.html#codes',
      videos: [
        { title: 'LLM Quantization Explained: GPTQ, AWQ, QLoRA, GGUF and More', url: 'https://www.youtube.com/watch?v=WmvZwR4rKJg', by: 'Tales Of Tensors', minutes: 30 }
      ],
      repos: []
    },
    {
      id: 'compression.quantization-error',
      title: 'Quantization error',
      track: 'compression',
      summary: 'The gap between a weight and its rebuilt value. Each bit removed doubles the grid step and multiplies the error power by about four. A grid that ends inside the largest weights trades clipping error on a few weights for a finer step on all the others.',
      prereqs: ['compression.uniform-quantization'],
      chapter: 'chapters/compression/02-rounding-to-a-grid.html#error',
      videos: [],
      repos: []
    },

    // ---- chapter 3 ----
    {
      id: 'compression.outliers-and-groups',
      title: 'Outliers and group scales',
      track: 'compression',
      summary: 'One very large weight stretches the grid for every weight that shares its scale. Giving each small group of weights its own scale confines the damage, at the price of storing more constants, which count toward the true bits per weight.',
      prereqs: ['compression.quantization-error'],
      chapter: 'chapters/compression/03-blocks-and-outliers.html#outliers',
      videos: [],
      repos: []
    },
    {
      id: 'compression.k-quants',
      title: 'K-quants',
      track: 'compression',
      summary: 'The second generation of llama.cpp storage types (Q2_K to Q6_K). Weights are grouped in super-blocks of 256; each small block has a scale, and in some types an offset, stored as a few-bit integer, and the super-block stores the floats that give those integers meaning.',
      prereqs: ['compression.outliers-and-groups'],
      chapter: 'chapters/compression/03-blocks-and-outliers.html#superblocks',
      videos: [],
      repos: [
        { name: 'ggml-org/llama.cpp', url: 'https://github.com/ggml-org/llama.cpp', note: 'pull request #1684 introduces the k-quants and gives the bit budget of each' }
      ]
    },

    // ---- chapter 4 ----
    {
      id: 'compression.nonuniform-grids',
      title: 'Non-uniform grids',
      track: 'compression',
      summary: 'Grid values need not be evenly spaced. Placing them where the weights are dense lowers the error for the same number of bits; for bell-shaped weights at 2 bits the gain over an even grid is small.',
      prereqs: ['compression.quantization-error'],
      chapter: 'chapters/compression/04-bent-grids-and-codebooks.html#bent',
      videos: [],
      repos: []
    },
    {
      id: 'compression.codebook-quantization',
      title: 'Codebook quantization',
      track: 'compression',
      summary: 'Also called vector quantization: round several weights at once to the nearest entry of a table of allowed combinations and store the entry number. It beats rounding each weight alone at the same bits, but a freely fitted table grows exponentially with the group size.',
      prereqs: ['compression.nonuniform-grids', 'foundations.vectors'],
      chapter: 'chapters/compression/04-bent-grids-and-codebooks.html#codebooks',
      videos: [],
      repos: []
    },
    {
      id: 'compression.iq-quants',
      title: 'I-quants',
      track: 'compression',
      summary: 'The third generation of llama.cpp storage types (IQ1_S to IQ4_XS). They encode groups of 4 or 8 weights with a fixed, structured codebook, storing a table index, sign bits and scales, which makes storage near or below 2 bits per weight usable.',
      prereqs: ['compression.codebook-quantization', 'compression.k-quants'],
      chapter: 'chapters/compression/04-bent-grids-and-codebooks.html#iq',
      videos: [],
      repos: [
        { name: 'ggml-org/llama.cpp', url: 'https://github.com/ggml-org/llama.cpp', note: 'pull request #4773 describes IQ2_XXS bit by bit' }
      ]
    },

    // ---- chapter 5 ----
    {
      id: 'compression.calibration',
      title: 'Calibration data',
      track: 'compression',
      summary: 'Example inputs run through the model so that a quantizer can measure the error of a layer\'s output instead of the error of its weights. What the examples contain decides which abilities are protected.',
      prereqs: ['compression.quantization-error', 'foundations.matrix-multiplication'],
      chapter: 'chapters/compression/05-calibration-gptq-awq.html#output-error',
      videos: [],
      repos: []
    },
    {
      id: 'compression.importance-matrix',
      title: 'Importance matrix',
      track: 'compression',
      summary: 'One number per input column of a tensor: the average squared size of that input on calibration data. llama.cpp uses it to weight rounding errors, so that errors on loud inputs count more when a scale is chosen.',
      prereqs: ['compression.calibration'],
      chapter: 'chapters/compression/05-calibration-gptq-awq.html#importance',
      videos: [],
      repos: [
        { name: 'ggml-org/llama.cpp', url: 'https://github.com/ggml-org/llama.cpp', note: 'pull request #4861 introduces the importance matrix' }
      ]
    },
    {
      id: 'compression.awq',
      title: 'AWQ',
      track: 'compression',
      summary: 'Activation-aware weight quantization: before rounding, multiply the weight columns that see large inputs by a factor and divide those inputs by the same factor. The layer computes the same thing, and the rounding error on the scaled columns shrinks.',
      prereqs: ['compression.importance-matrix'],
      chapter: 'chapters/compression/05-calibration-gptq-awq.html#importance',
      videos: [],
      repos: []
    },
    {
      id: 'compression.gptq',
      title: 'GPTQ',
      track: 'compression',
      summary: 'Round the weights of a layer one column at a time and, after each rounding, adjust the columns not yet rounded so that they cancel the error just made, as measured on calibration inputs. One pass, no gradient descent.',
      prereqs: ['compression.calibration', 'compression.outliers-and-groups'],
      chapter: 'chapters/compression/05-calibration-gptq-awq.html#gptq',
      videos: [
        { title: 'LLM Quantization Explained: GPTQ, AWQ, QLoRA, GGUF and More', url: 'https://www.youtube.com/watch?v=WmvZwR4rKJg', by: 'Tales Of Tensors', minutes: 30 }
      ],
      repos: []
    },
    {
      id: 'compression.ptq-vs-qat',
      title: 'PTQ and QAT',
      track: 'compression',
      summary: 'Post-training quantization rounds a finished model using little or no data. Quantization-aware training keeps training with the rounding in place, passing gradients through it with the straight-through estimator; it costs far more compute.',
      prereqs: ['compression.calibration', 'foundations.backpropagation'],
      chapter: 'chapters/compression/05-calibration-gptq-awq.html#qat',
      videos: [],
      repos: []
    },

    // ---- chapter 6 ----
    {
      id: 'compression.gguf-container',
      title: 'The GGUF container',
      track: 'compression',
      summary: 'The single-file model format read by llama.cpp: a short header, key-value metadata, a table with one record per tensor, then the tensor data at recorded offsets.',
      prereqs: ['compression.bits-per-weight', 'foundations.tensors'],
      chapter: 'chapters/compression/06-gguf-container-and-names.html#layout',
      videos: [
        { title: 'Reverse-engineering GGUF | Post-Training Quantization', url: 'https://www.youtube.com/watch?v=vW30o4U9BFE', by: 'Julia Turc', minutes: 25 }
      ],
      repos: []
    },
    {
      id: 'compression.per-tensor-types',
      title: 'Per-tensor storage types',
      track: 'compression',
      summary: 'In a GGUF file the storage type is recorded for each tensor separately, so one file can mix many precisions. The type in the file name is a file-level label that the format does not enforce.',
      prereqs: ['compression.gguf-container', 'compression.k-quants'],
      chapter: 'chapters/compression/06-gguf-container-and-names.html#per-tensor',
      videos: [],
      repos: []
    },
    {
      id: 'compression.quant-names',
      title: 'Quantization names',
      track: 'compression',
      summary: 'How to read names such as Q4_0, Q4_K_M and IQ3_XXS: three generations of llama.cpp types (legacy, K-quants, I-quants), and suffix letters that name a recipe for which tensors get which type, not a storage type.',
      prereqs: ['compression.per-tensor-types', 'compression.iq-quants'],
      chapter: 'chapters/compression/06-gguf-container-and-names.html#names',
      videos: [
        { title: 'Reverse-engineering GGUF | Post-Training Quantization', url: 'https://www.youtube.com/watch?v=vW30o4U9BFE', by: 'Julia Turc', minutes: 25 }
      ],
      repos: []
    },

    // ---- chapter 7 ----
    {
      id: 'compression.perplexity',
      title: 'Perplexity',
      track: 'compression',
      summary: 'The exponential of the average surprise (minus log probability) a model has for the real next token of a text. Lower is better. It is useful for comparing one model before and after quantization on the same tokens, and not across tokenizers.',
      prereqs: ['foundations.cross-entropy', 'foundations.language-model'],
      chapter: 'chapters/compression/07-measuring-the-damage.html#perplexity',
      videos: [],
      repos: []
    },
    {
      id: 'compression.kl-divergence',
      title: 'KL divergence',
      track: 'compression',
      summary: 'A measure of how far the quantized model\'s next-token distribution is from the original\'s at the same position. It is zero only when the two agree, and it cancels the difficulty of the text, which perplexity does not.',
      prereqs: ['compression.perplexity', 'foundations.probability'],
      chapter: 'chapters/compression/07-measuring-the-damage.html#kl',
      videos: [
        { title: 'Cross-entropy: Compression ratios as loss functions | Compression is Intelligence, part 2', url: 'https://www.youtube.com/watch?v=GlYgs6v2YfU', by: '3Blue1Brown', minutes: 34 }
      ],
      repos: []
    },
    {
      id: 'compression.benchmark-noise',
      title: 'Benchmark noise',
      track: 'compression',
      summary: 'A score on n pass-or-fail tasks moves by about the square root of p(1-p)/n between runs. On a benchmark of a hundred tasks that is several points, so small differences between quantized files, and "recovery" percentages from one run, carry little information.',
      prereqs: ['foundations.probability', 'training.benchmarks'],
      chapter: 'chapters/compression/07-measuring-the-damage.html#benchmarks',
      videos: [],
      repos: []
    },

    // ---- chapter 8 ----
    {
      id: 'compression.soft-assignment',
      title: 'Soft assignment',
      track: 'compression',
      summary: 'Give each weight one trainable score (logit) per allowed grid value. Softmax turns the scores into probabilities, and the weight used in training is the probability-weighted average of the grid values, which gradient descent can adjust smoothly.',
      prereqs: ['foundations.softmax', 'foundations.gradient-descent', 'compression.uniform-quantization'],
      chapter: 'chapters/compression/08-gsq-learning-the-rounding.html#soft',
      videos: [],
      repos: []
    },
    {
      id: 'compression.gumbel-softmax',
      title: 'Gumbel-Softmax',
      track: 'compression',
      summary: 'A differentiable stand-in for drawing one option at random: add Gumbel noise to the logits, divide by a temperature and apply softmax. At low temperature every sample is nearly a single option, and the noise keeps other options being tried.',
      prereqs: ['compression.soft-assignment', 'foundations.sampling'],
      chapter: 'chapters/compression/08-gsq-learning-the-rounding.html#gumbel',
      videos: [],
      repos: []
    },
    {
      id: 'compression.gsq',
      title: 'GSQ',
      track: 'compression',
      summary: 'Gumbel-Softmax Quantization: a post-training method that learns, by gradient descent on output error, which grid value each weight takes and the scale of each group, starting from an existing rounding. The result is stored in an ordinary scalar format.',
      prereqs: ['compression.gumbel-softmax', 'compression.gptq'],
      chapter: 'chapters/compression/08-gsq-learning-the-rounding.html#method',
      videos: [],
      repos: [
        { name: 'IST-DASLab/GSQ', url: 'https://github.com/IST-DASLab/GSQ', note: 'read scripts/run.sh and the default configuration before running anything; the default targets a very large model' }
      ]
    },

    // ---- chapter 9 ----
    {
      id: 'compression.mixed-precision',
      title: 'Mixed-precision allocation',
      track: 'compression',
      summary: 'Choosing one storage type per tensor so that the total size meets a budget and the damage is smallest. It is hard because the loss depends on all choices jointly: tensor errors interact and do not simply add.',
      prereqs: ['compression.per-tensor-types', 'compression.kl-divergence'],
      chapter: 'chapters/compression/09-rco-and-the-qwen4-release.html#problem',
      videos: [],
      repos: [
        { name: 'ggml-org/llama.cpp', url: 'https://github.com/ggml-org/llama.cpp', note: 'pull request #15550 adds --target-bpw, an allocator based on per-tensor error estimates' }
      ]
    },
    {
      id: 'compression.rco',
      title: 'RCO',
      track: 'compression',
      summary: 'Riemannian Constrained Optimization: gradient descent over per-tensor option logits that stays exactly on the surface where the expected cost equals the budget, by projecting the gradient, retracting after each step and transporting momentum.',
      prereqs: ['compression.mixed-precision', 'compression.gumbel-softmax', 'foundations.gradient'],
      chapter: 'chapters/compression/09-rco-and-the-qwen4-release.html#rco',
      videos: [],
      repos: [
        { name: 'IST-DASLab/RCO', url: 'https://github.com/IST-DASLab/RCO', note: 'README sections "The budget manifold" and "The optimizer"' }
      ]
    },
    {
      id: 'compression.qwen4-release',
      title: 'The Qwen4 GSQ-RCO files',
      track: 'compression',
      summary: 'Four standard GGUF files of the 35B mixture-of-experts model Qwen4-35B-A3B at about 2.75 to 3.5 bits per weight, built by GSQ rounding of every tensor at every candidate type and an RCO search over 161 type choices. The pipeline code is not public.',
      prereqs: ['compression.rco', 'compression.gsq', 'compression.size-accounting', 'compression.benchmark-noise', 'compression.quant-names'],
      chapter: 'chapters/compression/09-rco-and-the-qwen4-release.html#release',
      videos: [],
      repos: []
    },
    {
      id: 'compression.pruning-and-distillation',
      title: 'Pruning and distillation',
      track: 'compression',
      summary: 'The two other ways to shrink a model. Pruning removes weights, or in a mixture-of-experts model whole experts. Distillation trains a new smaller model to imitate the large one\'s output distribution. Quantization keeps every weight at lower precision.',
      prereqs: ['compression.bits-per-weight', 'training.distillation', 'compression.active-parameters'],
      chapter: 'chapters/compression/09-rco-and-the-qwen4-release.html#neighbors',
      videos: [
        { title: 'Cross-entropy: Compression ratios as loss functions | Compression is Intelligence, part 2', url: 'https://www.youtube.com/watch?v=GlYgs6v2YfU', by: '3Blue1Brown', minutes: 34 }
      ],
      repos: []
    }
  ],

  prompts: [
    // ---- chapter 1 ----
    { id: 'compression.bits-per-weight.size-formula',
      q: 'A model has 8 billion weights stored at 4 bits per weight on average. How many gigabytes do the weights take?',
      a: '4 GB',
      choices: ['32 GB', '2 GB', '0.5 GB'],
      why: '8 billion × 4 bits = 32 billion bits, divided by 8 bits per byte. Size in bytes is weights × bits per weight / 8.' },
    { id: 'compression.bits-per-weight.fractional',
      q: 'How can a model file have 3.25 bits per weight when no storage type uses a quarter of a bit?',
      a: 'It is an average: total bits over total weights. Tensors stored at different precisions, plus shared constants such as scales, give a fractional mean.' },
    { id: 'compression.sixteen-bit-floats.split',
      q: 'FP16 and BF16 both use 16 bits per number. What does BF16 give up, and what does it gain, compared with FP16?',
      a: 'It gives up digits of precision (fewer fraction bits) and gains range: it keeps the 8 exponent bits of a 32-bit float, so very large and very small values do not overflow or vanish.' },
    { id: 'compression.active-parameters.why-load-all',
      q: 'A mixture-of-experts model uses only a few of its experts for each token. Why must all experts still be in memory?',
      a: 'Which experts a token needs is decided only when that token is processed, and over many tokens nearly all of them are needed. Memory follows the total count; work per token follows the active count.' },
    { id: 'compression.active-parameters.which-count',
      q: 'For a mixture-of-experts model, which parameter count predicts the memory needed to load it?',
      a: 'The total parameter count',
      choices: ['The active parameter count per token', 'The total divided by the number of experts'],
      why: 'Every expert must be loaded because any of them may be chosen for the next token.' },
    { id: 'compression.size-accounting.what-is-counted',
      q: 'Two people report different bits per weight for the same quantized file, and both did their arithmetic correctly. What is the most likely reason?',
      a: 'They counted different sets of tensors. Leaving tensors that stay at high precision out of the count lowers the average.' },

    // ---- chapter 2 ----
    { id: 'compression.uniform-quantization.what-is-stored',
      q: 'After uniform quantization of a group of weights to 3 bits, what is stored, and how is a weight rebuilt?',
      a: 'One small integer code per weight (one of 8 values) and one shared scale. The weight is rebuilt as code × scale.' },
    { id: 'compression.uniform-quantization.zero-point',
      q: 'In uniform quantization, what is a zero point for?',
      a: 'It shifts the grid so that it covers a range not centered on zero, for example values that are all positive. It costs a second stored constant per group.' },
    { id: 'compression.quantization-error.one-bit',
      q: 'A uniform grid over a fixed range loses one bit. By about what factor does the error power (mean squared error) grow?',
      a: 'About 4×',
      choices: ['About 2×', 'About 1.4×', 'About 16×'],
      why: 'One bit fewer doubles the grid step, and error power goes with the square of the step.' },
    { id: 'compression.quantization-error.clip-tradeoff',
      q: 'Why can a quantization grid that ends inside the largest weights, clipping them, have a lower total error than a grid stretched to cover every weight?',
      a: 'A shorter range gives a finer step for all weights, which lowers rounding error everywhere. That gain can exceed the clipping error paid by the few weights in the tails.' },
    { id: 'compression.quantization-error.low-bit-range',
      q: 'As the number of bits per weight falls from 8 to 2, should the best quantization grid end further out or further in, relative to the largest weight?',
      a: 'Further in',
      choices: ['Further out', 'At the same place'],
      why: 'With few bits the step is large, so shrinking the range saves a lot of rounding error for every weight and is worth clipping more of the tails.' },

    // ---- chapter 3 ----
    { id: 'compression.outliers-and-groups.why-groups',
      q: 'Why do quantizers give each small group of weights its own scale instead of one scale per matrix row?',
      a: 'A scale must cover the largest weight that shares it. One outlier then coarsens the grid only for its own group, not for thousands of weights.' },
    { id: 'compression.outliers-and-groups.true-bpw',
      q: 'Weights are stored as 3-bit codes in groups of 128, each group with one 16-bit scale. How many bits per weight is that in total?',
      a: '3.125',
      choices: ['3.0', '3.5', '19'],
      why: 'The codes cost 3 bits and the scale adds 16 / 128 = 0.125 bits per weight. Shared constants are part of the bill: divide their bits by the number of weights that share them.' },
    { id: 'compression.k-quants.two-level',
      q: 'How do llama.cpp k-quant types afford a scale, and in some types an offset, for every block of 16 or 32 weights without a large overhead?',
      a: 'The per-block constants are themselves quantized to a few bits. Only the super-block of 256 weights stores full-precision floats that give those small integers their meaning.' },
    { id: 'compression.k-quants.q4k-budget',
      q: 'Q4_K stores 4-bit codes plus 128 bits of constants per super-block of 256 weights. How many bits per weight is that?',
      a: '4.5',
      choices: ['4.0', '4.125', '5.0'],
      why: '128 / 256 = 0.5 bits of constants per weight, on top of 4 bits of code.' },

    // ---- chapter 4 ----
    { id: 'compression.nonuniform-grids.what',
      q: 'What is a non-uniform quantization grid, and when does it help most over an evenly spaced one?',
      a: 'A grid whose allowed values are placed where the weights are, not at equal spacing. It helps most when the weights have heavy tails; for bell-shaped weights the gain is small.' },
    { id: 'compression.codebook-quantization.what-is-stored',
      q: 'In codebook (vector) quantization, what is stored for a group of weights?',
      a: 'One index into a table of allowed combinations of values. The whole group is rebuilt by looking the entry up.' },
    { id: 'compression.codebook-quantization.table-size',
      q: 'A freely fitted codebook encodes 8 weights at a time at 2 bits per weight. How many entries does its table need?',
      a: '65,536',
      choices: ['16', '256', '1,024'],
      why: '2 bits × 8 weights = 16 bits of index, and 2 to the power 16 entries. The table size is 2 to the power (bits per weight × group size), which is why codebooks grow exponentially with the group.' },
    { id: 'compression.iq-quants.what-are-they',
      q: 'What distinguishes the llama.cpp storage types whose names begin with IQ from the k-quants?',
      a: 'They encode groups of 4 or 8 weights with a fixed codebook instead of rounding each weight to its own grid value.' },
    { id: 'compression.iq-quants.budget',
      q: 'IQ2_XXS spends 16 bits on a group of 8 weights but its table has only 256 entries, an 8-bit index. Where do the other 8 bits go?',
      a: '7 sign bits and a 1-bit share of a block scale',
      choices: ['The index of a second 256-entry table', 'Padding that keeps the block byte-aligned'],
      why: 'The table holds magnitude patterns only. Storing signs separately lets one table entry stand for many points, which keeps the table small.' },

    // ---- chapter 5 ----
    { id: 'compression.calibration.output-not-weights',
      q: 'Why can a rounding that moves the weights further from their original values damage a layer less than round-to-nearest?',
      a: 'What matters is the error of the layer\'s output. Errors on different weights can cancel or add depending on how the inputs are sized and correlated, so a set of rounding choices can be worse weight by weight and better together.' },
    { id: 'compression.calibration.bias',
      q: 'A model quantized with calibration text that is mostly code keeps its coding score and loses points on a science test. What is the likely mechanism?',
      a: 'The quantizer minimized output error only on the inputs it saw. Weights that matter for other kinds of input were not protected: the result is fitted to the calibration data.' },
    { id: 'compression.importance-matrix.what',
      q: 'What does a llama.cpp importance matrix contain, and how is it used during quantization?',
      a: 'For each tensor, one number per input column: the average squared input on calibration data. Rounding errors on columns with large inputs are weighted more when scales are chosen.' },
    { id: 'compression.awq.trick',
      q: 'AWQ multiplies some weight columns by a factor s before rounding. How does the layer still compute the same function, and what is gained?',
      a: 'The matching inputs are divided by s, so the product is unchanged. The rounding error of the scaled columns is divided by s too, which protects the columns that see large inputs.' },
    { id: 'compression.gptq.compensation',
      q: 'What does GPTQ do after rounding one column of a layer\'s weights that round-to-nearest does not?',
      a: 'It adjusts the columns not yet rounded so that they cancel the output error the rounding just caused, using statistics of the calibration inputs.' },
    { id: 'compression.ptq-vs-qat.difference',
      q: 'What separates post-training quantization from quantization-aware training?',
      a: 'Post-training quantization rounds a finished model with little or no data and no training loop. Quantization-aware training continues training with the rounding in place, which costs far more compute.' },
    { id: 'compression.ptq-vs-qat.ste',
      q: 'Rounding has zero slope almost everywhere. How does the straight-through estimator let a network train through it?',
      a: 'The forward pass uses the rounded weights; the backward pass computes gradients as if the rounding were not there.' },

    // ---- chapter 6 ----
    { id: 'compression.gguf-container.parts',
      q: 'Name the parts of a GGUF file in order.',
      a: 'A header (magic, version, counts), key-value metadata, a table with one record per tensor (name, dimensions, type, offset), then the tensor data.' },
    { id: 'compression.per-tensor-types.where',
      q: 'Where in a GGUF file is it recorded how one particular tensor is stored?',
      a: 'In that tensor\'s record in the tensor table',
      choices: ['In the file name', 'In the metadata entry general.file_type'],
      why: 'The file name and general.file_type are file-level labels; only the tensor record carries a per-tensor type.' },
    { id: 'compression.per-tensor-types.label',
      q: 'A GGUF file is labeled "mostly IQ3_XXS". What does that guarantee about the storage type of its tensors?',
      a: 'Nothing enforceable. Types are set per tensor and a file can mix many; to know the real mix and average, read the tensor table.' },
    { id: 'compression.quant-names.suffix',
      q: 'In a llama.cpp name such as Q4_K_M, what does the last letter (S, M or L) stand for?',
      a: 'A recipe, not a storage type: which tensors are stored at a higher-precision type than the base one.' },
    { id: 'compression.quant-names.generations',
      q: 'Name the three generations of llama.cpp storage types and what distinguishes each.',
      a: 'Legacy (Q4_0, Q8_0): blocks with one scale. K-quants (Q2_K to Q6_K): super-blocks with quantized scales. I-quants (IQ...): codebooks over groups of 4 or 8 weights.' },

    // ---- chapter 7 ----
    { id: 'compression.perplexity.definition',
      q: 'How is the perplexity of a language model on a text computed?',
      a: 'Take the probability the model gave to each real next token, average minus the logarithm of those, and exponentiate. Lower is better; 1 means always certain and right.' },
    { id: 'compression.perplexity.compare',
      q: 'For which comparison is perplexity a sound measure?',
      a: 'The same model before and after quantization, on the same text',
      choices: ['Two models with different tokenizers on the same text', 'A language model against a benchmark score'],
      why: 'Perplexity depends on how the text is split into tokens, so it is not comparable across tokenizers.' },
    { id: 'compression.kl-divergence.what',
      q: 'What does the KL divergence between an original and a quantized model measure, and why is it less noisy than a perplexity difference?',
      a: 'How far the quantized next-token distribution is from the original\'s at each position. Both see the same context, so the difficulty of the text cancels and only the models\' difference remains.' },
    { id: 'compression.kl-divergence.vs-top1',
      q: 'Top-1 agreement counts positions where two models rank the same token first. What does it miss that KL divergence sees?',
      a: 'Every change in the probabilities that does not change the first choice.' },
    { id: 'compression.benchmark-noise.standard-error',
      q: 'A benchmark has 100 pass-or-fail tasks and the model passes about half. Roughly what is the standard error of one run, in points out of 100?',
      a: 'About 5 points: 100 × √(0.5 × 0.5 / 100).',
      choices: ['About 0.5 points', 'About 1 point', 'About 25 points'],
      why: 'The standard error of a pass rate is the square root of p(1 − p)/n.' },
    { id: 'compression.benchmark-noise.recovery',
      q: 'A quantized model is reported at "103% recovery" from one run of a benchmark with about 90 tasks. What should you conclude?',
      a: 'Very little. Two runs of identical models on so few tasks differ by many points, so a ratio of two single scores can land well above or below 100% by chance.' },
    { id: 'compression.benchmark-noise.easy-tests',
      q: 'Why can an easy multiple-choice benchmark show no loss for a quantized model that a hard coding benchmark shows clearly?',
      a: 'Easy questions leave a wide margin, so a damaged model still picks the right option. Hard tasks sit near the limit of what the model can do, where the damage shows.' },

    // ---- chapter 8 ----
    { id: 'compression.soft-assignment.logits',
      q: 'How does gradient descent get to choose among four fixed grid values for a weight?',
      a: 'Each weight gets four trainable logits. Softmax turns them into probabilities, training uses the probability-weighted average of the grid values, and at the end the value with the largest logit is kept.' },
    { id: 'compression.gumbel-softmax.temperature',
      q: 'In Gumbel-Softmax, what happens to the samples as the temperature is lowered toward zero?',
      a: 'They become nearly one-hot: each sample is almost a single discrete option',
      choices: ['They become nearly uniform over the options', 'They stop depending on the noise'],
      why: 'Dividing by a small temperature sharpens the softmax; which option wins still depends on the noise and the logits.' },
    { id: 'compression.gumbel-softmax.why-noise',
      q: 'Why add Gumbel noise to the logits when learning discrete choices, instead of using a plain softmax with a falling temperature?',
      a: 'The noise keeps sampling alternatives to the current favorite throughout training. A deterministic relaxation can settle on early choices and leave weak gradients for reconsidering them.' },
    { id: 'compression.gsq.what-is-learned',
      q: 'What does GSQ train, and what does it leave unchanged?',
      a: 'It trains the grid assignment of every weight (through logits) and the scale of every group. The storage format, a scalar grid with group scales, stays the same.' },
    { id: 'compression.gsq.initialization',
      q: 'The GSQ paper ran 2-bit GSQ from random codes, from round-to-nearest and from GPTQ. What did it find?',
      a: 'Round-to-nearest and GPTQ starts ended about equal; the random start was far worse. GSQ needs a meaningful initial assignment, not GPTQ specifically.' },
    { id: 'compression.gsq.vs-gptq',
      q: 'GPTQ and GSQ both minimize output error on calibration data. What is the main difference in how they search?',
      a: 'GPTQ fixes each column once, in a single pass, and never revisits it. GSQ optimizes all assignments and scales of a block together by gradient descent over many steps.' },

    // ---- chapter 9 ----
    { id: 'compression.mixed-precision.problem',
      q: 'State the mixed-precision allocation problem in one sentence.',
      a: 'Assign one storage type to each tensor so that the total number of bits meets a budget and the loss of the whole model is as small as possible.' },
    { id: 'compression.mixed-precision.additive',
      q: 'Why can "measure each tensor\'s error at each precision separately, then pick the best sum within the budget" choose a poor allocation?',
      a: 'It assumes errors add. In a network one layer\'s error changes what later layers receive, so the damage depends on the choices jointly.' },
    { id: 'compression.rco.expected-cost',
      q: 'In RCO each tensor has a probability for each storage type. How is the expected cost computed?',
      a: 'For each tensor, average the options\' bits per weight using its probabilities and multiply by the tensor\'s size; then sum over tensors.' },
    { id: 'compression.rco.three-operations',
      q: 'Which three operations keep RCO\'s gradient descent exactly on the budget?',
      a: 'Project the gradient onto the budget surface; after the step, retract back onto it by a shift along the cost vector found by binary search; project the momentum at the new point.' },
    { id: 'compression.rco.exact-meaning',
      q: 'RCO is described as meeting the budget exactly. Exactly in what sense?',
      a: 'The expected cost equals the budget at every step of the search',
      choices: ['The final discrete allocation is proven optimal', 'Every tensor ends at exactly the target bits per weight'],
      why: 'The decoded discrete allocation is feasible up to a small rounding, and the method is a heuristic with no optimality guarantee.' },
    { id: 'compression.qwen4-release.pipeline',
      q: 'Name the three steps by which the Qwen4-35B-A3B GSQ-RCO GGUF files were built, according to their model card.',
      a: 'Quantize every tensor at every candidate type with GSQ; run the RCO search to pick one type per tensor within the budget; stitch the chosen variants into a standard GGUF file.' },
    { id: 'compression.qwen4-release.where-bits-go',
      q: 'In the Qwen4-35B-A3B GSQ-RCO files, which tensors got the fewest bits per weight and which the most among those the search chose?',
      a: 'The routed experts got the fewest (about 1.6 to 3.4 bits), with down projections above gate and up projections. Attention tensors and the output layer got 4.25 bits or more.' },
    { id: 'compression.pruning-and-distillation.difference',
      q: 'Quantization, pruning and distillation all shrink a model. What does each do to the weights?',
      a: 'Quantization keeps every weight at lower precision. Pruning removes weights or whole experts. Distillation trains a new, smaller model to imitate the original\'s outputs.' }
  ]
});
