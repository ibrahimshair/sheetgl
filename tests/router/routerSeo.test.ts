// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { buildRoutePath, parseLocationPath, syncSeoMeta } from '../../src/router';
import routerRaw from '../../src/router.ts?raw';
import enApiRaw from '../../docs/en/API.md?raw';
import trApiRaw from '../../docs/tr/API.md?raw';

describe('Router & SEO/GEO Meta Synchronization', () => {
  beforeEach(() => {
    document.head.innerHTML = `
      <meta name="description" content="" />
      <meta property="og:title" id="og-title" content="" />
      <meta property="og:description" id="og-description" content="" />
      <meta property="og:url" id="og-url" content="" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:locale:alternate" content="tr_TR" />
      <meta name="twitter:title" id="twitter-title" content="" />
      <meta name="twitter:description" id="twitter-description" content="" />
      <link rel="canonical" id="canonical-link" href="" />
      <link rel="alternate" id="hreflang-en" hreflang="en" href="" />
      <link rel="alternate" id="hreflang-tr" hreflang="tr" href="" />
      <link rel="alternate" id="hreflang-default" hreflang="x-default" href="" />
    `;
    document.documentElement.lang = 'en';
  });

  it('parses landing, demo/studio, docs root, and deep-linked documentation paths', () => {
    expect(parseLocationPath('/')).toEqual({ view: 'landing' });
    expect(parseLocationPath('/demo')).toEqual({ view: 'studio' });
    expect(parseLocationPath('/studio/')).toEqual({ view: 'studio' });
    expect(parseLocationPath('/documentation')).toEqual({ view: 'docs', docSection: 'quickstart' });
    expect(parseLocationPath('/docs/')).toEqual({ view: 'docs', docSection: 'quickstart' });
    expect(parseLocationPath('/documentation/columns/currency/formatting')).toEqual({
      view: 'docs',
      docSection: 'columns',
      docSub: 'currency/formatting',
    });
  });

  it('builds canonical route paths for landing, studio, and docs views', () => {
    expect(buildRoutePath('landing')).toBe('/');
    expect(buildRoutePath('studio')).toBe('/demo');
    expect(buildRoutePath('docs', 'quickstart')).toBe('/documentation');
    expect(buildRoutePath('docs', 'validation')).toBe('/documentation/validation');
    expect(buildRoutePath('docs', 'columns', 'date/overview')).toBe(
      '/documentation/columns/date/overview'
    );
  });

  it('syncs TR/EN document title, og:locale, og:locale:alternate, canonical, and hreflang links', () => {
    syncSeoMeta({ view: 'docs', docSection: 'batch-store' }, 'tr');

    expect(document.documentElement.lang).toBe('tr');
    expect(document.title).toContain('Batch CRUD');
    expect(document.querySelector('meta[property="og:locale"]')?.getAttribute('content')).toBe('tr_TR');
    expect(
      document.querySelector('meta[property="og:locale:alternate"]')?.getAttribute('content')
    ).toBe('en_US');
    expect(document.getElementById('canonical-link')?.getAttribute('href')).toBe(
      'https://sheetgl.truncgil.com/documentation/batch-store'
    );
    expect(document.getElementById('hreflang-tr')?.getAttribute('href')).toBe(
      'https://sheetgl.truncgil.com/documentation/batch-store?lang=tr'
    );

    syncSeoMeta({ view: 'studio' }, 'en');
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toContain('Live Demo Studio');
    expect(document.querySelector('meta[property="og:locale"]')?.getAttribute('content')).toBe('en_US');
  });

  it('falls back to attribute selectors and handles unknown doc sections without throwing', () => {
    document.head.innerHTML = `
      <link rel="canonical" href="" />
      <link rel="alternate" hreflang="tr" href="" />
    `;

    expect(() => syncSeoMeta({ view: 'docs', docSection: 'unknown-section' }, 'en')).not.toThrow();
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://sheetgl.truncgil.com/documentation/unknown-section'
    );
    expect(
      document.querySelector('link[rel="alternate"][hreflang="tr"]')?.getAttribute('href')
    ).toBe('https://sheetgl.truncgil.com/documentation/unknown-section?lang=tr');
  });

  it('maintains TR/EN API documentation structural parity and keeps router.ts <= 300 lines', () => {
    const routerLines = routerRaw.split(/\r?\n/).length;
    expect(routerLines).toBeLessThanOrEqual(300);

    const enHeadings = enApiRaw.match(/^##\s+\d+\./gm) ?? [];
    const trHeadings = trApiRaw.match(/^##\s+\d+\./gm) ?? [];
    expect(enHeadings.length).toBe(5);
    expect(trHeadings.length).toBe(enHeadings.length);

    expect(enApiRaw).toContain('../tr/API.md');
    expect(trApiRaw).toContain('../en/API.md');
    expect(enApiRaw).toContain('https://sheetgl.truncgil.com/llms.txt');
    expect(trApiRaw).toContain('https://sheetgl.truncgil.com/llms.txt');
  });
});
