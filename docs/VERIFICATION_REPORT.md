# Verification report, release 2.1.1 (11 December 2026)

Everything below was run in this round (11 December 2026, after the removal of the two SurgIntent screenshots and the ANIL logo). Results of earlier releases are not carried over. Git tags, GitHub links and the scholarship searches are from 10 December and were not repeated.

| Check | Result |
|---|---|
| TypeScript | passes |
| Content checks (`scripts/check-site.mjs`): metadata, sitemap, stylesheets, data integrity, banned wording, authorship, image register, the specification's claim guards, and agreement with the programme registry (titles of P1 to P3 and P6, every registry DOI, the count of current archive records, the stat strip, the open submission gate of P4 and P5) | 1089 passed, 0 failed |
| Browser checks (`scripts/browser-checks.mjs`): 15 portfolio routes and 24 scholarship pages at 320, 390, 768, 1280 and 1440 px; console errors, headings, alt text, overflow, focus, mobile menu, internal links, axe WCAG 2 A and AA | 1409 of 1409 passed; 0 serious or critical findings |
| Text overlap (`scripts/overlap-check.mjs`): any two text boxes in `main` that intersect, 15 pages at 390, 768 and 1280 px | 0 overlaps in 45 page views. It found 60 in 2.1.0 before the label fix |
| Lighthouse 12, mobile profile, simulated throttling, gzip, Home | performance 97, accessibility 100, best practices 96, SEO 100; first and largest contentful paint 2.1 s; blocking time 10 ms; layout shift 0 (Home, measured again on 11 December) |
| Repetition | repeated sentences across portfolio pages: 13, down from 82 in 2.0.0; most remaining are reused image captions. Portfolio text: 15,193 words |
| Git tags of all eleven repositories | read live on 10 December; versions on the site match |
| GitHub links | 14 reachable |
| Registry agreement | the site's titles, DOIs and archive counts agree with `reference/hmi-registry-2.0.0`, apart from the known differences in `OPEN_ITEMS.md` |
| Scholarship pages | MAIA and Stipendium Hungaricum searched on 10 December; the other six keep their own earlier dates, shown on each page |
| Visual review | Home, Research, Outputs, a paper page, Translation, About, Systems, SurgIntent, the CV pages and the two English device figures were looked at |
| Hash-routed preview | rebuilt for 2.1.1 and opened as a file in a browser (all six pages and deep links navigated, no console errors, no broken images) |

## Not done or not possible here
- 62 external links, including every Zenodo record, cannot be reached from the build environment (`LINKS_REGISTER.md`).
- No screen-reader session, no test on real phones, no test with Google Fonts reachable.
- No human read of every sentence; I scanned for repeats and stock phrases and read the text I changed.
- The final manuscripts of Papers 4 to 6 were checked for titles, authors and key numbers, and the P6 manuscript for placeholders and supervision wording, not diffed line by line.
- Nothing was pushed, deposited, sent or published. Repository changes are proposals in `repo-patches/`.
