import bfhJson from '../../public/data/mlm-companies.json';

export type Lang = 'en' | 'ms';

export const READ_DATE = '26 December 2026';
export const READ_DATE_MS = '26 Disember 2026';

export type BfhCompany = (typeof bfhJson.companies)[number];
export const bfhData = bfhJson;
export const bfhCompanies = bfhJson.companies;
export const bfhMeta = bfhJson.meta;

/** Display strings copied from the PDF. Do not round or recompute. */
export type PdfRanked = {
  rank: number;
  name: string;
  searches: string;
  searchesN: number;
  kdName: string;
  kdMalaysia: string;
  cpc: string;
  change1y: string;
  siteTraffic: string;
  rankingTerms: string;
  terms: string;
  sites: string;
};

export type PdfSeparate = {
  name: string;
  note: string;
  searches: string;
  searchesN: number;
  kdName: string;
};

export const pdfRanked: PdfRanked[] = [
  { rank: 1, name: 'Amway', searches: '209,000', searchesN: 209000, kdName: '76', kdMalaysia: '19', cpc: '0.05', change1y: '−21%', siteTraffic: '158,440', rankingTerms: '2,112', terms: 'amway, amway malaysia', sites: 'amway.my' },
  { rank: 2, name: 'Coway', searches: '83,900', searchesN: 83900, kdName: '20', kdMalaysia: '5', cpc: '1.41', change1y: '+5%', siteTraffic: '138,695', rankingTerms: '766', terms: 'coway, coway malaysia', sites: 'coway.com.my' },
  { rank: 3, name: 'Atomy', searches: '41,900', searchesN: 41900, kdName: '42', kdMalaysia: '16', cpc: '0.94', change1y: '−3%', siteTraffic: '26,503', rankingTerms: '267', terms: 'atomy malaysia, atomy', sites: 'atomy.com' },
  { rank: 4, name: 'Shaklee', searches: '36,700', searchesN: 36700, kdName: '37', kdMalaysia: '14', cpc: '0.07', change1y: '−21%', siteTraffic: '27,938', rankingTerms: '295', terms: 'shaklee, shaklee malaysia', sites: 'shaklee.com.my' },
  { rank: 5, name: 'Herbalife', searches: '32,100', searchesN: 32100, kdName: '37', kdMalaysia: '24', cpc: '0.19', change1y: '−16%', siteTraffic: '20,243', rankingTerms: '704', terms: 'herbalife, herbalife malaysia', sites: 'myherbalife.com, herbalife.com' },
  { rank: 6, name: 'Tupperware', searches: '21,700', searchesN: 21700, kdName: '17', kdMalaysia: '27', cpc: '0.05', change1y: '−18%', siteTraffic: '9,753', rankingTerms: '743', terms: 'tupperware, tupperware malaysia', sites: 'tupperwarebrands.com.my' },
  { rank: 7, name: 'BE International', searches: '18,980', searchesN: 18980, kdName: '25', kdMalaysia: '7', cpc: '0.70', change1y: '+21%', siteTraffic: '28,047', rankingTerms: '237', terms: 'be international, be international malaysia', sites: 'beintl.com' },
  { rank: 8, name: 'Melaleuca', searches: '14,700', searchesN: 14700, kdName: '11', kdMalaysia: '3', cpc: '0.25', change1y: '−20%', siteTraffic: '6,615', rankingTerms: '194', terms: 'melaleuca, melaleuca malaysia', sites: 'malaysia.melaleuca.com' },
  { rank: 9, name: 'Young Living', searches: '14,300', searchesN: 14300, kdName: '34', kdMalaysia: '58', cpc: '0.23', change1y: '−14%', siteTraffic: '6,197', rankingTerms: '448', terms: 'young living, young living malaysia', sites: 'youngliving.com' },
  { rank: 10, name: 'Vorwerk (Thermomix)', searches: '14,000', searchesN: 14000, kdName: '8', kdMalaysia: '15', cpc: '0.68', change1y: '+10%', siteTraffic: '3,141', rankingTerms: '48', terms: 'thermomix, thermomix malaysia', sites: 'vorwerk.com.my' },
  { rank: 11, name: 'Cosway', searches: '12,820', searchesN: 12820, kdName: '1', kdMalaysia: '0', cpc: '0.16', change1y: '−30%', siteTraffic: '10,478', rankingTerms: '318', terms: 'cosway, cosway malaysia', sites: 'cosway.com.my' },
  { rank: 12, name: 'Nu Skin', searches: '10,200', searchesN: 10200, kdName: '10', kdMalaysia: '10', cpc: '0.86', change1y: 'n/a', siteTraffic: '4,768', rankingTerms: '128', terms: 'nu skin malaysia, nu skin', sites: 'nuskin.com' },
  { rank: 13, name: 'doTERRA', searches: '10,200', searchesN: 10200, kdName: '64', kdMalaysia: '0', cpc: '0.04', change1y: '−10%', siteTraffic: '3,880', rankingTerms: '156', terms: 'doterra malaysia, doterra', sites: 'doterra.com' },
  { rank: 14, name: 'Avon', searches: '7,600', searchesN: 7600, kdName: '27', kdMalaysia: '2', cpc: '0.22', change1y: '−14%', siteTraffic: '2,489', rankingTerms: '36', terms: 'avon, avon malaysia', sites: 'avon.my' },
  { rank: 15, name: 'Eskayvie', searches: '6,600', searchesN: 6600, kdName: '23', kdMalaysia: '–', cpc: '0.92', change1y: '+101%', siteTraffic: '8,709', rankingTerms: '136', terms: 'eskayvie', sites: 'eskayvie.com' },
  { rank: 16, name: 'Mary Kay', searches: '5,700', searchesN: 5700, kdName: '23', kdMalaysia: '10', cpc: '0.26', change1y: '−24%', siteTraffic: '1,622', rankingTerms: '135', terms: 'mary kay, mary kay malaysia', sites: 'marykay.com.my' },
  { rank: 17, name: 'DXN', searches: '5,660', searchesN: 5660, kdName: '12', kdMalaysia: '16', cpc: '0.14', change1y: '−34%', siteTraffic: '5,972', rankingTerms: '61', terms: 'dxn, dxn malaysia', sites: 'dxn2u.com' },
  { rank: 18, name: 'Hai-O (Sahajidah)', searches: '5,510', searchesN: 5510, kdName: '26', kdMalaysia: '14', cpc: '0.30', change1y: '−24%', siteTraffic: '2,739', rankingTerms: '240', terms: 'hai-o, sahajidah hai-o, hai-o malaysia', sites: 'hai-o.com.my' },
  { rank: 19, name: 'Enagic (Kangen)', searches: '5,380', searchesN: 5380, kdName: '0', kdMalaysia: '2', cpc: '0.54', change1y: '−18%', siteTraffic: '414', rankingTerms: '22', terms: 'kangen water, enagic malaysia, enagic', sites: 'enagic.com' },
  { rank: 20, name: 'Shuang Hor', searches: '5,280', searchesN: 5280, kdName: '3', kdMalaysia: '0', cpc: '0.16', change1y: '+7%', siteTraffic: '6,773', rankingTerms: '28', terms: 'shuang hor, shuang hor malaysia', sites: 'shuanghor.com.my' },
  { rank: 21, name: 'Elken', searches: '3,900', searchesN: 3900, kdName: '0', kdMalaysia: '2', cpc: '0.49', change1y: '−33%', siteTraffic: '3,466', rankingTerms: '90', terms: 'elken, elken malaysia', sites: 'elken.com' },
  { rank: 22, name: 'Movon', searches: '3,600', searchesN: 3600, kdName: '0', kdMalaysia: '–', cpc: '1.29', change1y: '+1%', siteTraffic: '8,982', rankingTerms: '92', terms: 'movon', sites: 'movon.com.my' },
  { rank: 23, name: "Best World (DR's Secret)", searches: '3,490', searchesN: 3490, kdName: '6', kdMalaysia: '0', cpc: '0.19', change1y: '−11%', siteTraffic: '941', rankingTerms: '55', terms: "dr's secret, bwl malaysia", sites: 'drs-secret.com, bwlgroup.com' },
  { rank: 24, name: 'PM-International (FitLine)', searches: '3,360', searchesN: 3360, kdName: '1', kdMalaysia: '0', cpc: '0.13', change1y: '−25%', siteTraffic: '1,745', rankingTerms: '76', terms: 'fitline, pm international, pm international malaysia, fitline malaysia', sites: 'pm-international.com, fitline.com' },
  { rank: 25, name: 'Riway', searches: '3,280', searchesN: 3280, kdName: '15', kdMalaysia: '0', cpc: '0.22', change1y: '−28%', siteTraffic: '3,060', rankingTerms: '12', terms: 'riway, riway malaysia', sites: 'riway.com' },
  { rank: 26, name: 'Forever Living', searches: '2,990', searchesN: 2990, kdName: '12', kdMalaysia: '0', cpc: '0.12', change1y: 'n/a', siteTraffic: '1,486', rankingTerms: '42', terms: 'forever living, forever living malaysia', sites: 'foreverliving.com' },
  { rank: 27, name: 'Zhulian', searches: '2,790', searchesN: 2790, kdName: '16', kdMalaysia: '24', cpc: '0.12', change1y: '−31%', siteTraffic: '2,582', rankingTerms: '191', terms: 'zhulian, zhulian malaysia', sites: 'zhulian.com.my, zhulian.com' },
  { rank: 28, name: 'LifeWave', searches: '2,780', searchesN: 2780, kdName: '13', kdMalaysia: '0', cpc: '0.06', change1y: '−16%', siteTraffic: '1,752', rankingTerms: '8', terms: 'lifewave, lifewave malaysia', sites: 'lifewave.com' },
  { rank: 29, name: 'SK Intellix (SK Magic)', searches: '2,610', searchesN: 2610, kdName: '–', kdMalaysia: '0', cpc: '0.63', change1y: '−6%', siteTraffic: '7,439', rankingTerms: '195', terms: 'sk magic malaysia, sk intellix malaysia', sites: 'skmagic.com.my' },
  { rank: 30, name: 'AmLife', searches: '2,440', searchesN: 2440, kdName: '0', kdMalaysia: '–', cpc: '0.16', change1y: '−1%', siteTraffic: '2,173', rankingTerms: '10', terms: 'amlife, amlife malaysia', sites: 'amlife.com.my' },
];

export const pdfSeparate: PdfSeparate[] = [
  { name: 'Public Gold', note: 'Gold dealer; volume is driven largely by gold-price interest', searches: '377,900', searchesN: 377900, kdName: '6' },
  { name: 'Cuckoo', note: 'Home-appliance rental, similar to Coway', searches: '27,600', searchesN: 27600, kdName: '27' },
  { name: 'USANA', note: 'Nutrition network marketing', searches: '7,800', searchesN: 7800, kdName: '11' },
  { name: 'Ogawa', note: 'Massage chairs, mainly retail', searches: '6,800', searchesN: 6800, kdName: '11' },
];

export const pdfMovers = {
  rising: [
    { name: 'LifeWave', y2019: '78', y2026: '1,883', change: '24.0x' },
    { name: "Best World (DR's Secret)", y2019: '430', y2026: '2,808', change: '6.5x' },
    { name: 'Eskayvie', y2019: '1,170', y2026: '7,442', change: '6.4x' },
    { name: 'BE International', y2019: '5,817', y2026: '16,842', change: '2.9x' },
    { name: 'Shaklee', y2019: '11,775', y2026: '30,692', change: '2.6x' },
    { name: 'SK Intellix (SK Magic)', y2019: '913', y2026: '2,208', change: '2.4x' },
  ],
  fading: [
    { name: 'Mary Kay', y2019: '19,325', y2026: '4,700', change: '−76%' },
    { name: 'Melaleuca', y2019: '25,467', y2026: '7,725', change: '−70%' },
    { name: 'Riway', y2019: '7,167', y2026: '2,350', change: '−67%' },
    { name: 'Hai-O (Sahajidah)', y2019: '9,117', y2026: '3,125', change: '−66%' },
    { name: 'Young Living', y2019: '26,283', y2026: '10,667', change: '−59%' },
    { name: 'Tupperware', y2019: '32,717', y2026: '16,517', change: '−50%' },
  ],
};

export const pdfLogin = [
  { term: 'amway login', searches: '33,100', kd: '12' },
  { term: 'coway login', searches: '33,100', kd: '0' },
  { term: 'shaklee login', searches: '9,900', kd: '8' },
  { term: 'atomy login', searches: '6,600', kd: '2' },
];

/** Figures table from the comparison markdown. Display strings kept as written. */
export type FigureRow = {
  name: string;
  country: string;
  sales2024: string;
  sales2025: string;
  basis: string;
  growth: string;
  momentum: string;
  payout: string;
  grade: string;
  url: string;
};

export const figureRows: FigureRow[] = [
  { name: 'Amway', country: 'United States', sales2024: '7,400', sales2025: '7,300', basis: 'Verified', growth: '-1%', momentum: '22', payout: '24%', grade: 'AA+', url: 'https://businessforhome.org/companies/amway/' },
  { name: 'Coway', country: 'South Korea', sales2024: '3,031', sales2025: '3,300', basis: 'Verified', growth: '+9%', momentum: '74', payout: '35%', grade: 'AA+', url: 'https://businessforhome.org/companies/coway/' },
  { name: 'Atomy', country: 'South Korea', sales2024: '1,830', sales2025: '1,700', basis: 'Verified', growth: '-7%', momentum: '35', payout: '35%', grade: 'AAA+', url: 'https://businessforhome.org/companies/atomy/' },
  { name: 'Shaklee', country: 'United States', sales2024: '500', sales2025: '500', basis: 'Estimated', growth: '0%', momentum: '60', payout: '35%', grade: 'AA+', url: 'https://businessforhome.org/companies/shaklee-review/' },
  { name: 'Herbalife', country: 'United States', sales2024: '5,000', sales2025: '5,038', basis: 'Verified', growth: '+1%', momentum: '19', payout: '27.9%', grade: 'AAA+', url: 'https://businessforhome.org/companies/herbalife/' },
  { name: 'Melaleuca', country: 'United States', sales2024: '2,200', sales2025: '1,900', basis: 'Estimated', growth: '-14%', momentum: '20', payout: '35%', grade: 'AA+', url: 'https://businessforhome.org/companies/melaleuca/' },
  { name: 'Young Living', country: 'United States', sales2024: '1,800', sales2025: '1,800', basis: 'Estimated', growth: '0%', momentum: '44', payout: '35%', grade: 'AAA+', url: 'https://businessforhome.org/companies/young-living-review/' },
  { name: 'Vorwerk (Thermomix)', country: 'Germany', sales2024: '4,100', sales2025: '4,200', basis: 'Verified', growth: '+2%', momentum: '96', payout: '35%', grade: 'AA+', url: 'https://businessforhome.org/companies/vorwerk-review/' },
  { name: 'Cosway', country: 'Malaysia', sales2024: '350', sales2025: '350', basis: 'Estimated', growth: '0%', momentum: '404', payout: '35%', grade: 'B', url: 'https://businessforhome.org/companies/cosway-review/' },
  { name: 'Nu Skin', country: 'United States', sales2024: '1,732', sales2025: '1,490', basis: 'Verified', growth: '-14%', momentum: '23', payout: '40%', grade: 'AA+', url: 'https://businessforhome.org/companies/nu-skin/' },
  { name: 'doTERRA', country: 'United States', sales2024: '2,000', sales2025: '2,000', basis: 'Estimated', growth: '0%', momentum: '37', payout: '35%', grade: 'AA+', url: 'https://businessforhome.org/companies/doterra/' },
  { name: 'Mary Kay', country: 'United States', sales2024: '2,400', sales2025: '2,400', basis: 'Estimated', growth: '0%', momentum: '112', payout: '35%', grade: 'A+', url: 'https://businessforhome.org/companies/mary-kay/' },
  { name: 'DXN', country: 'Malaysia', sales2024: '800', sales2025: '800', basis: 'Estimated', growth: '0%', momentum: '94', payout: '35%', grade: 'AA+', url: 'https://businessforhome.org/companies/dxn-global-review/' },
  { name: 'Hai-O (Sahajidah)', country: 'Malaysia', sales2024: '91', sales2025: '91', basis: 'Estimated', growth: '0%', momentum: '645', payout: '35%', grade: 'AA+', url: 'https://businessforhome.org/companies/sahajidah-hai-o/' },
  { name: 'Enagic (Kangen)', country: 'United States', sales2024: '147', sales2025: '147', basis: 'Estimated', growth: '0%', momentum: '66', payout: '35%', grade: 'AA+', url: 'https://businessforhome.org/companies/enagic-usa-review/' },
  { name: 'Elken', country: 'Malaysia', sales2024: '200', sales2025: '200', basis: 'Estimated', growth: '0%', momentum: '381', payout: '35%', grade: 'AA+', url: 'https://businessforhome.org/companies/elken-review/' },
  { name: "Best World (DR's Secret)", country: 'Singapore', sales2024: '235', sales2025: '325', basis: 'Verified', growth: '+38%', momentum: '389', payout: '35%', grade: 'AA+', url: 'https://businessforhome.org/companies/best-world-international/' },
  { name: 'PM-International (FitLine)', country: 'Luxembourg', sales2024: '3,220', sales2025: '4,088', basis: 'Verified', growth: '+27%', momentum: '3', payout: '35%', grade: 'AAA+', url: 'https://businessforhome.org/companies/pm-international/' },
  { name: 'Forever Living', country: 'United States', sales2024: '1,700', sales2025: '1,700', basis: 'Estimated', growth: '0%', momentum: '52', payout: '35%', grade: 'AA+', url: 'https://businessforhome.org/companies/forever-living-products/' },
  { name: 'Zhulian', country: 'Malaysia', sales2024: '108', sales2025: '108', basis: 'Estimated', growth: '0%', momentum: '662', payout: '35%', grade: 'B', url: 'https://businessforhome.org/companies/zhulian-marketing-review/' },
  { name: 'LifeWave', country: 'United States', sales2024: '555', sales2025: '581', basis: 'Verified', growth: '+5%', momentum: '1', payout: '60%', grade: 'AAA+', url: 'https://businessforhome.org/companies/lifewave/' },
];

export const figureNotes = {
  vorwerk: 'Figures are for the whole Vorwerk group; Thermomix is not listed separately.',
  enagic: 'Business For Home lists Enagic USA only, not Enagic worldwide.',
  payout: 'Business For Home shows the same 35% payout for most companies in this list.',
  growth: 'Where 2024 and 2025 carry the same figure, growth shows as 0%.',
};

const SLUGS: Record<string, string> = {
  Amway: 'amway',
  Coway: 'coway',
  Atomy: 'atomy',
  Shaklee: 'shaklee',
  Herbalife: 'herbalife',
  Tupperware: 'tupperware',
  'BE International': 'be-international',
  Melaleuca: 'melaleuca',
  'Young Living': 'young-living',
  'Vorwerk (Thermomix)': 'vorwerk-thermomix',
  Cosway: 'cosway',
  'Nu Skin': 'nu-skin',
  doTERRA: 'doterra',
  Avon: 'avon',
  Eskayvie: 'eskayvie',
  'Mary Kay': 'mary-kay',
  DXN: 'dxn',
  'Hai-O (Sahajidah)': 'hai-o-sahajidah',
  'Enagic (Kangen)': 'enagic-kangen',
  'Shuang Hor': 'shuang-hor',
  Elken: 'elken',
  Movon: 'movon',
  "Best World (DR's Secret)": 'best-world-drs-secret',
  'PM-International (FitLine)': 'pm-international-fitline',
  Riway: 'riway',
  'Forever Living': 'forever-living',
  Zhulian: 'zhulian',
  LifeWave: 'lifewave',
  'SK Intellix (SK Magic)': 'sk-intellix-sk-magic',
  AmLife: 'amlife',
  'Public Gold': 'public-gold',
  Cuckoo: 'cuckoo',
  USANA: 'usana',
  Ogawa: 'ogawa',
};

export function companySlug(name: string): string {
  const slug = SLUGS[name];
  if (!slug) throw new Error(`No slug for company: ${name}`);
  return slug;
}

export function hashSlug(name: string): string {
  return name.toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export type CatalogCompany = {
  name: string;
  slug: string;
  pdf?: PdfRanked;
  separate?: PdfSeparate;
  figures?: FigureRow;
  bfh?: BfhCompany;
};

export const catalog: CatalogCompany[] = [
  ...pdfRanked.map((pdf) => ({
    name: pdf.name,
    slug: companySlug(pdf.name),
    pdf,
    figures: figureRows.find((row) => row.name === pdf.name),
    bfh: bfhCompanies.find((row) => row.name === pdf.name),
  })),
  ...pdfSeparate.map((separate) => ({
    name: separate.name,
    slug: companySlug(separate.name),
    separate,
  })),
];

export function companyBySlug(slug: string): CatalogCompany | undefined {
  return catalog.find((c) => c.slug === slug);
}

export function companyPath(name: string, langPrefix = ''): string {
  return `${langPrefix}/mlm-company/${companySlug(name)}/`;
}

export function formatSales(value: number | null | undefined): string {
  if (value == null) return '—';
  return value.toLocaleString('en-US');
}

export function formatPayout(value: number | null | undefined): string {
  if (value == null) return '—';
  return `${value}%`;
}

export function formatGrowth(value: number | null | undefined): string {
  if (value == null) return '—';
  if (value > 0) return `+${value}%`;
  return `${value}%`;
}

export const missingFigure = '—';

export function countryLabel(country: string, ms: boolean): string {
  if (!ms) return country;
  const map: Record<string, string> = {
    'United States': 'Amerika Syarikat',
    'South Korea': 'Korea Selatan',
    Malaysia: 'Malaysia',
    Germany: 'Jerman',
    Singapore: 'Singapura',
    Luxembourg: 'Luxembourg',
  };
  return map[country] ?? country;
}

export function basisLabel(basis: string, ms: boolean): string {
  if (!ms) return basis;
  if (basis === 'Verified') return 'Disahkan';
  if (basis === 'Estimated') return 'Anggaran';
  return basis;
}
