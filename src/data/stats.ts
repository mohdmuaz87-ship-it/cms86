export type StatId = 'team' | 'leaders' | 'personal' | 'since';
export type StatFormat = 'count' | 'currency' | 'text';

export type StatMetric = {
  id: StatId;
  label: string;
  short: string;
  source: string;
  detail: string;
  format: StatFormat;
  /** Numeric value for counts. */
  value?: number;
  /** Display text when the figure is a date or other label. */
  text?: string;
};

export const teamTotal = 1666;

export const careerTitles = [
  {
    id: 'executive',
    title: 'Executive',
    count: 3,
    breakdown: [{ label: '1-Star Executive', count: 3 }],
  },
  {
    id: 'director',
    title: 'Director',
    count: 30,
    breakdown: [
      { label: '1-Star Director', count: 19 },
      { label: '2-Star Director', count: 7 },
      { label: '3-Star Director', count: 4 },
    ],
  },
  {
    id: 'manager',
    title: 'Manager',
    count: 147,
    breakdown: [
      { label: '1-Star Manager', count: 55 },
      { label: '2-Star Manager', count: 73 },
      { label: '3-Star Manager', count: 19 },
    ],
  },
  {
    id: 'brand-partner',
    title: 'Brand Partner',
    count: 987,
    breakdown: [
      { label: 'Active Brand Partner', count: 823 },
      { label: 'Brand Partner', count: 164 },
    ],
  },
  {
    id: 'no-rank',
    title: 'No rank',
    count: 499,
    breakdown: [],
  },
] as const;

export const leadershipTotal = 3 + 30 + 147;

/** Typical full month, in thousands. Set to index 100 on the stats pages. */
export const typicalMonthValue = 16.6;
export const typicalMonthIndex = 100;

export function incomeIndex(value: number) {
  return Math.round((value / typicalMonthValue) * 100);
}

export const monthlyIncome = [
  { month: '2025-10', value: 3.8, partial: 'first' },
  { month: '2025-11', value: 15.7 },
  { month: '2025-12', value: 31.6 },
  { month: '2026-01', value: 15.4 },
  { month: '2026-02', value: 16.6 },
  { month: '2026-03', value: 10.5 },
  { month: '2026-04', value: 31.0 },
  { month: '2026-05', value: 18.6 },
  { month: '2026-06', value: 95.0 },
  { month: '2026-07', value: 43.1 },
  { month: '2026-08', value: 14.9 },
  { month: '2026-09', value: 19.8 },
  { month: '2026-10', value: 16.2 },
  { month: '2026-11', value: 15.8 },
  { month: '2026-12', value: 2.1, partial: 'latest' },
] as const;

export const monthlyIncomeIndex = monthlyIncome
  .filter((row) => !('partial' in row))
  .map((row) => ({
    month: row.month,
    index: incomeIndex(row.value),
  }));

export const incomeIndexPeak = monthlyIncomeIndex.reduce(
  (peak, row) => (row.index > peak.index ? row : peak),
  monthlyIncomeIndex[0],
);

export const incomeIndexChartMax = Math.ceil(incomeIndexPeak.index / 100) * 100;

/**
 * Weekly enrolments digitized from the original team chart.
 * Weeks start Monday. Peak week of 21 Sep 2026 matches the known 54 Brand Partners and 21 customers.
 */
export const weeklyEnrolments = [
  { week: '2023-07-03', partners: 1, customers: 0 },
  { week: '2023-07-10', partners: 4, customers: 0 },
  { week: '2023-07-17', partners: 0, customers: 1 },
  { week: '2023-07-24', partners: 4, customers: 0 },
  { week: '2023-07-31', partners: 0, customers: 0 },
  { week: '2023-08-07', partners: 0, customers: 1 },
  { week: '2023-08-14', partners: 0, customers: 4 },
  { week: '2023-08-21', partners: 1, customers: 1 },
  { week: '2023-08-28', partners: 2, customers: 2 },
  { week: '2023-09-04', partners: 0, customers: 0 },
  { week: '2023-09-11', partners: 0, customers: 0 },
  { week: '2023-09-18', partners: 0, customers: 0 },
  { week: '2023-09-25', partners: 0, customers: 0 },
  { week: '2023-10-02', partners: 0, customers: 0 },
  { week: '2023-10-09', partners: 0, customers: 0 },
  { week: '2023-10-16', partners: 0, customers: 1 },
  { week: '2023-10-23', partners: 1, customers: 0 },
  { week: '2023-10-30', partners: 0, customers: 1 },
  { week: '2023-11-06', partners: 0, customers: 1 },
  { week: '2023-11-13', partners: 0, customers: 0 },
  { week: '2023-11-20', partners: 0, customers: 1 },
  { week: '2023-11-27', partners: 0, customers: 2 },
  { week: '2023-12-04', partners: 0, customers: 1 },
  { week: '2023-12-11', partners: 0, customers: 0 },
  { week: '2023-12-18', partners: 1, customers: 1 },
  { week: '2023-12-25', partners: 0, customers: 0 },
  { week: '2024-01-01', partners: 1, customers: 3 },
  { week: '2024-01-08', partners: 0, customers: 1 },
  { week: '2024-01-15', partners: 0, customers: 0 },
  { week: '2024-01-22', partners: 1, customers: 3 },
  { week: '2024-01-29', partners: 0, customers: 1 },
  { week: '2024-02-05', partners: 0, customers: 4 },
  { week: '2024-02-12', partners: 0, customers: 1 },
  { week: '2024-02-19', partners: 0, customers: 2 },
  { week: '2024-02-26', partners: 1, customers: 5 },
  { week: '2024-03-04', partners: 0, customers: 1 },
  { week: '2024-03-11', partners: 0, customers: 4 },
  { week: '2024-03-18', partners: 0, customers: 1 },
  { week: '2024-03-25', partners: 0, customers: 1 },
  { week: '2024-04-01', partners: 0, customers: 3 },
  { week: '2024-04-08', partners: 1, customers: 0 },
  { week: '2024-04-15', partners: 0, customers: 6 },
  { week: '2024-04-22', partners: 0, customers: 3 },
  { week: '2024-04-29', partners: 0, customers: 2 },
  { week: '2024-05-06', partners: 0, customers: 0 },
  { week: '2024-05-13', partners: 0, customers: 2 },
  { week: '2024-05-20', partners: 0, customers: 1 },
  { week: '2024-05-27', partners: 0, customers: 1 },
  { week: '2024-06-03', partners: 1, customers: 6 },
  { week: '2024-06-10', partners: 3, customers: 18 },
  { week: '2024-06-17', partners: 2, customers: 9 },
  { week: '2024-06-24', partners: 1, customers: 3 },
  { week: '2024-07-01', partners: 1, customers: 6 },
  { week: '2024-07-08', partners: 1, customers: 1 },
  { week: '2024-07-15', partners: 1, customers: 3 },
  { week: '2024-07-22', partners: 1, customers: 8 },
  { week: '2024-07-29', partners: 1, customers: 4 },
  { week: '2024-08-05', partners: 1, customers: 1 },
  { week: '2024-08-12', partners: 1, customers: 1 },
  { week: '2024-08-19', partners: 1, customers: 7 },
  { week: '2024-08-26', partners: 0, customers: 2 },
  { week: '2024-09-02', partners: 0, customers: 8 },
  { week: '2024-09-09', partners: 0, customers: 1 },
  { week: '2024-09-16', partners: 0, customers: 0 },
  { week: '2024-09-23', partners: 0, customers: 2 },
  { week: '2024-09-30', partners: 0, customers: 2 },
  { week: '2024-10-07', partners: 0, customers: 1 },
  { week: '2024-10-14', partners: 0, customers: 0 },
  { week: '2024-10-21', partners: 0, customers: 1 },
  { week: '2024-10-28', partners: 0, customers: 1 },
  { week: '2024-11-04', partners: 1, customers: 2 },
  { week: '2024-11-11', partners: 1, customers: 2 },
  { week: '2024-11-18', partners: 3, customers: 2 },
  { week: '2024-11-25', partners: 0, customers: 2 },
  { week: '2024-12-02', partners: 0, customers: 0 },
  { week: '2024-12-09', partners: 0, customers: 0 },
  { week: '2024-12-16', partners: 0, customers: 1 },
  { week: '2024-12-23', partners: 2, customers: 1 },
  { week: '2024-12-30', partners: 1, customers: 6 },
  { week: '2025-01-06', partners: 0, customers: 3 },
  { week: '2025-01-13', partners: 1, customers: 3 },
  { week: '2025-01-20', partners: 0, customers: 7 },
  { week: '2025-01-27', partners: 2, customers: 3 },
  { week: '2025-02-03', partners: 1, customers: 2 },
  { week: '2025-02-10', partners: 2, customers: 4 },
  { week: '2025-02-17', partners: 0, customers: 2 },
  { week: '2025-02-24', partners: 2, customers: 4 },
  { week: '2025-03-03', partners: 2, customers: 3 },
  { week: '2025-03-10', partners: 0, customers: 3 },
  { week: '2025-03-17', partners: 3, customers: 3 },
  { week: '2025-03-24', partners: 2, customers: 2 },
  { week: '2025-03-31', partners: 1, customers: 1 },
  { week: '2025-04-07', partners: 1, customers: 4 },
  { week: '2025-04-14', partners: 0, customers: 1 },
  { week: '2025-04-21', partners: 2, customers: 3 },
  { week: '2025-04-28', partners: 0, customers: 0 },
  { week: '2025-05-05', partners: 1, customers: 7 },
  { week: '2025-05-12', partners: 1, customers: 24 },
  { week: '2025-05-19', partners: 3, customers: 15 },
  { week: '2025-05-26', partners: 0, customers: 6 },
  { week: '2025-06-02', partners: 2, customers: 9 },
  { week: '2025-06-09', partners: 3, customers: 11 },
  { week: '2025-06-16', partners: 2, customers: 4 },
  { week: '2025-06-23', partners: 3, customers: 5 },
  { week: '2025-06-30', partners: 0, customers: 4 },
  { week: '2025-07-07', partners: 2, customers: 7 },
  { week: '2025-07-14', partners: 0, customers: 0 },
  { week: '2025-07-21', partners: 0, customers: 1 },
  { week: '2025-07-28', partners: 2, customers: 0 },
  { week: '2025-08-04', partners: 0, customers: 0 },
  { week: '2025-08-11', partners: 4, customers: 0 },
  { week: '2025-08-18', partners: 1, customers: 0 },
  { week: '2025-08-25', partners: 0, customers: 1 },
  { week: '2025-09-01', partners: 0, customers: 0 },
  { week: '2025-09-08', partners: 0, customers: 0 },
  { week: '2025-09-15', partners: 2, customers: 0 },
  { week: '2025-09-22', partners: 0, customers: 0 },
  { week: '2025-09-29', partners: 1, customers: 0 },
  { week: '2025-10-06', partners: 0, customers: 2 },
  { week: '2025-10-13', partners: 0, customers: 1 },
  { week: '2025-10-20', partners: 0, customers: 0 },
  { week: '2025-10-27', partners: 0, customers: 1 },
  { week: '2025-11-03', partners: 0, customers: 1 },
  { week: '2025-11-10', partners: 3, customers: 0 },
  { week: '2025-11-17', partners: 1, customers: 0 },
  { week: '2025-11-24', partners: 27, customers: 0 },
  { week: '2025-12-01', partners: 26, customers: 0 },
  { week: '2025-12-08', partners: 10, customers: 0 },
  { week: '2025-12-15', partners: 19, customers: 0 },
  { week: '2025-12-22', partners: 5, customers: 0 },
  { week: '2025-12-29', partners: 9, customers: 0 },
  { week: '2026-01-05', partners: 2, customers: 0 },
  { week: '2026-01-12', partners: 12, customers: 0 },
  { week: '2026-01-19', partners: 1, customers: 1 },
  { week: '2026-01-26', partners: 33, customers: 2 },
  { week: '2026-02-02', partners: 7, customers: 0 },
  { week: '2026-02-09', partners: 21, customers: 0 },
  { week: '2026-02-16', partners: 9, customers: 0 },
  { week: '2026-02-23', partners: 6, customers: 0 },
  { week: '2026-03-02', partners: 8, customers: 1 },
  { week: '2026-03-09', partners: 1, customers: 0 },
  { week: '2026-03-16', partners: 2, customers: 0 },
  { week: '2026-03-23', partners: 4, customers: 1 },
  { week: '2026-03-30', partners: 4, customers: 1 },
  { week: '2026-04-06', partners: 2, customers: 0 },
  { week: '2026-04-13', partners: 39, customers: 0 },
  { week: '2026-04-20', partners: 41, customers: 1 },
  { week: '2026-04-27', partners: 9, customers: 0 },
  { week: '2026-05-04', partners: 32, customers: 3 },
  { week: '2026-05-11', partners: 10, customers: 0 },
  { week: '2026-05-18', partners: 6, customers: 0 },
  { week: '2026-05-25', partners: 36, customers: 0 },
  { week: '2026-06-01', partners: 45, customers: 0 },
  { week: '2026-06-08', partners: 21, customers: 0 },
  { week: '2026-06-15', partners: 36, customers: 0 },
  { week: '2026-06-22', partners: 46, customers: 1 },
  { week: '2026-06-29', partners: 46, customers: 3 },
  { week: '2026-07-06', partners: 37, customers: 0 },
  { week: '2026-07-13', partners: 17, customers: 0 },
  { week: '2026-07-20', partners: 14, customers: 0 },
  { week: '2026-07-27', partners: 39, customers: 0 },
  { week: '2026-08-03', partners: 14, customers: 2 },
  { week: '2026-08-10', partners: 8, customers: 5 },
  { week: '2026-08-17', partners: 15, customers: 5 },
  { week: '2026-08-24', partners: 15, customers: 26 },
  { week: '2026-08-31', partners: 7, customers: 24 },
  { week: '2026-09-07', partners: 8, customers: 15 },
  { week: '2026-09-14', partners: 22, customers: 9 },
  { week: '2026-09-21', partners: 54, customers: 21 },
  { week: '2026-09-28', partners: 2, customers: 23 },
  { week: '2026-10-05', partners: 2, customers: 10 },
  { week: '2026-10-12', partners: 0, customers: 9 },
  { week: '2026-10-19', partners: 30, customers: 16 },
  { week: '2026-10-26', partners: 27, customers: 11 },
  { week: '2026-11-02', partners: 4, customers: 18 },
  { week: '2026-11-09', partners: 4, customers: 30 },
  { week: '2026-11-16', partners: 5, customers: 20 },
  { week: '2026-11-23', partners: 8, customers: 28 },
  { week: '2026-11-30', partners: 9, customers: 32 },
  { week: '2026-12-07', partners: 3, customers: 20 },
  { week: '2026-12-14', partners: 2, customers: 6 },
] as const;

export const weeklyEnrolmentPeak = weeklyEnrolments.reduce((peak, row) => {
  const total = row.partners + row.customers;
  const peakTotal = peak.partners + peak.customers;
  return total > peakTotal ? row : peak;
}, weeklyEnrolments[0]);

export const weeklyEnrolmentChartMax = 80;

/**
 * Weekly team volume digitized from the original chart.
 * The labelled peak stays 119,834. Other weeks are rounded to the nearest 100.
 */
export const weeklyTeamVolume = [
  { week: '2025-10-27', volume: 29300 },
  { week: '2025-11-03', volume: 29900 },
  { week: '2025-11-10', volume: 27700 },
  { week: '2025-11-17', volume: 27400 },
  { week: '2025-11-24', volume: 32800 },
  { week: '2025-12-01', volume: 44200 },
  { week: '2025-12-08', volume: 43900 },
  { week: '2025-12-15', volume: 43600 },
  { week: '2025-12-22', volume: 40400 },
  { week: '2025-12-29', volume: 32200 },
  { week: '2026-01-05', volume: 24500 },
  { week: '2026-01-12', volume: 26100 },
  { week: '2026-01-19', volume: 21300 },
  { week: '2026-01-26', volume: 29900 },
  { week: '2026-02-02', volume: 32200 },
  { week: '2026-02-09', volume: 36900 },
  { week: '2026-02-16', volume: 34100 },
  { week: '2026-02-23', volume: 32800 },
  { week: '2026-03-02', volume: 26400 },
  { week: '2026-03-09', volume: 22600 },
  { week: '2026-03-16', volume: 17500 },
  { week: '2026-03-23', volume: 16600 },
  { week: '2026-03-30', volume: 15600 },
  { week: '2026-04-06', volume: 14000 },
  { week: '2026-04-13', volume: 22600 },
  { week: '2026-04-20', volume: 43300 },
  { week: '2026-04-27', volume: 46500 },
  { week: '2026-05-04', volume: 48400 },
  { week: '2026-05-11', volume: 44900 },
  { week: '2026-05-18', volume: 36900 },
  { week: '2026-05-25', volume: 43300 },
  { week: '2026-06-01', volume: 67500 },
  { week: '2026-06-08', volume: 104100 },
  { week: '2026-06-15', volume: 113600 },
  { week: '2026-06-22', volume: 119834 },
  { week: '2026-06-29', volume: 114600 },
  { week: '2026-07-06', volume: 108900 },
  { week: '2026-07-13', volume: 94800 },
  { week: '2026-07-20', volume: 93300 },
  { week: '2026-07-27', volume: 86900 },
  { week: '2026-08-03', volume: 67200 },
  { week: '2026-08-10', volume: 46800 },
  { week: '2026-08-17', volume: 37900 },
  { week: '2026-08-24', volume: 34100 },
  { week: '2026-08-31', volume: 29300 },
  { week: '2026-09-07', volume: 28000 },
  { week: '2026-09-14', volume: 33100 },
  { week: '2026-09-21', volume: 50300 },
  { week: '2026-09-28', volume: 48100 },
  { week: '2026-10-05', volume: 44900 },
  { week: '2026-10-12', volume: 42300 },
  { week: '2026-10-19', volume: 37600 },
  { week: '2026-10-26', volume: 34100 },
  { week: '2026-11-02', volume: 34400 },
  { week: '2026-11-09', volume: 39800 },
  { week: '2026-11-16', volume: 37200 },
  { week: '2026-11-23', volume: 33700 },
  { week: '2026-11-30', volume: 31800 },
  { week: '2026-12-07', volume: 32200 },
  { week: '2026-12-14', volume: 26700 },
] as const;

export const weeklyVolumePeak = weeklyTeamVolume.reduce(
  (peak, row) => (row.volume > peak.volume ? row : peak),
  weeklyTeamVolume[0],
);

export const weeklyVolumeChartMax = 120000;

export const scoreboard = {
  updated: '2026-12-18',
  note: 'My team figures since July 2023. These are my own results, not a promise of what you will earn.',
  metrics: [
    {
      id: 'team',
      label: 'People in my team',
      short: 'Across Malaysia, Singapore and Indonesia',
      source: 'Team records',
      detail:
        'There are 1,666 people in my team, grouped by the highest career title each has reached. More than 1,600 people have joined my team, across Malaysia, Singapore and Indonesia.',
      format: 'count',
      value: 1666,
    },
    {
      id: 'leaders',
      label: 'Leaders',
      short: 'Team members in leadership roles',
      source: 'Team records',
      detail:
        '180 team members have grown into leadership roles: 3 Executives, 30 Directors and 147 Managers.',
      format: 'count',
      value: 180,
    },
    {
      id: 'personal',
      label: 'Joined through me',
      short: 'People I enrolled personally',
      source: 'Team records',
      detail: '198 people joined through me personally.',
      format: 'count',
      value: 198,
    },
    {
      id: 'since',
      label: 'Building since',
      short: 'When I started building my team',
      source: 'Team records',
      detail: 'I’ve been building my team since July 2023.',
      format: 'text',
      text: 'Jul 2023',
    },
  ] as const satisfies readonly StatMetric[],
};

export function formatStat(value: number, format: StatFormat = 'count') {
  if (format === 'currency') {
    return new Intl.NumberFormat('en-MY', {
      style: 'currency',
      currency: 'MYR',
      currencyDisplay: 'narrowSymbol',
      maximumFractionDigits: 0,
    }).format(value);
  }
  return new Intl.NumberFormat('en-GB').format(value);
}

export function formatUpdated(isoDate: string) {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(`${isoDate}T00:00:00`));
}
