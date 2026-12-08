# vibe app store

- **Submit an app or game** (hosted URL or local `demos/` HTML file): use the `submit-app` skill.
- **Submit a dev tool or tutorial** (GitHub repo, X post, article, or video): use the `submit-resource` skill.
- **Wish Pool (`data/wishes.json`)**: synced automatically from GitHub Issues labeled `wish` (`.github/ISSUE_TEMPLATE/wish.yml` + `.github/workflows/wishes-sync.yml`).
- Static site with zero build step; serve the repo root over HTTP (e.g. `python -m http.server 4173`) to test `data/apps.json`, `data/resources.json`, and `data/wishes.json` locally.
