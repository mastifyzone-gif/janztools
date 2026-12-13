import { ArrowRight, ChevronRight } from 'lucide-react';
import { US_GUIDES_META } from '../data/guidesIndex';
import { getGuideBySlug } from '../data/guidesData';
import { Link } from '../utils/router';

export function GuidesIndexPage() {
  return (
    <div className="pt-6 sm:pt-8 space-y-10">
      <header className="space-y-3 border-b border-slate-200 pb-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500">
          <Link href="/" className="hover:text-slate-900 hover:underline">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <span className="text-slate-900 font-medium">US Guides</span>
        </nav>
        <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
          Practical US Money, Math &amp; Utility Guides
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
          In-depth guides published by Janz Media explaining US mortgage rules, paycheck schedules, 401(k) matches, state sales taxes, PDF privacy, and everyday math—each paired with its matching interactive calculator.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {US_GUIDES_META.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="group p-6 rounded-xl border border-slate-200 bg-white hover:border-blue-400 transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="text-xs text-slate-500">
                <span>{guide.categoryLabel}</span>
                <span aria-hidden="true"> · </span>
                <span>{guide.readTime}</span>
                <span aria-hidden="true"> · </span>
                <span>{guide.publishedDate}</span>
              </div>
              <h2 className="mt-2 font-display text-lg font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
                {guide.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{guide.summary}</p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-700">
              <span>Read Guide</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function GuideDetailPage({ slug }: { slug: string }) {
  const guide = getGuideBySlug(slug);

  if (!guide) {
    return (
      <div className="py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-slate-900">Guide Not Found</h1>
        <Link
          href="/guides"
          className="inline-flex px-4 py-2.5 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800"
        >
          Browse All Guides
        </Link>
      </div>
    );
  }

  const relatedGuides = US_GUIDES_META.filter(
    (g) => g.slug !== guide.slug && (g.relatedToolSlug === guide.relatedToolSlug || g.categoryLabel === guide.categoryLabel)
  );
  const fallbackGuides = US_GUIDES_META.filter(
    (g) => g.slug !== guide.slug && !relatedGuides.some((rg) => rg.slug === g.slug)
  );
  const otherGuides = [...relatedGuides, ...fallbackGuides].slice(0, 3);

  return (
    <article className="pt-6 sm:pt-10 max-w-3xl space-y-8">
      <header className="space-y-3 border-b border-slate-200 pb-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
          <Link href="/" className="hover:text-slate-900 hover:underline">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <Link href="/guides" className="hover:text-slate-900 hover:underline">
            US Guides
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <span className="text-slate-900 font-medium">{guide.categoryLabel}</span>
        </nav>

        <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
          {guide.title}
        </h1>
        <div className="text-xs text-slate-500">
          <span>Published by Janz Media</span>
          <span aria-hidden="true"> · </span>
          <span>{guide.categoryLabel}</span>
          <span aria-hidden="true"> · </span>
          <span>{guide.readTime}</span>
          <span aria-hidden="true"> · </span>
          <span>Updated {guide.publishedDate}</span>
        </div>
        <p className="text-base text-slate-600 leading-relaxed">{guide.summary}</p>
      </header>

      {/* Interactive Calculator Callout */}
      <div className="p-5 rounded-xl border border-blue-200 bg-blue-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-semibold text-blue-800">Try the Matching Interactive Tool</div>
          <div className="text-sm font-semibold text-slate-900 mt-0.5">{guide.relatedToolName}</div>
        </div>
        <Link
          href={`/tools/${guide.relatedToolSlug}`}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
        >
          <span>Open Calculator</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Article Body */}
      <div className="space-y-7">
        {guide.sections.map((sec) => (
          <section key={sec.heading} className="space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-900">{sec.heading}</h2>
            {sec.body.map((para, i) => (
              <p key={i} className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                {para}
              </p>
            ))}
          </section>
        ))}
      </div>

      {/* Educational Disclaimer */}
      <div className="p-4 rounded-xl border border-slate-200 bg-slate-100/70 text-xs text-slate-600 leading-relaxed">
        <strong>Educational Estimates Notice:</strong> Articles published by Janz Media on ClearKit are provided strictly for general educational and planning reference and do not constitute personalized financial, tax, legal, or medical advice. Read our full{' '}
        <Link href="/disclaimer" className="text-blue-700 font-semibold hover:underline">
          Disclaimer
        </Link>
        .
      </div>

      {/* More Guides */}
      <section className="pt-8 border-t border-slate-200 space-y-4">
        <h2 className="font-display text-lg font-semibold text-slate-900">More ClearKit Guides</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {otherGuides.map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}`}
              className="p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-300 transition-colors"
            >
              <div className="text-xs text-slate-500">{g.categoryLabel}</div>
              <div className="mt-1 text-sm font-semibold text-slate-900 line-clamp-2">{g.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
