#!/usr/bin/env python3
import sys, json, os
from pathlib import Path
rows=json.loads(sys.stdin.read() or "[]")
seen=set(); kept=[]
for r in rows:
    if r["id"] in seen: continue
    seen.add(r["id"]); kept.append(r)
kept.sort(key=lambda r:r["id"])
sys.stdout.write(json.dumps(kept,separators=(",",":")))
env=os.environ.get("MAKEFUN_OUTPUT_DIR")
if env:
    d=Path(env)/"output"; d.mkdir(parents=True,exist_ok=True)
    (d/"dossier.json").write_text(json.dumps({"bounty":"u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88","entry":"main.py"}))
