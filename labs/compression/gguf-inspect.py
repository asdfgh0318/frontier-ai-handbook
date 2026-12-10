#!/usr/bin/env python3
"""Lab: write a tiny GGUF file by hand, read it back, and count bits per weight per tensor type.

Tier: laptop CPU. Runtime: about a second. Downloads nothing. Standard library plus numpy.

Needs numpy:   python3 -m venv .venv && .venv/bin/pip install numpy
Run from the repository root:
    .venv/bin/python labs/compression/gguf-inspect.py                  # build, parse, report a demo file
    .venv/bin/python labs/compression/gguf-inspect.py --file some.gguf # report any real GGUF (reads the header only)

The layout follows the GGUF spec (ggml-org/ggml, docs/gguf.md): magic, version 3, tensor count,
metadata count, metadata key/value pairs, tensor infos (name, dims, ggml_type, offset), padding to
the alignment, then tensor data. The demo file is NOT checked against llama.cpp: it is checked only
by being parsed again by the reader in this script. The reader is the part that works on real files.

Block sizes come from the struct definitions in llama.cpp's ggml-common.h (elements per block, bytes per
block). Types whose struct was not read for this handbook are reported as 'unknown'.
"""
import argparse
import os
import struct
import sys
import numpy as np

# ggml_type ids from the GGUF spec (enum ggml_type)
TYPE_NAMES = {0: 'F32', 1: 'F16', 2: 'Q4_0', 3: 'Q4_1', 6: 'Q5_0', 7: 'Q5_1', 8: 'Q8_0', 10: 'Q2_K', 11: 'Q3_K',
              12: 'Q4_K', 13: 'Q5_K', 14: 'Q6_K', 16: 'IQ2_XXS', 17: 'IQ2_XS', 18: 'IQ3_XXS', 19: 'IQ1_S',
              20: 'IQ4_NL', 21: 'IQ3_S', 22: 'IQ2_S', 23: 'IQ4_XS', 28: 'F64', 29: 'IQ1_M', 30: 'BF16'}
NAME_TO_ID = {v: k for k, v in TYPE_NAMES.items()}
QK_K = 256
# (elements per block, bytes per block), from the sizeof asserts in ggml-common.h
BLOCK = {'F32': (1, 4), 'F16': (1, 2), 'BF16': (1, 2), 'F64': (1, 8),
         'Q4_0': (32, 2 + 16), 'Q4_1': (32, 2 + 2 + 16), 'Q5_0': (32, 2 + 4 + 16), 'Q5_1': (32, 2 + 2 + 4 + 16),
         'Q8_0': (32, 2 + 32), 'IQ4_NL': (32, 2 + 16),
         'Q2_K': (QK_K, QK_K // 16 + QK_K // 4 + 2 * 2),
         'Q3_K': (QK_K, QK_K // 8 + QK_K // 4 + 12 + 2),
         'Q4_K': (QK_K, 2 * 2 + 12 + QK_K // 2),
         'Q5_K': (QK_K, 2 * 2 + 12 + QK_K // 8 + QK_K // 2),
         'Q6_K': (QK_K, QK_K // 2 + QK_K // 4 + QK_K // 16 + 2),
         'IQ2_XXS': (QK_K, 2 + QK_K // 8 * 2),
         'IQ2_XS': (QK_K, 2 + QK_K // 8 * 2 + QK_K // 32),
         'IQ2_S': (QK_K, 2 + QK_K // 4 + QK_K // 16),
         'IQ3_XXS': (QK_K, 2 + 3 * QK_K // 8),
         'IQ3_S': (QK_K, 2 + 13 * (QK_K // 32) + QK_K // 64),
         'IQ1_S': (QK_K, 2 + QK_K // 8 + QK_K // 16),
         'IQ4_XS': (QK_K, 2 + 2 + QK_K // 64 + QK_K // 2)}
# metadata value types from the spec (enum gguf_metadata_value_type)
SCALAR = {0: 'B', 1: 'b', 2: 'H', 3: 'h', 4: 'I', 5: 'i', 6: 'f', 7: '?', 10: 'Q', 11: 'q', 12: 'd'}
ALIGNMENT_DEFAULT = 32


def bits_per_weight(tname):
    if tname not in BLOCK:
        return None
    n, b = BLOCK[tname]
    return 8.0 * b / n


# ---------------------------------------------------------------- writer (demo only)
def gstr(s):
    b = s.encode('utf-8')
    return struct.pack('<Q', len(b)) + b


def q8_0_encode(x):
    """Q8_0 as in the struct: per block of 32, an fp16 scale d and 32 int8 quants. I choose d = absmax/127."""
    blocks = x.reshape(-1, 32)
    d = np.abs(blocks).max(axis=1) / 127.0
    d16 = d.astype(np.float16)
    dd = np.where(d16 == 0, 1, d16).astype(np.float32)[:, None]
    q = np.clip(np.round(blocks / dd), -127, 127).astype(np.int8)
    out = bytearray()
    for i in range(len(blocks)):
        out += d16[i].tobytes() + q[i].tobytes()
    return bytes(out)


def write_demo(path):
    rng = np.random.default_rng(0)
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
    meta = [('general.architecture', 8, 'toy'), ('general.name', 8, 'gguf-inspect demo'), ('general.alignment', 4, 32)]
    payloads = []
    for name, shape, t in tensors:
        x = rng.standard_normal(int(np.prod(shape))).astype(np.float32) * 0.05
        payloads.append({'F32': lambda: x.tobytes(), 'F16': lambda: x.astype(np.float16).tobytes(),
                         'Q8_0': lambda: q8_0_encode(x)}[t]())
    head = struct.pack('<4sIQQ', b'GGUF', 3, len(tensors), len(meta))
    for key, vt, val in meta:
        head += gstr(key) + struct.pack('<I', vt)
        head += gstr(val) if vt == 8 else struct.pack('<I', val)
    offset, infos = 0, b''
    for (name, shape, t), p in zip(tensors, payloads):
        infos += gstr(name) + struct.pack('<I', len(shape)) + b''.join(struct.pack('<Q', n) for n in shape)
        infos += struct.pack('<I', NAME_TO_ID[t]) + struct.pack('<Q', offset)
        offset += -(-len(p) // 32) * 32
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

    def u(self, fmt):
        n = struct.calcsize(fmt)
        return struct.unpack('<' + fmt, self.f.read(n))[0]

    def string(self):
        return self.f.read(self.u('Q')).decode('utf-8', errors='replace')

    def value(self, vt):
        if vt in SCALAR:
            return self.u(SCALAR[vt])
        if vt == 8:
            return self.string()
        if vt == 9:
            et, n = self.u('I'), self.u('Q')
            return [self.value(et) for _ in range(n)] if n <= 64 else self._skip_array(et, n)
        raise ValueError(f'unknown metadata value type {vt}')

    def _skip_array(self, et, n):
        for _ in range(n):
            self.value(et)
        return f'<array of {n}>'


def read_header(path):
    with open(path, 'rb') as f:
        r = Reader(f)
        if f.read(4) != b'GGUF':
            sys.exit('not a GGUF file (magic is not "GGUF")')
        version, n_tensors, n_meta = r.u('I'), r.u('Q'), r.u('Q')
        meta = {}
        for _ in range(n_meta):
            k = r.string()
            meta[k] = r.value(r.u('I'))
        tensors = []
        for _ in range(n_tensors):
            name = r.string()
            nd = r.u('I')
            dims = [r.u('Q') for _ in range(nd)]
            t, off = r.u('I'), r.u('Q')
            tensors.append((name, dims, TYPE_NAMES.get(t, f'type{t}'), off))
    return version, meta, tensors


def report(path):
    version, meta, tensors = read_header(path)
    print(f'{os.path.basename(path)}: GGUF version {version}, {len(meta)} metadata keys, {len(tensors)} tensors')
    for k in ('general.architecture', 'general.name', 'general.alignment'):
        if k in meta:
            print(f'  {k} = {meta[k]}')
    by_type = {}
    for name, dims, t, _ in tensors:
        n = int(np.prod(dims))
        by_type.setdefault(t, {'tensors': 0, 'weights': 0, 'bytes': 0, 'known': t in BLOCK})
        e = by_type[t]
        e['tensors'] += 1
        e['weights'] += n
        if t in BLOCK:
            per, size = BLOCK[t]
            e['bytes'] += n // per * size
    print(f"\n{'type':<8} {'tensors':>8} {'weights':>12} {'bytes':>12} {'bits/weight':>12}")
    tw = tb = 0
    for t, e in sorted(by_type.items(), key=lambda kv: -kv[1]['weights']):
        bpw = f"{8 * e['bytes'] / e['weights']:.4f}" if e['known'] else 'unknown'
        print(f"{t:<8} {e['tensors']:>8} {e['weights']:>12,} {e['bytes']:>12,} {bpw:>12}")
        if e['known']:
            tw += e['weights']
            tb += e['bytes']
    if tw:
        print(f"{'all':<8} {len(tensors):>8} {tw:>12,} {tb:>12,} {8 * tb / tw:>12.4f}   (average over the known types)")
    print('\nbits/weight of a pure type, from its block struct (elements, bytes per block):')
    for t in ('Q8_0', 'Q4_0', 'Q6_K', 'Q5_K', 'Q4_K', 'Q3_K', 'Q2_K', 'IQ4_XS', 'IQ3_S', 'IQ3_XXS', 'IQ2_S', 'IQ2_XXS', 'IQ1_S'):
        n, b = BLOCK[t]
        print(f'  {t:<8} {b:>4} bytes per {n:>3} weights = {8 * b / n:.4f} bpw')


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--file', help='inspect this GGUF instead of building the demo file')
    args = ap.parse_args()
    if args.file:
        report(args.file)
    else:
        out = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out')
        os.makedirs(out, exist_ok=True)
        path = os.path.join(out, 'demo.gguf')
        write_demo(path)
        print(f'wrote {path} ({os.path.getsize(path):,} bytes)')
        report(path)
