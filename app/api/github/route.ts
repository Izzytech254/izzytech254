import { NextResponse } from 'next/server';
import { PORTFOLIO_DATA, type ProjectItem } from '@/data/portfolio';

interface GitHubRepoApi {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  homepage: string | null;
  topics?: string[];
  updated_at: string;
  fork: boolean;
}

const PREVIEW_IMAGES = [
  '/images/event-nairobi-summit.jpg',
  '/images/event-zindi-datathon.jpg',
  '/images/journey-cs-campus.jpg',
  '/images/journey-hackathon-build.jpg',
  '/images/event-pycon-talk.jpg',
  '/images/event-builder-meetup.jpg',
];

export async function GET() {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);

    const response = await fetch(
      'https://api.github.com/users/izzytech254/repos?sort=updated&per_page=8',
      {
        headers: {
          Accept: 'application/vnd.github+json',
          'User-Agent': 'izzytech254-portfolio',
        },
        signal: controller.signal,
        next: { revalidate: 1800 },
      }
    );

    clearTimeout(timer);

    if (!response.ok) {
      return NextResponse.json({
        source: 'fallback',
        projects: PORTFOLIO_DATA.fallbackProjects,
      });
    }

    const repos = (await response.json()) as GitHubRepoApi[];
    const nonForks = Array.isArray(repos)
      ? repos.filter((repo) => !repo.fork).slice(0, 6)
      : [];

    if (nonForks.length === 0) {
      return NextResponse.json({
        source: 'fallback',
        projects: PORTFOLIO_DATA.fallbackProjects,
      });
    }

    const mapped: ProjectItem[] = nonForks.map((repo, index) => ({
      id: String(repo.id),
      name: repo.name,
      description:
        repo.description ||
        'Open-source software engineering repository by Israel Nicodemus (@izzytech254).',
      language: repo.language || 'TypeScript',
      stars: repo.stargazers_count ?? 0,
      forks: repo.forks_count ?? 0,
      url: repo.html_url,
      homepage: repo.homepage || undefined,
      topics:
        Array.isArray(repo.topics) && repo.topics.length > 0
          ? repo.topics.slice(0, 4)
          : [repo.language?.toLowerCase() || 'code', 'izzytech254'],
      updatedAt: repo.updated_at ? repo.updated_at.slice(0, 10) : '2026',
      previewImage: PREVIEW_IMAGES[index % PREVIEW_IMAGES.length],
      details:
        repo.description ||
        `Public repository maintained by @izzytech254 on GitHub (${repo.language || 'Code'}). Click to inspect source, commits, and documentation.`,
    }));

    return NextResponse.json({
      source: 'github',
      projects: mapped,
    });
  } catch {
    return NextResponse.json({
      source: 'fallback',
      projects: PORTFOLIO_DATA.fallbackProjects,
    });
  }
}
