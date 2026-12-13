import { useEffect, useState } from 'react';
import { AlertCircle, ArrowRight, BookOpen, Check, ChevronDown, ChevronRight, Share2 } from 'lucide-react';
import { getCategoryBySlug, getToolBySlug, type ToolMeta } from '../data/seoRoutes';
import { US_GUIDES_META } from '../data/guidesIndex';
import { TOP_TOOLS_CONTENT } from '../data/topToolsContent';
import { ToolRenderer } from '../tools/ToolRenderer';
import { ToolCard } from '../components/ToolCard';
import { Link } from '../utils/router';

const HEALTH_TOOL_SLUGS = new Set([
  'bmi-calculator',
  'calorie-tdee-calculator',
  'macro-calculator',
  'body-fat-calculator',
  'pregnancy-due-date-calculator',
  'water-intake-calculator',
  'sleep-cycle-calculator',
]);

export function ToolPage({ slug }: { slug: string }) {
  const tool = getToolBySlug(slug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [shared, setShared] = useState(false);

  useEffect(() => {
    if (!tool) return;
    setOpenFaq(0);
    setShared(false);
    try {
      const prev: string[] = JSON.parse(localStorage.getItem('clearkit_recent_tools') || '[]');
      const next = [tool.slug, ...prev.filter((s) => s !== tool.slug)].slice(0, 6);
      localStorage.setItem('clearkit_recent_tools', JSON.stringify(next));
    } catch {
      // ignore
    }
  }, [tool]);

  const copyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShared(true);
      window.setTimeout(() => setShared(false), 1800);
    } catch {
      // ignore
    }
  };

  if (!tool) {
    return (
      <div className="py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-slate-900">Tool Not Found</h1>
        <p className="text-sm text-slate-600">The requested utility page does not exist.</p>
        <Link
          href="/"
          className="inline-flex px-4 py-2.5 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800"
        >
          Back to All Tools
        </Link>
      </div>
    );
  }

  const category = getCategoryBySlug(tool.category);
  const editorial = TOP_TOOLS_CONTENT[tool.slug];
  const faqs = editorial?.faqs ?? tool.faqs;
  const relatedTools = tool.relatedSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is ToolMeta => Boolean(t));

  const matchingGuides = US_GUIDES_META.filter((g) => g.relatedToolSlug === tool.slug);
  const isFinance = editorial?.disclaimerType === 'finance' || tool.category === 'finance';
  const isHealth = editorial?.disclaimerType === 'health' || HEALTH_TOOL_SLUGS.has(tool.slug);

  return (
    <article className="pt-6 sm:pt-8 space-y-12">
      {/* Breadcrumb + Tool Header */}
      <header className="space-y-3">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
          <Link href="/" className="hover:text-slate-900 hover:underline">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          {category && (
            <>
              <Link href={`/category/${category.slug}`} className="hover:text-slate-900 hover:underline">
                {category.shortLabel}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            </>
          )}
          <span className="text-slate-900 font-medium">{tool.shortName}</span>
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-2">
            <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              {tool.name}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-3xl">{tool.tagline}</p>
            <div className="text-xs text-slate-500">
              <span>{category?.shortLabel}</span>
              <span aria-hidden="true"> · </span>
              <span>{tool.searchIntentNote}</span>
              <span aria-hidden="true"> · </span>
              <span>Runs locally in browser</span>
              {editorial?.lastUpdated && (
                <>
                  <span aria-hidden="true"> · </span>
                  <span>Last updated: {editorial.lastUpdated}</span>
                </>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={copyShareUrl}
            className="self-start inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            {shared ? (
              <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
            ) : (
              <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{shared ? 'Link Copied' : 'Share Tool'}</span>
          </button>
        </div>
      </header>

      {/* Main Interactive Tool Workspace */}
      <section
        aria-label={`${tool.name} Workspace`}
        className="p-4 sm:p-6 rounded-2xl border border-slate-200 bg-white shadow-[0_1px_4px_rgba(15,23,42,0.04)]"
      >
        <ToolRenderer slug={tool.slug} />
      </section>

      {/* Visible Estimate Disclaimer for Finance & Health Calculators */}
      {(isFinance || isHealth) && (
        <aside
          aria-label="Calculator estimate disclaimer"
          className="p-4 sm:p-5 rounded-xl border border-amber-200 bg-amber-50/70 flex items-start gap-3 text-xs sm:text-sm text-slate-700 leading-relaxed"
        >
          <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <strong className="text-slate-900">
              {isHealth ? 'Health & Screening Disclaimer:' : 'Financial Estimate Disclaimer:'}
            </strong>{' '}
            {isHealth
              ? 'Results provided by ClearKit are screening and educational estimates only and do not constitute medical diagnosis, clinical nutrition, or healthcare advice. Consult a licensed physician before making medical or dietary changes.'
              : 'Results provided by ClearKit are mathematical planning estimates only and do not constitute personalized financial, tax, legal, lending, or investment advice. Actual lender APRs, escrow taxes, IRS rules, and employer terms vary.'}{' '}
            <Link href="/disclaimer" className="font-semibold text-blue-700 hover:underline">
              Read full Disclaimer
            </Link>
            .
          </div>
        </aside>
      )}

      {/* Deep Editorial Guide for Top 15 US Tools, or Standard Formula Reference */}
      {editorial ? (
        <section className="space-y-8 pt-6 border-t border-slate-200">
          {/* How It Works + Formula */}
          <div className="p-5 sm:p-6 rounded-2xl border border-slate-200 bg-white space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-slate-900">
                {editorial.howItWorksTitle}
              </h2>
              <span className="text-xs text-slate-500">Last updated: {editorial.lastUpdated}</span>
            </div>
            <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              {editorial.howItWorksSummary}
            </p>
            <div className="p-4 rounded-xl bg-slate-900 text-slate-100 space-y-2">
              <div className="text-xs font-semibold text-sky-300 tracking-wide uppercase">
                Formula Used
              </div>
              <div className="font-mono text-xs sm:text-sm overflow-x-auto whitespace-nowrap">
                {editorial.formulaEquation}
              </div>
            </div>
            <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-5 leading-relaxed">
              {editorial.formulaVariables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Worked Example + How to Use + Who Is This For */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 sm:p-6 rounded-2xl border border-slate-200 bg-white space-y-4">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                {editorial.workedExampleTitle}
              </h2>
              <ol className="space-y-2 text-sm text-slate-700 list-decimal pl-5 leading-relaxed">
                {editorial.workedExampleSteps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
              <div className="p-3.5 rounded-xl border border-blue-200 bg-blue-50/70 text-sm font-semibold text-slate-900">
                {editorial.workedExampleResult}
              </div>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl border border-slate-200 bg-white space-y-5">
              <div className="space-y-2.5">
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  Who Is This {tool.shortName} For?
                </h2>
                <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5 leading-relaxed">
                  {editorial.whoIsThisFor.map((audience, i) => (
                    <li key={i}>{audience}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2.5">
                <h3 className="font-display text-base font-semibold text-slate-900">
                  Quick Steps
                </h3>
                <ol className="space-y-1.5 text-sm text-slate-600 list-decimal pl-5 leading-relaxed">
                  {tool.howToSteps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          {/* Authoritative US Sources & Standards */}
          {editorial.sources.length > 0 && (
            <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <BookOpen className="w-4 h-4 text-blue-700" aria-hidden="true" />
                <span>Reference Standards &amp; Official US Sources</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                {editorial.sources.map((src) => (
                  <li key={src.name}>
                    <strong className="text-slate-800">{src.name}:</strong> {src.note}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-slate-200">
          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              How to Use This {tool.shortName}
            </h2>
            <ol className="space-y-2.5 text-sm text-slate-600 list-decimal pl-5 leading-relaxed">
              {tool.howToSteps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Calculation Method &amp; US Standards
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">{tool.formulaNote}</p>
          </div>
        </section>
      )}

      {/* FAQ Accordion */}
      {faqs.length > 0 && (
        <section className="space-y-4 pt-4 border-t border-slate-200">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white overflow-hidden">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-sm font-semibold text-slate-900">{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Related Guides */}
      {matchingGuides.length > 0 && (
        <section className="space-y-3 pt-4 border-t border-slate-200">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-semibold text-slate-900">Recommended Reading</h2>
            <Link href="/guides" className="text-xs font-semibold text-blue-700 hover:underline inline-flex items-center gap-1">
              <span>All Guides</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {matchingGuides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-300 transition-colors"
              >
                <div className="text-xs text-slate-500">
                  {guide.categoryLabel} · {guide.readTime}
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-900">{guide.title}</div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Related Tools Internal Linking */}
      {relatedTools.length > 0 && (
        <section className="space-y-4 pt-4 border-t border-slate-200">
          <h2 className="font-display text-lg font-semibold text-slate-900">Related Daily Tools</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedTools.map((rel) => (
              <ToolCard key={rel.slug} tool={rel} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
