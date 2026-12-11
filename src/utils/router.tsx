import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import {
  TOOLS_CATALOG,
  getCategoryBySlug,
  getStaticPageByPath,
  getToolBySlug,
} from '../data/seoRoutes';
import { getGuideBySlug } from '../data/guidesData';

interface RouterContextValue {
  path: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  navigate: () => {},
});

const BASE_PATH = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

function normalizePath(raw: string): string {
  let clean = raw.split('?')[0].split('#')[0];
  clean = clean.replace(/\/index\.html$/i, '').replace(/\.html$/i, '').replace(/\/+$/, '');
  return clean || '/';
}

function stripBase(pathname: string): string {
  const clean = normalizePath(pathname);
  if (!BASE_PATH) return clean;
  if (clean === BASE_PATH) return '/';
  if (clean.startsWith(`${BASE_PATH}/`)) {
    return normalizePath(clean.slice(BASE_PATH.length));
  }
  return clean;
}

function withBase(routePath: string): string {
  const clean = normalizePath(routePath);
  if (!BASE_PATH) return clean;
  return clean === '/' ? `${BASE_PATH}/` : `${BASE_PATH}${clean}`;
}

function syncClientSeo(pathname: string) {
  let title = 'ClearKit – Free Daily Online Tools & Calculators (US)';
  let description =
    'Free, fast-loading daily calculators, unit converters, text utilities, and developer tools built for US standards. Instant results with zero sign-up.';

  const staticPage = getStaticPageByPath(pathname);
  if (pathname.startsWith('/tools/')) {
    const tool = getToolBySlug(pathname.replace('/tools/', ''));
    if (tool) {
      title = tool.seoTitle;
      description = tool.seoDescription;
    }
  } else if (pathname.startsWith('/category/')) {
    const cat = getCategoryBySlug(pathname.replace('/category/', ''));
    if (cat) {
      title = cat.seoTitle;
      description = cat.seoDescription;
    }
  } else if (pathname === '/guides') {
    title = 'US Money, Tax & Utility Guides | ClearKit';
    description =
      'Practical guides explaining US mortgage rules, bi-weekly paychecks, 0% sales tax states, 4.0 GPA math, and US time zones.';
  } else if (pathname.startsWith('/guides/')) {
    const guide = getGuideBySlug(pathname.replace('/guides/', ''));
    if (guide) {
      title = guide.seoTitle;
      description = guide.seoDescription;
    }
  } else if (staticPage) {
    title = staticPage.seoTitle;
    description = staticPage.seoDescription;
  } else if (pathname === '/all-tools') {
    title = `All ${TOOLS_CATALOG.length} Free Daily Online Tools & Calculators Directory | ClearKit`;
    description = `Browse all ${TOOLS_CATALOG.length} free, fast-loading US calculators, PDF tools, image utilities, and developer tools indexed by ClearKit.`;
  }

  document.title = title;
  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', content);
  };
  setMeta('meta[name="description"]', description);
  setMeta('meta[property="og:title"]', title);
  setMeta('meta[property="og:description"]', description);
  setMeta('meta[name="twitter:title"]', title);
  setMeta('meta[name="twitter:description"]', description);

  const externalPath = withBase(pathname);
  const canonicalUrl = `${window.location.origin}${externalPath}`;
  const canon = document.querySelector('link[rel="canonical"]');
  if (canon) canon.setAttribute('href', canonicalUrl);
  setMeta('meta[property="og:url"]', canonicalUrl);
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState<string>(() => stripBase(window.location.pathname));

  useEffect(() => {
    syncClientSeo(path);
  }, [path]);

  useEffect(() => {
    const onPopState = () => {
      setPath(stripBase(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const nextRoute = normalizePath(to);
    const nextUrl = withBase(nextRoute);
    if (nextRoute !== stripBase(window.location.pathname)) {
      window.history.pushState({}, '', nextUrl);
      setPath(nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

export function Link({ href, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();
  const isExternal =
    href.startsWith('http') ||
    href.startsWith('mailto:') ||
    href.startsWith('tel:') ||
    href.startsWith('#');
  const resolvedHref = isExternal ? href : withBase(href);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      isExternal
    ) {
      return;
    }
    e.preventDefault();
    navigate(href);
  };

  return (
    <a href={resolvedHref} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
