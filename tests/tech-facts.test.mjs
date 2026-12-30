import test from 'node:test';
import assert from 'node:assert/strict';
import { techFacts } from '../src/data/techFacts.ts';
import { createFactDeck, dailySelection, factDay } from '../src/lib/factDeck.ts';
import { dailyModel, downloadFact, researchFacts } from '../src/lib/factSources.ts';

const midnight = Date.parse('2026-01-01T00:00:00+05:30');
const today = factDay(midnight).day;
const draw = (deck, day, count) => Array.from({ length: count }, () => deck.draw(day).url);

test('the offline selection changes at midnight in Kerala', () => {
  assert.deepEqual(factDay(midnight - 1), { day: today - 1, nextMidnight: midnight });
  assert.equal(factDay(midnight).nextMidnight, midnight + 86_400_000);
  assert.equal(new Set(techFacts.map(fact => fact.url)).size, techFacts.length);
  const deck = createFactDeck(techFacts);
  const before = draw(deck, today - 1, 10);
  const after = draw(deck, today, 10);
  assert.equal(new Set([...before, ...after]).size, 20);
  assert.deepEqual(dailySelection([], 3, today), []);
});

test('the first draw is random and shuffling avoids repeats, including at the boundary', t => {
  const random = t.mock.method(Math, 'random', () => 0);
  const a = createFactDeck(techFacts);
  const first = a.draw(today);
  random.mock.mockImplementation(() => 0.999);
  const b = createFactDeck(techFacts);
  assert.notEqual(first.url, b.draw(today).url);
  const round = [first.url, ...draw(a, today, 9)];
  assert.equal(new Set(round).size, 10);
  random.mock.mockImplementation(() => 0);
  assert.notEqual(a.draw(today).url, round.at(-1));
});

test('a late update joins the current round without resetting progress or reviving yesterday', () => {
  const deck = createFactDeck(techFacts);
  const first = draw(deck, today, 3);
  const fresh = downloadFact(today, { id: dailyModel(today).id, downloads: 2_907_759 });
  deck.add(today, fresh);
  const whole = [...first, ...draw(deck, today, 8)];
  assert.equal(new Set(whole).size, 11);
  assert.ok(whole.includes(fresh[0].url));
  const next = deck.draw(today + 1);
  deck.add(today, fresh);
  const remaining = draw(deck, today + 1, 9);
  assert.ok(!remaining.includes(fresh[0].url));
  assert.ok(!remaining.includes(next.url));
});

test('model stats require the requested model and a valid 30-day download count', () => {
  const { id } = dailyModel(today);
  assert.notEqual(id, dailyModel(today + 1).id);
  assert.match(downloadFact(today, { id, downloads: 2_907_759 })[0].text, /67 downloads per minute/);
  assert.deepEqual(downloadFact(today, { id: 'other', downloads: 1_000_000 }), []);
  for (const downloads of [-1, Infinity, '2000000', 0]) {
    assert.deepEqual(downloadFact(today, { id, downloads }), []);
  }
});

test('only recent MIT research with a safe link and a complete statement passes', async () => {
  const title = 'A robot can learn to pick up objects';
  const url = 'https://news.mit.edu/2025/robot-learning-1229';
  const item = (heading, href = url, date = '2025-12-29', category = 'Research') => `
    <item><title>${heading}</title><link>${href}</link>
    <pubDate>${date}</pubDate><category domain="https://news.mit.edu/topic/research">${category}</category></item>`;
  const xml = `<rss version="2.0"><channel>
    ${item('Can a robot learn new skills?')}
    ${item(title, 'https://news.mit.edu.example.com/2025/robot')}
    ${item(title, url, '2025-01-01')}
    ${item(title, url, '2026-02-01')}
    ${item(title, url, '2025-12-29', 'Opinion')}
    ${item(title)}${item(title)}
  </channel></rss>`;
  const facts = await researchFacts(xml, midnight);
  assert.equal(facts.length, 1);
  assert.equal(facts[0].url, url);
  assert.equal(facts[0].text, title + '.');
});
