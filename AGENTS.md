# vibe app store

- **Submit an app or game** (hosted URL or local `demos/` HTML file): use the `submit-app` skill.
- **Submit a dev tool or tutorial** (GitHub repo, X post, article, or video): use the `submit-resource` skill.
- **Club co-creations (`#club`)**: entries in `data/apps.json` with `"club": true`; they also appear in the main store. A multi-file game goes in `demos/<id>/` with `url` set to `./demos/<id>/index.html` (runtime files only).
- **Changing an existing club game** (e.g. 大饼成真 in `demos/dabing-chengzhen/`): members all edit the same copy. Edit in place and open a normal PR; `submit-app` is not needed. These are playgrounds: help members try bold or odd ideas rather than narrowing them down. The `README.md` in the folder has run notes and test parameters.
- **Wish Pool (`data/wishes.json`)**: synced automatically from GitHub Issues labeled `wish` (`.github/ISSUE_TEMPLATE/wish.yml` + `.github/workflows/wishes-sync.yml`).
- **3D assets (`data/assets.json`, files in `assets/3d/<id>/`)**: each asset folder carries its own `LICENSE.md`; these models are CC BY-NC 4.0, not MIT. The page loads `<model-viewer>` from Google's CDN only when `#assets` is opened.
- **AI-agent entry points**: `llms.txt` (hand-written; update it when a `data/*.json` field or category changes) and `llms-full.txt` (generated on deploy by `.github/scripts/build-llms.mjs`, git-ignored; run `node .github/scripts/build-llms.mjs` to build it locally).
- Static site with zero build step; serve the repo root over HTTP (e.g. `python -m http.server 4173`) to test `data/apps.json`, `data/resources.json`, and `data/wishes.json` locally.
