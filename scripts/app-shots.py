"""Turn screenshots of the desktop app into the site's WebP images.

Input: a folder with one subfolder per app language (en, ru, uk, es, pt), holding 2x PNG screenshots of a
1440x900 window in both themes (<screen>-dark.png and <screen>-light.png), taken from the app with demo
data (no real names, accounts or keys).
Output: public/app/<lang>/<name>-<width>.webp, a full window or a crop of it, at 1x and 2x. A full window
also gets <name>-light-<width>.webp from the light-theme screenshot: the hero tour switches between them.

    python3 scripts/app-shots.py /path/to/screenshots
"""

import sys
from pathlib import Path

from PIL import Image

# name: (source file, crop box in 1x window pixels or None for the whole window)
SHOTS = {
    "profiles": ("profiles-dark.png", None),
    "editor": ("editor-dark.png", None),
    "fingerprint": ("editor-tab2-dark.png", None),
    "proxies": ("proxies-dark.png", None),
    "bulk": ("profiles-selection-dark.png", None),
    "scenarios": ("automation-tab1-dark.png", None),
    "agents": ("agents-tab2-dark.png", None),
    "profiles-crop": ("profiles-dark.png", (224, 0, 1440, 560)),
    "fingerprint-crop": ("editor-tab2-dark.png", (224, 0, 1440, 600)),
    "editor-proxy-crop": ("editor-tab1-dark.png", (224, 0, 1440, 600)),
    "proxies-crop": ("proxies-dark.png", (224, 0, 1440, 400)),
    "scenarios-crop": ("automation-tab1-dark.png", (224, 0, 1440, 460)),
    "api-crop": ("automation-dark.png", (224, 0, 1440, 620)),
    "agents-crop": ("agents-tab2-dark.png", (224, 0, 1440, 620)),
    "bulk-crop": ("profiles-selection-dark.png", (224, 300, 1440, 900)),
    "templates-crop": ("templates-dark.png", (224, 0, 1440, 300)),
    "palette-crop": ("palette-dark.png", (224, 0, 1440, 700)),
    "integrations-crop": ("automation-tab2-dark.png", (224, 0, 1440, 700)),
    "quickstart-crop": ("automation-tab4-dark.png", (224, 0, 1440, 500)),
    "recordings-crop": ("recordings-dark.png", (224, 0, 1440, 500)),
}


def main(src: Path) -> None:
    out_root = Path(__file__).resolve().parent.parent / "public" / "app"
    for lang_dir in sorted(p for p in src.iterdir() if p.is_dir()):
        out = out_root / lang_dir.name
        out.mkdir(parents=True, exist_ok=True)
        for name, (file, box) in SHOTS.items():
            save(Image.open(lang_dir / file), box, out, name)
            if box is None:
                save(Image.open(lang_dir / file.replace("-dark.", "-light.")), box, out, f"{name}-light")


def save(image: Image.Image, box, out: Path, name: str) -> None:
    image = image.convert("RGB")
    if box:
        image = image.crop(tuple(v * 2 for v in box))
    for scale in (2, 1):
        w, h = image.width * scale // 2, image.height * scale // 2
        image.resize((w, h), Image.LANCZOS).save(out / f"{name}-{w}.webp", quality=82, method=6)


if __name__ == "__main__":
    main(Path(sys.argv[1]))
