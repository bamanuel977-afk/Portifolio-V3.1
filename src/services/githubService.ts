export interface GitHubUserProfile {
  login: string;
  name: string | null;
  avatar_url: string | null;
  bio: string | null;
  html_url: string;
  public_repos: number | null;
  followers: number | null;
  following: number | null;
  location: string | null;
  blog: string | null;
  created_at: string | null;
}

export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  pushed_at: string | null;
  fork: boolean;
  topics?: string[];
}

export interface GitHubDataPayload {
  user: GitHubUserProfile;
  repos: GitHubRepository[];
  fetchedAt: number;
  fromCache: boolean;
}

export interface GitHubFetchError {
  message: string;
  isRateLimited: boolean;
  resetAt?: string;
}

const GITHUB_USERNAME = 'bamanuel977-afk';
const CACHE_KEY = `gh_public_cache_${GITHUB_USERNAME}_v1`;
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

function readCache(): GitHubDataPayload | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GitHubDataPayload;
    if (!parsed || typeof parsed.fetchedAt !== 'number') return null;
    if (Date.now() - parsed.fetchedAt > CACHE_TTL_MS) return null;
    return { ...parsed, fromCache: true };
  } catch {
    return null;
  }
}

function writeCache(payload: GitHubDataPayload): void {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ...payload, fromCache: false }));
  } catch {
    // Storage unavailable or quota exceeded; skip silently
  }
}

function formatRateReset(resetHeader: string | null): string | undefined {
  if (!resetHeader) return undefined;
  const epochSec = Number(resetHeader);
  if (!Number.isFinite(epochSec)) return undefined;
  return new Date(epochSec * 1000).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export async function fetchPublicGitHubData(
  forceRefresh = false,
): Promise<GitHubDataPayload> {
  if (!forceRefresh) {
    const cached = readCache();
    if (cached) return cached;
  }

  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
  };

  const [userRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers }),
    fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
      { headers },
    ),
  ]);

  if (userRes.status === 403 || reposRes.status === 403) {
    const resetHeader =
      userRes.headers.get('x-ratelimit-reset') ||
      reposRes.headers.get('x-ratelimit-reset');
    const resetAt = formatRateReset(resetHeader);
    const err: GitHubFetchError = {
      message: resetAt
        ? `GitHub public API rate limit reached for this network. Normal access resumes around ${resetAt}. You can still open the profile directly on GitHub.`
        : 'GitHub public API rate limit reached temporarily. Please try refreshing shortly or view the profile directly on GitHub.',
      isRateLimited: true,
      resetAt,
    };
    throw err;
  }

  if (!userRes.ok) {
    const err: GitHubFetchError = {
      message: `Unable to load public GitHub profile right now (HTTP ${userRes.status}). Public data may be temporarily unavailable.`,
      isRateLimited: false,
    };
    throw err;
  }

  const userJson = (await userRes.json()) as Partial<GitHubUserProfile>;
  const reposJson = reposRes.ok
    ? ((await reposRes.json()) as GitHubRepository[])
    : [];

  const user: GitHubUserProfile = {
    login: userJson.login || GITHUB_USERNAME,
    name: typeof userJson.name === 'string' ? userJson.name : null,
    avatar_url: typeof userJson.avatar_url === 'string' ? userJson.avatar_url : null,
    bio: typeof userJson.bio === 'string' ? userJson.bio : null,
    html_url:
      typeof userJson.html_url === 'string'
        ? userJson.html_url
        : `https://github.com/${GITHUB_USERNAME}`,
    public_repos:
      typeof userJson.public_repos === 'number' ? userJson.public_repos : null,
    followers: typeof userJson.followers === 'number' ? userJson.followers : null,
    following: typeof userJson.following === 'number' ? userJson.following : null,
    location: typeof userJson.location === 'string' ? userJson.location : null,
    blog: typeof userJson.blog === 'string' ? userJson.blog : null,
    created_at: typeof userJson.created_at === 'string' ? userJson.created_at : null,
  };

  const payload: GitHubDataPayload = {
    user,
    repos: Array.isArray(reposJson) ? reposJson : [],
    fetchedAt: Date.now(),
    fromCache: false,
  };

  writeCache(payload);
  return payload;
}
