"""A PTX interpreter in 80 lines: run NVIDIA's `add` kernel without a GPU.

The PTX text below is the listing NVIDIA prints in its CUDA Binary Utilities
guide (section 2.1.1, output of `cuobjdump -ptx -sass add.o`) for the kernel

    __global__ void add(float* a, float* b, float* c)   // mangled: _Z3addPfS_S_

This script executes that text, one instruction at a time, once per GPU thread,
exactly as the PTX manual defines the ten opcodes it uses. Reading the
interpreter is the lab: each `elif` is the meaning of one PTX instruction.

It models only what this kernel needs: three register banks, one flat global
memory, three special registers. It is not a PTX implementation.

Standard library only.   Run: python3 labs/inference/ptx_interp.py
"""
PTX = """
ld.param.u64 %rd1, [_Z3addPfS_S__param_0];
ld.param.u64 %rd2, [_Z3addPfS_S__param_1];
ld.param.u64 %rd3, [_Z3addPfS_S__param_2];
cvta.to.global.u64 %rd4, %rd3;
cvta.to.global.u64 %rd5, %rd2;
cvta.to.global.u64 %rd6, %rd1;
mov.u32 %r1, %tid.x;
mov.u32 %r2, %ctaid.x;
mov.u32 %r3, %ntid.x;
mad.lo.s32 %r4, %r2, %r3, %r1;
mul.wide.s32 %rd7, %r4, 4;
add.s64 %rd8, %rd6, %rd7;
ld.global.f32 %f1, [%rd8];
add.s64 %rd9, %rd5, %rd7;
ld.global.f32 %f2, [%rd9];
add.f32 %f3, %f1, %f2;
add.s64 %rd10, %rd4, %rd7;
st.global.f32 [%rd10], %f3;
ret;
"""
PROGRAM = [line.rstrip(";").replace(",", " ").split() for line in PTX.strip().splitlines()]

# The launch: a grid of BLOCKS thread blocks, THREADS threads in each.
BLOCKS, THREADS = 2, 4
A, B, C = 0x1000, 0x2000, 0x3000          # addresses of the three arrays in global memory
N = BLOCKS * THREADS
memory = {}                               # global memory: address -> float (4 bytes per float)
for i in range(N):
    memory[A + 4 * i] = float(i)          # a = 0, 1, 2, ...
    memory[B + 4 * i] = 10.0 * i          # b = 0, 10, 20, ...
PARAMS = {"_Z3addPfS_S__param_0": A, "_Z3addPfS_S__param_1": B, "_Z3addPfS_S__param_2": C}


def run_thread(tid, ctaid, trace=False):
    """Execute the kernel for one thread. Returns the number of instructions executed."""
    reg = {}                                                  # this thread's private registers
    special = {"%tid.x": tid, "%ctaid.x": ctaid, "%ntid.x": THREADS}

    def val(operand):                                         # a register, a special register or a constant
        if operand in special:
            return special[operand]
        return reg[operand] if operand.startswith("%") else int(operand)

    for count, (op, *args) in enumerate(PROGRAM, 1):
        if op == "ret":
            return count
        dst = args[0]
        if op == "ld.param.u64":            reg[dst] = PARAMS[args[1].strip("[]")]      # read a kernel argument
        elif op == "cvta.to.global.u64":    reg[dst] = val(args[1])                     # address conversion: a no-op here
        elif op == "mov.u32":               reg[dst] = val(args[1])                     # copy (here: from a special register)
        elif op == "mad.lo.s32":            reg[dst] = val(args[1]) * val(args[2]) + val(args[3])   # multiply-add, low 32 bits
        elif op == "mul.wide.s32":          reg[dst] = val(args[1]) * val(args[2])      # 32 x 32 -> 64-bit product
        elif op == "add.s64":               reg[dst] = val(args[1]) + val(args[2])      # 64-bit integer add (pointer arithmetic)
        elif op == "ld.global.f32":         reg[dst] = memory[reg[args[1].strip("[]")]]  # load a float from global memory
        elif op == "add.f32":               reg[dst] = reg[args[1]] + reg[args[2]]       # the one line of real work
        elif op == "st.global.f32":         memory[reg[dst.strip("[]")]] = reg[args[1]]; dst = None   # store: the address is first
        else:
            raise ValueError("opcode not modelled: " + op)
        if trace:
            shown = "memory[0x%x] = %g" % (reg[args[0].strip("[]")], reg[args[1]]) if dst is None else \
                    "%s = %s" % (dst, ("0x%x" % reg[dst]) if dst.startswith("%rd") else ("%g" % reg[dst]))
            print(f"  {count:>2}  {op:<20} {shown}")


print(f"grid: {BLOCKS} blocks x {THREADS} threads; a at 0x{A:x}, b at 0x{B:x}, c at 0x{C:x}\n")
print("Trace of thread 2 in block 1 (tid.x = 2, ctaid.x = 1):")
run_thread(2, 1, trace=True)

executed = 0
for ctaid in range(BLOCKS):                 # on a GPU these run in parallel; the result is the same
    for tid in range(THREADS):
        executed += run_thread(tid, ctaid)
c = [memory[C + 4 * i] for i in range(N)]
print("\nc =", c)
assert c == [memory[A + 4 * i] + memory[B + 4 * i] for i in range(N)]
loads = sum(1 for op, *_ in PROGRAM if op == "ld.global.f32")
print(f"{N} threads executed {executed} instructions in total; per thread: {len(PROGRAM)} instructions,")
print(f"of which {loads} load from global memory, 1 stores to it and 1 (add.f32) is the arithmetic the kernel exists for.")
