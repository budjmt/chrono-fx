"""
Text of each page of a PDF, for the citation checker (scripts/data/cite.ts, `book`).

    pdf_text.py <in.pdf> <out.json> [--ocr-below N] [--ocr-pages 70,72] [--ocr-only 12,13,86]
                [--lang ita_old]

Writes {"pages": [text of page 1, page 2, ...], "ocr": [indices of pages read by OCR],
"forced": [the --ocr-pages given], "only": [the --ocr-only given, or null], "lang": the OCR language}. Pages given with --ocr-pages (1-based PDF pages) are always
read by OCR, as one block of text (tables read row by row): for scans whose own text layer garbles
them without being caught by the tests below.
A page whose text layer has fewer than N characters (default 200) is rendered and read with
Tesseract instead: a scan without a text layer, or with only a running head. So is one whose
text layer is unreadable (`readable` below 0.3: fonts without a Unicode map, which extract as
"7KH SDS?ULRI" for "The papyri of"), and every page of a document whose median is below 0.4.

With --ocr-only (1-based PDF pages), only those pages may be read by OCR; the rest keep their text
layer, however thin. For a long scan without a text layer, where the citations quote a few pages.

With --lang, OCR reads in that Tesseract language (default eng): ita_old for 18th-century
Italian, whose long s it reads as ſ rather than f. The language is saved as "lang".

Progress goes to standard output every 25 pages read by OCR. While it runs, the pages done so far
are saved to <out.json>.partial every 25 pages read by OCR; a run stopped part-way resumes from
there if the PDF and the options are the same, and the file is removed at the end.

Run with the PyMuPDF venv (PDF_PYTHON, default ~/.local/share/pdf-tools/bin/python); Tesseract
from TESSERACT (default `tesseract` on PATH, else ~/.local/bin/tesseract).
"""

import json
import os
import re
import shutil
import subprocess
import sys
import tempfile

import pymupdf


WORD = re.compile(r'["(“‘]?[A-Z]?[a-z]+[.,;:)”’"]?')


def readable(text: str) -> float:
    """The share of tokens with letters in them that look like words (lower or Capitalised, a vowel)."""
    toks = [t for t in text.split() if re.search("[A-Za-z]", t)]
    if len(toks) < 30:
        return 1.0
    ok = sum(1 for t in toks if WORD.fullmatch(t) and re.search("[aeiouy]", t.lower()))
    return ok / len(toks)


def tesseract() -> str | None:
    exe = os.environ.get("TESSERACT") or shutil.which("tesseract")
    if exe:
        return exe
    home = os.path.expanduser("~/.local/bin/tesseract")
    return home if os.path.exists(home) else None


def ocr(page: "pymupdf.Page", exe: str, lang: str, block: bool = False) -> str:
    with tempfile.TemporaryDirectory() as tmp:
        png = os.path.join(tmp, "page.png")
        page.get_pixmap(dpi=300).save(png)
        out = subprocess.run(
            [exe, png, "stdout", "-l", lang, *(["--psm", "6"] if block else [])],
            capture_output=True,
            text=True,
            check=True,
            # One thread: on a busy computer several wait on each other, and a page took ten minutes.
            env={"OMP_THREAD_LIMIT": "1", **os.environ},
        )
        return out.stdout


EVERY = 25


def save(path: str, data: dict) -> None:
    """Write JSON atomically, so a run stopped mid-write leaves the old file whole."""
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False)
    os.replace(tmp, path)


def main() -> None:
    args = sys.argv[1:]
    below = 200
    if "--ocr-below" in args:
        i = args.index("--ocr-below")
        below = int(args[i + 1])
        del args[i : i + 2]
    forced: list[int] = []
    if "--ocr-pages" in args:
        i = args.index("--ocr-pages")
        forced = [int(p) for p in args[i + 1].split(",") if p]
        del args[i : i + 2]
    only: list[int] | None = None
    if "--ocr-only" in args:
        i = args.index("--ocr-only")
        only = [int(p) for p in args[i + 1].split(",") if p]
        del args[i : i + 2]
    lang = "eng"
    if "--lang" in args:
        i = args.index("--lang")
        lang = args[i + 1]
        del args[i : i + 2]
    src, dst = args
    exe = tesseract()
    if forced and not exe:
        sys.exit("--ocr-pages needs Tesseract (TESSERACT, or tesseract on PATH)")
    st = os.stat(src)
    # What a partial run must match to be resumed.
    key = {
        "size": st.st_size,
        "mtime": st.st_mtime,
        "below": below,
        "forced": forced,
        "only": only,
        "lang": lang,
    }
    partial = dst + ".partial"
    pages: list[str] = []
    ocred: list[int] = []
    if os.path.exists(partial):
        try:
            with open(partial, encoding="utf-8") as f:
                saved = json.load(f)
            if saved.get("key") == key:
                pages, ocred = saved["pages"], saved["ocr"]
                print(f"  resuming {os.path.basename(src)} at page {len(pages) + 1}", flush=True)
        except (OSError, ValueError, KeyError):
            pages, ocred = [], []
    name = os.path.basename(src)
    with pymupdf.open(src) as doc:
        texts = [page.get_text() for page in doc]
        scores = sorted(readable(t) for t in texts)
        garbled = bool(scores) and scores[len(scores) // 2] < 0.4
        total = len(texts)
        read_now = 0
        reported = 0
        for i, page in enumerate(doc):
            if i < len(pages):
                continue
            text = texts[i]
            if i + 1 in forced:
                pages.append(ocr(page, exe, lang, block=True))
                ocred.append(i)
                read_now += 1
            else:
                allowed = only is None or i + 1 in only
                thin = len(text.strip()) < below
                if exe and allowed and (thin or garbled or readable(text) < 0.3):
                    read = ocr(page, exe, lang)
                    read_now += 1
                    # Only where it reads clearly more, or clearly better: OCR of a page that has
                    # its text is worse.
                    if (thin and len(read.strip()) > 1.5 * len(text.strip()) + 20) or readable(
                        read
                    ) > readable(text) + 0.2:
                        text = read
                        ocred.append(i)
                pages.append(text)
            if read_now - reported >= EVERY:
                reported = read_now
                print(f"  {name}: page {i + 1} of {total}, {read_now} read by OCR", flush=True)
                save(partial, {"key": key, "pages": pages, "ocr": ocred})
    save(dst, {"pages": pages, "ocr": ocred, "forced": forced, "only": only, "lang": lang})
    if os.path.exists(partial):
        os.remove(partial)
    print(f"  {name}: {len(pages)} pages, {len(ocred)} by OCR", flush=True)


if __name__ == "__main__":
    main()
