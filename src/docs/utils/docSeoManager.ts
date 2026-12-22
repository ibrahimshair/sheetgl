import { SHEETGL_VERSION } from '../../datagrid/version';

export interface DocSeoContext {
  sectionId: string;
  sectionTitle: string;
  description: string;
  lang: 'tr' | 'en';
  baseUrl?: string;
}

const DEFAULT_BASE_URL = 'https://sheetgl.truncgil.com';
const DOC_JSONLD_SCRIPT_ID = 'sheetgl-doc-jsonld';

export function buildDocCanonicalUrl(
  sectionId: string,
  lang: 'tr' | 'en',
  baseUrl: string = DEFAULT_BASE_URL
): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const cleanSection = sectionId.replace(/^\/+|\/+$/g, '');
  const path = cleanSection ? `/documentation/${cleanSection}` : '/documentation';
  return lang === 'tr' ? `${cleanBase}${path}?lang=tr` : `${cleanBase}${path}`;
}

export function buildDocJsonLd(ctx: DocSeoContext): Record<string, unknown> {
  const baseUrl = (ctx.baseUrl ?? DEFAULT_BASE_URL).replace(/\/+$/, '');
  const canonicalUrl = buildDocCanonicalUrl(ctx.sectionId, ctx.lang, baseUrl);
  const docsRootUrl = ctx.lang === 'tr' ? `${baseUrl}/documentation?lang=tr` : `${baseUrl}/documentation`;
  const isTR = ctx.lang === 'tr';

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: ctx.sectionTitle,
        description: ctx.description,
        inLanguage: ctx.lang,
        url: canonicalUrl,
        author: {
          '@type': 'Organization',
          name: 'Trunçgil Teknoloji',
          url: 'https://www.truncgil.com',
        },
        about: {
          '@type': 'SoftwareApplication',
          name: 'SheetGL',
          softwareVersion: SHEETGL_VERSION,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'SheetGL',
            item: `${baseUrl}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: isTR ? 'Dokümantasyon' : 'Documentation',
            item: docsRootUrl,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: ctx.sectionTitle,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };
}

function setMetaContent(selector: string, content: string): void {
  const el = document.querySelector(selector);
  if (el) el.setAttribute('content', content);
}

function setLinkHref(id: string, fallbackSelector: string, href: string): void {
  const el = document.getElementById(id) ?? document.querySelector(fallbackSelector);
  if (el) el.setAttribute('href', href);
}

export function applyDocSeoMeta(ctx: DocSeoContext): void {
  if (typeof document === 'undefined') return;

  const baseUrl = (ctx.baseUrl ?? DEFAULT_BASE_URL).replace(/\/+$/, '');
  const canonicalUrl = buildDocCanonicalUrl(ctx.sectionId, ctx.lang, baseUrl);
  const enUrl = buildDocCanonicalUrl(ctx.sectionId, 'en', baseUrl);
  const trUrl = buildDocCanonicalUrl(ctx.sectionId, 'tr', baseUrl);
  const fullTitle = `${ctx.sectionTitle} — SheetGL ${ctx.lang === 'tr' ? 'Dokümantasyon' : 'Docs'}`;

  document.documentElement.lang = ctx.lang;
  document.title = fullTitle;

  setMetaContent('meta[name="description"]', ctx.description);
  setMetaContent('meta[property="og:title"]', fullTitle);
  setMetaContent('meta[property="og:description"]', ctx.description);
  setMetaContent('meta[property="og:url"]', canonicalUrl);
  setMetaContent('meta[property="og:locale"]', ctx.lang === 'tr' ? 'tr_TR' : 'en_US');
  setMetaContent('meta[property="og:locale:alternate"]', ctx.lang === 'tr' ? 'en_US' : 'tr_TR');
  setMetaContent('meta[name="twitter:title"]', fullTitle);
  setMetaContent('meta[name="twitter:description"]', ctx.description);

  setLinkHref('canonical-link', 'link[rel="canonical"]', canonicalUrl);
  setLinkHref('hreflang-en', 'link[rel="alternate"][hreflang="en"]', enUrl);
  setLinkHref('hreflang-tr', 'link[rel="alternate"][hreflang="tr"]', trUrl);
  setLinkHref('hreflang-default', 'link[rel="alternate"][hreflang="x-default"]', enUrl);

  let scriptEl = document.getElementById(DOC_JSONLD_SCRIPT_ID) as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = DOC_JSONLD_SCRIPT_ID;
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(buildDocJsonLd(ctx));
}

export function clearDocJsonLd(): void {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById(DOC_JSONLD_SCRIPT_ID);
  if (existing) existing.remove();
}
