"""Build small gallery previews while leaving every full-size artwork untouched.

Run with Python and Pillow after adding artwork to public/archive or
public/projects/gallery. The browser only requests the original in the lightbox.
"""
import hashlib
import json
from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parents[1]
public = root / "public"
destination = public / "gallery-previews"
destination.mkdir(exist_ok=True)
manifest = {}
stats = {}
for folder in [public / "archive", public / "projects" / "gallery"]:
    original_bytes = preview_bytes = count = 0
    for source in sorted(folder.iterdir()):
        if source.suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp"}:
            continue
        relative = "/" + source.relative_to(public).as_posix()
        name = hashlib.sha256(relative.encode()).hexdigest()[:16] + ".webp"
        preview = destination / name
        with Image.open(source) as image:
            image = ImageOps.exif_transpose(image)
            image.thumbnail((640, 640), Image.Resampling.LANCZOS)
            image.save(preview, format="WEBP", quality=78, method=6)
        manifest[relative] = "/gallery-previews/" + name
        count += 1
        original_bytes += source.stat().st_size
        preview_bytes += preview.stat().st_size
    stats[folder.relative_to(public).as_posix()] = {
        "count": count, "original_bytes": original_bytes,
        "preview_bytes": preview_bytes,
        "reduction_percent": round(100 * (1 - preview_bytes / original_bytes), 1),
    }
(root / "data" / "galleryPreviews.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
print(json.dumps(stats, indent=2))
