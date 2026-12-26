#!/usr/bin/env python3
"""Inline local scripts and the map data into one self-contained page: dist/index.html.
The hosted viewer can't reliably load files by relative path, so the published page
must not depend on any. Edit index.html / *.js, then run: python3 build.py"""
import json, pathlib, re
here = pathlib.Path(__file__).parent
html = (here / "index.html").read_text()

def inline(m):
    src = m.group(1)
    if src.startswith("http"):
        return m.group(0)
    code = (here / src).read_text().replace("</script", "<\\/script")
    return f"<script>/* {src} */\n{code}\n</script>"
html = re.sub(r'<script src="([^"]+)"></script>', inline, html)

world = json.dumps(json.loads((here / "world.json").read_text()), separators=(",", ":"))
old = 'fetch(new URL("world.json",document.baseURI)).then(r=>{if(!r.ok)throw new Error("map data HTTP "+r.status);return r.json();})'
assert html.count(old) == 1
html = html.replace(old, 'Promise.resolve().then(()=>JSON.parse(document.getElementById("world-data").textContent))')
html = html.replace("</body>", f'<script type="application/json" id="world-data">{world}</script>\n</body>', 1)
# the data block must come before the main script runs: move it to the top of <body>
blk = f'<script type="application/json" id="world-data">{world}</script>\n'
html = html.replace(blk, "", 1).replace("<body>", "<body>\n" + blk, 1)
assert 'src="lib/' not in html and "procon.js\"" not in html
(here / "dist").mkdir(exist_ok=True)
(here / "dist" / "index.html").write_text(html)
print("dist/index.html", len(html) // 1024, "KB")
