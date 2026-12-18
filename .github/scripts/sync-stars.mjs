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

function getArgValue(flag) {
  const idx = process.argv.indexOf(flag);
  if (idx === -1 || idx + 1 >= process.argv.length) return '';
  return process.argv[idx + 1];
}

// Returns the live star count and license (SPDX id, "Other" for an
// unrecognised license, "None" when the repository has no license file).
async function fetchRepoInfo(owner, repo, token) {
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
  const spdx = data.license?.spdx_id;
  const license = !data.license ? 'None' : !spdx || spdx === 'NOASSERTION' ? 'Other' : spdx;
  return { stars: Math.round(data.stargazers_count), license };
}

// Sets item[field], placing a new field right after `afterKey` so the JSON
// diff stays readable.
function setFieldPreservingOrder(item, field, value, afterKey) {
  if (Object.prototype.hasOwnProperty.call(item, field)) {
    return { ...item, [field]: value };
  }
  const next = {};
  let inserted = false;
  for (const [key, existing] of Object.entries(item)) {
    next[key] = existing;
    if (key === afterKey) {
      next[field] = value;
      inserted = true;
    }
  }
  if (!inserted) {
    next[field] = value;
  }
  return next;
}

function formatNumber(n) {
  return typeof n === 'number' && Number.isFinite(n) ? n.toLocaleString('en-US') : '—';
}

function formatDelta(before, after) {
  if (typeof before !== 'number' || !Number.isFinite(before)) return 'new';
  const diff = after - before;
  if (diff > 0) return `+${diff.toLocaleString('en-US')}`;
  return diff.toLocaleString('en-US');
}

function buildSummaryMarkdown(changes, stats, failures) {
  const lines = [
    '## Weekly GitHub Stars & License Sync',
    '',
    `Checked **${stats.attempted}** GitHub dev tools in \`data/resources.json\`: **${stats.changed}** updated, **${failures.length}** skipped.`,
    '',
  ];

  const starChanges = changes.filter((c) => c.before !== c.after);
  if (starChanges.length > 0) {
    lines.push('| Tool | Repository | Before | After | Delta |');
    lines.push('| --- | --- | ---: | ---: | ---: |');
    for (const c of starChanges) {
      lines.push(
        `| ${c.title} | \`${c.repo}\` | ${formatNumber(c.before)} | ${formatNumber(c.after)} | ${formatDelta(c.before, c.after)} |`
      );
    }
    lines.push('');
  }

  const licenseChanges = changes.filter((c) => c.licenseBefore !== c.licenseAfter);
  if (licenseChanges.length > 0) {
    lines.push('### License changes');
    lines.push('');
    for (const c of licenseChanges) {
      lines.push(`- ${c.title} (\`${c.repo}\`): ${c.licenseBefore || 'unset'} → ${c.licenseAfter}`);
    }
    lines.push('');
  }

  if (failures.length > 0) {
    lines.push('### Skipped (fetch error)');
    lines.push('');
    for (const f of failures) {
      lines.push(`- \`${f.id}\`: ${f.error}`);
    }
    lines.push('');
  }

  lines.push('_Generated automatically by `.github/workflows/stars-sync.yml`._');
  return `${lines.join('\n')}\n`;
}

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const summaryPath = getArgValue('--summary');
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
  const changes = [];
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
      const latest = await fetchRepoInfo(repoInfo.owner, repoInfo.repo, token);
      succeeded += 1;
      if (item.stars !== latest.stars || item.license !== latest.license) {
        console.log(
          `[update] ${item.id} (${repoInfo.owner}/${repoInfo.repo}): stars ${item.stars ?? 'none'} -> ${latest.stars}, license ${item.license ?? 'none'} -> ${latest.license}`
        );
        changed += 1;
        changes.push({
          id: item.id,
          title: item.title || item.id,
          repo: `${repoInfo.owner}/${repoInfo.repo}`,
          before: item.stars,
          after: latest.stars,
          licenseBefore: item.license,
          licenseAfter: latest.license,
        });
        const withStars = setFieldPreservingOrder(item, 'stars', latest.stars, 'url');
        updated.push(setFieldPreservingOrder(withStars, 'license', latest.license, 'stars'));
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

  if (summaryPath) {
    const md = buildSummaryMarkdown(changes, { attempted, succeeded, changed }, failures);
    fs.mkdirSync(path.dirname(path.resolve(summaryPath)), { recursive: true });
    fs.writeFileSync(summaryPath, md, 'utf8');
  }

  if (!dryRun && changed > 0) {
    const serialized = `${JSON.stringify(updated, null, 2).replace(/\n/g, eol)}${eol}`;
    fs.writeFileSync(RESOURCES_PATH, serialized, 'utf8');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
