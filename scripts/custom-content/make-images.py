#!/usr/bin/env python3
"""Render recolored card art and world backgrounds for the custom content.

Reads scripts/custom-content/definitions.mjs (through node), recolors each base image with the
entry's palette and writes the result under src/.vuepress/public/assets. Transparency is kept.
This is a recolor of existing art, not new artwork. Run from the repository root:

    python3 scripts/custom-content/make-images.py
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
PUBLIC = ROOT / "src" / ".vuepress" / "public" / "assets"
PLANT_DIR = PUBLIC / "image" / "plants"
ZOMBIE_DIR = PUBLIC / "image" / "zombies"
BACKGROUND_DIR = PUBLIC / "image" / "almanac" / "backgrounds"


def load_definitions():
    script = (
        "import('./scripts/custom-content/definitions.mjs')"
        ".then(m => console.log(JSON.stringify(m)))"
    )
    out = subprocess.run(
        ["node", "-e", script], cwd=ROOT, check=True, capture_output=True, text=True
    ).stdout
    return json.loads(out)


def recolor(image, palette, mix):
    """Map luminance onto a shadow-to-highlight gradient and blend it with the original colors."""
    rgba = np.asarray(image.convert("RGBA"), dtype=np.float32)
    rgb, alpha = rgba[..., :3], rgba[..., 3:]
    luminance = (rgb @ np.array([0.299, 0.587, 0.114], dtype=np.float32))[..., None] / 255.0
    # Stretch contrast a little so flat-looking art still reads as the new palette.
    luminance = np.clip((luminance - 0.5) * 1.15 + 0.5, 0.0, 1.0)
    shadow = np.array(palette["shadow"], dtype=np.float32)
    highlight = np.array(palette["highlight"], dtype=np.float32)
    mapped = shadow + (highlight - shadow) * luminance
    blended = rgb * (1.0 - mix) + mapped * mix
    out = np.concatenate([np.clip(blended, 0, 255), alpha], axis=-1).astype(np.uint8)
    return Image.fromarray(out, "RGBA")


def save(image, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    image.save(path, "WEBP", quality=90, method=6)
    print(f"wrote {path.relative_to(ROOT)}")


def main():
    data = load_definitions()
    palettes = data["palettes"]
    zombie_features = json.loads(
        (ROOT / "src/components/game-data/raw/Features/ZombieFeatures.json").read_text(encoding="utf-8")
    )["ZOMBIES"]
    zombie_sprite = {z["CODENAME"]: z["_CARDSPRITENAME"] for z in zombie_features}

    for plant in data["plants"]:
        source = PLANT_DIR / f"plants_{plant['base']}_c.webp"
        if not source.exists():
            sys.exit(f"missing base art: {source}")
        save(recolor(Image.open(source), palettes[plant["palette"]], plant["mix"]),
             PLANT_DIR / f"plants_{plant['codename']}_c.webp")

    for zombie in data["zombies"]:
        source = ZOMBIE_DIR / f"Zombie_{zombie_sprite[zombie['base']]}_0.webp"
        if not source.exists():
            sys.exit(f"missing base art: {source}")
        save(recolor(Image.open(source), palettes[zombie["palette"]], zombie["mix"]),
             ZOMBIE_DIR / f"Zombie_{zombie['sprite']}_0.webp")

    for world in data["worlds"]:
        background = world["background"]
        source = BACKGROUND_DIR / f"{background['base']}.webp"
        if not source.exists():
            sys.exit(f"missing base art: {source}")
        palette = background["palette"]
        if isinstance(palette, str):
            palette = palettes[palette]
        save(recolor(Image.open(source), palette, background["mix"]),
             BACKGROUND_DIR / f"{world['codename']}.webp")


if __name__ == "__main__":
    main()
