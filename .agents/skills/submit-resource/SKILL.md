---
name: submit-resource
description: Submit a dev tool or tutorial to the vibe app store by adding an entry to data/resources.json and opening a PR. Use when submitting a dev tool (e.g. GitHub repo) or tutorial link (e.g. X post, article, video).
---

Submit one dev tool or tutorial resource to `pengqianhan/vibecoding-app-store` via a clean pull request (full review rules live in `SUBMISSION.md`).

## Steps

1. **Gather inputs.** Confirm or fetch from the target URL: `category` (`tool` | `tutorial`), `toolGroup` (for `tool`), `title`, `categoryLabel`, a 1–2 sentence `description`, `source` (platform name, e.g. `GitHub`, `X`, `YouTube`, `Blog`), `author` (org or `@handle`), `url` (any `https://` URL, including `github.com` and `x.com`), integer `stars` (live GitHub star count for GitHub tools), `preview` (`terminal` | `canvas` | `guide`), the agent-guidance fields `level`, `tags` and `howToStart`, and bilingual `en` fields (`title`, `categoryLabel`, `description`, `howToStart`). Read the README's install and usage sections to judge `level` and `howToStart`.
   - *Done when*: every required field is known, `toolGroup` and live integer `stars` are resolved for GitHub tools, and `url` is a valid `https://` URL (verified reachable with HTTP 200, or confirmed valid for bot-blocked social hosts like `x.com`).

2. **Choose a cover image (optional).** Leave `"image": ""` for GitHub tools (renders the compact card with the GitHub org avatar) and tutorials using the built-in stylized cover (`preview`), or save a custom 16:10 image at `assets/previews/<id>.<ext>` (`.png`, `.jpg`, `.jpeg`, or `.webp`, <= 1.5 MB).
   - *Done when*: `"image"` is either `""` or points to an existing non-empty file <= 1.5 MB at `assets/previews/<id>.<ext>`.

3. **Append the manifest entry.** Read `data/resources.json` as the source of truth for formatting, then append one object at the end of the array following the rules below.
   - *Done when*: `data/resources.json` parses as valid JSON and `id` is unique lowercase kebab-case.

4. **Verify locally.** Serve the repo root over HTTP (e.g. `python -m http.server 4173`), open `#tools` or `#tutorials`, and confirm the new card renders cleanly in both ZH and EN, matches search queries, and opens `url` in a new tab.
   - *Done when*: JSON parses cleanly, the card and any custom cover load with HTTP 200, and the external link targets the exact `url`.

5. **Open the pull request.** Create branch `add-<id>`, commit only `data/resources.json` and any optional `assets/previews/<id>.<ext>`, push, and open a PR against `main` titled `Add <title>` filling out the PR checklist.
   - *Done when*: PR URL is returned to the contributor and the automated review check passes.

## Manifest rules (`data/resources.json`)

Read `data/resources.json` as the source of truth for field formatting. Apply these conventions:

- **`id`**: lowercase kebab-case slug, unique across `data/resources.json` (used for optional cover filename and branch name).
- **`category` & `categoryLabel`**: pick `"tool"` or `"tutorial"` and a concise Chinese badge (`"Agent 编排"`, `"Agent 工作台"`, `"AI 游戏工作室"`, `"3D 工作流"`).
- **`toolGroup`** *(recommended for `category: "tool"`)*: grouping key on the Dev Tools page — one of `"orchestrator"` (local coding agent orchestrators & workspaces), `"studio"` (AI game studios & harnesses), `"mcp"` (engine MCP bridges), `"skills"` (agent skill packs), `"assets"` (art, VFX & audio generators), or `"foundation"` (core engines, physics & test frameworks).
- **`source` & `author`**: platform name (`"GitHub"`, `"X"`) and org or `@handle`.
- **`url`**: live `https://` link (`github.com` repositories and `x.com` / `twitter.com` posts are accepted).
- **`stars`** *(recommended for GitHub tools)*: live integer GitHub star count used to sort and display stars on dev tool cards (synced weekly by CI).
- **`image`**: `""` (default: compact card with GitHub avatar for tools, or built-in stylized cover for tutorials), or `"./assets/previews/<id>.<ext>"`.
- **`preview`**: stylized cover variant (`"terminal"` for CLI/agent harnesses, `"canvas"` for studio/GUI tools, `"guide"` for tutorials).
- **`level`**: what a beginner must do to get first value: `"no-code"` (chat or GUI app, or copy a file), `"low-code"` (follow install commands, no coding) or `"dev"` (write code, or set up a game engine/framework project). When torn, pick the harder one.
- **`tags`**: 1–6 lowercase kebab-case English keywords (reuse ones already in the file, e.g. `3d`, `godot`, `multi-agent`, `desktop-app`, `claude-code`), plus platform limits such as `macos-only` or `no-windows`.
- **`howToStart`**: one Chinese sentence with the concrete first step (install command, download page, file to copy); `en.howToStart` is the English version.
- **`license`**: leave it out; the weekly stars sync fills it from GitHub.
- **`en`**: object with English `title`, `categoryLabel`, `description`, and `howToStart`.
