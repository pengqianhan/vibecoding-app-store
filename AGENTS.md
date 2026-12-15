# vibe app store

- **Submit an app or game** (hosted URL or local `demos/` HTML file): use the `submit-app` skill.
- **Submit a dev tool or tutorial** (GitHub repo, X post, article, or video): use the `submit-resource` skill.
- **Wish Pool (`data/wishes.json`)**: synced automatically from GitHub Issues labeled `wish` (`.github/ISSUE_TEMPLATE/wish.yml` + `.github/workflows/wishes-sync.yml`).
- **3D assets (`data/assets.json`, files in `assets/3d/<id>/`)**: each asset folder carries its own `LICENSE.md`; these models are CC BY-NC 4.0, not MIT. The page loads `<model-viewer>` from Google's CDN only when `#assets` is opened.
- Static site with zero build step; serve the repo root over HTTP (e.g. `python -m http.server 4173`) to test `data/apps.json`, `data/resources.json`, and `data/wishes.json` locally.
