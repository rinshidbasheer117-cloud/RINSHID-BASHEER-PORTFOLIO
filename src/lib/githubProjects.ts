import {
  PROJECTS,
  type GithubRepoMeta,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';

export const GITHUB_OWNER = 'rinshidbasheer117-cloud';
export const DAILY_SCAN_INTERVAL_MS = 24 * 60 * 60 * 1000;

export interface ScannedGithubRepo {
  id: number;
  name: string;
  fullName: string;
  htmlUrl: string;
  description: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stars: number;
  forks: number;
  defaultBranch: string;
  sizeKb: number;
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
}

export interface GithubScanPayload {
  owner: string;
  repos: ScannedGithubRepo[];
  lastScannedAt: string | null;
  nextScanAt: string | null;
  intervalHours: number;
  status: 'idle' | 'ok' | 'stale';
}

const EXCLUDED_REPO_NAMES = new Set([
  GITHUB_OWNER.toLowerCase(),
  'rinshid-basheer-portfolio',
]);

// Known slug aliases connecting existing curated portfolio entries to their GitHub repos.
const CURATED_REPO_MATCHERS: Record<string, string[]> = {
  'arc-bike-studio-2': ['arc-bike-studio-2', 'arc-bike-studio-2.0', 'arc-bike-studio'],
  'arc-bike-studio-ai': ['arc-bike-studio-ai', 'arc-bike-studio.ai'],
  'bike-fit-lab': ['bike-fit-lab', 'bikefit-lab', 'ride-analysis-tracker'],
  'focus-flow': ['focus-flow', 'focusbeat'],
  'cycleworks-operations': [
    'remix-of-sales-attribution',
    'remix-of-sales-attribution-dashboard',
    'cycleworks',
  ],
  'velopulse-telemetry': ['velopulse', 'velopulse-telemetry'],
  'cycle-ledger': ['cycle-ledger', 'cycleledger'],
};

const ACRONYMS = new Set([
  'ai',
  'ui',
  'ux',
  'api',
  'hud',
  'gps',
  'gpx',
  'fit',
  'tcx',
  'csv',
  'json',
  '3d',
  '2d',
  '4x4',
  'uae',
  'arc',
  'css',
  'html',
  'ts',
  'js',
  'cli',
  'os',
  'pov',
]);

export function sanitizeExternalUrl(raw: string | null | undefined): string | undefined {
  if (!raw || typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return undefined;
    return parsed.toString();
  } catch {
    return undefined;
  }
}

export function formatRepoTitle(repoName: string): string {
  return repoName
    .split(/[-_]+/)
    .filter(Boolean)
    .map((segment) => {
      const lower = segment.toLowerCase();
      if (ACRONYMS.has(lower)) return lower.toUpperCase();
      if (/^\d+x\d+$/i.test(segment)) return segment.toLowerCase();
      return segment.charAt(0).toUpperCase() + segment.slice(1);
    })
    .join(' ');
}

export function formatShortDate(isoDate: string | null | undefined): string {
  if (!isoDate) return '';
  const timestamp = Date.parse(isoDate);
  if (Number.isNaN(timestamp)) return '';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(timestamp));
}

export function formatMonthYear(isoDate: string | null | undefined): string {
  if (!isoDate) return '';
  const timestamp = Date.parse(isoDate);
  if (Number.isNaN(timestamp)) return '';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
  }).format(new Date(timestamp));
}

function normalizeSlug(value: string): string {
  return value.trim().toLowerCase().replace(/\.git$/, '');
}

function extractRepoSlugFromUrl(url?: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    const parts = parsed.pathname.split('/').filter(Boolean);
    if (parts.length >= 2) return normalizeSlug(parts[1]);
    return null;
  } catch {
    return null;
  }
}

function findMatchingCuratedProjectId(repo: ScannedGithubRepo): string | null {
  const repoSlug = normalizeSlug(repo.name);

  for (const curated of PROJECTS) {
    const curatedUrlSlug = extractRepoSlugFromUrl(curated.repositoryUrl);
    if (curatedUrlSlug && (curatedUrlSlug === repoSlug || curatedUrlSlug.startsWith(repoSlug))) {
      return curated.id;
    }
    const aliases = CURATED_REPO_MATCHERS[curated.id] ?? [];
    if (aliases.some((alias) => normalizeSlug(alias) === repoSlug)) {
      return curated.id;
    }
  }

  return null;
}

function classifyRepoCategory(repo: ScannedGithubRepo): ProjectCategory {
  const haystack = `${repo.name} ${repo.description} ${repo.topics.join(' ')}`.toLowerCase();

  if (
    /\b(bike|bicycle|cycle|cycling|velo|ride|strava|gpx|tcx|cadence|watt|peloton|fleet|inventory|sales|attribution|4x4|trail|route|track)\b/.test(
      haystack,
    )
  ) {
    return 'Cycling Systems';
  }

  if (
    /\b(poster|photo|edit|visual|art|gallery|design|shader|canvas|color|film|camera|typography|compositing|composite|star|studio)\b/.test(
      haystack,
    )
  ) {
    return 'Visual Direction';
  }

  return 'Kinetic Interfaces';
}

function accentColorForCategory(category: ProjectCategory): string {
  if (category === 'Cycling Systems') return '#EA580C';
  if (category === 'Visual Direction') return '#3B82F6';
  return '#FF350D';
}

function toGithubMeta(repo: ScannedGithubRepo): GithubRepoMeta {
  return {
    repoName: repo.name,
    fullName: repo.fullName || `${GITHUB_OWNER}/${repo.name}`,
    language: repo.language,
    defaultBranch: repo.defaultBranch || 'main',
    stars: repo.stars,
    sizeKb: repo.sizeKb,
    updatedAt: repo.updatedAt,
    pushedAt: repo.pushedAt || repo.updatedAt,
    topics: repo.topics,
  };
}

function buildGithubProjectItem(repo: ScannedGithubRepo, indexNumber: number): ProjectItem {
  const title = formatRepoTitle(repo.name);
  const category = classifyRepoCategory(repo);
  const pushedDate = repo.pushedAt || repo.updatedAt;
  const parsedDate = Date.parse(pushedDate);
  const year = Number.isNaN(parsedDate)
    ? undefined
    : String(new Date(parsedDate).getFullYear());
  const formattedUpdated = formatShortDate(pushedDate);
  const liveUrl = sanitizeExternalUrl(repo.homepage);
  const repoUrl = sanitizeExternalUrl(repo.htmlUrl);

  const tools: string[] = [];
  if (repo.language) tools.push(repo.language);
  for (const topic of repo.topics) {
    const label = formatRepoTitle(topic);
    if (!tools.includes(label) && tools.length < 4) {
      tools.push(label);
    }
  }
  if (liveUrl && tools.length < 4) tools.push('Live Deployment');
  if (tools.length < 2) tools.push('GitHub Repository');

  const summary = repo.description
    ? repo.description
    : `Public ${repo.language ?? 'software'} repository synced automatically from GitHub (${repo.name})${
        liveUrl ? ' with a live web deployment.' : '.'
      }`;

  const subtitle = repo.language
    ? `${repo.language} build · Synced from GitHub`
    : 'Public repository · Synced from GitHub';

  return {
    id: `gh-${normalizeSlug(repo.name)}`,
    index: String(indexNumber).padStart(2, '0'),
    title,
    subtitle,
    category,
    year,
    role: 'Independent Repository Build',
    summary,
    challenge: repo.description
      ? `Build and iterate publicly on ${title}: ${repo.description}`
      : `Design, structure, and ship ${title} in the open as part of the ongoing GitHub workspace.`,
    craft: `Maintained on GitHub under ${repo.fullName} (default branch: ${repo.defaultBranch}${
      repo.language ? `, primary language: ${repo.language}` : ''
    }${repo.topics.length ? `, topics: ${repo.topics.join(', ')}` : ''}).`,
    outcome: `Automatically synced from GitHub during the daily portfolio scan${
      formattedUpdated ? ` (last pushed ${formattedUpdated})` : ''
    }.${liveUrl ? ' Includes a live hosted preview linked directly from the repository.' : ''}`,
    tools,
    visualMode: 'github-repo',
    repositoryUrl: repoUrl,
    liveUrl,
    source: 'github',
    githubMeta: toGithubMeta(repo),
    accentColor: accentColorForCategory(category),
  };
}

/**
 * Merges live scanned GitHub repositories with the curated portfolio projects:
 * - Preserves all handcrafted copy, visuals, and screenshots on existing curated projects
 *   while attaching fresh GitHub metadata (`repositoryUrl`, `liveUrl`, `updatedAt`).
 * - Appends any newly created public non-fork repositories as first-class Work cards.
 */
export function mergeCuratedAndGithubProjects(repos: ScannedGithubRepo[]): {
  projects: ProjectItem[];
  newRepoCount: number;
} {
  const matchedReposByCuratedId = new Map<string, ScannedGithubRepo>();
  const unmatchedRepos: ScannedGithubRepo[] = [];

  for (const repo of repos) {
    if (!repo?.name || EXCLUDED_REPO_NAMES.has(normalizeSlug(repo.name))) continue;
    const matchedCuratedId = findMatchingCuratedProjectId(repo);
    if (matchedCuratedId) {
      if (!matchedReposByCuratedId.has(matchedCuratedId)) {
        matchedReposByCuratedId.set(matchedCuratedId, repo);
      }
    } else {
      unmatchedRepos.push(repo);
    }
  }

  const enrichedCurated: ProjectItem[] = PROJECTS.map((project) => {
    const matched = matchedReposByCuratedId.get(project.id);
    if (!matched) return { ...project, source: 'curated' };

    const safeRepoUrl = sanitizeExternalUrl(matched.htmlUrl) ?? project.repositoryUrl;
    const safeLiveUrl = sanitizeExternalUrl(matched.homepage) ?? project.liveUrl;
    const pushedYear = !Number.isNaN(Date.parse(matched.pushedAt || matched.updatedAt))
      ? String(new Date(matched.pushedAt || matched.updatedAt).getFullYear())
      : project.year;

    return {
      ...project,
      source: 'curated',
      repositoryUrl: safeRepoUrl,
      liveUrl: safeLiveUrl,
      year: project.year ?? pushedYear,
      githubMeta: toGithubMeta(matched),
    };
  });

  const syncedNewProjects = unmatchedRepos.map((repo, idx) =>
    buildGithubProjectItem(repo, enrichedCurated.length + idx + 1),
  );

  return {
    projects: [...enrichedCurated, ...syncedNewProjects],
    newRepoCount: syncedNewProjects.length,
  };
}

export function normalizeDirectGithubApiRepos(rawList: unknown): ScannedGithubRepo[] {
  if (!Array.isArray(rawList)) return [];
  const result: ScannedGithubRepo[] = [];

  for (const item of rawList) {
    if (!item || typeof item !== 'object') continue;
    const raw = item as Record<string, unknown>;
    const name = typeof raw.name === 'string' ? raw.name.trim() : '';
    if (!name || EXCLUDED_REPO_NAMES.has(normalizeSlug(name))) continue;
    if (raw.fork || raw.archived || raw.disabled) continue;

    const htmlUrl = sanitizeExternalUrl(typeof raw.html_url === 'string' ? raw.html_url : '');
    if (!htmlUrl) continue;

    const topics = Array.isArray(raw.topics)
      ? raw.topics
          .filter((t): t is string => typeof t === 'string')
          .map((t) => t.trim())
          .filter(Boolean)
          .slice(0, 8)
      : [];

    result.push({
      id: Number(raw.id) || 0,
      name,
      fullName:
        typeof raw.full_name === 'string' ? raw.full_name.trim() : `${GITHUB_OWNER}/${name}`,
      htmlUrl,
      description:
        typeof raw.description === 'string' ? raw.description.trim().slice(0, 280) : '',
      homepage: sanitizeExternalUrl(typeof raw.homepage === 'string' ? raw.homepage : '') ?? null,
      language: typeof raw.language === 'string' ? raw.language.trim() : null,
      topics,
      stars: Math.max(0, Number(raw.stargazers_count) || 0),
      forks: Math.max(0, Number(raw.forks_count) || 0),
      defaultBranch:
        typeof raw.default_branch === 'string' && raw.default_branch.trim()
          ? raw.default_branch.trim()
          : 'main',
      sizeKb: Math.max(0, Number(raw.size) || 0),
      createdAt: typeof raw.created_at === 'string' ? raw.created_at : '',
      updatedAt: typeof raw.updated_at === 'string' ? raw.updated_at : '',
      pushedAt:
        typeof raw.pushed_at === 'string'
          ? raw.pushed_at
          : typeof raw.updated_at === 'string'
          ? raw.updated_at
          : '',
    });
  }

  return result.sort(
    (a, b) => Date.parse(b.pushedAt || b.updatedAt) - Date.parse(a.pushedAt || a.updatedAt),
  );
}
