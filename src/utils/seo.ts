import {
  buildBrandPath,
  buildPhonePath,
  buildPhonesHubPath,
  findTopPhoneRouteBySlugs,
  resolveBrandFromSlug,
  slugifySegment,
  TopPhoneRouteEntry,
} from './slugs';
import {
  BLOG_ARTICLES,
  BLOG_HUB_PATH,
  findBlogArticleByPath,
  findSeoGuideByPath,
  SEO_GUIDE_PAGES,
} from '../data/seoContent';

export const PRODUCTION_CANONICAL_ORIGIN = 'https://sensiverse.vercel.app';
export const PRODUCTION_CANONICAL_HOME = `${PRODUCTION_CANONICAL_ORIGIN}/`;

export type LegalRoutePath =
  | '/privacy-policy'
  | '/terms-and-conditions'
  | '/about-us'
  | '/contact-us'
  | '/cookie-policy';

export type GuideRoutePath = (typeof SEO_GUIDE_PAGES)[number]['path'];
export type BlogRoutePath = typeof BLOG_HUB_PATH | (typeof BLOG_ARTICLES)[number]['path'];

export type AppRoutePath =
  | '/'
  | LegalRoutePath
  | '/phones'
  | `/phones/${string}`
  | GuideRoutePath
  | BlogRoutePath;

export type ParsedAppRoute =
  | { type: 'home'; path: '/' }
  | { type: 'legal'; path: LegalRoutePath }
  | { type: 'phones_hub'; path: '/phones' }
  | { type: 'brand'; path: string; brand: string; brandSlug: string }
  | {
      type: 'phone';
      path: string;
      brand: string;
      brandSlug: string;
      modelSlug: string;
      topEntry: TopPhoneRouteEntry | null;
      isIndexablePhone: boolean;
    }
  | { type: 'guide'; path: string; slug: string }
  | { type: 'blog_hub'; path: '/blog' }
  | { type: 'blog_article'; path: string; slug: string }
  | { type: 'not_found'; path: string };

export interface RouteSeoMetadata {
  path: string;
  canonicalUrl: string;
  title: string;
  description: string;
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface DynamicSeoOverrides {
  title?: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
}

export const HOME_SEO_METADATA: RouteSeoMetadata = {
  path: '/',
  canonicalUrl: PRODUCTION_CANONICAL_HOME,
  title: 'Free Fire & MAX Headshot Sensitivity, DPI | SensiVerse',
  description:
    'Generate 0–200 Free Fire & MAX headshot sensitivity settings (plus Free Fire India), no-DPI or DPI, HUD layout & fire button size for 1,089 phones.',
};

export const PHONES_HUB_SEO_METADATA: RouteSeoMetadata = {
  path: '/phones',
  canonicalUrl: `${PRODUCTION_CANONICAL_ORIGIN}/phones`,
  title: 'Free Fire Phone Sensitivity & DPI Directory | SensiVerse',
  description:
    'Browse 26 brands & 1,089 Free Fire, MAX & India phone sensitivity settings, no-DPI/DPI baselines, HUD layouts, weapon charts & fire button.',
};

export const LEGAL_ROUTES_SEO: Record<LegalRoutePath, RouteSeoMetadata> = {
  '/privacy-policy': {
    path: '/privacy-policy',
    canonicalUrl: `${PRODUCTION_CANONICAL_ORIGIN}/privacy-policy`,
    title: 'Privacy Policy | SensiVerse',
    description:
      'Learn how SensiVerse handles browser localStorage presets, advertising slots, Google AdSense cookies, and user privacy rights.',
  },
  '/terms-and-conditions': {
    path: '/terms-and-conditions',
    canonicalUrl: `${PRODUCTION_CANONICAL_ORIGIN}/terms-and-conditions`,
    title: 'Terms & Conditions | SensiVerse',
    description:
      'Review the Terms & Conditions for using SensiVerse, including fair-play sensitivity guidelines and non-affiliation notices.',
  },
  '/about-us': {
    path: '/about-us',
    canonicalUrl: `${PRODUCTION_CANONICAL_ORIGIN}/about-us`,
    title: 'About Us | SensiVerse',
    description:
      'About SensiVerse: hardware-calibrated Free Fire, Free Fire MAX & India sensitivity, DPI/no-DPI, and fire button HUD utility.',
  },
  '/contact-us': {
    path: '/contact-us',
    canonicalUrl: `${PRODUCTION_CANONICAL_ORIGIN}/contact-us`,
    title: 'Contact Us | SensiVerse',
    description:
      'Contact SensiVerse for device database updates, calibration feedback, privacy questions, and website inquiries.',
  },
  '/cookie-policy': {
    path: '/cookie-policy',
    canonicalUrl: `${PRODUCTION_CANONICAL_ORIGIN}/cookie-policy`,
    title: 'Cookie Policy | SensiVerse',
    description:
      'Understand how SensiVerse uses localStorage and how Google AdSense and third-party vendors use advertising cookies.',
  },
};

export const INDEXABLE_LEGAL_PATHS: LegalRoutePath[] = [
  '/privacy-policy',
  '/terms-and-conditions',
  '/about-us',
  '/contact-us',
  '/cookie-policy',
];

export const BLOG_HUB_SEO_METADATA: RouteSeoMetadata = {
  path: '/blog',
  canonicalUrl: `${PRODUCTION_CANONICAL_ORIGIN}/blog`,
  title: 'Free Fire Sensitivity & Headshot Blog | SensiVerse',
  description:
    'Read fair-play Free Fire sensitivity guides, drag headshot tutorials, device-specific settings, update explanations & DPI education.',
};

export const NOT_FOUND_SEO_METADATA: RouteSeoMetadata = {
  path: '/404',
  canonicalUrl: PRODUCTION_CANONICAL_HOME,
  title: 'Page Not Found (404) | SensiVerse',
  description:
    'The requested SensiVerse page could not be found. Return to the Free Fire sensitivity calculator, phone directory, guides, or blog.',
};

export const DEFAULT_INDEX_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
export const NOINDEX_FOLLOW_ROBOTS = 'noindex, follow';

let cachedHomepageSchemaJson: string | null = null;

function cleanPathname(pathname: string = '/'): string {
  const withoutQuery = (pathname || '/').split('?')[0].split('#')[0].trim();
  return (withoutQuery.replace(/\/+$/, '') || '/').toLowerCase();
}

export function getBrandSeoMetadata(
  brand: string,
  brandSlug?: string,
  stats?: { count?: number; minHz?: number; maxHz?: number }
): RouteSeoMetadata {
  const resolvedSlug = brandSlug || slugifySegment(brand);
  const path = `/phones/${resolvedSlug}`;
  const isIos = brand.trim().toLowerCase() === 'apple';
  const countText = stats?.count ? `all ${stats.count} ` : '';
  const hzText =
    stats?.minHz && stats?.maxHz
      ? stats.minHz === stats.maxHz
        ? ` (${stats.maxHz}Hz)`
        : ` (${stats.minHz}Hz–${stats.maxHz}Hz)`
      : '';

  if (isIos) {
    return {
      path,
      canonicalUrl: `${PRODUCTION_CANONICAL_ORIGIN}${path}`,
      title: 'Apple iPhone Free Fire Sensitivity & iOS Touch | SensiVerse',
      description: `Calibrated 0–200 Free Fire & MAX headshot sensitivity, iOS Retina PPI scaling, HUD layout & fire button size for ${countText}Apple iPhone models${hzText}.`,
    };
  }

  return {
    path,
    canonicalUrl: `${PRODUCTION_CANONICAL_ORIGIN}${path}`,
    title: `${brand} Free Fire Sensitivity & DPI | SensiVerse`,
    description: `Calibrated 0–200 Free Fire & MAX headshot sensitivity, no-DPI/DPI, HUD layout & fire button size for ${countText}${brand} phones${hzText}.`,
  };
}

function formatModelTitleName(phoneName: string, brand: string): string {
  const cleanName = phoneName.trim();
  const cleanBrand = brand.trim();
  const lowerName = cleanName.toLowerCase();
  const lowerBrand = cleanBrand.toLowerCase();

  if (lowerName.includes(lowerBrand)) {
    return cleanName;
  }

  // Prevent duplicate tokens for multi-word brands (e.g., "ASUS ROG" + "ROG Phone 9 Pro" -> "ASUS ROG Phone 9 Pro")
  const brandParts = cleanBrand.split(/\s+/);
  if (brandParts.length > 1) {
    const subBrand = brandParts[brandParts.length - 1];
    if (lowerName.startsWith(subBrand.toLowerCase())) {
      const parentBrand = brandParts.slice(0, -1).join(' ');
      return `${parentBrand} ${cleanName}`;
    }
  }

  // Keep iPhone titles concise while preserving model specificity
  if (lowerBrand === 'apple' && lowerName.startsWith('iphone')) {
    return cleanName;
  }

  return `${cleanBrand} ${cleanName}`;
}

export function getPhoneSeoMetadata(
  phoneName: string,
  brand: string,
  canonicalPath?: string,
  specs?: { dpi?: number; ppi?: number; hz?: number; screenSize?: number; fireBtn?: number }
): RouteSeoMetadata {
  const path = canonicalPath || buildPhonePath(brand, phoneName);
  const isIos = brand.trim().toLowerCase() === 'apple';
  const displayName = formatModelTitleName(phoneName, brand);
  const specSummary =
    specs?.screenSize && specs?.hz
      ? ` (${specs.screenSize}" ${specs.hz}Hz)`
      : specs?.hz
        ? ` (${specs.hz}Hz)`
        : '';
  const firePart = specs?.fireBtn ? `, and ${specs.fireBtn}% fire button` : '';

  if (isIos) {
    const ppiValue = specs?.ppi ?? specs?.dpi;
    const iosScalePart = ppiValue ? `, ${ppiValue} PPI Retina scaling` : '';
    const fullIosTitle = `${displayName} Free Fire Sensitivity & iOS Settings | SensiVerse`;
    const conciseIosTitle = `${displayName} Free Fire Sensitivity & iOS Settings`;
    const fallbackIosTitle = `${displayName} Free Fire iOS Settings`;
    const title =
      fullIosTitle.length <= 60
        ? fullIosTitle
        : conciseIosTitle.length <= 60
          ? conciseIosTitle
          : fallbackIosTitle;

    const enrichedIosDesc = `Calibrated 0–200 Free Fire & MAX headshot sensitivity${iosScalePart}${firePart}, HUD & weapons for ${displayName}${specSummary} on iOS.`;
    const fallbackIosDesc = `Calibrated 0–200 Free Fire & MAX headshot sensitivity settings${iosScalePart}${firePart} for ${displayName}${specSummary} on iOS.`;

    return {
      path,
      canonicalUrl: `${PRODUCTION_CANONICAL_ORIGIN}${path}`,
      title,
      description: enrichedIosDesc.length <= 160 ? enrichedIosDesc : fallbackIosDesc,
    };
  }

  const fullTitle = `${displayName} Free Fire Sensitivity & DPI | SensiVerse`;
  const conciseTitle = `${displayName} Free Fire Sensitivity & DPI`;
  const fallbackTitle = `${displayName} Free Fire Sensitivity`;
  const title =
    fullTitle.length <= 60
      ? fullTitle
      : conciseTitle.length <= 60
        ? conciseTitle
        : fallbackTitle;
  const dpiPart = specs?.dpi ? `, ${specs.dpi} DPI` : '';
  const enrichedAndroidDesc = `Calibrated 0–200 Free Fire & MAX headshot sensitivity${dpiPart}${firePart}, no-DPI & HUD for ${displayName}${specSummary}.`;
  const fallbackAndroidDesc = `Calibrated 0–200 Free Fire & MAX headshot sensitivity settings${dpiPart}${firePart} for ${displayName}${specSummary}.`;

  return {
    path,
    canonicalUrl: `${PRODUCTION_CANONICAL_ORIGIN}${path}`,
    title,
    description: enrichedAndroidDesc.length <= 160 ? enrichedAndroidDesc : fallbackAndroidDesc,
  };
}

/**
 * Parses a browser pathname into a typed route object.
 */
export function parseAppRoute(pathname: string = '/'): ParsedAppRoute {
  const lower = cleanPathname(pathname);

  if (lower === '/' || lower === '/index.html') {
    return { type: 'home', path: '/' };
  }

  if (lower in LEGAL_ROUTES_SEO) {
    return { type: 'legal', path: lower as LegalRoutePath };
  }

  const matchedGuide = findSeoGuideByPath(lower);
  if (matchedGuide) {
    return { type: 'guide', path: matchedGuide.path, slug: matchedGuide.slug };
  }

  if (lower === BLOG_HUB_PATH) {
    return { type: 'blog_hub', path: '/blog' };
  }

  const matchedArticle = findBlogArticleByPath(lower);
  if (matchedArticle) {
    return { type: 'blog_article', path: matchedArticle.path, slug: matchedArticle.slug };
  }

  if (lower === '/phones') {
    return { type: 'phones_hub', path: '/phones' };
  }

  if (lower.startsWith('/phones/')) {
    const rest = lower.slice('/phones/'.length).split('/').filter(Boolean);
    if (rest.length === 1) {
      const brand = resolveBrandFromSlug(rest[0]);
      if (brand) {
        const brandSlug = slugifySegment(brand);
        return {
          type: 'brand',
          path: `/phones/${brandSlug}`,
          brand,
          brandSlug,
        };
      }
    } else if (rest.length === 2) {
      const brand = resolveBrandFromSlug(rest[0]);
      if (brand) {
        const brandSlug = slugifySegment(brand);
        const modelSlug = slugifySegment(rest[1]);
        const topEntry = findTopPhoneRouteBySlugs(brandSlug, modelSlug);
        return {
          type: 'phone',
          path: `/phones/${brandSlug}/${modelSlug}`,
          brand,
          brandSlug,
          modelSlug,
          topEntry,
          isIndexablePhone: Boolean(topEntry),
        };
      }
    }
  }

  return { type: 'home', path: '/' };
}

/**
 * Checks whether a pathname corresponds to an explicit indexable route:
 * '/', '/index.html', the 5 legal routes, '/phones', the 26 brand routes,
 * the 50 indexable popular phone routes, 8 SEO guide pages, '/blog', or 5 blog articles.
 */
export function isKnownAppRoute(pathname: string = '/'): boolean {
  const lower = cleanPathname(pathname);
  if (lower === '/' || lower === '/index.html') {
    return true;
  }
  if (
    lower in LEGAL_ROUTES_SEO ||
    lower === '/phones' ||
    lower === BLOG_HUB_PATH ||
    Boolean(findSeoGuideByPath(lower)) ||
    Boolean(findBlogArticleByPath(lower))
  ) {
    return true;
  }
  if (lower.startsWith('/phones/')) {
    const rest = lower.slice('/phones/'.length).split('/').filter(Boolean);
    if (rest.length === 1) {
      return Boolean(resolveBrandFromSlug(rest[0]));
    }
    if (rest.length === 2) {
      return Boolean(findTopPhoneRouteBySlugs(rest[0], rest[1]));
    }
  }
  return false;
}

/**
 * Normalizes a browser pathname to either a supported dedicated route
 * or '/' for the main homepage / fallback SPA view.
 */
export function normalizeRoutePath(pathname: string = '/'): AppRoutePath {
  const parsed = parseAppRoute(pathname);
  if (parsed.type === 'home' || parsed.type === 'not_found') return '/';
  return parsed.path as AppRoutePath;
}

export function getRouteSeoMetadata(pathname: string = '/'): RouteSeoMetadata {
  const parsed = parseAppRoute(pathname);
  if (parsed.type === 'legal') {
    return LEGAL_ROUTES_SEO[parsed.path];
  }
  if (parsed.type === 'guide') {
    const guide = findSeoGuideByPath(parsed.path);
    if (guide) {
      return {
        path: guide.path,
        canonicalUrl: `${PRODUCTION_CANONICAL_ORIGIN}${guide.path}`,
        title: guide.title,
        description: guide.description,
      };
    }
  }
  if (parsed.type === 'blog_hub') {
    return BLOG_HUB_SEO_METADATA;
  }
  if (parsed.type === 'blog_article') {
    const article = findBlogArticleByPath(parsed.path);
    if (article) {
      return {
        path: article.path,
        canonicalUrl: `${PRODUCTION_CANONICAL_ORIGIN}${article.path}`,
        title: article.title,
        description: article.description,
      };
    }
  }
  if (parsed.type === 'phones_hub') {
    return PHONES_HUB_SEO_METADATA;
  }
  if (parsed.type === 'brand') {
    return getBrandSeoMetadata(parsed.brand, parsed.brandSlug);
  }
  if (parsed.type === 'phone') {
    if (parsed.topEntry) {
      return getPhoneSeoMetadata(parsed.topEntry.name, parsed.topEntry.brand, parsed.topEntry.path);
    }
    const readableName = parsed.modelSlug
      .split('-')
      .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : ''))
      .join(' ');
    return getPhoneSeoMetadata(readableName, parsed.brand, parsed.path);
  }
  return HOME_SEO_METADATA;
}

/**
 * Resolves the authoritative canonical URL:
 * - Dedicated indexable legal/info, /phones, 26 brand, and 50 popular phone pages
 *   resolve to their own self-canonical URL.
 * - Homepage ('/', '/index.html'), query-param share URLs, and unknown paths
 *   consolidate cleanly to https://sensiverse.vercel.app/.
 */
export function resolveCanonicalUrl(pathname: string = '/', _search: string = ''): string {
  const parsed = parseAppRoute(pathname);
  if (parsed.type === 'legal') {
    return LEGAL_ROUTES_SEO[parsed.path].canonicalUrl;
  }
  if (parsed.type === 'guide') {
    return `${PRODUCTION_CANONICAL_ORIGIN}${parsed.path}`;
  }
  if (parsed.type === 'blog_hub') {
    return BLOG_HUB_SEO_METADATA.canonicalUrl;
  }
  if (parsed.type === 'blog_article') {
    return `${PRODUCTION_CANONICAL_ORIGIN}${parsed.path}`;
  }
  if (parsed.type === 'phones_hub') {
    return PHONES_HUB_SEO_METADATA.canonicalUrl;
  }
  if (parsed.type === 'brand') {
    return `${PRODUCTION_CANONICAL_ORIGIN}${parsed.path}`;
  }
  if (parsed.type === 'phone' && parsed.isIndexablePhone && parsed.topEntry) {
    return `${PRODUCTION_CANONICAL_ORIGIN}${parsed.topEntry.path}`;
  }
  return PRODUCTION_CANONICAL_HOME;
}

function isHomepageStructuredDataScript(scriptEl: HTMLScriptElement): boolean {
  const raw = scriptEl.textContent || '';
  return (
    raw.includes('"@type": "WebApplication"') ||
    raw.includes('"@type":"WebApplication"') ||
    raw.includes('"@type": "FAQPage"') ||
    raw.includes('"@type":"FAQPage"')
  );
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]): string {
  return JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        item: item.url,
      })),
    },
    null,
    2
  );
}

export function buildWebPageJsonLd(opts: {
  url: string;
  name: string;
  description: string;
  datePublished?: string;
  dateModified?: string;
}): string {
  return JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      url: opts.url,
      name: opts.name,
      description: opts.description,
      inLanguage: 'en',
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${PRODUCTION_CANONICAL_HOME}#website`,
        name: 'SensiVerse',
        url: PRODUCTION_CANONICAL_HOME,
      },
      ...(opts.datePublished ? { datePublished: opts.datePublished } : {}),
      ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
    },
    null,
    2
  );
}

export function buildArticleJsonLd(opts: {
  url: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
  authorName: string;
}): string {
  return JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: opts.headline,
      description: opts.description,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': opts.url,
      },
      datePublished: opts.datePublished,
      dateModified: opts.dateModified,
      inLanguage: 'en',
      author: {
        '@type': 'Organization',
        name: opts.authorName,
        url: PRODUCTION_CANONICAL_HOME,
      },
      publisher: {
        '@type': 'Organization',
        name: 'SensiVerse',
        url: PRODUCTION_CANONICAL_HOME,
        logo: {
          '@type': 'ImageObject',
          url: `${PRODUCTION_CANONICAL_ORIGIN}/favicon-512x512.png`,
          width: 512,
          height: 512,
        },
      },
    },
    null,
    2
  );
}

export function getDefaultBreadcrumbsForRoute(parsed: ParsedAppRoute): BreadcrumbItem[] | null {
  if (parsed.type === 'guide') {
    const guide = findSeoGuideByPath(parsed.path);
    if (!guide) return null;
    return [
      { name: 'Home', url: PRODUCTION_CANONICAL_HOME },
      { name: guide.navLabel, url: `${PRODUCTION_CANONICAL_ORIGIN}${guide.path}` },
    ];
  }
  if (parsed.type === 'blog_hub') {
    return [
      { name: 'Home', url: PRODUCTION_CANONICAL_HOME },
      { name: 'Blog', url: BLOG_HUB_SEO_METADATA.canonicalUrl },
    ];
  }
  if (parsed.type === 'blog_article') {
    const article = findBlogArticleByPath(parsed.path);
    if (!article) return null;
    return [
      { name: 'Home', url: PRODUCTION_CANONICAL_HOME },
      { name: 'Blog', url: BLOG_HUB_SEO_METADATA.canonicalUrl },
      { name: article.h1, url: `${PRODUCTION_CANONICAL_ORIGIN}${article.path}` },
    ];
  }
  if (parsed.type === 'phones_hub') {
    return [
      { name: 'Home', url: PRODUCTION_CANONICAL_HOME },
      { name: 'Phones', url: `${PRODUCTION_CANONICAL_ORIGIN}${buildPhonesHubPath()}` },
    ];
  }
  if (parsed.type === 'brand') {
    return [
      { name: 'Home', url: PRODUCTION_CANONICAL_HOME },
      { name: 'Phones', url: `${PRODUCTION_CANONICAL_ORIGIN}${buildPhonesHubPath()}` },
      {
        name: parsed.brand,
        url: `${PRODUCTION_CANONICAL_ORIGIN}${buildBrandPath(parsed.brand)}`,
      },
    ];
  }
  if (parsed.type === 'phone' && parsed.topEntry) {
    return [
      { name: 'Home', url: PRODUCTION_CANONICAL_HOME },
      { name: 'Phones', url: `${PRODUCTION_CANONICAL_ORIGIN}${buildPhonesHubPath()}` },
      {
        name: parsed.brand,
        url: `${PRODUCTION_CANONICAL_ORIGIN}${buildBrandPath(parsed.brand)}`,
      },
      {
        name: parsed.topEntry.name,
        url: `${PRODUCTION_CANONICAL_ORIGIN}${parsed.topEntry.path}`,
      },
    ];
  }
  return null;
}

/**
 * Synchronizes <link rel="canonical">, <meta property="og:url">, <meta name="robots">,
 * document title, meta description, social title/description tags, and structured data.
 */
export function syncDocumentCanonical(
  pathname: string = typeof window !== 'undefined' ? window.location.pathname : '/',
  search: string = typeof window !== 'undefined' ? window.location.search : '',
  overrides?: DynamicSeoOverrides
): string {
  const knownRoute = isKnownAppRoute(pathname);
  const parsedRoute = parseAppRoute(pathname);
  const canonicalUrl = resolveCanonicalUrl(pathname, search);
  const baseMeta = getRouteSeoMetadata(pathname);
  const routeTitle = overrides?.title || baseMeta.title;
  const routeDescription = overrides?.description || baseMeta.description;
  const expectedRobots = knownRoute ? DEFAULT_INDEX_ROBOTS : NOINDEX_FOLLOW_ROBOTS;

  if (typeof document !== 'undefined' && document.head) {
    const canonicalTags = Array.from(
      document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]')
    );

    let primaryCanonical = canonicalTags[0];
    if (!primaryCanonical) {
      primaryCanonical = document.createElement('link');
      primaryCanonical.rel = 'canonical';
      document.head.appendChild(primaryCanonical);
    }

    if (primaryCanonical.getAttribute('href') !== canonicalUrl) {
      primaryCanonical.setAttribute('href', canonicalUrl);
    }

    for (let i = 1; i < canonicalTags.length; i++) {
      canonicalTags[i].remove();
    }

    let robotsTag = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robotsTag) {
      robotsTag = document.createElement('meta');
      robotsTag.setAttribute('name', 'robots');
      document.head.appendChild(robotsTag);
    }
    if (robotsTag.getAttribute('content') !== expectedRobots) {
      robotsTag.setAttribute('content', expectedRobots);
    }

    let ogUrlTag = document.head.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrlTag) {
      ogUrlTag = document.createElement('meta');
      ogUrlTag.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlTag);
    }
    if (ogUrlTag.getAttribute('content') !== canonicalUrl) {
      ogUrlTag.setAttribute('content', canonicalUrl);
    }

    if (document.title !== routeTitle) {
      document.title = routeTitle;
    }

    const metaSelectors: Array<{ attr: 'name' | 'property'; key: string; content: string }> = [
      { attr: 'name', key: 'description', content: routeDescription },
      { attr: 'property', key: 'og:title', content: routeTitle },
      { attr: 'property', key: 'og:description', content: routeDescription },
      { attr: 'name', key: 'twitter:title', content: routeTitle },
      { attr: 'name', key: 'twitter:description', content: routeDescription },
    ];

    for (const item of metaSelectors) {
      const el = document.head.querySelector<HTMLMetaElement>(`meta[${item.attr}="${item.key}"]`);
      if (el && el.getAttribute('content') !== item.content) {
        el.setAttribute('content', item.content);
      }
    }

    const jsonLdScripts = Array.from(
      document.head.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]')
    );
    const activeHomepageSchema = jsonLdScripts.find(isHomepageStructuredDataScript);
    if (activeHomepageSchema && activeHomepageSchema.textContent) {
      cachedHomepageSchemaJson = activeHomepageSchema.textContent;
    }

    if (parsedRoute.type === 'home' && knownRoute) {
      if (!activeHomepageSchema && cachedHomepageSchemaJson) {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.textContent = cachedHomepageSchemaJson;
        document.head.appendChild(script);
      }
    } else if (activeHomepageSchema) {
      activeHomepageSchema.remove();
    }

    const breadcrumbScript = document.head.querySelector<HTMLScriptElement>(
      'script[type="application/ld+json"][data-schema="breadcrumb"]'
    );
    const breadcrumbs =
      knownRoute &&
      (parsedRoute.type === 'phones_hub' ||
        parsedRoute.type === 'brand' ||
        parsedRoute.type === 'phone' ||
        parsedRoute.type === 'guide' ||
        parsedRoute.type === 'blog_hub' ||
        parsedRoute.type === 'blog_article')
        ? overrides?.breadcrumbs || getDefaultBreadcrumbsForRoute(parsedRoute)
        : null;

    if (breadcrumbs && breadcrumbs.length > 0) {
      const serialized = buildBreadcrumbJsonLd(breadcrumbs);
      if (breadcrumbScript) {
        if (breadcrumbScript.textContent !== serialized) {
          breadcrumbScript.textContent = serialized;
        }
      } else {
        const el = document.createElement('script');
        el.type = 'application/ld+json';
        el.setAttribute('data-schema', 'breadcrumb');
        el.textContent = serialized;
        document.head.appendChild(el);
      }
    } else if (breadcrumbScript) {
      breadcrumbScript.remove();
    }

    const pageSchemaScript = document.head.querySelector<HTMLScriptElement>(
      'script[type="application/ld+json"][data-schema="page"]'
    );
    let pageSchemaJson: string | null = null;
    if (knownRoute && parsedRoute.type === 'guide') {
      const guide = findSeoGuideByPath(parsedRoute.path);
      if (guide) {
        pageSchemaJson = buildWebPageJsonLd({
          url: canonicalUrl,
          name: guide.h1,
          description: guide.description,
          datePublished: guide.publishedDate,
          dateModified: guide.updatedDate,
        });
      }
    } else if (knownRoute && parsedRoute.type === 'blog_hub') {
      pageSchemaJson = buildWebPageJsonLd({
        url: canonicalUrl,
        name: BLOG_HUB_SEO_METADATA.title,
        description: BLOG_HUB_SEO_METADATA.description,
      });
    } else if (knownRoute && parsedRoute.type === 'blog_article') {
      const article = findBlogArticleByPath(parsedRoute.path);
      if (article) {
        pageSchemaJson = buildArticleJsonLd({
          url: canonicalUrl,
          headline: article.h1,
          description: article.description,
          datePublished: article.publishedDate,
          dateModified: article.updatedDate,
          authorName: article.author,
        });
      }
    }

    if (pageSchemaJson) {
      if (pageSchemaScript) {
        if (pageSchemaScript.textContent !== pageSchemaJson) {
          pageSchemaScript.textContent = pageSchemaJson;
        }
      } else {
        const el = document.createElement('script');
        el.type = 'application/ld+json';
        el.setAttribute('data-schema', 'page');
        el.textContent = pageSchemaJson;
        document.head.appendChild(el);
      }
    } else if (pageSchemaScript) {
      pageSchemaScript.remove();
    }
  }

  return canonicalUrl;
}
