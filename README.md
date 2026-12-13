[![OpenSafetyRec — 1,128 days later. Click to open the interactive 3-slide brief](cover.png)](https://aarushkakade.github.io/opensafetyrec/slides.html)

# OpenSafetyRec

**Live ledger:** https://aarushkakade.github.io/opensafetyrec/  
**Interactive 3-slide brief:** https://aarushkakade.github.io/opensafetyrec/slides.html  
**Repository:** https://github.com/aarushkakade/opensafetyrec

## After the headlines.

Aviation accidents and near-misses dominate Indian news cycles for a week, while Aircraft Accident Investigation Bureau (AAIB) safety recommendations arrive months or years later inside separate PDF reports (1,128 days later in the case of `VT-DBL`). OpenSafetyRec puts those recommendations into a single filterable, CSV-exportable ledger paired with explicit public follow-up status.

## Scope & Dataset (Checked 2026-12-13)

26 safety recommendations extracted from three AAIB reports:

- **VT-DBL** — Final Investigation Report, VSR Ventures Learjet 45XR at Mumbai (event: 2023-09-14; published: 2026-10-16; 10 recommendations: 4.1–4.10; direct `aaib.gov.in` PDF link)
- **VT-ITD / VT-ISV** — Final Report, IndiGo A320 Airprox (IGO455 & IGO246) near Bengaluru (event: 2022-01-07; sign-off date: 2022-02-17; 12 recommendations: 4.1.1–4.1.10, 4.2.1, 4.3.1; direct `aaib.gov.in` PDF link)
- **VT-SSK** — Preliminary Report (interim recommendations), VSR Ventures Learjet 45XR at Baramati (event: 2026-01-28; report date: 2026-02-28; 4 interim recommendations: 12.1a, 12.2a–12.2c; linked to a newspaper-hosted PDF copy on `pudharinews`, not `aaib.gov.in`)

Current follow-up breakdown in `data/recommendations.js`:

- `evidence found` (related action): 2 rows (`VT-SSK 12.2a` and `VT-SSK 12.2c`, linked to reporting on DGCA's 11 June 2026 advisory for uncontrolled airstrips; the article does not cite AAIB)
- `none found`: 8 rows (4 in `VT-DBL`, 4 in `VT-ITD / VT-ISV`, each recording where and when public searches were run)
- `not checked`: 16 rows (left explicitly unchecked rather than inferred)

## Related Work & Neglectedness

Abroad, regulators and investigators maintain structured public trackers such as NTSB CAROL, UK AAIB updates, and EU SRIS. In India, `aviationdebrief.in` indexes AAIB reports and recommendations and `safetymatters.co.in` publishes safety commentary, while this project did not locate a public item-by-item Indian ledger pairing recommendations with dated follow-up checks.

## What This Ledger Can't Tell You

- `"none found"` means no public, item-linked action was located in the listed search on `2026-12-13`. It does not mean an addressee ignored the recommendation or failed to close it internally. For `VT-DBL`, the report was published only 58 days before this check, and DGCA's February 2026 measures for non-scheduled operators predate it.
- `"not checked"` marks items not yet searched publicly.
- Listing recommendations from the earlier `VT-DBL` Mumbai report alongside the preliminary `VT-SSK` Baramati report does not claim that earlier actions would have prevented the later accident.
- The Baramati (`VT-SSK`) PDF link points to a newspaper-hosted copy rather than `aaib.gov.in`.

## Local Usage

Open `index.html` directly in any browser (data loads via `<script src="data/recommendations.js"></script>` with no local server needed), filter by report, addressee, theme, status, or keyword, and export filtered rows with the CSV button. The 3-slide presentation is in `slides.html`.

## AI Disclosure

- **Claude:** Designed and wrote the account-book ledger UI (`index.html`), starter data schema (`data/recommendations.js`), the 3-slide presentation (`slides.html`), helped narrow project scope, and audited the final dataset for honesty risks.
- **Gemini:** Assisted with Git/PowerShell setup, extracted and formatted the 26 recommendations from the uploaded AAIB PDFs into `data/recommendations.js`, ran initial public follow-up web searches, and drafted README and demo script outlines.
