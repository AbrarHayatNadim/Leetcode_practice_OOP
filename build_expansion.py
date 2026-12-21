from pathlib import Path
import json, re, ast, shutil, textwrap
from content import P
SRC=Path('/tmp/walkccc/LeetCode-main/solutions')
repo='https://github.com/walkccc/LeetCode'
D=Path('dist')
# The generated code library itself is the portable source; fresh upstream data is optional.
dirs={int(p.name.split('.')[0]):p for p in SRC.iterdir() if p.is_dir() and p.name.split('.')[0].isdigit()} if SRC.exists() else {}
old={p['id']:p for p in json.loads((D/'assets/problems.json').read_text())}
for line in Path('expansion.tsv').read_text().splitlines():
    if not line.strip(): continue
    id,difficulty,tags,priority,time,space,statement,approach,example,trace,q,a,pitfall=line.split('|')
    id=int(id); folder=dirs.get(id)
    title=folder.name.split('. ',1)[1] if folder else old[id]['title']
    title={28:'Find the Index of the First Occurrence in a String',547:'Number of Provinces',542:'01 Matrix'}.get(id,title)
    slug=re.sub(r'[^a-z0-9]+','-',title.lower()).strip('-')
    if id==205: slug='isomorphic-strings'
    if id==50: slug='powx-n'
    if id==69: slug='sqrtx'
    if id==547: slug='number-of-provinces'
    if id==705: slug='design-hashset'
    if id==706: slug='design-hashmap'
    if id==28: slug='find-the-index-of-the-first-occurrence-in-a-string'
    if id==191: slug='number-of-1-bits'
    if id==23: slug='merge-k-sorted-lists'
    if id==394: slug='decode-string'
    code={}; sources={}
    for lang,ext in [('python','py'),('java','java')]:
        override=Path('source_overrides')/f'{id}.{ext}'
        if override.exists():
            raw=override.read_text().strip()
            sources[lang]='Original implementation for Interview Lab'
        elif folder is not None:
            f=folder/f'{id}.{ext}'
            variants={25:2,62:2,116:2,139:3,222:2,230:3,410:3,567:2,844:2}
            if id in variants and (folder/f'{id}-{variants[id]}.{ext}').exists(): f=folder/f'{id}-{variants[id]}.{ext}'
            if not f.exists():
                f=sorted(folder.glob(f'*.{ext}'))[0]
            raw=f.read_text().strip()
            sources[lang]=f'{repo}/blob/main/solutions/{folder.name}/{f.name}'
            # Add commonly supplied standard library imports for use outside LeetCode.
            if lang=='python':
                needed=[]
                for mod in ('collections','heapq','bisect','math','itertools','functools','random','re','string','operator'):
                    if re.search(r'\b'+mod+r'\.',raw) and not re.search(r'(?m)^import '+mod+r'\b',raw):
                        needed.append('import '+mod)
                if re.search(r'\b(List|Optional|Tuple|Dict|Set|Deque|DefaultDict|Any)\b',raw) and 'from typing import' not in raw:
                    needed.append('from typing import List, Optional, Tuple, Dict, Set, Deque, DefaultDict, Any')
                if re.search(r'\b(cache|lru_cache)\b',raw) and 'from functools import' not in raw and ('@cache' in raw or '@lru_cache' in raw):
                    needed.append('from functools import cache, lru_cache')
                if re.search(r'\binf\b',raw) and not re.search(r'\bmath\.inf\b',raw) and 'from math import' not in raw:
                    # Do not interfere with explicit local definitions.
                    needed.append('from math import inf')
                prefix='from __future__ import annotations\n'+'\n'.join(needed)+'\n\n'
                raw='# MIT-licensed solution: Peng-Yu Chen (walkccc); see WALKCCC-LICENSE.txt.\n'+prefix+raw
            else:
                prefix='' if re.search(r'(?m)^import java.util\.\*;',raw) else 'import java.util.*;\n'
                raw='// MIT-licensed solution: Peng-Yu Chen (walkccc); see WALKCCC-LICENSE.txt.\n'+prefix+raw
        elif id in old:
            raw=old[id][lang];sources[lang]=old[id]['sources'][lang]
        else: raise RuntimeError(id)
        code[lang]=raw
    ast.parse(code['python'])
    record=dict(id=id,title=title,slug=slug,difficulty=difficulty,tags=tags.split(','),priority=priority,
        statement=statement,approach=[x.strip() for x in approach.split(';')],time=time,space=space,
        python=code['python'],java=code['java'],example=example,steps=[dict(zip(('state','text'),s.split('~'))) for s in trace.split(';')],
        question=q,answer=a,pitfall=pitfall,stepDuration=4,url='https://leetcode.com/problems/'+slug+'/',sources=sources)
    P.append(record)
assert len(P)==300 and len({p['id'] for p in P})==300
(D/'assets/problems.json').write_text(json.dumps(P,ensure_ascii=False,indent=2))
print(f'{len(P)} problems, {len(P)-34} newly added')
