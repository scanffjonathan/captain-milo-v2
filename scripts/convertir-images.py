"""Convertit en WebP les images PNG ou JPEG déposées dans public/.

Usage, depuis la racine du projet :  python3 scripts/convertir-images.py
Prérequis : Python 3 et Pillow (pip install Pillow).

Les dimensions et la transparence sont conservées. L'original est supprimé de
public/ une fois la version WebP relue : garder une copie des fichiers fournis.
"""
from pathlib import Path

from PIL import Image

PUBLIC = Path(__file__).resolve().parent.parent / "public"

for source in sorted(PUBLIC.rglob("*")):
    if source.suffix.lower() not in {".png", ".jpg", ".jpeg"}:
        continue
    target = source.with_suffix(".webp")
    if target.exists():
        print(f"Ignorée, {target.name} existe déjà : {source.relative_to(PUBLIC)}")
        continue
    with Image.open(source) as image:
        transparent = "A" in image.getbands() or "transparency" in image.info
        converted = image.convert("RGBA" if transparent else "RGB")
    converted.save(target, "WEBP", quality=90 if transparent else 88, method=6, alpha_quality=100)
    with Image.open(target) as check:
        check.load()
        if check.size != converted.size:
            raise SystemExit(f"Conversion incorrecte : {source}")
    before, after = source.stat().st_size // 1024, target.stat().st_size // 1024
    source.unlink()
    print(f"{target.relative_to(PUBLIC)} : {before} Ko -> {after} Ko")
