// The eight Vibe Coding Club members, as playable "agents". This file is the shared contract between the
// gameplay code (game.js, src/avatar.js, src/skills.js) and the menus (src/ui.js): data only, no three.js.
// Colors are 0xRRGGBB numbers; `look` says how src/avatar.js restyles models/hero.glb for the character.

export const GOAL = 5_000_000; // 500万纽币
export const ROUND_SECONDS = 90;

export const CHARACTERS = [
  {
    id: "hanpengqian",
    name: "韩朋谦",
    title: "大腿臂博士",
    emoji: "🏀",
    quote: "工学院在读博士。爱打篮球，胳膊像大腿一样粗。",
    color: 0xe5483b,
    accent: 0xffb13c,
    look: { armScale: 2.6, bodyScale: 1.12, hat: "Headband", carry: "Basketball" },
    stats: { speed: 8.2, pickup: 1.0 },
    skill: { id: "dunk", name: "暴力灌篮", icon: "🏀", cooldown: 9, desc: "朝最近的 Bug 猛冲，撞飞路上所有 Bug，每只变现 $50k，落地再来一圈冲击波。" },
    passive: { id: "tank", name: "太壮了", desc: "被 Bug 撞到不会被击退，损失减半。" },
  },
  {
    id: "wpz",
    name: "WPZ",
    title: "套娃大师",
    emoji: "🪆",
    quote: "“问问 agent 有什么想法，套个娃[旺柴]”",
    color: 0xf0983a,
    accent: 0xfff1d6,
    look: { armScale: 1, bodyScale: 1, hat: "DogEars", carry: null },
    stats: { speed: 8.6, pickup: 1.0 },
    skill: { id: "subagent", name: "套个娃", icon: "🪆", cooldown: 12, desc: "派出一个自动捡钱的子 Agent，子 Agent 还会再派一个更小的孙 Agent。" },
    passive: { id: "deepnest", name: "再套一层", desc: "每个套娃都比别人多一层。" },
  },
  {
    id: "vivian",
    name: "Vivian",
    title: "画饼大师",
    emoji: "🫓",
    quote: "教育学院。大饼来了：我和技术合伙人，每人都赚到 500 万纽币。",
    color: 0xff6fa3,
    accent: 0xffe08a,
    look: { armScale: 1, bodyScale: 1, hat: "Beret", carry: "Brush" },
    stats: { speed: 8.6, pickup: 1.15 },
    skill: { id: "bigpie", name: "画个大饼", icon: "🫓", cooldown: 11, desc: "天上升起一张大饼，4 秒内全场的钱和套娃都朝你飞来。" },
    passive: { id: "dividend", name: "合伙人分红", desc: "每捡 10 枚硬币，合伙人再打给你 $100k。" },
  },
  {
    id: "zjl",
    name: "ZJL",
    title: "To B 土木人",
    emoji: "👷",
    quote: "土木工程，做过海外工程设计。想帮咨询公司搭 Agent 框架，做 To B。",
    color: 0xf2b705,
    accent: 0xff7a1a,
    look: { armScale: 1.2, bodyScale: 1.04, hat: "HardHat", carry: null },
    stats: { speed: 8.3, pickup: 1.0 },
    skill: { id: "contract", name: "To B 签约", icon: "🏗️", cooldown: 12, desc: "原地围起工地 6 秒，Bug 进不来；完工时甲方打款 $300k，每挡住一只 Bug 再加 $60k。" },
    passive: { id: "hardhat", name: "安全帽", desc: "每 15 秒自动挡下一次 Bug 的撞击。" },
  },
  {
    id: "gracie",
    name: "Gracie",
    title: "塔罗驿站主理人",
    emoji: "🔮",
    quote: "Arts and Education 博一。爱好撸猫、玄学，希望早日赚到 500w NZD。",
    color: 0x8b5cf6,
    accent: 0xf7d774,
    look: { armScale: 1, bodyScale: 1, hat: "WitchHat", carry: null },
    stats: { speed: 8.6, pickup: 1.0 },
    skill: { id: "tarot", name: "抽一张塔罗", icon: "🔮", cooldown: 10, desc: "随机一张：太阳（6 秒收入翻倍）、命运之轮（全场 Bug 变金币）、星星（金币雨）、愚者（5 秒无敌加速）。" },
    passive: { id: "cat", name: "撸猫", desc: "一只猫跟着你，自己去叼附近的硬币。" },
  },
  {
    id: "tangyuan",
    name: "汤圆",
    title: "硅基先知",
    emoji: "🛸",
    quote: "支持硅基生物统治全人类，带领人类成功升维，走向广阔宇宙！",
    color: 0xf4f7ff,
    accent: 0x35e0ff,
    look: { armScale: 0.9, bodyScale: 1, round: true, hat: "Halo", carry: null },
    stats: { speed: 8.8, pickup: 1.0 },
    skill: { id: "ascend", name: "升维", icon: "🛸", cooldown: 12, desc: "飞进高维 4.5 秒：无敌、加速、拾取范围翻倍，世界变成霓虹线框。" },
    passive: { id: "silicon", name: "硅基之躯", desc: "连击倍率最低也有 ×1.5。" },
  },
  {
    id: "sx",
    name: "SX",
    title: "新手光环",
    emoji: "🌱",
    quote: "在奥大工学院工作。从没 coding 过，打算试试自己感兴趣的 coding[偷笑]。",
    color: 0x35c46a,
    accent: 0xd8ff7a,
    look: { armScale: 1, bodyScale: 1, hat: "Sprout", carry: null },
    stats: { speed: 8.6, pickup: 1.1 },
    skill: { id: "helloworld", name: "Hello World", icon: "🌱", cooldown: 10, desc: "人生第一行代码！一圈绿光把附近的 Bug 全部变成金币。" },
    passive: { id: "newbie", name: "新手保护", desc: "前 3 次被撞不掉钱；每 6 枚硬币有一枚是 3 倍的金色幸运币。" },
  },
  {
    id: "zz",
    name: "ZZ",
    title: "刚起床的经济学家",
    emoji: "😴",
    quote: "经济系博士生。刚起床。",
    color: 0x3b82f6,
    accent: 0xbfe3ff,
    look: { armScale: 1, bodyScale: 1, hat: "SleepCap", carry: null },
    stats: { speed: 8.6, pickup: 1.0 },
    skill: { id: "compound", name: "复利", icon: "📈", cooldown: 14, desc: "资产立刻增值 15%（至少 $120k）。钱越多越值钱。" },
    passive: { id: "sleepy", name: "刚起床", desc: "开局前 5 秒迷迷糊糊走得慢；睡饱之后全程加速 12%。" },
  },
];

/** The title on the result screen, by how much money the round ended with. */
export function rankTitle(money) {
  if (money >= GOAL * 2) return "硅基飞升 · 千万富翁";
  if (money >= GOAL) return "大饼成真 · 财富自由";
  if (money >= GOAL * 0.6) return "A 轮在望";
  if (money >= GOAL * 0.2) return "天使轮";
  return "还在画饼";
}

/** $1,234,567 → "$1.23M"; small sums as "$50k". */
export function formatMoney(money) {
  const value = Math.max(0, Math.round(money));
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `$${Math.round(value / 1_000)}k`;
  return `$${value}`;
}
