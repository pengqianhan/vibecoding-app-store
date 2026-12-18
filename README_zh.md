<div align="center">

# vibe — Vibecoding 应用与游戏商店

**零构建、纯静态、开源共建的 Vibecoding 网页应用、3D 世界与独立小游戏商店。**

[English](./README.md) | 简体中文

[![Zero Build](https://img.shields.io/badge/build-zero--build-171717?style=flat-square)](#本地运行)
[![Static Hosting](https://img.shields.io/badge/deploy-Cloudflare%20Pages%20%7C%20GitHub%20Pages-ff6e00?style=flat-square)](#部署上线)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-171717?style=flat-square)](./SUBMISSION.md)

</div>

---

## 核心特性

- **触感硬件风格界面**：陶瓷倒角、阳极氧化铝纹理、浅/深色切换与「关闭材质层透视原生 HTML」开关，灵感来自 [govizlora/oyn](https://github.com/govizlora/oyn)。
- **Vibe Deck 01**：首屏交互式旋钮控制台，支持 OLED 真实预览、弹窗直玩与 Web Audio 机械按键音效。
- **零构建数据驱动**：纯静态 HTML/CSS/JS，由 `data/apps.json`、`data/resources.json` 与 `data/wishes.json` 驱动，支持外部在线地址与本地 `demos/` 单文件。
- **Club 共创（`#club`）**：收录 Vibe Coding Club 成员一起做的作品，即 `data/apps.json` 中带 `"club": true` 的条目（同时也会出现在应用商店里）。大家共同修改同一份游戏代码，参与方法见[《大饼成真》共创说明](./demos/dabing-chengzhen/README.md)。
- **许愿池（`#wishes`）**：基于 GitHub Issues（`wish` 标签）与 GitHub Actions 自动同步的社区需求池。用户可在站内填表预填并发起许愿，开发者在对应 Issue 下评论 `/claim` 即可认领开发，完成后评论 `/fulfill <app-id|url>` 自动结项上线（或 `/unclaim` 取消认领）。
- **3D 资产（`#assets`）**：可下载的 3D 模型，带可拖动旋转的实时预览，清单在 `data/assets.json`。`assets/3d/` 里的模型采用 **CC BY-NC 4.0** 非商用协议（需署名），不适用 MIT 协议；每个文件夹都有自己的 `LICENSE.md`。
- **Agent 原生投稿**：内置 `submit-app` 技能 + `AGENTS.md` + PR 自动审核 CI（`.github/workflows/review-pr.yml`）。

## 提交你的作品

优先推荐浏览器直接体验的网页应用/小游戏，也欢迎带独立展示下载页的本地客户端。完整审核规范见 [SUBMISSION.md](./SUBMISSION.md)。

### 方式一：使用任意 Coding Agent（推荐）

支持 **Claude Code、Codex、Antigravity、Cursor、Gemini CLI** 等遵循 Agent Skills 规范的 Agent：

```sh
npx skills add pengqianhan/vibecoding-app-store --skill submit-app
```

或直接 `git clone` 本仓库（Agent 会自动识别 `AGENTS.md` 与 `submit-app`），然后对它说：

```text
使用 submit-app 把 https://your-app.com 提交到 vibe app store
```

### 方式二：手动提 PR

1. 准备可访问的在线 HTTPS 地址（GitHub 开源项目请先开启 **GitHub Pages**，或将单文件放入 `demos/<id>.html`）。
2. 保存一张 16:10 真实预览图（≤ 1.5 MB）至 `assets/previews/<id>.png`。
3. 在 `data/apps.json` 末尾追加条目（`"featured": false`）并向 `main` 提交 PR。

## 本地运行

```sh
python -m http.server 4173
# 或
npx serve .
```

## 部署上线

- **Cloudflare Pages（推荐）**：连接本仓库，Framework preset 选 `None`，Build command 留空，输出目录填 `/`。
- **GitHub Pages**：在仓库 **Settings → Pages → Source** 选择 **Deploy from a branch**，分支选 `main`，目录选 `/ (root)`。

## 开发者微信群

<div align="center">
  <img src="./assets/wechat-group-qr.png" alt="UoA vibe coding club 开发者微信群二维码" width="220" />
  <br />
  <sub>微信扫码加入 <strong>UoA vibe coding club -1</strong>。若二维码超过 7 天有效期，欢迎提交 Issue 提醒更新。</sub>
</div>

---

设计灵感来自 [govizlora/oyn](https://github.com/govizlora/oyn) · 由 [@pengqianhan](https://github.com/pengqianhan) 维护。
