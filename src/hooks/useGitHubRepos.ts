import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  homepage: string | null;
  topics?: string[];
  updated_at: string;
  fork: boolean;
  archived: boolean;
}

export interface GitHubProfileStats {
  public_repos: number;
  followers: number;
  avatar_url: string;
}

interface UseGitHubReposResult {
  repos: GitHubRepo[];
  profileStats: GitHubProfileStats | null;
  loading: boolean;
  error: boolean;
  findMatchingRepo: (keywords: string[]) => GitHubRepo | undefined;
}

export function useGitHubRepos(): UseGitHubReposResult {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [profileStats, setProfileStats] = useState<GitHubProfileStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const username = PROFILE.githubUsername;

    async function fetchGitHubData() {
      try {
        setLoading(true);
        setError(false);

        const [reposRes, userRes] = await Promise.all([
          fetch(
            `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`,
            {
              signal: controller.signal,
              headers: { Accept: 'application/vnd.github+json' },
            }
          ),
          fetch(`https://api.github.com/users/${username}`, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }),
        ]);

        if (!reposRes.ok) {
          throw new Error(`GitHub API returned ${reposRes.status}`);
        }

        const reposData: GitHubRepo[] = await reposRes.json();
        const filtered = reposData
          .filter((r) => !r.fork && !r.archived && r.name.toLowerCase() !== username.toLowerCase())
          .sort((a, b) => {
            if (b.stargazers_count !== a.stargazers_count) {
              return b.stargazers_count - a.stargazers_count;
            }
            return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
          });

        setRepos(filtered);

        if (userRes.ok) {
          const userData = await userRes.json();
          setProfileStats({
            public_repos: userData.public_repos ?? filtered.length,
            followers: userData.followers ?? 0,
            avatar_url: userData.avatar_url ?? '',
          });
        }
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchGitHubData();
    return () => controller.abort();
  }, []);

  const findMatchingRepo = (keywords: string[]): GitHubRepo | undefined => {
    if (repos.length === 0) return undefined;
    const loweredKeywords = keywords.map((k) => k.toLowerCase());
    return repos.find((repo) => {
      const target = `${repo.name} ${repo.description ?? ''}`.toLowerCase();
      return loweredKeywords.some((kw) => target.includes(kw));
    });
  };

  return { repos, profileStats, loading, error, findMatchingRepo };
}
