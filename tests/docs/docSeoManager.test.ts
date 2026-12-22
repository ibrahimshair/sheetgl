// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import {
  applyDocSeoMeta,
  buildDocCanonicalUrl,
  buildDocJsonLd,
  clearDocJsonLd,
} from '../../src/docs/utils/docSeoManager';
import { SHEETGL_VERSION } from '../../src/datagrid/version';

describe('docSeoManager (GEO / SEO Dynamic Meta & JSON-LD)', () => {
  beforeEach(() => {
    document.head.innerHTML = `
      <meta name="description" content="" />
      <meta property="og:title" content="" />
      <meta property="og:description" content="" />
      <meta property="og:url" content="" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:locale:alternate" content="tr_TR" />
      <meta name="twitter:title" content="" />
      <meta name="twitter:description" content="" />
      <link rel="canonical" id="canonical-link" href="" />
      <link rel="alternate" id="hreflang-en" hreflang="en" href="" />
      <link rel="alternate" id="hreflang-tr" hreflang="tr" href="" />
      <link rel="alternate" id="hreflang-default" hreflang="x-default" href="" />
    `;
    document.documentElement.lang = 'en';
    clearDocJsonLd();
  });

  it('should build clean canonical URLs for EN, TR, root, and trailing-slash inputs', () => {
    expect(buildDocCanonicalUrl('quickstart', 'en')).toBe(
      'https://sheetgl.truncgil.com/documentation/quickstart'
    );
    expect(buildDocCanonicalUrl('quickstart', 'tr')).toBe(
      'https://sheetgl.truncgil.com/documentation/quickstart?lang=tr'
    );
    expect(buildDocCanonicalUrl('', 'en', 'https://sheetgl.truncgil.com///')).toBe(
      'https://sheetgl.truncgil.com/documentation'
    );
    expect(buildDocCanonicalUrl('/columns/', 'tr')).toBe(
      'https://sheetgl.truncgil.com/documentation/columns?lang=tr'
    );
  });

  it('should generate TechArticle and BreadcrumbList JSON-LD with dynamic SHEETGL_VERSION', () => {
    const jsonLd = buildDocJsonLd({
      sectionId: 'columns',
      sectionTitle: '25 Built-in Column Types',
      description: 'Explore SheetGL column painters and editors.',
      lang: 'en',
    }) as any;

    expect(jsonLd['@context']).toBe('https://schema.org');
    expect(jsonLd['@graph']).toHaveLength(2);
    expect(jsonLd['@graph'][0]['@type']).toBe('TechArticle');
    expect(jsonLd['@graph'][0].about.softwareVersion).toBe(SHEETGL_VERSION);
    expect(jsonLd['@graph'][1]['@type']).toBe('BreadcrumbList');
    expect(jsonLd['@graph'][1].itemListElement).toHaveLength(3);
  });

  it('should apply TR/EN document title, meta tags, og:locale:alternate, hreflang links, and single JSON-LD script', () => {
    applyDocSeoMeta({
      sectionId: 'batch-store',
      sectionTitle: 'Toplu CRUD ve SSRM',
      description: 'Milyonluk veriler için ServerSideRowStore.',
      lang: 'tr',
    });

    expect(document.documentElement.lang).toBe('tr');
    expect(document.title).toBe('Toplu CRUD ve SSRM — SheetGL Dokümantasyon');
    expect(
      document.querySelector('meta[name="description"]')?.getAttribute('content')
    ).toBe('Milyonluk veriler için ServerSideRowStore.');
    expect(
      document.querySelector('meta[property="og:locale"]')?.getAttribute('content')
    ).toBe('tr_TR');
    expect(
      document.querySelector('meta[property="og:locale:alternate"]')?.getAttribute('content')
    ).toBe('en_US');
    expect(document.getElementById('canonical-link')?.getAttribute('href')).toBe(
      'https://sheetgl.truncgil.com/documentation/batch-store?lang=tr'
    );
    expect(document.getElementById('hreflang-en')?.getAttribute('href')).toBe(
      'https://sheetgl.truncgil.com/documentation/batch-store'
    );

    // Calling again should update the existing JSON-LD script without creating duplicates
    applyDocSeoMeta({
      sectionId: 'quickstart',
      sectionTitle: 'Quick Start',
      description: 'Install SheetGL in seconds.',
      lang: 'en',
    });

    const scripts = document.querySelectorAll('script#sheetgl-doc-jsonld');
    expect(scripts.length).toBe(1);
    expect(scripts[0].textContent).toContain('Quick Start');

    clearDocJsonLd();
    expect(document.getElementById('sheetgl-doc-jsonld')).toBeNull();
  });

  it('should fall back to attribute selectors and not throw when optional meta/link nodes are missing', () => {
    document.head.innerHTML = `
      <link rel="canonical" href="" />
      <link rel="alternate" hreflang="tr" href="" />
    `;

    expect(() =>
      applyDocSeoMeta({
        sectionId: 'validation',
        sectionTitle: 'Validation',
        description: 'Async and static validation.',
        lang: 'en',
      })
    ).not.toThrow();

    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://sheetgl.truncgil.com/documentation/validation'
    );
    expect(
      document.querySelector('link[rel="alternate"][hreflang="tr"]')?.getAttribute('href')
    ).toBe('https://sheetgl.truncgil.com/documentation/validation?lang=tr');
  });
});
