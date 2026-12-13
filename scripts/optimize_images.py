"""Build responsive WebP variants from the cropped source photos.

Usage (from the project root): python scripts/optimize_images.py
Needs Pillow. Writes public/img/<name>-<width>.webp for every width in WIDTHS,
plus public/og.jpg. Sources are low-resolution stills from Instagram videos, so larger
widths are upscaled with Lanczos and a light unsharp mask; replace the files in
source-images/ with the owner's originals and re-run for full quality.
"""
from pathlib import Path

from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "source-images"
OUT = ROOT / "public" / "img"
WIDTHS = (320, 480, 640, 828, 1080)  # keep in sync with src/lib/image-loader.ts
QUALITY = 78


def variant(img: Image.Image, width: int) -> Image.Image:
    height = round(img.height * width / img.width)
    resized = img.resize((width, height), Image.Resampling.LANCZOS)
    if width > img.width:
        resized = resized.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2))
    return resized


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for source in sorted(SRC.glob("*.png")):
        img = Image.open(source).convert("RGB")
        for width in WIDTHS:
            variant(img, width).save(OUT / f"{source.stem}-{width}.webp", "WEBP", quality=QUALITY, method=6)
        print(f"{source.stem}: {img.width}x{img.height}")

    hero = Image.open(SRC / "calabresa.png").convert("RGB")
    og = variant(hero, 1200)
    top = (og.height - 630) // 2
    og.crop((0, top, 1200, top + 630)).save(ROOT / "public" / "og.jpg", "JPEG", quality=82, optimize=True)


if __name__ == "__main__":
    main()
