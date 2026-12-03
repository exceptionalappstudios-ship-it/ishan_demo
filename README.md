# ISHAN — official single-page site

Live: https://exceptionalappstudios-ship-it.github.io/ishan_demo/ (GitHub Pages, served from the `gh-pages` branch)

Static site, no build step, no third-party JavaScript.

```
index.html        page structure + icon sprite + CSP
css/styles.css    brand tokens and all styling
js/data.js        ALL content: videos, shorts, releases, links, stats
js/app.js         rendering, mood filter, player, share
assets/           photos, cover art, favicon, og image
_headers          security headers (Netlify / Cloudflare Pages)
SPEC.md           complete brand, design & build specification (start here)
```

Preview locally: `python3 -m http.server 8000` in this folder, then open http://localhost:8000.
Deploy: upload the folder to any static host (Netlify, Cloudflare Pages, Vercel, GitHub Pages).
On hosts that ignore `_headers`, set the same headers in their config.

GitHub Pages ignores `_headers`, so on Pages only the CSP `<meta>` tag applies (no HSTS / frame-ancestors / X-Frame-Options).
To redeploy after a change: `git push origin HEAD:gh-pages`.
