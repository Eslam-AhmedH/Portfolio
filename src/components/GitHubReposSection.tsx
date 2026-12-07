import { useMemo, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import type { GitHubRepo } from '../hooks/useGitHubRepos';
import { ArrowUpRightIcon, GitForkIcon, GitHubIcon, StarIcon } from './Icons';

interface GitHubReposSectionProps {
  repos: GitHubRepo[];
  loading: boolean;
  error: boolean;
}

const LANGUAGE_COLORS: Record<string, string> = {
  'C#': 'bg-emerald-400',
  Java: 'bg-amber-400',
  PHP: 'bg-indigo-400',
  TypeScript: 'bg-blue-400',
  JavaScript: 'bg-yellow-300',
  'C++': 'bg-rose-400',
  Python: 'bg-sky-400',
  HTML: 'bg-orange-400',
  CSS: 'bg-purple-400',
};

function formatUpdatedDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

export function GitHubReposSection({ repos, loading, error }: GitHubReposSectionProps) {
  const [selectedLang, setSelectedLang] = useState<string>('All');

  const languages = useMemo(() => {
    const langs = Array.from(
      new Set(repos.map((r) => r.language).filter((l): l is string => Boolean(l)))
    );
    return ['All', ...langs.slice(0, 6)];
  }, [repos]);

  const displayedRepos = useMemo(() => {
    const filtered =
      selectedLang === 'All'
        ? repos
        : repos.filter((r) => r.language === selectedLang);
    return filtered.slice(0, 6);
  }, [repos, selectedLang]);

  return (
    <section id="repositories" className="py-20 border-t border-slate-800/60">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-blue-400 mb-2">
              03. Open Source & Code
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Latest GitHub Repositories
            </h2>
            <p className="text-slate-400 mt-2 max-w-2xl">
              Synced live from{' '}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="text-blue-400 hover:text-blue-300 font-mono underline underline-offset-4"
              >
                github.com/{PROFILE.githubUsername}
              </a>
              .
            </p>
          </div>

          <a
            href={`${PROFILE.githubUrl}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-sm font-medium text-white border border-slate-800 transition-colors"
          >
            <GitHubIcon className="w-4 h-4" />
            <span>View All Repositories</span>
            <ArrowUpRightIcon className="w-4 h-4 text-slate-400" />
          </a>
        </div>

        {/* Language Filter Pills */}
        {!loading && !error && languages.length > 2 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {languages.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setSelectedLang(lang)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer border ${
                  selectedLang === lang
                    ? 'bg-blue-500/15 text-blue-300 border-blue-500/40'
                    : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        )}

        {/* Loading Skeleton */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-44 rounded-2xl bg-slate-900/60 border border-slate-800/80 p-6 animate-pulse"
              >
                <div className="h-5 w-2/3 bg-slate-800 rounded mb-3" />
                <div className="h-3 w-full bg-slate-800/80 rounded mb-2" />
                <div className="h-3 w-4/5 bg-slate-800/80 rounded" />
              </div>
            ))}
          </div>
        )}

        {/* Loaded Repositories */}
        {!loading && !error && displayedRepos.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayedRepos.map((repo) => {
              const langColor =
                (repo.language && LANGUAGE_COLORS[repo.language]) || 'bg-slate-400';

              return (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-2xl bg-[#0B1120]/80 border border-slate-800/80 hover:border-blue-500/40 p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2 min-w-0">
                        <GitHubIcon className="w-4 h-4 text-slate-400 shrink-0" />
                        <h3 className="font-mono text-sm font-semibold text-white group-hover:text-blue-400 transition-colors truncate">
                          {repo.name}
                        </h3>
                      </div>
                      <ArrowUpRightIcon className="w-4 h-4 text-slate-500 group-hover:text-blue-400 shrink-0 transition-colors" />
                    </div>

                    <p className="text-sm text-slate-400 line-clamp-3 leading-relaxed mb-5">
                      {repo.description ||
                        'Software engineering project repository on GitHub.'}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-3 border-t border-slate-800/70">
                    <div className="flex items-center gap-3">
                      {repo.language && (
                        <span className="inline-flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full ${langColor}`} />
                          {repo.language}
                        </span>
                      )}
                      {repo.stargazers_count > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <StarIcon className="w-3.5 h-3.5" />
                          {repo.stargazers_count}
                        </span>
                      )}
                      {repo.forks_count > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <GitForkIcon className="w-3.5 h-3.5" />
                          {repo.forks_count}
                        </span>
                      )}
                    </div>
                    <span className="text-slate-500">
                      {formatUpdatedDate(repo.updated_at)}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        )}

        {/* Graceful Fallback if API unavailable or empty */}
        {!loading && (error || displayedRepos.length === 0) && (
          <div className="rounded-2xl bg-[#0B1120]/80 border border-slate-800/80 p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-semibold text-white">
                Explore All Source Code on GitHub
              </h3>
              <p className="text-sm text-slate-400 mt-1 max-w-xl">
                Browse full repositories, architecture documentation, Docker setups, and commit history directly on my GitHub profile.
              </p>
            </div>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors shrink-0"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>Open github.com/{PROFILE.githubUsername}</span>
              <ArrowUpRightIcon className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
