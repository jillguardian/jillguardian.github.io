const token = process.env.GITHUB_TOKEN;

const headers = {
  Accept: "application/vnd.github+json",
  ...(token && { Authorization: `Bearer ${token}` }),
};

const cacheLifetimeMs = 5 * 60 * 1000;
const cache = new Map<string, { loadedAt: number; value: Promise<unknown> }>();

function cached<T>(key: string, load: () => Promise<T>): Promise<T> {
  const entry = cache.get(key);
  if (entry && Date.now() - entry.loadedAt < cacheLifetimeMs) {
    return entry.value as Promise<T>;
  }
  const value = load();
  cache.set(key, { loadedAt: Date.now(), value });
  return value;
}

// A deploy must never publish a page with empty GitHub data, so CI fails loudly;
// local builds fall back to empty values so a rate limit doesn't block development.
function failOrFallback(reason: string): null {
  if (process.env.CI) throw new Error(`GitHub data unavailable: ${reason}`);
  return null;
}

async function getJson<T>(url: string): Promise<T | null> {
  try {
    const response = await fetch(url, { headers });
    if (!response.ok)
      return failOrFallback(`${url} returned ${response.status}`);
    return (await response.json()) as T;
  } catch (error) {
    if (process.env.CI) throw error;
    return null;
  }
}

export interface RepoInfo {
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number | null;
  forks: number | null;
  pushedAt: string | null;
}

interface RepoResponse {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
}

export const fetchRepo = (fullName: string): Promise<RepoInfo> =>
  cached(`repo:${fullName}`, async () => {
    const repo = await getJson<RepoResponse>(
      `https://api.github.com/repos/${fullName}`,
    );
    if (!repo) {
      return {
        name: fullName.split("/")[1],
        url: `https://github.com/${fullName}`,
        description: null,
        language: null,
        stars: null,
        forks: null,
        pushedAt: null,
      };
    }
    return {
      name: repo.name,
      url: repo.html_url,
      description: repo.description,
      language: repo.language,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      pushedAt: repo.pushed_at,
    };
  });

export interface ProfileInfo {
  login: string;
  url: string;
  followers: number | null;
  publicRepos: number | null;
  totalStars: number | null;
  commitsLastYear: number | null;
}

interface UserResponse {
  html_url: string;
  followers: number;
  public_repos: number;
}

async function fetchCommitsLastYear(login: string): Promise<number | null> {
  if (!token) return null;
  try {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers,
      body: JSON.stringify({
        query: `query($login: String!) { user(login: $login) { contributionsCollection { totalCommitContributions } } }`,
        variables: { login },
      }),
    });
    if (!response.ok)
      return failOrFallback(`GraphQL returned ${response.status}`);
    const body = await response.json();
    const commits =
      body?.data?.user?.contributionsCollection?.totalCommitContributions;
    return commits ?? failOrFallback("GraphQL returned no commit count");
  } catch (error) {
    if (process.env.CI) throw error;
    return null;
  }
}

export const fetchProfile = (login: string): Promise<ProfileInfo> =>
  cached(`profile:${login}`, async () => {
    const [user, repos, commitsLastYear] = await Promise.all([
      getJson<UserResponse>(`https://api.github.com/users/${login}`),
      getJson<{ stargazers_count: number }[]>(
        `https://api.github.com/users/${login}/repos?per_page=100&type=owner`,
      ),
      fetchCommitsLastYear(login),
    ]);
    return {
      login,
      url: user?.html_url ?? `https://github.com/${login}`,
      followers: user?.followers ?? null,
      publicRepos: user?.public_repos ?? null,
      totalStars: repos
        ? repos.reduce((sum, repo) => sum + repo.stargazers_count, 0)
        : null,
      commitsLastYear,
    };
  });
