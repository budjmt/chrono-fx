# Year slider for long ranges: design study

Component: `src/lib/components/YearPin/YearPin.svelte`, used twice in `src/routes/+page.svelte`
(`min = coverage.min`, `max = conv.currentYear`). Tests involved: `e2e/converter.test.ts` (year steps, URL
year below the default range, "year sliders"), `e2e/mobile.test.ts` ("a finger drags the slider…"),
`e2e/rendering.test.ts` (pattern pixels), `e2e/browse-settings.test.ts` (axe audit).

## 1. Recommendation

Keep one slider and one native `<input type="range">` whose value is the year. Change how years are
laid out along the track. Long tracks get a **fixed, labelled, piecewise scale**: recent centuries get
more width, and long "no data" runs are squeezed. Pointer input and the drawn thumb follow that scale. The
native input stays in place for keyboard and screen-reader use. Then fix Page Up/Page Down so they
step by a fixed number of years.

Do **not** build a sliding window or an era picker (see section 2). Both make the slider's range
change while the user works, break the "whole range at a glance" shading that U2 promises, and add a
second control to drag or tab to.

Build it in four steps. Each step can ship and be tested on its own.

1. **Keys (small change, do it first).** Add an `onkeydown` to the range input. Page Up/Page Down move
   ±10 years, and Shift+Page Up/Page Down move ±100 years. Add the same Shift step to the year box.
   Today Chromium and Firefox move a range input's Page Up/Page Down by 10% of its range: about 82 years
   for sterling from 1209, and 224 years for the denarius. The year box already moves ±10 years, so the
   two controls disagree.
2. **Scale module.** Add a pure function `trackScale(min, max, tiers)` in a new file,
   `src/lib/components/YearPin/scale.ts`. It returns cumulative edges, with no DOM involved. Unit-test it
   with vitest (section 4.1).
3. **Draw with the scale.** `trackBands`, the marks (`at`), the spans (`shownSpans`) and a new drawn
   thumb all read positions from the scale. Add tick labels and seams where the scale changes, plus a
   break glyph on each squeezed gap.
4. **One pointer path.** Your own track handler (`onTrackDown`/`slideTo`) handles every pointer type,
   mouse included. It maps x to a year through the scale. The native input becomes transparent, with
   `pointer-events: none`, but keeps its focus, keys and accessibility role.

Tracks of 300 years or fewer (most currencies) stay **exactly linear**, as they are today. This keeps
the risk low and leaves most existing tests unchanged.

## 2. Comparison

Assumed track width on a Pixel 7 (412 CSS px viewport): about 250–280 px once the year box and padding
are taken off. This is an estimate; measure it in e2e. At 275 px, years per pixel come out as:

| Track                                                               | Linear today | Recommended scale: 1900–today         | 1500–1899 | before 1500                         |
| ------------------------------------------------------------------- | ------------ | ------------------------------------- | --------- | ----------------------------------- |
| 1500–2026                                                           | 1.9 yr/px    | 0.95 yr/px                            | 2.8 yr/px | none                                |
| 1209–2026 (GBP, M5)                                                 | 3.0 yr/px    | 1.1 yr/px                             | 3.4 yr/px | 6.7 yr/px                           |
| 211 BCE–2026 (denarius; data ends early, the rest padded "no data") | 8.1 yr/px    | gap squeezed to about 5% of the track | —         | about 1.8 yr/px over its data years |

### Option 1: sliding window (a 150–300-year window that pans) with an overview minimap

- **ARIA:** it is unclear what `aria-valuemin`/`aria-valuemax` should be.
  - If they are the window's bounds, they change as the user moves. Home and End then go to the
    window's ends, which contradicts the WAI-ARIA APG Slider pattern (Home = minimum of the _slider_).
    Screen readers either say nothing about the new bounds or need a live region ("Showing 1800 to
    2026"). That region is chatty on every pan and is a status message under SC 4.1.3.
  - If they are the full range, the visual and accessible models diverge. That is not a failure, but
    it is confusing to explain.
- **Pointer:** reaching a year outside the window needs either edge auto-pan (time-based and
  dwell-dependent, hard with a tremor) or dragging the minimap brush. A brush is a dragging movement,
  so SC 2.5.7 requires single-pointer alternatives (prev/next window buttons, or click-to-centre). Its
  handles also need 24×24 targets (SC 2.5.8). That makes two draggable things in one row.
- **Shading:** the reliability overview now lives in the minimap, which has today's compression
  problem, while the window shows only part of the data. This undercuts U2: "see where the data gets
  thin _before_ they pick a year".
- **Touch:** the extra minimap row costs vertical space, and the brush handles compete with the page's
  vertical scroll (`touch-action`).
- **Svelte effort:** high. You need window state synced with typed and URL years, two pointer
  handlers, auto-pan on keyboard steps, and a live region.
- **E2E:** substantial rework of the drag test, plus new tests for the brush, panning and announcements.
- **Prior art:** stock-chart range navigators (Highcharts Navigator, TradingView), d3-brush, Grafana
  time ranges, video-editor timeline zoom. Most brushes have poor keyboard support. Highcharts needs a
  dedicated accessibility module for its navigator.
- **Verdict:** rejected. The most interaction, state and announcement cost, for a precision gain the
  year box already offers.

### Option 2: non-linear (piecewise) scale. Recommended.

- **ARIA:** unchanged. The value is still the year, `min`/`max` are the full range and the step is 1.
  APG keyboard behaviour stays native. A scale is only a visual mapping, so nothing extra is announced:
  the bounds never move and focus never moves.
- **Honesty:** distances are no longer proportional to time. Labelled ticks at the scale changes,
  visible seams and a break glyph on squeezed gaps make that visible (SC 1.3.1: what the layout implies
  is also in the text and labels). The legend flyouts and `aria-valuetext` already give exact years.
- **Pointer and touch:** modern years get 2–3× more track, so a finger lands within about ±2 years in
  1900–today on long tracks. The arrows and keys fine-tune from there. SC 2.5.7 is met already: tap or
  click on the track, the ▲▼ buttons and the year box are single-pointer alternatives. The pointer-cancel
  revert stays (SC 2.5.2).
- **Shading:** the bands are drawn on the same scale. Modern bands get wider, so their patterns
  become legible: a pattern tile is 4–6 px, which helps SC 1.4.1 where today a 1-year band is
  sub-pixel. Long no-data runs stop dominating the denarius track.
- **Svelte effort:** moderate. One pure module, a drawn thumb, and the existing touch path extended to
  all pointers.
- **E2E:** almost no breakage, because linear stays the default for tracks of 300 years or fewer. Add
  tests for the scale and mapping.
- **Prior art:** the Google Photos and Apple Photos timeline scrubbers (labelled years, uneven spacing
  by content), audio faders on a dB scale, broken-axis charts. The APG "Media Seek Slider" example
  shows the same value/valuetext split.

### Option 3: two-level control (era or century picker plus a fine slider)

- **ARIA:** a `<select>` or radio group is easy to make accessible. But the slider's
  `aria-valuemin`/`aria-valuemax` then change with the era. Typing a year from another era in the year
  box must switch the era silently. Home and End go to the ends of the era. It adds one more tab stop
  per side, so four more on the page.
- **Pointer:** good precision inside an era, but moving between eras takes two actions.
- **Shading:** the overview is lost unless a minimap is added, which leads back to option 1.
- **Touch:** another row. The app already uses a year → month → day disclosure (`PickerDisclosure`),
  so the pattern is familiar, but stacking a level _above_ the year adds clutter for the 95% of uses
  after 1900.
- **Svelte effort:** moderate, plus state syncing (era ↔ year).
- **E2E:** most tests that type or drag a year need the era set first, or must check that it follows.
- **Prior art:** date pickers with decade → year → month views (MUI, Windows), the Years/Months/Days
  views in Apple Photos.
- **Verdict:** rejected as the main control. It hides the overview and adds steps for the common case.

### Option 4: keep it linear, add keys and rely on the year box

- **ARIA and keyboard:** fine after the Page Up fix. Home and End already work natively.
- **Pointer:** poor. At 3–8 years per pixel on a phone, a finger cannot pick a modern year. This does
  not _fail_ SC 2.5.7 or SC 2.5.8, because the year box and arrows are the alternatives, but the
  slider becomes nearly useless for its main audience.
- **Shading:** modern bands are 15–40 px wide in total on deep tracks, so the patterns are barely
  readable.
- **Svelte effort:** trivial.
- **E2E:** one new keyboard test.
- **Verdict:** necessary but not sufficient. It is step 1 of the recommendation.

### Summary

|                       | Accessible semantics                | Pointer precision (modern) | Overview shading | Extra controls  | Effort       |
| --------------------- | ----------------------------------- | -------------------------- | ---------------- | --------------- | ------------ |
| 1 Window + minimap    | weak (moving bounds, announcements) | good                       | split            | brush + buttons | high         |
| **2 Piecewise scale** | **native, unchanged**               | **good**                   | **whole range**  | **none**        | **moderate** |
| 3 Era + slider        | moving bounds                       | good                       | era only         | select per side | moderate     |
| 4 Linear + keys       | native                              | poor                       | compressed       | none            | trivial      |

## 3. Behaviour spec

### 3.1 Scale (`scale.ts`)

```ts
/** Fractions 0..1 along the track: year y occupies [edges[y-min], edges[y-min+1]). */
export function trackScale(min: Year, max: Year, tiers?: YearData[]): number[];
export const yearAt = (edges: number[], min: Year, f: number): Year; // binary search, clamped
```

- `n = max − min + 1`. If `n ≤ 300` or `tiers` is undefined (still loading), return the linear scale
  `edges[i] = i / n`. That is exactly today's layout.
- Otherwise give each year a weight:
  - era weight: `1` before 1500, `2` from 1500 to 1899, `6` from 1900 on;
  - **long gap:** a maximal run of `null` tiers of at least 50 years has a total weight of **24**,
    spread evenly over its years (`24 / length` each). This replaces the era weight for those years.
  - `edges` is the cumulative sum of the weights divided by the total.
- The scale depends only on `min`, `max` and `tiers`. It does **not** depend on the selected year, so
  the track never shifts under the user, and one side's year never reshapes the other side's track.
  This keeps the existing "doesn't reshade" test valid.
- Store `EDGE_ERAS = [1500, 1900]` and the weights as named constants in one place, so they can be
  tuned.
- Helpers: `left(y) = edges[y-min]*100`, `width(y0,y1) = (edges[y1-min+1]-edges[y0-min])*100`,
  `centre(y) = (edges[y-min]+edges[y-min+1])*50`.

### 3.2 Rendering

- **Bands:** `trackBands(tiers, edges)`. Keep the same run-merging, but take `left` and `width` from
  the edges. Keep the class `band tier-fill-{tier|none}`.
- **Marks and spans:** replace `at()` with `centre()`, and the span arithmetic with
  `left()`/`width()`.
- **Drawn thumb:** add `<span class="thumb" aria-hidden="true" style:left="{centre(year)}%">` after the
  input, with the current thumb look: 0.7rem × 1.25rem, 1.5px `--rule` border, `--surface` fill,
  `margin-left: -0.35rem`. Give it at least 3:1 contrast against the bands (SC 1.4.11).
- **Native input:** `opacity: 0; pointer-events: none` for all pointers (today only `pointer: coarse`).
  Keep its box over the track: iOS VoiceOver and TalkBack touch exploration find it by its frame.
  Do not use `display: none` or a visually-hidden clip.
- **Focus:** `.slider:focus-visible ~ .thumb { outline: 2px solid var(--accent); outline-offset: 2px }`
  (SC 2.4.7). The thumb sits inside the track and is never covered (SC 2.4.11).
- **Ticks (only when the scale is weighted):** add a row of labels under the track, with
  `aria-hidden="true"`, font about 0.68rem, `--text-muted` (at least 4.5:1, SC 1.4.3). Use
  `formatYear`:
  - Candidates: `min`, each era boundary inside the range (1500, 1900), the first year after each
    squeezed gap, and `max`.
  - Drop a middle candidate when it is less than 12% of the track from a label already kept. The ends
    are kept first, then 1900, then the rest.
  - At each era boundary, draw a seam: a 1px notch in the band border, 4px tall, `--rule`. This shows
    where the density changes.
  - The labels may wrap or drop at 200% text size (SC 1.4.4, SC 1.4.10). They are decoration; exact
    years come from the year box and the legend.
- **Squeezed gap:** fill it with the "No data" pattern as today. Add a centred break glyph (two short
  slanted strokes, `--rule`, in an SVG with `aria-hidden`) so the run reads as cut short, not as a few
  years long. The legend's "No data" flyout already lists its exact years.
- Spans and marks under or over a squeezed gap: none are expected, because a gap has no data. If one
  occurs, draw it at the squeezed position.

### 3.3 Pointer (all pointer types)

- On `pointerdown` on the track with the primary button: capture the pointer, set the year to
  `yearAt(edges, min, (x − r.left) / r.width)`, and focus the native input (`preventScroll`). This is
  today's `onTrackDown` with the `e.target === slider` exclusion removed.
- On `pointermove` with capture: same mapping, live. This is a drag, but tap or click alone also sets
  the year (SC 2.5.7).
- On `pointercancel` (the touch became a scroll): restore the earlier year. This is unchanged (SC 2.5.2).
- `touch-action: pan-y` on coarse pointers, `none` when zoomed. Both unchanged.
- Hit area: the whole `.track` row. It is 1.5rem (24px) tall on fine pointers and 3rem on coarse
  ones, at least 24px either way (SC 2.5.8). Set `cursor: pointer` on `.track`, because the input no
  longer receives the cursor.
- Optional: on hover (fine pointer only), show the year under the cursor as a small tooltip that
  follows it (`aria-hidden`), so the uneven scale can be read before clicking. It must be dismissable
  and must not cover the thumb (SC 1.4.13). Skip it if time is short.

### 3.4 Keyboard (native input plus one `onkeydown`)

Follows the APG Slider pattern.

| Key                             | Effect                                                          |
| ------------------------------- | --------------------------------------------------------------- |
| → / ↑                           | +1 year (native)                                                |
| ← / ↓                           | −1 year (native)                                                |
| Page Up / Page Down             | ±10 years (override; the native step is 10% of the range)       |
| Shift+Page Up / Shift+Page Down | ±100 years (override; optional extension, also on the year box) |
| Home / End                      | first year / today (native)                                     |

- Clamp to `[min, max]`. Call `preventDefault()` only for the keys that are overridden. Ignore them
  with Alt, Ctrl or Meta (as `onYearKey` does).
- Arrow keys stay 1 year everywhere, inside squeezed gaps too, so a step is always predictable. Typing
  in the year box is the fast path for big jumps ("1209", "44 BCE").
- Screen-reader swipe up/down (VoiceOver, TalkBack) uses the native increment and decrement: ±1 year.
  Leave it as is.

### 3.5 ARIA and announcements

- Native input: `type="range" min={min} max={max} step="1" value={year}`. Do not add
  `aria-valuenow`/`aria-valuemin`/`aria-valuemax`; ARIA in HTML says not to on a native range.
  `aria-label="Year for the {side} amount"` is unchanged.
- `aria-valuetext`: keep the current wording; it is already right. Examples:
  - `1850, data uncertain`
  - `44 BCE, data order of magnitude only; …marks…`
  - `1450, no data`
  - `1922, data …; Hyperinflation …; monthly data`

  Do not mention the scale.

- Nothing else is announced. The bounds never change while a currency stays the same, and the window
  never moves, so no live region is needed (SC 4.1.3 does not apply). The group `role="group"` label
  and the year box (`role="spinbutton"`) are unchanged.

### 3.6 Mobile (Pixel 7, 412px)

- The layout is unchanged except for the tick row: about 0.9rem extra height, shown only on long tracks.
  Check that it does not collide with the spans line (`.spans`, at `50% + 8px`). Put the tick row
  below it.
- At 320px width, the collision rule usually leaves `min`, `1900` and `max`.
- The ▲▼ buttons (2.1rem × 1.5rem on coarse pointers) remain the precise single-pointer path.

## 4. Test plan

### 4.1 Unit tests (`src/lib/components/YearPin/scale.test.ts`, vitest)

- Linear when `n ≤ 300` or `tiers` is undefined: `edges[i] === i/n`.
- Monotone and strictly increasing; `edges[0] === 0` and `edges[n] === 1` (within 1e-12).
- 1209–2026 with no gaps: share of 1900–2026 between 0.40 and 0.42; per-year width ratio 6:2:1 across
  the eras.
- Gap squeeze: a 1,700-year `null` run takes `24/total` of the track. A 49-year run is not squeezed.
- Round trip: `yearAt(edges, min, centre(y)/100) === y` for every year of 211 BCE–2026, the denarius
  case (astronomical −210).
- `trackBands(tiers, edges)`: the widths sum to 100, and the runs are merged as before.

### 4.2 E2E changes

- **Unchanged and still expected to pass:**
  - "steps the year with arrow keys…" (the year box);
  - "sets the slider from a URL year below its default range" (`toHaveValue('1850')` on
    `role=slider`);
  - "one side's year doesn't reshade the other" (the scale depends only on tiers);
  - mobile "a finger drags the slider…" (it checks only that a sideways drag changes the year in the
    drag direction and a vertical drag doesn't). Re-run it on GBP from 1209 too.
- **New, in `converter.test.ts`, "year sliders":**
  1. _Keys:_ on `/?from=GBP&fromYear=1950…`, focus `getByRole('slider', { name: 'Year for the source
amount' })`.
     - Check this sequence: Page Up → 1960, Shift+Page Up → 2060 clamped to max, Home → `min`, End →
       max, ArrowLeft → max − 1.
     - Check that the year box follows each step.
     - Shift+Page Down on the year box → −100.
  2. _BCE valuetext:_ with the denarius pinned, Home gives an `aria-valuetext` starting `211 BCE,`.
  3. _Scale mapping:_ on a long track (GBP from 1209), click at the x of the visible "1900" tick
     label's centre. The value should be within ±3 of 1900. Click at 95% of the track width: the value
     should be ≥ 1990.
  4. _Thumb follows the value:_ after setting 1900, `.thumb`'s centre x is within 2px of the "1900"
     tick's centre.
  5. _Short tracks stay linear:_ USD (track ≤ 300 years) has no tick row, and a click at 50% gives
     `round(min + n/2) ± 1`.
  6. _Squeezed gap:_ denarius track. The "No data" band after its last data year is ≤ 10% of the track
     width and has the break glyph.
- **Mobile (`mobile.test.ts`):**
  - The tap target `.track` measures ≥ 24px tall.
  - A tap (no drag) on the track sets the year.
  - On a 1209 track, a 40px drag from the 1900 tick moves the year by fewer than 60 years. This guards
    the modern-years precision.
- **Rendering (`rendering.test.ts`, also Firefox):**
  - The drawn thumb is visible, and the native thumb is invisible (no double thumb).
  - The focus outline on the thumb appears after Tab, with pixel contrast against the bands.
- **Axe (`browse-settings.test.ts` audit):** add a page with both sides pinned to long tracks (GBP
  1450 → denarius 44 BCE), light and dark, so the tick labels and thumb are audited for contrast.

### 4.3 Manual checks before merging

- NVDA + Firefox, VoiceOver on macOS + Safari, and TalkBack + Chrome (Pixel): the slider announces the
  year and level, swipes step 1 year, and Page Up moves 10 years.
- iOS VoiceOver: double-tap-and-hold, then drag on the track, follows the scale.
- Windows High Contrast / forced colours: give the thumb and the seams `forced-color-adjust` and
  system colours (`CanvasText`), because the native thumb that HCM used to draw is now hidden.

## References

- WAI-ARIA APG, Slider pattern (keyboard: arrows, Home/End, optional Page Up/Down; `aria-valuetext`
  for human-readable values): https://www.w3.org/WAI/ARIA/apg/patterns/slider/ . The "Media Seek
  Slider" example is a value/valuetext precedent.
- ARIA in HTML (no `aria-value*` on `input[type=range]` except `aria-valuetext`):
  https://www.w3.org/TR/html-aria/
- WCAG 2.2:
  - 1.3.1 Info and Relationships
  - 1.4.1 Use of Color
  - 1.4.3 Contrast (Minimum)
  - 1.4.4 Resize Text
  - 1.4.10 Reflow
  - 1.4.11 Non-text Contrast
  - 1.4.13 Content on Hover or Focus
  - 2.1.1 Keyboard
  - 2.4.7 Focus Visible
  - 2.4.11 Focus Not Obscured (Minimum)
  - 2.5.2 Pointer Cancellation
  - 2.5.7 Dragging Movements
  - 2.5.8 Target Size (Minimum)
  - 4.1.2 Name, Role, Value
  - 4.1.3 Status Messages
- Native Page Up/Page Down step: Chromium (`RangeInputType`) and Firefox step by 10% of the range when
  no handler overrides it.
