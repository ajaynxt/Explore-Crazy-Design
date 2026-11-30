#!/usr/bin/env python3
"""Repair export separators and broken text-file aliases before publishing.
Never fabricate unavailable original assets. The report records remaining gaps."""
from pathlib import Path
import re, json, html, subprocess, tempfile, shutil
from urllib.parse import unquote, urlsplit
ROOT=Path(__file__).resolve().parents[1]
DEMOS=ROOT/"demos"
SEP=re.compile(r"\n[ \t]*={20,}[ \t]*\s*$")
aliases={5:{"index.js":"script.js"},14:{"main.js":"script.js"},22:{"xmas-tree.css":"christmas_tree_animation.css"},27:{"index.js":"script.js"},91:{"rotating-xmas-tree.css":"rotating-chrismas-tree.css"},112:{"app.js":"script.js"}}
report={"count":0,"separators_removed":0,"reference_fixes":0,"modules_inlined":0,"javascript_syntax_errors":[],"projects":[]}
def local_ref(ref):
    if not ref or ref.startswith(("#","//","/")): return False
    return not urlsplit(ref).scheme
def path_for(folder, ref):
    return folder/unquote(urlsplit(ref).path)
def write(path,text):
    path.write_text(text,encoding="utf-8")
for folder in sorted(p for p in DEMOS.iterdir() if p.is_dir()):
    entry=folder/"index.html"
    if not entry.is_file(): continue
    n=int(folder.name.split("-")[0])
    title=folder.name.split("-",1)[1].replace("-"," ").title()
    item={"id":n,"slug":folder.name,"missing":[],"fixed":[]}
    for p in folder.rglob("*"):
        if p.is_file() and p.suffix.lower() in (".html",".js",".css",".svg",".mjs"):
            text=p.read_text(encoding="utf-8")
            clean=SEP.sub("",text).rstrip()+"\n"
            if clean.rstrip()!=text.rstrip():
                report["separators_removed"]+=1
                write(p,clean)
    # Generated fallback is explicitly marked, not represented as an original asset.
    fallback=folder/"asset-unavailable.svg"
    write(fallback, f'<svg xmlns="http://www.w3.org/2000/svg" width="960" height="600" viewBox="0 0 960 600"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#25224d"/><stop offset="1" stop-color="#126a76"/></linearGradient></defs><rect width="960" height="600" fill="url(#g)"/><circle cx="760" cy="160" r="150" fill="#fff" opacity=".07"/><circle cx="230" cy="470" r="160" fill="#fff" opacity=".07"/><text x="480" y="260" fill="#fff" font-family="system-ui,sans-serif" font-size="30" text-anchor="middle">{html.escape(title)}</text><text x="480" y="315" fill="#ddd" font-family="system-ui,sans-serif" font-size="19" text-anchor="middle">Original media asset unavailable</text><text x="480" y="370" fill="#fff" font-family="system-ui,sans-serif" font-size="16" text-anchor="middle">AJAYNXT / CRAZY LAB</text></svg>')
    for p in folder.glob("*.html"):
        text=p.read_text(encoding="utf-8")
        # Repair known mismatches without duplicating an already-loaded script.
        for old,new in aliases.get(n,{}).items():
            if not (folder/new).is_file(): continue
            oldq=re.escape(old)
            if new.endswith(".js") and re.search(r'src\s*=\s*["\x27](?:\./)?'+re.escape(new)+r'["\x27]',text,re.I):
                text,count=re.subn(r'<script\b[^>]*src\s*=\s*["\x27](?:\./)?'+oldq+r'["\x27][^>]*>\s*</script\s*>',"",text,flags=re.I)
            else:
                text,count=re.subn(r'((?:src|href)\s*=\s*["\x27])(?:\./)?'+oldq+r'(["\x27])',lambda m:m[1]+new+m[2],text,flags=re.I)
            if count: item["fixed"].append(old+" -> "+new);report["reference_fixes"]+=count
        # Opaque-origin sandbox iframes cannot fetch local module scripts using CORS.
        # Embed local module source, retaining remote ESM imports and sandbox isolation.
        def module(m):
            tag=m[0]
            if not re.search(r'\btype\s*=\s*["\x27]module["\x27]',tag,re.I):return tag
            src=re.search(r'\bsrc\s*=\s*["\x27]([^"\x27]+)["\x27]',tag,re.I)
            if not src or not local_ref(src[1]):return tag
            target=path_for(folder,src[1])
            if not target.is_file():return tag
            code=target.read_text(encoding="utf-8")
            if re.search(r'(?:from\s*|import\s*)["\x27]\.{1,2}/',code):return tag
            report["modules_inlined"]+=1
            return '<script type="module">\n'+re.sub(r'</script',r'<\\/script',code,flags=re.I)+'\n</script>'
        text=re.sub(r'<script\b[^>]*>\s*</script\s*>',module,text,flags=re.I)
        def fix_tag(m):
            tag=m[0];kind=m[1].lower()
            ref=re.search(r'\b(?:src|href)\s*=\s*["\x27]([^"\x27]+)["\x27]',tag,re.I)
            if not ref or not local_ref(ref[1]) or path_for(folder,ref[1]).exists():return tag
            missing=ref[1]
            if missing not in item["missing"]:item["missing"].append(missing)
            if kind=="img":
                return tag[:ref.start(1)]+"asset-unavailable.svg"+tag[ref.end(1):]
            return tag
        text=re.sub(r'<(script|img|link|video|audio|source|iframe)\b[^>]*>',fix_tag,text,flags=re.I)
        if item["missing"] and "</body>" in text.lower() and "aj-source-gap" not in text:
            notice='<div class="aj-source-gap" role="note" style="position:fixed;left:8px;bottom:8px;max-width:75%;z-index:2147483646;background:#101522e6;color:white;padding:6px 9px;font:10px/1.3 system-ui;border-radius:8px;pointer-events:none">Some original assets are unavailable</div>'
            text=re.sub(r'</body>',lambda m:notice+m[0],text,count=1,flags=re.I)
        write(p,text)
    for p in folder.glob("*.js"):
        if not shutil.which("node"):break
        code=p.read_text(encoding="utf-8")
        ext=".mjs" if re.search(r"^\s*(?:import|export)\b",code,re.M) else ".js"
        with tempfile.NamedTemporaryFile(suffix=ext,mode="w",encoding="utf-8") as tmp:
            tmp.write(code);tmp.flush()
            result=subprocess.run(["node","--check",tmp.name],capture_output=True,text=True)
        if result.returncode:report["javascript_syntax_errors"].append(str(p.relative_to(ROOT)))
    report["projects"].append(item)
report["count"]=len(report["projects"])
write(ROOT/"demo-audit.json",json.dumps(report,indent=2))
print(json.dumps({k:v for k,v in report.items() if k!="projects"},indent=2))
print("Projects with missing source references:",sum(bool(x["missing"]) for x in report["projects"]))
if report["count"]!=121:raise SystemExit("Expected exactly 121 demos")
if report["javascript_syntax_errors"]:raise SystemExit("Demo JavaScript syntax check failed")
