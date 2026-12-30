export type TechFact = {
  topic: string;
  text: string;
  source: string;
  url: string;
};

// These also work instantly before the daily research feed arrives.
export const techFacts: TechFact[] = [
  {
    topic: 'AI & football',
    text: 'Liverpool FC experts preferred an AI’s suggested setup to the one used on the pitch for 45 of 50 corner kicks.',
    source: 'Nature',
    url: 'https://www.nature.com/articles/s41467-024-45965-x',
  },
  {
    topic: 'AI & space',
    text: 'AI helped NASA spot a planet where a whole year lasts just 14.4 Earth days.',
    source: 'NASA',
    url: 'https://www.nasa.gov/news-release/artificial-intelligence-nasa-data-used-to-discover-eighth-planet-circling-distant-star/',
  },
  {
    topic: 'AI agents',
    text: 'AI agents playing hide-and-seek learned to build shelters out of boxes. The seekers figured out how to get past them with ramps.',
    source: 'Research paper',
    url: 'https://arxiv.org/abs/1909.07528',
  },
  {
    topic: 'Internet history',
    text: 'The first webcam watched a coffee pot so Cambridge researchers could avoid a wasted trip up the stairs.',
    source: 'Cambridge',
    url: 'https://www.cl.cam.ac.uk/coffee/qsf/coffee.html',
  },
  {
    topic: 'AI & language',
    text: 'Google’s AI learned to translate Japanese into Korean without seeing a single example of that translation.',
    source: 'Google Research',
    url: 'https://research.google/blog/zero-shot-translation-with-googles-multilingual-neural-machine-translation-system/',
  },
  {
    topic: 'AI & history',
    text: 'Historians could fill 25% of the gaps in ancient Greek inscriptions correctly. With AI, they reached 72%.',
    source: 'Google DeepMind',
    url: 'https://deepmind.google/blog/predicting-the-past-with-ithaca/',
  },
  {
    topic: 'AI & weather',
    text: 'On a single TPU v4 machine, GraphCast can forecast the next 10 days of weather for the entire planet in under a minute.',
    source: 'Google DeepMind',
    url: 'https://deepmind.google/blog/graphcast-ai-model-for-faster-and-more-accurate-global-weather-forecasting/',
  },
  {
    topic: 'Space computing',
    text: 'In 2024, NASA patched Voyager 1 from 15 billion miles away. Just sending a command and hearing back took 45 hours.',
    source: 'NASA JPL',
    url: 'https://www.jpl.nasa.gov/news/nasas-voyager-1-resumes-sending-engineering-updates-to-earth/',
  },
  {
    topic: 'AI & games',
    text: 'AlphaGo won with help from a one-in-10,000 move. Two games later, Lee Sedol beat it with a move rated just as unlikely.',
    source: 'Google DeepMind',
    url: 'https://deepmind.google/research/alphago/',
  },
  {
    topic: 'AI & hardware',
    text: 'AlphaChip can design a chip layout in hours. The same task can take human engineers weeks or months.',
    source: 'Google DeepMind',
    url: 'https://deepmind.google/blog/how-alphachip-transformed-computer-chip-design/',
  },
  {
    topic: 'AI & trivia',
    text: 'In 2011, IBM’s Watson beat two Jeopardy! champions without an internet connection.',
    source: 'IBM',
    url: 'https://www.ibm.com/history/watson-jeopardy',
  },
  {
    topic: 'Hardware history',
    text: 'The first computer mouse rolled on two wheels. It had a wooden shell and a single button.',
    source: 'Engelbart Institute',
    url: 'https://www.dougengelbart.org/content/view/162/000/',
  },
  {
    topic: 'AI & maths',
    text: 'AlphaGeometry solved 25 of 30 Olympiad geometry problems under time limits. Human gold medallists averaged 25.9.',
    source: 'Google DeepMind',
    url: 'https://deepmind.google/blog/alphageometry-an-olympiad-level-ai-system-for-geometry/',
  },
  {
    topic: 'AI & chess',
    text: 'In 1997, IBM’s Deep Blue could evaluate 200 million chess positions in a single second.',
    source: 'IBM',
    url: 'https://www.ibm.com/history/deep-blue',
  },
  {
    topic: 'AI & code',
    text: 'An AI discovered a faster way to sort tiny lists. Its code sped up sorting short lists in a widely used C++ library by up to 70%.',
    source: 'Google DeepMind',
    url: 'https://deepmind.google/blog/alphadev-discovers-faster-sorting-algorithms/',
  },
  {
    topic: 'AI & space',
    text: 'On two drives, NASA’s Perseverance rover travelled 456 metres on Mars using waypoints planned by AI.',
    source: 'NASA JPL',
    url: 'https://www.jpl.nasa.gov/news/nasas-perseverance-rover-completes-first-ai-planned-drive-on-mars/',
  },
  {
    topic: 'AI & sport',
    text: 'A table tennis robot beat every beginner it faced. Overall, it won 13 of 29 matches against humans.',
    source: 'Research paper',
    url: 'https://arxiv.org/abs/2408.03906',
  },
  {
    topic: 'AI & poetry',
    text: 'In one experiment, Claude planned the rhyme “rabbit” before it even began writing that line of poetry.',
    source: 'Anthropic',
    url: 'https://www.anthropic.com/research/tracing-thoughts-language-model',
  },
  {
    topic: 'AI & nature',
    text: 'DolphinGemma predicts the next sound in a dolphin call much like a chatbot predicts the next word.',
    source: 'Google',
    url: 'https://blog.google/innovation-and-ai/products/dolphingemma/',
  },
  {
    topic: 'AI agents',
    text: 'When Anthropic put an AI in charge of a small shop, it gave away a tungsten cube for free.',
    source: 'Anthropic',
    url: 'https://www.anthropic.com/research/project-vend-1',
  },
  {
    topic: 'AI & computing',
    text: 'An AI found a way to schedule jobs that freed up an average of 0.7% of Google’s global computing capacity.',
    source: 'Google DeepMind',
    url: 'https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/',
  },
];
