import { LandingColors } from './types';

export const GITHUB_REPO_URL = 'https://github.com/umitunc/sheetgl';

export function getLandingColors(isDark: boolean): LandingColors {
  return {
    bg: isDark ? '#06070B' : '#FAF9FE',
    navBg: isDark ? 'rgba(6, 7, 11, 0.78)' : 'rgba(250, 249, 254, 0.85)',
    card: isDark ? 'rgba(18, 14, 33, 0.72)' : '#FFFFFF',
    cardBorder: isDark ? 'rgba(134, 59, 255, 0.22)' : 'rgba(134, 59, 255, 0.14)',
    border: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 23, 42, 0.08)',
    text: isDark ? '#F9FAFB' : '#0B081B',
    muted: isDark ? '#9CA3AF' : '#5E6478',
    ctaGradient: 'linear-gradient(135deg, #1E40AF 0%, #0284C7 50%, #0D9488 100%)',
    ctaHover: 'linear-gradient(135deg, #2563EB 0%, #0369A1 100%)',
    purpleAccent: '#863BFF',
    cyanAccent: '#38BDF8',
  };
}
