import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const GITHUB_OWNER = 'rinshidbasheer117-cloud';
const GITHUB_REPOS_ENDPOINT = `https://api.github.com/users/${GITHUB_OWNER}/repos?sort=updated&per_page=100&type=owner`;
const SCAN_INTERVAL_MS = 24 * 60 * 60 * 1000; // Daily (24 hours)
const MANUAL_SCAN_COOLDOWN_MS = 60 * 1000; // 60 seconds between manual refreshes

const EXCLUDED_REPO_NAMES = new Set([
  GITHUB_OWNER.toLowerCase(),
  'rinshid-basheer-portfolio',
]);

interface GithubApiRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count?: number;
  forks_count?: number;
  default_branch?: string;
  size?: number;
  fork?: boolean;
  archived?: boolean;
  disabled?: boolean;
  created_at: string;
  updated_at: string;
  pushed_at: string;
}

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

interface ScanCacheState {
  owner: string;
  repos: ScannedGithubRepo[];
  lastScannedAt: string | null;
  nextScanAt: string | null;
  lastScanTimestamp: number;
  lastManualScanTimestamp: number;
  status: 'idle' | 'ok' | 'stale';
}

const cache: ScanCacheState = {
  owner: GITHUB_OWNER,
  repos: [],
  lastScannedAt: null,
  nextScanAt: null,
  lastScanTimestamp: 0,
  lastManualScanTimestamp: 0,
  status: 'idle',
};

let inflightScan: Promise<ScanCacheState> | null = null;

function sanitizePlainText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function sanitizeSafeExternalUrl(raw: unknown, requireGithubHost = false): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    if (requireGithubHost && parsed.hostname.toLowerCase() !== 'github.com') return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

function normalizeRepo(raw: GithubApiRepo): ScannedGithubRepo | null {
  if (!raw || typeof raw.name !== 'string') return null;
  if (raw.fork || raw.archived || raw.disabled) return null;
  if (EXCLUDED_REPO_NAMES.has(raw.name.toLowerCase())) return null;

  const htmlUrl = sanitizeSafeExternalUrl(raw.html_url, true);
  if (!htmlUrl) return null;

  const homepage = sanitizeSafeExternalUrl(raw.homepage, false);
  const topics = Array.isArray(raw.topics)
    ? raw.topics
        .map((t) => sanitizePlainText(t, 40))
        .filter(Boolean)
        .slice(0, 8)
    : [];

  return {
    id: Number(raw.id) || 0,
    name: sanitizePlainText(raw.name, 100),
    fullName: sanitizePlainText(raw.full_name, 160),
    htmlUrl,
    description: sanitizePlainText(raw.description, 280),
    homepage,
    language: sanitizePlainText(raw.language, 40) || null,
    topics,
    stars: Math.max(0, Number(raw.stargazers_count) || 0),
    forks: Math.max(0, Number(raw.forks_count) || 0),
    defaultBranch: sanitizePlainText(raw.default_branch, 40) || 'main',
    sizeKb: Math.max(0, Number(raw.size) || 0),
    createdAt: sanitizePlainText(raw.created_at, 40),
    updatedAt: sanitizePlainText(raw.updated_at, 40),
    pushedAt: sanitizePlainText(raw.pushed_at || raw.updated_at, 40),
  };
}

async function runGithubScan(): Promise<ScanCacheState> {
  if (inflightScan) return inflightScan;

  inflightScan = (async () => {
    try {
      const headers: Record<string, string> = {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'rinshid-basheer-portfolio-daily-scanner',
        'X-GitHub-Api-Version': '2022-11-28',
      };
      const token = process.env.GITHUB_TOKEN?.trim();
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      const response = await fetch(GITHUB_REPOS_ENDPOINT, {
        method: 'GET',
        headers,
        signal: AbortSignal.timeout(8000),
      });

      if (!response.ok) {
        throw new Error(`GitHub API responded with status ${response.status}`);
      }

      const payload = (await response.json()) as unknown;
      if (!Array.isArray(payload)) {
        throw new Error('Unexpected GitHub API payload');
      }

      const normalized = payload
        .map((item) => normalizeRepo(item as GithubApiRepo))
        .filter((repo): repo is ScannedGithubRepo => repo !== null)
        .sort((a, b) => Date.parse(b.pushedAt || b.updatedAt) - Date.parse(a.pushedAt || a.updatedAt));

      const now = Date.now();
      cache.repos = normalized;
      cache.lastScanTimestamp = now;
      cache.lastScannedAt = new Date(now).toISOString();
      cache.nextScanAt = new Date(now + SCAN_INTERVAL_MS).toISOString();
      cache.status = 'ok';
    } catch {
      if (cache.repos.length > 0) {
        cache.status = 'stale';
      }
    } finally {
      inflightScan = null;
    }

    return cache;
  })();

  return inflightScan;
}

function isCacheExpired(): boolean {
  return cache.lastScanTimestamp === 0 || Date.now() - cache.lastScanTimestamp >= SCAN_INTERVAL_MS;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  // Trigger an initial background scan on boot and schedule daily (24h) automatic scans.
  void runGithubScan();
  const dailyTimer = setInterval(() => {
    void runGithubScan();
  }, SCAN_INTERVAL_MS);
  dailyTimer.unref();

  app.get('/api/github/projects', async (_req, res) => {
    if (isCacheExpired()) {
      await runGithubScan();
    }
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      owner: cache.owner,
      repos: cache.repos,
      lastScannedAt: cache.lastScannedAt,
      nextScanAt: cache.nextScanAt,
      intervalHours: 24,
      status: cache.status,
    });
  });

  app.post('/api/github/scan', async (_req, res) => {
    const now = Date.now();
    const elapsedSinceManual = now - cache.lastManualScanTimestamp;
    if (cache.lastScanTimestamp > 0 && elapsedSinceManual < MANUAL_SCAN_COOLDOWN_MS) {
      const retryAfterSec = Math.ceil((MANUAL_SCAN_COOLDOWN_MS - elapsedSinceManual) / 1000);
      res.setHeader('Cache-Control', 'no-store');
      res.json({
        owner: cache.owner,
        repos: cache.repos,
        lastScannedAt: cache.lastScannedAt,
        nextScanAt: cache.nextScanAt,
        intervalHours: 24,
        status: cache.status,
        throttled: true,
        retryAfterSec,
      });
      return;
    }

    cache.lastManualScanTimestamp = now;
    await runGithubScan();
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      owner: cache.owner,
      repos: cache.repos,
      lastScannedAt: cache.lastScannedAt,
      nextScanAt: cache.nextScanAt,
      intervalHours: 24,
      status: cache.status,
      throttled: false,
    });
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexHtmlPath = path.join(distDir, 'index.html');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir, { index: false }));
    }
    app.get('*', (_req, res) => {
      if (fs.existsSync(indexHtmlPath)) {
        res.sendFile(indexHtmlPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
