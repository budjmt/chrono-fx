"""Check the pilot handoffs, their tables, local files and local Markdown headings."""
import csv
from pathlib import Path
import re
from urllib.parse import unquote

base = Path(__file__).resolve().parents[2]
folders = [next(base.glob(f"R-{n:03}-*")) for n in (63, *range(141,151))]
links = tables = 0
failures = []
for folder in folders:
    for path in folder.rglob("*.csv"):
        with path.open(encoding="utf-8", newline="") as f:
            header, *data = csv.reader(f)
        assert len(header) == len(set(header)) and data and all(len(r) == len(header) for r in data), path
        tables += 1
    for path in folder.rglob("*.md"):
        for link in re.findall(r"\]\(([^()\s]+)\)", path.read_text(encoding="utf-8")):
            if link.startswith(("https:", "http:")):
                continue
            name, _, anchor = unquote(link).partition("#")
            target = (path.parent / name).resolve() if name else path
            links += 1
            if not target.exists():
                failures.append((path.name, link))
            elif anchor and target.suffix == ".md" and target.parent in folders:
                headings = re.findall(r"^#+ (.+)$", target.read_text(encoding="utf-8"), re.M)
                slugs = [re.sub(r"[^\w -]", "", h.lower()).replace(" ", "-") for h in headings]
                if anchor not in slugs:
                    failures.append((path.name, link))
assert not failures, failures
print(links, "local handoff links and", tables, "CSV structures checked")
