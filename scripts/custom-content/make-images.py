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


def recolor(image, palette, mix, contrast=1.15):
    """Map luminance onto a shadow-to-highlight gradient and blend it with the original colors."""
    rgba = np.asarray(image.convert("RGBA"), dtype=np.float32)
    rgb, alpha = rgba[..., :3], rgba[..., 3:]
    luminance = (rgb @ np.array([0.299, 0.587, 0.114], dtype=np.float32))[..., None] / 255.0
    # Stretch contrast a little so flat-looking art still reads as the new palette.
    luminance = np.clip((luminance - 0.5) * contrast + 0.5, 0.0, 1.0)
    shadow = np.array(palette["shadow"], dtype=np.float32)
    highlight = np.array(palette["highlight"], dtype=np.float32)
    mapped = shadow + (highlight - shadow) * luminance
    blended = rgb * (1.0 - mix) + mapped * mix
    out = np.concatenate([np.clip(blended, 0, 255), alpha], axis=-1).astype(np.uint8)
    return Image.fromarray(out, "RGBA")


def placeholder_card(size, label):
    """A neutral stand-in card. It uses none of the game's artwork, so replace it with real art later."""
    from PIL import ImageDraw, ImageFont

    card = Image.new("RGBA", size, (52, 64, 82, 255))
    draw = ImageDraw.Draw(card)
    draw.rounded_rectangle((6, 6, size[0] - 7, size[1] - 7), radius=18, outline=(170, 190, 215, 255), width=4)
    font = ImageFont.load_default(size=22)
    draw.text((size[0] / 2, size[1] / 2), "?", fill=(220, 230, 242, 255), font=font, anchor="mm")
    return card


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
        if plant.get("art") == "placeholder":
            size = Image.open(PLANT_DIR / f"plants_{plant['base']}_c.webp").size
            save(placeholder_card(size, plant["name"]["en"]), PLANT_DIR / f"plants_{plant['codename']}_c.webp")
            continue
        source = PLANT_DIR / f"plants_{plant['base']}_c.webp"
        if not source.exists():
            sys.exit(f"missing base art: {source}")
        save(recolor(Image.open(source), palettes[plant["palette"]], plant["mix"]),
             PLANT_DIR / f"plants_{plant['codename']}_c.webp")

    for zombie in data["zombies"]:
        if zombie.get("art") == "placeholder":
            size = Image.open(ZOMBIE_DIR / f"Zombie_{zombie_sprite[zombie['base']]}_0.webp").size
            save(placeholder_card(size, zombie["name"]["en"]), ZOMBIE_DIR / f"Zombie_{zombie['sprite']}_0.webp")
            continue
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
        save(recolor(Image.open(source), palette, background["mix"], background.get("contrast", 1.15)),
             BACKGROUND_DIR / f"{world['codename']}.webp")


if __name__ == "__main__":
    main()
