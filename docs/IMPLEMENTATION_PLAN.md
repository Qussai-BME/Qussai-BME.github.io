# Implementation plan (release 2.0.0)

1. Read the master brief, the v1.5.0 site, the new archive, the manuscripts, the SurgIntent specification and the photos.
2. Fix facts first: coursework, "256", authors, the unverified 91%, SurgIntent wording.
3. Restructure: shorter Home with a "start here" reading path, new SurgIntent and Translation pages, Research trimmed to Programme I, Systems with captioned screenshots.
4. Rebuild the CV from the same content (`scripts/export-content.mjs` and `scripts/build-cv.py`).
5. Add automated guards: banned wording, author lists, image register, CV wording.
6. Verify: type check, content checks (978), browser checks at five widths with axe (1409), link register, visual review of screenshots.
7. Second round (9 December): your confirmations applied; the specification re-read and the site audited against it; SurgIntent architecture and risks added; MyoSim's documented run added; CV rebuilt to the specified order; claim guards added; Lighthouse measured; hash-routed preview page built.
8. Closed: everything above. Still open: see `OPEN_ITEMS.md`.
