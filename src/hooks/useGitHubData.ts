// ============================================================
// useGitHubData — Fetch GitHub profile and repos
// ============================================================

import { useEffect, useState } from 'react';
import type { GitHubUser, GitHubRepo } from '../types';

interface GitHubData {
  user: GitHubUser | null;
  repos: GitHubRepo[];
  loading: boolean;
  error: string | null;
  languages: Record<string, number>;
  totalStars: number;
}

export function useGitHubData(username: string): GitHubData {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [languages, setLanguages] = useState<Record<string, number>>({});
  const [totalStars, setTotalStars] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Fetch user and repos in parallel
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=20`),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('Failed to fetch GitHub data');
        }

        const userData: GitHubUser = await userRes.json();
        const reposData: GitHubRepo[] = await reposRes.json();

        setUser(userData);
        setRepos(reposData);

        // Calculate language distribution
        const langCount: Record<string, number> = {};
        let stars = 0;
        reposData.forEach((repo) => {
          if (repo.language) {
            langCount[repo.language] = (langCount[repo.language] || 0) + 1;
          }
          stars += repo.stargazers_count;
        });
        setLanguages(langCount);
        setTotalStars(stars);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [username]);

  return { user, repos, loading, error, languages, totalStars };
}
