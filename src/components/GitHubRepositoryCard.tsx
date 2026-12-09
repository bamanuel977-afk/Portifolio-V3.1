import { ArrowUpRight, GitFork, Star } from 'lucide-react';
import { GitHubRepository } from '../services/githubService';

interface GitHubRepositoryCardProps {
  repo: GitHubRepository;
}

function formatUpdatedDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return 'Unavailable';
  }
}

export function GitHubRepositoryCard({ repo }: GitHubRepositoryCardProps) {
  return (
    <article className="flex flex-col justify-between gap-4 p-6 rounded-xl bg-[#101010] hairline-border transition-colors duration-200 hover:border-[#D7FF00]/50">
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold text-[#FFFFFF] break-words">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D7FF00] transition-colors inline-flex items-center gap-1.5"
            >
              <span>{repo.name}</span>
              <ArrowUpRight className="w-4 h-4 text-[#D7FF00] shrink-0" />
            </a>
          </h3>
          {repo.fork && (
            <span className="text-xs text-[#A3A3A3] whitespace-nowrap shrink-0">
              Fork
            </span>
          )}
        </div>

        <p className="text-sm text-[#A3A3A3] leading-relaxed">
          {repo.description || 'No description provided on GitHub.'}
        </p>
      </div>

      <div className="pt-4 hairline-t flex flex-wrap items-center justify-between gap-3 text-xs text-[#A3A3A3] font-mono tabular-nums">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-[#D7FF00]">{repo.language || 'Other'}</span>
          <span aria-hidden="true" className="text-[#A3A3A3]/40">·</span>
          <span className="inline-flex items-center gap-1" title="Stars">
            <Star className="w-3.5 h-3.5 text-[#FFFFFF]" />
            {repo.stargazers_count}
          </span>
          <span aria-hidden="true" className="text-[#A3A3A3]/40">·</span>
          <span className="inline-flex items-center gap-1" title="Forks">
            <GitFork className="w-3.5 h-3.5 text-[#A3A3A3]" />
            {repo.forks_count}
          </span>
        </div>

        <span>{formatUpdatedDate(repo.updated_at)}</span>
      </div>
    </article>
  );
}
