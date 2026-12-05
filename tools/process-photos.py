#!/usr/bin/env python3
"""
Обработка скриншотов фотографий LAVLA из 2GIS для альбома.

Что делает:
  * находит саму фотографию на скриншоте (самую длинную полосу «не чёрных» строк и столбцов),
    тем самым отрезает чёрные поля, статус-бар телефона и кнопки 2GIS, лежащие на чёрном фоне;
  * ничего не дорисовывает и не меняет в интерьере, водяной знак внутри фото остаётся;
  * уменьшает до 1200 px по длинной стороне и сохраняет в WebP.

Использование:
  pip install pillow
  python3 tools/process-photos.py raw/IMG_1.png=lavla-counter raw/IMG_2.png=lavla-interior ...
  (результат: assets/images/<имя>.webp)

Дополнительно:
  --trim T,B,L,R   доп. обрезка в процентах после автоопределения (если остался кусок интерфейса)
  --threshold N    яркость, ниже которой пиксель считается чёрным (по умолчанию 28)
  --preview        только показать найденные границы, ничего не сохранять
Всегда проверь результат глазами: водяной знак источника должен остаться.
"""
import argparse, os, sys
from PIL import Image

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "images")

def longest_run(flags):
    best, start, cur = (0, 0), None, 0
    for i, f in enumerate(list(flags) + [False]):
        if f and start is None: start = i
        if not f and start is not None:
            if i - start > best[1] - best[0]: best = (start, i)
            start = None
    return best

def detect(img, thr):
    g = img.convert("L"); w, h = g.size
    small = g.resize((max(1, w // 4), max(1, h // 4)))
    sw, sh = small.size; px = small.load()
    rows = [sum(px[x, y] > thr for x in range(sw)) / sw > 0.55 for y in range(sh)]
    t, b = longest_run(rows)
    cols = [sum(px[x, y] > thr for y in range(t, b)) / max(1, b - t) > 0.55 for x in range(sw)]
    l, r = longest_run(cols)
    return (l * 4, t * 4, min(w, r * 4), min(h, b * 4))

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("pairs", nargs="+", help="путь=имя, например raw/1.png=lavla-counter")
    ap.add_argument("--trim", default="0,0,0,0")
    ap.add_argument("--threshold", type=int, default=28)
    ap.add_argument("--max", type=int, default=1200)
    ap.add_argument("--quality", type=int, default=82)
    ap.add_argument("--preview", action="store_true")
    a = ap.parse_args()
    tt, tb, tl, tr = [float(v) / 100 for v in a.trim.split(",")]
    os.makedirs(OUT, exist_ok=True)
    for pair in a.pairs:
        if "=" not in pair: sys.exit(f"нужно путь=имя: {pair}")
        src, name = pair.split("=", 1)
        img = Image.open(src).convert("RGB")
        l, t, r, b = detect(img, a.threshold)
        cw, ch = r - l, b - t
        l, r = l + int(cw * tl), r - int(cw * tr)
        t, b = t + int(ch * tt), b - int(ch * tb)
        print(f"{src}: {img.size} -> crop ({l},{t},{r},{b}) = {r-l}x{b-t}")
        if a.preview: continue
        out = img.crop((l, t, r, b))
        out.thumbnail((a.max, a.max), Image.LANCZOS)
        dst = os.path.join(OUT, name.replace(".webp", "") + ".webp")
        out.save(dst, "WEBP", quality=a.quality, method=6)
        print("   saved", os.path.relpath(dst))

if __name__ == "__main__":
    main()
