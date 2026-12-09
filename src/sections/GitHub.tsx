import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  ExternalLink,
  RefreshCw,
  Search,
  User,
} from 'lucide-react';
import {
  fetchPublicGitHubData,
  GitHubDataPayload,
  GitHubFetchError,
} from '../services/githubService';
import { GitHubRepositoryCard } from '../components/GitHubRepositoryCard';
import { profile } from '../data/profile';

type SortMode = 'updated' | 'stars' | 'name';

function formatStat(val: number | null | undefined): string {
  return typeof val === 'number' ? String(val) : '—';
}

export function GitHubSection() {
  const [data, setData] = useState<GitHubDataPayload | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<GitHubFetchError | null>(null);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedLang, setSelectedLang] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortMode>('updated');

  const loadGitHub = useCallback(async (forceRefresh = false) => {
    if (forceRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const payload = await fetchPublicGitHubData(forceRefresh);
      setData(payload);
    } catch (err) {
      const ghErr = err as Partial<GitHubFetchError>;
      setError({
        message:
          ghErr?.message ||
          'Public GitHub data is temporarily unavailable. You can view repositories directly on GitHub.',
        isRateLimited: Boolean(ghErr?.isRateLimited),
        resetAt: ghErr?.resetAt,
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadGitHub(false);
  }, [loadGitHub]);

  const languages = useMemo(() => {
    if (!data?.repos) return [];
    const counts = new Map<string, number>();
    for (const repo of data.repos) {
      const lang = repo.language || 'Other';
      counts.set(lang, (counts.get(lang) || 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([lang]) => lang);
  }, [data?.repos]);

  const filteredRepos = useMemo(() => {
    if (!data?.repos) return [];
    const q = searchQuery.trim().toLowerCase();

    return [...data.repos]
      .filter((repo) => {
        if (selectedLang !== 'All') {
          const repoLang = repo.language || 'Other';
          if (repoLang !== selectedLang) return false;
        }
        if (!q) return true;
        return (
          repo.name.toLowerCase().includes(q) ||
          (repo.description || '').toLowerCase().includes(q) ||
          (repo.language || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sortBy === 'stars') {
          return b.stargazers_count - a.stargazers_count || a.name.localeCompare(b.name);
        }
        if (sortBy === 'name') {
          return a.name.localeCompare(b.name);
        }
        return (
          new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
        );
      });
  }, [data?.repos, searchQuery, selectedLang, sortBy]);

  return (
    <section id="github" className="py-16 sm:py-20 hairline-t">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#FFFFFF]">
              GitHub
            </h2>
            <p className="text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
              Live public repositories from{' '}
              <span className="font-mono text-[#FFFFFF]">@{profile.githubUsername}</span>{' '}
              ({profile.githubDisplayIdentity}).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => loadGitHub(true)}
              disabled={loading || refreshing}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#000000] hairline-border text-xs font-medium text-[#FFFFFF] hover:border-[#D7FF00]/60 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#D7FF00] ${refreshing ? 'animate-spin' : ''}`} />
              <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
            </button>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#D7FF00] text-[#000000] text-xs font-semibold hover:bg-[#E6FF66] transition-colors whitespace-nowrap shrink-0"
            >
              <span>GitHub Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Loading state */}
        {loading && (
          <div className="space-y-6" role="status" aria-live="polite">
            <div className="p-6 rounded-xl bg-[#101010] hairline-border animate-pulse h-28" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="p-6 rounded-xl bg-[#101010] hairline-border animate-pulse h-40" />
              ))}
            </div>
          </div>
        )}

        {/* Friendly error / rate-limit fallback */}
        {!loading && error && (
          <div
            role="alert"
            className="p-7 rounded-xl bg-[#101010] hairline-border space-y-4"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#D7FF00] shrink-0 mt-0.5" />
              <div className="space-y-1.5">
                <h3 className="text-base font-semibold text-[#FFFFFF]">
                  {error.isRateLimited
                    ? 'GitHub API rate limit reached'
                    : 'GitHub data temporarily unavailable'}
                </h3>
                <p className="text-sm text-[#A3A3A3] leading-relaxed">{error.message}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => loadGitHub(true)}
                className="px-4 py-2 rounded-lg bg-[#000000] hairline-border text-xs font-medium text-[#FFFFFF] hover:border-[#D7FF00]/60 transition-colors cursor-pointer"
              >
                Try Again
              </button>
              <a
                href={`${profile.githubUrl}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#D7FF00] text-[#000000] text-xs font-semibold hover:bg-[#E6FF66] transition-colors"
              >
                <span>Open on GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Live GitHub profile summary + repository explorer */}
        {!loading && data && (
          <div className="space-y-8">
            <div className="p-6 rounded-xl bg-[#101010] hairline-border flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                {data.user.avatar_url ? (
                  <img
                    src={data.user.avatar_url}
                    alt={`${data.user.login} GitHub avatar`}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-xl object-cover hairline-border shrink-0"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-xl bg-[#000000] hairline-border flex items-center justify-center shrink-0">
                    <User className="w-6 h-6 text-[#D7FF00]" />
                  </div>
                )}

                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <h3 className="text-lg font-semibold text-[#FFFFFF]">
                      {data.user.name || profile.githubDisplayIdentity}
                    </h3>
                    <span className="font-mono text-xs text-[#D7FF00]">
                      @{data.user.login}
                    </span>
                  </div>
                  {data.user.bio && (
                    <p className="text-sm text-[#A3A3A3] leading-relaxed">{data.user.bio}</p>
                  )}
                </div>
              </div>

              <dl className="grid grid-cols-3 gap-6 sm:gap-8 pt-4 lg:pt-0 hairline-t lg:border-t-0 lg:pl-8 lg:border-l lg:border-[#292929] shrink-0">
                <div>
                  <dt className="text-xs text-[#A3A3A3]">Public Repos</dt>
                  <dd className="text-2xl font-semibold font-mono tabular-nums text-[#FFFFFF] mt-1">
                    {formatStat(data.user.public_repos)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#A3A3A3]">Followers</dt>
                  <dd className="text-2xl font-semibold font-mono tabular-nums text-[#FFFFFF] mt-1">
                    {formatStat(data.user.followers)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#A3A3A3]">Following</dt>
                  <dd className="text-2xl font-semibold font-mono tabular-nums text-[#FFFFFF] mt-1">
                    {formatStat(data.user.following)}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Search, language filter, and sort controls */}
            {data.repos.length > 0 && (
              <div className="space-y-4">
                <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
                  <div className="relative flex-1 max-w-md">
                    <Search className="w-4 h-4 text-[#A3A3A3] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search repositories..."
                      aria-label="Search public repositories"
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#101010] hairline-border text-sm text-[#FFFFFF] placeholder:text-[#A3A3A3]/60 focus:border-[#D7FF00] focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <label className="text-xs text-[#A3A3A3]" htmlFor="gh-sort-select">
                      Sort
                    </label>
                    <select
                      id="gh-sort-select"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortMode)}
                      className="px-3.5 py-2.5 rounded-lg bg-[#101010] hairline-border text-xs font-medium text-[#FFFFFF] focus:border-[#D7FF00] focus:outline-none cursor-pointer"
                    >
                      <option value="updated">Recently Updated</option>
                      <option value="stars">Most Stars</option>
                      <option value="name">Alphabetical</option>
                    </select>

                    <a
                      href={`${profile.githubUrl}?tab=repositories`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-[#000000] hairline-border text-xs font-medium text-[#FFFFFF] hover:border-[#D7FF00]/60 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>All Repositories</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#D7FF00]" />
                    </a>
                  </div>
                </div>

                {languages.length > 0 && (
                  <div
                    className="flex flex-wrap items-center gap-1.5"
                    role="group"
                    aria-label="Filter repositories by language"
                  >
                    {['All', ...languages].map((lang) => {
                      const active = selectedLang === lang;
                      return (
                        <button
                          key={lang}
                          type="button"
                          onClick={() => setSelectedLang(lang)}
                          className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-[#D7FF00] text-[#000000]'
                              : 'bg-[#101010] text-[#A3A3A3] hover:text-[#FFFFFF] hairline-border'
                          }`}
                        >
                          {lang}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {filteredRepos.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredRepos.map((repo) => (
                  <GitHubRepositoryCard key={repo.id} repo={repo} />
                ))}
              </div>
            ) : (
              <div className="p-8 rounded-xl bg-[#101010] hairline-border text-center space-y-2">
                <p className="text-sm text-[#FFFFFF]">
                  {data.repos.length === 0
                    ? 'No public repositories are published on this account yet.'
                    : 'No repositories matched your filter.'}
                </p>
                {data.repos.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedLang('All');
                    }}
                    className="text-xs font-medium text-[#D7FF00] hover:text-[#E6FF66] underline underline-offset-4 cursor-pointer"
                  >
                    Reset filters
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
