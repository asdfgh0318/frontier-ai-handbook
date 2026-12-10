#!/usr/bin/env python3
"""Lab: read a GGUF header by hand and find out what a quantized file really contains.

Tier: laptop CPU. Standard library only (no numpy, no llama.cpp).

Run from the repository root:

    python3 labs/compression/gguf-inspect.py
        Writes a tiny GGUF file (about 1 MB) into labs/compression/out/, reads it back and reports
        it. Downloads nothing. Runs in under a second.

    python3 labs/compression/gguf-inspect.py --qwen4 IQ3_XXS
        Downloads ONLY THE HEADER (the first 16 MiB, by an HTTP Range request) of one of the four
        released Qwen4-35B-A3B GSQ-RCO files and reports it: the label in general.file_type, the
        storage type of every tensor, and the bits per weight of each tensor family.
        Builds: IQ2_S, Q2_K_XL, IQ3_XXS, IQ3_S. The header is cached in labs/compression/out/.

    python3 labs/compression/gguf-inspect.py --file some.gguf      any GGUF on disk (header only)
    python3 labs/compression/gguf-inspect.py --url https://...     any GGUF on the web (header only)

What it teaches
    A GGUF file is: magic "GGUF", version, tensor count, metadata count, the metadata key/value
    pairs, then one record per tensor (name, shape, ggml_type, offset), padding, and the tensor
    data. Every tensor carries its own storage type. The name on the file is one metadata number
    (general.file_type); the truth is the tensor table. Layout: GGUF spec, ggml-org/ggml docs/gguf.md.

Where the numbers in the tables below come from
    ggml_type ids:      the enum in the GGUF spec.
    llama_ftype names:  the enum in llama.cpp include/llama.h.
    block sizes:        the struct definitions and static_asserts in llama.cpp ggml/src/ggml-common.h
                        (weights per block, bytes per block). A type that is not in BLOCK is reported
                        with its size taken from the file offsets instead.
The writer below is checked only by being read back by this script's own reader; it is not validated
against llama.cpp. The reader is the part that works on real files.
"""
import argparse
import os
import struct
import sys
import urllib.request

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out')
QWEN4 = ('https://huggingface.co/ISTA-DASLab/Qwen4-35B-A3B-GSQ-RCO-GGUF/resolve/main/'
         'Qwen4-35B-A3B-GSQ-RCO-{}-00001-of-00002.gguf')
QWEN4_BUILDS = ('IQ2_S', 'Q2_K_XL', 'IQ3_XXS', 'IQ3_S')

# enum ggml_type (GGUF spec)
TYPE_NAMES = {0: 'F32', 1: 'F16', 2: 'Q4_0', 3: 'Q4_1', 6: 'Q5_0', 7: 'Q5_1', 8: 'Q8_0', 9: 'Q8_1',
              10: 'Q2_K', 11: 'Q3_K', 12: 'Q4_K', 13: 'Q5_K', 14: 'Q6_K', 15: 'Q8_K', 16: 'IQ2_XXS',
              17: 'IQ2_XS', 18: 'IQ3_XXS', 19: 'IQ1_S', 20: 'IQ4_NL', 21: 'IQ3_S', 22: 'IQ2_S',
              23: 'IQ4_XS', 24: 'I8', 25: 'I16', 26: 'I32', 27: 'I64', 28: 'F64', 29: 'IQ1_M',
              30: 'BF16', 34: 'TQ1_0', 35: 'TQ2_0', 39: 'MXFP4', 40: 'NVFP4', 41: 'Q1_0', 42: 'Q2_0',
              43: 'F8_E4M3'}
NAME_TO_ID = {v: k for k, v in TYPE_NAMES.items()}

# enum llama_ftype (llama.cpp include/llama.h): the file-level label
FTYPE = {0: 'ALL_F32', 1: 'MOSTLY_F16', 2: 'MOSTLY_Q4_0', 3: 'MOSTLY_Q4_1', 7: 'MOSTLY_Q8_0',
         8: 'MOSTLY_Q5_0', 9: 'MOSTLY_Q5_1', 10: 'MOSTLY_Q2_K', 11: 'MOSTLY_Q3_K_S', 12: 'MOSTLY_Q3_K_M',
         13: 'MOSTLY_Q3_K_L', 14: 'MOSTLY_Q4_K_S', 15: 'MOSTLY_Q4_K_M', 16: 'MOSTLY_Q5_K_S',
         17: 'MOSTLY_Q5_K_M', 18: 'MOSTLY_Q6_K', 19: 'MOSTLY_IQ2_XXS', 20: 'MOSTLY_IQ2_XS',
         21: 'MOSTLY_Q2_K_S', 22: 'MOSTLY_IQ3_XS', 23: 'MOSTLY_IQ3_XXS', 24: 'MOSTLY_IQ1_S',
         25: 'MOSTLY_IQ4_NL', 26: 'MOSTLY_IQ3_S', 27: 'MOSTLY_IQ3_M', 28: 'MOSTLY_IQ2_S',
         29: 'MOSTLY_IQ2_M', 30: 'MOSTLY_IQ4_XS', 31: 'MOSTLY_IQ1_M', 32: 'MOSTLY_BF16',
         36: 'MOSTLY_TQ1_0', 37: 'MOSTLY_TQ2_0', 38: 'MOSTLY_MXFP4_MOE', 39: 'MOSTLY_NVFP4',
         40: 'MOSTLY_Q1_0', 41: 'MOSTLY_Q2_0', 42: 'MOSTLY_F8_E4M3'}

QK_K = 256   # super-block size of the K and IQ types
# (weights per block, bytes per block), field by field as in the structs of ggml-common.h
BLOCK = {
    'F32': (1, 4), 'F16': (1, 2), 'BF16': (1, 2), 'F64': (1, 8),
    'Q4_0': (32, 2 + 16),                       # fp16 scale + 32 nibbles
    'Q4_1': (32, 2 + 2 + 16),                   # fp16 scale + fp16 min + 32 nibbles
    'Q5_0': (32, 2 + 4 + 16),
    'Q5_1': (32, 2 + 2 + 4 + 16),
    'Q8_0': (32, 2 + 32),                       # fp16 scale + 32 int8
    'IQ4_NL': (32, 2 + 16),
    'Q1_0': (128, 2 + 128 // 8),                # fp16 scale + 128 sign bits
    'Q2_K': (QK_K, QK_K // 16 + QK_K // 4 + 2 + 2),          # 4-bit scales and mins, 2-bit quants, 2 fp16
    'Q3_K': (QK_K, QK_K // 8 + QK_K // 4 + 12 + 2),
    'Q4_K': (QK_K, 2 + 2 + 12 + QK_K // 2),                  # 2 fp16, 6-bit scales and mins, 4-bit quants
    'Q5_K': (QK_K, 2 + 2 + 12 + QK_K // 8 + QK_K // 2),
    'Q6_K': (QK_K, QK_K // 2 + QK_K // 4 + QK_K // 16 + 2),
    'IQ1_S': (QK_K, 2 + QK_K // 8 + QK_K // 16),
    'IQ1_M': (QK_K, QK_K // 8 + QK_K // 16 + QK_K // 32),
    'IQ2_XXS': (QK_K, 2 + QK_K // 8 * 2),
    'IQ2_XS': (QK_K, 2 + QK_K // 8 * 2 + QK_K // 32),
    'IQ2_S': (QK_K, 2 + QK_K // 4 + QK_K // 16),
    'IQ3_XXS': (QK_K, 2 + 3 * QK_K // 8),
    'IQ3_S': (QK_K, 2 + 13 * (QK_K // 32) + QK_K // 64),
    'IQ4_XS': (QK_K, 2 + 2 + QK_K // 64 + QK_K // 2),
}
# enum gguf_metadata_value_type (GGUF spec): scalar types as struct format characters
SCALAR = {0: 'B', 1: 'b', 2: 'H', 3: 'h', 4: 'I', 5: 'i', 6: 'f', 7: '?', 10: 'Q', 11: 'q', 12: 'd'}
T_STRING, T_ARRAY = 8, 9


def prod(xs):
    n = 1
    for x in xs:
        n *= x
    return n


# ---------------------------------------------------------------- writer (demo file only)
def gstr(s):
    b = s.encode('utf-8')
    return struct.pack('<Q', len(b)) + b


def q8_0_encode(xs):
    """Q8_0 as in block_q8_0: per block of 32 weights, an fp16 scale d and 32 int8 codes; w = d * q.
    The choice d = max|w| / 127 is mine; the struct fixes the layout, not how d is chosen."""
    out = bytearray()
    for i in range(0, len(xs), 32):
        blk = xs[i:i + 32]
        d = max(abs(v) for v in blk) / 127.0
        d16 = struct.unpack('<e', struct.pack('<e', d))[0]          # what the fp16 field will hold
        out += struct.pack('<e', d)
        out += struct.pack('<32b', *[max(-127, min(127, round(v / d16))) if d16 else 0 for v in blk])
    return bytes(out)


def write_demo(path):
    import random
    rnd = random.Random(0)
    d_model, d_ff = 256, 1024
    tensors = [  # name, shape, type
        ('token_embd.weight', (512, d_model), 'F16'),
        ('blk.0.attn_q.weight', (d_model, d_model), 'Q8_0'),
        ('blk.0.ffn_down.weight', (d_ff, d_model), 'Q8_0'),
        ('blk.0.attn_norm.weight', (d_model,), 'F32'),
        ('blk.1.attn_q.weight', (d_model, d_model), 'F16'),
        ('blk.1.ffn_down.weight', (d_ff, d_model), 'Q8_0'),
        ('blk.1.attn_norm.weight', (d_model,), 'F32'),
    ]
    # general.file_type = 7 is LLAMA_FTYPE_MOSTLY_Q8_0: a label, like on a real file
    meta = [('general.architecture', T_STRING, 'toy'), ('general.name', T_STRING, 'gguf-inspect demo'),
            ('general.file_type', 4, 7), ('general.alignment', 4, 32)]
    payloads = []
    for name, shape, t in tensors:
        xs = [rnd.gauss(0.0, 0.05) for _ in range(prod(shape))]
        if t == 'F32':
            payloads.append(struct.pack('<%df' % len(xs), *xs))
        elif t == 'F16':
            payloads.append(struct.pack('<%de' % len(xs), *xs))
        else:
            payloads.append(q8_0_encode(xs))
    head = struct.pack('<4sIQQ', b'GGUF', 3, len(tensors), len(meta))
    for key, vt, val in meta:
        head += gstr(key) + struct.pack('<I', vt)
        head += gstr(val) if vt == T_STRING else struct.pack('<I', val)
    offset, infos = 0, b''
    for (name, shape, t), p in zip(tensors, payloads):
        infos += gstr(name) + struct.pack('<I', len(shape)) + b''.join(struct.pack('<Q', n) for n in shape)
        infos += struct.pack('<I', NAME_TO_ID[t]) + struct.pack('<Q', offset)
        offset += -(-len(p) // 32) * 32                # tensor data offsets are multiples of the alignment
    blob = head + infos
    blob += b'\x00' * (-len(blob) % 32)
    for p in payloads:
        blob += p + b'\x00' * (-len(p) % 32)
    with open(path, 'wb') as f:
        f.write(blob)


# ---------------------------------------------------------------- reader (works on real files)
class Reader:
    def __init__(self, f):
        self.f = f

    def take(self, n):
        b = self.f.read(n)
        if len(b) < n:
            sys.exit('the header is longer than the bytes available: fetch more with --bytes')
        return b

    def u(self, fmt):
        return struct.unpack('<' + fmt, self.take(struct.calcsize(fmt)))[0]

    def string(self):
        return self.take(self.u('Q')).decode('utf-8', errors='replace')

    def value(self, vt):
        if vt in SCALAR:
            return self.u(SCALAR[vt])
        if vt == T_STRING:
            return self.string()
        if vt == T_ARRAY:
            et, n = self.u('I'), self.u('Q')
            if et in SCALAR:                        # skip big arrays (the vocabulary) quickly
                size = struct.calcsize(SCALAR[et])
                raw = self.take(size * n)
                return list(struct.unpack('<%d%s' % (n, SCALAR[et]), raw)) if n <= 16 else '<array of %d>' % n
            vals = [self.value(et) for _ in range(n)]
            return vals if n <= 16 else '<array of %d>' % n
        raise ValueError('unknown metadata value type %d' % vt)


def read_header(path):
    with open(path, 'rb') as f:
        r = Reader(f)
        if f.read(4) != b'GGUF':
            sys.exit('not a GGUF file (the first four bytes are not "GGUF")')
        version, n_tensors, n_meta = r.u('I'), r.u('Q'), r.u('Q')
        meta = {}
        for _ in range(n_meta):
            k = r.string()
            meta[k] = r.value(r.u('I'))
        tensors = []
        for _ in range(n_tensors):
            name = r.string()
            dims = [r.u('Q') for _ in range(r.u('I'))]
            t, off = r.u('I'), r.u('Q')
            tensors.append([name, dims, TYPE_NAMES.get(t, 'type%d' % t), off])
        end = f.tell()
    return version, meta, tensors, end


def family(name):
    """'blk.17.ffn_down_exps.weight' -> 'ffn_down_exps'; names outside blocks stay whole."""
    parts = name.split('.')
    if parts[0] == 'blk' and len(parts) > 2:
        return parts[2]
    return name.replace('.weight', '')


def report(path, show_families):
    version, meta, tensors, end = read_header(path)
    print('%s: GGUF version %d, %d metadata keys, %d tensors, header ends at byte %s'
          % (os.path.basename(path), version, len(meta), len(tensors), format(end, ',')))
    for k in ('general.architecture', 'general.name', 'general.size_label'):
        if k in meta:
            print('  %s = %s' % (k, meta[k]))
    ft = meta.get('general.file_type')
    if ft is not None:
        print('  general.file_type = %s  (llama_ftype %s: the file-level LABEL)' % (ft, FTYPE.get(ft, '?')))
    for k in sorted(meta):
        if k.startswith('quantize.') or k.endswith('.expert_count') or k.endswith('.expert_used_count') \
                or k.endswith('.block_count'):
            print('  %s = %s' % (k, meta[k]))

    # bytes per tensor: from the block struct when known, else from the gap to the next offset
    by_off = sorted(range(len(tensors)), key=lambda i: tensors[i][3])
    for a, b in zip(by_off, by_off[1:]):
        tensors[a].append(tensors[b][3] - tensors[a][3])
    tensors[by_off[-1]].append(None)
    for t in tensors:
        n = prod(t[1])
        if t[2] in BLOCK:
            per, size = BLOCK[t[2]]
            t[4] = n // per * size + (size if n % per else 0)
        t.append(n)

    by_type = {}
    for name, dims, t, off, nbytes, n in tensors:
        e = by_type.setdefault(t, [0, 0, 0])
        e[0] += 1
        e[1] += n
        e[2] += nbytes or 0
    print('\nstorage types in the tensor table (the TRUTH), largest first')
    print('%-8s %8s %16s %16s %12s' % ('type', 'tensors', 'weights', 'bytes', 'bits/weight'))
    tw = tb = 0
    for t, (cnt, w, b) in sorted(by_type.items(), key=lambda kv: -kv[1][1]):
        print('%-8s %8d %16s %16s %12.4f' % (t, cnt, format(w, ','), format(b, ','), 8.0 * b / w))
        tw += w
        tb += b
    print('%-8s %8d %16s %16s %12.4f' % ('all', len(tensors), format(tw, ','), format(tb, ','), 8.0 * tb / tw))

    label = FTYPE.get(ft, '')
    if label.startswith('MOSTLY_'):
        base = label[len('MOSTLY_'):]
        hit = by_type.get(base)
        if hit:
            print('\nthe label says %s: %d of %d tensors, %.1f%% of the weights, have exactly that type'
                  % (label, hit[0], len(tensors), 100.0 * hit[1] / tw))
        else:
            print('\nthe label says %s: NO tensor in the file has storage type %s' % (label, base))

    if show_families:
        fams = {}
        for name, dims, t, off, nbytes, n in tensors:
            e = fams.setdefault(family(name), [0, 0, 0, set()])
            e[0] += 1
            e[1] += n
            e[2] += nbytes or 0
            e[3].add(t)
        print('\ntensor families, largest first (a family = the same tensor in every block)')
        print('%-22s %8s %16s %8s %12s  %s' % ('family', 'tensors', 'weights', 'share', 'bits/weight', 'types'))
        for fam, (cnt, w, b, types) in sorted(fams.items(), key=lambda kv: -kv[1][1])[:12]:
            print('%-22s %8d %16s %7.1f%% %12.4f  %s'
                  % (fam, cnt, format(w, ','), 100.0 * w / tw, 8.0 * b / w, ' '.join(sorted(types))))
        exps = sum(v[1] for k, v in fams.items() if k.endswith('_exps'))
        if exps:
            print('tensors whose name ends in _exps (the routed experts of a mixture-of-experts model): '
                  '%.1f%% of all weights in the file' % (100.0 * exps / tw))


def pure_types():
    print('\nbits per weight of each pure storage type, from its block struct')
    for t in ('Q8_0', 'Q6_K', 'Q5_K', 'Q4_K', 'Q4_0', 'IQ4_XS', 'Q3_K', 'IQ3_S', 'IQ3_XXS', 'Q2_K', 'IQ2_S',
              'IQ2_XS', 'IQ2_XXS', 'IQ1_M', 'IQ1_S', 'Q1_0'):
        n, b = BLOCK[t]
        print('  %-8s %4d bytes per %3d weights = %.4f bits per weight' % (t, b, n, 8.0 * b / n))


def fetch_header(url, nbytes, dest):
    if os.path.exists(dest) and os.path.getsize(dest) >= nbytes:
        print('using cached header %s' % dest)
        return
    print('fetching bytes 0-%d of %s' % (nbytes - 1, url))
    req = urllib.request.Request(url, headers={'Range': 'bytes=0-%d' % (nbytes - 1), 'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req, timeout=120) as r:
        if r.status != 206:
            sys.exit('the server ignored the Range request (HTTP %d): refusing to download the whole file' % r.status)
        data = r.read()
    with open(dest, 'wb') as f:
        f.write(data)
    print('saved %s bytes to %s' % (format(len(data), ','), dest))


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('--file', help='inspect this GGUF on disk (reads the header only)')
    ap.add_argument('--url', help='inspect a GGUF on the web: fetches only the first --bytes bytes')
    ap.add_argument('--qwen4', choices=QWEN4_BUILDS, help='shortcut for one of the released Qwen4 GSQ-RCO builds')
    ap.add_argument('--bytes', type=int, default=16 * 1024 * 1024, help='how much of a remote file to fetch (default 16 MiB)')
    args = ap.parse_args()
    os.makedirs(OUT, exist_ok=True)
    if args.qwen4:
        args.url = QWEN4.format(args.qwen4)
    if args.url:
        dest = os.path.join(OUT, os.path.basename(args.url.split('?')[0]) + '.header.bin')
        fetch_header(args.url, args.bytes, dest)
        report(dest, True)
    elif args.file:
        report(args.file, True)
    else:
        path = os.path.join(OUT, 'demo.gguf')
        write_demo(path)
        print('wrote %s (%s bytes)' % (path, format(os.path.getsize(path), ',')))
        report(path, False)
        pure_types()
