"""Keeps the photography page fast. Run by .github/workflows/compress.yml after every photo push.

For each photo in images/<Category>/ it makes a small version in photography/thumbs/,
and it lists every photo with its size in photography/photos.json. Nothing here needs editing by hand.
"""
import json
import subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
THUMBS = ROOT / "photography" / "thumbs"
LIST = ROOT / "photography" / "photos.json"
TYPES = {".jpg", ".jpeg", ".png", ".webp"}
WIDTH = 800


def run(*args):
    return subprocess.run(args, check=True, capture_output=True, text=True).stdout


def handle(photo, known):
    path = photo.relative_to(ROOT).as_posix()
    size = photo.stat().st_size
    thumb = THUMBS / photo.relative_to(ROOT / "images").parent / (photo.name + ".webp")
    old = known.get(path)
    # Same file size as last time and the small version exists: nothing to do
    if old and old["bytes"] == size and thumb.exists():
        return old, thumb
    thumb.parent.mkdir(parents=True, exist_ok=True)
    try:
        run("convert", f"{photo}[0]", "-auto-orient", "-resize", f"{WIDTH}x>", "-strip", "-quality", "72", str(thumb))
        w, h = map(int, run("convert", f"{photo}[0]", "-auto-orient", "-format", "%w %h", "info:").split())
    except subprocess.CalledProcessError as error:
        print(f"Skipped {path}: {error.stderr.strip()[:200]}")
        return None, thumb
    return {"path": path, "w": w, "h": h, "bytes": size}, thumb


def main():
    known = {p["path"]: p for p in json.loads(LIST.read_text())} if LIST.exists() else {}
    photos = sorted(p for p in (ROOT / "images").rglob("*") if p.suffix.lower() in TYPES)
    with ThreadPoolExecutor(4) as pool:
        done = [d for d in pool.map(lambda p: handle(p, known), photos) if d[0]]
    # If nothing could be read, the tool is broken, not the photos: stop before emptying the page
    if photos and not done:
        raise SystemExit("No photo could be read, so nothing was changed")
    keep = {thumb for _, thumb in done}
    for old in THUMBS.rglob("*.webp"):
        if old not in keep:
            old.unlink()
    LIST.write_text("[\n" + ",\n".join(json.dumps(p) for p, _ in done) + "\n]\n")
    print(f"{len(done)} photos listed")


if __name__ == "__main__":
    main()
