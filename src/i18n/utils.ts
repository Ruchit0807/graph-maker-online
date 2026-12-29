import {
  languages,
  defaultLang,
  showDefaultLang,
  langDirections,
  ogLocales,
  ui,
  type SupportedLanguage
} from './ui';
import { supportedTools } from './toolsMetadata';

export const localizedRoutes = new Set<string>([
  '/',
  ...supportedTools.map((tool) => `/${tool}/`)
]);

/**
 * Returns true if the canonical route (stripped of any language prefix)
 * has generated localized variants across all 15 supported languages.
 */
export function isLocalizedRoute(path: string): boolean {
  return localizedRoutes.has(getRouteFromUrl(path));
}

/**
 * Extracts language code from the URL pathname.
 * If pathname starts with a valid non-default language prefix (e.g. /es/), returns that language.
 * Otherwise returns defaultLang ('en').
 */
export function getLangFromUrl(url: URL): SupportedLanguage {
  const [, lang] = url.pathname.split('/');
  if (lang && lang in languages && lang !== defaultLang) {
    return lang as SupportedLanguage;
  }
  return defaultLang;
}

/**
 * Strips the language prefix from the URL path to get the neutral canonical route.
 * E.g., '/es/plotter/' -> '/plotter/'
 * E.g., '/es/' -> '/'
 * E.g., '/plotter/' -> '/plotter/'
 */
export function getRouteFromUrl(url: URL | string): string {
  const pathname = typeof url === 'string' ? url : url.pathname;
  const segments = pathname.split('/').filter(Boolean);
  
  if (segments.length > 0 && segments[0] in languages && segments[0] !== defaultLang) {
    segments.shift();
  }
  
  const cleanPath = segments.length > 0 ? `/${segments.join('/')}/` : '/';
  return cleanPath;
}

/**
 * Translation helper for localized UI strings.
 * Falls back to default language string if missing.
 */
export function useTranslations(lang: SupportedLanguage) {
  const localizedUI = ui[lang] || ui[defaultLang];
  return function t(key: string): string {
    return (localizedUI && key in localizedUI) ? localizedUI[key] : (ui[defaultLang][key] || key);
  };
}

/**
 * Helper to construct translated internal URLs.
 * Only adds a non-default language prefix when the target route is actually localized,
 * preventing internal navigation links from pointing to non-existent 404 routes.
 */
export function useTranslatedPath(lang: SupportedLanguage) {
  return function translatePath(path: string, targetLang: SupportedLanguage = lang): string {
    const cleanRoute = getRouteFromUrl(path);

    if (!isLocalizedRoute(cleanRoute)) {
      return cleanRoute;
    }

    if (!showDefaultLang && targetLang === defaultLang) {
      return cleanRoute;
    }

    return cleanRoute === '/' ? `/${targetLang}/` : `/${targetLang}${cleanRoute}`;
  };
}

/**
 * Returns the target URL for the language switcher dropdown/footer grid.
 * If the current page is English-only (e.g. /about/, /blog/*, /learn/*),
 * switching to another language routes to that language's localized homepage (/es/)
 * rather than a 404 URL.
 */
export function getLanguageSwitcherUrl(pathname: string, targetLang: SupportedLanguage): string {
  const cleanRoute = getRouteFromUrl(pathname);

  if (isLocalizedRoute(cleanRoute)) {
    if (!showDefaultLang && targetLang === defaultLang) {
      return cleanRoute;
    }
    return cleanRoute === '/' ? `/${targetLang}/` : `/${targetLang}${cleanRoute}`;
  }

  return targetLang === defaultLang ? cleanRoute : `/${targetLang}/`;
}

/**
 * Returns text reading direction ('ltr' or 'rtl') for a language.
 */
export function getDirFromLang(lang: SupportedLanguage): 'ltr' | 'rtl' {
  return langDirections[lang] || 'ltr';
}

/**
 * Returns Open Graph locale string (e.g., 'es_ES', 'ar_AR', 'en_US').
 */
export function getOgLocaleFromLang(lang: SupportedLanguage): string {
  return ogLocales[lang] || 'en_US';
}

export interface HrefLangItem {
  lang: string;
  href: string;
}

/**
 * Generates <link rel="alternate" hreflang="..." href="..." /> items
 * ONLY when the current route has localized versions across all 15 languages.
 * English-only routes return an empty list to avoid emitting 404 hreflang tags.
 */
export function getHrefLangUrls(
  pathname: string,
  siteUrl: string = 'https://graphmakeronline.com'
): HrefLangItem[] {
  const base = siteUrl.replace(/\/+$/, '');
  const cleanRoute = getRouteFromUrl(pathname);

  if (!isLocalizedRoute(cleanRoute)) {
    return [];
  }

  const list: HrefLangItem[] = Object.keys(languages).map((l) => {
    const langKey = l as SupportedLanguage;
    let urlPath: string;
    if (langKey === defaultLang) {
      urlPath = cleanRoute;
    } else {
      urlPath = cleanRoute === '/' ? `/${langKey}/` : `/${langKey}${cleanRoute}`;
    }
    return {
      lang: langKey,
      href: `${base}${urlPath}`
    };
  });

  // x-default points to the default language version (English)
  list.push({
    lang: 'x-default',
    href: `${base}${cleanRoute}`
  });

  return list;
}
