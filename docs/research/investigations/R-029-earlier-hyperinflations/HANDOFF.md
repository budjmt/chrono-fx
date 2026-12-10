# R-029 handoff · Austria 1921–24

Partial R-029 handoff at `844ba8c`, 2026-12-08. The [report](REPORT.md), [48-month register](data/older-episode-months.csv), [extractor](data/extract-austrian-months.py) and [app replay](data/check-austria.mts) cover the Austria tranche.

## Proposed integration for review

1. In `scripts/data/sources/hyperinflations.ts`, use the 48 crown-price values from Hubmann, Jobst and Maier v1 as an Austria monthly candidate. Retain the annual `oenb-cpi` series. Use `scalePrices` to match its yearly means and its existing high-month tier policy. In `scripts/data/sources/index.ts`, add source attribution for the ZBW deposit and CC BY 4.0. Credit the transformation to the app scale. Keep the 1914 stable anchor and the existing legal X-ATK → X-ATC change of unit.
2. Use the Federal Reserve's Austria series for July 1921–December 1924. Record the 42 fixed dates and the exact cents, then invert `100 / cents`. Keep January–June 1921 without monthly FX and surface the annual fallback when used. Note that post-stabilisation rates are coarse reciprocals of printed daily-quotation means. Keep the published annual Clio FX values. Their average basis and source differ from this test.
3. Decide whether 1924 should be available as post-stabilisation context. With the verified price input the automatic episode ends in 1922. A curated span through 1924 allows month pins through its December without treating 1924 as a period of continuing hyperinflation. Describe that distinction in the episode's source documentation.

## Checks for integration

- Assert 48 monthly AT price records and 42 X-ATK FX records for the proposed full window, with six explicit first-half-1921 FX gaps. Check 1922 CPI averages to the annual CPI and confirm the peak at August 1922, about +123% from July. Confirm annual-only requests still return their existing amounts. Review annual tier changes if the rebuilt detector reclassifies 1923.
- August→September 1922 should return approximately 190.58532 krone from 100 krone, tier D. USD 100 in August should give about 5,882,352.94 krone through the Fed series, tier D. Returning 1922 August krone into annual first schillings in 1925 should apply the 10,000:1 lineage once. Under the current data it produces approximately 0.02329341 schillings per 100 krone in the trial.
- Verify the UI labels the chosen month in Austrian purchasing-power and FX steps. Confirm January 1921 exchange, if shown with a month pin under the candidate, indicates that the rate came from the annual series.

The Austrian price series and 42 exchange observations are ready for review. Young's original exchange-rate notes and the six early monthly FX values remain unresolved. Greece, Hungary, Poland and China are outside this tranche.
