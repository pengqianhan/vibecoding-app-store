#!/usr/bin/env node
// Generates llms-full.txt: a plain-text catalog of everything in data/*.json,
// so AI agents can read the whole store without running the site's JavaScript.
//
// Usage: node .github/scripts/build-llms.mjs [--out <file>] [--base <url>]
// Defaults: --out llms-full.txt (repo root), --base https://vibecoding-app-store.pages.dev

import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const args = process.argv.slice(2);
const argValue = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const BASE = argValue('--base', 'https://vibecoding-app-store.pages.dev').replace(/\/+$/, '');
const OUT = resolve(argValue('--out', 'llms-full.txt'));

const readJson = (file) => JSON.parse(readFileSync(resolve('data', file), 'utf8'));
const apps = readJson('apps.json');
const resources = readJson('resources.json');
const assets = readJson('assets.json');
const wishes = readJson('wishes.json');

// Mirrors the tool group labels in scripts/app.js.
const TOOL_GROUPS = [
  ['orchestrator', 'Coding Agent Orchestrators', 'Coding Agent 编排与调度', 'Coordinate local Claude Code, Codex and OpenCode sessions.'],
  ['studio', 'AI Game Studios', 'AI 游戏工作室', 'Turnkey AI game studios with templates, art pipelines and auto-playtesting.'],
  ['mcp', 'Engine MCP', '引擎 MCP', 'MCP bridges that let coding agents control Unity, Godot, Unreal and Blender.'],
  ['skills', 'Agent Skills', 'Agent Skills', 'Skill packs and rule files for Claude Code, Codex, Cursor and other agents: game dev, modding, engineering, UI design and dev workflows.'],
  ['assets', 'Art, VFX & Audio', '美术、特效与音频', 'Generators for 3D models, pixel-art VFX and game soundtracks.'],
  ['foundation', 'Engines & Foundations', '基础引擎与底层框架', 'Core game engines, physics and browser-test frameworks.'],
];

const APP_CATEGORIES = [
  ['game', 'Games', '游戏'],
  ['world', '3D Worlds', '3D 世界'],
  ['app', 'Apps', '应用'],
];

// Turns site-relative paths ("./assets/x.png") into absolute URLs.
const abs = (url) => {
  if (!url) return '';
  if (/^https?:\/\//i.test(url)) return url;
  return `${BASE}/${url.replace(/^\.?\//, '')}`;
};

const oneLine = (text) => String(text || '').replace(/\s+/g, ' ').trim();

const LEVELS = {
  'no-code': 'no-code (no terminal or coding needed)',
  'low-code': 'low-code (follow install commands; no coding)',
  dev: 'dev (needs coding or a game engine/framework project)',
};

// Fields that help an agent pick a resource for a beginner.
const guidance = (item) => {
  field('Level', LEVELS[item.level] || item.level);
  field('How to start', oneLine(item.en?.howToStart || item.howToStart));
  field('上手', oneLine(item.howToStart));
  field('Tags', (item.tags || []).join(', '));
  field('License', item.license);
};
const en = (item, field) => oneLine(item.en?.[field] || item[field]);
const zh = (item, field) => oneLine(item[field]);

const lines = [];
const push = (...l) => lines.push(...l);

const field = (label, value) => {
  if (value === undefined || value === null || value === '') return;
  push(`- ${label}: ${value}`);
};

const entry = (heading, describe, level = '###') => {
  push('', `${level} ${heading}`, '');
  describe();
};

push(
  '# vibe app store — full catalog',
  '',
  `> Every app, game, dev tool, tutorial, 3D asset and open wish listed on ${BASE}/, as plain text.`,
  `> Generated from the JSON files in ${BASE}/data/ on each deploy. Entries give an English description first and the original Chinese (中文) second.`,
  '',
  'Licensing: apps and tools belong to their own authors under their own licenses (check each link).',
  'The 3D assets in this store are CC BY-NC 4.0: free for personal, learning and non-commercial use with credit; commercial use needs the author\'s permission.',
);

// --- Apps & games ---
push('', `## Apps & games (${apps.length})`, '', 'Playable in the browser. Open the Play link to play; Source code, when present, links to the repository.');
for (const [cat, catEn, catZh] of APP_CATEGORIES) {
  const items = apps.filter((a) => a.category === cat);
  if (!items.length) continue;
  push('', `### ${catEn} · ${catZh}`);
  for (const app of items) {
    entry(en(app, 'title'), () => {
      field('Type', `${en(app, 'categoryLabel')} · ${zh(app, 'categoryLabel')}`);
      field('Description', en(app, 'description'));
      field('中文', zh(app, 'description'));
      field('Controls', en(app, 'controls'));
      field('Play', abs(app.url));
      field('Source code', app.repoUrl);
      field('Author', app.author);
      if (app.club === true) field('Club project', 'yes, made together by Vibe Coding Club members');
      field('Preview image', abs(app.image));
    }, '####');
  }
}

// --- Dev tools ---
const tools = resources.filter((r) => r.category === 'tool');
push(
  '',
  `## Dev tools (${tools.length})`,
  '',
  'Open-source tools for building apps and games with AI coding agents. `Stars` is the GitHub star count.',
  'For someone who does not code, prefer `no-code`, then `low-code` tools; most `dev` engines and frameworks can also be used by simply asking a coding agent to use them.',
);
const knownGroups = new Set(TOOL_GROUPS.map(([key]) => key));
const groups = [...TOOL_GROUPS];
for (const tool of tools) {
  const key = tool.toolGroup || 'other';
  if (!knownGroups.has(key)) {
    knownGroups.add(key);
    groups.push([key, key, key, '']);
  }
}
for (const [key, titleEn, titleZh, blurb] of groups) {
  const items = tools.filter((t) => (t.toolGroup || 'other') === key);
  if (!items.length) continue;
  push('', `### ${titleEn} · ${titleZh}`);
  if (blurb) push('', blurb);
  for (const tool of items) {
    entry(en(tool, 'title'), () => {
      field('Type', `${en(tool, 'categoryLabel')} · ${zh(tool, 'categoryLabel')}`);
      field('Description', en(tool, 'description'));
      field('中文', zh(tool, 'description'));
      guidance(tool);
      field('Link', tool.url);
      field('Author', tool.author);
      field('Stars', tool.stars);
    }, '####');
  }
}

// --- Tutorials ---
const tutorials = resources.filter((r) => r.category === 'tutorial');
push('', `## Tutorials (${tutorials.length})`, '', 'Hands-on vibecoding workflows and AI game-dev breakdowns.');
for (const tut of tutorials) {
  entry(en(tut, 'title'), () => {
    field('中文标题', zh(tut, 'title'));
    field('Topic', `${en(tut, 'categoryLabel')} · ${zh(tut, 'categoryLabel')}`);
    field('Description', en(tut, 'description'));
    field('中文', zh(tut, 'description'));
    guidance(tut);
    field('Link', tut.url);
    field('Source', tut.source);
    field('Author', tut.author);
  });
}

// --- 3D assets ---
push('', `## 3D assets (${assets.length})`, '', 'Downloadable 3D models. The `.glb` file loads directly in three.js, Babylon.js, `<model-viewer>` and Godot (Unity needs the glTFast package); the `.blend` file is the editable Blender source.');
for (const asset of assets) {
  entry(en(asset, 'title'), () => {
    field('Type', `${en(asset, 'categoryLabel')} · ${zh(asset, 'categoryLabel')}`);
    field('Description', en(asset, 'description'));
    field('中文', zh(asset, 'description'));
    field('Specs', (asset.en?.specs || asset.specs || []).join(', '));
    field('Model (.glb)', abs(asset.model));
    field('Blender source (.blend)', abs(asset.source));
    field('Preview image', abs(asset.poster));
    field('License', `${asset.licenseName} — ${abs(asset.licenseUrl)}`);
    field('Author', asset.author);
  });
}

// --- Wishes ---
const openWishes = wishes.filter((w) => w.status !== 'fulfilled');
push(
  '',
  `## Wish pool (${openWishes.length} open)`,
  '',
  'App and game ideas the community wants someone to build. Each wish is a GitHub issue: comment `/claim` there to take one on.',
  'New wishes: https://github.com/pengqianhan/vibecoding-app-store/issues/new?template=wish.yml',
);
if (!openWishes.length) push('', 'No open wishes right now.');
for (const wish of openWishes) {
  entry(oneLine(wish.title), () => {
    field('Status', wish.status);
    field('Category', `${en(wish, 'categoryLabel')} · ${zh(wish, 'categoryLabel')}`);
    field('Description', oneLine(wish.description));
    field('Tags', (wish.tags || []).join(', '));
    field('Votes', wish.votes);
    field('Issue', wish.issueUrl);
  });
}

writeFileSync(OUT, `${lines.join('\n')}\n`, 'utf8');
console.log(`Wrote ${OUT} (${apps.length} apps, ${tools.length} tools, ${tutorials.length} tutorials, ${assets.length} assets, ${openWishes.length} open wishes)`);
