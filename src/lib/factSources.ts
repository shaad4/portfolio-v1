import Parser from 'rss-parser';
import type { TechFact } from '@/data/techFacts';

// Treat RSS categories with and without a domain attribute the same way.
const parser = new Parser({ defaultRSS: 2, xml2js: { ignoreAttrs: true } });
const published = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/New_York', month: 'short', day: 'numeric',
});

export async function researchFacts(xml: string, now: number): Promise<TechFact[]> {
  if (xml.length > 2_000_000 || /<!DOCTYPE/i.test(xml)) return [];
  const { items } = await parser.parseString(xml);
  const facts: TechFact[] = [];
  const titles = new Set<string>();

  for (const item of items) {
    const url = item.link;
    const date = Date.parse(item.isoDate ?? '');
    const title = item.title?.replace(/\s+/g, ' ').trim();
    if (!item.categories?.includes('Research') || !url || !/^https:\/\/news\.mit\.edu\/\d{4}\/[\w-]+$/.test(url)) continue;
    if (!Number.isFinite(date) || date > now || now - date > 60 * 86_400_000) continue;
    // Only use short, declarative findings. Preserve qualifiers like “could”.
    if (!title || title.length > 108 || /[<>?:!]|^(how|why|what|when|to)\b/i.test(title)) continue;
    if (!/\b(AI|neural|machine learning|deep learning|LLMs?|robots?|robotic|agentic)\b/i.test(title)) continue;
    if (!/\b(can|could|may|helps?|learns?|uses?|guides?|predicts?|detects?|enables?|simulates?|carries|finds?|improves?|reveals?|reduces?|outperforms?)\b/i.test(title)) continue;
    if (titles.has(title) || facts.some(fact => fact.url === url)) continue;
    titles.add(title);
    facts.push({
      topic: `AI research · ${published.format(date)}`,
      text: title.endsWith('.') ? title : title + '.',
      source: 'MIT News',
      url,
    });
  }
  return facts;
}

const models = [
  ['openai/whisper-large-v3', 'Whisper large-v3'],
  ['google-bert/bert-base-uncased', 'BERT base uncased'],
  ['openai-community/gpt2', 'GPT-2'],
  ['openai/clip-vit-base-patch32', 'CLIP ViT-B/32'],
  ['sentence-transformers/all-MiniLM-L6-v2', 'all-MiniLM-L6-v2'],
  ['FacebookAI/roberta-base', 'RoBERTa base'],
  ['google-t5/t5-small', 'T5 small'],
  ['deepseek-ai/DeepSeek-R1', 'DeepSeek-R1'],
  ['Qwen/Qwen2.5-7B-Instruct', 'Qwen2.5-7B-Instruct'],
];

export function dailyModel(day: number) {
  const [id, name] = models[day % models.length];
  return { id, name };
}

export function downloadFact(day: number, data: { id?: string; downloads?: number }): TechFact[] {
  const { id, name } = dailyModel(day);
  const downloads = data?.downloads;
  if (data?.id !== id || !downloads || !Number.isSafeInteger(downloads) || downloads < 43_200) return [];

  // The Hub counts downloads over a rolling 30-day window, not unique users.
  const rate = Math.round(downloads / (30 * 24 * 60)).toLocaleString('en-US');
  return [{
    topic: 'AI in numbers',
    text: `${name} averaged about ${rate} downloads per minute on Hugging Face over the past 30 days.`,
    source: 'Hugging Face',
    url: 'https://huggingface.co/' + id,
  }];
}
