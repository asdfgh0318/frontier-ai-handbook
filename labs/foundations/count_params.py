"""Lab: count the parameters of five networks, then turn the count into bytes and into FLOPs.

Tier: laptop CPU. Standard library only. No downloads, no randomness.
Run from the repository root:
    python3 labs/foundations/count_params.py

What it shows
  1. A fully connected network: 3Blue1Brown's digit network (784-16-16-10) has 13,002 parameters.
  2. A GPT from its hyper-parameters. Three checks against published numbers:
       - the microgpt configuration (Karpathy, 2026): 4,192
       - the character model of "Let's build GPT" (he says "about 10 million")
       - GPT-2 small (OpenAI's README calls it 124M)
  3. The GPT-3 ledger as 3Blue1Brown counts it (matrices only, no biases, no layer norm, embedding
     and unembedding counted separately): 175,181,291,520, one third attention, two thirds MLP.
  4. Bytes for a parameter count at 32, 16, 8 and 4 bits per parameter.
  5. Training compute by the rule C = 6 * N * D (Kaplan et al. 2020, section 2.1), compared with
     what the GPT-3 and Llama 3 papers state.
"""


def mlp_params(sizes):
    """Weights and biases of a fully connected network with the given layer sizes."""
    return sum(n_in * n_out + n_out for n_in, n_out in zip(sizes, sizes[1:]))


def gpt_params(vocab, d, n_layer, context=0, ff_mult=4, biases=True, norm_params=True,
               qkv_bias=False, tied_head=False, head_bias=False):
    """Parameter count of a decoder-only transformer, part by part.

    The number of heads does not appear: the heads share one d x d matrix each for queries,
    keys, values and the output projection, split into slices.
    """
    d_ff = ff_mult * d
    attn = 4 * d * d + (3 * d if qkv_bias else 0) + (d if biases else 0)
    mlp = 2 * d * d_ff + ((d_ff + d) if biases else 0)
    norm = 2 * (2 * d) if norm_params else 0              # two layer norms per block, a gain and a bias per feature
    parts = {
        "token embedding": vocab * d,
        "position embedding": context * d,
        "attention, all layers": n_layer * attn,
        "MLP, all layers": n_layer * mlp,
        "layer norms": n_layer * norm + (2 * d if norm_params else 0),
        "unembedding": 0 if tied_head else vocab * d + (vocab if head_bias else 0),
    }
    return parts


def show(title, parts, expect=None):
    total = sum(parts.values())
    print(title)
    for name, n in parts.items():
        if n:
            print("   %-24s %18s  %5.1f%%" % (name, format(n, ","), 100 * n / total))
    print("   %-24s %18s" % ("total", format(total, ",")) + ("   (published: %s)" % expect if expect else ""))
    return total


def main():
    print("1. a fully connected network")
    for sizes in ([784, 16, 16, 10], [2, 8, 8, 1]):
        print("   %-18s %7s parameters" % ("-".join(map(str, sizes)), format(mlp_params(sizes), ",")))

    print()
    show("2a. microgpt configuration: vocab 27, d 16, 1 layer, context 16, no biases, norm without parameters",
         gpt_params(27, 16, 1, context=16, biases=False, norm_params=False), expect="4,192")
    print()
    show("2b. 'Let's build GPT' character model: vocab 65, d 384, 6 layers, context 256",
         gpt_params(65, 384, 6, context=256, head_bias=True), expect="'about 10 million'")
    print()
    show("2c. GPT-2 small: vocab 50,257, d 768, 12 layers, context 1,024, output matrix tied to the embedding",
         gpt_params(50257, 768, 12, context=1024, qkv_bias=True, tied_head=True), expect="124M")

    print()
    ledger = gpt_params(50257, 12288, 96, biases=False, norm_params=False)
    total = show("3. GPT-3 as 3Blue1Brown counts it: vocab 50,257, d 12,288, 96 layers, matrices only", ledger,
                 expect="175 billion")
    print("   one attention head (4 matrices of 128 x 12,288): %s" % format(4 * 128 * 12288, ","))
    print("   one MLP block (2 matrices of 49,152 x 12,288):    %s" % format(2 * 49152 * 12288, ","))

    print("\n4. bytes to store the parameters")
    print("   %-26s %12s %12s %12s %12s" % ("model", "32 bits", "16 bits", "8 bits", "4 bits"))
    for name, n in (("GPT-2 small", 124_439_808), ("a 7 billion model", 7e9), ("a 70 billion model", 70e9),
                    ("GPT-3 (ledger)", total)):
        print("   %-26s" % name + "".join("%10.2f GB" % (n * bits / 8 / 1e9) for bits in (32, 16, 8, 4)))

    print("\n5. training compute, C = 6 * N * D floating point operations")
    day_at_one_petaflop = 1e15 * 86400
    for name, n, tokens, stated in (("GPT-3", 175e9, 300e9, "'several thousand petaflop/s-days'"),
                                    ("Llama 3 405B", 405e9, 15.6e12, "'3.8 x 10^25 FLOPs'")):
        c = 6 * n * tokens
        print("   %-13s N = %.3g, D = %.3g  ->  %.2e FLOPs = %s petaflop/s-days   (paper: %s)"
              % (name, n, tokens, c, format(round(c / day_at_one_petaflop), ","), stated))
    laptop = 100e9                                     # assume 100 GFLOP/s sustained: generous for a laptop CPU
    print("   at an assumed 100 GFLOP/s, the GPT-3 figure is %s years" % format(round(6 * 175e9 * 300e9 / laptop / 3.156e7), ","))


if __name__ == "__main__":
    main()
