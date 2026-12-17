import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  DAILY_SCAN_INTERVAL_MS,
  GITHUB_OWNER,
  mergeCuratedAndGithubProjects,
  normalizeDirectGithubApiRepos,
  type GithubScanPayload,
  type ScannedGithubRepo,
} from '../lib/githubProjects';
import type { ProjectItem } from '../data/portfolio';

const STORAGE_KEY = 'rinshid.github.dailyScan.v1';
const DIRECT_GITHUB_URL = `https://api.github.com/users/${GITHUB_OWNER}/repos?sort=updated&per_page=100&type=owner`;

interface CachedClientScan {
  repos: ScannedGithubRepo[];
  lastScannedAt: string;
  cachedAt: number;
}

function readLocalCache(): CachedClientScan | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CachedClientScan>;
    if (!Array.isArray(parsed.repos) || typeof parsed.cachedAt !== 'number') return null;
    return {
      repos: parsed.repos,
      lastScannedAt:
        typeof parsed.lastScannedAt === 'string'
          ? parsed.lastScannedAt
          : new Date(parsed.cachedAt).toISOString(),
      cachedAt: parsed.cachedAt,
    };
  } catch {
    return null;
  }
}

function writeLocalCache(repos: ScannedGithubRepo[], lastScannedAt: string) {
  if (typeof window === 'undefined') return;
  try {
    const payload: CachedClientScan = {
      repos,
      lastScannedAt,
      cachedAt: Date.now(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota / private mode failures cleanly
  }
}

async function fetchFromBackend(forceScan: boolean): Promise<GithubScanPayload | null> {
  try {
    const response = await fetch(
      forceScan ? '/api/github/scan' : '/api/github/projects',
      {
        method: forceScan ? 'POST' : 'GET',
        headers: { Accept: 'application/json' },
      },
    );
    if (!response.ok) return null;
    const contentType = response.headers.get('content-type') ?? '';
    if (!contentType.includes('application/json')) return null;
    const data = (await response.json()) as Partial<GithubScanPayload>;
    if (!Array.isArray(data.repos)) return null;
    return {
      owner: typeof data.owner === 'string' ? data.owner : GITHUB_OWNER,
      repos: data.repos,
      lastScannedAt: typeof data.lastScannedAt === 'string' ? data.lastScannedAt : null,
      nextScanAt: typeof data.nextScanAt === 'string' ? data.nextScanAt : null,
      intervalHours: Number(data.intervalHours) || 24,
      status: data.status === 'ok' || data.status === 'stale' ? data.status : 'ok',
    };
  } catch {
    return null;
  }
}

async function fetchDirectlyFromGithub(): Promise<GithubScanPayload | null> {
  try {
    const response = await fetch(DIRECT_GITHUB_URL, {
      method: 'GET',
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!response.ok) return null;
    const raw = (await response.json()) as unknown;
    const repos = normalizeDirectGithubApiRepos(raw);
    const nowIso = new Date().toISOString();
    return {
      owner: GITHUB_OWNER,
      repos,
      lastScannedAt: nowIso,
      nextScanAt: new Date(Date.now() + DAILY_SCAN_INTERVAL_MS).toISOString(),
      intervalHours: 24,
      status: 'ok',
    };
  } catch {
    return null;
  }
}

export interface PortfolioProjectsState {
  projects: ProjectItem[];
  newRepoCount: number;
  lastScannedAt: string | null;
  isScanning: boolean;
  scanNow: () => Promise<void>;
}

/**
 * Provides the unified list of curated portfolio projects + daily scanned GitHub
 * repositories. Automatically syncs with the server's 24-hour scanner (with a clean
 * client-side daily cache and direct GitHub fallback).
 */
export function usePortfolioProjects(): PortfolioProjectsState {
  const initialCache = useMemo(() => readLocalCache(), []);
  const [repos, setRepos] = useState<ScannedGithubRepo[]>(() => initialCache?.repos ?? []);
  const [lastScannedAt, setLastScannedAt] = useState<string | null>(
    () => initialCache?.lastScannedAt ?? null,
  );
  const [isScanning, setIsScanning] = useState(false);

  const performScan = useCallback(async (forceScan: boolean) => {
    setIsScanning(true);
    try {
      let payload = await fetchFromBackend(forceScan);

      if (!payload) {
        const cached = readLocalCache();
        const cacheFresh =
          cached && Date.now() - cached.cachedAt < DAILY_SCAN_INTERVAL_MS;
        if (!forceScan && cacheFresh) {
          setRepos(cached.repos);
          setLastScannedAt(cached.lastScannedAt);
          return;
        }
        payload = await fetchDirectlyFromGithub();
      }

      if (payload && payload.repos.length > 0) {
        const scannedIso = payload.lastScannedAt ?? new Date().toISOString();
        setRepos(payload.repos);
        setLastScannedAt(scannedIso);
        writeLocalCache(payload.repos, scannedIso);
      }
    } finally {
      setIsScanning(false);
    }
  }, []);

  useEffect(() => {
    void performScan(false);
    const dailyInterval = window.setInterval(() => {
      void performScan(false);
    }, DAILY_SCAN_INTERVAL_MS);
    return () => window.clearInterval(dailyInterval);
  }, [performScan]);

  const { projects, newRepoCount } = useMemo(
    () => mergeCuratedAndGithubProjects(repos),
    [repos],
  );

  const scanNow = useCallback(async () => {
    await performScan(true);
  }, [performScan]);

  return {
    projects,
    newRepoCount,
    lastScannedAt,
    isScanning,
    scanNow,
  };
}
