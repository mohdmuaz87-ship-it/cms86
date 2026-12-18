export type StatId = 'visitors' | 'webinar' | 'keywords' | 'ai-citations';
export type StatPeriod = 'weekly' | 'monthly' | 'yearly';

export type PeriodValues = Record<StatPeriod, number>;

export type StatMetric = {
  id: StatId;
  label: string;
  short: string;
  source: string;
  detail: string;
  values: PeriodValues;
};

export const periods: { id: StatPeriod; label: string }[] = [
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
  { id: 'yearly', label: 'Yearly' },
];

/** Edit these numbers when journey reports update. Starts at zero on purpose. */
export const scoreboard = {
  updated: '2026-12-18',
  defaultPeriod: 'monthly' as StatPeriod,
  metrics: [
    {
      id: 'visitors',
      label: 'Web visitors',
      short: 'Visits to Cyphreme',
      source: 'Google Analytics 4',
      detail:
        'Counted as visits to the site in the selected period. Private details stay out of screenshots.',
      values: { weekly: 0, monthly: 0, yearly: 0 },
    },
    {
      id: 'webinar',
      label: 'Chat prospects',
      short: 'Asked to talk about the journey',
      source: 'WhatsApp interest (manual log)',
      detail:
        'People who messaged about the Cyphreme journey or next steps in the selected period. Not the same as customers or agents.',
      values: { weekly: 0, monthly: 0, yearly: 0 },
    },
    {
      id: 'keywords',
      label: 'Keywords',
      short: 'Queries with impressions',
      source: 'Google Search Console',
      detail:
        'Distinct search queries that showed this site (impressions) in the selected period.',
      values: { weekly: 0, monthly: 0, yearly: 0 },
    },
    {
      id: 'ai-citations',
      label: 'AI citations',
      short: 'AI answers that pointed here',
      source: 'Manual AI citation checks',
      detail:
        'Times an AI assistant cited or linked this site when asked the tracked questions, in the selected period.',
      values: { weekly: 0, monthly: 0, yearly: 0 },
    },
  ] as const satisfies readonly StatMetric[],
};

export function formatStat(value: number) {
  return new Intl.NumberFormat('en-GB').format(value);
}

export function formatUpdated(isoDate: string) {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(`${isoDate}T00:00:00`));
}
