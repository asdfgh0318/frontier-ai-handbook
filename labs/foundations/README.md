# Foundations labs

Labs for the track "Foundations: from numbers to a transformer" (`chapters/foundations/`).
The chapters govern where this file and they disagree; each lab is introduced by a lab card in its chapter.

All scripts are laptop-CPU tier. They were run on 2026-12-10 on an i5-8350U (no GPU), Python 3.12.3,
numpy 2.5.5 from the repository's `.venv`. Run them from the repository root. The outputs printed below
are the real outputs of those runs. Scripts marked "numpy" need `pip install numpy` in a virtual
environment (`.venv/bin/python` in this repository); the rest use only the standard library.

| Lab | Chapter | Tier | Needs | Time measured |
|---|---|---|---|---|
| `shapes_and_broadcasting.py` | 1 Vectors and matrices | laptop CPU | numpy | under 1 s |
| `numeric_derivative.py` | 3 Slopes and descent | laptop CPU | standard library | under 1 s |
| `gd_line_fit.py` | 3 Slopes and descent | laptop CPU | standard library | about 1 s |
| `autograd_micro.py` | 4 Backpropagation | laptop CPU | standard library | a few seconds |
| `bigram_lm.py` | 5 Next-token prediction | laptop CPU | numpy; downloads names.txt (228 KB) once | a few seconds |
| `bpe.py` | 6 Tokens and embeddings | laptop CPU | standard library | under 1 s |
| `attention_numpy.py` | 7 Attention | laptop CPU | numpy | under 1 s |
| `count_params.py` | 9 What a model costs | laptop CPU | standard library | under 1 s |
| `numbers_in_memory.py` | 9 What a model costs | laptop CPU | standard library | under 1 s |
| `tiny_gpt.py` | 8 The transformer block | laptop CPU | standard library; downloads names.txt (228 KB) once | 2 min 44 s (3,000 steps); 16 s with `--steps 300` |
| `char_gpt_g4.ipynb` | 8 The transformer block | Colab G4 | PyTorch on Colab; downloads Tiny Shakespeare (about 1.1 MB) | **untested on Colab** |

`names.txt` comes from the MIT-licensed `karpathy/makemore` repository and is stored in
`labs/foundations/out/` after the first run.

## shapes_and_broadcasting.py

Shapes, the matrix product, broadcasting, and the shape bug that does not crash. Chapter 1 Vectors and matrices. Tier: laptop CPU (numpy).

```
.venv/bin/python labs/foundations/shapes_and_broadcasting.py
```

Output:

```
1. the matrix product and its shape rule
   W.shape (2, 3)  x.shape (3,)  (W @ x).shape (2,)  W @ x = [4. 2.]
   A.shape (4, 2)  (A @ W).shape (4, 3)   first W (3 -> 2), then A (2 -> 4)
   W @ A fails with ValueError: W wants 3 numbers per column of A, and A has 4 rows

2. leading dimensions ride along
   tokens (4, 8, 32) @ M.T (32, 16) -> (4, 8, 16)
   (B, T, 16) @ (B, 16, T) -> (4, 8, 8)

3. broadcasting: line the shapes up from the right
   (2, 3) + (3,)   -> (2, 3) [[101.0, 202.0, 303.0], [110.0, 220.0, 330.0]]
   (2, 3) + (2, 1) -> (2, 3) [[1001.0, 1002.0, 1003.0], [2010.0, 2020.0, 2030.0]]
   (2, 3) + (2,)   fails: operands could not be broadcast together with shapes (2,3) (2,) 

4. the bug that does not crash: turning counts into probabilities
   row sums [10.  4. 10.]  shape with keepdims (3, 1)  without (3,)
   keepdims=True : each row sums to [1. 1. 1.]
   keepdims=False: each row sums to [1.15 0.55 1.45]  <- not probabilities, and no error
   first row, correct: [0.8 0.1 0.1]   buggy: [0.8  0.25 0.1 ]
```

## numeric_derivative.py

Slope by nudging, and why the nudge cannot be too small. Chapter 3 Slopes and descent. Tier: laptop CPU (standard library).

```
python3 labs/foundations/numeric_derivative.py
```

Output:

```
1. slope of f(x) = 3x^2 - 4x + 5 at x = 3 (true value 6x - 4 = 14)
   h        (f(x+h) - f(x)) / h    error
   1e-0    17.000000000000        3.0e+00
   1e-1    14.300000000000        3.0e-01
   1e-2    14.030000000000        3.0e-02
   1e-3    14.003000000002        3.0e-03
   1e-5    14.000030000005        3.0e-05
   1e-8    14.000000092551        9.3e-08
   1e-11   14.000178794049        1.8e-04
   1e-13   13.997691894474        2.3e-03
   1e-15   10.658141036402        3.3e+00
   1e-16   0.000000000000         1.4e+01
   1e-17   0.000000000000         1.4e+01

2. gradient of d(a, b, c) = a*b + c at a = 2, b = -3, c = 10 by nudging each input
   d = 4.0   gradient = [-3.0000, 2.0000, 1.0000]   (exact: [b, a, 1] = [-3, 2, 1])
   function calls used: 4  (1 baseline + 1 per input)

3. the same method on a network: calls of the whole network for ONE gradient
   3Blue1Brown's digit network           13,002 parameters ->          13,003 forward passes
   GPT-2 small                      124,439,808 parameters ->     124,439,809 forward passes
   GPT-3                        175,000,000,000 parameters -> 175,000,000,001 forward passes
   backpropagation gets the same gradient for the price of about two extra forward passes.
```

## gd_line_fit.py

Gradient descent on a line fit: learning rate, mini-batches, Adam. Chapter 3 Slopes and descent. Tier: laptop CPU (standard library).

```
python3 labs/foundations/gd_line_fit.py
```

Output:

```
best possible line: w = 1.990, b = 1.040, loss = 0.0214
start: w = -1.0, b = 4.0, loss = 27.0220

1. gradient descent on all five points; loss after N steps
   lr               N=0         N=1         N=2         N=5        N=10        N=50       N=200
   0.01          27.02       21.29       16.97       9.434       5.088       2.368      0.4109
   0.05          27.02       6.514       4.074       3.176       2.351      0.2278     0.02142
   0.14          27.02       21.07       16.45       7.885       2.393     0.02214      0.0214
   0.16          27.02       33.29       41.88       89.24       338.6   1.653e+07   6.352e+24
   stable limit for this data: lr < 2 / 13.403 = 0.1492

2. mini-batches of 2 points, lr = 0.05 (loss shown on all five points)
   0.05          27.02       9.842       5.526       3.517       2.584      0.2448      0.0218
   each step touched 2 points instead of 5: 40% of the arithmetic

3. Adam, lr = 0.3, beta1 = 0.9, beta2 = 0.999
   0.30          27.02       18.99          13         6.2       7.638     0.06125      0.0214
   final w = 1.990, b = 1.040
```

## autograd_micro.py

Reverse-mode autodiff on scalars, checked against nudging, then a small network trained with it. Chapter 4 Backpropagation. Tier: laptop CPU (standard library).

```
python3 labs/foundations/autograd_micro.py
```

Output:

```
1. gradient of f(a,b,c) = tanh(a*b + c) * (a + c)^2 at [0.5, -1.2, 0.8]
   value of f: 0.333564
   d f / d a   backprop -1.435819   numerical -1.435819
   d f / d b   backprop +0.812081   numerical +0.812081
   d f / d c   backprop +2.137338   numerical +2.137338

2. f(a) = a * a + a, at a = 3. The true derivative is 2a + 1 = 7.
   grad += ... (correct)  f = 12.0  df/da = 7.0
   grad  = ... (bug)      f = 12.0  df/da = 3.0

3. training a 2-8-8-1 network on 80 points; parameters: 105
   step   0   loss 2.6362   accuracy  14/80
   step  20   loss 0.3131   accuracy  72/80
   step  40   loss 0.2735   accuracy  72/80
   step  60   loss 0.2402   accuracy  73/80
   step  80   loss 0.2031   accuracy  75/80
   step 100   loss 0.1676   accuracy  77/80
```

## bigram_lm.py

The same bigram model built by counting and by gradient descent. Chapter 5 Next-token prediction. Tier: laptop CPU (numpy; downloads names.txt (228 KB) once).

```
.venv/bin/python labs/foundations/bigram_lm.py
```

Output:

```
names: 32033   bigram examples: 228146

1. counting. average negative log likelihood: 2.4546
   a model that guessed uniformly would score ln(27) = 3.2958

2. gradient descent on a 27x27 weight table
   step   0   loss 3.6197
   step  50   loss 2.4970
   step 100   loss 2.4730
   step 150   loss 2.4658
   step 200   loss 2.4625
   step 250   loss 2.4606
   step 300   loss 2.4594

3. samples
   counting:         ky wajond pharch iadlalyuria yi lliu ke mon
   gradient descent: ky wajond pharch iadlalyuria yi lliu ke mon

largest difference between the two probability tables: 0.065
```

## bpe.py

A byte-pair-encoding tokenizer trained from scratch. Chapter 6 Tokens and embeddings. Tier: laptop CPU (standard library).

```
python3 labs/foundations/bpe.py
```

Output:

```
training text: 856 characters, 856 bytes

  merge  1: 's'      + ' '      -> token 256 's '         (pair seen 21 times, text is now 835 tokens)
  merge  2: ' '      + 't'      -> token 257 ' t'         (pair seen 21 times, text is now 814 tokens)
  merge  3: ' '      + 'i'      -> token 258 ' i'         (pair seen 19 times, text is now 795 tokens)
  merge  4: '.'      + '\n'     -> token 259 '.\n'        (pair seen 18 times, text is now 777 tokens)
  merge  5: ' t'     + 'h'      -> token 260 ' th'        (pair seen 15 times, text is now 762 tokens)
  merge  6: 'e'      + 'r'      -> token 261 'er'         (pair seen 14 times, text is now 748 tokens)
  merge  7: 'e'      + ' '      -> token 262 'e '         (pair seen 13 times, text is now 735 tokens)
  merge  8: 'p'      + 'l'      -> token 263 'pl'         (pair seen 11 times, text is now 724 tokens)
  merge  9: 'e'      + 't'      -> token 264 'et'         (pair seen 10 times, text is now 714 tokens)
  merge 10: ' i'     + 's '     -> token 265 ' is '       (pair seen 10 times, text is now 704 tokens)
  merge 11: 'o'      + 'u'      -> token 266 'ou'         (pair seen 10 times, text is now 694 tokens)
  merge 12: 'e'      + 'n'      -> token 267 'en'         (pair seen 9 times, text is now 685 tokens)
  merge 13: 'o'      + 'n'      -> token 268 'on'         (pair seen 9 times, text is now 676 tokens)
  merge 14: 'y'      + ' '      -> token 269 'y '         (pair seen 9 times, text is now 667 tokens)
  merge 15: 'e'      + 'a'      -> token 270 'ea'         (pair seen 9 times, text is now 658 tokens)
  merge 16: ' th'    + 'a'      -> token 271 ' tha'       (pair seen 9 times, text is now 649 tokens)
  merge 17: 'b'      + 'et'     -> token 272 'bet'        (pair seen 8 times, text is now 641 tokens)
  merge 18: 'bet'    + 't'      -> token 273 'bett'       (pair seen 8 times, text is now 633 tokens)
  merge 19: 'bett'   + 'er'     -> token 274 'better'     (pair seen 8 times, text is now 625 tokens)
  merge 20: 'better' + ' tha'   -> token 275 'better tha' (pair seen 8 times, text is now 617 tokens)
  merge 21: 'better tha' + 'n'      -> token 276 'better than' (pair seen 8 times, text is now 609 tokens)
  merge 22: ' is '   + 'better than' -> token 277 ' is better than' (pair seen 7 times, text is now 602 tokens)
  merge 23: 'i'      + 't'      -> token 278 'it'         (pair seen 7 times, text is now 595 tokens)
  merge 24: 'm'      + 'pl'     -> token 279 'mpl'        (pair seen 7 times, text is now 588 tokens)
  merge 25: ' is better than' + ' '      -> token 280 ' is better than ' (pair seen 6 times, text is now 582 tokens)
  merge 26: 'a'      + 't'      -> token 281 'at'         (pair seen 6 times, text is now 576 tokens)
  merge 27: 'e'      + 's'      -> token 282 'es'         (pair seen 6 times, text is now 570 tokens)
  merge 28: 'o'      + ' '      -> token 283 'o '         (pair seen 6 times, text is now 564 tokens)
  merge 29: 'i'      + 'c'      -> token 284 'ic'         (pair seen 5 times, text is now 559 tokens)
  merge 30: 'mpl'    + 'e'      -> token 285 'mple'       (pair seen 5 times, text is now 554 tokens)

after 30 merges: 856 bytes -> 554 tokens, 1.55 bytes per token, vocabulary 286
round trip exact: True

'Beautiful is better than ugly' -> 13 tokens (29 bytes)
   pieces: ['B', 'ea', 'u', 't', 'i', 'f', 'u', 'l', ' is better than ', 'u', 'g', 'l', 'y']

'Transformers read tokens, not words' -> 30 tokens (35 bytes)
   pieces: ['T', 'r', 'a', 'n', 's', 'f', 'o', 'r', 'm', 'er', 's ', 'r', 'ea', 'd', ' t', 'o', 'k', 'en', 's', ',', ' ', 'n', 'o', 't', ' ', 'w', 'o', 'r', 'd', 's']
```

## attention_numpy.py

Self-attention built up from averaging: masking, scoring, scaling, order. Chapter 7 Attention. Tier: laptop CPU (numpy).

```
.venv/bin/python labs/foundations/attention_numpy.py
```

Output:

```
1. three ways to average the past
   tokens:
 [[2. 7.]
 [6. 4.]
 [6. 5.]]
   weights (rows sum to 1):
 [[1.    0.    0.   ]
 [0.5   0.5   0.   ]
 [0.333 0.333 0.333]]
   running averages:
 [[2.    7.   ]
 [4.    5.5  ]
 [4.667 5.333]]
   loop == matrix == softmax: True

2. one attention head on 5 tokens
   matrix version vs loops, largest difference: 2.2e-16
   attention weights (row = the token that asks, column = the token it looks at)
             the    cat    sat     on     it
   the     1.000  0.000  0.000  0.000  0.000
   cat     0.675  0.325  0.000  0.000  0.000
   sat     0.485  0.404  0.111  0.000  0.000
   on      0.160  0.217  0.398  0.225  0.000
   it      0.076  0.313  0.227  0.317  0.067
   row sums: [1. 1. 1. 1. 1.]   largest weight above the diagonal: 0.0

3. why divide by sqrt(d_k)
   d_k    spread of q.k   after /sqrt(d_k)   largest of 8 weights: raw scores   scaled scores
   4            2.01            1.00                    0.529           0.345
   16           3.99            1.00                    0.746           0.355
   64           8.03            1.00                    0.873           0.361
   256         15.99            1.00                    0.936           0.361
   1024        32.03            1.00                    0.968           0.361
   (8 equal weights would be 0.125 each; 1.000 means one token takes everything)

4. attention has no sense of order
   shuffle the tokens, no position information: outputs are the same vectors, shuffled: True
   with a position vector added to each slot:                                          False
```

## count_params.py

Parameter counts of five networks, bytes per precision, training FLOPs. Chapter 9 What a model costs. Tier: laptop CPU (standard library).

```
python3 labs/foundations/count_params.py
```

Output:

```
1. a fully connected network
   784-16-16-10        13,002 parameters
   2-8-8-1                105 parameters

2a. microgpt configuration: vocab 27, d 16, 1 layer, context 16, no biases, norm without parameters
   token embedding                         432   10.3%
   position embedding                      256    6.1%
   attention, all layers                 1,024   24.4%
   MLP, all layers                       2,048   48.9%
   unembedding                             432   10.3%
   total                                 4,192   (published: 4,192)

2b. 'Let's build GPT' character model: vocab 65, d 384, 6 layers, context 256
   token embedding                      24,960    0.2%
   position embedding                   98,304    0.9%
   attention, all layers             3,541,248   32.8%
   MLP, all layers                   7,089,408   65.7%
   layer norms                           9,984    0.1%
   unembedding                          25,025    0.2%
   total                            10,788,929   (published: 'about 10 million')

2c. GPT-2 small: vocab 50,257, d 768, 12 layers, context 1,024, output matrix tied to the embedding
   token embedding                  38,597,376   31.0%
   position embedding                  786,432    0.6%
   attention, all layers            28,348,416   22.8%
   MLP, all layers                  56,669,184   45.5%
   layer norms                          38,400    0.0%
   total                           124,439,808   (published: 124M)

3. GPT-3 as 3Blue1Brown counts it: vocab 50,257, d 12,288, 96 layers, matrices only
   token embedding                 617,558,016    0.4%
   attention, all layers        57,982,058,496   33.1%
   MLP, all layers             115,964,116,992   66.2%
   unembedding                     617,558,016    0.4%
   total                       175,181,291,520   (published: 175 billion)
   one attention head (4 matrices of 128 x 12,288): 6,291,456
   one MLP block (2 matrices of 49,152 x 12,288):    1,207,959,552

4. bytes to store the parameters
   model                           32 bits      16 bits       8 bits       4 bits
   GPT-2 small                     0.50 GB      0.25 GB      0.12 GB      0.06 GB
   a 7 billion model              28.00 GB     14.00 GB      7.00 GB      3.50 GB
   a 70 billion model            280.00 GB    140.00 GB     70.00 GB     35.00 GB
   GPT-3 (ledger)                700.73 GB    350.36 GB    175.18 GB     87.59 GB

5. training compute, C = 6 * N * D floating point operations
   GPT-3         N = 1.75e+11, D = 3e+11  ->  3.15e+23 FLOPs = 3,646 petaflop/s-days   (paper: 'several thousand petaflop/s-days')
   Llama 3 405B  N = 4.05e+11, D = 1.56e+13  ->  3.79e+25 FLOPs = 438,750 petaflop/s-days   (paper: '3.8 x 10^25 FLOPs')
   at an assumed 100 GFLOP/s, the GPT-3 figure is 99,810 years
```

## numbers_in_memory.py

float32 bit patterns; float16, bfloat16 and int8 storage error. Chapter 9 What a model costs. Tier: laptop CPU (standard library).

```
python3 labs/foundations/numbers_in_memory.py
```

Output:

```
1. float32 bit pattern of some numbers  (sign | 8 exponent bits | 23 fraction bits)
          1.0  0 | 01111111 | 00000000000000000000000
          0.1  0 | 01111011 | 10011001100110011001101
         -2.5  1 | 10000000 | 01000000000000000000000
      65504.0  0 | 10001110 | 11111111110000000000000

2. the same value on three grids
      0.1000000   float32 0.1000000   float16 0.0999756   bfloat16 0.1000977
      0.3333333   float32 0.3333333   float16 0.3332520   bfloat16 0.3339844
   1000.3000000   float32 1000.2999878   float16 1000.5000000   bfloat16 1000.0000000
   70000.0000000   float32 70000.0000000   float16 inf   bfloat16 70144.0000000
   float16 holds at most 65504; 70000.0 above became inf. bfloat16 keeps float32's 8 exponent bits, so 70000.0 survives as 70144.

3. 8-bit integer storage with one scale for the whole list
   10000 weights: 40000 bytes as float32, 10000 bytes as int8 (plus one float scale)
   scale 0.000562   largest error 0.000281   rms weight 0.0199   rms error 0.000162 (0.81% of rms weight)
   first three:  ['0.01883 -> 33 -> 0.01856', '-0.02793 -> -50 -> -0.02812', '-0.01359 -> -24 -> -0.01350']
```

## tiny_gpt.py

A complete GPT in plain Python: tokenizer, autograd, transformer, Adam, training, sampling.
Chapter 8. Tier: laptop CPU (standard library only).

```
python3 labs/foundations/tiny_gpt.py              # 3,000 steps
python3 labs/foundations/tiny_gpt.py --steps 300  # quick look
```

Measured, 3,000 steps (2 min 44 s): loss at step 1 3.3720; mean loss of the last 100 steps 2.3591;
loss on 100 names it never trained on 2.3621. Sampled names from that run:
`kieyn amoyn kaerins irysie amharon zorel ammeya enovi anezi colin yalen pralodh`.
With `--steps 300` (16 s) the loss on the unseen names was 2.4959.

## char_gpt_g4.ipynb

A character-level GPT in PyTorch on Tiny Shakespeare, about 10.8 million parameters. Chapter 8.
Tier: Colab G4. The first cell checks the accelerator; training writes checkpoints and resumes from them.

**Untested on Colab.** What was checked on the laptop: the file is valid notebook JSON, and its cells
were executed on CPU with PyTorch 2.5.1 at a toy size (batch 8, context 32, width 48, 2 layers, 40 + 40
steps, with the accelerator cell replaced and the exercise solution filled in). At that size the loss
fell from 4.2050 to 3.6261 in 40 steps and a second run resumed from the step-40 checkpoint. The
full-size run, its time and its final loss have not been measured.
