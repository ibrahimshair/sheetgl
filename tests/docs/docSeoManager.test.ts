// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import {
  applyDocSeoMeta,
  buildDocCanonicalUrl,
  buildDocJsonLd,
  clearDocJsonLd,
} from '../../src/docs/utils/docSeoManager';

describe('docSeoManager (GEO / SEO Dynamic Meta & JSON-LD)', () => {
  beforeEach(() => {
    document.head.innerHTML = `
      <meta name="description" content="" />
      <meta property="og:title" content="" />
      <meta property="og:description" content="" />
      <meta property="og:url" content="" />
      <meta property="og:locale" content="" />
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

  it('should build clean canonical URLs for EN and TR routes', () => {
    expect(buildDocCanonicalUrl('quickstart', 'en')).toBe(
      'https://sheetgl.truncgil.com/documentation/quickstart'
    );
    expect(buildDocCanonicalUrl('quickstart', 'tr')).toBe(
      'https://sheetgl.truncgil.com/documentation/quickstart?lang=tr'
    );
  });

  it('should generate TechArticle and BreadcrumbList JSON-LD for GEO & SEO', () => {
    const jsonLd = buildDocJsonLd({
      sectionId: 'columns',
      sectionTitle: '25 Built-in Column Types',
      description: 'Explore SheetGL column painters and editors.',
      lang: 'en',
    }) as any;

    expect(jsonLd['@context']).toBe('https://schema.org');
    expect(jsonLd['@graph']).toHaveLength(2);
    expect(jsonLd['@graph'][0]['@type']).toBe('TechArticle');
    expect(jsonLd['@graph'][0].about.softwareVersion).toBe('2.2.8');
    expect(jsonLd['@graph'][1]['@type']).toBe('BreadcrumbList');
    expect(jsonLd['@graph'][1].itemListElement).toHaveLength(3);
  });

  it('should apply TR/EN document title, meta tags, hreflang links, and JSON-LD script', () => {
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
    expect(document.getElementById('canonical-link')?.getAttribute('href')).toBe(
      'https://sheetgl.truncgil.com/documentation/batch-store?lang=tr'
    );
    expect(document.getElementById('hreflang-en')?.getAttribute('href')).toBe(
      'https://sheetgl.truncgil.com/documentation/batch-store'
    );

    const script = document.getElementById('sheetgl-doc-jsonld');
    expect(script).not.toBeNull();
    expect(script?.textContent).toContain('TechArticle');
    expect(script?.textContent).toContain('BreadcrumbList');

    clearDocJsonLd();
    expect(document.getElementById('sheetgl-doc-jsonld')).toBeNull();
  });
});
