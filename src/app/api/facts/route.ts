import { dailySelection, factDay } from '@/lib/factDeck';
import { dailyModel, downloadFact, researchFacts } from '@/lib/factSources';

async function request(url: string) {
  const response = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(4500) });
  if (!response.ok) throw new Error('Fact source unavailable');
  return response;
}

export async function GET() {
  const { day, nextMidnight } = factDay(Date.now());
  const { id } = dailyModel(day);
  const [research, stats] = await Promise.all([
    request('https://news.mit.edu/rss/topic/artificial-intelligence2')
      .then(response => response.text())
      .then(xml => researchFacts(xml, Date.now()))
      .catch(() => []),
    request(`https://huggingface.co/api/models/${id}?expand=downloads`)
      .then(response => response.json())
      .then(data => downloadFact(day, data))
      .catch(() => []),
  ]);
  const facts = [
    ...dailySelection(research.slice(0, 2), 1, day),
    ...dailySelection(research.slice(2, 10), 2, day),
    ...stats,
  ];

  // Refresh on the first visit each Kerala day. Retry partial outages sooner.
  const untilMidnight = Math.max(0, Math.floor((nextMidnight - Date.now()) / 1000));
  const ttl = research.length && stats.length ? untilMidnight : Math.min(untilMidnight, 900);
  return Response.json({ day, facts }, {
    headers: { 'Cache-Control': `public, max-age=${ttl}, s-maxage=${ttl}, must-revalidate` },
  });
}
