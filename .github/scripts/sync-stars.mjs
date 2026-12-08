import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = process.cwd();
const RESOURCES_PATH = path.join(ROOT_DIR, 'data', 'resources.json');

function parseGitHubRepo(url) {
  const match = String(url || '').match(
    /^https?:\/\/(?:www\.)?github\.com\/([^/]+)\/([^/?#]+)/i
  );
  if (!match) return null;
  const owner = match[1];
  const repo = match[2].replace(/\.git$/i, '');
  if (!owner || !repo) return null;
  return { owner, repo };
}

async function fetchRepoStars(owner, repo, token) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'vibecoding-app-store-stars-sync',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const endpoint = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;
  const res = await fetch(endpoint, { headers });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`HTTP ${res.status} for ${owner}/${repo}${body ? `: ${body.slice(0, 160)}` : ''}`);
  }
  const data = await res.json();
  if (typeof data?.stargazers_count !== 'number' || !Number.isFinite(data.stargazers_count)) {
    throw new Error(`Missing numeric stargazers_count for ${owner}/${repo}`);
  }
  return Math.round(data.stargazers_count);
}

function setStarsPreservingOrder(item, stars) {
  if (Object.prototype.hasOwnProperty.call(item, 'stars')) {
    return { ...item, stars };
  }
  const next = {};
  let inserted = false;
  for (const [key, value] of Object.entries(item)) {
    next[key] = value;
    if (key === 'url') {
      next.stars = stars;
      inserted = true;
    }
  }
  if (!inserted) {
    next.stars = stars;
  }
  return next;
}

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const token = process.env.GITHUB_TOKEN || '';

  const raw = fs.readFileSync(RESOURCES_PATH, 'utf8');
  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  const resources = JSON.parse(raw);
  if (!Array.isArray(resources)) {
    throw new Error('data/resources.json must be a JSON array.');
  }

  let attempted = 0;
  let succeeded = 0;
  let changed = 0;
  const failures = [];

  const updated = [];
  for (const item of resources) {
    if (item?.category !== 'tool') {
      updated.push(item);
      continue;
    }

    const repoInfo = parseGitHubRepo(item.url);
    if (!repoInfo) {
      updated.push(item);
      continue;
    }

    attempted += 1;
    try {
      const latestStars = await fetchRepoStars(repoInfo.owner, repoInfo.repo, token);
      succeeded += 1;
      if (item.stars !== latestStars) {
        console.log(
          `[update] ${item.id} (${repoInfo.owner}/${repoInfo.repo}): ${item.stars ?? 'none'} -> ${latestStars}`
        );
        changed += 1;
        updated.push(setStarsPreservingOrder(item, latestStars));
      } else {
        updated.push(item);
      }
    } catch (err) {
      failures.push({ id: item.id, error: err.message });
      console.warn(`[warn] Skipping ${item.id}: ${err.message}`);
      updated.push(item);
    }
  }

  if (attempted > 0 && succeeded === 0) {
    throw new Error(
      `All ${attempted} GitHub star requests failed. First error: ${failures[0]?.error || 'unknown'}`
    );
  }

  console.log(
    `Checked ${attempted} GitHub tools: ${succeeded} succeeded, ${changed} updated, ${failures.length} skipped.`
  );

  if (!dryRun && changed > 0) {
    const serialized = `${JSON.stringify(updated, null, 2).replace(/\n/g, eol)}${eol}`;
    fs.writeFileSync(RESOURCES_PATH, serialized, 'utf8');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
