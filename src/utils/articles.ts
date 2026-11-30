import { getSiteCategories, type CategoryConfig } from './site-config';

const ITALIAN_MONTHS = [
  'gennaio',
  'febbraio',
  'marzo',
  'aprile',
  'maggio',
  'giugno',
  'luglio',
  'agosto',
  'settembre',
  'ottobre',
  'novembre',
  'dicembre',
];

const ENGLISH_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export type Locale = 'it' | 'en';

export function formatDate(date: Date, locale: Locale = 'it'): string {
  const day = date.getUTCDate();
  const year = date.getUTCFullYear();
  if (locale === 'en') {
    return `${ENGLISH_MONTHS[date.getUTCMonth()]} ${day}, ${year}`;
  }
  return `${day} ${ITALIAN_MONTHS[date.getUTCMonth()]} ${year}`;
}

export interface ResolvedCategory {
  id: string;
  slug: string;
  label: string;
  color: string;
}

export function slugifyCategory(raw: string): string {
  return String(raw || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'generale';
}

export function getCategories(locale: Locale = 'it'): ResolvedCategory[] {
  return getSiteCategories().map((c: CategoryConfig) => ({
    id: c.id,
    slug: slugifyCategory(c.id),
    label: locale === 'en' ? c.labelEn : c.labelIt,
    color: c.color,
  }));
}

export function getCategoryInfo(categoryId: string, locale: Locale = 'it'): ResolvedCategory {
  const list = getSiteCategories();
  const found = list.find((c) => c.id === categoryId);
  if (found) {
    return {
      id: found.id,
      slug: slugifyCategory(found.id),
      label: locale === 'en' ? found.labelEn : found.labelIt,
      color: found.color,
    };
  }
  const clean = String(categoryId || 'Generale').trim() || 'Generale';
  return {
    id: clean,
    slug: slugifyCategory(clean),
    label: clean,
    color: '#6e6e73',
  };
}

export const LEVEL_LABELS: Record<Locale, Record<'Divulgativo' | 'Intermedio' | 'Tecnico / Avanzato', string>> = {
  it: {
    Divulgativo: 'Divulgativo',
    Intermedio: 'Intermedio',
    'Tecnico / Avanzato': 'Tecnico / Avanzato',
  },
  en: {
    Divulgativo: 'Introductory',
    Intermedio: 'Intermediate',
    'Tecnico / Avanzato': 'Technical / Advanced',
  },
};

export function estimateReadingTime(body: string | undefined): number {
  if (!body) return 1;
  const cleaned = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/[#*_`>\-\[\]()]/g, ' ');
  const words = cleaned.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 190));
}
