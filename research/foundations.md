# Track research: Foundations, from numbers to a transformer

Status: source extracts for chapter writers. Not a chapter. Accessed 2026-12-10.

Conventions used in this file:
- Quotes in "double quotes" are verbatim from the retrieved text. YouTube quotes are YouTube auto-captions, so they contain speech-recognition errors (for example "Kapedia", "bite pair", "detention" for attention). The errors are left in on purpose; a writer must not "fix" a quote without re-reading the video. A quote ending in "..." or containing "[...]" is cut by me; square brackets mark my insertions.
- Timestamps are `h:mm:ss` or `m:ss` into the video. Chapter titles and start times come from the YouTube video metadata (`yt-dlp --dump-json`), saved in `research/karpathy-chapters.txt` and `research/3b1b-chapters.txt`. Quote timestamps are the caption cue start of the block I read, so the sentence can start a few seconds earlier or later than the stamp.
- Local transcript files: `research/transcripts/<videoid>.en.vtt` (raw captions) and `research/transcripts/<videoid>.txt` (de-duplicated, one line per caption cue with `[m:ss]`).
- Evidence tier: a passage is [V] only if I read it in the retrieved source. Anything that is my arithmetic or my judgement is labelled "my arithmetic" or "my judgement".

---

## 1. Source table

All accessed 2026-12-10. "Retrieved" = full text or caption file obtained, and the parts quoted below were read.

### 1a. Videos (captions via yt-dlp, no video downloaded)

| # | Title | URL | Date on YouTube | Retrieved | Local |
|---|---|---|---|---|---|
| V1 | 3B1B: Vectors, Essence of linear algebra ch.1 (9:52) | https://www.youtube.com/watch?v=fNk_zzaMoSs | 2016-08-06 | yes | transcripts/fNk_zzaMoSs.* |
| V2 | 3B1B: Linear combinations, span, and basis vectors, ch.2 (9:59) | https://www.youtube.com/watch?v=k7RM-ot2NWY | 2016-08-06 | captions downloaded, not read | transcripts/k7RM-ot2NWY.* |
| V3 | 3B1B: Linear transformations and matrices, ch.3 (10:59) | https://www.youtube.com/watch?v=kYB8IZa5AuE | 2016-08-07 | yes | transcripts/kYB8IZa5AuE.* |
| V4 | 3B1B: Matrix multiplication as composition, ch.4 (10:04) | https://www.youtube.com/watch?v=XkY2DOUCWMU | 2016-08-08 | yes | transcripts/XkY2DOUCWMU.* |
| V5 | 3B1B: Nonsquare matrices as transformations between dimensions, ch.8 (4:27) | https://www.youtube.com/watch?v=v8VSDg_WQlA | 2016-08-16 | captions downloaded, not read | transcripts/v8VSDg_WQlA.* |
| V6 | 3B1B: Dot products and duality, ch.9 (14:12) | https://www.youtube.com/watch?v=LyGKycYT2v0 | 2016-08-24 | yes | transcripts/LyGKycYT2v0.* |
| V7 | 3B1B: The essence of calculus, ch.1 (17:05) | https://www.youtube.com/watch?v=WUvTyaaNkzM | 2017-04-28 | captions downloaded, not read | transcripts/WUvTyaaNkzM.* |
| V8 | 3B1B: The paradox of the derivative, calculus ch.2 (16:50) | https://www.youtube.com/watch?v=9vKqVkMQHKk | 2017-04-29 | yes | transcripts/9vKqVkMQHKk.* |
| V9 | 3B1B: Visualizing the chain rule and product rule, calculus ch.4 (15:56) | https://www.youtube.com/watch?v=YG15m2VwSjA | 2017-05-01 | yes | transcripts/YG15m2VwSjA.* |
| V10 | 3B1B: But what is a neural network? DL ch.1 (18:40) | https://www.youtube.com/watch?v=aircAruvnKk | 2017-10-05 | yes, read in full | transcripts/aircAruvnKk.* |
| V11 | 3B1B: Gradient descent, how neural networks learn, DL ch.2 (20:33) | https://www.youtube.com/watch?v=IHZwWFHWa-w | 2017-10-16 | yes (keyword passages) | transcripts/IHZwWFHWa-w.* |
| V12 | 3B1B: Backpropagation, intuitively, DL ch.3 (12:47) | https://www.youtube.com/watch?v=Ilg3gGewQ5U | 2017-11-03 | yes (keyword passages) | transcripts/Ilg3gGewQ5U.* |
| V13 | 3B1B: Backpropagation calculus, DL ch.4 (10:18) | https://www.youtube.com/watch?v=tIeHLnjs5U8 | 2017-11-03 | yes (keyword passages) | transcripts/tIeHLnjs5U8.* |
| V14 | 3B1B: Large Language Models explained briefly (7:58) | https://www.youtube.com/watch?v=LPZh9BOjkQs | 2024-11-20 | yes | transcripts/LPZh9BOjkQs.* |
| V15 | 3B1B: Transformers, the tech behind LLMs, DL ch.5 (27:14) | https://www.youtube.com/watch?v=wjZofJX0v4M | 2024-04-01 | yes | transcripts/wjZofJX0v4M.* |
| V16 | 3B1B: Attention in transformers, step-by-step, DL ch.6 (26:10) | https://www.youtube.com/watch?v=eMlx5fFNoYc | 2024-04-07 | yes (keyword passages) | transcripts/eMlx5fFNoYc.* |
| V17 | 3B1B: How might LLMs store facts, DL ch.7 (22:43) | https://www.youtube.com/watch?v=9-Jl0dxWQs8 | 2024-08-31 | yes (keyword passages) | transcripts/9-Jl0dxWQs8.* |
| K1 | Karpathy: The spelled-out intro to neural networks and backpropagation: building micrograd (2:25:52) | https://www.youtube.com/watch?v=VMj-3S1tku0 | 2022-08-16 | yes | transcripts/VMj-3S1tku0.* |
| K2 | Karpathy: The spelled-out intro to language modeling: building makemore (1:57:45) | https://www.youtube.com/watch?v=PaCmpygFfXo | 2022-09-07 | yes | transcripts/PaCmpygFfXo.* |
| K3 | Karpathy: Building makemore Part 2: MLP (1:15:40) | https://www.youtube.com/watch?v=TCH_1BHY58I | 2022-09-12 | yes | transcripts/TCH_1BHY58I.* |
| K4 | Karpathy: Building makemore Part 3: Activations & Gradients, BatchNorm (1:55:58) | https://www.youtube.com/watch?v=P6sfmUTpUmc | 2022-10-04 | **captions NOT retrieved** (HTTP 429). Chapter list only. | none |
| K5 | Karpathy: Let's build GPT: from scratch, in code, spelled out. (1:56:20) | https://www.youtube.com/watch?v=kCc8FmEb1nY | 2023-01-17 | **captions NOT retrieved** (HTTP 429). Chapter list only. Listed in MISSING.md. | none |
| K6 | Karpathy: Let's build the GPT Tokenizer (2:13:35) | https://www.youtube.com/watch?v=zduSFxRajkE | 2024-02-20 | yes | transcripts/zduSFxRajkE.* |
| K7 | Karpathy: Let's reproduce GPT-2 (124M) (4:01:26) | https://www.youtube.com/watch?v=l8pRSuU81PU | 2024-06-09 | yes (keyword passages) | transcripts/l8pRSuU81PU.* |
| K8 | Karpathy: [1hr Talk] Intro to Large Language Models (59:48) | https://www.youtube.com/watch?v=zjkBMFhNj_g | 2023-11-23 | yes | transcripts/zjkBMFhNj_g.* |
| K9 | Karpathy: Deep Dive into LLMs like ChatGPT (3:31:23) | https://www.youtube.com/watch?v=7xTGNNLPyMI | 2025-02-05 | yes (keyword passages only) | transcripts/7xTGNNLPyMI.* |
| K10 | Karpathy: State of GPT, BRK216HFS (42:40) | https://www.youtube.com/watch?v=bZQun8Y4L2A | 2023-05-25 | **no captions exist** ("There are no subtitles for the requested languages"). Chapter list only. | none |

Playlist listings fetched with `yt-dlp --flat-playlist` (titles, ids, durations): Karpathy Zero to Hero `PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ`, 3B1B Linear algebra `PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab`, 3B1B Neural networks `PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi`, 3B1B Calculus `PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr`. The Neural Networks playlist also lists "Cross-entropy: Compression ratios as loss functions | Compression is Intelligence, part 2" (GlYgs6v2YfU) and "But how do AI images and videos actually work? | Guest video by Welch Labs" (iv-5mZ_9CPY). Those two were NOT opened. The Zero to Hero playlist also lists "Building makemore Part 4: Becoming a Backprop Ninja" (q8SA3rM6ckI) and "Part 5: Building a WaveNet" (t3YJ5hKiMQ0), not downloaded.

### 1b. Repos and posts (curl)

| # | Source | URL | Retrieved | Local |
|---|---|---|---|---|
| R1 | micrograd README | https://github.com/karpathy/micrograd | yes | repos/micrograd.README.md |
| R2 | makemore README | https://github.com/karpathy/makemore | yes | repos/makemore.README.md |
| R3 | nanoGPT README | https://github.com/karpathy/nanoGPT | yes | repos/nanoGPT.README.md |
| R4 | build-nanogpt README | https://github.com/karpathy/build-nanogpt | yes | repos/build-nanogpt.README.md |
| R5 | minbpe README | https://github.com/karpathy/minbpe | yes | repos/minbpe.README.md |
| R6 | nn-zero-to-hero README | https://github.com/karpathy/nn-zero-to-hero | yes | repos/nn-zero-to-hero.README.md |
| R7 | llm.c README | https://github.com/karpathy/llm.c | yes | repos/llm.c.README.md |
| R8 | nanochat README | https://github.com/karpathy/nanochat | yes | repos/nanochat.README.md |
| R9 | microgpt blog post, 2026-02-12 | https://karpathy.github.io/2026/02/12/microgpt/ | yes | repos/microgpt-post.html, repos/microgpt-post.txt |
| R10 | microgpt.py gist (code, 9.3 KB, read the head only; not run) | https://gist.github.com/karpathy/8627fe009c40f57531cb18360106ce95 | yes | repos/microgpt.py |
| R11 | 3B1B neural-networks topic page | https://www.3blue1brown.com/topics/neural-networks | page fetched but JavaScript-rendered; only the site shell came back, no lesson list. Not used as a source. | repos/3b1b-neural-networks-topic.html |

### 1c. Papers (PDF downloaded, pdftotext)

Files are in `/home/adam/ŻYCIE/VIBECODING/FRONTIER/papers/` (some were downloaded by other tracks and are used in place).

| # | Paper | URL | File |
|---|---|---|---|
| P1 | Vaswani et al., Attention Is All You Need | https://arxiv.org/abs/1706.03762 | arxiv-1706.03762.pdf / .txt |
| P2 | Kaplan et al., Scaling Laws for Neural Language Models | https://arxiv.org/abs/2001.08361 | arxiv-2001.08361.pdf / .txt |
| P3 | Hoffmann et al., Training Compute-Optimal Large Language Models (Chinchilla) | https://arxiv.org/abs/2203.15556 | arxiv-2203.15556.pdf / .txt |
| P4 | Brown et al., Language Models are Few-Shot Learners (GPT-3) | https://arxiv.org/abs/2005.14165 | gpt3-2005.14165.pdf / .txt |
| P5 | Sennrich et al., Neural Machine Translation of Rare Words with Subword Units (BPE) | https://arxiv.org/abs/1508.07909 | arxiv-1508.07909.pdf / .txt |
| P6 | Ba et al., Layer Normalization | https://arxiv.org/abs/1607.06450 | layernorm-1607.06450.pdf / .txt (downloaded, NOT read) |
| P7 | Grattafiori et al., The Llama 3 Herd of Models | https://arxiv.org/abs/2407.21783 | arxiv-2407.21783.pdf / .txt |
| P8 | DeepSeek-AI, DeepSeek-V3 Technical Report | https://arxiv.org/abs/2412.19437 | arxiv-2412.19437.pdf / .txt |

Not opened: Bengio et al. 2003, the GPT-2 paper, FlashAttention (a copy exists as papers/flashattention-2205.14135.pdf from another track; not read for this file).

---

## 2. Extracts by source

### 2.1 3Blue1Brown, linear algebra

**V1 Vectors** (chapters: 0:00 Three perspectives on vectors; 2:52 Coordinates and space; 4:45 Vector addition; 6:54 Scalar multiplication; 8:11 Connecting the perspectives)
- [0:11] "The fundamental, root of it all, building block for linear algebra is the vector. ... broadly speaking, there are three distinct but related ideas about vectors, which I'll call the physics student perspective, the computer science student perspective, and the mathematician's perspective."
  Establishes: the list-of-numbers view is the computer-science view of a vector; a good first sentence for a programmer chapter.
- [1:22] "The mathematician, on the other hand, seeks to generalize both these views, basically saying that a vector can be anything where there's a sensible notion of adding two vectors and multiplying a vector by a number".
  Establishes: the two defining operations (add, scale).

**V3 Linear transformations and matrices** (chapters: 0:00 Visualizing transformations; 2:30 Linearity properties; 3:32 Basis vectors and matrices; 6:18 Matrix multiplication; 9:44 Conclusion and summary)
- [0:12] "...a way to think about matrix vector multiplication that doesn't rely on memorization."
- [0:41] "Transformation is essentially a fancy word for function. It's something that takes in inputs and spits out an output for each one. Specifically, in the context of linear algebra, we like to think about transformations that take in some vector and spit out another vector."
- [2:14] "Visually speaking, a transformation is linear if it has two properties. All lines must remain lines without getting curved, and the origin must remain fixed in place."
  Establishes: definition of a linear transformation.
- [6:44] "vector, multiply them by the corresponding columns of the matrix, then add together what you get. This corresponds with the idea of adding the scaled versions of our new basis vectors." and "Always remember to interpret that first column a c as the place where the first basis vector lands".
  Establishes: matrix-vector product as "scale the columns and add"; the columns say where the basis vectors land.

**V4 Matrix multiplication as composition** (chapters: 2:00 Matrix composition concept; 4:29 Computing composition; 7:26 Non-commutativity)
- [1:52] "multiplying a matrix by a vector is what it means computationally to apply that transformation to that vector."
- [4:00] "multiplying two matrices like this has the geometric meaning of applying one transformation then another. One thing that's kind of weird here is that this has us reading from right to left. You first apply the transformation represented by the matrix on the right, then you apply the transformation represented by the matrix on the left."
- [6:28] "So the first column of the composition matrix will always equal the left matrix times the first column of the right matrix."
  Establishes: matrix product = composition, applied right to left.

**V6 Dot products and duality** (chapters: 0:51 Geometric interpretation; 7:21 Projection and duality; 10:00 The dot product duality)
- [1:39] "So, when two vectors are generally pointing in the same direction, their dot product is positive. When they're perpendicular, meaning the projection of one onto the other is the zero vector, their dot product i[...]"
- [10:02] "computing this projection transformation for arbitrary vectors in space, which requires multiplying that matrix by those vectors, is computationally identical to taking a dot product with u hat."
  Establishes: dot product as a measure of alignment, the operation attention uses (V16 [8:29]).

### 2.2 3Blue1Brown, calculus

**V8 The paradox of the derivative** (chapters: 4:32 Defining the derivative; 8:02 Tangent lines and notation; 10:38 Computing a derivative)
- [0:17] "...it's common for people to say that the derivative measures an instantaneous rate of change. But when you think about it, that phrase is actually an oxymoron."
- [8:11] "as dt approaches zero, and as those two points approach each other, the slope of the line approaches the slope of a line that's tangent to the graph at whatever point t we're looking at."
- [12:49] "the derivative of t cubed as a function of t is 3 * t squared."
  Establishes: derivative = slope of the tangent = ratio of a tiny output nudge to the tiny input nudge that caused it.

**V9 Visualizing the chain rule and product rule** (chapters: 1:48 Sum rule; 4:13 Product rule; 8:41 Chain rule; 14:36 Outro)
- [12:33] "two functions, g of x and h of x, the derivative of their composition, g of h of x, is going to be the derivative of g evaluated on h multiplied by the derivative of h. This pattern right here is what we usually call the chain rule."
  Establishes: the single calculus fact backprop needs.

### 2.3 3Blue1Brown, neural networks series

**V10 But what is a neural network?** (chapters: 0:00 Introduction example; 2:42 What are neurons?; 3:35 Introducing layers; 5:31 Why layers?; 8:38 Edge detection example; 11:34 Counting weights and biases; 12:30 How learning relates; 13:26 Notation and linear algebra; 15:17 Recap; 17:03 ReLU vs Sigmoid)
- [2:45] "Right now, when I say neuron, all I want you to think about is a thing that holds a number, specifically a number between zero and one." [3:25] "This number inside the neuron is called its activation." Input layer: "784 neurons in total" (28 by 28 pixels).
- [4:07] "In this network, I chose two hidden layers, each one with 16 neurons. And admittedly, that's kind of an arbitrary choice."
- [8:51] "...what we'll do is assign a weight to each one of the connections between our neuron and the neurons from the first layer. These weights are just numbers. Then, take all of those activations from the first layer and compute their weighted sum".
- [10:14] "a common function that does this is called the sigmoid function, also known as a logistic curve. Basically, very negative inputs end up close to zero, very positive inputs end up close to one".
- [10:54] "That additional number is called the bias. So, the weights tell you what pixel pattern this neuron in the second layer is picking up on, and the bias tells you how high the weighted sum needs to be before the neuron starts getting meaningfully active."
- [11:34] "With this hidden layer of 16 neurons, that's a total of 784 * 16 weights along with 16 biases." [12:14] "All said and done, this network has almost exactly 13,000 total weights and biases."
- [13:34] "Organize all of the activations from one layer into a column as a vector. Then organize all of the weights as a matrix, where each row of that matrix corresponds to the connections between one layer and a particular neuron in the next layer."
- [14:15] "By the way, so much of machine learning just comes down to having a good grasp of linear algebra." (he points to linear algebra chapter 3, which is V3)
- [15:36] "Really, the entire network is just a function, one that takes in 784 numbers as an input and spits out 10 numbers as an output."
- [17:38, guest Lisha Li] "relatively few modern networks actually use sigmoid anymore. It's kind of old school, right? or rather ReLU seems to be much easier to train. ... ReLU stands for rectified linear unit."
  Establishes: neuron = number; layer = vector; weights = matrix; the network is a function; sigmoid is historical, ReLU is what is used.

**V11 Gradient descent, how neural networks learn** (chapters: 1:49 Using training data; 3:01 Cost functions; 6:55 Gradient descent; 11:18 More on gradient vectors; 13:01 Analyzing the network; 16:37 Learning more)
- [3:22] "And to start things off, we're just going to initialize all of those weights and biases totally randomly."
- [3:22] "So what you do is you define a cost function ... what you do is add up the squares of the differences between each of those trash output activations [and the value you want]".
- [4:49] "the cost function is a layer of complexity on top of that. It takes as its input those 13,000 or so weights and biases, and it spits out a single number describing how bad those weights and biases are."
- [5:43] "if you can figure out the slope of the function where you are, then shift to the left if that slope is positive, and shift the input to the right if that slope is negative."
- [6:30] "if you make your step sizes proportional to the slope, then when the slope is flattening out towards the minimum, your steps get smaller and smaller. And that kind of helps you from overshooting." and "there's no guarantee that the local minimum you land in is going to be the smallest possible value of the cost function."
- [8:29] "The negative gradient of the cost function is just a vector. It's some direction inside this insanely huge input space that tells you which nudges to all of those numbers is going to cause the most rapid decrease to the cost function."
- [9:57] "This process of repeatedly nudging an input of a function by some multiple of the negative gradient is called gradient descent."
- [14:48] "...our network found itself a happy little local minimum that, despite successfully classifying most images, doesn't exactly pick up on the patterns that we might have hoped for." [15:28] on random-noise input "it confidently gives you some nonsense answer".
  Establishes: loss = one number; gradient descent = step against the gradient; random initialisation; the honest caveat that "edges then loops" is a hope, not what the trained network does.

**V12 Backpropagation, intuitively** (chapters: 0:23 Recap; 3:07 Intuitive walkthrough example; 9:33 Stochastic gradient descent; 12:28 Final words)
- [4:17] "the sizes of these nudges should be proportional to how far away each current value is from its Target value".
- [5:48] "neurons that fire together wire together" (he calls this Hebbian theory, an analogy "at least somewhat reminiscent", not the algorithm).
- [8:10] "you basically get a list of nudges that you want to happen to the second to last layer and once you have those you can recursively apply the same process ... moving backwards through the network".
- [9:46] "divide it into a whole bunch of mini batches let's say each one having 100 training examples then you compute a step according to the mini batch it's not going to be the actual gradient of the cost function ... but each mini batch does give you a pretty good approximation and more importantly it gives you a significant computational speed up".
- [10:17] "this technique is referred to as stochastic gradient descent".
  Establishes: backprop = how a single example wants to nudge every weight; mini-batch SGD = the practical loop.

**V13 Backpropagation calculus** (chapters: 0:38 The Chain Rule in networks; 3:56 Computing relevant derivatives; 5:39 Sensitivity to weights/biases; 6:42 Layers with additional neurons; 9:13 Recap)
- [0:26] "Let's just start off with an extremely simple network, one where each layer has a single neuron in it. So this particular network is determined by three weights and three biases".
- [2:44] "When you see this del W term, think of it as meaning some tiny nudge to W, like a change by 0.01. And think of this del C term as meaning whatever the resulting nudge to the cost is."
- [3:45] "This right here is the chain rule, where multiplying together these three ratios gives us the sensitivity of C to small changes in W L." Also: "The derivative of C with respect to AL works out to be two times AL minus Y."
- [5:46] "the sensitivity of Z to the previous activation comes out to be the weight WL."
- [8:15] "the neuron influences the cost function through multiple different paths."
- [9:03] "you have now looked deep into the heart of back propagation, the workhorse behind how neural networks learn."
  Establishes: the minimum calculus for backprop; multiple paths add, which is the same fact as micrograd's `+=` (K1 [1:25:19]).

**V14 Large Language Models explained briefly** (chapters: 0:00 How chatbots work; 1:28 Training and parameters; 3:18 Computational scale; 3:46 Pre-training and RLHF; 4:15 The role of GPUs; 4:42 Transformer architecture; 5:38 Attention mechanism)
- [0:01] "Suppose you also have this powerful magical machine that can take any text and provide a sensible prediction of what word comes next. You could then finish the script by feeding in what you have to the machine, ... and then repeating this over and over with a growing script".
- [1:01] "the output tends to look a lot more natural if you allow it to select less likely words along the way at random. So, what this means is even though the model itself is deterministic, a given prompt typically gives a different answer each time it's run."
- [2:01] "What puts the large in large language model is how they can have hundreds of billions of these parameters. No human ever deliberately sets those parameters. Instead, they begin at random, meaning the model just outputs gibberish, but they're repeatedly refined based on many example pieces of text."
- [3:15] "imagine that you could perform 1 billion additions and multiplications every single second. How long do you think that it would take for you to do all of the operations involved in training the largest language models?" [3:35] "The answer is actually much more than that. It's well over 100 million years."
- [3:57] "chatbots undergo another type of training, just as important, called reinforcement learning with human feedback."
- [4:17] "special computer chips that are optimized for running many, many operations in parallel, known as GPUs. ... Prior to 2017, most language models would process text one word at a time."
- [5:02] "What makes Transformers unique is their reliance on a special operation known as attention."
  Establishes: the 8-minute orientation. The 100-million-years figure is his rough statement; no model or FLOPs basis is given.

**V15 Transformers, the tech behind LLMs** (chapters: 0:00 Predict, sample, repeat; 3:03 Inside a transformer; 6:36 Chapter layout; 7:20 The premise of Deep Learning; 12:27 Word embeddings; 18:25 Embeddings beyond words; 20:22 Unembedding; 22:22 Softmax with temperature; 26:03 Up next)
- [0:00] "the initials GPT stand for generative pre-trained Transformer ... a Transformer is a specific kind of neural network a machine learning model and it's the core invention underlying the current boom in AI".
- [1:17] "that prediction takes the form of a probability distribution over many different chunks of text that might follow".
- [3:50] "this sequence of vectors then passes through an operation that's known as an attention block and this allows the vectors to talk to each other and pass information back and forth to update their values".
- [5:05] "you go back and forth between attention blocks and multi-layer perceptron blocks until at the very end the hope is that all of the essential meaning of the passage has somehow been baked into the very last Vector in the sequence".
- [8:54] "deep learning describes a class of models that in the last couple decades have proven to scale remarkably well what unifies them is that they all use the same training algorithm it's called back propagation".
- [10:09] "in deep learning these model parameters are almost always referred to as weights and this is because a key feature of these models is that the only way these parameters interact with the data being processed is through weighted sums."
- [11:24] "almost all of the actual computation looks like Matrix Vector multiplication".
- [12:40] "The model has a predefined vocabulary some list of all possible words say 50,000 of them and the first Matrix that we'll encounter known as the embedding Matrix has a single column for each one of these words".
- [13:57] "...directions in the space have a kind of semantic meaning" and [15:12] the King / woman / man example, with the caveat "the true embedding of Queen is actually a little farther off than this would suggest".
- [16:28] "how the dot product of two vectors can be thought of as a way to measure how well they align".
- [17:43] "using the gpt3 numbers the vocabulary size specifically is 50257 and again technically this consists not of words per se but of tokens and the embedding Dimension is 12,288. Multiplying those tells us this consists of about 617 million weights".
- [21:30] "it turns out to be much more efficient if you use each one of those vectors in the final layer to simultaneously make a prediction for what would come immediately after it".
- [22:46] "softmax is the standard way to turn an arbitrary list of numbers into a valid distribution" (raise e to each number, sum, divide).
- [24:01] "when T is larger you give more weight to the lower values meaning the distribution is a little bit more uniform and if T is smaller then the bigger values will dominate more aggressively"; "t equal to Zero means all of the weight goes to that maximum value".
- [25:16] "people often refer to the inputs as logits".
  Establishes: the GPT forward pass in outline; GPT-3 numbers for the embedding matrix.

**V16 Attention in transformers, step-by-step** (chapters: 1:39 Motivating examples; 4:29 The attention pattern; 11:08 Masking; 12:42 Context size; 13:10 Values; 15:44 Counting parameters; 18:21 Cross-attention; 19:19 Multiple heads; 22:16 The output matrix; 23:19 Going deeper)
- [5:57] "you might imagine each noun like creature asking the question hey are there any adjectives sitting in front of me" (his illustration; he warns the true behaviour "is much harder to parse").
- [8:29] "to measure how well each key matches each query you compute a DOT product between each possible key query pair".
- [10:15] "we call this grid an attention pattern ... in the original Transformer paper ... for numerical stability it happens to be helpful to divide all of these v[alues ...]".
- [12:26] "this process is called masking ... you do always apply this masking to prevent later tokens from influencing earlier ones" and "its size is equal to the square of the context size so this is why context size can be a really huge bottleneck for large language models".
- [13:42] "the value Matrix ... the result of this is what you would call a value vector and this is something that you add to the embedding of the [other] word".
- [15:55] "key and query matrices each have 12,288 columns matching the embedding Dimension and 128 rows matching the dimension of that smaller key query space. This gives us an additional 1.5 million or so parameters for each one".
- [18:53] self- vs cross-attention: "the key and query Maps act on different data sets in a model doing translation for example the keys might come from one language while the queries come from another ... there would typically be no masking".
- [21:41] "with 96 heads each including its own variation of these four matrices each block of multi-headed detention ends up with around 600 million parameters".
- [24:18] "gpt3 includes 96 distinct layers ... which brings the total sum to just under 58 billion distinct parameters devoted to all of the attention heads that is a lot to be sure but it's only about a third of the 175 billion that are in the network in total".
  Establishes: Q, K, V, the attention pattern, masking, quadratic cost in context length, multi-head, and where GPT-3's parameters sit.

**V17 How might LLMs store facts** (chapters: 2:15 Quick refresher; 6:07 Inside a multilayer perceptron; 15:38 Counting parameters; 17:04 Superposition)
- [10:52] "the rectified linear unit or ReLU ... it very directly mimics the behavior of an AND gate."
- [15:51] "this up projection matrix has just under 50,000 rows, and that each row matches the size of the embedding space, which for GPT-3 is 12,288. Multiplying those together, it gives us 604 million parameters just for that matrix. And the down projection has the same number of parameters just with a transposed shape. So, together, they give about 1.2 billion parameters."
  (The caption says "just under 50,000 rows" as spoken. Compare P1 Eq. 2: inner dimension 2048 = 4 x 512. That GPT-3's inner dimension is 4 x 12,288 is my arithmetic from 604M / 12,288, not a quote.)
- [17:53] "superposition. This is a hypothesis that might help to explain both why the models are especially hard to interpret, and also why they scale surprisingly well." [19:59] "the number of vectors you can cram into a space that are nearly perpendicular like this grows exponentially with the number of dimensions."
  Establishes: the MLP block holds most of the remaining parameters; superposition is presented by the author as a hypothesis.

### 2.4 Karpathy, Zero to Hero and talks

**K1 micrograd** (chapters: 0:25 micrograd overview; 8:08 derivative of a simple function with one input; 14:12 derivative of a function with multiple inputs; 19:09 starting the core Value object of micrograd and its visualization; 32:10 manual backpropagation example #1: simple expression; 52:52 manual backpropagation example #2: a neuron; 1:09:02 implementing the backward function for each operation; 1:17:32 ... for a whole expression graph; 1:22:28 fixing a backprop bug when one node is used multiple times; 1:39:31 doing the same thing but in PyTorch; 1:43:55 building out a neural net library (multi-layer perceptron); 1:51:04 creating a tiny dataset, writing the loss function; 2:01:12 doing gradient descent optimization manually, training the network; 2:14:03 summary of what we learned; 2:16:46 walkthrough of the full code of micrograd on github)
- [0:00] "i'd like to show you what neural network training looks like under the hood so in particular we are going to start with a blank jupiter notebook and by the end of this lecture we will define and train in neural net".
- [0:57] "backpropagation is this algorithm that allows you to efficiently evaluate the gradient of some kind of a loss function with respect to the weights of a neural network and what that allows us to do then is we can iteratively tune the weights of that neural network to minimize the loss function".
- [3:19] "it's going to start at g and it's going to go backwards through that expression graph and it's going to recursively apply the chain rule from calculus".
- [4:33] "neural networks are just mathematical expressions".
- [6:00] "if you actually want to train bigger networks you have to be using these tensors but none of the math changes this is done purely for efficiency".
- [7:35] "there's a lot of power that comes from only 150 lines of code and that's all you need to understand to understand neural network training and everything else is just efficiency".
- [41:50] "if a variable z depends on a variable y which itself depends on the variable x then z depends on x as well obviously through the intermediate variable y". [50:37] "we just go through and recursively multiply on the local derivatives".
- [1:22:32] the shared-node bug: "a plus a ... there's two arrows on top of each other". [1:25:19] fix: "we have to accumulate these gradients these gradients add and so instead of setting those gradients we can simply do plus equals".
- [2:02:05] "in gradient descent we are thinking of the gradient as a vector pointing in the direction of increased loss and so in gradient descent we are modifying p data by a small step size in the direction of the gradient [then the sign is fixed]".
- [2:06:30] "if you try to make it too big of a step you may actually overstep".
- [2:11:03] "you forgot to zero grad before that backward ... all of the backward operations do a plus equals on the grad and so these gradients just add up and they never get reset to zero".
  Establishes: autograd, MLP and SGD in about 150 lines; four classic beginner bugs.

**K2 makemore part 1** (chapters: 3:03 reading and exploring the dataset; 12:45 counting bigrams in a 2D torch tensor ("training the model"); 24:02 sampling from the model; 36:17 vectorized normalization of the rows, tensor broadcasting; 50:14 loss function (the negative log likelihood of the data under our model); 1:00:50 model smoothing with fake counts; 1:02:57 PART 2: the neural network approach; 1:10:01 feeding integers into neural nets? one-hot encodings; 1:13:53 the "neural net": one linear layer of neurons implemented with matrix multiplication; 1:18:46 transforming neural net outputs into probabilities: the softmax; 1:47:49 note 1: one-hot encoding really just selects a row of the next Linear layer's weight matrix; 1:50:18 note 2: model smoothing as regularization loss)
- [2:05] "we're actually going to implement a large number of character level language models ... very simple bigram and bag of word models, multi-layer perceptrons, recurrent neural networks, all the way to modern transformers. In fact, the transformer that we will build will be basically the equivalent transformer to GPT-2".
- [5:48] "in a bigram language model, we're always working with just two characters at a time".
- [9:30] "the simplest way in the bigram language models is to simply do it by counting."
- [56:55] "negative log likelihood is a very nice loss function because um the lowest it can get is zero. And the higher it is, the worse off the predictions are that you're making."
- [59:59] "2.45 over the entire training set" (bigram loss on names.txt).
- [1:10:44] "In one-hot encoding, uh we take an integer like 13 and we create a vector that is all zeros except for the 13th dimension, which we turn to a one."
- [1:23:03] "Another word for this that is often used is so-called logits. These are logits, log counts."
- [1:45:01] "...we come to about 2.4 6, 2.45, etc. And that makes sense because fundamentally, we're not taking any additional information. We're still just taking in the previous character and trying to predict the next one."
- [1:47:56] "multiplying that one-hot vector with W actually ends up plucking out the fifth row of W."
  Establishes: a counting model and a one-layer neural net trained by gradient descent land on the same loss; embedding lookup = one-hot times a matrix.

**K3 makemore part 2: MLP** (chapters: 1:48 Bengio et al. 2003 (MLP language model) paper walkthrough; 12:19 implementing the embedding lookup table; 29:53 implementing the negative log likelihood loss; 32:49 introducing F.cross_entropy and why; 37:56 implementing the training loop, overfitting one batch; 41:25 training on the full dataset, minibatches; 45:40 finding a good initial learning rate; 53:20 splitting up the dataset into train/val/test splits and why; 1:05:27 visualizing the character embeddings)
- [2:00] "this modeling approach that we're going to adopt follows this paper Bengio et al. 2003".
- [12:19] "we have 27 possible characters, and we're going to embed them in a lower dimensional space. In the paper, they have 17,000 words, and they embed them in uh spaces as small dimensional as 30."
- [35:08] cross_entropy "can also be significantly more um numerically well-behaved".
- [43:37] "because we're only dealing with mini batches, the quality of our gradient is lower."
- [47:33] "we're stepping linearly between the exponents of these learning rates" (sweep from 10^-3 to 10^0).
  Establishes: embeddings as a learned table, learning-rate sweep, train/val/test.

**K4 makemore part 3** (captions not retrieved; chapters only): 4:19 fixing the initial loss; 12:59 fixing the saturated tanh; 27:53 calculating the init scale: "Kaiming init"; 40:40 batch normalization; 1:32:07 the fully linear case of no non-linearities; 1:39:55 viz #4: update:data ratio over time. Pointer only. No claim about content.

**K5 Let's build GPT** (captions not retrieved; chapters only, verbatim from the video metadata):
0:00 intro: ChatGPT, Transformers, nanoGPT, Shakespeare; 7:52 reading and exploring the data; 9:28 tokenization, train/val split; 14:27 data loader: batches of chunks of data; 22:11 simplest baseline: bigram language model, loss, generation; 34:53 training the bigram model; 38:00 port our code to a script; 42:13 version 1: averaging past context with for loops, the weakest form of aggregation; 47:11 the trick in self-attention: matrix multiply as weighted aggregation; 51:54 version 2: using matrix multiply; 54:42 version 3: adding softmax; 58:26 minor code cleanup; 1:00:18 positional encoding; 1:02:00 THE CRUX OF THE VIDEO: version 4: self-attention; 1:11:38 note 1: attention as communication; 1:12:46 note 2: attention has no notion of space, operates over sets; 1:13:40 note 3: there is no communication across batch dimension; 1:14:14 note 4: encoder blocks vs. decoder blocks; 1:15:39 note 5: attention vs. self-attention vs. cross-attention; 1:16:56 note 6: "scaled" self-attention. why divide by sqrt(head_size); 1:19:11 inserting a single self-attention block to our network; 1:21:59 multi-headed self-attention; 1:24:25 feedforward layers of transformer block; 1:26:48 residual connections; 1:32:51 layernorm (and its relationship to our previous batchnorm); 1:37:49 scaling up the model! creating a few variables. adding dropout; 1:42:39 encoder vs. decoder vs. both (?) Transformers; 1:46:22 super quick walkthrough of nanoGPT, batched multi-headed self-attention; 1:48:53 back to ChatGPT, GPT-3, pretraining vs. finetuning, RLHF; 1:54:32 conclusions.
  Establishes: the order in which this video builds the transformer (average the past with a loop, then a matrix multiply, then softmax, then self-attention, then block parts). What he says is NOT quoted.

**K6 Let's build the GPT Tokenizer** (chapters: 5:50 tokenization by example in a Web UI (tiktokenizer); 14:56 strings in Python, Unicode code points; 18:15 Unicode byte encodings, ASCII, UTF-8, UTF-16, UTF-32; 23:50 Byte Pair Encoding (BPE) algorithm walkthrough; 27:02 starting the implementation; 34:58 training the tokenizer: adding the while loop, compression ratio; 39:20 tokenizer/LLM diagram: it is a completely separate stage; 42:47 decoding tokens to strings; 48:21 encoding strings to tokens; 57:36 regex patterns to force splits across categories; 1:11:38 tiktoken library intro; 1:18:26 special tokens; 1:25:28 minbpe exercise time!; 1:28:42 sentencepiece library intro; 1:43:27 how to set vocabulary set?; 1:51:41 revisiting and explaining the quirks of LLM tokenization; 2:10:20 final recommendations)
- [1:34] "if we have 65 possible tokens then this embedding table is going to have 65 rows and roughly speaking we're taking the integer associated with every single single token we're using that as a lookup into this table and we're plucking out the corresponding row and this row is a uh is trainable parameters that we're going to train using back propagation".
- [7:24] "127 is feeding in as a single token into the large language model but the um number 677 will actually feed in as two separate tokens ... it's is all completely arbitrary".
- [12:21] "gpt2 tokenizer creates a token count of 300 for this string here we can change it to CL 100K base which is the GPT for tokenizer and we see that the token count drops to 185".
- [21:33] with a byte-level vocabulary "the embeding table is going to be tiny and the prediction at the top at the final layer is going to be very tiny but our sequences are very long and remember that we have pretty finite um context length".
- [26:36] "we're going to iteratively start minting new tokens appending them to our vocabulary and replacing things and in this way we're going to end up with a compressed training data set".
- [35:58] "we already have 256 tokens for the raw bytes and to reach 276 we have to do 20 merges".
- [40:16] "the tokenizer is a translation layer between raw text which is as we saw the sequence of Unicode code points it can take raw text and turn it into a token sequence and vice versa".
- [58:43] why regex splitting is added: otherwise "you're combining kind of semantics with uation [punctuation] and this uh feels suboptimal".
- [1:14:23] GPT-4 "will never merge numbers that are in low in more than three digits only up to three digits of numbers will ever be merged" ... "we don't really know why they do any of this stuff uh because none of this is documented".
- [1:18:32] "the length of this is 50257" (GPT-2 encoder).
- [1:45:37] "if you have a very large vocabulary size say we have a million uh tokens then every one of these tokens is going to come up more and more rarely in the training data".
- [1:52:30] "how many letters L are there in the word default style ... it thinks there are three and actually there are four".
- [1:56:44] "the encoding efficiency of the tokenizer for handling spaces in Python is terrible and every single space is an individual token and this dramatically reduces the context length that the model can attend to".
- [2:07:50] SolidGoldMagikarp: the token exists in the vocabulary but "never occurs" in the language model's own training set.
  Establishes: the BPE algorithm, the vocab-size trade-off, the regex pre-split, and well-known failure modes with his examples.

**K7 Let's reproduce GPT-2 (124M)** (chapters: 3:39 exploring the GPT-2 (124M) OpenAI checkpoint; 13:47 SECTION 1: implementing the GPT-2 nn.Module; 52:53 cross entropy loss; 56:42 optimization loop: overfit a single batch; 1:06:14 parameter sharing wte and lm_head; 1:13:47 model initialization: std 0.02, residual init; 1:22:18 SECTION 2: Let's make it fast. GPUs, mixed precision, 1000ms; 1:28:14 Tensor Cores, timing the code, TF32 precision, 333ms; 1:39:38 float16, gradient scalers, bfloat16, 300ms; 1:48:15 torch.compile, Python overhead, kernel fusion, 130ms; 2:00:18 flash attention, 96ms; 2:06:54 nice/ugly numbers. vocab size 50257 -> 50304, 93ms; 2:14:55 SECTION 3: hyperpamaters, AdamW, gradient clipping; 2:21:06 learning rate scheduler: warmup + cosine decay; 2:26:21 batch size schedule, weight decay, FusedAdamW, 90ms; 2:34:09 gradient accumulation; 2:46:52 distributed data parallel (DDP); 3:10:21 datasets used in GPT-2, GPT-3, FineWeb (EDU); 3:28:23 evaluation: HellaSwag, starting the run; 3:43:05 SECTION 4: results in the morning! GPT-2, GPT-3 repro)
- [2:20] "today you can reproduce this model in roughly an hour or probably less even and it will cost you about 10 bucks if you want to do this on the cloud" and [2:52] "if you pay $10 for that computer you wait about an hour or less you can actually achieve a model that is as good as this model that open ey released".
- [1:23:21] his machine: "a100 80 GB sxm". [2:46:52] "I am paying for eight gpus here".
- [1:36:25] "tokens per second is the objective measure that we actually really care about".
- [1:46:54] "we used to be somewhere around 50,000 tokens per second we're now at 55 ... we have dropped down the precision as far as we can with my current GPU which is a100". (the chapter titles carry the ms per step: 1000, 333, 300, 130, 96, 93, 90.)
- [1:54:22] "pytorch without using torch compile doesn't know to optimize this because it doesn't know what kind of operations you're running later ... torch compile sees your entire code".
- [2:00:26] "flash attention comes from this paper from uh Stanford in 2022 ... flash attention is a kernel Fusion operation".
- [2:19:54] "a cosine DK learning rate schedule um it's got a warm-up and it's got a cosine DEC to 10% over some Horizon".
- [2:35:28] on batch size: "this is the badge size in the number of tokens ... 0.5 E6 ... divide 1024 this would need about a 488 match size" (a batch of about 0.5M tokens; gradient accumulation is how it fits).
- [3:13:43] "we're going to train on uh 10 billion sample of the fine web edu because empirically in my previous few experiments this actually suffices to really get close to gpt2 Performance".
- [3:19:31] warmup: "the GPT three paper says that they warm up the learning rate over 375 million tokens ... 375 E6 tokens divide uh 2 to the 19 is 715 steps". (The caption garbles the total step count as "1973 steps" and "19,731"; do not quote the step count from the caption. 10e9 / 2^19 = 19,073 is my arithmetic.)
- [3:44:44] "we basically surpassed the gbt2 24m uh model right here ... with only training on 10 billion tokens while gpt2 was trained on 100 billion tokens". He then lists reasons the comparison is not clean (all-English data, an old HellaSwag eval).
- [3:58:54] llm.c "running at about 223,000 tokens per second here and about 185,000 tokens per second here"; "the losses and Norms that are printed between these two are identical".
  Establishes: what a small-GPT pretraining recipe contains, and the "about an hour, about $10" claim (on an 8-GPU rented node).

**K8 Intro to Large Language Models** (chapters: 0:20 LLM Inference; 4:17 LLM Training; 8:58 LLM dreams; 11:22 How do they work?; 14:14 Finetuning into an Assistant; 17:52 Summary so far; 25:43 LLM Scaling Laws; 27:43 Tool Use; 35:00 Thinking, System 1/2; 42:15 LLM OS; 45:43 LLM Security Intro)
- [0:21] "a large language model is just two files right ... the Llama 270b model".
- [1:51] "every one of those parameters is stored as 2 bytes and so therefore the parameters file here is 140 gigabytes and it's two bytes because this is a float 16 number as the data type".
- [2:37] "you can take these two files and you can take your MacBook ... you compile your C code you get a binary that you can point at the parameters and you can talk to this language model".
- [3:23] "this was not actually ... running a 70 billion parameter model it was only running a 7 billion parameter Model A 70b would be running about 10 times slower".
- [4:50] "10 terab of text ... you need about 6,000 gpus and you would run this for about 12 days uh to get a llama 270b and this would cost you about $2 million" and [5:21] "a zip file of the internet ... 140 GB so you can see that the compression ratio here is roughly like 100x ... this is not exactly a zip file because a zip file is lossless compression What's Happening Here is a lossy compression".
- [6:23] "these training runs today are many tens or even potentially hundreds of millions of dollars". (his spoken statement, Nov 2023)
- [7:08] "this neural network might predict that in this context of ... the next word will probably be a Matt with say 97% probability ... there's a very close relationship between prediction and compression".
- [10:51] "some kind of a lossy compression of the internet ... hallucinating or like dreaming internet text".
- [13:25] "mostly inscrutable artifacts they're not similar to anything else you might ... built in an engineering discipline".
- [14:17] "the first stage of training we call that stage pre-training ... the second stage of training which we call fine-tuning and this is where we obtain what we call an assistant model". [16:17] fine-tuning uses "many fewer documents for example 100,000 but all these documents now are conversations and they should be very high quality".
- [25:47] "the performance of these large language models in terms of the accuracy of the next word prediction task is a remarkably smooth well behaved and predictable function of only two variables you need to know n the number of parameters in the network and D the amount of text that you're going to train on".
- [43:59] "this context window is your finite precious resource of your working memory of your language model".
  Establishes: the two-file mental model; 70B x 2 bytes = 140 GB; the 6,000 GPU / 12 day / $2M figures as spoken in Nov 2023.

**K9 Deep Dive into LLMs like ChatGPT** (chapters: 1:00 pretraining data; 7:47 tokenization; 14:27 neural network I/O; 20:11 neural network internals; 26:01 inference; 31:09 GPT-2: training and inference; 42:52 Llama 3.1 base model inference; 59:23 pretraining to post-training; 1:01:06 post-training data; 1:46:56 models need tokens to think; 2:01:11 tokenization revisited: models struggle with spelling; 2:07:28 supervised finetuning to reinforcement learning; 2:14:42 reinforcement learning; 2:27:47 DeepSeek-R1; 2:48:26 RLHF)
- [2:37] "about 44 terabytes in this example"; [14:45] "about a 15 trillion token sequence".
- [25:07] "from input to Output with no memory it's just a stateless".
- [32:06] GPT-2 "had 1.6 billion parameters ... the maximum context length here was 1,24 [1,024] tokens".
- [1:58:51] "a single forward pass of a network ... there's not that much computation that can happen there".
  Establishes: the later, longer version of K8's picture; bridge to the post-training track. Only these passages were read.

**K10 State of GPT** (no captions; chapters only): 0:00 Introduction to GPT; 1:26 Pre-training phase; 8:11 Base model capabilities; 11:38 Supervised fine-tuning; 13:16 Reinforcement learning; 16:56 Model ecosystem; 20:16 Prompting techniques; 29:06 Advanced application; 37:12 Best practices and closing. No claims.

### 2.5 Karpathy repos

**R1 micrograd README**
- "A tiny Autograd engine (with a bite! :)). Implements backpropagation (reverse-mode autodiff) over a dynamically built DAG and a small neural networks library on top of it with a PyTorch-like API. Both are tiny, with about 100 and 50 lines of code respectively. The DAG only operates over scalar values".
- `pip install micrograd`. Example output in README: `24.7041` (g.data), `138.8338` (a.grad), `645.5773` (b.grad). Demo: "a 2-layer neural net with two 16-node hidden layers" on the moon dataset, "using SGD for optimization".
- "To run the unit tests you will have to install PyTorch ... `python -m pytest`."
- "see microgpt ... pure, dependency-free Python ... is the complete algorithm in a single file — everything else is just efficiency."
  Establishes: runs on a laptop CPU; 24.7041 agrees with the "24.7" spoken in K1 [3:03].

**R2 makemore README**: "makemore takes one text file as input, where each line is assumed to be one training thing, and generates more things like it. Under the hood, it is an autoregressive character-level language model, with a wide choice of models from bigrams all the way to a Transformer (exactly as seen in GPT)." Commands: `python makemore.py -i names.txt -o names`; `python makemore.py -i names.txt -o names --sample-only`. "The default model is a super tiny 200K param transformer"; "Training does not require any special hardware, it runs on my Macbook Air and will run on anything else, but if you have a GPU then training will fly faster." Test logprob "~1.92" for defaults. names.txt = "the most common 32K names takes from ssa.gov for the year 2018".

**R3 nanoGPT README**
- Banner: "**Update Nov 2025** nanoGPT has a new and improved cousin called nanochat. It is very likely you meant to use/find nanochat instead. nanoGPT (this repo) is now very old and deprecated but I will leave it up for posterity."
- "`train.py` reproduces GPT-2 (124M) on OpenWebText, running on a single 8XA100 40GB node in about 4 days of training."
- Install: `pip install torch numpy transformers datasets tiktoken wandb tqdm`.
- GPU quick start: `python data/shakespeare_char/prepare.py`, `python train.py config/train_shakespeare_char.py` ("6-layer Transformer with 6 heads ... 384 feature channels ... context size of up to 256 characters. On one A100 GPU this training run takes about 3 minutes and the best validation loss is 1.4697"), `python sample.py --out_dir=out-shakespeare-char`.
- CPU quick start, verbatim: `python train.py config/train_shakespeare_char.py --device=cpu --compile=False --eval_iters=20 --log_interval=1 --block_size=64 --batch_size=12 --n_layer=4 --n_head=4 --n_embd=128 --max_iters=2000 --lr_decay_iters=2000 --dropout=0.0` then "This still runs in about ~3 minutes, but gets us a loss of only 1.88"; sample with `python sample.py --out_dir=out-shakespeare-char --device=cpu`. (Author's laptop, not the reader's.)
- GPT-2 124M: `python data/openwebtext/prepare.py`; `torchrun --standalone --nproc_per_node=8 train.py config/train_gpt2.py` ("at least an 8X A100 40GB node ... about 4 days ... loss of ~2.85").
  Establishes: a CPU-runnable GPT lab; the repo's own deprecation notice.

**R4 build-nanogpt README**: "today, reproducing it is a matter of ~1hr and ~$10. You'll need a cloud GPU box if you don't have enough". "this repo/video this does not cover Chat finetuning". Points to litGPT and TinyLlama "for more production-grade runs". Errata include the `register_buffer` leftover and `npt.astype(np.int32)`.

**R5 minbpe README**: "Minimal, clean code for the (byte-level) Byte Pair Encoding (BPE) algorithm commonly used in LLM tokenization." Classes `BasicTokenizer`, `RegexTokenizer`, `GPT4Tokenizer` ("exactly reproduces the tokenization of GPT-4 in the tiktoken library"). Usage: `tokenizer = BasicTokenizer()`, `tokenizer.train(text, 256 + 3) # 256 are the byte tokens, then do 3 merges`; `from minbpe import GPT4Tokenizer` (needs `pip install tiktoken`). "Sennrich et al. 2015 is cited as the original reference for the use of BPE in NLP applications."

**R6 nn-zero-to-hero README**: Lecture 1 "Assumes basic knowledge of Python and a vague recollection of calculus from high school." Lecture 4: "Residual connections and the Adam optimizer remain notable todos for later video." Notebooks live under `lectures/` (for example `lectures/makemore/makemore_part1_bigrams.ipynb`, `makemore_part2_mlp.ipynb`, `makemore_part3_bn.ipynb`). "Every lecture also has a set of exercises included in the video description."

**R7 llm.c README**: "LLMs in simple, pure C/CUDA with no need for 245MB of PyTorch or 107MB of cPython." CPU quick start verbatim: `chmod u+x ./dev/download_starter_pack.sh`, `./dev/download_starter_pack.sh`, `make train_gpt2`, `OMP_NUM_THREADS=8 ./train_gpt2`; it fine-tunes GPT-2 124M on tinyshakespeare: "train for 40 steps on tineshakespeare with AdamW (using batch size 4, context length only 64)". "unless you have a beefy CPU (and can crank up the number of OMP threads in the launch command), you're not going to get that far on CPU training LLMs, but it might be a good demo/reference."

**R8 nanochat README** (read in full; leaderboard entries run to Mar 14 2026)
- "nanochat is the simplest experimental harness for training LLMs. It is designed to run on a single GPU node ... you can train your own GPT-2 capability LLM (which cost ~$43,000 to train in 2019) for only $48 (~2 hours of 8XH100 GPU node) and then talk to it over a simple CLI. On a spot instance, the total cost can be closer to ~$15."
- Leaderboard: "0 | 168 hours | - | 0.2565 | Original OpenAI GPT-2 checkpoint | 2019"; "6 | 1.65 | 0.71800 | 0.2626 | autoresearch round 2 | Mar 14 2026". "The primary metric ... 'time to GPT-2' - the wall clock time needed to outperform the GPT-2 (1.6B) CORE metric on an 8XH100 GPU node. The GPT-2 CORE score is 0.256525." "at the current ~$3/GPU/hr, an 8XH100 node is ~$24/hr, so 2 hours is ~$48."
- Setup: `uv sync --extra gpu` ("CUDA (A100/H100/etc.)") or `uv sync --extra cpu` ("CPU-only / MPS"), `source .venv/bin/activate`. Run: `bash runs/speedrun.sh` ("~1.5 hours"); chat: `python -m scripts.chat_cli`. "The speedrun is a 4e19 FLOPs capability model so it's a bit like talking to a kindergartener".
- "All code will run just fine on even a single GPU by omitting `torchrun`, and will produce ~identical results (code will automatically switch to gradient accumulation), but you'll have to wait 8 times longer." "If your GPU(s) have less than 80GB ... `--device-batch-size`".
- "nanochat is written and configured around one single dial of complexity - the depth of the transformer." Quick experiment: `OMP_NUM_THREADS=1 torchrun --standalone --nproc_per_node=8 -m scripts.base_train -- --depth=12 --run="d12" --model-tag="d12" --core-metric-every=999999 --sample-every=-1 --save-every=-1` ("~5 min pretraining runs ... 12-layer model (GPT-1 sized)").
- "Running on CPU / MPS: The script runs/runcpu.sh ... dramatically shrinks the LLM ... a few ten minutes of training. You will not get strong results in this way."
- Precision: "CUDA SM 80+ (A100, H100, ...) | bfloat16"; "CUDA SM < 80 (V100, T4, ...) | float32 ... fp16 available via NANOCHAT_DTYPE=float16 (uses GradScaler)"; "CPU / MPS | float32".
  Establishes: the current cost of "GPT-2 capability" with a stated cost basis. No mention of Colab.

**R9 microgpt post (2026-02-12) and R10 microgpt.py**
- "a single file of 200 lines of pure Python with no dependencies that trains and inferences a GPT. This file contains the full algorithmic content of what is needed: dataset of documents, tokenizer, autograd engine, a GPT-2-like neural network architecture, the Adam optimizer, training loop, and inference loop. Everything else is just efficiency."
- Dataset: "32,000 names, one per line" (downloads names.txt from the makemore repo). Config shown: `n_embd = 16`, `n_head = 4`, `n_layer = 1`, `block_size = 16`. Output shown: "num docs: 32033", "vocab size: 27", "num params: 4192", "step 1 / 1000 | loss 3.3660"; loss goes "down to around 2.37". "The script takes about 1 minute to run on my macbook." Adam with `learning_rate, beta1, beta2, eps_adam = 0.01, 0.85, 0.99, 1e-8`, `num_steps = 1000`; inference `temperature = 0.5` with a KV cache.
- rmsnorm is described as "a simpler variant of the LayerNorm used in the original GPT-2".
- "Real stuff" (verbatim): "microgpt has 4,192 parameters. GPT-4 class models have hundreds of billions."; "Modern LLMs also incorporate a few more types of lego blocks ... RoPE (Rotary Position Embeddings) instead of learned position embeddings, GQA (Grouped Query Attention) to reduce KV cache size, gated linear activations instead of ReLU, Mixture of Experts (MoE) layers, etc. But the core structure of Attention (communication) and MLP (computation) interspersed on a residual stream is well-preserved."; "production training uses large batches (millions of tokens per step), gradient accumulation, mixed precision (float16/bfloat16)"; "Scaling laws (e.g. Chinchilla) guide how to allocate a fixed compute budget between model size and number of training tokens."; "SFT (Supervised Fine-Tuning): you simply swap the documents for curated conversations and keep training ... Second, RL"; "batching requests together, KV cache management and paging (vLLM, etc.), speculative decoding for speed, quantization (running in int8/int4 instead of float16) to reduce memory, and distributing the model across multiple GPUs."
  Establishes: the best single laptop lab in the track; an explicit author-written map from this track to the later ones. I did not run it.

### 2.6 Papers

**P1 Attention Is All You Need** (section numbers as in the paper)
- 3.2.1 Eq. 1: "Attention(Q, K, V) = softmax(QK^T / sqrt(d_k)) V" and the text "divide each by sqrt(dk), and apply a softmax function to obtain the weights on the values".
- 3.2.2: "In this work we employ h = 8 parallel attention layers, or heads. For each of these we use dk = dv = dmodel/h = 64. Due to the reduced dimension of each head, the total computational cost is similar to that of single-head attention with full dimensionality." and "Multi-head attention allows the model to jointly attend to information from different representation subspaces at different positions. With a single attention head, averaging inhibits this."
- 3.3 Eq. 2: "FFN(x) = max(0, xW1 + b1)W2 + b2 ... The dimensionality of input and output is dmodel = 512, and the inner-layer has dimensionality dff = 2048."
- 3.1: "The encoder is composed of a stack of N = 6 identical layers." "We employ a residual connection around each of the two sub-layers, followed by layer normalization."
- 3.5: sinusoidal encoding: "The wavelengths form a geometric progression from 2pi to 10000 * 2pi."
- 5.2: "We trained our models on one machine with 8 NVIDIA P100 GPUs. For our base models ... each training step took about 0.4 seconds. We trained the base models for a total of 100,000 steps or 12 hours." Table 2, base model training cost: 3.3 x 10^18 FLOPs.
  Establishes: the original block recipe and sizes; V16 explains this same formula. The original is post-norm (norm after the residual); R9 notes modern models changed several blocks.

**P2 Kaplan et al. 2020**
- Abstract: "The loss scales as a power-law with model size, dataset size, and the amount of compute used for training, with some trends spanning more than seven orders of magnitude. Other architectural details such as network width or depth have minimal effects within a wide range." and "optimally compute-efficient training involves training very large models on a relatively modest amount of data and stopping significantly before convergence."
- Section 1: "Performance depends strongly on scale, weakly on model shape" and "Performance has a power-law relationship with each of the three scale factors N, D, C when not bottlenecked by the other two, with trends spanning more than six orders of magnitude".
- Section 2.1: "Accounting for the backwards pass (approximately twice the compute as the forwards pass), we then define the estimated non-embedding compute as C ~ 6N floating point operators per training token." (N = non-embedding parameters.)
  Establishes: the 6N FLOPs-per-token rule and the original scaling-law claim, later revised by P3.

**P3 Chinchilla**
- Abstract: "for compute-optimal training, the model size and the number of training tokens should be scaled equally: for every doubling of model size the number of training tokens should also be doubled."
- Introduction: "an optimal model should be 4 times smaller, while being training on 4 times more tokens. We verify this by training a more compute-optimal 70B model, called Chinchilla, on 1.4 trillion tokens."
- Table: LaMDA 137B / 168B tokens; GPT-3 175B / 300B; Jurassic 178B / 300B; Gopher 280B / 300B; MT-NLG 530B / 270B; Chinchilla 70B / 1.4T. "Chinchilla reaches a state-of-the-art average accuracy of 67.5% on the MMLU benchmark, greater than a 7% improvement over Gopher."
- The "20 tokens per parameter" rule of thumb is NOT in the text I read. 1.4T / 70B = 20 is my arithmetic.

**P4 GPT-3**
- Table 2.1 row: "GPT-3 175B or 'GPT-3' | 175.0B | 96 | 12288 | 96 | 128 | 3.2M | 0.6 x 10^-4" (params, layers, d_model, heads, d_head, batch size in tokens, learning rate). Caption: "All models were trained for a total of 300 billion tokens."
- Fig. 2.2 caption: "although GPT-3 3B is almost 10x larger than RoBERTa-Large (355M params), both models took roughly 50 petaflop/s-days of compute during pre-training." Later: "175B consumed several thousand petaflop/s-days of compute during pre-training".
- Training mix table: "Common Crawl (filtered) | 410 billion | 60%".
  Establishes: the exact numbers V15/V16/V17 use.

**P5 BPE (Sennrich et al.)**: "Byte Pair Encoding (BPE) (Gage, 1994) is a simple data compression technique that iteratively replaces the most frequent pair of bytes in a sequence with a single, unused byte. We adapt this [...]". Establishes: BPE began as compression; matches K6 [26:36].

**P7 Llama 3**: "our flagship language model was pre-trained using 3.8 x 10^25 FLOPs, almost 50x more than the largest version of Llama 2. Specifically, we pre-trained a flagship model with 405B trainable parameters on 15.6T text tokens." "Llama 3 405B uses an architecture with 126 layers, a token representation dimension of 16,384, and 128 [...]". "Llama 3 405B is trained on up to 16K H100 GPUs, each running at 700W TDP with 80GB HBM3". Cross-check (my arithmetic): 6 x 405e9 x 15.6e12 = 3.79e25, consistent with "3.8 x 10^25".

**P8 DeepSeek-V3**: "DeepSeek-V3, a strong Mixture-of-Experts (MoE) language model with 671B total parameters with 37B activated for each token." "training DeepSeek-V3 on each trillion tokens requires only 180K H800 GPU hours, i.e., 3.7 days on our cluster with 2048 H800 GPUs." "DeepSeek-V3 costs only 2.788M GPU hours for its full training. Assuming the rental price of the H800 GPU is $2 per GPU hour, our total training costs amount to only $5.576M. Note that the aforementioned costs include only the official training of DeepSeek-V3, excluding the costs associated with prior research and ablation experiments on architectures, algorithms, or data." Table 1: pre-training 2664K GPU hours / $5.328M; context extension 119K / $0.238M; post-training 5K / $0.01M; total 2788K / $5.576M. "trained on 14.8T high-quality and diverse tokens".

### 2.7 What training costs, side by side (all quoted above)

| Model | Source | As stated |
|---|---|---|
| Transformer base (2017) | P1 | 12 hours on 8 P100; 3.3 x 10^18 FLOPs |
| GPT-2 1.6B (2019) | R8 | "cost ~$43,000 to train in 2019"; reproduced for "$48 (~2 hours of 8XH100 GPU node)" |
| GPT-2 124M | K7, R4 | "about an hour ... about 10 bucks" on a cloud node with 8 GPUs; R3's older recipe "about 4 days" on 8xA100 40GB |
| GPT-3 175B | P4 | 300B tokens; "several thousand petaflop/s-days" |
| Chinchilla 70B | P3 | 1.4T tokens |
| Llama 2 70B | K8 | "6,000 gpus ... 12 days ... about $2 million" (as spoken, Nov 2023) |
| Llama 3.1 405B | P7 | 15.6T tokens, 3.8 x 10^25 FLOPs, up to 16K H100 |
| DeepSeek-V3 | P8 | 2.788M H800 GPU hours, $5.576M at $2/GPU-hour, excluding research and ablations |
| Rule of thumb | P2 | about 6N FLOPs per training token (N = non-embedding parameters) |

---

## 3. Concept list, ordered by prerequisite

Chapter starts are from section 2. "Learn from" gives the best single place.

1. **Vector as a list of numbers; add and scale.** Extracts: V1. Learn: V1 (0:00-4:45, to the end of "Vector addition").
2. **Matrix as a function on vectors; matrix-vector product.** Extracts: V3. Learn: V3 0:00-9:44.
3. **Matrix times matrix = composition.** Extracts: V4. Learn: V4 2:00-5:56. (That a stack of linear layers with no non-linearity collapses into one matrix is my inference; K4 has a chapter "the fully linear case of no non-linearities" at 1:32:07, content unverified.)
4. **Dot product = alignment.** Extracts: V6, V15 [16:28]. Learn: V6 0:00-3:56; V6 7:21 is optional depth.
5. **Derivative as ratio of tiny nudges.** Extracts: V8. Learn: V8 4:32-10:38; then K1 8:08-19:09 for the same idea in Python.
6. **Chain rule.** Extracts: V9, K1 [41:50]. Learn: V9 8:41-14:36, then V13 0:38.
7. **A model is a function with adjustable parameters; learning = finding them.** Extracts: V10 [12:14], V14 [2:01], V15 [7:20]. Learn: V10 11:34-13:26; V15 7:20.
8. **Neuron, layer, network (weighted sum + bias + non-linearity, as matrices).** Extracts: V10, K1. Learn: V10 2:42-15:17; K1 52:52 and 1:43:55. Sigmoid is historical, ReLU is current (V10 17:03).
9. **Loss/cost as one number.** Extracts: V11 [3:22], [4:49]; K2 [56:55]. Learn: V11 3:01; K2 50:14.
10. **Gradient descent (step against the gradient, step size, local minima).** Extracts: V11, K1 [2:02:05], [2:06:30]. Learn: V11 6:55-13:01; K1 2:01:12.
11. **Backpropagation (chain rule backwards; gradients add on reuse).** Extracts: V12, V13, K1. Learn: V12 3:07 for intuition, V13 for the calculus, then K1 32:10-1:39:31 for code. K1 is the best single source for a programmer.
12. **Mini-batches and SGD.** Extracts: V12 [9:46], K3 [43:37]. Learn: V12 9:33; K3 41:25.
13. **Training-loop hygiene (zero_grad, overfit one batch, learning-rate sweep, train/val/test).** Extracts: K1 [2:11:03], K3 [47:33]. Learn: K1 2:01:12-2:14:03; K3 37:56, 45:40, 53:20.
14. **Probabilities: softmax, logits, negative log likelihood, cross-entropy.** Extracts: V15 [22:46]-[25:16], K2 [56:55], [1:23:03], K3 [35:08]. Learn: V15 22:22; K2 50:14 and 1:18:46; K3 32:49.
15. **Language model = predict the next token; sampling; temperature.** Extracts: V14, V15 [1:17], [24:01], K2. Learn: V14 (whole); K2 12:45 and 24:02.
16. **Tokens and tokenization (bytes, BPE, vocabulary size trade-off, regex pre-split, failure modes).** Extracts: K6, P5, R5. Learn: K6 5:50, 23:50, 34:58, 57:36, 1:43:27, 1:51:41. Code: minbpe.
17. **Embeddings (lookup table; one-hot x matrix = row; directions carry meaning).** Extracts: V15 [12:40]-[17:43], K2 [1:47:56], K3 [12:19], K6 [1:34]. Learn: V15 12:27; K3 12:19, 1:05:27.
18. **Position information.** Extracts: P1 3.5; K5 has a chapter "positional encoding" at 1:00:18 (content unverified). Learn: P1 section 3.5; K5 1:00:18 once the transcript is fetched.
19. **Attention: query, key, value, pattern, masking, scaling, quadratic cost.** Extracts: V16, P1 Eq. 1. Learn: V16 1:39-15:44; K5 42:13-1:19:11 (chapter order verified, spoken content not).
20. **Multi-head attention; output projection; cross- vs self-attention.** Extracts: V16 [18:53], [21:41], P1 3.2.2. Learn: V16 18:21-22:16; K5 1:21:59.
21. **The MLP block and where the parameters live.** Extracts: V17, V16 [24:18], P1 Eq. 2. Learn: V17 6:07; K5 1:24:25.
22. **Residual connections and normalization.** Extracts: P1 3.1, R9 (rmsnorm note). Learn: K5 1:26:48 and 1:32:51, K4 40:40 (all content unverified); P6 (downloaded, not read).
23. **The full GPT: stack of blocks, unembedding.** Extracts: V15 [3:50]-[5:05], [20:22], P4 Table 2.1. Learn: V15 3:03 and 20:22; K7 13:47-31:00 (implementing the nn.Module); R9 as one file.
24. **Generation (forward pass in a loop, one token at a time, KV cache, context window).** Extracts: V14, V15 [1:17], R9, K8 [43:59], K9 [25:07]. Learn: K8 0:20-4:17; V14.
25. **A model on disk (parameters x bytes) and why size matters.** Extracts: K8 [1:51]. Learn: K8 0:20. Hand-off to the compression and hosting tracks (K8 states 70B x 2 bytes = 140 GB).
26. **Scaling laws and compute-optimal training.** Extracts: P2, P3, K8 [25:47]. Learn: K8 25:43; P2 and P3 abstracts.
27. **What training costs (6N FLOPs/token; GPU-hours; real numbers).** Extracts: P2, P7, P8, R8, K7, K8; table 2.7. Learn: R8 for the current cost; K8 4:17 for the original picture.
28. **Making training fast on real hardware (mixed precision, compile, flash attention, nice numbers, grad accumulation, DDP).** Extracts: K7. Learn: K7 1:22:18-2:46:52. (Overlaps the hardware/serving tracks.)
29. **Pretraining, fine-tuning, RLHF; base vs assistant.** Extracts: K8 [14:17], V14 [3:57], R9, R4. Learn: K8 14:14; K9 59:23 and 2:07:28. (Hand-off to post-training.)
30. **Limits (hallucination, inscrutability, tokenization failures, interpretability hypotheses).** Extracts: K8 [10:51], [13:25], K6 [1:52:30], V11 [14:48], V17 superposition. Learn: K8 8:58; K6 1:51:41.

Suggested path (my judgement, no source states it): V10, V11, V12, V13 (about 62 minutes, with V3/V4/V9 only to fill gaps), then K1, K2, K3, then V14, V15, V16, V17, then K5, K6, K7. K8 is a lighter overview that can go anywhere. R9 microgpt is the single-file consolidation. Karpathy's own order is in R6.

---

## 4. Lab ideas

Tiers: "laptop CPU", "Colab G4", "Colab H100", "Colab TPU v6e". No source I read mentions Colab, so the tier for each lab is my judgement from the quoted costs. I ran none of these labs. Timings are the authors', on their hardware, not on the reader's i5-8350U.

| # | Lab | Command or action (from the README) | Tier | Basis |
|---|---|---|---|---|
| L1 | Derivative, chain rule and one neuron by hand in plain Python | follow K1 8:08-52:52 in a notebook | laptop CPU | K1 uses scalar Python only; "none of the math changes" with tensors (K1 [6:00]) |
| L2 | micrograd: autograd and a small MLP | `pip install micrograd`; run the README example (expect `24.7041`, `138.8338`, `645.5773`); run `demo.ipynb` (moons, two 16-node hidden layers); tests need PyTorch, then `python -m pytest` | laptop CPU | R1, scalar DAG |
| L3 | Rebuild micrograd from K1 and re-create its bugs (shared node, zero_grad, step sign, too-large step) | K1 1:22:28, 2:01:12, 2:11:03 | laptop CPU | K1 |
| L4 | makemore bigram: count table vs one linear layer, both near 2.45 loss | notebook `lectures/makemore/makemore_part1_bigrams.ipynb`; packaged version `python makemore.py -i names.txt -o names` | laptop CPU | R2 ("will run on anything"), K2 [1:45:01] |
| L5 | makemore MLP with embeddings; learning-rate sweep; train/val/test | notebook `lectures/makemore/makemore_part2_mlp.ipynb` | laptop CPU | R6, K3 |
| L6 | BPE tokenizer with minbpe, then compare with GPT-4's tokenizer | `tokenizer = BasicTokenizer(); tokenizer.train(text, 256 + 3)`; `pip install tiktoken`; `GPT4Tokenizer()`; try the K6 [12:21] comparison and the "default style" letter-counting failure | laptop CPU | R5, K6 |
| L7 | microgpt: train and sample a whole GPT in pure Python (4,192 parameters, 1,000 steps; expect loss about 3.3 falling to about 2.37) | fetch the gist `microgpt.py` and run it with `python` | laptop CPU | R9: "takes about 1 minute to run on my macbook"; the i5-8350U time is unmeasured. The post also links a Colab notebook (not opened). |
| L8 | Attention in numpy: QK^T / sqrt(d), mask, softmax, weighted sum on a 5-token toy | writer-made exercise | laptop CPU | P1 Eq. 1, V16 |
| L9 | Parameter counting: reproduce GPT-3's 175B from the quoted pieces (embedding 617M, attention about 58B, MLP about 1.2B per layer, 96 layers), then count microgpt's 4,192 | arithmetic with the quoted numbers | laptop CPU | V15 [17:43], V16 [24:18], V17 [15:51], R9 |
| L10 | nanoGPT Shakespeare-char on CPU | `python data/shakespeare_char/prepare.py`, then `python train.py config/train_shakespeare_char.py --device=cpu --compile=False --eval_iters=20 --log_interval=1 --block_size=64 --batch_size=12 --n_layer=4 --n_head=4 --n_embd=128 --max_iters=2000 --lr_decay_iters=2000 --dropout=0.0`, then `python sample.py --out_dir=out-shakespeare-char --device=cpu` | laptop CPU | R3: "about ~3 minutes ... loss of only 1.88" (author's MacBook). Repo is marked deprecated; untested here. |
| L11 | nanoGPT Shakespeare-char at full settings | `python train.py config/train_shakespeare_char.py` | Colab G4 | R3: "On one A100 GPU this training run takes about 3 minutes and the best validation loss is 1.4697". How a G4 compares to an A100 is in no source I read. |
| L12 | llm.c on CPU: fine-tune GPT-2 124M on tinyshakespeare in C | `./dev/download_starter_pack.sh`, `make train_gpt2`, `OMP_NUM_THREADS=8 ./train_gpt2` | laptop CPU | R7 (40 steps, batch 4, context 64; "not going to get that far") |
| L13 | Reproduce GPT-2 124M with build-nanogpt | clone `karpathy/build-nanogpt`, follow K7 | Colab H100 (a single GPU; the "~1hr and ~$10" is for an 8-GPU node) | R4, K7. Single-GPU time is in no source; R8 says 8 times longer for its own code on one GPU. |
| L14 | nanochat small run with the depth dial | `uv sync --extra gpu`, then `scripts.base_train` with `--depth=12`, lowering `--device-batch-size` if memory is short | Colab H100 | R8: "even a single GPU by omitting torchrun ... 8 times longer"; d12 is "~5 min" on 8 GPUs. Not the full `runs/speedrun.sh` (about 1.5 h on 8xH100). |
| L15 | nanochat on CPU | `uv sync --extra cpu`; `bash runs/runcpu.sh` | laptop CPU | R8: "a few ten minutes of training. You will not get strong results"; not checked against 23 GB RAM |
| L16 | Precision rule demo (float32 vs bfloat16) | nanochat precision table; `NANOCHAT_DTYPE` | Colab G4 vs Colab H100 | R8 states bf16 default for "CUDA SM 80+ (A100, H100, ...)" and float32 for "SM < 80 (V100, T4, ...)". The G4's SM version is not in any source I read. |
| L17 | TPU v6e | none | Colab TPU v6e | Nothing retrieved for this track covers TPU training. Do not write a TPU lab from this file. |

---

## 5. Not confirmed

- **K5 "Let's build GPT" and K4 "makemore part 3" captions** could not be retrieved (YouTube timedtext returned HTTP 429 repeatedly; a background retry was running when this was written). Only their chapter lists are verified. Anything about attention-as-communication, why divide by sqrt(head_size), layernorm vs batchnorm, Kaiming init, or dropout, as said in those videos, is unverified. In MISSING.md.
- **K10 State of GPT** has no YouTube captions; only chapters are known.
- **3B1B topic page** https://www.3blue1brown.com/topics/neural-networks is JavaScript-rendered; no lesson list from it. The series order comes from the YouTube playlist.
- **3B1B captions downloaded but not read**: V2 (span/basis), V5 (nonsquare matrices), V7 (essence of calculus ch.1). **Not downloaded**: linear algebra ch.5-7 and 10-16, calculus ch.3 and 5-12, "Cross-entropy: Compression ratios as loss functions", the Welch Labs guest video. The V11, V12, V13, V16, V17, K7, K9 extracts come from keyword-located passages, not a full read; V10, V14, V15, K1, K8 were read more fully.
- **Karpathy makemore part 4 and part 5**: not downloaded; only the README one-liners (R6) and the playlist titles.
- **"20 tokens per parameter"** is not in the Chinchilla text I read (see P3).
- **K7 step counts and tokens-per-second figures** are caption-garbled. Reliable: the chapter titles (1000 ms, 333, 300, 130, 96, 93, 90 per step) and the quoted fragments.
- **Time to reproduce GPT-2 124M on one Colab GPU (G4 or H100)**: in no source.
- **Colab G4 specifications and compute capability; TPU v6e for GPT training**: nothing in these sources.
- **Run times on the reader's i5-8350U**: none measured. All "about 3 minutes" or "about 1 minute" statements are the authors' (MacBook in R3 and R9; M3 Max in R7).
- **Whether the nanoGPT CPU recipe still runs on current PyTorch**: README is marked deprecated (Nov 2025); not tested.
- **The microgpt Colab notebook** linked in R9 was not opened.
- **The "100 million years" figure in V14** carries no model, cluster or FLOPs basis in the caption.
- **Makemore's Transformer being "equivalent to GPT-2"** is only his spoken claim (K2 [2:05]); I did not read makemore.py.
- **Out of scope but implied by the brief** (compression, hosting, Engram, harness, megakernels): no claims here except the hand-offs quoted from R9 ("Real stuff") and K8 (parameters x bytes).
