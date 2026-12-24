# MolVerse V3
Offline chemistry lab: React Native 0.76, TypeScript, SQLite, Three.js (inlined from npm by `tools/gen-viewer.mjs` on `npm install`, no CDN).
## Build
Push to GitHub → Actions → "Android APK" → artifact `molverse-apk` (generates `android/` from the RN template, runs tests + `tsc`, builds a debug-key-signed release APK). Locally: Node 20, JDK 17, `npm install`, `npm test`.
## Status (honest)
| Item | Status |
|---|---|
| Formula parser (brackets, errors), data tests (62 molecules: atoms=formula, mass, bonds, coordinates), update version/check logic | unit tested (8 tests) |
| Viewer without Three.js (WebGL fallback message) | headless-browser tested |
| **Three.js viewer**, bridge, Laboratory UI, SQLite saving | implemented, **NOT tested** (Three.js was not installable in the authoring sandbox) |
| `tsc`, Gradle/APK build, device testing, small-screen layout checks | **not run** |
## Data
`tools/build-molecules.mjs` rebuilds `data/molecules.json`: connectivity from SMILES (kekulé, stereochemistry not encoded; metal compounds are formula-unit graphs, flagged `ionic`), mass from `elements.json`, coordinates from a simple relaxation: **approximate, educational only**. `geometry` text is from V1 and unverified (`geometryVerified:false`). Duplicate entries (Glycine alt, Ammonia alt, Acetic acid alt, Phenol alt) are kept. Entry 55 was a mislabeled C6H12O6 and is now Galactose; 42 is renamed Glycylglycine.
## Not done
Rename/duplicate experiments, grouping/move-aside, instanced rendering, reaction library expansion/balancing/safety notes, 2–4 GB device optimisation work beyond on-demand rendering + perf/HQ modes, update UI + APK download/SHA-256/install flow (only `src/update/version.ts` exists, unused by UI), release signing, periodic-table field additions (oxidation states), dashboard/learning progress, screen-size testing, docs/ still describe V1.
