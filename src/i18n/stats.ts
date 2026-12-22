import type { Lang } from './lang';
import { scoreboard, type StatMetric } from '../data/stats';

const metricMs: Record<StatMetric['id'], Pick<StatMetric, 'label' | 'short' | 'source' | 'detail' | 'text'>> = {
  team: {
    label: 'Orang dalam team aku',
    short: 'Kat Malaysia, Singapura dan Indonesia',
    source: 'Rekod team',
    detail:
      'Ada 1,666 orang dalam team aku, ikut pangkat kerjaya paling tinggi yang setiap orang pernah capai. Lebih 1,600 orang dah join team aku, kat Malaysia, Singapura dan Indonesia.',
  },
  leaders: {
    label: 'Leader',
    short: 'Ahli team yang dah naik ke pangkat kepimpinan',
    source: 'Rekod team',
    detail:
      '180 orang dalam team aku dah naik ke pangkat kepimpinan: 3 Executive, 30 Director dan 147 Manager.',
  },
  personal: {
    label: 'Join melalui aku',
    short: 'Orang yang aku daftar sendiri',
    source: 'Rekod team',
    detail: '198 orang join melalui aku sendiri.',
  },
  since: {
    label: 'Mula bina sejak',
    short: 'Bila aku mula bina team aku',
    source: 'Rekod team',
    detail: 'Aku mula bina team aku sejak Julai 2023.',
    text: 'Jul 2023',
  },
};

export function getScoreboard(lang: Lang) {
  if (lang === 'en') return scoreboard;
  return {
    ...scoreboard,
    note: 'Ni angka team aku sejak Julai 2023. Ni hasil aku sendiri, bukan janji income yang korang akan dapat.',
    metrics: scoreboard.metrics.map((metric) => ({
      ...metric,
      ...metricMs[metric.id],
      text: metricMs[metric.id].text ?? ('text' in metric ? metric.text : undefined),
    })),
  };
}

export function formatUpdatedFor(isoDate: string, lang: Lang) {
  return new Intl.DateTimeFormat(lang === 'ms' ? 'ms-MY' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(`${isoDate}T00:00:00`));
}

export function formatMonth(yearMonth: string, lang: Lang) {
  return new Intl.DateTimeFormat(lang === 'ms' ? 'ms-MY' : 'en-GB', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${yearMonth}-01T00:00:00Z`));
}

export function formatMonthShort(yearMonth: string, lang: Lang) {
  return new Intl.DateTimeFormat(lang === 'ms' ? 'ms-MY' : 'en-GB', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${yearMonth}-01T00:00:00Z`));
}

export function formatWeek(isoDate: string, lang: Lang) {
  return new Intl.DateTimeFormat(lang === 'ms' ? 'ms-MY' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

export function formatWeekTick(isoDate: string, lang: Lang) {
  return new Intl.DateTimeFormat(lang === 'ms' ? 'ms-MY' : 'en-GB', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
