import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = process.cwd();
const WISHES_PATH = path.join(ROOT_DIR, 'data', 'wishes.json');
const APPS_PATH = path.join(ROOT_DIR, 'data', 'apps.json');

const VALID_CATEGORIES = new Set(['game', 'world', 'app']);
const VALID_STATUSES = new Set(['open', 'claimed', 'fulfilled']);
const IGNORED_CLOSE_LABELS = new Set(['wontfix', 'duplicate', 'invalid']);
const MAINTAINER_ASSOCS = new Set(['OWNER', 'MAINTAINER', 'MEMBER']);

const CATEGORY_LABELS = {
  game: { zh: '游戏', en: 'Game' },
  world: { zh: '3D 世界', en: '3D World' },
  app: { zh: '应用', en: 'App' },
};

const STATUS_ORDER = { open: 0, claimed: 1, fulfilled: 2 };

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

function isValidOptionalAssetOrHttpsUrl(value) {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('./assets/') || trimmed.startsWith('./demos/')) return true;
  return Boolean(safeHttpsUrl(trimmed));
}

function loadAppsIndex() {
  if (!fs.existsSync(APPS_PATH)) return new Map();
  try {
    const apps = JSON.parse(fs.readFileSync(APPS_PATH, 'utf8'));
    if (!Array.isArray(apps)) return new Map();
    return new Map(apps.filter((a) => a && typeof a.id === 'string').map((a) => [a.id, a]));
  } catch {
    return new Map();
  }
}

function stripWishTitlePrefix(title) {
  return String(title || '')
    .replace(/^\s*(?:\[wish\]|【许愿】|\[许愿\])\s*/i, '')
    .trim();
}

function normalizeCategory(raw) {
  const val = String(raw || '').trim().toLowerCase();
  if (val === 'game' || val.includes('(game)') || val.includes('游戏')) return 'game';
  if (val === 'world' || val.includes('(world)') || val.includes('3d')) return 'world';
  if (val === 'app' || val.includes('(app)') || val.includes('应用')) return 'app';
  return 'app';
}

function cleanFormValue(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed || /^_No response_$/i.test(trimmed)) return '';
  return trimmed;
}

export function parseWishBody(body) {
  const text = String(body || '').replace(/\r\n/g, '\n');
  const sections = new Map();
  const headingRegex = /^###\s+(.+)$/gm;
  const matches = [...text.matchAll(headingRegex)];

  for (let i = 0; i < matches.length; i++) {
    const heading = matches[i][1].trim().toLowerCase();
    const start = matches[i].index + matches[i][0].length;
    const end = i + 1 < matches.length ? matches[i + 1].index : text.length;
    sections.set(heading, cleanFormValue(text.slice(start, end)));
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
    description = cleanFormValue(text);
  }

  const category = normalizeCategory(rawCategory);
  const tags = rawTags
    ? rawTags
        .split(/[,，、]+/)
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 4)
    : [];

  return { category, description, prompt, tags };
}

function parseCommandLine(body) {
  const lines = String(body || '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  if (lines.length === 0) return null;

  const first = lines[0];
  const match = first.match(/^\/(claim|unclaim|fulfill)(?:\s+(.*))?$/i);
  if (!match) return null;
  return {
    cmd: match[1].toLowerCase(),
    arg: (match[2] || '').trim(),
  };
}

function isBotComment(comment) {
  const login = comment?.user?.login || '';
  return comment?.user?.type === 'Bot' || login === 'github-actions[bot]';
}

function replayLifecycleCommands(comments, appsById, { stopBeforeCommentId = null } = {}) {
  const state = {
    claimedBy: '',
    claimedByAvatar: '',
    claimedAt: '',
    fulfilledAppId: '',
    fulfilledUrl: '',
    isFulfilledByCommand: false,
  };

  for (const comment of comments) {
    if (stopBeforeCommentId && comment.id === stopBeforeCommentId) break;
    if (isBotComment(comment)) continue;

    const parsed = parseCommandLine(comment.body);
    if (!parsed) continue;

    const actor = comment.user?.login || '';
    const actorAvatar = safeHttpsUrl(comment.user?.avatar_url || '');
    const assoc = comment.author_association || '';
    const isMaintainer = MAINTAINER_ASSOCS.has(assoc);
    const isClaimer = state.claimedBy && actor && state.claimedBy.toLowerCase() === actor.toLowerCase();

    if (parsed.cmd === 'claim') {
      if (!state.claimedBy && !state.isFulfilledByCommand && actor) {
        state.claimedBy = actor;
        state.claimedByAvatar = actorAvatar;
        state.claimedAt = comment.created_at || '';
      }
    } else if (parsed.cmd === 'unclaim') {
      if (state.claimedBy && !state.isFulfilledByCommand && (isClaimer || isMaintainer)) {
        state.claimedBy = '';
        state.claimedByAvatar = '';
        state.claimedAt = '';
      }
    } else if (parsed.cmd === 'fulfill') {
      if (isClaimer || isMaintainer) {
        state.isFulfilledByCommand = true;
        if (!state.claimedBy && actor) {
          state.claimedBy = actor;
          state.claimedByAvatar = actorAvatar;
          state.claimedAt = comment.created_at || '';
        }
        const arg = parsed.arg;
        if (arg) {
          const httpsArg = safeHttpsUrl(arg);
          if (httpsArg) {
            state.fulfilledUrl = httpsArg;
          } else {
            const cleanId = arg.replace(/^`|`$/g, '').trim().toLowerCase();
            if (appsById.has(cleanId)) {
              state.fulfilledAppId = cleanId;
              const matchedApp = appsById.get(cleanId);
              if (!state.fulfilledUrl && matchedApp?.url) {
                state.fulfilledUrl = safeHttpsUrl(matchedApp.url) || (matchedApp.url.startsWith('./demos/') ? matchedApp.url : '');
              }
            } else if (/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(cleanId)) {
              state.fulfilledAppId = cleanId;
            }
          }
        }
      }
    }
  }

  return state;
}

async function ghFetch(url, token, options = {}) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'vibecoding-app-store-wishes-sync',
    'X-GitHub-Api-Version': '2022-11-28',
    ...(options.headers || {}),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch(url, { ...options, headers });
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    const err = new Error(`GitHub API ${res.status} for ${url}: ${errText}`);
    err.status = res.status;
    throw err;
  }
  if (res.status === 204) return null;
  return res.json();
}

async function fetchPaginated(baseUrl, token) {
  const all = [];
  let page = 1;
  while (true) {
    const sep = baseUrl.includes('?') ? '&' : '?';
    const items = await ghFetch(`${baseUrl}${sep}per_page=100&page=${page}`, token);
    if (!Array.isArray(items) || items.length === 0) break;
    all.push(...items);
    if (items.length < 100) break;
    page += 1;
  }
  return all;
}

async function ensureLabel(repo, token, name, color, description) {
  const encoded = encodeURIComponent(name);
  try {
    await ghFetch(`https://api.github.com/repos/${repo}/labels/${encoded}`, token);
  } catch (err) {
    if (err.status !== 404) throw err;
    await ghFetch(`https://api.github.com/repos/${repo}/labels`, token, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, color, description }),
    });
  }
}

async function addLabels(repo, issueNumber, token, labels) {
  await ghFetch(`https://api.github.com/repos/${repo}/issues/${issueNumber}/labels`, token, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ labels }),
  });
}

async function removeLabel(repo, issueNumber, token, name) {
  try {
    await ghFetch(
      `https://api.github.com/repos/${repo}/issues/${issueNumber}/labels/${encodeURIComponent(name)}`,
      token,
      { method: 'DELETE' }
    );
  } catch (err) {
    if (err.status !== 404) throw err;
  }
}

async function postComment(repo, issueNumber, token, body) {
  await ghFetch(`https://api.github.com/repos/${repo}/issues/${issueNumber}/comments`, token, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ body }),
  });
}

async function handleCommentEvent() {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPOSITORY;
  const eventPath = process.env.GITHUB_EVENT_PATH;
  if (!token || !repo || !eventPath) {
    throw new Error('GITHUB_TOKEN, GITHUB_REPOSITORY, and GITHUB_EVENT_PATH are required for --handle-comment.');
  }

  const event = JSON.parse(fs.readFileSync(eventPath, 'utf8'));
  const issue = event.issue;
  const comment = event.comment;

  if (!issue || !comment || issue.pull_request) return;
  if (isBotComment(comment)) return;

  const labelNames = new Set((issue.labels || []).map((l) => l.name));
  if (!labelNames.has('wish')) return;

  const parsed = parseCommandLine(comment.body);
  if (!parsed) return;

  const appsById = loadAppsIndex();
  const comments = await fetchPaginated(
    `https://api.github.com/repos/${repo}/issues/${issue.number}/comments`,
    token
  );
  const prior = replayLifecycleCommands(comments, appsById, { stopBeforeCommentId: comment.id });
  const actor = comment.user?.login || '';
  const isMaintainer = MAINTAINER_ASSOCS.has(comment.author_association || '');
  const isClaimer = prior.claimedBy && actor && prior.claimedBy.toLowerCase() === actor.toLowerCase();

  if (parsed.cmd === 'claim') {
    if (issue.state === 'closed' || labelNames.has('wish:fulfilled') || prior.isFulfilledByCommand) {
      await postComment(
        repo,
        issue.number,
        token,
        `@${actor} 这个愿望已经实现并关闭啦 / This wish has already been fulfilled.`
      );
      return;
    }
    if (prior.claimedBy && !isClaimer) {
      await postComment(
        repo,
        issue.number,
        token,
        `@${actor} 该愿望目前已被 @${prior.claimedBy} 认领。如需协作开发，可以直接在此讨论；或等待对方取消认领（\`/unclaim\`）。\n\nThis wish is currently claimed by @${prior.claimedBy}.`
      );
      return;
    }
    if (prior.claimedBy && isClaimer) {
      return;
    }
    await ensureLabel(repo, token, 'wish:claimed', '255ba8', 'Wish claimed by a developer');
    await addLabels(repo, issue.number, token, ['wish:claimed']);
    await postComment(
      repo,
      issue.number,
      token,
      `感谢 @${actor} 认领这个愿望！🎉\n\n- 完成后可提交应用 PR 并在本 Issue 评论 \`/fulfill <app-id>\` 或 \`/fulfill https://your-demo-url\` 自动标记为已实现。\n- 如暂无法继续，可随时评论 \`/unclaim\` 释放愿望给其他开发者。\n\nThanks @${actor} for claiming this wish! Comment \`/fulfill <app-id-or-url>\` when shipped, or \`/unclaim\` to release it.`
    );
    return;
  }

  if (parsed.cmd === 'unclaim') {
    if (!prior.claimedBy) {
      await postComment(
        repo,
        issue.number,
        token,
        `@${actor} 当前愿望尚未被认领，无需取消。\n\nThis wish is currently open and unclaimed.`
      );
      return;
    }
    if (!isClaimer && !isMaintainer) {
      await postComment(
        repo,
        issue.number,
        token,
        `@${actor} 只有当前认领者（@${prior.claimedBy}）或仓库维护者可以取消认领。\n\nOnly the current claimer (@${prior.claimedBy}) or a maintainer can run \`/unclaim\`.`
      );
      return;
    }
    await removeLabel(repo, issue.number, token, 'wish:claimed');
    await postComment(
      repo,
      issue.number,
      token,
      `@${actor} 已取消认领，该愿望重新回到「待认领」状态，欢迎其他开发者认领！\n\nThis wish has been unclaimed and is open for others again.`
    );
    return;
  }

  if (parsed.cmd === 'fulfill') {
    if (!isClaimer && !isMaintainer) {
      const reason = prior.claimedBy
        ? `当前认领者为 @${prior.claimedBy}，请先与对方协作或由维护者标记实现。`
        : '请先评论 `/claim` 认领该愿望后再标记实现（或由仓库维护者执行 `/fulfill`）。';
      const reasonEn = prior.claimedBy
        ? `Currently claimed by @${prior.claimedBy}.`
        : 'Please `/claim` the wish first or ask a maintainer to run `/fulfill`.';
      await postComment(repo, issue.number, token, `@${actor} ${reason}\n\n${reasonEn}`);
      return;
    }

    await ensureLabel(repo, token, 'wish:fulfilled', '15803d', 'Wish implemented and shipped');
    await removeLabel(repo, issue.number, token, 'wish:claimed');
    await addLabels(repo, issue.number, token, ['wish:fulfilled']);
    await ghFetch(`https://api.github.com/repos/${repo}/issues/${issue.number}`, token, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ state: 'closed' }),
    });

    const refText = parsed.arg ? `\n\n关联作品 / Linked release: \`${parsed.arg}\`` : '';
    await postComment(
      repo,
      issue.number,
      token,
      `愿望已实现！感谢 @${actor} 将这个想法变为现实 ✨${refText}\n\nWish fulfilled! Thanks @${actor} for building and shipping it.`
    );
  }
}

async function syncAllWishes() {
  const token = process.env.GITHUB_TOKEN || '';
  const repo = process.env.GITHUB_REPOSITORY || 'pengqianhan/vibecoding-app-store';
  const appsById = loadAppsIndex();

  const issues = await fetchPaginated(
    `https://api.github.com/repos/${repo}/issues?labels=wish&state=all`,
    token
  );

  const realIssues = issues.filter((issue) => {
    if (!issue || issue.pull_request) return false;
    const labels = new Set((issue.labels || []).map((l) => l.name));
    if (issue.state === 'closed') {
      for (const ignored of IGNORED_CLOSE_LABELS) {
        if (labels.has(ignored)) return false;
      }
    }
    return true;
  });

  const wishes = [];
  for (const issue of realIssues) {
    const labels = new Set((issue.labels || []).map((l) => l.name));
    const parsed = parseWishBody(issue.body);
    let lifecycle = {
      claimedBy: '',
      claimedByAvatar: '',
      claimedAt: '',
      fulfilledAppId: '',
      fulfilledUrl: '',
      isFulfilledByCommand: false,
    };

    if (issue.comments > 0 || labels.has('wish:claimed') || labels.has('wish:fulfilled')) {
      const comments = await fetchPaginated(
        `https://api.github.com/repos/${repo}/issues/${issue.number}/comments`,
        token
      );
      lifecycle = replayLifecycleCommands(comments, appsById);
    }

    let status = 'open';
    if (labels.has('wish:fulfilled') || issue.state === 'closed' || lifecycle.isFulfilledByCommand) {
      status = 'fulfilled';
    } else if (labels.has('wish:claimed') || lifecycle.claimedBy) {
      status = 'claimed';
    }

    const catInfo = CATEGORY_LABELS[parsed.category] || CATEGORY_LABELS.app;
    const cleanTitle = stripWishTitlePrefix(issue.title) || `Wish #${issue.number}`;

    wishes.push({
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
      claimedBy: lifecycle.claimedBy,
      claimedByAvatar: lifecycle.claimedByAvatar,
      claimedAt: lifecycle.claimedAt,
      fulfilledAppId: lifecycle.fulfilledAppId,
      fulfilledUrl: lifecycle.fulfilledUrl,
      votes: Number(issue.reactions?.['+1'] ?? 0) || 0,
      createdAt: issue.created_at || '',
      updatedAt: issue.updated_at || '',
      en: {
        categoryLabel: catInfo.en,
      },
    });
  }

  wishes.sort((a, b) => {
    const sa = STATUS_ORDER[a.status] ?? 9;
    const sb = STATUS_ORDER[b.status] ?? 9;
    if (sa !== sb) return sa - sb;
    if ((b.votes || 0) !== (a.votes || 0)) return (b.votes || 0) - (a.votes || 0);
    return String(b.createdAt).localeCompare(String(a.createdAt));
  });

  fs.writeFileSync(WISHES_PATH, `${JSON.stringify(wishes, null, 2)}\n`, 'utf8');
  console.log(`Synced ${wishes.length} wish(es) to data/wishes.json.`);
}

export function validateWishesFile() {
  if (!fs.existsSync(WISHES_PATH)) {
    throw new Error('data/wishes.json not found.');
  }
  const raw = fs.readFileSync(WISHES_PATH, 'utf8');
  const wishes = JSON.parse(raw);
  if (!Array.isArray(wishes)) {
    throw new Error('data/wishes.json must be a JSON array.');
  }

  const requiredStrings = ['id', 'title', 'category', 'status', 'description', 'author'];
  const seenIds = new Set();

  for (const [i, item] of wishes.entries()) {
    const label = `wishes:${item?.id || `index ${i}`}`;
    if (!item || typeof item !== 'object') {
      throw new Error(`[${label}] Each entry must be an object.`);
    }
    for (const field of requiredStrings) {
      if (!item[field] || typeof item[field] !== 'string' || !item[field].trim()) {
        throw new Error(`[${label}] Missing required string field: ${field}`);
      }
    }
    if (seenIds.has(item.id)) {
      throw new Error(`[${label}] Duplicate wish id.`);
    }
    seenIds.add(item.id);

    if (!VALID_CATEGORIES.has(item.category)) {
      throw new Error(`[${label}] Invalid category "${item.category}". Allowed: game, world, app.`);
    }
    if (!VALID_STATUSES.has(item.status)) {
      throw new Error(`[${label}] Invalid status "${item.status}". Allowed: open, claimed, fulfilled.`);
    }

    for (const urlField of ['issueUrl', 'fulfilledUrl']) {
      if (item[urlField] !== undefined && item[urlField] !== '') {
        const val = String(item[urlField]).trim();
        const allowLocalDemo = urlField === 'fulfilledUrl' && val.startsWith('./demos/');
        if (!allowLocalDemo && !safeHttpsUrl(val)) {
          throw new Error(`[${label}] ${urlField} must be a valid https:// URL when provided.`);
        }
      }
    }

    for (const avatarField of ['authorAvatar', 'claimedByAvatar']) {
      if (item[avatarField] !== undefined && item[avatarField] !== '') {
        if (!isValidOptionalAssetOrHttpsUrl(item[avatarField])) {
          throw new Error(`[${label}] ${avatarField} must be a valid https:// URL or ./assets/ path.`);
        }
      }
    }

    if (item.tags !== undefined && (!Array.isArray(item.tags) || item.tags.some((t) => typeof t !== 'string'))) {
      throw new Error(`[${label}] tags must be an array of strings.`);
    }
  }

  console.log(`Validated ${wishes.length} wish entries successfully.`);
}

async function main() {
  const args = new Set(process.argv.slice(2));
  if (args.has('--validate')) {
    validateWishesFile();
    return;
  }
  if (args.has('--handle-comment')) {
    await handleCommentEvent();
    return;
  }
  await syncAllWishes();
}

main().catch((err) => {
  console.error(`::error::${err.message}`);
  process.exit(1);
});
