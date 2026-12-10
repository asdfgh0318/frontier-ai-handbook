"""Lab: count the parameters of a GPT, and what they cost in bytes and FLOPs.

Tier: laptop CPU. Standard library only. No downloads. Run from the repository root:
    python3 labs/foundations/count_params.py

What it shows
  1. The parameter count of a decoder-only transformer from its hyper-parameters, checked
     against the 4,192 parameters of Karpathy's microgpt (config read from microgpt.py).
  2. The same function applied to the GPT-3 numbers in the GPT-3 paper (Table 2.1): it lands
     close to 175 billion.
  3. Bytes needed to store those parameters at 32, 16, 8 and 4 bits per value.
  4. The rule of thumb of about 6 floating point operations per parameter per training token
     (Kaplan et al. 2020, section 2.1), applied to GPT-3: 175e9 parameters, 300e9 tokens.
"""


def gpt_params(vocab, d_model, n_layers, d_ff, context=None, tied_head=False, biases=False):
    """Parameters of a GPT with one set of Q, K, V, O matrices per layer (any number of heads
    splits d_model, it does not change the count) and a two-matrix MLP block."""
    embed = vocab * d_model
    pos = (context or 0) * d_model                    # learned position table, if any
    head = 0 if tied_head else vocab * d_model        # the unembedding matrix
    attn = 4 * d_model * d_model                      # Wq, Wk, Wv, Wo
    mlp = 2 * d_model * d_ff                          # up-projection and down-projection
    if biases:
        attn += 4 * d_model
        mlp += d_ff + d_model
    return {"embedding": embed, "positions": pos, "unembedding": head,
            "attention (all layers)": n_layers * attn, "mlp (all layers)": n_layers * mlp}


def show(name, parts):
    total = sum(parts.values())
    print("%s" % name)
    for k, v in parts.items():
        print("   %-24s %18s   %5.1f%%" % (k, format(v, ","), 100 * v / total if total else 0))
    print("   %-24s %18s" % ("total", format(total, ",")))
    return total


def main():
    # 1. microgpt: n_embd=16, n_head=4, n_layer=1, block_size=16, vocab 27, MLP width 4*16, no biases
    t1 = show("1. microgpt configuration", gpt_params(27, 16, 1, 64, context=16))
    print("   the author's post reports 4,192 parameters:", t1 == 4192)

    # 2. GPT-3 175B: vocab 50257, d_model 12288, 96 layers, d_ff = 4 * 12288
    print()
    t2 = show("2. GPT-3 175B hyper-parameters (vocab 50257, d_model 12288, 96 layers, d_ff 4*d_model)",
              gpt_params(50257, 12288, 96, 4 * 12288, context=2048, tied_head=True))
    print("   the paper's name for it: 175.0B; this count: %.1fB (add 0.6B if the unembedding is a separate matrix)" % (t2 / 1e9))
    print("   embedding matrix alone: %.0f million; one layer's attention: %.0f million; one layer's MLP: %.2f billion"
          % (50257 * 12288 / 1e6, 4 * 12288 ** 2 / 1e6, 2 * 12288 * 4 * 12288 / 1e9))

    # 3. bytes
    print("\n3. bytes to store %.0f billion parameters" % (t2 / 1e9))
    for bits in (32, 16, 8, 4):
        print("   %2d bits per value: %7.1f GB" % (bits, t2 * bits / 8 / 1e9))

    # 4. training compute, 6 * N * D
    N, D = 175e9, 300e9
    flops = 6 * N * D
    print("\n4. training compute, 6 * N * D = 6 * 175e9 * 300e9 = %.2e FLOPs" % flops)
    print("   in petaflop/s-days (1 PF/s for a day = 8.64e19 FLOPs): %.0f" % (flops / 8.64e19))


if __name__ == "__main__":
    main()
