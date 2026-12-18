# Submission & Review Guidelines

To keep every listing in the **vibe** app store genuine and easy to explore, all Pull Request submissions go through **automated CI checks** followed by a **quick maintainer review**.

## 1. Eligibility & Rules

### Apps & Games (`data/apps.json`)

1. **Live web apps recommended; downloadable clients also welcome**
   - **Recommended:** Web apps and games that run directly in the browser (`https://...` or a self-contained `./demos/<id>.html` file in this repo), ideally playable or previewable without requiring sign-in.
   - **Also welcome:** Local-first desktop apps, native clients, or browser extensions (like `JobSquirrel`), as long as they provide a dedicated live landing/download page as `url`.
   - **GitHub open-source projects:** Enable **GitHub Pages** (or deploy to Cloudflare Pages, Vercel, Netlify, etc.) first. Put the live site or product landing/download page in `url`, and put the repository link in `repoUrl`. Do not submit a raw `https://github.com/...` repository page as `url`.

2. **Real preview screenshot (required)**
   - Include a real **16:10** screenshot of the live page at `assets/previews/<id>.png` (or `.jpg` / `.webp`, `<= 1.5 MB`; `1280×800` recommended).
   - The preview must match the actual site. Blank images, placeholders, or unrelated cover art will not be accepted.

3. **Featured slots**
   - Set `"featured": false` for new submissions. Maintainers curate the top Vibe Deck slots periodically.

### Tools & Tutorials (`data/resources.json`)

1. **Eligible resources**
   - **`tool`:** Open-source local coding agent orchestrators, workspaces, AI game studios, MCP bridges, agent skills, asset generators, or core engines for vibecoding apps and games.
   - **`tutorial`:** Step-by-step workflows, threads, articles, or guides showing how to build with AI coding agents and creative tools.

2. **Links & preview image**
   - **`url`:** Any `https://` link is allowed, including `github.com` repositories and `x.com` / `twitter.com` posts.
   - **`image`:** Optional. Leave as `""` (renders a compact card with the GitHub org avatar for dev tools, or a built-in stylized cover controlled by `"preview": "terminal" | "canvas" | "guide"` for tutorials), or provide a local image at `./assets/previews/<id>.<ext>` (`<= 1.5 MB`).
   - **Bilingual fields:** Include an `en` object (`title`, `categoryLabel`, `description`, `howToStart`) alongside the Chinese fields when possible.

3. **Guidance fields for AI agents** (optional, checked by CI when present; they help agents recommend tools to people who don't code)
   - **`level`:** `"no-code"` (usable in a chat or GUI app, or by copying a file), `"low-code"` (follow install commands, no coding), or `"dev"` (needs coding, or a game engine/framework project). When torn, pick the harder one.
   - **`howToStart`** and **`en.howToStart`:** one sentence with the concrete first step (e.g. "运行 `npx skills add owner/repo`").
   - **`tags`:** 1–6 lowercase kebab-case English keywords, including platform limits such as `macos-only` or `no-windows`.
   - **`license`:** leave it out; the weekly stars sync fills it from GitHub.

### Safety, Originality & PR Scope (All Submissions)

- Submit only your own vibecoded work or high-signal community tools/tutorials you are authorized to share.
- No malicious scripts, crypto miners, deceptive redirects, or illegal/NSFW content.
- Submission PRs may **only** add or modify `data/apps.json`, `data/resources.json`, `assets/previews/*`, and optionally `demos/*`. Do not modify store core files (`index.html`, `styles/`, `scripts/`).

## 2. Review Process

1. **Open a PR:** Submit a Pull Request to `main` manually or with any coding agent — use the `submit-app` skill for apps/games (`data/apps.json`) or the `submit-resource` skill for dev tools/tutorials (`data/resources.json`).
2. **Automated checks (CI):** GitHub Actions verifies the modified file scope, `data/apps.json` and `data/resources.json` schema and uniqueness, preview image existence and size (`<= 1.5 MB`), URL rules (live non-`github.com` HTTP 200 for apps; `https://` for resources, skipping HTTP fetch on bot-blocked hosts like `x.com`), and reachability.
3. **Maintainer review:** Once CI passes, a maintainer checks the submission and merges the PR to publish it.
