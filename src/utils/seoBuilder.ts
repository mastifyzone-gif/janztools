import {
  CATEGORIES,
  STATIC_PAGES,
  TOOLS_CATALOG,
  getCategoryBySlug,
  getStaticPageByPath,
  getToolBySlug,
} from '../data/seoRoutes.ts';
import { US_GUIDES, getGuideBySlug } from '../data/guidesData.ts';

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

export function buildSeoHead(
  reqPath: string,
  baseUrl: string
): {
  title: string;
  description: string;
  extraHead: string;
  fallbackHtml: string;
} {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const cleanPath = reqPath.split('?')[0].replace(/\/+$/, '') || '/';
  const canonicalUrl = cleanPath === '/' ? `${cleanBase}/` : `${cleanBase}${cleanPath}`;

  if (cleanPath.startsWith('/tools/')) {
    const slug = cleanPath.replace('/tools/', '');
    const tool = getToolBySlug(slug);
    if (tool) {
      const cat = getCategoryBySlug(tool.category);
      const webAppSchema = {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: tool.name,
        url: canonicalUrl,
        applicationCategory: tool.applicationCategory,
        operatingSystem: 'All',
        description: tool.seoDescription,
        inLanguage: 'en-US',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      };

      const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: cleanBase },
          ...(cat
            ? [
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: cat.shortLabel,
                  item: `${cleanBase}/category/${cat.slug}`,
                },
              ]
            : []),
          {
            '@type': 'ListItem',
            position: cat ? 3 : 2,
            name: tool.shortName,
            item: canonicalUrl,
          },
        ],
      };

      const faqSchema =
        tool.faqs.length > 0
          ? {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: tool.faqs.map((faq) => ({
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
  <p>${escapeHtml(tool.searchIntentNote)}</p>
  <h2>How to Use</h2>
  <ol>${tool.howToSteps.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ol>
  <p>${escapeHtml(tool.formulaNote)}</p>
  ${
    tool.faqs.length > 0
      ? `<h2>Frequently Asked Questions</h2>${tool.faqs
          .map((f) => `<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`)
          .join('')}`
      : ''
  }
  <p><a href="${escapeHtml(cleanBase)}/">Back to ClearKit Home</a></p>
</main>`;

      return {
        title: tool.seoTitle,
        description: tool.seoDescription,
        extraHead: [
          `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
          `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
          `<meta name="keywords" content="${escapeHtml(tool.keywords.join(', '))}" />`,
          `<script type="application/ld+json">${JSON.stringify(webAppSchema)}</script>`,
          `<script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>`,
          faqSchema
            ? `<script type="application/ld+json">${JSON.stringify(faqSchema)}</script>`
            : '',
        ]
          .filter(Boolean)
          .join('\n    '),
        fallbackHtml,
      };
    }
  }

  if (cleanPath.startsWith('/category/')) {
    const slug = cleanPath.replace('/category/', '');
    const cat = getCategoryBySlug(slug);
    if (cat) {
      const catTools = TOOLS_CATALOG.filter((t) => t.category === cat.slug);
      const itemList = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: cat.name,
        description: cat.seoDescription,
        url: canonicalUrl,
      };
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
          `<script type="application/ld+json">${JSON.stringify(itemList)}</script>`,
        ].join('\n    '),
        fallbackHtml,
      };
    }
  }

  if (cleanPath === '/guides') {
    const fallbackHtml = `<main style="max-width:72rem;margin:0 auto;padding:2rem 1rem;font-family:system-ui,sans-serif">
  <h1>US Money, Tax &amp; Utility Guides</h1>
  <ul>${US_GUIDES.map(
    (g) =>
      `<li><a href="${escapeHtml(`${cleanBase}/guides/${g.slug}`)}">${escapeHtml(g.title)}</a> — ${escapeHtml(g.summary)}</li>`
  ).join('')}</ul>
</main>`;
    return {
      title: 'US Money, Tax & Utility Guides | ClearKit',
      description:
        'Practical guides explaining US mortgage rules, bi-weekly paychecks, 0% sales tax states, 4.0 GPA math, and US time zones.',
      extraHead: `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />\n    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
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
        inLanguage: 'en-US',
        publisher: {
          '@type': 'Organization',
          name: 'ClearKit',
        },
      };
      const fallbackHtml = `<main style="max-width:72rem;margin:0 auto;padding:2rem 1rem;font-family:system-ui,sans-serif">
  <h1>${escapeHtml(guide.title)}</h1>
  <p>${escapeHtml(guide.summary)}</p>
  ${guide.sections
    .map(
      (sec) =>
        `<h2>${escapeHtml(sec.heading)}</h2>${sec.body.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}`
    )
    .join('')}
  <p><a href="${escapeHtml(`${cleanBase}/tools/${guide.relatedToolSlug}`)}">Open ${escapeHtml(guide.relatedToolName)}</a></p>
</main>`;
      return {
        title: guide.seoTitle,
        description: guide.seoDescription,
        extraHead: [
          `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
          `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
          `<script type="application/ld+json">${JSON.stringify(articleSchema)}</script>`,
        ].join('\n    '),
        fallbackHtml,
      };
    }
  }

  const staticPage = getStaticPageByPath(cleanPath);
  if (staticPage) {
    const fallbackHtml = `<main style="max-width:72rem;margin:0 auto;padding:2rem 1rem;font-family:system-ui,sans-serif">
  <h1>${escapeHtml(staticPage.title)}</h1>
  <p>${escapeHtml(staticPage.seoDescription)}</p>
  <p><a href="${escapeHtml(cleanBase)}/">Return to ClearKit</a></p>
</main>`;
    return {
      title: staticPage.seoTitle,
      description: staticPage.seoDescription,
      extraHead: `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />\n    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
      fallbackHtml,
    };
  }

  if (cleanPath === '/all-tools') {
    const fallbackHtml = `<main style="max-width:72rem;margin:0 auto;padding:2rem 1rem;font-family:system-ui,sans-serif">
  <h1>All ${TOOLS_CATALOG.length} Free Daily Online Tools &amp; Calculators</h1>
  <ul>${TOOLS_CATALOG.map(
    (t) =>
      `<li><a href="${escapeHtml(`${cleanBase}/tools/${t.slug}`)}">${escapeHtml(t.name)}</a> — ${escapeHtml(t.tagline)}</li>`
  ).join('')}</ul>
</main>`;
    return {
      title: `All ${TOOLS_CATALOG.length} Free Daily Online Tools & Calculators Directory | ClearKit`,
      description: `Browse all ${TOOLS_CATALOG.length} free, fast-loading US calculators, PDF tools, image utilities, and developer tools indexed by ClearKit.`,
      extraHead: `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />\n    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
      fallbackHtml,
    };
  }

  const siteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'ClearKit',
    url: `${cleanBase}/`,
    description:
      'Free, fast-loading daily calculators, unit converters, text utilities, and developer tools built for US standards.',
    inLanguage: 'en-US',
  };

  const homeFallback = `<main style="max-width:72rem;margin:0 auto;padding:2rem 1rem;font-family:system-ui,sans-serif">
  <h1>ClearKit – Free Daily Online Tools &amp; Calculators (US)</h1>
  <p>Free, fast-loading daily calculators, unit converters, text utilities, and developer tools built for US standards.</p>
  <ul>${TOOLS_CATALOG.map(
    (t) =>
      `<li><a href="${escapeHtml(`${cleanBase}/tools/${t.slug}`)}">${escapeHtml(t.name)}</a> — ${escapeHtml(t.tagline)}</li>`
  ).join('')}</ul>
</main>`;

  return {
    title: 'ClearKit – Free Daily Online Tools & Calculators (US)',
    description:
      'Free, fast-loading daily calculators, unit converters, text utilities, and developer tools built for US standards. Instant results with zero sign-up.',
    extraHead: [
      `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
      `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
      `<script type="application/ld+json">${JSON.stringify(siteSchema)}</script>`,
    ].join('\n    '),
    fallbackHtml: homeFallback,
  };
}

export function injectSeoIntoHtml(
  html: string,
  reqPath: string,
  baseUrl: string,
  includeRootFallback = false
): string {
  const { title, description, extraHead, fallbackHtml } = buildSeoHead(reqPath, baseUrl);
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

  if (includeRootFallback) {
    const emblemSrc = `${cleanBase}/assets/aistudio/Blue_C_Wrench_Tech_Emblem_9889a1c1.png`;
    const bootShell = `<div style="min-height:100vh;background:#f8fafc;font-family:'Plus Jakarta Sans',system-ui,-apple-system,sans-serif">
      <div style="height:64px;background:rgba(255,255,255,0.92);border-bottom:1px solid #e2e8f0;display:flex;align-items:center">
        <div style="max-width:72rem;width:100%;margin:0 auto;padding:0 1.5rem;display:flex;align-items:center;gap:10px">
          <img src="${escapeHtml(emblemSrc)}" alt="ClearKit" width="32" height="32" style="width:32px;height:32px;object-fit:contain" />
          <span style="font-size:1.125rem;font-weight:700;letter-spacing:-0.02em;color:#0B3AA8">ClearKit</span>
        </div>
      </div>
      <div style="max-width:72rem;margin:0 auto;padding:2.5rem 1.5rem">
        <div style="height:18px;width:220px;background:#e2e8f0;border-radius:6px;margin-bottom:14px"></div>
        <div style="height:36px;width:min(520px,90%);background:#e2e8f0;border-radius:8px;margin-bottom:12px"></div>
        <div style="height:16px;width:min(420px,75%);background:#eef2f6;border-radius:6px"></div>
      </div>
    </div>`;
    out = out.replace(
      '<div id="root"></div>',
      `<div id="root">${bootShell}</div>\n    <noscript>${fallbackHtml}</noscript>`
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
