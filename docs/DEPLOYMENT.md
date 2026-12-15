# Deployment instructions

Requirements: Node >= 22.12 and npm. Tested with Node 22.22.2 and npm 10.9.7.

```bash
npm ci
npm run check
npm run build          # writes dist/ (static pages, sitemap.xml, robots.txt)
npm run verify         # content and consistency checks
npx playwright install chromium   # once
npm run test:browser   # responsive, keyboard and accessibility checks
npm run preview        # optional local preview
```

Release to GitHub Pages
1. Create a repository (or use the existing user-site repository) and commit the contents of this archive.
2. Settings, Pages, Source: GitHub Actions (one time).
3. Push to `main`. The workflow runs every check above and deploys `dist/` only if all pass.
4. After deployment, open `/`, `/research/lite-dan/`, `/said/` and `/sitemap.xml` on the live domain and confirm they return 200.

This release has NOT been deployed. The live site is unchanged.

Updating content: edit `client/src/content/portfolio.ts` (papers, software, CV facts), `client/src/content/routes.ts`
(titles and descriptions), `scholarships/status.json` (then run `node scripts/apply-scholarship-status.mjs`), and
replace `client/public/cv/Qussai_Adlbi_CV.pdf` when the CV changes. Re-verify scholarship deadlines on the official
pages before each release and update `verifiedOn`.
