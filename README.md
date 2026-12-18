<div align="center">

# vibe — Vibecoding App Store

**A tactile, zero-build open-source showcase for vibecoded web apps, 3D worlds, and indie games.**

English | [简体中文](./README_zh.md)

[![Zero Build](https://img.shields.io/badge/build-zero--build-171717?style=flat-square)](#local-development)
[![Static Hosting](https://img.shields.io/badge/deploy-Cloudflare%20Pages%20%7C%20GitHub%20Pages-ff6e00?style=flat-square)](#deployment)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-171717?style=flat-square)](./SUBMISSION.md)

</div>

---

## Highlights

- **Tactile Hardware UI**: Ceramic bevels, anodized aluminum textures, light/dark themes, and an interactive material-layer toggle inspired by [govizlora/oyn](https://github.com/govizlora/oyn).
- **Vibe Deck 01**: Interactive rotary console with OLED previews, instant modal launch, and optional Web Audio key clicks.
- **Zero-Build & Data-Driven**: Pure static HTML/CSS/JS driven by `data/apps.json`, `data/resources.json`, and `data/wishes.json` — supports hosted URLs and local single-file `demos/`.
- **Club Projects (`#club`)**: Work made together by Vibe Coding Club members: the entries in `data/apps.json` with `"club": true` (they also appear in the main store). Members all edit the same copy of a game; see the [大饼成真 contributing guide](./demos/dabing-chengzhen/README.md) (Chinese).
- **Wish Pool (`#wishes`)**: Community idea board powered by GitHub Issues (`wish` label) + GitHub Actions auto-sync. Users can submit app/game wishes via a pre-filled form, and developers can comment `/claim`, `/unclaim`, or `/fulfill <app-id|url>` to pick up and ship wishes.
- **3D Assets (`#assets`)**: Downloadable 3D models with a live, rotatable preview, listed in `data/assets.json`. The models in `assets/3d/` are under **CC BY-NC 4.0** (non-commercial, with credit), not the MIT licence; each folder has its own `LICENSE.md`.
- **Agent-Native Submissions**: Built-in `submit-app` skill + `AGENTS.md` + automated PR validation (`.github/workflows/review-pr.yml`).

## Submit Your App or Game

Live web apps and downloadable clients (with a dedicated landing/download page) are both welcome. See [SUBMISSION.md](./SUBMISSION.md) for review rules.

### With Any Coding Agent (Recommended)

Works with **Claude Code, Codex, Antigravity, Cursor, Gemini CLI**, and any agent supporting Agent Skills:

```sh
npx skills add pengqianhan/vibecoding-app-store --skill submit-app
```

Or clone this repo (the agent detects `AGENTS.md` and `submit-app` automatically) and say:

```text
Use submit-app to submit https://your-app.com to the vibe app store.
```

### Manual PR

1. Deploy your app to a live HTTPS URL (for GitHub repos, enable **GitHub Pages** first; or place a single-file HTML in `demos/<id>.html`).
2. Save a 16:10 screenshot (`<= 1.5 MB`) at `assets/previews/<id>.png`.
3. Append an entry (`"featured": false`) to `data/apps.json` and open a PR to `main`.

## Local Development

```sh
python -m http.server 4173
# or
npx serve .
```

## Deployment

- **Cloudflare Pages (Recommended)**: Connect the repo with Framework preset `None`, empty build command, and output directory `/`.
- **GitHub Pages**: In **Settings → Pages → Source**, choose **Deploy from a branch**, then `main` and `/ (root)`.

## Community

<div align="center">
  <img src="./assets/wechat-group-qr.png" alt="UoA vibe coding club WeChat Group QR Code" width="220" />
  <br />
  <sub>Scan with WeChat to join <strong>UoA vibe coding club -1</strong>. If the QR code has expired, please open an Issue.</sub>
</div>

---

Inspired by [govizlora/oyn](https://github.com/govizlora/oyn) · Curated by [@pengqianhan](https://github.com/pengqianhan).
