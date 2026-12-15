# Qussai Adlbi, research website (release 2.1.1)

Static React and Vite site, prerendered, for GitHub Pages. Fifteen portfolio routes (Home, Research with six study records, SurgIntent, Systems, Translation, Outputs, About, CV, Contact) and eight scholarship dossiers shared by direct link.

## Commands
`npm ci`, `npm run dev`, `npm run check` (types), `npm run build` (build, prerender, sitemap), `npm run verify` (content checks), `npm run test:browser` (browser and axe checks), `npm run overlap` (text overlap), then `node scripts/export-content.mjs && python3 scripts/build-cv.py` to rebuild the CV from the site's own content. Set `CHROME_PATH` if Playwright cannot find a browser.

## Where things live
- `client/src/content/portfolio.ts`: papers, statuses and their basis, archive records, platforms, education, lab. `programme.ts` and `assets.ts` hold the programme data and the image register.
- `reference/hmi-registry-2.0.0/`: the registry snapshot the build is checked against.
- `scholarships/status.json` with `scripts/apply-scholarship-status.mjs`: the dossier pages.
- `docs/`: `CONTENT_TRUTH_LEDGER.md` (what each claim rests on), `OPEN_ITEMS.md`, `VERIFICATION_REPORT.md`, `DECISION_LOG.md`, `QUALITY_SCORECARD.md`, `ASSET_REGISTER.md`, `LINKS_REGISTER.md`, `EDITORIAL_STYLE_GUIDE.md`, `DEPLOYMENT.md`, `CHANGELOG.md`, `review-copy.html` (all page text in one file for proofreading).
- `repo-patches/`: proposed edits to your repositories. Nothing in it was applied.

## Rules the build enforces
No wording that overstates a result, no paper described as published, accepted or peer-reviewed, no online or real-time claim for Paper 6, no "digital twin" or hardware-in-the-loop claim, authors as on the manuscripts, titles and DOIs as in the registry, every image in the register with a "not shown" line.
