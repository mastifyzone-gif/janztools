import { CATEGORIES, STATIC_PAGES, TOOLS_CATALOG } from '../data/seoRoutes';
import { Link } from '../utils/router';
import { BrandLogo } from './BrandLogo';

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-3">
            <Link href="/" className="inline-flex">
              <BrandLogo size="md" showSubtitle />
            </Link>
            <p className="text-xs leading-relaxed text-slate-500 max-w-sm">
              Fast, browser-based calculators, PDF tools, unit converters, and everyday utilities calibrated for US standards. Zero sign-up required—your tool inputs never leave your device.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-900 mb-3">Categories</h3>
            <ul className="space-y-2 text-xs text-slate-600">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link href={`/category/${c.slug}`} className="hover:text-blue-700 hover:underline underline-offset-2">
                    {c.shortLabel}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/all-tools" className="font-medium text-blue-700 hover:underline underline-offset-2">
                  All {TOOLS_CATALOG.length} Tools
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-900 mb-3">Top Calculators</h3>
            <ul className="space-y-2 text-xs text-slate-600">
              {TOOLS_CATALOG.slice(0, 5).map((t) => (
                <li key={t.slug}>
                  <Link href={`/tools/${t.slug}`} className="hover:text-blue-700 hover:underline underline-offset-2">
                    {t.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/guides" className="font-medium text-blue-700 hover:underline underline-offset-2">
                  US Guides
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-900 mb-3">Company &amp; Trust</h3>
            <ul className="space-y-2 text-xs text-slate-600">
              {STATIC_PAGES.map((p) => (
                <li key={p.path}>
                  <Link href={p.path} className="hover:text-blue-700 hover:underline underline-offset-2">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} ClearKit. Built for speed, privacy, and everyday workflows.</span>
          <div className="flex items-center gap-4">
            <Link href="/guides" className="hover:text-slate-800 hover:underline">
              Guides
            </Link>
            <Link href="/privacy-policy" className="hover:text-slate-800 hover:underline">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-slate-800 hover:underline">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
