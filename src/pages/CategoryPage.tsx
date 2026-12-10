import { ChevronRight } from 'lucide-react';
import { CATEGORIES, getCategoryBySlug, getToolsByCategory } from '../data/seoRoutes';
import { ToolCard } from '../components/ToolCard';
import { Link } from '../utils/router';

export function CategoryPage({ slug }: { slug: string }) {
  const category = getCategoryBySlug(slug);

  if (!category) {
    return (
      <div className="py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-slate-900">Category Not Found</h1>
        <Link
          href="/"
          className="inline-flex px-4 py-2.5 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  const tools = getToolsByCategory(category.slug);
  const otherCategories = CATEGORIES.filter((c) => c.slug !== category.slug);

  return (
    <div className="pt-6 sm:pt-8 space-y-10">
      <header className="space-y-3">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500">
          <Link href="/" className="hover:text-slate-900 hover:underline">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <span className="text-slate-900 font-medium">{category.shortLabel}</span>
        </nav>

        <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
          {category.name}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
          {category.intro}
        </p>
        <div className="text-xs text-slate-500 tabular-nums">
          {tools.length} free tools · Dedicated individual URLs
        </div>
      </header>

      <section aria-label={`${category.name} list`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      <section className="pt-6 border-t border-slate-200 space-y-4">
        <h2 className="font-display text-lg font-semibold text-slate-900">Other Tool Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {otherCategories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-300 transition-colors"
            >
              <div className="text-sm font-semibold text-slate-900">{c.name}</div>
              <div className="mt-1 text-xs text-slate-500 line-clamp-2">{c.intro}</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
