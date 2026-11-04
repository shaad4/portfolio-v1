import { NextResponse } from 'next/server';
import type { ContributionDay } from '@/types';

const GITHUB_USERNAME = 'shaad4';
const LEVELS: Record<string, ContributionDay['level']> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

const QUERY = `
  query ($username: String!) {
    user(login: $username) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

interface GitHubCalendar {
  totalContributions: number;
  weeks: {
    contributionDays: {
      date: string;
      contributionCount: number;
      contributionLevel: string;
    }[];
  }[];
}

interface GitHubResponse {
  errors?: unknown[];
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: GitHubCalendar;
      };
    };
  };
}

function unavailable() {
  return NextResponse.json({ available: false }, {
    status: 503,
    headers: { 'Cache-Control': 'no-store' },
  });
}

export async function GET() {
  // Supplied server-side through the deployment environment (Vercel).
  const token = process.env.GITHUB_TOKEN;
  if (!token) return unavailable();

  try {
    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ query: QUERY, variables: { username: GITHUB_USERNAME } }),
      cache: 'force-cache',
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return unavailable();

    const payload: GitHubResponse = await response.json();
    const calendar = payload.data?.user?.contributionsCollection?.contributionCalendar;
    if (payload.errors?.length || !calendar || !Number.isInteger(calendar.totalContributions) || calendar.totalContributions < 0 || !Array.isArray(calendar.weeks) || calendar.weeks.length === 0) {
      return unavailable();
    }

    const weeks = calendar.weeks.map((week) => ({
      days: week.contributionDays.map((day): ContributionDay => {
        const level = LEVELS[day.contributionLevel];
        if (!/^\d{4}-\d{2}-\d{2}$/.test(day.date) || !Number.isFinite(Date.parse(day.date)) || !Number.isInteger(day.contributionCount) || day.contributionCount < 0 || !Number.isInteger(level)) {
          throw new Error('Invalid contribution data');
        }
        return { date: day.date, count: day.contributionCount, level };
      }),
    }));
    if (weeks.some((week) => week.days.length === 0)) return unavailable();

    return NextResponse.json({ totalContributions: calendar.totalContributions, weeks });
  } catch {
    return unavailable();
  }
}
