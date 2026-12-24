# Known Limitations
- APK NOT built in sandbox: no Android SDK/emulator here. CI builds it.
- Viewer preview uses CDN Three.js; native build should bundle three.min.js locally for fully offline WebView.
- Complex organic coords marked coordinatesApproximate are schematic educational models.
- SQLite: native module via dependency, preview uses in-memory fallback.
- No universal reaction predictor — only curated reactions in data/reactions.json.
