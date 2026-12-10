import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { CATEGORIES, TOOLS_CATALOG, getToolBySlug, type CategorySlug } from '../data/seoRoutes';
import { US_GUIDES } from '../data/guidesData';
import { ToolCard } from '../components/ToolCard';
import { Link } from '../utils/router';

const POPULAR_SLUGS = [
  'mortgage-calculator',
  'salary-to-hourly-calculator',
  'auto-loan-calculator',
  'sales-tax-calculator',
  'gpa-calculator',
  'word-counter',
  'unit-converter',
  'qr-code-generator',
  'password-generator',
];

function HeroQuickPreview() {
  const [tab, setTab] = useState<'pay' | 'tax' | 'tip'>('pay');
  const [salary, setSalary] = useState(85000);
  const [price, setPrice] = useState(250);
  const [taxRate, setTaxRate] = useState(7.25);
  const [bill, setBill] = useState(92);

  return (
    <div className="rounded-2xl bg-slate-900 text-slate-100 border border-slate-800 p-5 sm:p-6 flex flex-col justify-between h-full">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-slate-300 tracking-wide">
            Instant US Quick Preview
          </span>
          <div className="inline-flex p-0.5 rounded-lg bg-slate-800 border border-slate-700">
            {[
              { id: 'pay', label: 'Salary' },
              { id: 'tax', label: 'Tax' },
              { id: 'tip', label: 'Tip' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as 'pay' | 'tax' | 'tip')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                  tab === item.id ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {tab === 'pay' && (
          <div className="space-y-4">
            <div>
              <label htmlFor="hq-sal" className="block text-xs text-slate-400 mb-1.5">
                Annual Salary (USD · 40 hrs/wk)
              </label>
              <input
                id="hq-sal"
                type="number"
                min={0}
                step={2500}
                value={salary}
                onChange={(e) => setSalary(Number(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700/80">
                <div className="text-xs text-slate-400">Hourly Wage</div>
                <div className="mt-1 text-xl font-bold font-mono tabular-nums text-white">
                  ${(salary / 2080).toFixed(2)}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700/80">
                <div className="text-xs text-slate-400">Bi-Weekly (26/yr)</div>
                <div className="mt-1 text-xl font-bold font-mono tabular-nums text-sky-300">
                  ${(salary / 26).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'tax' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="hq-price" className="block text-xs text-slate-400 mb-1.5">
                  Pre-Tax Price ($)
                </label>
                <input
                  id="hq-price"
                  type="number"
                  min={0}
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value) || 0)}
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg bg-slate-800 border border-slate-700 text-white"
                />
              </div>
              <div>
                <label htmlFor="hq-rate" className="block text-xs text-slate-400 mb-1.5">
                  Sales Tax (%)
                </label>
                <input
                  id="hq-rate"
                  type="number"
                  min={0}
                  step={0.25}
                  value={taxRate}
                  onChange={(e) => setTaxRate(Number(e.target.value) || 0)}
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg bg-slate-800 border border-slate-700 text-white"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700/80">
                <div className="text-xs text-slate-400">Tax Amount</div>
                <div className="mt-1 text-xl font-bold font-mono tabular-nums text-white">
                  ${((price * taxRate) / 100).toFixed(2)}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700/80">
                <div className="text-xs text-slate-400">Total Checkout</div>
                <div className="mt-1 text-xl font-bold font-mono tabular-nums text-sky-300">
                  ${(price * (1 + taxRate / 100)).toFixed(2)}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'tip' && (
          <div className="space-y-4">
            <div>
              <label htmlFor="hq-bill" className="block text-xs text-slate-400 mb-1.5">
                Restaurant Bill ($)
              </label>
              <input
                id="hq-bill"
                type="number"
                min={0}
                value={bill}
                onChange={(e) => setBill(Number(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg bg-slate-800 border border-slate-700 text-white"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700/80">
                <div className="text-xs text-slate-400">18% Tip Total</div>
                <div className="mt-1 text-xl font-bold font-mono tabular-nums text-white">
                  ${(bill * 1.18).toFixed(2)}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700/80">
                <div className="text-xs text-slate-400">20% Tip Total</div>
                <div className="mt-1 text-xl font-bold font-mono tabular-nums text-sky-300">
                  ${(bill * 1.2).toFixed(2)}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
        <span className="text-slate-400">Need full breakdown &amp; presets?</span>
        <Link
          href={
            tab === 'pay'
              ? '/tools/salary-to-hourly-calculator'
              : tab === 'tax'
              ? '/tools/sales-tax-calculator'
              : '/tools/tip-calculator'
          }
          className="inline-flex items-center gap-1 font-semibold text-sky-300 hover:text-sky-200"
        >
          <span>Open Full Tool</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export function HomePage() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | CategorySlug>('all');
  const [recentSlugs, setRecentSlugs] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('clearkit_recent_tools') || '[]');
      if (Array.isArray(saved)) setRecentSlugs(saved.slice(0, 4));
    } catch {
      // ignore
    }
  }, []);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS_CATALOG.filter((tool) => {
      const catOk = selectedCategory === 'all' || tool.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.shortName.toLowerCase().includes(q) ||
        tool.tagline.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  const popularTools = useMemo(
    () => POPULAR_SLUGS.map((s) => getToolBySlug(s)).filter((t): t is NonNullable<typeof t> => Boolean(t)),
    []
  );

  const recentTools = useMemo(
    () => recentSlugs.map((s) => getToolBySlug(s)).filter((t): t is NonNullable<typeof t> => Boolean(t)),
    [recentSlugs]
  );

  return (
    <div className="space-y-14">
      {/* Premium 2-Column Hero Split */}
      <section className="pt-8 sm:pt-12 pb-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-semibold text-blue-700 tracking-wide">
              US Standards · {TOOLS_CATALOG.length} Dedicated Pages · Instant Execution
            </p>
            <h1 className="mt-2.5 font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 text-balance">
              Daily calculators and web utilities built for speed.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Every tool lives on its own search-indexed page calibrated for US dollars, Imperial units, and American time zones—with zero sign-up or server uploads.
            </p>

            <div className="mt-6 relative max-w-xl">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Filter daily tools"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 24 tools (mortgage, auto loan, GPA, sales tax, QR, JSON)..."
                className="w-full pl-11 pr-4 py-3.5 text-sm rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 shadow-[0_1px_2px_rgba(15,23,42,0.04)] focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
              <span className="font-medium text-slate-700">Popular:</span>
              {[
                { slug: 'mortgage-calculator', label: 'US Mortgage' },
                { slug: 'auto-loan-calculator', label: 'Auto Loan' },
                { slug: 'sales-tax-calculator', label: 'Sales Tax' },
                { slug: 'gpa-calculator', label: '4.0 GPA' },
                { slug: 'word-counter', label: 'Word Counter' },
              ].map((item) => (
                <Link
                  key={item.slug}
                  href={`/tools/${item.slug}`}
                  className="text-blue-700 hover:underline underline-offset-2 font-medium"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroQuickPreview />
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 border-y border-slate-200 py-5">
          <div>
            <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-slate-900">
              {TOOLS_CATALOG.length}
            </div>
            <div className="text-xs text-slate-600 mt-0.5">Individual Tool Pages</div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-slate-900">100%</div>
            <div className="text-xs text-slate-600 mt-0.5">Client-Side Privacy</div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-slate-900">USD / Imperial</div>
            <div className="text-xs text-slate-600 mt-0.5">Calibrated for US Users</div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-slate-900">$0</div>
            <div className="text-xs text-slate-600 mt-0.5">Free · No Account Needed</div>
          </div>
        </div>
      </section>

      {/* Recently Used Tools */}
      {recentTools.length > 0 && !query && selectedCategory === 'all' && (
        <section aria-labelledby="recent-heading">
          <div className="flex items-center justify-between mb-4">
            <h2 id="recent-heading" className="font-display text-lg font-semibold text-slate-900">
              Recently Used on This Device
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {recentTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>
      )}

      {/* Most Searched Daily US Tools */}
      {!query && selectedCategory === 'all' && (
        <section aria-labelledby="popular-heading">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h2 id="popular-heading" className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                Most Searched Daily US Tools
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                High-frequency calculators and converters opened every day across the United States.
              </p>
            </div>
            <Link
              href="/all-tools"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap shrink-0"
            >
              <span>View full index</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {popularTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>
      )}

      {/* Full Filterable Tool Directory */}
      <section aria-labelledby="directory-heading" className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 id="directory-heading" className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              {query ? `Search Results (${filteredTools.length})` : 'Browse All Tools by Category'}
            </h2>
          </div>

          <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                selectedCategory === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All ({TOOLS_CATALOG.length})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  selectedCategory === cat.slug
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat.shortLabel}
              </button>
            ))}
          </div>
        </div>

        {filteredTools.length === 0 ? (
          <div className="p-10 rounded-xl border border-slate-200 bg-white text-center space-y-3">
            <p className="text-sm text-slate-600">No tools matched &ldquo;{query}&rdquo;.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('all');
              }}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800"
            >
              Show All {TOOLS_CATALOG.length} Tools
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        )}
      </section>

      {/* US Guides Showcase */}
      <section aria-labelledby="guides-heading" className="pt-4 border-t border-slate-200 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 id="guides-heading" className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              US Money &amp; Utility Guides
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Plain-English breakdowns of US mortgage rules, paychecks, state taxes, and 4.0 GPA math.
            </p>
          </div>
          <Link
            href="/guides"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap shrink-0"
          >
            <span>All {US_GUIDES.length} guides</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {US_GUIDES.slice(0, 3).map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group p-5 rounded-xl border border-slate-200 bg-white hover:border-blue-400 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="text-xs text-slate-500">
                  <span>{guide.categoryLabel}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{guide.readTime}</span>
                </div>
                <h3 className="mt-2 font-display text-base font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
                  {guide.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed line-clamp-2">{guide.summary}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-700">
                <span>Read Guide</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Dedicated Category Hub Links */}
      <section aria-labelledby="hubs-heading" className="pt-4 border-t border-slate-200">
        <h2 id="hubs-heading" className="font-display text-lg font-semibold text-slate-900 mb-4">
          Dedicated Category Hubs
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-300 transition-colors"
            >
              <div className="text-sm font-semibold text-slate-900">{cat.shortLabel}</div>
              <div className="mt-1 text-xs text-slate-500 line-clamp-2">{cat.intro}</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
