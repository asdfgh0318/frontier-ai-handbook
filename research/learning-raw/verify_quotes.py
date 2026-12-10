#!/usr/bin/env python3
"""Check every quoted passage in research/learning-science.md against its local source.

Usage (from the repo root):  python3 -I research/learning-raw/verify_quotes.py
Comparison ignores case, whitespace, punctuation, hyphenation and accents; letters and digits must match.
Some PDFs extract '=' as '5'; a quote that fails is retried with '=' replaced by '5'.
"""
import os, re, sys, unicodedata, glob

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P, R = os.path.join(ROOT, 'papers'), os.path.join(ROOT, 'research', 'learning-raw')
def pdf(n): return [os.path.join(P, 'ls-%s.raw.txt' % n), os.path.join(P, 'ls-%s.txt' % n)]
def web(n): return [os.path.join(R, n)]
SRC = {
 'DUN': pdf('dunlosky2013'), 'DH': pdf('donoghue-hattie2021'), 'RK06': pdf('roediger-karpicke2006a'),
 'KR08': pdf('karpicke-roediger2008'), 'KB11': pdf('karpicke-blunt2011'), 'ROW': pdf('rowland2014'),
 'ADE': pdf('adesope2017'), 'YANG': pdf('yang2021'), 'CEP06': pdf('cepeda2006'), 'CEP08': pdf('cepeda2008'),
 'KBA11': pdf('karpicke-bauernschmidt2011'), 'CARP': pdf('carpenter2012-spacing'), 'BB11': pdf('bjork2011'),
 'BDK': pdf('bjork-dunlosky-kornell2013'), 'RT07': pdf('rohrer-taylor2007'), 'RT06': pdf('rohrer-taylor2006-overlearning'),
 'ROH15': pdf('rohrer2015-interleaved'), 'ROH19': pdf('rohrer2019-rct'), 'BRUN': pdf('brunmair2019'),
 'FIRTH': pdf('firth2021-interleaving'), 'KOB08': pdf('kornell-bjork2008'), 'VERK': pdf('verkoeijen2014-replication'),
 'KOR05': pdf('koriat-bjork2005'), 'DESL': [os.path.join(P, 'ls-deslauriers2019-PMC6765278.xml')],
 'SWE': pdf('sweller1998'), 'KAL': pdf('kalyuga2007'), 'REN': pdf('renkl2000-fading'), 'KSC': pdf('kirschner2006'),
 'MM': pdf('mayer-moreno2003'), 'CHI94': pdf('chi1994'), 'BIS': pdf('bisra2018'), 'ICAP': pdf('chi-wylie2014'),
 'FREE': pdf('freeman2014'), 'BLOOM': pdf('bloom1984'), 'SLAV': pdf('slavin1987'), 'VONH': web('vonhippel-2sigma.txt'),
 'RICH': pdf('richland2009'), 'KHB': pdf('kornell-hays-bjork2009'), 'KAP': pdf('kapur2015-learning-from-pf'),
 'SK19': pdf('when-pf-fails'), 'IES': pdf('pashler2007-ies-guide'), 'W85': pdf('wilson2019-85'),
 'LI23': pdf('li2023-gamification'), 'SB23': pdf('silverman-barasch2023'), 'HLR': pdf('settles-meeder2016'),
 'LEIT': pdf('reddy2016-leitner'), 'MAW': pdf('math-academy-way'),
 'TTFT': web('ttft.txt'), 'QC': web('quantum-country-qcvc.txt'), 'PROMPTS': web('matuschak-prompts.txt'),
 'BOOKS': web('matuschak-books.txt'), 'MAHOW': web('mathacademy-how.txt'), 'MAPED': web('mathacademy-pedagogy.txt'),
 'BRIL': web('brilliant-teaches-math.txt'), 'KHAN': web('khan-mastery.txt'), 'KHANPCT': web('khan-mastery-pct.txt'),
 'KHANPROG': web('khan-skill-progress.txt'),
 'EPGATE': web('matuschak-ep-z43GdwxNzaXGvNs7Hdd57UD9KauMxRGbH45r8.txt'), 'EPRECALL': web('matuschak-ep-zH26uarYCm9y6tqzuxaGUzt.txt'),
 'EPSTATE': web('matuschak-ep-zHJBriKPXFC2VtF8MVCdj7K.txt'), 'EPSHORT': web('matuschak-ep-zLnMMGiCT6xDjMfMurTzKjs.txt'),
 'EPMISS': web('matuschak-ep-zX7RdiHGbHYnkFznUr9VZx7.txt'),
 'DUOSTREAK': web('duo-streak-improving.txt'), 'DUOHABIT': web('duo-streak-habit.txt'), 'DUOPATH': web('duo-path.txt'),
 'DUOBB': web('duo-birdbrain.txt'), 'DUOHLR': web('duo-hlr-blog.txt'), 'SM2': web('supermemo-sm2.txt'),
 'ANKI': web('anki-deck-options.txt'), 'FSRS': web('fsrs-ABC-of-FSRS.md'), 'DISTILL': web('distill-interactive.txt'),
 'VICTOR': web('victor-explorable.txt'), 'CASEHOW': web('case-explorables-howto.txt'), 'CASEREM': web('case-remember.txt'),
 'B1B': web('3b1b-lesson-nn.txt'), 'ZTH': web('karpathy-zth.txt'),
}
def norm(s):
    s = unicodedata.normalize('NFKD', s)
    s = ''.join(c for c in s if not unicodedata.combining(c))
    return re.sub(r'[^a-z0-9]', '', s.lower())
cache = {}
def text(i):
    if i not in cache:
        t = ''
        for f in SRC[i]:
            if os.path.exists(f):
                raw = open(f, encoding='utf-8', errors='replace').read()
                if f.endswith('.xml'): raw = re.sub(r'<[^>]+>', ' ', raw)
                t += ' ' + norm(raw)
        cache[i] = t
    return cache[i]
md = open(os.path.join(ROOT, 'research', 'learning-science.md'), encoding='utf-8').read()
ok = bad = 0; seen = set()
for line in md.splitlines():
    m = re.match(r'^- \*\*\[([A-Z0-9]+)-(\d+)\]\*\*(.*)$', line)
    if not m: continue
    sid, n, rest = m.group(1), m.group(2), m.group(3)
    a, b = rest.find(') "'), rest.rfind('"')
    a = a + 2 if a >= 0 else rest.find('"')   # the quote starts after the (location); locations may contain quote marks
    key = sid + '-' + n
    if key in seen: print('DUPLICATE ID', key); bad += 1
    seen.add(key)
    if sid not in SRC or a < 0 or b <= a: print('UNPARSED', key); bad += 1; continue
    q = rest[a + 1:b]; src = text(sid); good = True
    for piece in q.split('[...]'):
        p = norm(piece)
        if p and p not in src and norm(piece.replace('=', '5')) not in src: good = False
    if good: ok += 1
    else: bad += 1; print('FAIL', key, '|', q[:90])
print('checked', ok + bad, 'quotes; OK', ok, '; FAILED', bad)
sys.exit(1 if bad else 0)
