// Menus, HUD, toasts, popups, countdown and result screen for 《大饼成真》. DOM only, no three.js.
// The game drives it through createUI(); see the contract at the top of the project brief.
import { CHARACTERS, GOAL, formatMoney, rankTitle } from "./characters.js";
import { audio } from "./audio.js";

const BOARD_KEY = "vcc-pie-board-v1";
const BEST_KEY = "vcc-pie-best-v1";
const LAST_KEY = "vcc-pie-last-char";
const BOARD_KEEP = 20;
const BOARD_SHOW = 8;

const LINES = {
  hanpengqian: {
    win: "500 万？也就一个暴扣的事。胳膊粗，钱包现在也粗了。",
    lose: "这球没进，但胳膊依旧比大腿粗。博士和 500 万，总有一个先到。",
  },
  wpz: {
    win: "套娃套出了 500 万。下一步：问问 agent，这 500 万有什么想法 🐶",
    lose: "再套一层，饼就熟了。先问问 agent 有什么想法 🐶",
  },
  vivian: {
    win: "饼，真的成了！技术合伙人，你那份 500 万也已经到账。",
    lose: "饼已经画好了，只差进烤箱。合伙人说：再来一局。",
  },
  zjl: {
    win: "甲方准时打款，工程验收通过：500 万，结构安全。",
    lose: "项目还在投标阶段。To B 的饼，都是慢慢烤的。",
  },
  gracie: {
    win: "塔罗早就说了：今天是 500w NZD 的一天。猫也同意。",
    lose: "今日抽到：逆位的钱币。明天就正过来了——猫说的。",
  },
  tangyuan: {
    win: "硅基文明的第一桶金到账。人类升维进度 +1%。",
    lose: "碳基的手速还差一点。下一局，交给硅基接管。",
  },
  sx: {
    win: "人生第一行代码，赚了 500 万。这新手光环也太亮了吧！",
    lose: "第一次就玩成这样，已经超过 90% 的老程序员了 🤭",
  },
  zz: {
    win: "一觉醒来，资产已经复利到 500 万了。可以再睡会儿。",
    lose: "刚起床，还没进入状态。经济学上，这叫短期波动。",
  },
};

const EMOTICONS = { "[旺柴]": "🐶", "[偷笑]": "🤭", "[呲牙]": "😁", "[捂脸]": "🤦" };
const prettyQuote = (q) => q.replace(/\[[^\]]+\]/g, (m) => EMOTICONS[m] || "");

const css = (n) => `#${(n >>> 0).toString(16).padStart(6, "0")}`;
const byId = (id) => CHARACTERS.find((c) => c.id === id);
const fmtFull = (n) => "$" + Math.max(0, Math.round(n)).toLocaleString("en-US");
const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function esc(s) {
  return String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
}

function readJSON(key, fallback) {
  try {
    const v = JSON.parse(localStorage.getItem(key));
    return v ?? fallback;
  } catch {
    return fallback;
  }
}
function writeJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode etc. */ }
}
function readBoard() {
  const b = readJSON(BOARD_KEY, []);
  return Array.isArray(b) ? b.filter((r) => r && typeof r.money === "number").sort((a, b) => b.money - a.money) : [];
}

function h(tag, cls, html) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (html != null) el.innerHTML = html;
  return el;
}

export function createUI({ onStart = () => {}, onSkill = () => {}, onMenu = () => {} } = {}) {
  const root = document.getElementById("ui") || document.body.appendChild(Object.assign(document.createElement("div"), { id: "ui" }));
  root.innerHTML = "";
  const params = new URLSearchParams(location.search);
  const touch = params.get("touch") === "1" || (params.get("touch") !== "0" && !!window.matchMedia?.("(pointer: coarse)").matches);
  root.classList.toggle("is-touch", touch);

  let selected = CHARACTERS[0].id;
  try { selected = byId(localStorage.getItem(LAST_KEY))?.id || CHARACTERS[0].id; } catch { selected = CHARACTERS[0].id; }
  let current = byId(selected);
  let lastStartAt = 0;

  const ui = { state: "menu" };

  const click = () => { audio.unlock(); audio.sfx("click"); };
  const start = (id) => {
    const now = performance.now();
    if (now - lastStartAt < 600) return; // Enter on a focused button + global Enter
    lastStartAt = now;
    audio.unlock();
    audio.sfx("start");
    onStart(id);
  };

  // ---------------- mute (always visible) ----------------
  const muteBtn = h("button", "btn-icon mute", "");
  muteBtn.id = "btn-mute";
  muteBtn.type = "button";
  const paintMute = () => {
    muteBtn.textContent = audio.muted ? "🔇" : "🔊";
    muteBtn.setAttribute("aria-label", audio.muted ? "打开声音" : "静音");
    muteBtn.classList.toggle("off", audio.muted);
  };
  paintMute();
  muteBtn.addEventListener("click", () => {
    audio.unlock();
    audio.setMuted(!audio.muted);
    if (!audio.muted) audio.sfx("click");
    paintMute();
    muteBtn.blur();
  });

  // ---------------- menu ----------------
  const menu = h("section", "screen menu");
  menu.innerHTML = `
    <div class="menu-scroll">
      <header class="menu-head">
        <div class="brand">
          <div class="kicker">Vibe Coding Club · 500万纽币大作战</div>
          <h1 class="title"><span class="t-pie">大饼</span><span class="t-real">成真</span></h1>
        </div>
        <div class="goal-pill"><span class="goal-lbl">目标</span><span class="goal-num">$5,000,000</span><span class="goal-sub">90 秒 · NZD</span></div>
      </header>
      <div class="menu-main">
        <div class="menu-left">
          <div class="sec-label">选一个 Agent <span class="kbd-hint">← → / 1-8</span></div>
          <div class="cards" role="listbox" aria-label="选择角色"></div>
          <div class="detail glass"></div>
        </div>
        <div class="menu-right">
          <div class="board glass">
            <div class="board-head"><span>🏆 排行榜</span><button type="button" class="btn-clear">清空</button></div>
            <ol class="board-list"></ol>
          </div>
          <p class="howto"></p>
          <p class="meta-joke">WPZ：问问 agent 有什么想法，套个娃。<br>—— Agent 的想法：那就让你们自己当 Agent。</p>
        </div>
      </div>
    </div>
    <div class="menu-cta"><button type="button" id="btn-start" class="btn-primary"><span class="bs-go">开始</span><span class="bs-who"></span></button></div>`;
  const cardsEl = menu.querySelector(".cards");
  const detailEl = menu.querySelector(".detail");
  const boardList = menu.querySelector(".board-list");
  const clearBtn = menu.querySelector(".btn-clear");
  const startBtn = menu.querySelector("#btn-start");
  menu.querySelector(".howto").innerHTML = touch
    ? "👆 <b>拖动</b>移动 · 点<b>技能键</b>放技能 · 捡钱、开套娃、躲红色 Bug"
    : "⌨️ <b>WASD / 方向键</b>移动 · <b>空格</b>放技能 · 捡钱、开套娃、躲红色 Bug";

  CHARACTERS.forEach((c, i) => {
    const card = h("button", "card");
    card.type = "button";
    card.dataset.char = c.id;
    card.setAttribute("role", "option");
    card.style.setProperty("--c", css(c.color));
    card.style.setProperty("--a", css(c.accent));
    card.style.setProperty("--i", i);
    card.innerHTML = `<span class="card-num">${i + 1}</span><span class="card-emoji">${c.emoji}</span><span class="card-txt"><span class="card-name">${esc(c.name)}</span><span class="card-title">${esc(c.title)}</span></span>`;
    card.addEventListener("click", () => {
      if (selected === c.id) return;
      click();
      select(c.id);
    });
    cardsEl.appendChild(card);
  });

  function bestOf(id) {
    const bests = readJSON(BEST_KEY, {});
    const fromBoard = readBoard().filter((r) => r.id === id).reduce((m, r) => Math.max(m, r.money), 0);
    return Math.max(Number(bests?.[id]) || 0, fromBoard);
  }

  function renderDetail() {
    const c = byId(selected);
    const best = bestOf(c.id);
    detailEl.style.setProperty("--c", css(c.color));
    detailEl.style.setProperty("--a", css(c.accent));
    detailEl.innerHTML = `
      <div class="d-head">
        <span class="d-emoji">${c.emoji}</span>
        <div class="d-who"><div class="d-name">${esc(c.name)} <span class="d-title">${esc(c.title)}</span></div>
        <div class="d-quote">${esc(prettyQuote(c.quote))}</div></div>
      </div>
      <div class="d-row d-skill"><span class="d-ico">${c.skill.icon}</span><div><div class="d-k">技能 · ${esc(c.skill.name)} <span class="d-cd">⏱ ${c.skill.cooldown}s</span></div><div class="d-v">${esc(c.skill.desc)}</div></div></div>
      <div class="d-row d-passive"><span class="d-ico">✨</span><div><div class="d-k">被动 · ${esc(c.passive.name)}</div><div class="d-v">${esc(c.passive.desc)}</div></div></div>
      <div class="d-best">个人最佳 <b>${best > 0 ? formatMoney(best) : "—"}</b>${best >= GOAL ? ' <span class="d-star">🫓 大饼成真</span>' : ""}</div>`;
    startBtn.querySelector(".bs-who").textContent = `${c.emoji} ${c.name}`;
    startBtn.style.setProperty("--c", css(c.color));
    startBtn.style.setProperty("--a", css(c.accent));
  }

  function select(id) {
    if (!byId(id)) return;
    selected = id;
    try { localStorage.setItem(LAST_KEY, id); } catch { /* ignore */ }
    for (const card of cardsEl.children) {
      const on = card.dataset.char === id;
      card.classList.toggle("selected", on);
      card.setAttribute("aria-selected", on ? "true" : "false");
    }
    renderDetail();
    const card = cardsEl.querySelector(`[data-char="${id}"]`);
    if (card && ui.state === "menu") card.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  }

  function renderBoard(listEl, highlightAt) {
    const board = readBoard().slice(0, BOARD_SHOW);
    if (!board.length) {
      listEl.innerHTML = `<li class="empty">还没有人上榜。第一张饼，等你来画。</li>`;
      return;
    }
    listEl.innerHTML = board.map((r, i) => {
      const c = byId(r.id);
      const style = c ? ` style="--c:${css(c.color)}"` : "";
      const hl = highlightAt && r.at === highlightAt ? " me" : "";
      const won = r.money >= GOAL ? " won" : "";
      return `<li class="row${hl}${won}"${style}><span class="r-rank">${i + 1}</span><span class="r-who">${esc(r.emoji || c?.emoji || "🤖")} ${esc(r.name || c?.name || "?")}</span><span class="r-money">${formatMoney(r.money)}</span><span class="r-title">${esc(rankTitle(r.money))}</span></li>`;
    }).join("");
  }

  let clearArmed = 0;
  clearBtn.addEventListener("click", () => {
    click();
    if (!clearArmed) {
      clearBtn.textContent = "确定清空？";
      clearBtn.classList.add("armed");
      clearArmed = setTimeout(() => { clearArmed = 0; clearBtn.textContent = "清空"; clearBtn.classList.remove("armed"); }, 3000);
      return;
    }
    clearTimeout(clearArmed);
    clearArmed = 0;
    try { localStorage.removeItem(BOARD_KEY); localStorage.removeItem(BEST_KEY); } catch { /* ignore */ }
    clearBtn.textContent = "清空";
    clearBtn.classList.remove("armed");
    renderBoard(boardList);
    renderDetail();
  });

  startBtn.addEventListener("click", () => start(selected));

  // ---------------- HUD ----------------
  const hud = h("section", "hud");
  hud.innerHTML = `
    <div class="hud-tl">
      <div class="hud-money glass">
        <div class="hm-top"><span class="chip-char"><span class="cc-emoji"></span><span class="cc-name"></span></span><span class="shield"></span></div>
        <div class="hm-amount">$0</div>
        <div class="hm-bar"><div class="hm-fill"></div><span class="hm-goal">500万</span></div>
        <div class="goal-badge">🫓 大饼成真</div>
      </div>
      <div class="combo"><span class="combo-ring"></span><span class="combo-txt">×1</span></div>
      <div class="buffs"></div>
    </div>
    <div class="hud-timer glass"><span class="ht-ico">⏱</span><span class="ht-num">1:30</span></div>
    <button type="button" id="btn-skill" class="skill" tabindex="-1" aria-label="技能">
      <span class="sk-sweep"></span><span class="sk-icon"></span><span class="sk-key">空格</span><span class="sk-name"></span>
    </button>`;
  const $ = (sel) => hud.querySelector(sel);
  const el = {
    moneyBox: $(".hud-money"), amount: $(".hm-amount"), fill: $(".hm-fill"), badge: $(".goal-badge"),
    ccEmoji: $(".cc-emoji"), ccName: $(".cc-name"), shield: $(".shield"),
    combo: $(".combo"), comboTxt: $(".combo-txt"), buffs: $(".buffs"),
    timer: $(".hud-timer"), timerNum: $(".ht-num"),
    skill: $("#btn-skill"), skIcon: $(".sk-icon"), skName: $(".sk-name"),
  };
  el.skill.addEventListener("pointerdown", (e) => {
    e.preventDefault(); // keep focus off it so Space never "clicks" it
    if (ui.state !== "playing") return;
    audio.unlock();
    onSkill();
  });
  el.skill.addEventListener("contextmenu", (e) => e.preventDefault());

  let cache = {};
  const buffNodes = new Map();
  let goalReached = false;
  let lastBump = 0;

  function resetHud() {
    cache = { money: null, prog: null, time: null, urgent: null, combo: null, comboLeft: null, skill: null, ready: null, active: null, shield: null };
    goalReached = false;
    hud.classList.remove("goal", "skill-active");
    el.badge.classList.remove("lit");
    el.timer.classList.remove("urgent");
    el.combo.classList.remove("on");
    el.buffs.innerHTML = "";
    buffNodes.clear();
  }

  // ---------------- overlays: countdown, toast, popups ----------------
  const fx = h("div", "fx");
  const countEl = h("div", "countdown");
  const toastEl = h("div", "toast");
  const popLayer = h("div", "popups");
  fx.append(popLayer, toastEl, countEl);

  // ---------------- result ----------------
  const result = h("section", "screen result");
  result.innerHTML = `
    <div class="confetti" aria-hidden="true"></div>
    <div class="res-scroll">
      <div class="res-wrap">
        <div class="res-main glass">
          <div class="res-who"></div>
          <h2 class="res-head"></h2>
          <div class="res-money">$0</div>
          <div class="res-rank"></div>
          <div class="res-badges"></div>
          <div class="res-stats"></div>
          <p class="res-line"></p>
        </div>
        <div class="res-side glass">
          <div class="board-head"><span>🏆 排行榜</span></div>
          <ol class="board-list res-board"></ol>
        </div>
      </div>
    </div>
    <div class="res-cta">
      <button type="button" id="btn-menu" class="btn-ghost">换个人</button>
      <button type="button" id="btn-again" class="btn-primary"><span class="bs-go">再来一局</span><span class="bs-who">Enter</span></button>
    </div>`;
  const r$ = (sel) => result.querySelector(sel);
  let resultChar = selected;
  let countRaf = 0;
  r$("#btn-again").addEventListener("click", () => start(resultChar));
  r$("#btn-menu").addEventListener("click", () => {
    click();
    ui.showMenu();
    onMenu();
  });

  root.append(menu, hud, result, fx, muteBtn);

  function setState(s) {
    ui.state = s;
    menu.hidden = s !== "menu";
    hud.hidden = s !== "playing";
    result.hidden = s !== "result";
    root.dataset.state = s;
    if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur?.();
  }

  // ---------------- keyboard ----------------
  window.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (ui.state === "menu") {
      const i = CHARACTERS.findIndex((c) => c.id === selected);
      const cols = getComputedStyle(cardsEl).gridTemplateColumns.split(" ").length || 4;
      let next = -1;
      if (e.key === "ArrowRight") next = (i + 1) % CHARACTERS.length;
      else if (e.key === "ArrowLeft") next = (i - 1 + CHARACTERS.length) % CHARACTERS.length;
      else if (e.key === "ArrowDown") next = (i + cols) % CHARACTERS.length;
      else if (e.key === "ArrowUp") next = (i - cols + CHARACTERS.length) % CHARACTERS.length;
      else if (/^[1-8]$/.test(e.key)) next = Number(e.key) - 1;
      else if (e.key === "Enter") {
        e.preventDefault();
        start(selected);
        return;
      }
      if (next >= 0 && next < CHARACTERS.length) {
        e.preventDefault();
        if (CHARACTERS[next].id !== selected) { click(); select(CHARACTERS[next].id); }
      }
    } else if (ui.state === "result") {
      if (e.key === "Enter") {
        e.preventDefault();
        start(resultChar);
      } else if (e.key === "Escape") {
        e.preventDefault();
        r$("#btn-menu").click();
      }
    }
  });

  // ---------------- public API ----------------
  ui.showMenu = () => {
    cancelAnimationFrame(countRaf);
    setState("menu");
    select(selected);
    renderBoard(boardList);
    menu.querySelector(".menu-scroll").scrollTop = 0;
  };

  ui.showHud = (character) => {
    const c = (typeof character === "string" ? byId(character) : character && byId(character.id)) || character || byId(selected);
    current = c;
    if (c?.id && byId(c.id)) {
      selected = c.id;
      try { localStorage.setItem(LAST_KEY, c.id); } catch { /* ignore */ }
    }
    cancelAnimationFrame(countRaf);
    resetHud();
    hud.style.setProperty("--c", css(c.color ?? 0x3ee0b5));
    hud.style.setProperty("--a", css(c.accent ?? 0xffc93c));
    el.ccEmoji.textContent = c.emoji || "🤖";
    el.ccName.textContent = c.name || "";
    el.skIcon.textContent = c.skill?.icon || "⚡";
    el.skName.textContent = c.skill?.name || "技能";
    el.skill.setAttribute("aria-label", `技能：${c.skill?.name || ""}`);
    setState("playing");
    ui.update({ money: 0, timeLeft: 90, combo: 1, comboLeft: 0, skillLeft: 0, skillActive: false, buffs: [], shield: 0 });
  };

  ui.update = (s) => {
    if (!s || ui.state !== "playing") return;
    // money + progress
    const money = s.money || 0;
    const mtxt = formatMoney(money);
    if (mtxt !== cache.money) {
      const up = cache.money != null && money > (cache.lastMoney || 0);
      el.amount.textContent = mtxt;
      cache.money = mtxt;
      const now = performance.now();
      if (up && now - lastBump > 110 && !reducedMotion() && el.amount.animate) {
        lastBump = now;
        el.amount.animate([{ transform: "scale(1.16)", color: "#fff3b0" }, { transform: "scale(1)" }], { duration: 220, easing: "cubic-bezier(.2,.9,.3,1.4)" });
      }
    }
    cache.lastMoney = money;
    const prog = Math.min(1, money / GOAL);
    const pq = Math.round(prog * 400) / 400;
    if (pq !== cache.prog) {
      cache.prog = pq;
      el.fill.style.transform = `scaleX(${pq})`;
    }
    if (!goalReached && money >= GOAL) {
      goalReached = true;
      hud.classList.add("goal");
      el.badge.classList.add("lit");
    }
    // timer
    const t = Math.max(0, Math.ceil(s.timeLeft ?? 0));
    if (t !== cache.time) {
      cache.time = t;
      el.timerNum.textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
      const urgent = t <= 10;
      if (urgent !== cache.urgent) { cache.urgent = urgent; el.timer.classList.toggle("urgent", urgent); }
    }
    // combo
    const combo = s.combo || 1;
    const ctxt = combo > 1 ? `×${Math.round(combo * 10) / 10}` : "";
    if (ctxt !== cache.combo) {
      const grew = combo > (cache.comboVal || 1);
      cache.combo = ctxt;
      cache.comboVal = combo;
      el.combo.classList.toggle("on", !!ctxt);
      if (ctxt) {
        el.comboTxt.textContent = ctxt;
        el.combo.classList.toggle("hot", combo >= 3);
        if (grew && !reducedMotion() && el.combo.animate) {
          el.combo.animate([{ transform: "scale(1.35) rotate(-6deg)" }, { transform: "scale(1)" }], { duration: 300, easing: "cubic-bezier(.2,.9,.3,1.5)" });
        }
      }
    }
    if (ctxt) {
      const cl = Math.round((s.comboLeft ?? 0) * 100) / 100;
      if (cl !== cache.comboLeft) { cache.comboLeft = cl; el.combo.style.setProperty("--p", cl); }
    }
    // skill
    const sk = Math.round(Math.max(0, Math.min(1, s.skillLeft ?? 0)) * 100) / 100;
    if (sk !== cache.skill) {
      cache.skill = sk;
      el.skill.style.setProperty("--cd", sk);
      const ready = sk <= 0;
      if (ready !== cache.ready) {
        const becameReady = ready && cache.ready === false;
        cache.ready = ready;
        el.skill.classList.toggle("ready", ready);
        if (becameReady && !reducedMotion() && el.skill.animate) {
          el.skill.animate([{ transform: "scale(1.18)" }, { transform: "scale(1)" }], { duration: 320, easing: "cubic-bezier(.2,.9,.3,1.5)" });
        }
      }
    }
    const act = !!s.skillActive;
    if (act !== cache.active) { cache.active = act; hud.classList.toggle("skill-active", act); }
    // shield
    const sh = Math.max(0, s.shield | 0);
    if (sh !== cache.shield) {
      cache.shield = sh;
      el.shield.innerHTML = sh ? "🛡️".repeat(Math.min(sh, 5)) + (sh > 5 ? `<small>×${sh}</small>` : "") : "";
      el.shield.classList.toggle("on", sh > 0);
    }
    // buffs: reconcile by id
    const buffs = s.buffs || [];
    const seen = new Set();
    for (const b of buffs) {
      if (!b || b.id == null) continue;
      seen.add(b.id);
      let n = buffNodes.get(b.id);
      if (!n) {
        const node = h("div", "buff", `<span class="bf-ico"></span><span class="bf-lbl"></span><span class="bf-bar"><i></i></span>`);
        n = { node, ico: node.children[0], lbl: node.children[1], bar: node.children[2].firstChild, icon: null, label: null, left: null };
        buffNodes.set(b.id, n);
        el.buffs.appendChild(node);
      }
      if (b.icon !== n.icon) { n.icon = b.icon; n.ico.textContent = b.icon || "✨"; }
      if (b.label !== n.label) { n.label = b.label; n.lbl.textContent = b.label || ""; }
      const l = Math.round(Math.max(0, Math.min(1, b.left ?? 0)) * 100) / 100;
      if (l !== n.left) {
        n.left = l;
        n.bar.style.transform = `scaleX(${l})`;
        n.node.classList.toggle("ending", l < 0.25);
      }
    }
    if (buffNodes.size !== seen.size) {
      for (const [id, n] of buffNodes) if (!seen.has(id)) { n.node.remove(); buffNodes.delete(id); }
    }
  };

  // toast: a short queue; a waiting toast cuts the current one short
  const toastQ = [];
  let toastTimer = 0;
  let toastShownAt = 0;
  function showNextToast() {
    clearTimeout(toastTimer);
    const next = toastQ.shift();
    if (!next) {
      toastEl.classList.remove("show");
      toastTimer = 0;
      return;
    }
    toastEl.className = `toast show k-${next.kind}`;
    toastEl.textContent = next.text;
    toastShownAt = performance.now();
    if (!reducedMotion() && toastEl.animate) {
      toastEl.animate([
        { transform: "translate(-50%, -24px) scale(.9)", opacity: 0 },
        { transform: "translate(-50%, 4px) scale(1.04)", opacity: 1, offset: 0.6 },
        { transform: "translate(-50%, 0) scale(1)", opacity: 1 },
      ], { duration: 280, easing: "ease-out" });
    }
    toastTimer = setTimeout(showNextToast, toastQ.length ? 700 : 1600);
  }
  ui.toast = (text, kind = "info") => {
    toastQ.push({ text: String(text), kind });
    while (toastQ.length > 3) toastQ.shift();
    if (!toastTimer) showNextToast();
    else {
      // shorten the current one if something is waiting
      const shown = performance.now() - toastShownAt;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(showNextToast, Math.max(0, 700 - shown));
    }
  };

  // popups: pooled nodes animated with WAAPI (no layout reads)
  const POOL = 48;
  const pool = [];
  for (let i = 0; i < POOL; i++) {
    const p = h("div", "pop");
    popLayer.appendChild(p);
    pool.push({ node: p, anim: null });
  }
  let popIdx = 0;
  ui.popup = (text, x, y, kind = "money") => {
    const p = pool[popIdx];
    popIdx = (popIdx + 1) % POOL;
    if (p.anim) p.anim.cancel();
    p.node.className = `pop k-${kind}`;
    p.node.textContent = text;
    const dx = (Math.random() - 0.5) * 24;
    const rise = kind === "big" ? 80 : 56;
    const sc = kind === "big" ? 1.35 : 1;
    if (p.node.animate) {
      p.anim = p.node.animate([
        { transform: `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${0.6 * sc})`, opacity: 0 },
        { transform: `translate(${x + dx * 0.3}px, ${y - 12}px) translate(-50%, -50%) scale(${1.15 * sc})`, opacity: 1, offset: 0.18 },
        { transform: `translate(${x + dx * 0.7}px, ${y - rise * 0.65}px) translate(-50%, -50%) scale(${sc})`, opacity: 1, offset: 0.6 },
        { transform: `translate(${x + dx}px, ${y - rise}px) translate(-50%, -50%) scale(${sc})`, opacity: 0 },
      ], { duration: kind === "big" ? 1000 : 800, easing: "cubic-bezier(.2,.7,.3,1)", fill: "both" });
    }
  };

  let countTimer = 0;
  ui.countdown = (n) => {
    clearTimeout(countTimer);
    const go = !n || n <= 0;
    countEl.textContent = go ? "冲！" : String(n);
    countEl.className = `countdown show${go ? " go" : ""}`;
    if (!reducedMotion() && countEl.animate) {
      countEl.animate([
        { transform: "translate(-50%, -50%) scale(2.2)", opacity: 0 },
        { transform: "translate(-50%, -50%) scale(0.92)", opacity: 1, offset: 0.35 },
        { transform: "translate(-50%, -50%) scale(1)", opacity: 1, offset: 0.7 },
        { transform: "translate(-50%, -50%) scale(1.1)", opacity: 0 },
      ], { duration: 950, easing: "ease-out", fill: "forwards" });
    }
    countTimer = setTimeout(() => { countEl.className = "countdown"; }, 950);
  };

  ui.showResult = (r = {}) => {
    const c = byId(r.characterId) || current || byId(selected);
    resultChar = c.id;
    selected = c.id;
    const money = Math.max(0, Math.round(r.money || 0));
    const won = r.won ?? money >= GOAL;
    const st = r.stats || {};

    // Compare before saving.
    const board = readBoard();
    const prevBest = bestOf(c.id);
    const newBest = money > prevBest && money > 0;
    const entry = { id: c.id, name: c.name, emoji: c.emoji, money, at: Date.now() };
    board.push(entry);
    board.sort((a, b) => b.money - a.money || a.at - b.at);
    const rank = board.indexOf(entry) + 1;
    writeJSON(BOARD_KEY, board.slice(0, BOARD_KEEP));
    if (newBest) {
      const bests = readJSON(BEST_KEY, {});
      bests[c.id] = money;
      writeJSON(BEST_KEY, bests);
    }

    result.classList.toggle("won", won);
    result.style.setProperty("--c", css(c.color));
    result.style.setProperty("--a", css(c.accent));
    r$(".res-who").innerHTML = `<span class="rw-emoji">${c.emoji}</span>${esc(c.name)} · ${esc(c.title)}`;
    r$(".res-head").textContent = won ? "大饼成真！" : "饼还没熟";
    r$(".res-rank").textContent = rankTitle(money);
    const badges = [];
    if (newBest) badges.push(`<span class="badge b-best">🎉 个人新纪录${prevBest > 0 ? `（旧 ${formatMoney(prevBest)}）` : ""}</span>`);
    if (rank <= BOARD_SHOW) badges.push(`<span class="badge b-rank">🏆 排行榜第 ${rank} 名</span>`);
    if (!won && money < GOAL) badges.push(`<span class="badge b-gap">离 500 万还差 ${formatMoney(GOAL - money)}</span>`);
    r$(".res-badges").innerHTML = badges.join("");
    const stat = (ico, label, v) => `<div class="stat"><span class="s-ico">${ico}</span><b>${v ?? 0}</b><span>${label}</span></div>`;
    r$(".res-stats").innerHTML =
      stat("🪙", "硬币", st.coins) + stat("🪆", "套娃", st.dolls) + stat("🐞", "灭 Bug", st.bugsSmashed) +
      stat("💥", "被撞", st.hits) + stat("🔥", "最高连击", st.maxCombo != null ? `×${Math.round(st.maxCombo * 10) / 10}` : "×1");
    r$(".res-line").textContent = `“${(LINES[c.id] || { win: "饼成了！", lose: "下一局，饼一定熟。" })[won ? "win" : "lose"]}”`;
    renderBoard(r$(".res-board"), entry.at);

    // count-up
    const moneyEl = r$(".res-money");
    cancelAnimationFrame(countRaf);
    if (reducedMotion()) moneyEl.textContent = fmtFull(money);
    else {
      const t0 = performance.now();
      const dur = 1400;
      const stepFn = (now) => {
        const k = Math.min(1, (now - t0) / dur);
        const e = 1 - Math.pow(1 - k, 3);
        moneyEl.textContent = fmtFull(money * e);
        if (k < 1) countRaf = requestAnimationFrame(stepFn);
      };
      moneyEl.textContent = "$0";
      countRaf = requestAnimationFrame(stepFn);
    }

    // confetti
    const conf = r$(".confetti");
    conf.innerHTML = "";
    if (won && !reducedMotion()) {
      const colors = ["#ffc93c", "#ff5d73", "#3ee0b5", "#7aa2ff", css(c.color), css(c.accent)];
      let html = "";
      for (let i = 0; i < 70; i++) {
        const style = `left:${(Math.random() * 100).toFixed(1)}%;--d:${(Math.random() * 1.2).toFixed(2)}s;--t:${(2.2 + Math.random() * 1.8).toFixed(2)}s;--x:${((Math.random() - 0.5) * 160).toFixed(0)}px;--r:${(Math.random() * 1080 - 540).toFixed(0)}deg;background:${colors[i % colors.length]}`;
        html += `<i class="${i % 3 === 0 ? "round" : ""}" style="${style}"></i>`;
      }
      conf.innerHTML = html;
    }
    setState("result");
    r$(".res-scroll").scrollTop = 0;
  };

  // Debug/testing helper (read-only).
  ui._debug = () => ({ selected, touch, toastQueue: toastQ.length });

  select(selected);
  renderBoard(boardList);
  setState("menu");
  return ui;
}
