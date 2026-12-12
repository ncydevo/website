"""Copy page images from the WordPress uploads into src/images/, resized.

The WordPress originals are up to 2560px and several hundred KB. This makes
a copy no larger than 1600px on its longest side (JPEG, quality 80), which
is plenty: the build (eleventy-img) then makes the small, modern versions
browsers actually download.

Usage (from the repo root):
    python3 scripts/migration/import_images.py scripts/migration/images.json

images.json maps the new path under src/images/ to the path under
reference/wordpress/uploads/. Re-running is safe; existing files are kept.
Needs Pillow (pip install pillow).
"""
import json, sys
from pathlib import Path
from PIL import Image

UPLOADS = Path("reference/wordpress/uploads")
DEST = Path("src/images")
MAX = 1600

mapping = json.loads(Path(sys.argv[1]).read_text())
for dest, src in mapping.items():
    out = DEST / dest
    if out.exists():
        continue
    out.parent.mkdir(parents=True, exist_ok=True)
    im = Image.open(UPLOADS / src).convert("RGB")
    im.thumbnail((MAX, MAX), Image.LANCZOS)
    im.save(out.with_suffix(".jpg"), "JPEG", quality=80, optimize=True, progressive=True)
    print(f"{src} -> {out.with_suffix('.jpg')} {im.size}")
