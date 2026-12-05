const I18N = {
  zh: {
    pageTitle: 'vibe — Vibecoding 应用与游戏商店',
    pageTitleTools: '开发工具 — vibe',
    pageTitleTutorials: '教程 — vibe',
    pageTitleSubmit: '提交作品 — vibe',
    navStore: '应用商店',
    navTools: '开发工具',
    navTutorials: '教程',
    navSubmit: '提交作品',
    themeLight: '浅色',
    themeDark: '深色',
    heroTitle: '触手可及的 Vibecoding 应用商店',
    heroLead: '这是一台可操作的桌面精选机。转动左轮切换作品，按下红点键即刻运行网页应用与独立小游戏。',
    interstitial1Pre: '所有界面都由原生语义 HTML 驱动。关闭陶瓷材质层',
    interstitial1Post: '即可透视支撑交互与排版的纯结构骨架。',
    interstitial2Pre: '零构建依赖，纯静态托管。只需在目录里放入单文件网页或外部链接，移除多余的',
    interstitial2Mid: '与',
    interstitial2Post: '，即可对外展示你的全部作品。',
    storeHeading: '全部作品',
    catAll: '全部',
    catGame: '游戏',
    catWorld: '3D 世界',
    catApp: '应用',
    searchPlaceholder: '搜索应用或游戏...',
    toolsKicker: 'DEV TOOLS',
    toolsHeading: '开发工具',
    toolsLead: '精选面向 Vibecoding 与 AI 游戏/应用开发的开源工具、工作区与 Agent 框架，点击直达项目主页。',
    toolsSearchPlaceholder: '搜索开发工具...',
    toolGroupAll: '全部',
    toolGroupStudioTab: 'AI 工作室',
    toolGroupMcpTab: '引擎 MCP',
    toolGroupSkillsTab: 'Agent Skills',
    toolGroupAssetsTab: '美术与音频',
    toolGroupFoundationTab: '基础引擎与框架',
    toolGroupStudioTitle: 'AI 工作室与工作台',
    toolGroupStudioDesc: '开箱即用的 AI 游戏工作室与 Agent 开发工作区，集成模板、美术与自动试玩。',
    toolGroupMcpTitle: '引擎 MCP',
    toolGroupMcpDesc: '让 Coding Agent 直接操控 Unity、Godot、Unreal 与 Blender 等专业编辑器。',
    toolGroupSkillsTitle: 'Agent Skills',
    toolGroupSkillsDesc: '可装进 Claude Code、Codex 与 Antigravity 的游戏开发与二创技能包。',
    toolGroupAssetsTitle: '美术、特效与音频',
    toolGroupAssetsDesc: '用于生成 3D 资产、像素特效与背景音乐的开源本地/代码工具。',
    toolGroupFoundationTitle: '基础引擎与底层框架',
    toolGroupFoundationDesc: '主流游戏引擎、物理与自动测试框架（Coding Agent 通常已内置熟悉，也可在提示词中按需指定）。',
    tutorialsKicker: 'TUTORIALS',
    tutorialsHeading: '教程',
    tutorialsLead: '收录高质量的 Vibecoding 实战工作流、AI 游戏制作复盘与社区热门教程，点击直接阅读原帖。',
    tutorialsSearchPlaceholder: '搜索教程...',
    submitKicker: 'CONTRIBUTE',
    submitHeading: '上架你的 Vibecoding 作品',
    submitDesc: '支持任意 Coding Agent 自动提交应用、开发工具或教程（Claude Code、Codex、Antigravity、Cursor、Gemini CLI 等），也可以手动改 JSON 提 PR。',
    step1: 'Clone 本仓库（内置 <code>submit-app</code> 与 <code>submit-resource</code> 技能），或运行右侧命令安装对应技能。',
    step2: '把你的作品 URL（或单文件 HTML）交给 <code>submit-app</code>，或把开发工具/教程链接交给 <code>submit-resource</code>，Agent 会自动更新清单并本地校验。',
    step3: 'Agent 自动提交 Pull Request 到 <code>main</code> 分支，合并后即上线展示。',
    codeWellTitle: 'Coding Agent 一键提交',
    copyBtn: '复制命令',
    copiedBtn: '已复制',
    snippet: '# 1. 安装提交技能（应用用 submit-app，工具/教程用 submit-resource）\nnpx skills add pengqianhan/vibecoding-app-store --skill submit-app\nnpx skills add pengqianhan/vibecoding-app-store --skill submit-resource\n\n# 2. 对你的任意 Coding Agent 说：\n使用 submit-app 把 https://your-app.com 提交到 vibe app store\n# 或：使用 submit-resource 把 https://github.com/org/repo 提交到 vibe app store',
    launchCta: '启动 →',
    toolCta: '查看仓库 ↗',
    tutorialCta: '阅读教程 ↗',
    openExternal: '新窗口打开',
    closeBtn: '关闭',
    emptyState: '没有找到匹配的应用或游戏，试试清空筛选条件。',
    emptyTools: '没有找到匹配的开发工具，试试更换搜索关键词。',
    emptyTutorials: '没有找到匹配的教程，试试更换搜索关键词。',
    loadError: '加载 data/apps.json 失败，请通过本地服务器或在线地址访问。',
  },
  en: {
    pageTitle: 'vibe — Vibecoding App Store',
    pageTitleTools: 'Dev Tools — vibe',
    pageTitleTutorials: 'Tutorials — vibe',
    pageTitleSubmit: 'Submit — vibe',
    navStore: 'Store',
    navTools: 'Dev Tools',
    navTutorials: 'Tutorials',
    navSubmit: 'Submit',
    themeLight: 'Light',
    themeDark: 'Dark',
    heroTitle: 'A tactile store for vibecoded apps & games',
    heroLead: 'Spin the dial to browse featured worlds and apps. Press the red dot key to launch right away.',
    interstitial1Pre: 'Every control is driven by semantic HTML. Turn off the ceramic layer',
    interstitial1Post: 'to inspect the pure layout and interaction skeleton underneath.',
    interstitial2Pre: 'Zero build step, pure static hosting. Drop in a hosted URL or local HTML file without',
    interstitial2Mid: 'or',
    interstitial2Post: 'and publish your creations instantly.',
    storeHeading: 'All Apps & Games',
    catAll: 'All',
    catGame: 'Games',
    catWorld: '3D Worlds',
    catApp: 'Apps',
    searchPlaceholder: 'Search apps or games...',
    toolsKicker: 'DEV TOOLS',
    toolsHeading: 'Dev Tools',
    toolsLead: 'Curated open-source tools, workspaces, and agent harnesses for vibecoding games and apps. Click any card to open the repo.',
    toolsSearchPlaceholder: 'Search dev tools...',
    toolGroupAll: 'All',
    toolGroupStudioTab: 'AI Studios',
    toolGroupMcpTab: 'Engine MCP',
    toolGroupSkillsTab: 'Agent Skills',
    toolGroupAssetsTab: 'Art & Audio',
    toolGroupFoundationTab: 'Engines & Foundations',
    toolGroupStudioTitle: 'AI Studios & Harnesses',
    toolGroupStudioDesc: 'Turnkey AI game studios and agent workspaces with templates, art pipelines, and auto-playtesting.',
    toolGroupMcpTitle: 'Engine MCP',
    toolGroupMcpDesc: 'Open-source MCP bridges letting coding agents directly control Unity, Godot, Unreal, and Blender.',
    toolGroupSkillsTitle: 'Agent Skills',
    toolGroupSkillsDesc: 'Installable game-dev and modding skill packs for Claude Code, Codex, and Antigravity.',
    toolGroupAssetsTitle: 'Art, VFX & Audio',
    toolGroupAssetsDesc: 'Open-source generators for 3D models, pixel-art VFX, and game soundtracks.',
    toolGroupFoundationTitle: 'Engines & Foundations',
    toolGroupFoundationDesc: 'Core game engines, physics, and browser-test frameworks (coding agents already know these well; reference as needed).',
    tutorialsKicker: 'TUTORIALS',
    tutorialsHeading: 'Tutorials',
    tutorialsLead: 'Hands-on vibecoding workflows, AI game-dev breakdowns, and community guides. Click any card to read the original post.',
    tutorialsSearchPlaceholder: 'Search tutorials...',
    submitKicker: 'CONTRIBUTE',
    submitHeading: 'Submit your vibecoded work',
    submitDesc: 'Submit apps, dev tools, or tutorials automatically with any coding agent (Claude Code, Codex, Antigravity, Cursor, Gemini CLI), or open a manual PR.',
    step1: 'Clone this repo (with built-in <code>submit-app</code> and <code>submit-resource</code> skills), or install the skill you need using the command on the right.',
    step2: 'Give a live app URL (or single-file HTML) to <code>submit-app</code>, or a dev tool/tutorial link to <code>submit-resource</code> — your agent updates the manifest and verifies locally.',
    step3: 'Your agent opens a Pull Request to <code>main</code>. Once merged, it deploys automatically.',
    codeWellTitle: 'Submit with any Coding Agent',
    copyBtn: 'Copy',
    copiedBtn: 'Copied',
    snippet: '# 1. Install submission skills (submit-app for apps, submit-resource for tools/tutorials)\nnpx skills add pengqianhan/vibecoding-app-store --skill submit-app\nnpx skills add pengqianhan/vibecoding-app-store --skill submit-resource\n\n# 2. Tell your coding agent:\nUse submit-app to submit https://your-app.com to the vibe app store\n# Or: Use submit-resource to submit https://github.com/org/repo to the vibe app store',
    launchCta: 'Launch →',
    toolCta: 'Open Repo ↗',
    tutorialCta: 'Read Guide ↗',
    openExternal: 'Open in new tab',
    closeBtn: 'Close',
    emptyState: 'No matching apps or games found. Try clearing your filters.',
    emptyTools: 'No matching dev tools found. Try a different search query.',
    emptyTutorials: 'No matching tutorials found. Try a different search query.',
    loadError: 'Failed to load data/apps.json. Please serve over HTTP.',
  },
};

function detectInitialLang() {
  try {
    const saved = localStorage.getItem('vibe-lang');
    if (saved === 'zh' || saved === 'en') return saved;
  } catch {}
  return (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
}

const VALID_PAGES = new Set(['store', 'tools', 'tutorials', 'submit']);

function getPageFromHash() {
  const raw = (window.location.hash || '').replace(/^#/, '').trim().toLowerCase();
  if (VALID_PAGES.has(raw)) return raw;
  return 'store';
}

const TOOL_GROUPS = [
  { id: 'studio', titleKey: 'toolGroupStudioTitle', descKey: 'toolGroupStudioDesc' },
  { id: 'mcp', titleKey: 'toolGroupMcpTitle', descKey: 'toolGroupMcpDesc' },
  { id: 'skills', titleKey: 'toolGroupSkillsTitle', descKey: 'toolGroupSkillsDesc' },
  { id: 'assets', titleKey: 'toolGroupAssetsTitle', descKey: 'toolGroupAssetsDesc' },
  { id: 'foundation', titleKey: 'toolGroupFoundationTitle', descKey: 'toolGroupFoundationDesc' },
];

const VALID_TOOL_GROUPS = new Set(TOOL_GROUPS.map((g) => g.id));

const state = {
  lang: detectInitialLang(),
  page: getPageFromHash(),
  apps: [],
  resources: [],
  featured: [],
  activeFeaturedIdx: 0,
  rotorAngle: 0,
  category: 'all',
  toolGroup: 'all',
  query: '',
  toolsQuery: '',
  tutorialsQuery: '',
  sfxEnabled: true,
};

function t(key) {
  return I18N[state.lang]?.[key] ?? I18N.zh[key] ?? key;
}

function appField(app, field) {
  if (state.lang === 'en' && app.en && app.en[field]) return app.en[field];
  return app[field] || '';
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Elements
const header = document.getElementById('siteHeader');
const langToggle = document.getElementById('langToggle');
const themeToggle = document.getElementById('themeToggle');
const materialSwitch = document.getElementById('materialSwitch');
const sfxSwitch = document.getElementById('sfxSwitch');
const rotorWheel = document.getElementById('rotorWheel');
const oledSlot = document.getElementById('oledSlot');
const oledTitle = document.getElementById('oledTitle');
const oledThumb = document.getElementById('oledThumb');
const oledCanvas = document.getElementById('oledCanvas');
const oledCtx = oledCanvas.getContext('2d');
const slotButtons = [...document.querySelectorAll('[data-slot]')];
const deckLaunch = document.getElementById('deckLaunch');
const deckPrev = document.getElementById('deckPrev');
const deckNext = document.getElementById('deckNext');

const pageViews = [...document.querySelectorAll('[data-page]')];
const pageNavLinks = [...document.querySelectorAll('.nav-link[data-page-link]')];
const allPageLinks = [...document.querySelectorAll('[data-page-link]')];
const tabButtons = [...document.querySelectorAll('[data-category]')];
const toolGroupButtons = [...document.querySelectorAll('[data-tool-group]')];
const searchInput = document.getElementById('searchInput');
const appGrid = document.getElementById('appGrid');
const toolsSearchInput = document.getElementById('toolsSearchInput');
const toolsGrid = document.getElementById('toolsGrid');
const tutorialsSearchInput = document.getElementById('tutorialsSearchInput');
const tutorialsGrid = document.getElementById('tutorialsGrid');
const copySnippet = document.getElementById('copySnippet');
const jsonSnippet = document.getElementById('jsonSnippet');

const dialog = document.getElementById('appDialog');
const dialogAvatar = document.getElementById('dialogAvatar');
const dialogTitle = document.getElementById('dialogTitle');
const dialogMeta = document.getElementById('dialogMeta');
const dialogPrompt = document.getElementById('dialogPrompt');
const dialogRepo = document.getElementById('dialogRepo');
const dialogOpenExternal = document.getElementById('dialogOpenExternal');
const dialogFrame = document.getElementById('dialogFrame');
const dialogClose = document.getElementById('dialogClose');

// =========================
// Subtle Mechanical Ceramic Click (Web Audio)
// =========================
let audioCtx = null;
function playClick(pitch = 680, duration = 0.022) {
  if (!state.sfxEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.42, now + duration);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.005);
  } catch {}
}

// =========================
// Header Scroll Separation
// =========================
function syncHeaderScroll() {
  header.classList.toggle('is-scrolled', window.scrollY > 12);
}
window.addEventListener('scroll', syncHeaderScroll, { passive: true });
syncHeaderScroll();

// =========================
// Dark Mode Toggle (modern-web-guidance: two-state meta + localStorage)
// =========================
const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');

function getSystemScheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getRenderedScheme() {
  const content = colorSchemeMeta.content;
  if (content === 'light' || content === 'dark') return content;
  return getSystemScheme();
}

themeToggle.addEventListener('click', () => {
  playClick(540);
  const target = getRenderedScheme() === 'dark' ? 'light' : 'dark';
  const system = getSystemScheme();
  try {
    if (target === system) {
      localStorage.removeItem('color-scheme');
      colorSchemeMeta.content = 'light dark';
    } else {
      localStorage.setItem('color-scheme', target);
      colorSchemeMeta.content = target;
    }
  } catch {
    colorSchemeMeta.content = target === system ? 'light dark' : target;
  }
});

window.addEventListener('storage', (e) => {
  if (e.key === 'color-scheme') {
    colorSchemeMeta.content = e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : 'light dark';
  }
});

// =========================
// Material Layer Wireframe Toggle (oyn homage)
// =========================
materialSwitch.addEventListener('click', () => {
  const isOn = materialSwitch.getAttribute('aria-checked') === 'true';
  const next = !isOn;
  materialSwitch.setAttribute('aria-checked', String(next));
  document.documentElement.dataset.material = next ? 'on' : 'off';
  playClick(next ? 760 : 420);
});

sfxSwitch.addEventListener('click', () => {
  const isOn = sfxSwitch.getAttribute('aria-checked') === 'true';
  state.sfxEnabled = !isOn;
  sfxSwitch.setAttribute('aria-checked', String(state.sfxEnabled));
  if (state.sfxEnabled) playClick(820);
});

// =========================
// Modern Dialog Top-Layer Exit & Light-Dismiss Fallbacks
// =========================
let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

async function closeTopLayer(el) {
  if (!el.open) return;
  if (!supportsTopLayerExit()) {
    el.setAttribute('data-closing', '');
    const animations = el.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 400)),
      ]);
    }
    if (!el.hasAttribute('data-closing')) return;
    el.removeAttribute('data-closing');
  }
  el.close();
}

// Route cancel (Esc / closedby light dismiss) through smooth exit helper
dialog.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeTopLayer(dialog);
});

// Fallback for browsers without closedby attribute support (e.g. Safari)
if (!('closedBy' in HTMLDialogElement.prototype)) {
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!inside) closeTopLayer(dialog);
  });
}

dialogClose.addEventListener('click', () => {
  playClick(480);
  closeTopLayer(dialog);
});

dialog.addEventListener('close', () => {
  dialogFrame.src = 'about:blank';
});

function updateDocumentTitle() {
  if (state.page === 'tools') {
    document.title = t('pageTitleTools');
  } else if (state.page === 'tutorials') {
    document.title = t('pageTitleTutorials');
  } else if (state.page === 'submit') {
    document.title = t('pageTitleSubmit');
  } else {
    document.title = t('pageTitle');
  }
}

function setActivePage(page, { scrollTop = true } = {}) {
  const target = VALID_PAGES.has(page) ? page : 'store';
  state.page = target;
  pageViews.forEach((view) => {
    view.hidden = view.dataset.page !== target;
  });
  pageNavLinks.forEach((link) => {
    if (link.dataset.pageLink === target) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
  updateDocumentTitle();
  if (scrollTop) {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  drawAllPreviews();
}

function applyLanguage() {
  document.documentElement.lang = state.lang === 'en' ? 'en' : 'zh-CN';
  updateDocumentTitle();
  if (langToggle) {
    langToggle.textContent = state.lang === 'zh' ? 'EN' : '中文';
  }
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    const val = t(key);
    if (key === 'step1' || key === 'step2' || key === 'step3') {
      el.innerHTML = val;
    } else {
      el.textContent = val;
    }
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  if (jsonSnippet) {
    jsonSnippet.textContent = t('snippet');
  }
  if (state.featured.length) {
    const active = state.featured[state.activeFeaturedIdx];
    if (active) oledTitle.textContent = appField(active, 'shortTitle') || appField(active, 'title');
  }
  if (state.apps.length || state.resources.length) {
    renderAllGrids();
  }
}

if (langToggle) {
  langToggle.addEventListener('click', () => {
    playClick(600);
    state.lang = state.lang === 'zh' ? 'en' : 'zh';
    try { localStorage.setItem('vibe-lang', state.lang); } catch {}
    applyLanguage();
  });
}

function openAppModal(app) {
  if (!app) return;
  playClick(740);
  dialogTitle.textContent = appField(app, 'title');
  const tech = app.stack || app.model || 'Web';
  dialogMeta.textContent = `${appField(app, 'categoryLabel')} · ${appField(app, 'controls')} · ${tech}`;
  dialogPrompt.textContent = appField(app, 'prompt');
  dialogOpenExternal.href = app.url;
  dialogFrame.src = app.url;
  dialog.removeAttribute('data-closing');
  dialog.showModal();
}

// =========================
// Procedural OLED Preview Renderers (Zero broken images!)
// =========================
function drawPreview(ctx, width, height, type, tick) {
  ctx.clearRect(0, 0, width, height);
  const cx = width / 2;
  const cy = height / 2;

  if (type === 'orbit') {
    const r1 = Math.min(width, height) * 0.24;
    const r2 = Math.min(width, height) * 0.4;
    ctx.strokeStyle = 'rgba(222, 231, 231, 0.2)';
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(cx, cy, r1, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, r2, 0, Math.PI * 2); ctx.stroke();
    const a = tick * 1.4;
    ctx.fillStyle = '#dee7e7';
    ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ff6e00';
    ctx.beginPath(); ctx.arc(cx + Math.cos(a + 2.2) * r1, cy + Math.sin(a + 2.2) * r1, 3.8, 0, Math.PI * 2); ctx.fill();
  } else if (type === 'pulse') {
    const bars = 24;
    const step = width / (bars + 2);
    for (let i = 0; i < bars; i++) {
      const h = (0.2 + 0.72 * Math.abs(Math.sin(i * 0.55 + tick * 2.4))) * (height * 0.72);
      ctx.fillStyle = i === Math.floor((tick * 5) % bars) ? '#ff6e00' : 'rgba(222, 231, 231, 0.72)';
      ctx.fillRect(step * (i + 1), cy - h / 2, Math.max(2, step * 0.48), h);
    }
  } else if (type === 'life') {
    const cols = 14;
    const rows = 6;
    const cell = Math.min((width - 24) / cols, (height - 16) / rows);
    const ox = (width - cols * cell) / 2;
    const oy = (height - rows * cell) / 2;
    const phase = Math.floor(tick * 1.8);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const alive = ((r * 7 + c * 11 + phase) % 5 === 0) || ((r + c + phase) % 7 === 0);
        ctx.fillStyle = alive ? (c === 7 ? '#ff6e00' : 'rgba(222, 231, 231, 0.85)') : 'rgba(222, 231, 231, 0.1)';
        ctx.fillRect(ox + c * cell + 1.5, oy + r * cell + 1.5, cell - 3, cell - 3);
      }
    }
  } else if (type === 'stack') {
    const levels = 5;
    const bh = Math.max(6, height * 0.12);
    for (let i = 0; i < levels; i++) {
      const bw = width * (0.44 - i * 0.045);
      const y = height - 10 - (i + 1) * (bh + 2);
      const drift = i === levels - 1 ? Math.sin(tick * 2.8) * 22 : 0;
      ctx.fillStyle = i === levels - 1 ? '#ff6e00' : 'rgba(222, 231, 231, 0.78)';
      ctx.fillRect(cx - bw / 2 + drift, y, bw, bh);
    }
  } else if (type === 'chrono') {
    const r = Math.min(width, height) * 0.36;
    ctx.strokeStyle = 'rgba(222, 231, 231, 0.18)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(222, 231, 231, 0.55)' : 'rgba(222, 231, 231, 0.22)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * (r - 7), cy + Math.sin(a) * (r - 7));
      ctx.lineTo(cx + Math.cos(a) * (r - 3), cy + Math.sin(a) * (r - 3));
      ctx.stroke();
    }
    const sweep = 1.8 + ((tick * 0.35) % (Math.PI * 1.4));
    ctx.strokeStyle = '#ff6e00';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + sweep); ctx.stroke();
    ctx.fillStyle = '#dee7e7';
    ctx.beginPath(); ctx.arc(cx, cy, 2.5, 0, Math.PI * 2); ctx.fill();
  } else if (type === 'terminal') {
    // Subtle OLED dot matrix background
    ctx.fillStyle = 'rgba(222, 231, 231, 0.08)';
    for (let x = 16; x < width - 12; x += 18) {
      for (let y = 16; y < height - 12; y += 18) {
        ctx.fillRect(x, y, 1.5, 1.5);
      }
    }
    // Recessed terminal frame
    const padX = 28;
    const padY = 34;
    const fw = width - padX * 2;
    const fh = height - padY * 2;
    ctx.strokeStyle = 'rgba(222, 231, 231, 0.24)';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(padX, padY, fw, fh);
    ctx.fillStyle = 'rgba(222, 231, 231, 0.06)';
    ctx.fillRect(padX, padY, fw, 20);
    // Header dots
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = i === 0 ? '#ff6e00' : 'rgba(222, 231, 231, 0.35)';
      ctx.beginPath();
      ctx.arc(padX + 12 + i * 10, padY + 10, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
    // Animated command / harness output bars
    const lines = [0.58, 0.78, 0.44, 0.68, 0.36];
    const activeLine = Math.floor(tick * 1.4) % lines.length;
    lines.forEach((ratio, i) => {
      const ly = padY + 34 + i * 18;
      // Prompt chevron
      ctx.fillStyle = i === activeLine ? '#ff6e00' : 'rgba(222, 231, 231, 0.45)';
      ctx.fillRect(padX + 14, ly, 5, 5);
      // Code bar
      const barW = (fw - 48) * ratio;
      ctx.fillStyle = i === activeLine ? 'rgba(222, 231, 231, 0.85)' : 'rgba(222, 231, 231, 0.26)';
      ctx.fillRect(padX + 26, ly, barW, 5);
      if (i === activeLine && Math.sin(tick * 6) > -0.2) {
        ctx.fillStyle = '#ff6e00';
        ctx.fillRect(padX + 30 + barW, ly - 1, 5, 7);
      }
    });
  } else if (type === 'canvas') {
    // Blueprint dot grid
    ctx.fillStyle = 'rgba(222, 231, 231, 0.09)';
    for (let x = 14; x < width - 10; x += 16) {
      for (let y = 14; y < height - 10; y += 16) {
        ctx.fillRect(x, y, 1.5, 1.5);
      }
    }
    // Spatial studio nodes connected by orthogonal/diagonal traces
    const nodes = [
      { x: width * 0.22, y: height * 0.36, w: 62, h: 36 },
      { x: width * 0.56, y: height * 0.28, w: 72, h: 40 },
      { x: width * 0.32, y: height * 0.68, w: 66, h: 36 },
      { x: width * 0.72, y: height * 0.66, w: 64, h: 38 },
    ];
    const edges = [[0, 1], [0, 2], [1, 3], [2, 3]];
    ctx.strokeStyle = 'rgba(222, 231, 231, 0.25)';
    ctx.lineWidth = 1.2;
    edges.forEach(([a, b], idx) => {
      const na = nodes[a];
      const nb = nodes[b];
      ctx.beginPath();
      ctx.moveTo(na.x, na.y);
      ctx.lineTo(nb.x, nb.y);
      ctx.stroke();
      // Traveling signal pulse
      const p = (tick * 0.45 + idx * 0.27) % 1;
      ctx.fillStyle = idx === 0 || idx === 2 ? '#ff6e00' : 'rgba(222, 231, 231, 0.8)';
      ctx.beginPath();
      ctx.arc(na.x + (nb.x - na.x) * p, na.y + (nb.y - na.y) * p, 2.6, 0, Math.PI * 2);
      ctx.fill();
    });
    const activeIdx = Math.floor(tick * 0.9) % nodes.length;
    nodes.forEach((n, i) => {
      const x = n.x - n.w / 2;
      const y = n.y - n.h / 2;
      ctx.fillStyle = '#202423';
      ctx.fillRect(x, y, n.w, n.h);
      ctx.strokeStyle = i === activeIdx ? '#ff6e00' : 'rgba(222, 231, 231, 0.35)';
      ctx.lineWidth = i === activeIdx ? 1.6 : 1.1;
      ctx.strokeRect(x, y, n.w, n.h);
      // Mini bars inside panel
      ctx.fillStyle = i === activeIdx ? 'rgba(255, 110, 0, 0.75)' : 'rgba(222, 231, 231, 0.28)';
      ctx.fillRect(x + 7, y + 8, n.w * 0.45, 3.5);
      ctx.fillStyle = 'rgba(222, 231, 231, 0.18)';
      ctx.fillRect(x + 7, y + 16, n.w * 0.7, 3);
      ctx.fillRect(x + 7, y + 23, n.w * 0.55, 3);
    });
  } else if (type === 'guide') {
    // Subtle blueprint grid
    ctx.strokeStyle = 'rgba(222, 231, 231, 0.06)';
    ctx.lineWidth = 1;
    for (let x = 24; x < width; x += 28) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
    }
    for (let y = 24; y < height; y += 28) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
    }
    // 3D wireframe planet / sphere centered slightly above workflow track
    const gx = cx;
    const gy = height * 0.44;
    const r = Math.min(width, height) * 0.24;
    ctx.strokeStyle = 'rgba(222, 231, 231, 0.36)';
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(gx, gy, r, 0, Math.PI * 2); ctx.stroke();
    // Latitude / longitude ellipses
    for (let i = 1; i <= 2; i++) {
      ctx.strokeStyle = 'rgba(222, 231, 231, 0.18)';
      ctx.beginPath();
      ctx.ellipse(gx, gy, r * (i * 0.38), r, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.ellipse(gx, gy, r, r * 0.34, 0, 0, Math.PI * 2);
    ctx.stroke();
    // Tilted orbit ring + satellite
    ctx.strokeStyle = 'rgba(255, 110, 0, 0.55)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(gx, gy, r * 1.62, r * 0.48, -0.26, 0, Math.PI * 2);
    ctx.stroke();
    const ang = tick * 1.1;
    const ex = Math.cos(ang) * r * 1.62;
    const ey = Math.sin(ang) * r * 0.48;
    const cosT = Math.cos(-0.26);
    const sinT = Math.sin(-0.26);
    ctx.fillStyle = '#ff6e00';
    ctx.beginPath();
    ctx.arc(gx + ex * cosT - ey * sinT, gy + ex * sinT + ey * cosT, 3.6, 0, Math.PI * 2);
    ctx.fill();
    // 4-step pipeline track at bottom
    const steps = 4;
    const trackY = height - 30;
    const startX = width * 0.2;
    const spanX = width * 0.6;
    ctx.strokeStyle = 'rgba(222, 231, 231, 0.22)';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(startX, trackY); ctx.lineTo(startX + spanX, trackY); ctx.stroke();
    const activeStep = Math.floor(tick * 1.1) % steps;
    for (let s = 0; s < steps; s++) {
      const sx = startX + (spanX / (steps - 1)) * s;
      ctx.fillStyle = s === activeStep ? '#ff6e00' : (s < activeStep ? '#dee7e7' : '#3a403e');
      ctx.beginPath(); ctx.arc(sx, trackY, s === activeStep ? 4.5 : 3.2, 0, Math.PI * 2); ctx.fill();
    }
  } else {
    ctx.strokeStyle = 'rgba(222, 231, 231, 0.55)';
    ctx.lineWidth = 1.4;
    for (let l = 0; l < 3; l++) {
      ctx.beginPath();
      for (let x = 8; x < width - 8; x += 4) {
        const nx = (x - 8) / (width - 16);
        const y = cy + Math.sin(nx * Math.PI * 4 + tick * 2.2 + l) * (height * 0.24) * Math.sin(nx * Math.PI);
        if (x === 8) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      if (l === 1) ctx.strokeStyle = '#ff6e00';
      else ctx.strokeStyle = 'rgba(222, 231, 231, 0.35)';
      ctx.stroke();
    }
  }
}

// =========================
// Hero Vibe Deck Controls
// =========================
function selectFeatured(idx, rotateDelta = null) {
  if (!state.featured.length) return;
  const count = state.featured.length;
  state.activeFeaturedIdx = ((idx % count) + count) % count;
  const app = state.featured[state.activeFeaturedIdx];
  const stepDeg = 360 / count;

  oledSlot.textContent = `APP ${app.slot}`;
  oledTitle.textContent = appField(app, 'shortTitle') || appField(app, 'title');

  if (app.image && oledThumb) {
    oledThumb.src = app.image;
    oledThumb.alt = app.title;
    oledThumb.hidden = false;
    oledCanvas.hidden = true;
  } else if (oledThumb) {
    oledThumb.hidden = true;
    oledCanvas.hidden = false;
  }

  slotButtons.forEach((btn, i) => {
    btn.setAttribute('aria-pressed', String(i === state.activeFeaturedIdx));
  });

  if (rotateDelta !== null) {
    state.rotorAngle += rotateDelta;
  } else {
    state.rotorAngle = state.activeFeaturedIdx * stepDeg;
  }
  rotorWheel.style.transform = `rotate(${state.rotorAngle}deg)`;
  drawAllPreviews();
}

slotButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    playClick(700);
    selectFeatured(Number(btn.dataset.slot));
  });
});

rotorWheel.addEventListener('click', () => {
  playClick(620);
  const stepDeg = 360 / Math.max(1, state.featured.length);
  selectFeatured(state.activeFeaturedIdx + 1, stepDeg);
});

deckPrev.addEventListener('click', () => {
  playClick(580);
  const stepDeg = 360 / Math.max(1, state.featured.length);
  selectFeatured(state.activeFeaturedIdx - 1, -stepDeg);
});

deckNext.addEventListener('click', () => {
  playClick(760);
  const stepDeg = 360 / Math.max(1, state.featured.length);
  const randomIdx = (state.activeFeaturedIdx + 1 + Math.floor(Math.random() * Math.max(1, state.featured.length - 1))) % state.featured.length;
  selectFeatured(randomIdx, stepDeg);
});

deckLaunch.addEventListener('click', () => {
  openAppModal(state.featured[state.activeFeaturedIdx]);
});

// =========================
// Store Grid Rendering & Filtering
// =========================
const cardCanvases = [];

function matchesQuery(item, q) {
  if (!q) return true;
  const searchable = [
    item.id,
    item.title,
    item.subtitle,
    item.description,
    item.categoryLabel,
    item.source,
    item.author,
    item.en?.title,
    item.en?.description,
    item.en?.categoryLabel,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  return searchable.includes(q);
}

function createAppCard(app) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'app-card ceramic-surface';
  const title = escapeHtml(appField(app, 'title'));
  const catLabel = escapeHtml(appField(app, 'categoryLabel'));
  const desc = escapeHtml(appField(app, 'description'));
  const controls = escapeHtml(appField(app, 'controls'));
  const stageMedia = app.image
    ? `<img src="${escapeHtml(app.image)}" alt="${title}" loading="lazy" />`
    : `<canvas width="320" height="200" aria-hidden="true"></canvas>`;
  card.innerHTML = `
    <div class="app-stage">
      ${stageMedia}
      <span class="app-slot-num">${escapeHtml(app.slot)}</span>
    </div>
    <div class="app-card-head">
      <h3 class="app-card-title">${title}</h3>
      <span class="app-card-cat">${catLabel}</span>
    </div>
    <p class="app-card-desc">${desc}</p>
    <div class="app-card-foot">
      <span>${controls}</span>
      <span class="app-card-cta">${escapeHtml(t('launchCta'))}</span>
    </div>
  `;
  card.addEventListener('click', () => openAppModal(app));

  const canvas = card.querySelector('canvas');
  if (canvas) {
    cardCanvases.push({ ctx: canvas.getContext('2d'), w: canvas.width, h: canvas.height, type: app.preview });
  }
  return card;
}

const STATIC_TOOL_PREVIEW_TICK = 1.6;

function parseGitHubRepo(url) {
  const m = String(url || '').match(/^https?:\/\/(?:www\.)?github\.com\/([^/]+)\/([^/?#]+)/i);
  if (!m) return null;
  return { owner: m[1], repo: m[2].replace(/\.git$/i, '') };
}

function formatStars(count) {
  if (typeof count !== 'number' || !Number.isFinite(count) || count < 0) return '';
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  }
  return String(Math.round(count));
}

function createResourceCard(item) {
  const card = document.createElement('a');
  const isTutorial = item.category === 'tutorial';
  const useCompactTool = !isTutorial && !item.image;
  card.className = `app-card ceramic-surface resource-card${useCompactTool ? ' resource-card--compact' : ''}`;
  card.href = item.url || '#';
  card.target = '_blank';
  card.rel = 'noreferrer';

  const rawTitle = appField(item, 'title');
  const title = escapeHtml(rawTitle);
  const catLabel = escapeHtml(appField(item, 'categoryLabel'));
  const desc = escapeHtml(appField(item, 'description'));
  const source = escapeHtml(item.source || '');
  const author = escapeHtml(item.author || '');
  const starText = !isTutorial ? formatStars(item.stars) : '';
  const exactStars = starText ? item.stars.toLocaleString('en-US') : '';
  const starsBadge = starText
    ? `<span class="resource-stars" title="${exactStars} GitHub Stars" aria-label="${exactStars} GitHub Stars"><svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z"/></svg>${escapeHtml(starText)}</span>`
    : '';
  const metaLeft = starText && item.source === 'GitHub'
    ? author || source
    : [source, author].filter(Boolean).join(' · ');
  const ctaText = escapeHtml(isTutorial ? t('tutorialCta') : t('toolCta'));

  if (useCompactTool) {
    const gh = parseGitHubRepo(item.url);
    const avatarUrl = gh ? `https://github.com/${encodeURIComponent(gh.owner)}.png?size=96` : '';
    const initial = (rawTitle.trim()[0] || '?').toUpperCase();
    card.innerHTML = `
      <div class="tool-card-top">
        <span class="tool-avatar" aria-hidden="true">
          <span class="tool-avatar-fallback">${escapeHtml(initial)}</span>
          ${avatarUrl ? `<img src="${escapeHtml(avatarUrl)}" alt="" loading="lazy" decoding="async" onerror="this.remove()" />` : ''}
        </span>
        <div class="tool-card-identity">
          <h3 class="app-card-title">${title}</h3>
          <span class="app-card-cat">${catLabel}</span>
        </div>
      </div>
      <p class="app-card-desc tool-card-desc">${desc}</p>
      <div class="app-card-foot">
        <span class="resource-meta-group">
          ${starsBadge}
          <span class="resource-meta">${metaLeft}</span>
        </span>
        <span class="app-card-cta">${ctaText}</span>
      </div>
    `;
    card.addEventListener('click', () => playClick(740));
    return card;
  }

  const typePill = isTutorial ? 'GUIDE' : 'TOOL';
  const sourceBadge = source ? `<span class="resource-source-badge">${escapeHtml(item.source.toUpperCase())}</span>` : '';
  const stageMedia = item.image
    ? `<img src="${escapeHtml(item.image)}" alt="${title}" loading="lazy" />`
    : `<canvas width="320" height="200" aria-hidden="true"></canvas>`;

  card.innerHTML = `
    <div class="app-stage resource-stage">
      ${stageMedia}
      <span class="app-slot-num resource-type-pill">${typePill}</span>
      ${sourceBadge}
    </div>
    <div class="app-card-head">
      <h3 class="app-card-title">${title}</h3>
      <span class="app-card-cat">${catLabel}</span>
    </div>
    <p class="app-card-desc">${desc}</p>
    <div class="app-card-foot">
      <span class="resource-meta-group">
        ${starsBadge}
        <span class="resource-meta">${metaLeft}</span>
      </span>
      <span class="app-card-cta">${ctaText}</span>
    </div>
  `;
  card.addEventListener('click', () => playClick(740));

  const canvas = card.querySelector('canvas');
  if (canvas) {
    const previewType = item.preview || (isTutorial ? 'guide' : 'terminal');
    const ctx = canvas.getContext('2d');
    if (isTutorial) {
      cardCanvases.push({ ctx, w: canvas.width, h: canvas.height, type: previewType });
    } else {
      drawPreview(ctx, canvas.width, canvas.height, previewType, STATIC_TOOL_PREVIEW_TICK);
    }
  }
  return card;
}

function renderStoreGrid() {
  const q = state.query.trim().toLowerCase();
  const items = state.apps.filter((app) => {
    const matchCat = state.category === 'all' || app.category === state.category;
    return matchCat && matchesQuery(app, q);
  });

  appGrid.innerHTML = '';
  if (items.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = t('emptyState');
    appGrid.appendChild(empty);
    return;
  }

  items.forEach((app) => {
    appGrid.appendChild(createAppCard(app));
  });
}

function inferToolGroup(item) {
  if (item.toolGroup && VALID_TOOL_GROUPS.has(item.toolGroup)) {
    return item.toolGroup;
  }
  const label = `${item.categoryLabel || ''} ${item.en?.categoryLabel || ''}`.toLowerCase();
  if (label.includes('工作室') || label.includes('工作台') || label.includes('studio') || label.includes('harness')) {
    return 'studio';
  }
  if (label.includes('mcp')) {
    return 'mcp';
  }
  if (label.includes('skill') || label.includes('mod')) {
    return 'skills';
  }
  if (label.includes('配乐') || label.includes('音频') || label.includes('美术') || label.includes('特效') || label.includes('3d 资产') || label.includes('music') || label.includes('audio') || label.includes('vfx') || label.includes('asset')) {
    return 'assets';
  }
  return 'foundation';
}

function renderToolsSections() {
  if (!toolsGrid) return;
  const q = state.toolsQuery.trim().toLowerCase();
  const activeGroup = state.toolGroup;

  const matchingTools = state.resources.filter((res) => {
    if (res.category !== 'tool') return false;
    if (activeGroup !== 'all' && inferToolGroup(res) !== activeGroup) return false;
    return matchesQuery(res, q);
  });

  toolsGrid.innerHTML = '';
  if (matchingTools.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = t('emptyTools');
    toolsGrid.appendChild(empty);
    return;
  }

  const buckets = new Map(TOOL_GROUPS.map((g) => [g.id, []]));
  matchingTools.forEach((item) => {
    const gid = inferToolGroup(item);
    if (!buckets.has(gid)) buckets.set(gid, []);
    buckets.get(gid).push(item);
  });

  TOOL_GROUPS.forEach((group) => {
    const list = buckets.get(group.id) || [];
    if (list.length === 0) return;

    list.sort((a, b) => {
      const sa = typeof a.stars === 'number' ? a.stars : -1;
      const sb = typeof b.stars === 'number' ? b.stars : -1;
      return sb - sa;
    });

    const section = document.createElement('section');
    section.className = 'tool-group';
    section.dataset.group = group.id;

    const head = document.createElement('div');
    head.className = 'tool-group-head';
    head.innerHTML = `
      <div class="tool-group-title-row">
        <h2 class="tool-group-title">${escapeHtml(t(group.titleKey))}</h2>
        <span class="tool-group-count">${list.length}</span>
      </div>
      <p class="tool-group-desc">${escapeHtml(t(group.descKey))}</p>
    `;

    const grid = document.createElement('div');
    grid.className = 'app-grid';
    list.forEach((item) => {
      grid.appendChild(createResourceCard(item));
    });

    section.appendChild(head);
    section.appendChild(grid);
    toolsGrid.appendChild(section);
  });
}

function renderResourceGrid(gridEl, category, query, emptyKey) {
  if (!gridEl) return;
  const q = query.trim().toLowerCase();
  const items = state.resources.filter(
    (res) => res.category === category && matchesQuery(res, q)
  );

  gridEl.innerHTML = '';
  if (items.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = t(emptyKey);
    gridEl.appendChild(empty);
    return;
  }

  items.forEach((item) => {
    gridEl.appendChild(createResourceCard(item));
  });
}

function renderAllGrids() {
  cardCanvases.length = 0;
  renderStoreGrid();
  renderToolsSections();
  renderResourceGrid(tutorialsGrid, 'tutorial', state.tutorialsQuery, 'emptyTutorials');
  drawAllPreviews();
}

allPageLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetPage = link.dataset.pageLink;
    if (!targetPage) return;
    playClick(640);
    const targetHash = `#${targetPage}`;
    if (window.location.hash === targetHash) {
      event.preventDefault();
      setActivePage(targetPage);
    }
  });
});

window.addEventListener('hashchange', () => {
  setActivePage(getPageFromHash());
});

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    playClick(640);
    state.category = btn.dataset.category;
    tabButtons.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    renderAllGrids();
  });
});

toolGroupButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    playClick(640);
    state.toolGroup = btn.dataset.toolGroup;
    toolGroupButtons.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    renderToolsSections();
  });
});

searchInput.addEventListener('input', () => {
  state.query = searchInput.value;
  renderAllGrids();
});

if (toolsSearchInput) {
  toolsSearchInput.addEventListener('input', () => {
    state.toolsQuery = toolsSearchInput.value;
    renderAllGrids();
  });
}

if (tutorialsSearchInput) {
  tutorialsSearchInput.addEventListener('input', () => {
    state.tutorialsQuery = tutorialsSearchInput.value;
    renderAllGrids();
  });
}

copySnippet.addEventListener('click', async () => {
  playClick(720);
  try {
    await navigator.clipboard.writeText(jsonSnippet.textContent);
    copySnippet.textContent = t('copiedBtn');
    setTimeout(() => { copySnippet.textContent = t('copyBtn'); }, 1600);
  } catch {}
});

// =========================
// Unified Animation Loop (honors reduced motion)
// =========================
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let animTick = 2.6;

function drawAllPreviews() {
  const active = state.featured[state.activeFeaturedIdx];
  if (active) {
    drawPreview(oledCtx, oledCanvas.width, oledCanvas.height, active.preview, animTick);
  }
  for (const item of cardCanvases) {
    drawPreview(item.ctx, item.w, item.h, item.type, animTick);
  }
}

function animatePreviews() {
  animTick += reducedMotion ? 0 : 0.025;
  drawAllPreviews();
  if (!reducedMotion) {
    requestAnimationFrame(animatePreviews);
  }
}

// =========================
// Bootstrap Catalog
// =========================
async function init() {
  setActivePage(getPageFromHash(), { scrollTop: false });
  applyLanguage();
  try {
    const [appsRes, resourcesData] = await Promise.all([
      fetch('./data/apps.json'),
      fetch('./data/resources.json')
        .then((r) => (r.ok ? r.json() : []))
        .catch(() => []),
    ]);
    state.apps = await appsRes.json();
    state.resources = Array.isArray(resourcesData) ? resourcesData : [];
    state.featured = state.apps.filter((a) => a.featured).slice(0, 5);
    if (state.featured.length === 0) state.featured = state.apps.slice(0, 5);
    selectFeatured(0);
    renderAllGrids();
    animatePreviews();
  } catch (err) {
    appGrid.innerHTML = `<p class="empty-state">${t('loadError')}</p>`;
  }
}

init();
