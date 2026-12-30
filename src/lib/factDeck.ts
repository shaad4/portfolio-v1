import type { TechFact } from '@/data/techFacts';

const dayLength = 86_400_000;
const keralaOffset = 330 * 60_000;

// India stays at UTC+05:30 year-round, matching the clock in the header.
export function factDay(now: number) {
  const day = Math.floor((now + keralaOffset) / dayLength);
  return { day, nextMidnight: (day + 1) * dayLength - keralaOffset };
}

// Change the selection itself at midnight, even when a publisher takes a day off.
export function dailySelection<T>(items: T[], size: number, day: number) {
  const count = Math.min(size, items.length);
  return Array.from({ length: count }, (_, i) => items[(day * count + i) % items.length]);
}

export function createFactDeck(curated: TechFact[]) {
  const seen = new Set<string>();
  let previous: string | undefined;
  let day: number | undefined;
  let fresh: TechFact[] = [];

  function startDay(today: number) {
    if (day === today) return;
    day = today;
    seen.clear();
    fresh = [];
  }

  return {
    add(today: number, updates: TechFact[]) {
      if (day !== undefined && today < day) return;
      startDay(today);
      // Never interrupt the card on screen or restart a visitor's progress.
      fresh = updates;
    },
    draw(today: number) {
      startDay(today);
      const cards = [...dailySelection(curated, 10, today), ...fresh];
      let available = cards.filter(card => !seen.has(card.url));
      if (!available.length) {
        seen.clear();
        available = cards;
      }
      // Avoid a back-to-back repeat even across rounds and day boundaries.
      if (available.length > 1) available = available.filter(card => card.url !== previous);
      const card = available[Math.floor(Math.random() * available.length)];
      previous = card.url;
      seen.add(card.url);
      return card;
    },
  };
}
