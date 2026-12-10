# R-051 · Suzhou rice handoff

**Decision requested:** Keep the verified 1742–1754 Suzhou Prefecture packet
as a tier-C research candidate for a local rice measure. The
[verification](REPORT.md) and [review ledger](data/grain-and-wage-anchors.csv)
give 13 potential annual observations and the quantities derived from them.
Public data use requires a separate rights decision and local representation
consistent with [R-055](../R-055-historical-economy-geography/TASK.md).

If approved after those checks, represent the series separately as
`qing-suzhou-rice-wang-1992`. Record the exact annual price as reported,
native official taels per cangshi, 103.5 litres per cangshi, report count,
source page and edition, locality and unresolved grade. Preserve the
reader-facing distinction between reporting method and market price.
The current code has no rice method or contemporaneous official-tael
catalog entry. It can preserve the baseline while this remains a
documentation experiment. Scope any future feature before writing into
the grain calculation, catalog, China CPI, FX or silver routes.

Check these derived conversions when evaluating the local display:
1746 1 tael → 75.547445 L, 1752 1 tael → 44.805195 L,
1746 → 1752 1 tael's rice → 1.686131 taels, reverse → 0.593074.
An absent year or missing/zero local price should provide no candidate quantity.
Check that analysis uses a volume and that existing commodity routes still use
their original inputs.

First retrieve matching Suzhou archival rows for 1746, 1751 and 1752,
with identifiers, dates and documented reuse terms. Compare all available grades
and show whether the annual method can be reproduced. An inability to reconcile
the series belongs in its note and scope. The GPIH workbook is a separate
check-only lead for Ming and isolated later data. Japan and the Mesopotamian
norms remain independent packets.
