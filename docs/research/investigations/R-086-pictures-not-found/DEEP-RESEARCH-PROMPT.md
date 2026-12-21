# R-086 research request: pictures of money that scripts could not reach

For Claude Cowork in the Claude app, where it can use a browser. ChatGPT Deep Research can do the searching, but
not the saving of images.

**Update, 2026-12-21 (later):** Claude Code did part of this brief through the user's browser. Task 1 is done: both
files were fetched, and the second is the coin's ticket, not its other side. Saint Pierre and Miquelon now has its
own notes (British Museum 2005,1212.1–.3), so drop it from task 2. The places searched that day, with no result for
the other currencies, are listed in R-086's entry in BACKLOG.md; don't search them again.

## Project context

ChronoFX converts money across currencies and time, and shows each currency with pictures of its coins and notes.
Each picture records its source page, its licence and its author, and appears in the app with that credit.

The pictures must meet these rules:

- **Allowed:** museums, libraries, archives, central banks and issuers, and Wikimedia Commons files whose source
  is one of these or the uploader's own photograph.
- **Licences:** public domain, CC0, CC BY, CC BY-SA, GFDL, and also non-commercial (NC) and no-derivatives (ND)
  licences.
- **Fair use:** a design still under copyright may be used, but only when no free picture exists, and only from
  a Wikipedia's own non-free copy or the issuer's site.
- **Never:** dealers', auction houses', grading services' or collectors' sites, or Commons files copied from them.
  This rules out, for example, CNG, Heritage, Spink, Noonans, NumisBids, coinarchives, MA-Shops, cgb, Numista,
  uCoin, Colnect, banknote.ws and Ron Wise's worldpapermoney.
- **All-rights-reserved pictures are not used.** Nor are scans whose institution requires a licence that hasn't
  been granted.

Bot checks that clear by themselves may be waited through. Stop at any check that asks for a click, a checkbox, a
puzzle or a captcha, and report it. Don't log in, fill in forms, buy anything or get round paywalls.

## Question and scope

**Task 1: save two images that have been found but not yet saved.** The British Museum's gold 10 dollars of
British Columbia, 1862, museum number 1864,1203.2, page https://www.britishmuseum.org/collection/object/C_1864-1203-2.
Its "Use this image" pages give the photographs as CC BY-NC-SA 4.0. The files are:

1. https://media.britishmuseum.org/media/Repository/Documents/2026_9/9_11/401e49f0_462f_44ce_a270_b4c000bd8a6b/CMB54672r.jpg
2. https://media.britishmuseum.org/media/Repository/Documents/2026_9/9_11/fb92ef06_15df_4a99_ab12_b4c000bd8ad2/CMB54672___Copy.jpg

Scripts can't fetch them, because the image server leaves out its intermediate certificate. Save both files
through the browser, or through the page's own download if it gives a larger copy without a form. Keep their names.
Quote the licence statement on each image's "Use this image" page, with its asset number.

**Task 2: find a picture of these currencies' own money.** Each now shows another country's money, which it
used, as a stand-in.

| Currency | Years | Its own money to find | Stand-in now |
| --- | --- | --- | --- |
| Solomon Islands pound | 1899–1966 | notes of the British Solomon Islands Protectorate government, 1916–1932 | Australian penny, 1945 |
| Italian Somaliland lira | 1925–1941 | silver 5 and 10 lire of Victor Emmanuel III for Somalia, 1925 | Italian 20 centesimi, 1940 |
| Saint Pierre and Miquelon franc | 1890–1959 | notes of the Banque des Îles Saint-Pierre et Miquelon (from about 1890); the 1 and 2 francs of 1948; Caisse Centrale notes of 1947–1959 issued for the islands | French 5 francs note, 1922 |
| British Columbia dollar | 1865–1871 | (task 1 covers it) any note of a bank in British Columbia of the 1860s | Canadian 5 cents, 1858 |

**Task 3: find a free picture to replace two exceptions.** The user allowed these only until a free picture is
found:

- **Gambian pound, 1964–1971:** any coin or note of the Gambia Currency Board. Today it shows the £5 note from
  Greek Wikipedia, whose copy comes from banknote.ws.
- **Haitian gourde of the law of 22 July 1871:** the notes of 10 and 20 gourdes (Pick 64 and 65). Today they are
  cut from Schaaf's _Paper Money of Haïti_ (2011), a collector's book whose pictures have no stated source.

**Out of scope:** units of account, which were never coins or notes, and currencies that already have a picture
from a museum or Commons.

## Baseline and leads

**Searched already, with no usable picture.** Searching them again needs a new approach:

- Wikimedia Commons (titles, categories and full text)
- the American Numismatic Society's collection database
- Europeana
- the Smithsonian's open-access records
- Te Papa
- KENOM
- Openverse
- the Banca d'Italia's museum page
- the Banque de la République d'Haïti's site
- dLOC, whose results for "gourdes 1871" are newspaper scans
- for the gourde: the Library of Congress, Yale, Harvard, Gallica, DigitaltMuseum, Finna, Auckland Museum,
  Powerhouse, Museums Victoria and the National Museum of Denmark

**The British Museum, searched through a browser:**

- Somaliland 5 and 10 lire of 1925: 1935,0401.9403 and .9404, with no photographs.
- Saint Pierre 1 and 2 francs of 1948: 1981,0515.23 and 1981,0302.58, with no photographs.
- Saint Pierre notes: its only ones are Caisse Centrale notes dated 1947–1963 (2005,1212.1–.5). They have
  photographs; check each one's licence and date. The 1947–1959 ones would do.
- Solomon Islands: no notes of before 1977.
- British Columbia 20 dollars of 1862 (1864,1203.1): all rights reserved.
- Gourde: a 20 gourdes of 1871 (1984,0605.1302), with no photograph.

**Refused or unreadable by scripts, which a browser might open:**

- Museums Victoria's and Auckland Museum's collection sites. For Museums Victoria, check each image's licence:
  some are CC BY, others all rights reserved.
- The Fitzwilliam Museum (certificate error).
- Penn Museum (403).
- The National Museum of Australia, the Reserve Bank of Australia's museum and the Australian War Memorial: not
  tried. Australia's notes circulated in the Solomon Islands.
- The Bank of Canada Museum, the Royal BC Museum and Library and Archives Canada: not tried.
- The Musée de l'Arche at Saint-Pierre, the Archives de Saint-Pierre-et-Miquelon and the Banque de France's
  heritage pages: not tried.

**Rejected:**

- Commons's 27 francs of Saint Pierre (copied from cgb, a dealer) and its 20 francs (from a collector's blog).
- Commons's "SPM001.JPG" (no source).
- Commons's Somalia 4 bese (from CNG).
- Commons's qirsh of Hejaz and Nejd (from uCoin).

## Evidence requirements

For each picture found, give:

- the object page's URL and the museum or record number
- the object's description, denomination, issuer and date as the page gives them
- the licence statement, quoted from the page, with the URL of its licence
- the credit line the page asks for
- the largest image's URL, and whether it shows the front, the back or both

Say how the date shown is known: the date on the object, or the museum's dating. Report each place searched without
a result, with the search words used, so it is not searched again.

## Deliverable and acceptance criteria

**One Markdown report**, `YYYY-MM-DD-R-086-cowork.md`, giving:

- a disposition for each currency in tasks 2 and 3: found (with the evidence above), not found (with the places
  searched), or only all-rights-reserved or unlicensed copies found (with their pages)
- the result of task 1, with the licence quotes

Start the report with this front matter:

```yaml
---
task: R-086
source: Claude Cowork
date: YYYY-MM-DD
status: unverified
---
```

If the user has given you the ChronoFX repository folder, save the report in `docs/research/incoming/`, and write
nothing else in the repository. Otherwise give it to the user.

**Save the image files outside the repository,** in the user's Downloads folder unless the user names another,
with their original names, and list them in the report. Never put images in the repository: Claude Code reviews
them and adds them.

Task 1 is done when both files are saved and their licences quoted. Tasks 2 and 3 are done when each currency has a
disposition.
