import rawConfig from '../data/site-config.json';

export interface CategoryConfig {
  id: string;
  labelIt: string;
  labelEn: string;
  color: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    subtitleIt: string;
    subtitleEn: string;
  };
  theme: {
    preset: 'alabaster' | 'ceramic' | 'graphite' | 'obsidian';
    accentLight: string;
    accentDark: string;
    headingFont: 'sans' | 'serif';
    proseFont: 'sans' | 'serif';
    radius: 'sharp' | 'ive' | 'soft';
    spacing: 'airy' | 'balanced' | 'compact';
    heroAlign: 'center' | 'left';
    showBearingMark: boolean;
  };
  hero: {
    kickerIt: string;
    kickerEn: string;
    titleIt: string;
    titleEn: string;
    leadIt: string;
    leadEn: string;
    showPillars: boolean;
    pillars: Array<{
      codeIt: string;
      codeEn: string;
      textIt: string;
      textEn: string;
    }>;
  };
  footer: {
    taglineIt: string;
    taglineEn: string;
  };
  categories?: CategoryConfig[];
}

export const DEFAULT_CATEGORIES: CategoryConfig[] = [
  { id: 'Meccatronica & Hybrid', labelIt: 'Meccanica × AI', labelEn: 'Mechanical × AI', color: '#0f766e' },
  { id: 'Meccanica', labelIt: 'Meccanica', labelEn: 'Mechanical Engineering', color: '#c85a17' },
  { id: 'AI & Software', labelIt: 'AI & Software', labelEn: 'AI & Software', color: '#0071e3' },
];

export const siteConfig = rawConfig as SiteConfig;

export function getSiteCategories(cfg: SiteConfig = siteConfig): CategoryConfig[] {
  const raw = Array.isArray(cfg?.categories) && cfg.categories.length > 0 ? cfg.categories : DEFAULT_CATEGORIES;
  return raw
    .filter((c) => c && typeof c.id === 'string' && c.id.trim())
    .map((c) => ({
      id: c.id.trim(),
      labelIt: (c.labelIt || c.id).trim(),
      labelEn: (c.labelEn || c.labelIt || c.id).trim(),
      color: HEX_COLOR.test(c.color) ? c.color : '#0071e3',
    }));
}

const RADIUS_MAP: Record<SiteConfig['theme']['radius'], { card: string; control: string }> = {
  sharp: { card: '10px', control: '8px' },
  ive: { card: '22px', control: '12px' },
  soft: { card: '28px', control: '16px' },
};

const SPACING_MAP: Record<SiteConfig['theme']['spacing'], { heroPad: string; sectionGap: string }> = {
  airy: { heroPad: 'clamp(4.5rem, 10vw, 7.5rem)', sectionGap: '3.5rem' },
  balanced: { heroPad: 'clamp(3.25rem, 7vw, 5.25rem)', sectionGap: '2.5rem' },
  compact: { heroPad: 'clamp(2.25rem, 5vw, 3.5rem)', sectionGap: '1.75rem' },
};

const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;

export function buildThemeStyleVars(cfg: SiteConfig = siteConfig): string {
  const rad = Object.hasOwn(RADIUS_MAP, cfg.theme.radius) ? RADIUS_MAP[cfg.theme.radius] : RADIUS_MAP.ive;
  const space = Object.hasOwn(SPACING_MAP, cfg.theme.spacing) ? SPACING_MAP[cfg.theme.spacing] : SPACING_MAP.airy;
  const headingVar = cfg.theme.headingFont === 'serif' ? 'var(--font-serif)' : 'var(--font-display)';
  const proseVar = cfg.theme.proseFont === 'serif' ? 'var(--font-serif)' : 'var(--font-sans)';
  const accentLight = HEX_COLOR.test(cfg.theme.accentLight) ? cfg.theme.accentLight : '#0071e3';
  const accentDark = HEX_COLOR.test(cfg.theme.accentDark) ? cfg.theme.accentDark : '#2997ff';

  return [
    `--user-accent-light: ${accentLight};`,
    `--user-accent-dark: ${accentDark};`,
    `--radius-card: ${rad.card};`,
    `--radius-control: ${rad.control};`,
    `--hero-pad-y: ${space.heroPad};`,
    `--section-gap: ${space.sectionGap};`,
    `--font-heading: ${headingVar};`,
    `--font-prose: ${proseVar};`,
  ].join(' ');
}
