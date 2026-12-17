"""Builds compressed WebP photos, favicons and the share image into dist/assets."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

SRC = Path(__file__).resolve().parent / "photos"  # photos d'origine (vaeco.fr)
OUT = Path(__file__).resolve().parents[1] / "dist"
IMG = OUT / "assets" / "img"
NAVY, LOGO_BG, WHITE = (3, 18, 70), (28, 28, 104), (240, 240, 250)

PHOTOS = {  # source -> SEO file name
    "v1.jpg": "camion-benne-amovible-vaeco",
    "v2.jpg": "camion-ampirole-bras-de-grue-vaeco",
    "v3.jpg": "camion-porte-benne-chantier",
    "v4.jpg": "benne-gravats-livraison-chantier",
    "v5.jpg": "location-benne-rue-paris",
}
WIDTHS = (480, 960, 1440)

for src, name in PHOTOS.items():
    im = Image.open(SRC / src).convert("RGB")
    for w in WIDTHS:
        if w > im.width:
            continue
        h = round(im.height * w / im.width)
        im.resize((w, h), Image.LANCZOS).save(IMG / f"{name}-{w}.webp", "WEBP", quality=60 if w == 1440 else 72, method=6)
    print(name, im.size)

# Logo: the client's mark redrawn (white V + triangle on navy square), from logo.jpg geometry.
V = [(12, 20), (140, 20), (120, 52), (188, 168), (145, 242)]
TRI = [(185, 20), (270, 20), (228, 92)]

def mark(size, pad=0.0):
    s = size * 4
    im = Image.new("RGB", (s, s), LOGO_BG)
    d = ImageDraw.Draw(im)
    k = s * (1 - 2 * pad) / 290
    ox, oy = s * pad, s * pad + (290 - 251) / 2 * k
    for poly in (V, TRI):
        d.polygon([(ox + x * k, oy + y * k) for x, y in poly], fill=WHITE)
    return im.resize((size, size), Image.LANCZOS)

mark(32, .08).save(OUT / "favicon-32.png")
mark(180, .12).save(OUT / "apple-touch-icon.png")
mark(192, .12).save(OUT / "icon-192.png")
mark(512, .12).save(OUT / "icon-512.png")
mark(48, .08).save(OUT / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])

# Share image 1200x630: real truck photo under a navy veil, mark and headline.
bg = Image.open(SRC / "v1.jpg").convert("RGB")
bg = bg.resize((1200, 1200), Image.LANCZOS).crop((0, 300, 1200, 930))
veil = Image.new("RGB", bg.size, NAVY)
og = Image.blend(bg, veil, 0.62)
d = ImageDraw.Draw(og)
font = lambda n, s: ImageFont.truetype(f"C:/Windows/Fonts/{n}", s)
og.paste(mark(120, .1), (72, 72))
d.text((72, 250), "Location de bennes", font=font("segoeuib.ttf", 76), fill="white")
d.text((72, 340), "& transport BTP en Île-de-France", font=font("segoeuib.ttf", 52), fill="white")
d.rectangle((72, 430, 232, 436), fill=(0, 124, 251))
d.text((72, 470), "Dès 300 € HT · Livraison et traitement inclus · 06 42 95 94 94",
       font=font("segoeui.ttf", 32), fill="white")
d.text((215, 105), "VAECO", font=font("segoeuib.ttf", 54), fill="white")
og.save(OUT / "assets" / "og-vaeco.jpg", "JPEG", quality=82, optimize=True, progressive=True)
print("ok")
