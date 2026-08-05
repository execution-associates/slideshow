export type Column = {
  head?: string;
  tone?: 'pos' | 'neg' | 'plain';
  items: string[];
};

export type Slide = {
  id: number;
  /** background image filename in /public/images (e.g. '/images/slide-01.webp') */
  bg: string;
  /** which scrim darkens the image for text legibility */
  scrim?: 'left' | 'center' | 'soft';
  /** content alignment within the slide */
  align?: 'left' | 'center';
  /** thin uppercase eyebrow label above the title */
  kicker?: string;
  /** title; wrap an emphasized word/phrase in {curly braces} to color it with --accent */
  title: string;
  titleSize?: 'sm' | 'md' | 'xl';
  lead?: string;
  /** accent-colored line under the content */
  footnote?: string;
  /** → arrow bullet list */
  bullets?: string[];
  /** 1–2 column comparison (e.g. do/don't, before/after) */
  cols?: Column[];
  /** prompt/result-style labelled cards */
  cards?: { label: string; text: string }[];
  /** horizontal numbered timeline/steps */
  steps?: { n: string; t: string; s?: string }[];
  /** grid of tool/feature chips */
  grid?: { t: string; s?: string }[];
  gridCols?: 3 | 4;
  /** one oversized statistic */
  stat?: { v: string; l: string };
};

/**
 * Your deck. One object per slide. `bg` points at an image you generate into
 * /public/images (see scripts/generate-images.sh). The slides below are a
 * starter exercising each layout variant — replace them with your content.
 */
export const slides: Slide[] = [
  {
    id: 1,
    bg: '/images/slide-01.webp',
    scrim: 'center',
    align: 'center',
    kicker: 'A Subtitle or Series Name',
    title: 'Your Big {Title} Here',
    titleSize: 'xl',
    lead: 'A one-line promise that sets up the whole talk.',
    footnote: 'Presenter · Date · Venue',
  },
  {
    id: 2,
    bg: '/images/slide-02.webp',
    scrim: 'left',
    kicker: 'The shift',
    title: 'State the {Before and After}',
    lead: 'A comparison reads instantly. Keep each item to a few words.',
    cols: [
      { head: 'Before', tone: 'neg', items: ['Slow and manual', 'Hard to scale', 'Easy to fall behind'] },
      { head: 'After', tone: 'pos', items: ['Fast and automated', 'Scales effortlessly', 'Compounding gains'] },
    ],
  },
  {
    id: 3,
    bg: '/images/slide-03.webp',
    scrim: 'soft',
    kicker: 'The arc',
    title: 'Show a {Timeline}',
    titleSize: 'sm',
    steps: [
      { n: '01', t: 'First', s: 'What happened initially' },
      { n: '02', t: 'Then', s: 'How it evolved' },
      { n: '03', t: 'Now', s: 'Where it is today' },
    ],
    footnote: 'A single takeaway line ties the timeline together',
  },
  {
    id: 4,
    bg: '/images/slide-04.webp',
    scrim: 'center',
    align: 'center',
    title: 'A Closing {Statement} That Lands',
    titleSize: 'xl',
    lead: 'End on the one idea you want people to remember.',
  },
];
