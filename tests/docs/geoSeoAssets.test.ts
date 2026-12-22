import { describe, it, expect } from 'vitest';
import indexHtmlRaw from '../../index.html?raw';
import llmsTxtRaw from '../../public/llms.txt?raw';
import sitemapXmlRaw from '../../public/sitemap.xml?raw';
import robotsTxtRaw from '../../public/robots.txt?raw';

const MAX_MODULAR_LINES = 300;

const docsComponentModules = import.meta.glob('../../src/docs/components/*.{ts,tsx}', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const docsUtilModules = import.meta.glob('../../src/docs/utils/*.{ts,tsx}', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const docsTestModules = import.meta.glob('./*.{ts,tsx}', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

describe('GEO & SEO Static Assets', () => {
  it('index.html contains essential SEO meta tags, hreflang links, and JSON-LD', () => {
    expect(indexHtmlRaw).toContain('rel="canonical"');
    expect(indexHtmlRaw).toContain('hreflang="en"');
    expect(indexHtmlRaw).toContain('hreflang="tr"');
    expect(indexHtmlRaw).toContain('application/ld+json');
    expect(indexHtmlRaw).toContain('llms.txt');
  });

  it('public/llms.txt provides concise GEO metadata and install instructions', () => {
    expect(llmsTxtRaw).toContain('# SheetGL');
    expect(llmsTxtRaw).toContain('npm install sheetgl');
    expect(llmsTxtRaw).toContain('https://sheetgl.truncgil.com');
  });

  it('public/sitemap.xml is a valid urlset with canonical root and documentation entries', () => {
    expect(sitemapXmlRaw).toContain('<urlset');
    expect(sitemapXmlRaw).toContain('https://sheetgl.truncgil.com/');
    expect(sitemapXmlRaw).toContain('https://sheetgl.truncgil.com/documentation');
    expect(sitemapXmlRaw).toContain('hreflang="tr"');
  });

  it('public/robots.txt allows standard & AI/GEO crawlers and declares sitemap & llms.txt', () => {
    expect(robotsTxtRaw).toContain('User-agent: *');
    expect(robotsTxtRaw).toContain('Allow: /');
    expect(robotsTxtRaw).toContain('User-agent: OAI-SearchBot');
    expect(robotsTxtRaw).toContain('User-agent: GPTBot');
    expect(robotsTxtRaw).toContain('User-agent: ClaudeBot');
    expect(robotsTxtRaw).toContain('User-agent: PerplexityBot');
    expect(robotsTxtRaw).toContain('User-agent: Google-Extended');
    expect(robotsTxtRaw).toContain('Sitemap: https://sheetgl.truncgil.com/sitemap.xml');
    expect(robotsTxtRaw).toContain('https://sheetgl.truncgil.com/llms.txt');
  });
});

describe('Docs Modularity Guard (<= 300 lines per file)', () => {
  it('keeps all src/docs/components and src/docs/utils modules within 300 lines', () => {
    const entries = [
      ...Object.entries(docsComponentModules),
      ...Object.entries(docsUtilModules),
    ];
    expect(entries.length).toBeGreaterThan(0);

    for (const [filePath, source] of entries) {
      const lineCount = source.split(/\r?\n/).length;
      expect(lineCount, `${filePath} exceeded ${MAX_MODULAR_LINES} lines (${lineCount})`).toBeLessThanOrEqual(
        MAX_MODULAR_LINES
      );
    }
  });

  it('keeps all tests/docs test files within 300 lines', () => {
    const entries = Object.entries(docsTestModules);
    expect(entries.length).toBeGreaterThan(0);

    for (const [filePath, source] of entries) {
      const lineCount = source.split(/\r?\n/).length;
      expect(lineCount, `${filePath} exceeded ${MAX_MODULAR_LINES} lines (${lineCount})`).toBeLessThanOrEqual(
        MAX_MODULAR_LINES
      );
    }
  });
});
