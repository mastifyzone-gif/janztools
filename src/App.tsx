import { useEffect, useState } from 'react';
import { RouterProvider, useRouter, Link } from './utils/router';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { SearchModal } from './components/SearchModal';
import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { ToolPage } from './pages/ToolPage';
import { AllToolsPage } from './pages/AllToolsPage';
import { AboutPage, ContactPage, PrivacyPolicyPage, TermsPage } from './pages/LegalPages';
import { GuideDetailPage, GuidesIndexPage } from './pages/GuidesPage';
import { TOOLS_CATALOG } from './data/seoRoutes';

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
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6">{renderRoute()}</main>
      <SiteFooter />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
