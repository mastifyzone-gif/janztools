import { lazy, Suspense, useEffect, useState } from 'react';
import { RouterProvider, useRouter, Link } from './utils/router';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { ConsentBanner } from './components/ConsentBanner';
import { TOOLS_CATALOG } from './data/seoRoutes';

const SearchModal = lazy(() => import('./components/SearchModal').then((m) => ({ default: m.SearchModal })));
const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const AllToolsPage = lazy(() => import('./pages/AllToolsPage').then((m) => ({ default: m.AllToolsPage })));
const CategoryPage = lazy(() => import('./pages/CategoryPage').then((m) => ({ default: m.CategoryPage })));
const ToolPage = lazy(() => import('./pages/ToolPage').then((m) => ({ default: m.ToolPage })));
const GuidesIndexPage = lazy(() => import('./pages/GuidesPage').then((m) => ({ default: m.GuidesIndexPage })));
const GuideDetailPage = lazy(() => import('./pages/GuidesPage').then((m) => ({ default: m.GuideDetailPage })));
const AboutPage = lazy(() => import('./pages/LegalPages').then((m) => ({ default: m.AboutPage })));
const PrivacyPolicyPage = lazy(() => import('./pages/LegalPages').then((m) => ({ default: m.PrivacyPolicyPage })));
const TermsPage = lazy(() => import('./pages/LegalPages').then((m) => ({ default: m.TermsPage })));
const DisclaimerPage = lazy(() => import('./pages/LegalPages').then((m) => ({ default: m.DisclaimerPage })));
const ContactPage = lazy(() => import('./pages/LegalPages').then((m) => ({ default: m.ContactPage })));

function PageSkeleton() {
  return (
    <div className="pt-8 space-y-6 animate-pulse" aria-busy="true" aria-label="Loading page">
      <div className="h-4 w-40 rounded bg-slate-200" />
      <div className="h-9 w-2/3 rounded-lg bg-slate-200" />
      <div className="h-48 w-full rounded-2xl bg-slate-100" />
    </div>
  );
}

function AppShell() {
  const { path } = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const renderRoute = () => {
    if (path === '/') return <HomePage />;
    if (path === '/all-tools') return <AllToolsPage />;
    if (path === '/guides') return <GuidesIndexPage />;
    if (path.startsWith('/guides/')) {
      return <GuideDetailPage slug={path.replace('/guides/', '')} />;
    }
    if (path === '/about') return <AboutPage />;
    if (path === '/privacy-policy') return <PrivacyPolicyPage />;
    if (path === '/terms') return <TermsPage />;
    if (path === '/disclaimer') return <DisclaimerPage />;
    if (path === '/contact') return <ContactPage />;
    if (path.startsWith('/category/')) {
      return <CategoryPage slug={path.replace('/category/', '')} />;
    }
    if (path.startsWith('/tools/')) {
      return <ToolPage slug={path.replace('/tools/', '')} />;
    }
    return (
      <div className="py-20 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-slate-900">Page Not Found</h1>
        <p className="text-sm text-slate-600">
          We couldn&apos;t find that page. Browse all {TOOLS_CATALOG.length} daily tools from the ClearKit homepage.
        </p>
        <Link
          href="/"
          className="inline-flex px-4 py-2.5 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800"
        >
          Go to Homepage
        </Link>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <SiteHeader onOpenSearch={() => setSearchOpen(true)} />
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6">
        <Suspense fallback={<PageSkeleton />}>{renderRoute()}</Suspense>
      </main>
      <SiteFooter />
      {searchOpen && (
        <Suspense fallback={null}>
          <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
      <ConsentBanner />
    </div>
  );
}

export default function App({ initialPath }: { initialPath?: string }) {
  return (
    <RouterProvider initialPath={initialPath}>
      <AppShell />
    </RouterProvider>
  );
}
