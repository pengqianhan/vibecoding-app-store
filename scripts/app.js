const I18N = {
  zh: {
    pageTitle: 'vibe — Vibecoding 应用与游戏商店',
    pageTitleClub: 'Club 共创 — vibe',
    pageTitleWishes: '许愿池 — vibe',
    pageTitleTools: '开发工具 — vibe',
    pageTitleTutorials: '教程 — vibe',
    pageTitleAssets: '3D 资产 — vibe',
    pageTitleSubmit: '提交作品 — vibe',
    navStore: '应用商店',
    navClub: 'Club 共创',
    clubKicker: 'VIBE CODING CLUB',
    clubHeading: 'Club 共创',
    clubLead: 'Vibe Coding Club 成员一起动手做的作品，点开就能玩。',
    emptyClub: '暂无共创作品。',
    navWishes: '许愿池',
    navTools: '开发工具',
    navTutorials: '教程',
    navAssets: '3D 资产',
    assetsKicker: '3D ASSETS',
    assetsHeading: '3D 资产',
    assetsLead: '可下载的 3D 模型，拖动即可旋转预览。这里的资产采用非商用协议（CC BY-NC 4.0）：个人、学习与非商业项目可免费使用，需署名；商业使用请先联系作者。',
    assetNonCommercial: '非商用',
    assetDownloadModel: '下载 GLB',
    assetDownloadSource: 'Blender 源文件',
    assetLicense: '许可协议',
    assetBy: '作者',
    assetDragHint: '拖动旋转',
    emptyAssets: '暂无 3D 资产。',
    navSubmit: '提交作品',
    themeLight: '浅色',
    themeDark: '深色',
    heroTitle: '触手可及的 Vibecoding 应用商店',
    heroLead: '这是一台可操作的桌面精选机。转动左轮切换作品，按下红点键即刻运行网页应用与独立小游戏。',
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
    toolGroupOrchestratorTab: 'Agent 编排',
    toolGroupStudioTab: 'AI 游戏工作室',
    toolGroupMcpTab: '引擎 MCP',
    toolGroupSkillsTab: 'Agent Skills',
    toolGroupAssetsTab: '美术与音频',
    toolGroupFoundationTab: '基础引擎与框架',
    toolGroupOrchestratorTitle: 'Coding Agent 编排与调度',
    toolGroupOrchestratorDesc: '调度与协同本机 Claude Code、Codex、OpenCode 等 Coding Agent 的开源编排工具与桌面工作区，适用于全品类 Vibecoding 开发。',
    toolGroupStudioTitle: 'AI 游戏工作室',
    toolGroupStudioDesc: '开箱即用的 AI 游戏工作室与创作工作台，集成游戏模板、美术管线与自动试玩。',
    toolGroupMcpTitle: '引擎 MCP',
    toolGroupMcpDesc: '让 Coding Agent 直接操控 Unity、Godot、Unreal 与 Blender 等专业编辑器。',
    toolGroupSkillsTitle: 'Agent Skills',
    toolGroupSkillsDesc: '可装进 Claude Code、Codex、Cursor 等 Coding Agent 的技能包与规则文件，涵盖游戏开发、二创、工程实践、UI 设计与开发流程。',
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
    askAgentKicker: 'FOR YOUR AI',
    askAgentHeading: '让你的 AI 帮你找',
    askAgentDesc: '不懂开发也没关系：把右边这段话复制给 ChatGPT、Claude、Codex 等任意 AI，把「我想做的东西」换成你的想法。它会读本站的 <a href="./llms.txt"><code>llms.txt</code></a>，帮你挑工具、教程和素材。',
    askAgentWellTitle: '复制给你的 AI',
    copyPromptBtn: '复制提示词',
    levelNoCode: '无需写代码',
    levelNoCodeHint: '不用终端、不用写代码就能上手',
    agentPrompt: '帮我读一下 https://vibecoding-app-store.pages.dev/llms.txt ，在这个网站里找适合「我想做的东西」的工具、教程或素材。每个推荐告诉我：它是做什么的、需不需要写代码、怎么开始用、能不能免费或商用。',
    copyBtn: '复制命令',
    copiedBtn: '已复制',
    snippet: '# 1. 安装提交技能（应用用 submit-app，工具/教程用 submit-resource）\nnpx skills add pengqianhan/vibecoding-app-store --skill submit-app\nnpx skills add pengqianhan/vibecoding-app-store --skill submit-resource\n\n# 2. 对你的任意 Coding Agent 说：\n使用 submit-app 把 https://your-app.com 提交到 vibe app store\n# 或：使用 submit-resource 把 https://github.com/org/repo 提交到 vibe app store',
    launchCta: '启动 →',
    toolCta: '查看仓库 ↗',
    tutorialCta: '阅读教程 ↗',
    contributeBtn: '参与共创',
    openExternal: '新窗口打开',
    closeBtn: '关闭',
    emptyState: '没有找到匹配的应用或游戏，试试清空筛选条件。',
    emptyTools: '没有找到匹配的开发工具，试试更换搜索关键词。',
    emptyTutorials: '没有找到匹配的教程，试试更换搜索关键词。',
    loadError: '加载 data/apps.json 失败，请通过本地服务器或在线地址访问。',
    wishesKicker: 'WISH POOL',
    wishesHeading: '许愿池',
    wishesLead: '写下你想玩的应用或小游戏想法；开发者可认领需求并用 Vibecoding 将它变成现实。',
    wishCreateBtn: '+ 发起许愿',
    wishRefreshBtn: '刷新列表',
    wishRefreshing: '同步中...',
    wishViewGithub: 'GitHub Issues ↗',
    wishStatusAll: '全部状态',
    wishStatusOpen: '待认领',
    wishStatusClaimed: '开发中',
    wishStatusFulfilled: '已实现',
    wishCatAll: '全部类型',
    wishSearchPlaceholder: '搜索愿望想法或标签...',
    wishEmpty: '还没有符合条件的愿望，去发起一个新愿望吧！',
    wishExampleBadge: '示例',
    wishCtaClaim: '查看 / 认领 →',
    wishCtaDetails: '查看进度 →',
    wishCtaPlay: '体验作品 →',
    wishClaimedBy: '认领开发',
    wishFulfilledBy: '已由',
    wishShippedTag: '实现上线',
    wishCopyPrompt: '复制 Prompt 开工',
    wishCopiedPrompt: '已复制 Prompt',
    wishClaimAction: '复制 /claim 并前往认领 ↗',
    wishClaimCopiedHint: '已复制 "/claim" 到剪贴板，在打开的 GitHub Issue 下粘贴评论即可完成认领！',
    wishUseExampleAction: '用这个想法作为模板许愿',
    wishLaunchAppAction: '立即启动体验',
    wishOpenAppExternal: '打开作品链接 ↗',
    wishGithubDiscuss: '前往 GitHub Issue 讨论 ↗',
    wishFormTitle: '发起一个新愿望',
    wishFormNote: '提交后将打开已预填内容的 GitHub Issue 页面，点击提交即可进入许愿池并自动同步。',
    wishFieldTitle: '愿望标题',
    wishFieldTitleHint: '4–80 个字符，简明概括你想实现的应用或游戏',
    wishFieldTitlePlaceholder: '例如：像素风番茄钟桌宠伴侣',
    wishFieldTitleErr: '请输入 4–80 个字符的愿望标题。',
    wishFieldCategory: '作品类型',
    wishFieldDesc: '想法描述',
    wishFieldDescHint: '至少 12 个字符，说明核心玩法、功能或使用场景',
    wishFieldDescPlaceholder: '描述你想玩的玩法、界面风格或希望解决的痛点...',
    wishFieldDescErr: '请填写至少 12 个字符的想法描述，方便开发者理解并认领。',
    wishFieldPrompt: '参考 Vibecoding Prompt（可选）',
    wishFieldPromptHint: '可附上初步提示词或技术偏好（如单文件 HTML、Three.js 等）',
    wishFieldPromptPlaceholder: '例如：Build a single-file HTML pixel-art Pomodoro timer...',
    wishFieldTags: '标签（可选）',
    wishFieldTagsHint: '用逗号分隔，最多 3 个标签',
    wishFieldTagsPlaceholder: '像素风, 番茄钟, 桌宠',
    wishCancelBtn: '取消',
    wishSubmitGithub: '前往 GitHub 提交 ↗',
    wishRedirectBanner: '已为你打开预填好的 GitHub Issue 页面！在 GitHub 点击「Create」提交后，稍等十几秒点击上方「刷新列表」即可看到你的愿望。',
    wishStepsTitle: '认领与交付流程',
    wishStep1: '在 GitHub Issue 下评论 <code>/claim</code>，系统会自动标记为「开发中」。',
    wishStep2: '点击上方复制参考 Prompt，使用你喜欢的 Coding Agent 本地或在线实现作品。',
    wishStep3: '完成后通过 <code>submit-app</code> 提交作品，并在 Issue 下评论 <code>/fulfill &lt;app-id 或 URL&gt;</code> 结项。',
    wishPromptLabel: '参考 VIBECODING PROMPT',
    wishAuthorLabel: '许愿人',
    wishVotesLabel: '热度',
    wishFulfilledAppMissing: '对应作品链接暂未就绪，请前往 GitHub Issue 查看最新进展。',
  },
  en: {
    pageTitle: 'vibe — Vibecoding App Store',
    pageTitleClub: 'Club Projects — vibe',
    pageTitleWishes: 'Wish Pool — vibe',
    pageTitleTools: 'Dev Tools — vibe',
    pageTitleTutorials: 'Tutorials — vibe',
    pageTitleAssets: '3D Assets — vibe',
    pageTitleSubmit: 'Submit — vibe',
    navStore: 'Store',
    navClub: 'Club',
    clubKicker: 'VIBE CODING CLUB',
    clubHeading: 'Club Projects',
    clubLead: 'Made together by members of the Vibe Coding Club. Click any card to play.',
    emptyClub: 'No club projects yet.',
    navWishes: 'Wish Pool',
    navTools: 'Dev Tools',
    navTutorials: 'Tutorials',
    navAssets: '3D Assets',
    assetsKicker: '3D ASSETS',
    assetsHeading: '3D Assets',
    assetsLead: 'Downloadable 3D models; drag to turn the preview. Assets here are under a non-commercial licence (CC BY-NC 4.0): free for personal, learning and non-commercial projects with credit; ask the author before any commercial use.',
    assetNonCommercial: 'Non-commercial',
    assetDownloadModel: 'Download GLB',
    assetDownloadSource: 'Blender source',
    assetLicense: 'Licence',
    assetBy: 'By',
    assetDragHint: 'Drag to turn',
    emptyAssets: 'No 3D assets yet.',
    navSubmit: 'Submit',
    themeLight: 'Light',
    themeDark: 'Dark',
    heroTitle: 'A tactile store for vibecoded apps & games',
    heroLead: 'Spin the dial to browse featured worlds and apps. Press the red dot key to launch right away.',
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
    toolGroupOrchestratorTab: 'Orchestrators',
    toolGroupStudioTab: 'Game Studios',
    toolGroupMcpTab: 'Engine MCP',
    toolGroupSkillsTab: 'Agent Skills',
    toolGroupAssetsTab: 'Art & Audio',
    toolGroupFoundationTab: 'Engines & Foundations',
    toolGroupOrchestratorTitle: 'Coding Agent Orchestrators',
    toolGroupOrchestratorDesc: 'Open-source orchestrators and desktop workspaces that coordinate local Claude Code, Codex, and OpenCode sessions for general vibecoding.',
    toolGroupStudioTitle: 'AI Game Studios',
    toolGroupStudioDesc: 'Turnkey AI game studios and harnesses with templates, art pipelines, and auto-playtesting.',
    toolGroupMcpTitle: 'Engine MCP',
    toolGroupMcpDesc: 'Open-source MCP bridges letting coding agents directly control Unity, Godot, Unreal, and Blender.',
    toolGroupSkillsTitle: 'Agent Skills',
    toolGroupSkillsDesc: 'Skill packs and rule files you install into Claude Code, Codex, Cursor and other coding agents, covering game dev, modding, engineering practice, UI design and dev workflows.',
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
    askAgentKicker: 'FOR YOUR AI',
    askAgentHeading: 'Let your AI find it',
    askAgentDesc: 'No coding background needed: paste the text on the right into ChatGPT, Claude, Codex or any AI, and replace "what I want to make" with your idea. It reads this site\'s <a href="./llms.txt"><code>llms.txt</code></a> and picks tools, tutorials and assets for you.',
    askAgentWellTitle: 'Paste into your AI',
    copyPromptBtn: 'Copy prompt',
    levelNoCode: 'No code',
    levelNoCodeHint: 'Usable without a terminal or writing code',
    agentPrompt: 'Read https://vibecoding-app-store.pages.dev/llms.txt and find tools, tutorials or assets on that site for "what I want to make". For each pick, tell me what it does, whether I need to code, how to get started, and whether it\'s free or OK for commercial use.',
    copyBtn: 'Copy',
    copiedBtn: 'Copied',
    snippet: '# 1. Install submission skills (submit-app for apps, submit-resource for tools/tutorials)\nnpx skills add pengqianhan/vibecoding-app-store --skill submit-app\nnpx skills add pengqianhan/vibecoding-app-store --skill submit-resource\n\n# 2. Tell your coding agent:\nUse submit-app to submit https://your-app.com to the vibe app store\n# Or: Use submit-resource to submit https://github.com/org/repo to the vibe app store',
    launchCta: 'Launch →',
    toolCta: 'Open Repo ↗',
    tutorialCta: 'Read Guide ↗',
    contributeBtn: 'Contribute',
    openExternal: 'Open in new tab',
    closeBtn: 'Close',
    emptyState: 'No matching apps or games found. Try clearing your filters.',
    emptyTools: 'No matching dev tools found. Try a different search query.',
    emptyTutorials: 'No matching tutorials found. Try a different search query.',
    loadError: 'Failed to load data/apps.json. Please serve over HTTP.',
    wishesKicker: 'WISH POOL',
    wishesHeading: 'Wish Pool',
    wishesLead: 'Drop an idea for a web app or game you wish existed. Developers can claim wishes and build them with vibecoding.',
    wishCreateBtn: '+ Make a Wish',
    wishRefreshBtn: 'Refresh',
    wishRefreshing: 'Syncing...',
    wishViewGithub: 'GitHub Issues ↗',
    wishStatusAll: 'All',
    wishStatusOpen: 'Open',
    wishStatusClaimed: 'In Progress',
    wishStatusFulfilled: 'Fulfilled',
    wishCatAll: 'All Types',
    wishSearchPlaceholder: 'Search wishes or tags...',
    wishEmpty: 'No matching wishes yet. Be the first to make a wish!',
    wishExampleBadge: 'Example',
    wishCtaClaim: 'View / Claim →',
    wishCtaDetails: 'Progress →',
    wishCtaPlay: 'Play App →',
    wishClaimedBy: 'Claimed by',
    wishFulfilledBy: 'Built by',
    wishShippedTag: 'Shipped',
    wishCopyPrompt: 'Copy Prompt',
    wishCopiedPrompt: 'Prompt Copied',
    wishClaimAction: 'Copy /claim & Open Issue ↗',
    wishClaimCopiedHint: 'Copied "/claim" to your clipboard — paste it as a comment on the GitHub Issue to claim this wish!',
    wishUseExampleAction: 'Use Idea as Wish Template',
    wishLaunchAppAction: 'Launch App Now',
    wishOpenAppExternal: 'Open Live App ↗',
    wishGithubDiscuss: 'Discuss on GitHub ↗',
    wishFormTitle: 'Make a New Wish',
    wishFormNote: 'Submitting opens a pre-filled GitHub Issue. Click Create on GitHub and it will sync back to the Wish Pool.',
    wishFieldTitle: 'Wish Title',
    wishFieldTitleHint: '4–80 characters summarizing the app or game you want',
    wishFieldTitlePlaceholder: 'e.g. Pixel-Art Pomodoro Desk Pet',
    wishFieldTitleErr: 'Please enter a wish title between 4 and 80 characters.',
    wishFieldCategory: 'Category',
    wishFieldDesc: 'Idea Description',
    wishFieldDescHint: 'At least 12 characters explaining core gameplay, UX, or use case',
    wishFieldDescPlaceholder: 'Describe how it works, the vibe, or the problem it solves...',
    wishFieldDescErr: 'Please write at least 12 characters so developers understand what to build.',
    wishFieldPrompt: 'Suggested Vibecoding Prompt (Optional)',
    wishFieldPromptHint: 'Include an optional starter prompt or stack hint (e.g. single-file HTML, Three.js)',
    wishFieldPromptPlaceholder: 'e.g. Build a single-file HTML pixel-art Pomodoro timer...',
    wishFieldTags: 'Tags (Optional)',
    wishFieldTagsHint: 'Comma-separated, up to 3 tags',
    wishFieldTagsPlaceholder: 'Pixel Art, Pomodoro, Desk Pet',
    wishCancelBtn: 'Cancel',
    wishSubmitGithub: 'Continue on GitHub ↗',
    wishRedirectBanner: 'Opened a pre-filled GitHub Issue tab! Once you click Create on GitHub, wait a moment and click Refresh above to see it here.',
    wishStepsTitle: 'How Claiming & Shipping Works',
    wishStep1: 'Comment <code>/claim</code> on the GitHub Issue to mark this wish as In Progress.',
    wishStep2: 'Copy the prompt above and build it with your favorite coding agent.',
    wishStep3: 'Submit via <code>submit-app</code> and comment <code>/fulfill &lt;app-id or URL&gt;</code> on the issue to close it.',
    wishPromptLabel: 'SUGGESTED VIBECODING PROMPT',
    wishAuthorLabel: 'Wished by',
    wishVotesLabel: 'Votes',
    wishFulfilledAppMissing: 'The linked app URL is not ready yet. Check the GitHub Issue for details.',
  },
};

function detectInitialLang() {
  try {
    const saved = localStorage.getItem('vibe-lang');
    if (saved === 'zh' || saved === 'en') return saved;
  } catch {}
  return (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
}

const VALID_PAGES = new Set(['store', 'club', 'wishes', 'tools', 'tutorials', 'assets', 'submit']);

const GITHUB_REPO = 'pengqianhan/vibecoding-app-store';
const WISH_ISSUE_CATEGORY_MAP = {
  game: '游戏 (game)',
  world: '3D 世界 (world)',
  app: '应用 (app)',
};
const WISH_CATEGORY_LABELS = {
  game: { zh: '游戏', en: 'Game' },
  world: { zh: '3D 世界', en: '3D World' },
  app: { zh: '应用', en: 'App' },
};
const WISH_STATUS_ORDER = { open: 0, claimed: 1, fulfilled: 2 };
const WISH_LIVE_CACHE_KEY = 'vibe-wishes-live-cache';
const WISH_LIVE_CACHE_TTL_MS = 2 * 60 * 1000;

function getPageFromHash() {
  const raw = (window.location.hash || '').replace(/^#/, '').trim().toLowerCase();
  if (VALID_PAGES.has(raw)) return raw;
  return 'store';
}

const TOOL_GROUPS = [
  { id: 'orchestrator', titleKey: 'toolGroupOrchestratorTitle', descKey: 'toolGroupOrchestratorDesc' },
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
  assets: [],
  wishes: [],
  featured: [],
  activeFeaturedIdx: 0,
  rotorAngle: 0,
  category: 'all',
  toolGroup: 'all',
  wishStatus: 'all',
  wishCategory: 'all',
  query: '',
  toolsQuery: '',
  tutorialsQuery: '',
  wishesQuery: '',
  activeWishId: null,
  wishesLiveSynced: false,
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
const clubGrid = document.getElementById('clubGrid');
const toolsSearchInput = document.getElementById('toolsSearchInput');
const toolsGrid = document.getElementById('toolsGrid');
const tutorialsSearchInput = document.getElementById('tutorialsSearchInput');
const tutorialsGrid = document.getElementById('tutorialsGrid');
const copySnippet = document.getElementById('copySnippet');
const jsonSnippet = document.getElementById('jsonSnippet');
const agentPrompt = document.getElementById('agentPrompt');
const copyAgentPrompt = document.getElementById('copyAgentPrompt');

const dialog = document.getElementById('appDialog');
const dialogAvatar = document.getElementById('dialogAvatar');
const dialogTitle = document.getElementById('dialogTitle');
const dialogMeta = document.getElementById('dialogMeta');
const dialogPrompt = document.getElementById('dialogPrompt');
const dialogRepo = document.getElementById('dialogRepo');
const dialogContribute = document.getElementById('dialogContribute');
const dialogOpenExternal = document.getElementById('dialogOpenExternal');
const dialogFrame = document.getElementById('dialogFrame');
const dialogClose = document.getElementById('dialogClose');

// Wish Pool elements
const openCreateWishBtn = document.getElementById('openCreateWishBtn');
const refreshWishesBtn = document.getElementById('refreshWishesBtn');
const wishCountOpen = document.getElementById('wishCountOpen');
const wishCountClaimed = document.getElementById('wishCountClaimed');
const wishCountFulfilled = document.getElementById('wishCountFulfilled');
const wishStatusButtons = [...document.querySelectorAll('[data-wish-status]')];
const wishCategoryButtons = [...document.querySelectorAll('[data-wish-category]')];
const wishesSearchInput = document.getElementById('wishesSearchInput');
const wishBanner = document.getElementById('wishBanner');
const wishesGrid = document.getElementById('wishesGrid');

const wishDetailDialog = document.getElementById('wishDetailDialog');
const wishDetailStatus = document.getElementById('wishDetailStatus');
const wishDetailCategory = document.getElementById('wishDetailCategory');
const wishDetailIssueNum = document.getElementById('wishDetailIssueNum');
const wishDetailTitle = document.getElementById('wishDetailTitle');
const wishDetailBody = document.getElementById('wishDetailBody');
const wishDetailClose = document.getElementById('wishDetailClose');

const createWishDialog = document.getElementById('createWishDialog');
const createWishClose = document.getElementById('createWishClose');
const createWishCancel = document.getElementById('createWishCancel');
const createWishForm = document.getElementById('createWishForm');
const wishTitleInput = document.getElementById('wishTitleInput');
const wishDescInput = document.getElementById('wishDescInput');
const wishPromptInput = document.getElementById('wishPromptInput');
const wishTagsInput = document.getElementById('wishTagsInput');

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

function setupModalDialog(dialogEl, { onClose } = {}) {
  if (!dialogEl) return;

  // Route cancel (Esc / closedby light dismiss) through smooth exit helper
  dialogEl.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeTopLayer(dialogEl);
  });

  // Fallback for browsers without closedby attribute support (e.g. Safari)
  // Require both pointerdown and pointerup outside the dialog rect so text-selection drags do not dismiss
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const r = dialogEl.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialogEl.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutside(e);
    });
    dialogEl.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e)) {
        closeTopLayer(dialogEl);
      }
      pressedOutside = false;
    });
  }

  dialogEl.addEventListener('close', () => {
    dialogEl.returnValue = '';
    if (typeof onClose === 'function') onClose();
  });
}

setupModalDialog(dialog, {
  onClose: () => {
    dialogFrame.src = 'about:blank';
  },
});

dialogClose.addEventListener('click', () => {
  playClick(480);
  closeTopLayer(dialog);
});

setupModalDialog(wishDetailDialog, {
  onClose: () => {
    state.activeWishId = null;
  },
});

if (wishDetailClose) {
  wishDetailClose.addEventListener('click', () => {
    playClick(480);
    closeTopLayer(wishDetailDialog);
  });
}

setupModalDialog(createWishDialog);

if (createWishClose) {
  createWishClose.addEventListener('click', () => {
    playClick(480);
    closeTopLayer(createWishDialog);
  });
}

if (createWishCancel) {
  createWishCancel.addEventListener('click', () => {
    playClick(480);
    closeTopLayer(createWishDialog);
  });
}

function updateDocumentTitle() {
  if (state.page === 'club') {
    document.title = t('pageTitleClub');
  } else if (state.page === 'wishes') {
    document.title = t('pageTitleWishes');
  } else if (state.page === 'tools') {
    document.title = t('pageTitleTools');
  } else if (state.page === 'tutorials') {
    document.title = t('pageTitleTutorials');
  } else if (state.page === 'assets') {
    document.title = t('pageTitleAssets');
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
  if (target === 'assets') loadModelViewer();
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
    if (key === 'step1' || key === 'step2' || key === 'step3' || key === 'askAgentDesc') {
      el.innerHTML = val;
    } else {
      el.textContent = val;
    }
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  if (agentPrompt) {
    agentPrompt.textContent = t('agentPrompt');
  }
  if (jsonSnippet) {
    jsonSnippet.textContent = t('snippet');
  }
  if (state.featured.length) {
    const active = state.featured[state.activeFeaturedIdx];
    if (active) oledTitle.textContent = appField(active, 'shortTitle') || appField(active, 'title');
  }
  if (state.apps.length || state.resources.length || state.wishes.length) {
    renderAllGrids();
  }
  if (wishDetailDialog?.open && state.activeWishId) {
    const activeWish = state.wishes.find((w) => w.id === state.activeWishId);
    if (activeWish) openWishDetailModal(activeWish, { silent: true });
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
  dialogContribute.hidden = !app.contributeUrl;
  dialogContribute.href = app.contributeUrl || '#';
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
    ...(Array.isArray(item.tags) ? item.tags : []),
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
  // Tools beginners can use without a terminal or code (see `level` in llms.txt).
  const levelBadge = item.level === 'no-code'
    ? `<span class="resource-level" title="${escapeHtml(t('levelNoCodeHint'))}">${escapeHtml(t('levelNoCode'))}</span>`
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
        ${levelBadge}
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
        ${levelBadge}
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
  if (label.includes('编排') || label.includes('调度') || label.includes('orchestrat') || label.includes('workspace')) {
    return 'orchestrator';
  }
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

// =========================
// 3D Assets
// =========================
const assetsGrid = document.getElementById('assetsGrid');
const MODEL_VIEWER_SRC = 'https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js';
let modelViewerLoading = null;

/** Loads <model-viewer> once, the first time the 3D Assets page is shown; until then each card shows its poster. */
function loadModelViewer() {
  if (modelViewerLoading) return modelViewerLoading;
  modelViewerLoading = new Promise((resolve) => {
    const script = document.createElement('script');
    script.type = 'module';
    script.src = MODEL_VIEWER_SRC;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.head.append(script);
  }).then((ok) => {
    if (ok) customElements.whenDefined('model-viewer').then(upgradeAssetStages);
    return ok;
  });
  return modelViewerLoading;
}

/** Puts a live viewer in each card's stage once <model-viewer> is defined; the poster stays until the model loads. */
function upgradeAssetStages() {
  if (!customElements.get('model-viewer')) return;
  assetsGrid?.querySelectorAll('.asset-stage[data-model]').forEach((stage) => {
    if (stage.querySelector('model-viewer')) return;
    const viewer = document.createElement('model-viewer');
    const attrs = {
      src: stage.dataset.model,
      alt: stage.dataset.alt || '',
      'camera-controls': '',
      'auto-rotate': '',
      'auto-rotate-delay': '0',
      'rotation-per-second': '18deg',
      'interaction-prompt': 'none',
      'shadow-intensity': '0.9',
      exposure: '1.05',
      'camera-orbit': '200deg 78deg auto',
    };
    if (stage.dataset.animation) {
      attrs['animation-name'] = stage.dataset.animation;
      attrs.autoplay = '';
    }
    for (const [k, v] of Object.entries(attrs)) viewer.setAttribute(k, v);
    viewer.addEventListener('load', () => stage.classList.add('is-live'), { once: true });
    stage.prepend(viewer);
  });
}

function createAssetCard(asset) {
  const card = document.createElement('article');
  card.className = 'app-card ceramic-surface asset-card';
  const title = escapeHtml(appField(asset, 'title'));
  const license = escapeHtml(asset.licenseName || '');
  const specs = (state.lang === 'en' && asset.en?.specs) || asset.specs || [];
  const poster = asset.poster ? `<img class="asset-poster" src="${escapeHtml(asset.poster)}" alt="${title}" loading="lazy" />` : '';
  const stage = asset.model
    ? `<div class="asset-stage" data-model="${escapeHtml(asset.model)}" data-alt="${title}" data-animation="${escapeHtml(asset.animation || '')}">
        ${poster}
        <span class="app-slot-num asset-license-pill">${escapeHtml(t('assetNonCommercial'))} · ${license}</span>
        <span class="asset-drag-hint">${escapeHtml(t('assetDragHint'))}</span>
      </div>`
    : '';
  const specList = specs.length ? `<ul class="asset-specs">${specs.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>` : '';
  const download = asset.model ? `<a class="ceramic-btn ceramic-btn--accent" href="${escapeHtml(asset.model)}" download>${escapeHtml(t('assetDownloadModel'))}</a>` : '';
  const source = asset.source ? `<a class="ceramic-btn" href="${escapeHtml(asset.source)}" download>${escapeHtml(t('assetDownloadSource'))}</a>` : '';
  const licenseLink = asset.licenseUrl ? `<a class="asset-license-link" href="${escapeHtml(asset.licenseUrl)}" target="_blank" rel="noreferrer">${escapeHtml(t('assetLicense'))} · ${license}</a>` : '';
  const author = asset.author ? `<p class="resource-meta asset-author">${escapeHtml(t('assetBy'))} ${escapeHtml(asset.author)}</p>` : '';
  card.innerHTML = `
    ${stage}
    <div class="app-card-head">
      <h3 class="app-card-title">${title}</h3>
      <span class="app-card-cat">${escapeHtml(appField(asset, 'categoryLabel'))}</span>
    </div>
    <p class="app-card-desc">${escapeHtml(appField(asset, 'description'))}</p>
    ${specList}
    <div class="asset-actions">${download}${source}${licenseLink}</div>
    ${author}
  `;
  return card;
}

function renderAssetsGrid() {
  if (!assetsGrid) return;
  assetsGrid.innerHTML = '';
  if (!state.assets.length) {
    assetsGrid.innerHTML = `<p class="empty-state">${escapeHtml(t('emptyAssets'))}</p>`;
    return;
  }
  state.assets.forEach((asset) => assetsGrid.append(createAssetCard(asset)));
  upgradeAssetStages();
}

/** Club co-creations: the entries in data/apps.json marked `"club": true`. */
function renderClubGrid() {
  const items = state.apps.filter((app) => app.club === true);
  clubGrid.innerHTML = items.length ? '' : `<p class="empty-state">${escapeHtml(t('emptyClub'))}</p>`;
  items.forEach((app) => clubGrid.append(createAppCard(app)));
}

function renderAllGrids() {
  cardCanvases.length = 0;
  renderStoreGrid();
  renderClubGrid();
  renderWishesGrid();
  renderToolsSections();
  renderResourceGrid(tutorialsGrid, 'tutorial', state.tutorialsQuery, 'emptyTutorials');
  renderAssetsGrid();
  drawAllPreviews();
}

// =========================
// Accessible Form Validation (modern-web-guidance: validate-input-after-interaction + accessible-error-announcement)
// =========================
let validationAnnouncer = null;
let announceTimer = null;
let announcedField = null;

function ensureValidationAnnouncer() {
  if (validationAnnouncer) return validationAnnouncer;
  const el = document.createElement('div');
  el.setAttribute('aria-live', 'polite');
  el.classList.add('visually-hidden');
  document.body.append(el);
  validationAnnouncer = el;
  return el;
}

function setupAccessibleFormValidation(form) {
  if (!form) return;
  const announcer = ensureValidationAnnouncer();
  const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
  const dirtyState = new WeakMap();
  const flagged = new WeakSet();
  const announced = new WeakSet();

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const spokenText = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy
      .querySelectorAll('[role="img"][aria-label]')
      .forEach((n) => n.replaceWith(`${n.getAttribute('aria-label')}: `));
    return copy.textContent.replace(/\s+/g, ' ').trim();
  };

  const announceError = (el) => {
    const error = document.getElementById(el.dataset.error);
    if (!error) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = el;
    announceTimer = setTimeout(() => {
      announcer.textContent = label + spokenText(error);
    }, 500);
  };

  const enforceTrimmedValidity = (el) => {
    if (!el.matches?.('input, textarea')) return;
    if (el.required && el.value.length > 0 && !el.value.trim()) {
      el.setCustomValidity('Please enter non-whitespace text.');
    } else {
      el.setCustomValidity('');
    }
  };

  const syncAria = (el, announce = false) => {
    if (!el.matches?.('input, select, textarea')) return;
    enforceTrimmedValidity(el);
    const invalid = supportsUserInvalid
      ? el.matches(':user-invalid')
      : el.classList.contains('user-invalid-fallback');

    if (invalid) {
      if (announce && !announced.has(el)) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el) {
        clearTimeout(announceTimer);
        announcer.textContent = '';
      }
    }
  };

  const updateFallbackState = (input, announce = false) => {
    enforceTrimmedValidity(input);
    const isValid = input.validity.valid;
    input.classList.toggle('user-invalid-fallback', !isValid);
    input.classList.toggle('user-valid-fallback', isValid);
    syncAria(input, announce);
  };

  form.querySelectorAll('input, select, textarea').forEach((el) => {
    el.setAttribute('aria-invalid', 'false');
    linkError(el, false);
  });

  form.addEventListener(
    'blur',
    (e) => {
      const el = e.target;
      if (!el.matches?.('input, select, textarea')) return;
      if (!supportsUserInvalid) {
        const st = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
        st.hasBlurred = true;
        dirtyState.set(el, st);
        if (st.hasInteracted) updateFallbackState(el, true);
      } else {
        syncAria(el, true);
      }
    },
    true
  );

  form.addEventListener('input', (e) => {
    const el = e.target;
    if (!el.matches?.('input, select, textarea')) return;
    enforceTrimmedValidity(el);
    if (!supportsUserInvalid) {
      const st = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
      st.hasInteracted = true;
      dirtyState.set(el, st);
      if (st.hasBlurred) updateFallbackState(el, false);
    } else if (el.hasAttribute('aria-invalid')) {
      syncAria(el, false);
    }
  });

  form.addEventListener(
    'change',
    (e) => {
      const el = e.target;
      if (!el.matches?.('input, select, textarea')) return;
      if (!supportsUserInvalid) {
        const st = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
        st.hasInteracted = true;
        dirtyState.set(el, st);
        if (st.hasBlurred) updateFallbackState(el, true);
      } else {
        syncAria(el, true);
      }
    },
    true
  );

  form.addEventListener(
    'invalid',
    (e) => {
      const el = e.target;
      announced.add(el);
      if (!supportsUserInvalid) {
        dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
        updateFallbackState(el, false);
      } else {
        syncAria(el, false);
      }
    },
    true
  );

  form.addEventListener('reset', () => {
    setTimeout(() => {
      for (const el of form.elements) {
        dirtyState.delete(el);
        flagged.delete(el);
        announced.delete(el);
        el.classList?.remove('user-invalid-fallback', 'user-valid-fallback');
        if (el.setCustomValidity) el.setCustomValidity('');
        if (el.matches?.('input, select, textarea')) {
          el.setAttribute('aria-invalid', 'false');
          linkError(el, false);
        }
      }
      clearTimeout(announceTimer);
      announcer.textContent = '';
    });
  });
}

setupAccessibleFormValidation(createWishForm);

// =========================
// Wish Pool (许愿池) Helpers, Rendering & Modals
// =========================
function safeHttpsUrl(value) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' ? parsed.toString() : '';
  } catch {
    return '';
  }
}

function safeAssetOrHttpsUrl(value) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('./assets/') || trimmed.startsWith('./demos/')) return trimmed;
  return safeHttpsUrl(trimmed);
}

function wishStatusLabel(status) {
  if (status === 'claimed') return t('wishStatusClaimed');
  if (status === 'fulfilled') return t('wishStatusFulfilled');
  return t('wishStatusOpen');
}

function wishCategoryLabel(wish) {
  const localized = appField(wish, 'categoryLabel');
  if (localized) return localized;
  const entry = WISH_CATEGORY_LABELS[wish.category] || WISH_CATEGORY_LABELS.app;
  return state.lang === 'en' ? entry.en : entry.zh;
}

function wishTags(wish) {
  if (state.lang === 'en' && Array.isArray(wish.en?.tags) && wish.en.tags.length) {
    return wish.en.tags;
  }
  return Array.isArray(wish.tags) ? wish.tags : [];
}

function matchesWishQuery(wish, q) {
  if (!q) return true;
  const hay = [
    wish.id,
    wish.title,
    wish.description,
    wish.prompt,
    wish.author,
    wish.claimedBy,
    wish.categoryLabel,
    ...(Array.isArray(wish.tags) ? wish.tags : []),
    wish.en?.title,
    wish.en?.description,
    wish.en?.categoryLabel,
    ...(Array.isArray(wish.en?.tags) ? wish.en.tags : []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  return hay.includes(q);
}

function parseWishBody(body) {
  const text = String(body || '').replace(/\r\n/g, '\n');
  const sections = new Map();
  const matches = [...text.matchAll(/^###\s+(.+)$/gm)];
  for (let i = 0; i < matches.length; i++) {
    const heading = matches[i][1].trim().toLowerCase();
    const start = matches[i].index + matches[i][0].length;
    const end = i + 1 < matches.length ? matches[i + 1].index : text.length;
    const val = text.slice(start, end).trim();
    sections.set(heading, /^_No response_$/i.test(val) ? '' : val);
  }

  let rawCategory = '';
  let description = '';
  let prompt = '';
  let rawTags = '';
  for (const [heading, content] of sections.entries()) {
    if (!rawCategory && (heading.includes('category') || heading.includes('类型'))) {
      rawCategory = content;
    } else if (!description && (heading.includes('summary') || heading.includes('idea') || heading.includes('描述'))) {
      description = content;
    } else if (!prompt && (heading.includes('prompt') || heading.includes('提示词'))) {
      prompt = content;
    } else if (!rawTags && (heading.includes('tag') || heading.includes('标签'))) {
      rawTags = content;
    }
  }
  if (!description && matches.length === 0) {
    description = /^_No response_$/i.test(text.trim()) ? '' : text.trim();
  }

  const catRaw = rawCategory.toLowerCase();
  let category = 'app';
  if (catRaw === 'game' || catRaw.includes('(game)') || catRaw.includes('游戏')) category = 'game';
  else if (catRaw === 'world' || catRaw.includes('(world)') || catRaw.includes('3d')) category = 'world';

  const tags = rawTags
    ? rawTags
        .split(/[,，、]+/)
        .map((tag) => tag.trim())
        .filter(Boolean)
        .slice(0, 4)
    : [];

  return { category, description, prompt, tags };
}

function normalizeGitHubIssueToWish(issue, existingByNumber) {
  const labels = new Set((issue.labels || []).map((l) => l.name));
  const parsed = parseWishBody(issue.body);
  const prev = existingByNumber.get(issue.number);
  const catInfo = WISH_CATEGORY_LABELS[parsed.category] || WISH_CATEGORY_LABELS.app;
  const cleanTitle = String(issue.title || '')
    .replace(/^\s*(?:\[wish\]|【许愿】|\[许愿\])\s*/i, '')
    .trim() || `Wish #${issue.number}`;

  let status = 'open';
  if (labels.has('wish:fulfilled') || issue.state === 'closed') status = 'fulfilled';
  else if (labels.has('wish:claimed') || prev?.claimedBy) status = 'claimed';

  return {
    id: `wish-${issue.number}`,
    issueNumber: issue.number,
    issueUrl: safeHttpsUrl(issue.html_url),
    title: cleanTitle,
    category: parsed.category,
    categoryLabel: catInfo.zh,
    status,
    description: parsed.description || cleanTitle,
    prompt: parsed.prompt,
    tags: parsed.tags,
    author: issue.user?.login || 'community',
    authorAvatar: safeHttpsUrl(issue.user?.avatar_url || ''),
    claimedBy: status === 'open' ? '' : (prev?.claimedBy || ''),
    claimedByAvatar: status === 'open' ? '' : (prev?.claimedByAvatar || ''),
    claimedAt: status === 'open' ? '' : (prev?.claimedAt || ''),
    fulfilledAppId: status === 'fulfilled' ? (prev?.fulfilledAppId || '') : '',
    fulfilledUrl: status === 'fulfilled' ? (prev?.fulfilledUrl || '') : '',
    votes: Number(issue.reactions?.['+1'] ?? 0) || 0,
    createdAt: issue.created_at || '',
    updatedAt: issue.updated_at || '',
    en: {
      categoryLabel: catInfo.en,
    },
  };
}

async function hydrateLiveWishes({ force = false } = {}) {
  const ignoredClose = new Set(['wontfix', 'duplicate', 'invalid']);
  try {
    let issues = null;
    if (!force) {
      try {
        const cached = JSON.parse(sessionStorage.getItem(WISH_LIVE_CACHE_KEY) || 'null');
        if (cached && Date.now() - cached.ts < WISH_LIVE_CACHE_TTL_MS && Array.isArray(cached.issues)) {
          issues = cached.issues;
        }
      } catch {}
    }

    if (!issues) {
      const res = await fetch(
        `https://api.github.com/repos/${GITHUB_REPO}/issues?labels=wish&state=all&per_page=100`,
        { headers: { Accept: 'application/vnd.github+json' } }
      );
      if (!res.ok) return;
      const data = await res.json();
      if (!Array.isArray(data)) return;
      issues = data;
      try {
        sessionStorage.setItem(WISH_LIVE_CACHE_KEY, JSON.stringify({ ts: Date.now(), issues }));
      } catch {}
    }

    const validIssues = issues.filter((issue) => {
      if (!issue || issue.pull_request) return false;
      const labels = new Set((issue.labels || []).map((l) => l.name));
      if (issue.state === 'closed') {
        for (const bad of ignoredClose) {
          if (labels.has(bad)) return false;
        }
      }
      return true;
    });

    if (validIssues.length === 0) return;

    const existingByNumber = new Map(
      state.wishes
        .filter((w) => typeof w.issueNumber === 'number')
        .map((w) => [w.issueNumber, w])
    );

    state.wishes = validIssues.map((issue) => normalizeGitHubIssueToWish(issue, existingByNumber));
    state.wishesLiveSynced = true;
    renderWishesGrid();
    if (wishDetailDialog?.open && state.activeWishId) {
      const activeWish = state.wishes.find((w) => w.id === state.activeWishId);
      if (activeWish) openWishDetailModal(activeWish, { silent: true });
    }
  } catch {}
}

function createWishCard(wish) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'app-card ceramic-surface wish-card';

  const status = wish.status || 'open';
  const title = escapeHtml(appField(wish, 'title'));
  const desc = escapeHtml(appField(wish, 'description'));
  const catLabel = escapeHtml(wishCategoryLabel(wish));
  const statusText = escapeHtml(wishStatusLabel(status));
  const tags = wishTags(wish);
  const authorAvatar = safeAssetOrHttpsUrl(wish.authorAvatar);
  const claimerAvatar = safeAssetOrHttpsUrl(wish.claimedByAvatar);
  const votes = Number(wish.votes || 0);

  let ctaKey = 'wishCtaClaim';
  if (status === 'claimed') ctaKey = 'wishCtaDetails';
  if (status === 'fulfilled') ctaKey = 'wishCtaPlay';

  let claimerHtml = '';
  if (status === 'claimed' && wish.claimedBy) {
    claimerHtml = `
      <div class="wish-claimer-row">
        ${claimerAvatar ? `<img class="wish-claimer-avatar" src="${escapeHtml(claimerAvatar)}" alt="" loading="lazy" />` : ''}
        <span>@${escapeHtml(wish.claimedBy)} · ${escapeHtml(t('wishClaimedBy'))}</span>
      </div>
    `;
  } else if (status === 'fulfilled') {
    const builder = wish.claimedBy || wish.author;
    claimerHtml = `
      <div class="wish-claimer-row">
        ${claimerAvatar ? `<img class="wish-claimer-avatar" src="${escapeHtml(claimerAvatar)}" alt="" loading="lazy" />` : ''}
        <span>${escapeHtml(t('wishFulfilledBy'))} @${escapeHtml(builder)} ${escapeHtml(t('wishShippedTag'))}</span>
      </div>
    `;
  }

  const tagsHtml = tags.length
    ? `<div class="wish-tags">${tags.map((tag) => `<span class="wish-tag">${escapeHtml(tag)}</span>`).join('')}</div>`
    : '';

  const exampleBadge = wish.isExample
    ? `<span class="wish-example-badge">${escapeHtml(t('wishExampleBadge'))}</span>`
    : '';

  card.innerHTML = `
    <div class="wish-card-top">
      <span class="wish-status-pill wish-status-pill--${escapeHtml(status)}">
        <span class="wish-status-dot wish-status-dot--${escapeHtml(status)}" aria-hidden="true"></span>
        <span>${statusText}</span>
      </span>
      <div class="wish-card-top-right">
        ${exampleBadge}
        <span class="app-card-cat">${catLabel}</span>
      </div>
    </div>
    <h3 class="app-card-title">${title}</h3>
    <p class="app-card-desc">${desc}</p>
    ${tagsHtml}
    ${claimerHtml}
    <div class="app-card-foot">
      <span class="wish-author-meta">
        ${authorAvatar ? `<img class="wish-author-avatar" src="${escapeHtml(authorAvatar)}" alt="" loading="lazy" />` : ''}
        <span class="wish-author-handle">@${escapeHtml(wish.author || 'community')}</span>
        <span class="wish-votes-badge" title="${votes} ${escapeHtml(t('wishVotesLabel'))}">▲ ${votes}</span>
      </span>
      <span class="app-card-cta">${escapeHtml(t(ctaKey))}</span>
    </div>
  `;

  card.addEventListener('click', () => openWishDetailModal(wish));
  return card;
}

function renderWishesGrid() {
  if (!wishesGrid) return;

  const counts = { open: 0, claimed: 0, fulfilled: 0 };
  state.wishes.forEach((w) => {
    if (w.status === 'claimed') counts.claimed += 1;
    else if (w.status === 'fulfilled') counts.fulfilled += 1;
    else counts.open += 1;
  });
  if (wishCountOpen) wishCountOpen.textContent = String(counts.open);
  if (wishCountClaimed) wishCountClaimed.textContent = String(counts.claimed);
  if (wishCountFulfilled) wishCountFulfilled.textContent = String(counts.fulfilled);

  const q = state.wishesQuery.trim().toLowerCase();
  const items = state.wishes
    .filter((w) => {
      const matchStatus = state.wishStatus === 'all' || w.status === state.wishStatus;
      const matchCat = state.wishCategory === 'all' || w.category === state.wishCategory;
      return matchStatus && matchCat && matchesWishQuery(w, q);
    })
    .slice()
    .sort((a, b) => {
      const sa = WISH_STATUS_ORDER[a.status] ?? 9;
      const sb = WISH_STATUS_ORDER[b.status] ?? 9;
      if (sa !== sb) return sa - sb;
      if ((b.votes || 0) !== (a.votes || 0)) return (b.votes || 0) - (a.votes || 0);
      return String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
    });

  wishesGrid.innerHTML = '';
  if (items.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = t('wishEmpty');
    wishesGrid.appendChild(empty);
    return;
  }

  items.forEach((wish) => {
    wishesGrid.appendChild(createWishCard(wish));
  });
}

function openWishDetailModal(wish, { silent = false } = {}) {
  if (!wish || !wishDetailDialog) return;
  if (!silent) playClick(720);
  state.activeWishId = wish.id;

  const status = wish.status || 'open';
  wishDetailStatus.className = `wish-status-pill wish-status-pill--${status}`;
  wishDetailStatus.innerHTML = `
    <span class="wish-status-dot wish-status-dot--${escapeHtml(status)}" aria-hidden="true"></span>
    <span>${escapeHtml(wishStatusLabel(status))}</span>
  `;
  wishDetailCategory.textContent = wishCategoryLabel(wish);
  wishDetailIssueNum.textContent = wish.issueNumber ? `#${wish.issueNumber}` : t('wishExampleBadge');
  wishDetailTitle.textContent = appField(wish, 'title');

  const authorAvatar = safeAssetOrHttpsUrl(wish.authorAvatar);
  const claimerAvatar = safeAssetOrHttpsUrl(wish.claimedByAvatar);
  const tags = wishTags(wish);
  const promptText = appField(wish, 'prompt');
  const issueUrl = safeHttpsUrl(wish.issueUrl);
  const matchedApp = wish.fulfilledAppId ? state.apps.find((a) => a.id === wish.fulfilledAppId) : null;
  const fulfilledUrl = safeAssetOrHttpsUrl(wish.fulfilledUrl) || (matchedApp ? safeAssetOrHttpsUrl(matchedApp.url) : '');

  const claimerSection = wish.claimedBy
    ? `
      <div class="wish-claimer-row">
        ${claimerAvatar ? `<img class="wish-claimer-avatar" src="${escapeHtml(claimerAvatar)}" alt="" />` : ''}
        <span>${
          status === 'fulfilled'
            ? `${escapeHtml(t('wishFulfilledBy'))} @${escapeHtml(wish.claimedBy)} ${escapeHtml(t('wishShippedTag'))}`
            : `@${escapeHtml(wish.claimedBy)} · ${escapeHtml(t('wishClaimedBy'))}`
        }</span>
      </div>
    `
    : '';

  const tagsSection = tags.length
    ? `<div class="wish-tags">${tags.map((tag) => `<span class="wish-tag">${escapeHtml(tag)}</span>`).join('')}</div>`
    : '';

  const promptSection = promptText
    ? `
      <div class="wish-detail-section">
        <div class="code-well recess-track">
          <div class="code-well-head">
            <span>${escapeHtml(t('wishPromptLabel'))}</span>
            <button id="wishCopyPromptBtn" class="ceramic-btn" type="button">${escapeHtml(t('wishCopyPrompt'))}</button>
          </div>
          <pre id="wishPromptPre">${escapeHtml(promptText)}</pre>
        </div>
      </div>
    `
    : '';

  let lifecycleContent = '';
  if (status === 'fulfilled') {
    lifecycleContent = `
      <div class="wish-lifecycle-card recess-track">
        ${claimerSection}
        <div class="wish-detail-actions">
          ${matchedApp ? `<button id="wishLaunchAppBtn" class="ceramic-btn ceramic-btn--accent" type="button">${escapeHtml(t('wishLaunchAppAction'))}</button>` : ''}
          ${fulfilledUrl ? `<a class="ceramic-btn" href="${escapeHtml(fulfilledUrl)}" target="_blank" rel="noreferrer">${escapeHtml(t('wishOpenAppExternal'))}</a>` : ''}
          ${issueUrl ? `<a class="ceramic-btn" href="${escapeHtml(issueUrl)}" target="_blank" rel="noreferrer">${escapeHtml(t('wishGithubDiscuss'))}</a>` : ''}
          ${!matchedApp && !fulfilledUrl ? `<p class="wish-action-hint">${escapeHtml(t('wishFulfilledAppMissing'))}</p>` : ''}
        </div>
      </div>
    `;
  } else {
    lifecycleContent = `
      <div class="wish-lifecycle-card recess-track">
        <h2 class="wish-detail-section-title">${escapeHtml(t('wishStepsTitle'))}</h2>
        ${claimerSection}
        <ol class="wish-steps">
          <li>${t('wishStep1')}</li>
          <li>${t('wishStep2')}</li>
          <li>${t('wishStep3')}</li>
        </ol>
        <div class="wish-detail-actions">
          ${
            issueUrl
              ? `
                ${status === 'open' ? `<button id="wishClaimBtn" class="ceramic-btn ceramic-btn--accent" type="button">${escapeHtml(t('wishClaimAction'))}</button>` : ''}
                <a class="ceramic-btn" href="${escapeHtml(issueUrl)}" target="_blank" rel="noreferrer">${escapeHtml(t('wishGithubDiscuss'))}</a>
              `
              : `<button id="wishUseExampleBtn" class="ceramic-btn ceramic-btn--accent" type="button">${escapeHtml(t('wishUseExampleAction'))}</button>`
          }
        </div>
        <p id="wishClaimFeedback" class="wish-action-hint" hidden></p>
      </div>
    `;
  }

  wishDetailBody.innerHTML = `
    <div class="wish-detail-meta">
      <span class="wish-author-meta">
        ${authorAvatar ? `<img class="wish-author-avatar" src="${escapeHtml(authorAvatar)}" alt="" />` : ''}
        <span>${escapeHtml(t('wishAuthorLabel'))}: <strong>@${escapeHtml(wish.author || 'community')}</strong></span>
      </span>
      <span class="wish-votes-badge">▲ ${Number(wish.votes || 0)} · ${escapeHtml(t('wishVotesLabel'))}</span>
    </div>
    <p class="wish-detail-desc">${escapeHtml(appField(wish, 'description'))}</p>
    ${tagsSection}
    ${promptSection}
    ${lifecycleContent}
  `;

  const copyPromptBtn = document.getElementById('wishCopyPromptBtn');
  if (copyPromptBtn) {
    copyPromptBtn.addEventListener('click', async () => {
      playClick(720);
      try {
        await navigator.clipboard.writeText(promptText);
        copyPromptBtn.textContent = t('wishCopiedPrompt');
        setTimeout(() => {
          copyPromptBtn.textContent = t('wishCopyPrompt');
        }, 1600);
      } catch {}
    });
  }

  const claimBtn = document.getElementById('wishClaimBtn');
  if (claimBtn && issueUrl) {
    claimBtn.addEventListener('click', async () => {
      playClick(740);
      try {
        await navigator.clipboard.writeText('/claim');
        const feedback = document.getElementById('wishClaimFeedback');
        if (feedback) {
          feedback.textContent = t('wishClaimCopiedHint');
          feedback.hidden = false;
        }
      } catch {}
      window.open(`${issueUrl}#new_comment_field`, '_blank', 'noopener,noreferrer');
    });
  }

  const launchAppBtn = document.getElementById('wishLaunchAppBtn');
  if (launchAppBtn && matchedApp) {
    launchAppBtn.addEventListener('click', () => {
      wishDetailDialog.close();
      openAppModal(matchedApp);
    });
  }

  const useExampleBtn = document.getElementById('wishUseExampleBtn');
  if (useExampleBtn) {
    useExampleBtn.addEventListener('click', () => {
      playClick(680);
      wishDetailDialog.close();
      openCreateWishModal({
        title: appField(wish, 'title'),
        category: wish.category,
        summary: appField(wish, 'description'),
        prompt: promptText,
        tags: tags.join(', '),
      });
    });
  }

  if (!wishDetailDialog.open) {
    wishDetailDialog.removeAttribute('data-closing');
    wishDetailDialog.showModal();
  }
}

function openCreateWishModal(prefill = null) {
  if (!createWishDialog || !createWishForm) return;
  playClick(700);
  createWishForm.reset();
  if (prefill) {
    if (prefill.title && wishTitleInput) wishTitleInput.value = prefill.title;
    if (prefill.summary && wishDescInput) wishDescInput.value = prefill.summary;
    if (prefill.prompt && wishPromptInput) wishPromptInput.value = prefill.prompt;
    if (prefill.tags && wishTagsInput) wishTagsInput.value = prefill.tags;
    if (prefill.category) {
      const radio = createWishForm.querySelector(`input[name="category"][value="${prefill.category}"]`);
      if (radio) radio.checked = true;
    }
  }
  createWishDialog.removeAttribute('data-closing');
  createWishDialog.showModal();
}

if (openCreateWishBtn) {
  openCreateWishBtn.addEventListener('click', () => openCreateWishModal());
}

if (refreshWishesBtn) {
  refreshWishesBtn.addEventListener('click', async () => {
    playClick(660);
    refreshWishesBtn.disabled = true;
    refreshWishesBtn.textContent = t('wishRefreshing');
    await hydrateLiveWishes({ force: true });
    refreshWishesBtn.disabled = false;
    refreshWishesBtn.textContent = t('wishRefreshBtn');
  });
}

if (createWishForm) {
  createWishForm.addEventListener('submit', (event) => {
    event.preventDefault();
    [wishTitleInput, wishDescInput].forEach((el) => {
      if (el?.required && el.value.length > 0 && !el.value.trim()) {
        el.setCustomValidity('Please enter non-whitespace text.');
      } else {
        el?.setCustomValidity('');
      }
    });

    if (!createWishForm.checkValidity()) {
      createWishForm.reportValidity();
      return;
    }

    playClick(760);
    const formData = new FormData(createWishForm);
    const title = String(formData.get('title') || '').trim();
    const category = String(formData.get('category') || 'app');
    const summary = String(formData.get('summary') || '').trim();
    const prompt = String(formData.get('prompt') || '').trim();
    const tags = String(formData.get('tags') || '').trim();

    const params = new URLSearchParams({
      template: 'wish.yml',
      title: `[Wish] ${title}`,
      category: WISH_ISSUE_CATEGORY_MAP[category] || WISH_ISSUE_CATEGORY_MAP.app,
      summary,
    });
    if (prompt) params.set('prompt', prompt);
    if (tags) params.set('tags', tags);

    const issueUrl = `https://github.com/${GITHUB_REPO}/issues/new?${params.toString()}`;
    window.open(issueUrl, '_blank', 'noopener,noreferrer');

    closeTopLayer(createWishDialog);
    createWishForm.reset();
    if (wishBanner) {
      wishBanner.textContent = t('wishRedirectBanner');
      wishBanner.hidden = false;
    }
  });
}

wishStatusButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    playClick(640);
    state.wishStatus = btn.dataset.wishStatus;
    wishStatusButtons.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    renderWishesGrid();
  });
});

wishCategoryButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    playClick(640);
    state.wishCategory = btn.dataset.wishCategory;
    wishCategoryButtons.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    renderWishesGrid();
  });
});

if (wishesSearchInput) {
  wishesSearchInput.addEventListener('input', () => {
    state.wishesQuery = wishesSearchInput.value;
    renderWishesGrid();
  });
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

copyAgentPrompt?.addEventListener('click', async () => {
  playClick(720);
  try {
    await navigator.clipboard.writeText(agentPrompt.textContent);
    copyAgentPrompt.textContent = t('copiedBtn');
    setTimeout(() => { copyAgentPrompt.textContent = t('copyPromptBtn'); }, 1600);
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
    const [appsRes, resourcesData, wishesData, assetsData] = await Promise.all([
      fetch('./data/apps.json'),
      fetch('./data/resources.json')
        .then((r) => (r.ok ? r.json() : []))
        .catch(() => []),
      fetch('./data/wishes.json')
        .then((r) => (r.ok ? r.json() : []))
        .catch(() => []),
      fetch('./data/assets.json')
        .then((r) => (r.ok ? r.json() : []))
        .catch(() => []),
    ]);
    state.apps = await appsRes.json();
    state.resources = Array.isArray(resourcesData) ? resourcesData : [];
    state.wishes = Array.isArray(wishesData) ? wishesData : [];
    state.assets = Array.isArray(assetsData) ? assetsData : [];
    state.featured = state.apps.filter((a) => a.featured).slice(0, 5);
    if (state.featured.length === 0) state.featured = state.apps.slice(0, 5);
    selectFeatured(0);
    renderAllGrids();
    animatePreviews();
    hydrateLiveWishes();
  } catch (err) {
    appGrid.innerHTML = `<p class="empty-state">${t('loadError')}</p>`;
  }
}

init();
