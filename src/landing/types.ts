export type LandingLang = 'tr' | 'en';

export type InstallTabKey = 'npm' | 'npx' | 'create' | 'pnpm' | 'yarn' | 'bun';

export interface InstallCommandItem {
  label: string;
  cmd: string;
  hint: string;
}

export interface LandingColors {
  bg: string;
  navBg: string;
  card: string;
  cardBorder: string;
  border: string;
  text: string;
  muted: string;
  ctaGradient: string;
  ctaHover: string;
  purpleAccent: string;
  cyanAccent: string;
}

export interface LandingFeature {
  icon: string;
  title: string;
  desc: string;
}

export interface LandingFaq {
  q: string;
  a: string;
}

export interface LandingStat {
  value: string;
  label: string;
}

export interface ComparisonRow {
  cap: string;
  sheetgl: string;
  ag: string;
  dev: string;
  hot: string;
}
