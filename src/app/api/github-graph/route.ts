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

async function readCalendar(token?: string) {
  const options = { cache: 'force-cache' as const, next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) };

  // Local builds and previews can use the public calendar without credentials.
  if (!token) {
    const response = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
      options,
    );
    if (!response.ok) throw new Error('Public calendar unavailable');
    const payload: { total: { lastYear: number }; contributions: ContributionDay[] } = await response.json();
    return { total: payload.total.lastYear, days: payload.contributions };
  }

  const response = await fetch('https://api.github.com/graphql', {
    ...options,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ query: QUERY, variables: { username: GITHUB_USERNAME } }),
  });
  if (!response.ok) throw new Error('GitHub calendar unavailable');

  const payload: GitHubResponse = await response.json();
  const calendar = payload.data?.user?.contributionsCollection?.contributionCalendar;
  if (payload.errors?.length || !calendar) throw new Error('Invalid calendar');

  return {
    total: calendar.totalContributions,
    days: calendar.weeks.flatMap(week => week.contributionDays.map(day => ({
      date: day.date,
      count: day.contributionCount,
      level: LEVELS[day.contributionLevel],
    }))),
  };
}

export async function GET() {
  try {
    const { total, days } = await readCalendar(process.env.GITHUB_TOKEN);
    if (!Array.isArray(days) || days.length < 365 || days.length > 372) return unavailable();

    const weeks: { days: ContributionDay[] }[] = [];
    let sum = 0;
    let previous: number | undefined;
    for (const { date, count, level } of days) {
      const time = Date.parse(date);
      if (
        !Number.isFinite(time) || new Date(time).toISOString().slice(0, 10) !== date ||
        (previous !== undefined && time - previous !== 86_400_000) ||
        !Number.isSafeInteger(count) || count < 0 ||
        !Number.isInteger(level) || level < 0 || level > 4
      ) return unavailable();

      if (!weeks.length || new Date(time).getUTCDay() === 0) weeks.push({ days: [] });
      weeks[weeks.length - 1].days.push({ date, count, level });
      previous = time;
      sum += count;
    }
    if (sum !== total) return unavailable();

    return NextResponse.json({ totalContributions: total, weeks });
  } catch {
    return unavailable();
  }
}
