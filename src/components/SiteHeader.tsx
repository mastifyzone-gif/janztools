import { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { CATEGORIES, TOOLS_CATALOG } from '../data/seoRoutes';
import { Link, useRouter } from '../utils/router';
import { BrandLogo } from './BrandLogo';

export function SiteHeader({ onOpenSearch }: { onOpenSearch: () => void }) {
  const { path } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Brand Emblem + Stylish Wordmark */}
        <Link href="/" className="whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity">
          <BrandLogo size="md" />
        </Link>

        {/* Zone 2: Concise single-line category links */}
        <nav aria-label="Tool Categories" className="hidden lg:flex items-center gap-5">
          {CATEGORIES.map((cat) => {
            const target = `/category/${cat.slug}`;
            const active = path === target;
            return (
              <Link
                key={cat.slug}
                href={target}
                className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors hover:underline underline-offset-4 ${
                  active ? 'text-blue-700' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat.shortLabel}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Search Tools</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 min-h-[40px] min-w-[40px] flex items-center justify-center"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
            >
              {cat.name}
            </Link>
          ))}
          <Link
            href="/guides"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
          >
            US Money &amp; Utility Guides
          </Link>
          <Link
            href="/all-tools"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-50 rounded-lg"
          >
            All {TOOLS_CATALOG.length} Tools Directory
          </Link>
        </div>
      )}
    </header>
  );
}
