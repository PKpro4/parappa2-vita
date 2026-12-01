#!/usr/bin/env python3
"""Convert the decomp's progress/report.json (objdiff report) into docs/progress.json for the site.
Usage: python3 make_progress.py path/to/progress/report.json [docs/progress.json]"""
import json, sys, time
src = sys.argv[1]; dst = sys.argv[2] if len(sys.argv) > 2 else "progress.json"
r = json.load(open(src)); m = r["measures"]
units = []
for u in r["units"]:
    um = u["measures"]
    if um.get("total_functions", 0) and um.get("matched_functions", 0) < um["total_functions"]:
        units.append({"name": u["name"], "f": um.get("matched_functions", 0), "t": um["total_functions"],
                      "pct": round(float(um.get("matched_code_percent", 0)), 1)})
units.sort(key=lambda x: (x["pct"], -x["t"]))
json.dump({"matched": m["matched_functions"], "total": m["total_functions"],
           "codePct": round(float(m["matched_code_percent"]), 1),
           "updated": time.strftime("%Y-%m-%d"), "units": units[:8]}, open(dst, "w"), indent=1)
