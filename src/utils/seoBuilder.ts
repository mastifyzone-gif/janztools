import {
  CATEGORIES,
  STATIC_PAGES,
  TOOLS_CATALOG,
  getCategoryBySlug,
  getStaticPageByPath,
  getToolBySlug,
} from '../data/seoRoutes.ts';
import { US_GUIDES, getGuideBySlug } from '../data/guidesData.ts';
import { TOP_TOOLS_CONTENT } from '../data/topToolsContent.ts';

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function getAllSeoRoutes(): string[] {
  return [
    '/',
    '/all-tools',
    '/guides',
    ...CATEGORIES.map((c) => `/category/${c.slug}`),
    ...TOOLS_CATALOG.map((t) => `/tools/${t.slug}`),
    ...US_GUIDES.map((g) => `/guides/${g.slug}`),
    ...STATIC_PAGES.map((p) => p.path),
  ];
}

function buildOrganizationSchema(cleanBase: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Janz Media',
    url: `${cleanBase}/`,
    email: 'contact.janzmedia@gmail.com',
    brand: {
      '@type': 'Brand',
      name: 'ClearKit',
    },
  };
}

function buildBreadcrumbSchema(
  cleanBase: string,
  items: { name: string; path: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path === '/' ? `${cleanBase}/` : `${cleanBase}${item.path}`,
    })),
  };
}

function serializeSchemas(schemas: unknown[]): string[] {
  return schemas
    .filter((s): s is Record<string, unknown> => Boolean(s && typeof s === 'object'))
    .map((schema) => {
      if (!schema['@context'] || !schema['@type']) {
        throw new Error(`Invalid JSON-LD schema missing @context/@type: ${JSON.stringify(schema)}`);
      }
      const json = JSON.stringify(schema);
      JSON.parse(json);
      return `<script type="application/ld+json">${json}</script>`;
    });
}

export function buildSeoHead(
  reqPath: string,
  baseUrl: string
): {
  title: string;
  description: string;
  extraHead: string;
  fallbackHtml: string;
  is404?: boolean;
} {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const cleanPath = reqPath.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  const canonicalUrl = cleanPath === '/' ? `${cleanBase}/` : `${cleanBase}${cleanPath}`;
  const orgSchema = buildOrganizationSchema(cleanBase);

  if (cleanPath.startsWith('/tools/')) {
    const slug = cleanPath.replace('/tools/', '');
    const tool = getToolBySlug(slug);
    if (tool) {
      const cat = getCategoryBySlug(tool.category);
      const editorial = TOP_TOOLS_CONTENT[tool.slug];
      const faqs = editorial?.faqs ?? tool.faqs;

      const webAppSchema = {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: tool.name,
        url: canonicalUrl,
        applicationCategory: tool.applicationCategory,
        operatingSystem: 'All',
        description: tool.seoDescription,
        inLanguage: 'en-US',
        publisher: {
          '@type': 'Organization',
          name: 'Janz Media',
          url: `${cleanBase}/`,
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      };

      const breadcrumbSchema = buildBreadcrumbSchema(cleanBase, [
        { name: 'Home', path: '/' },
        ...(cat ? [{ name: cat.shortLabel, path: `/category/${cat.slug}` }] : []),
        { name: tool.shortName, path: cleanPath },
      ]);

      const faqSchema =
        faqs.length > 0
          ? {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            }
          : null;

      const fallbackHtml = `<main style="max-width:72rem;margin:0 auto;padding:2rem 1rem;font-family:system-ui,sans-serif">
  <h1>${escapeHtml(tool.name)}</h1>
  <p>${escapeHtml(tool.tagline)}</p>
</main>`;

      return {
        title: tool.seoTitle,
        description: tool.seoDescription,
        extraHead: [
          `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
          `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
          `<meta name="keywords" content="${escapeHtml(tool.keywords.join(', '))}" />`,
          ...serializeSchemas([orgSchema, webAppSchema, breadcrumbSchema, faqSchema]),
        ].join('\n    '),
        fallbackHtml,
      };
    }
  }

  if (cleanPath.startsWith('/category/')) {
    const slug = cleanPath.replace('/category/', '');
    const cat = getCategoryBySlug(slug);
    if (cat) {
      const catTools = TOOLS_CATALOG.filter((t) => t.category === cat.slug);
      const collectionSchema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: cat.name,
        description: cat.seoDescription,
        url: canonicalUrl,
        inLanguage: 'en-US',
        publisher: {
          '@type': 'Organization',
          name: 'Janz Media',
          url: `${cleanBase}/`,
        },
      };
      const breadcrumbSchema = buildBreadcrumbSchema(cleanBase, [
        { name: 'Home', path: '/' },
        { name: cat.shortLabel, path: cleanPath },
      ]);
      const fallbackHtml = `<main style="max-width:72rem;margin:0 auto;padding:2rem 1rem;font-family:system-ui,sans-serif">
  <h1>${escapeHtml(cat.name)}</h1>
  <p>${escapeHtml(cat.intro)}</p>
  <ul>${catTools
    .map(
      (t) =>
        `<li><a href="${escapeHtml(`${cleanBase}/tools/${t.slug}`)}">${escapeHtml(t.name)}</a> — ${escapeHtml(t.tagline)}</li>`
    )
    .join('')}</ul>
</main>`;
      return {
        title: cat.seoTitle,
        description: cat.seoDescription,
        extraHead: [
          `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
          `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
          ...serializeSchemas([orgSchema, collectionSchema, breadcrumbSchema]),
        ].join('\n    '),
        fallbackHtml,
      };
    }
  }

  if (cleanPath === '/guides') {
    const breadcrumbSchema = buildBreadcrumbSchema(cleanBase, [
      { name: 'Home', path: '/' },
      { name: 'US Guides', path: '/guides' },
    ]);
    const collectionSchema = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'US Money, Tax & Utility Guides',
      description:
        'Practical US guides explaining mortgage rules, paychecks, 401(k) matches, state sales taxes, PDF privacy, and everyday math.',
      url: canonicalUrl,
      inLanguage: 'en-US',
      publisher: {
        '@type': 'Organization',
        name: 'Janz Media',
        url: `${cleanBase}/`,
      },
    };
    const fallbackHtml = `<main style="max-width:72rem;margin:0 auto;padding:2rem 1rem;font-family:system-ui,sans-serif">
  <h1>US Money, Tax &amp; Utility Guides</h1>
</main>`;
    return {
      title: 'US Money, Tax & Utility Guides | ClearKit',
      description:
        'In-depth guides published by Janz Media explaining US mortgage rules, paychecks, 401(k)s, state sales taxes, PDF privacy, and everyday math.',
      extraHead: [
        `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
        `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
        ...serializeSchemas([orgSchema, collectionSchema, breadcrumbSchema]),
      ].join('\n    '),
      fallbackHtml,
    };
  }

  if (cleanPath.startsWith('/guides/')) {
    const slug = cleanPath.replace('/guides/', '');
    const guide = getGuideBySlug(slug);
    if (guide) {
      const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: guide.title,
        description: guide.seoDescription,
        mainEntityOfPage: canonicalUrl,
        inLanguage: 'en-US',
        author: {
          '@type': 'Organization',
          name: 'Janz Media',
          url: `${cleanBase}/`,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Janz Media',
          url: `${cleanBase}/`,
        },
      };
      const breadcrumbSchema = buildBreadcrumbSchema(cleanBase, [
        { name: 'Home', path: '/' },
        { name: 'US Guides', path: '/guides' },
        { name: guide.categoryLabel, path: cleanPath },
      ]);
      const fallbackHtml = `<main style="max-width:72rem;margin:0 auto;padding:2rem 1rem;font-family:system-ui,sans-serif">
  <h1>${escapeHtml(guide.title)}</h1>
  <p>${escapeHtml(guide.summary)}</p>
</main>`;
      return {
        title: guide.seoTitle,
        description: guide.seoDescription,
        extraHead: [
          `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
          `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
          ...serializeSchemas([orgSchema, articleSchema, breadcrumbSchema]),
        ].join('\n    '),
        fallbackHtml,
      };
    }
  }

  const staticPage = getStaticPageByPath(cleanPath);
  if (staticPage) {
    const breadcrumbSchema = buildBreadcrumbSchema(cleanBase, [
      { name: 'Home', path: '/' },
      { name: staticPage.title, path: cleanPath },
    ]);
    const fallbackHtml = `<main style="max-width:72rem;margin:0 auto;padding:2rem 1rem;font-family:system-ui,sans-serif">
  <h1>${escapeHtml(staticPage.title)}</h1>
  <p>${escapeHtml(staticPage.seoDescription)}</p>
</main>`;
    return {
      title: staticPage.seoTitle,
      description: staticPage.seoDescription,
      extraHead: [
        `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
        `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
        ...serializeSchemas([orgSchema, breadcrumbSchema]),
      ].join('\n    '),
      fallbackHtml,
    };
  }

  if (cleanPath === '/all-tools') {
    const breadcrumbSchema = buildBreadcrumbSchema(cleanBase, [
      { name: 'Home', path: '/' },
      { name: 'All Tools Directory', path: '/all-tools' },
    ]);
    const collectionSchema = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `All ${TOOLS_CATALOG.length} Free Daily Online Tools & Calculators`,
      description: `Browse all ${TOOLS_CATALOG.length} free browser-based US calculators, PDF tools, image utilities, and developer utilities published by Janz Media.`,
      url: canonicalUrl,
      inLanguage: 'en-US',
      publisher: {
        '@type': 'Organization',
        name: 'Janz Media',
        url: `${cleanBase}/`,
      },
    };
    const fallbackHtml = `<main style="max-width:72rem;margin:0 auto;padding:2rem 1rem;font-family:system-ui,sans-serif">
  <h1>All ${TOOLS_CATALOG.length} Free Daily Online Tools &amp; Calculators</h1>
</main>`;
    return {
      title: `All ${TOOLS_CATALOG.length} Free Daily Online Tools & Calculators Directory | ClearKit`,
      description: `Browse all ${TOOLS_CATALOG.length} free, fast-loading US calculators, PDF tools, image utilities, and developer tools indexed by ClearKit.`,
      extraHead: [
        `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
        `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
        ...serializeSchemas([orgSchema, collectionSchema, breadcrumbSchema]),
      ].join('\n    '),
      fallbackHtml,
    };
  }

  if (cleanPath === '/') {
    const siteSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'ClearKit',
      url: `${cleanBase}/`,
      description:
        'Free, fast-loading daily calculators, unit converters, text utilities, and developer tools built for US standards by Janz Media.',
      inLanguage: 'en-US',
      publisher: {
        '@type': 'Organization',
        name: 'Janz Media',
        url: `${cleanBase}/`,
      },
    };

    const homeFallback = `<main style="max-width:72rem;margin:0 auto;padding:2rem 1rem;font-family:system-ui,sans-serif">
  <h1>ClearKit – Free Daily Online Tools &amp; Calculators (US)</h1>
  <p>Free, fast-loading daily calculators, unit converters, text utilities, and developer tools built for US standards.</p>
</main>`;

    return {
      title: 'ClearKit – Free Daily Online Tools & Calculators (US)',
      description:
        'Free, fast-loading daily calculators, unit converters, text utilities, and developer tools built for US standards. Instant results with zero sign-up.',
      extraHead: [
        `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
        `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
        ...serializeSchemas([orgSchema, siteSchema]),
      ].join('\n    '),
      fallbackHtml: homeFallback,
    };
  }

  return {
    title: 'Page Not Found | ClearKit',
    description: `The requested page could not be found. Explore all ${TOOLS_CATALOG.length} free US calculators and utilities on ClearKit.`,
    is404: true,
    extraHead: [
      `<meta name="robots" content="noindex, follow" />`,
      `<meta property="og:url" content="${escapeHtml(`${cleanBase}/`)}" />`,
      ...serializeSchemas([orgSchema]),
    ].join('\n    '),
    fallbackHtml: `<main style="max-width:72rem;margin:0 auto;padding:2rem 1rem;font-family:system-ui,sans-serif">
  <h1>Page Not Found</h1>
  <p><a href="${escapeHtml(`${cleanBase}/`)}">Go to ClearKit Homepage</a></p>
</main>`,
  };
}

export function injectSeoIntoHtml(
  html: string,
  reqPath: string,
  baseUrl: string,
  renderedRootHtml?: string
): string {
  const { title, description, extraHead, is404 } = buildSeoHead(reqPath, baseUrl);
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);

  const cleanBase = baseUrl.replace(/\/+$/, '');
  let out = html
    .replace(
      /(href|content)="[^"]*\/assets\/aistudio\/Blue_C_Wrench_Tech_Emblem_9889a1c1\.png"/g,
      `$1="${cleanBase}/assets/aistudio/Blue_C_Wrench_Tech_Emblem_9889a1c1.png"`
    )
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    )
    .replace('<!--__SEO_HEAD__-->', extraHead);

  if (is404) {
    out = out.replace(
      /<meta\s+name="robots"\s+content="index, follow"\s*\/?>/i,
      '<meta name="robots" content="noindex, follow" />'
    );
  }

  if (renderedRootHtml) {
    out = out.replace(
      '<div id="root"></div>',
      `<div id="root" data-ssr-prerendered="true">${renderedRootHtml}</div>`
    );
  }

  return out;
}

export function buildRobotsTxt(baseUrl: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  return `User-agent: *\nAllow: /\n\nSitemap: ${cleanBase}/sitemap.xml\n`;
}

export function buildSitemapXml(baseUrl: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const today = new Date().toISOString().split('T')[0];
  const urls = [
    { loc: `${cleanBase}/`, priority: '1.0', changefreq: 'daily' },
    { loc: `${cleanBase}/all-tools`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${cleanBase}/guides`, priority: '0.85', changefreq: 'weekly' },
    ...CATEGORIES.map((c) => ({
      loc: `${cleanBase}/category/${c.slug}`,
      priority: '0.85',
      changefreq: 'weekly',
    })),
    ...TOOLS_CATALOG.map((t) => ({
      loc: `${cleanBase}/tools/${t.slug}`,
      priority: '0.95',
      changefreq: 'weekly',
    })),
    ...US_GUIDES.map((g) => ({
      loc: `${cleanBase}/guides/${g.slug}`,
      priority: '0.8',
      changefreq: 'monthly',
    })),
    ...STATIC_PAGES.map((p) => ({
      loc: `${cleanBase}${p.path}`,
      priority: '0.6',
      changefreq: 'monthly',
    })),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeHtml(u.loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;
}
