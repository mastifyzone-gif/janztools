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
import { getCategoryBySlug, getStaticPageByPath, getToolBySlug } from '../data/seoRoutes';
import { getGuideBySlug } from '../data/guidesData';

interface RouterContextValue {
  path: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  navigate: () => {},
});

function normalizePath(raw: string): string {
  const clean = raw.split('?')[0].replace(/\/+$/, '');
  return clean || '/';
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
    title = 'All 24 Free Daily Online Tools & Calculators Directory | ClearKit';
    description =
      'Browse all 24 free, fast-loading US calculators, unit converters, text utilities, and developer tools indexed by ClearKit.';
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

  const canonicalUrl = `${window.location.origin}${pathname === '/' ? '' : pathname}`;
  const canon = document.querySelector('link[rel="canonical"]');
  if (canon) canon.setAttribute('href', canonicalUrl);
  setMeta('meta[property="og:url"]', canonicalUrl);
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState<string>(() => normalizePath(window.location.pathname));

  useEffect(() => {
    syncClientSeo(path);
  }, [path]);

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const next = normalizePath(to);
    if (next !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, '', next);
      setPath(next);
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

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      href.startsWith('http')
    ) {
      return;
    }
    e.preventDefault();
    navigate(href);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
