"""Extract official facility photo lists from the saved DNSC WordPress export."""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
pages = []
for name in ("pages-full-1.json", "pages-full-2.json"):
    pages.extend(json.loads((ROOT / "data" / name).read_text(encoding="utf-8")))

raw = next(page for page in pages if page["slug"] == "facilities")["content"]["rendered"]
matches = re.findall(
    r'(\w+):\s*\{\s*name:\s*"([^"]+)",\s*images:\s*\[([^\]]+)\]', raw
)
facilities = [
    {"id": key, "name": label, "images": re.findall(r'https?://[^"\s]+', image_list)}
    for key, label, image_list in matches
]
if len(facilities) != 14 or sum(len(item["images"]) for item in facilities) < 50:
    raise RuntimeError("The saved Facilities data did not match the expected gallery")

output = ROOT / "about-data.js"
output.write_text(
    "/* Official DNSC Facilities gallery from the 25 November 2026 page export. */\n"
    + "window.DNSC_ABOUT_DATA = "
    + json.dumps({"facilities": facilities}, ensure_ascii=False, separators=(",", ":"))
    + ";\n",
    encoding="utf-8",
)
print(f"Wrote {len(facilities)} facilities and {sum(len(item['images']) for item in facilities)} photos")
