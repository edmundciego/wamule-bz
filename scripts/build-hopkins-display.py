"""Build public display WebPs from the verified Hopkins Grove Initial plan."""

import argparse
import hashlib
import json
import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter, features

SOURCE_SHA256 = "8bad0f35082071660bdb90d154f7673e2625b4146ad07c193fceaf4c8e47c9b9"
SOURCE_SIZE = (5700, 4800)
PUBLISHED_RASTER = "hopkins-d82e5880371e8de7.webp"
OVERVIEW_WIDTHS = (1200, 1800, 2400)
CARD_BOX = (201, 2776, 1354, 4624)
CARD_RADIUS = 201
CARD_GRAY = 153
ADJUSTMENTS = {"brightness": 1.04, "contrast": 1.07, "saturation": 1.04, "laplacian": 0.55}


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def remove_price_card(plan):
    # The printed card is underneath black survey ink. Isolate the card and
    # carry the existing achromatic line work back onto a white background.
    card = plan.crop(CARD_BOX)
    silhouette = Image.new("L", card.size)
    ImageDraw.Draw(silhouette).rounded_rectangle(
        (0, 0, card.width - 1, card.height - 1), radius=CARD_RADIUS, fill=255
    )
    red, green, blue = card.split()
    maximum = ImageChops.lighter(ImageChops.lighter(red, green), blue)
    minimum = ImageChops.darker(ImageChops.darker(red, green), blue)
    neutral = ImageChops.subtract(maximum, minimum).point(lambda value: 255 if value <= 2 else 0)
    dark = maximum.point(lambda value: 255 if value < 65 else 0)
    ink = ImageChops.multiply(neutral, dark)
    excluded = ImageDraw.Draw(ink)
    # The badge and corner-price triangle are artwork belonging to the card.
    excluded.rectangle((150, 38, 953, 492), fill=0)
    excluded.rectangle((110, 1579, 184, 1655), fill=0)

    edges = ImageChops.multiply(ink.filter(ImageFilter.MaxFilter(5)), neutral)
    lightened_ink = card.convert("L").point(lambda value: min(255, round(value * 255 / CARD_GRAY)))
    white = Image.new("L", card.size, 255)
    replacement = Image.composite(lightened_ink, white, edges).convert("RGB")
    # Preserve the short red section of the road boundary that crosses the card.
    road_box = (666, 1181, 728, 1201)
    road = card.crop(road_box)
    road_red, road_green, _ = road.split()
    red_ink = ImageChops.subtract(road_red, road_green).point(lambda value: 255 if value >= 35 else 0)
    replacement.paste(road, road_box[:2], red_ink)
    result = plan.copy()
    result.paste(replacement, CARD_BOX[:2], silhouette)
    return result


def overview(plan, width):
    rendition = plan
    halving_widths = []
    while rendition.width // 2 >= width:
        next_width = rendition.width // 2
        rendition = rendition.resize((next_width, round(next_width * plan.height / plan.width)), Image.Resampling.LANCZOS)
        halving_widths.append(next_width)
    rendition = rendition.resize((width, round(width * plan.height / plan.width)), Image.Resampling.LANCZOS)
    rendition = ImageEnhance.Brightness(rendition).enhance(ADJUSTMENTS["brightness"])
    rendition = ImageEnhance.Contrast(rendition).enhance(ADJUSTMENTS["contrast"])
    rendition = ImageEnhance.Color(rendition).enhance(ADJUSTMENTS["saturation"])
    amount = ADJUSTMENTS["laplacian"]
    kernel = (0, -amount, 0, -amount, 1 + 4 * amount, -amount, 0, -amount, 0)
    return rendition.filter(ImageFilter.Kernel((3, 3), kernel, scale=1)), halving_widths


def write_rendition(image, output, label, **encoding):
    temporary = output / f"{label}.webp"
    image.save(temporary, format="WEBP", method=6, **encoding)
    sha256 = digest(temporary)
    target = output / f"{sha256[:16]}-{label}.webp"
    temporary.replace(target)
    return {
        "file": target.name,
        "sha256": sha256,
        "width": image.width,
        "height": image.height,
        "bytes": target.stat().st_size,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    if digest(args.source) != SOURCE_SHA256:
        parser.error("the source differs from the verified Hopkins Grove Initial raster")
    with Image.open(args.source) as original:
        if original.size != SOURCE_SIZE:
            parser.error("the source plan dimensions do not match the public map coordinates")
        plan = remove_price_card(original.convert("RGB"))

    args.output.mkdir(parents=True, exist_ok=True)
    native = write_rendition(plan, args.output, "native", lossless=True)
    derivatives = []
    for width in OVERVIEW_WIDTHS:
        rendition, widths = overview(plan, width)
        output = write_rendition(rendition, args.output, str(width), quality=88)
        derivatives.append({"halving_widths": widths, **output})

    manifest = {
        "command": [sys.executable, *sys.argv],
        "libwebp_version": features.version("webp"),
        "source_sha256": SOURCE_SHA256,
        "source_dimensions": SOURCE_SIZE,
        "published_raster": PUBLISHED_RASTER,
        "price_card_removed": True,
        "price_card_bounds": CARD_BOX,
        "overview_filter": "Lanczos",
        "overview_adjustments": ADJUSTMENTS,
        "overview_encoding": {"format": "WebP", "quality": 88, "method": 6},
        "native_encoding": {"format": "WebP", "lossless": True, "method": 6},
        "native": native,
        "overview": derivatives,
    }
    (args.output / "build-manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")


if __name__ == "__main__":
    main()
