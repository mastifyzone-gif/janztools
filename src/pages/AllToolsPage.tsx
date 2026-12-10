import { ChevronRight } from 'lucide-react';
import { CATEGORIES, getToolsByCategory } from '../data/seoRoutes';
import { ToolCard } from '../components/ToolCard';
import { Link } from '../utils/router';

export function AllToolsPage() {
  return (
    <div className="pt-6 sm:pt-8 space-y-12">
      <header className="space-y-3">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500">
          <Link href="/" className="hover:text-slate-900 hover:underline">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <span className="text-slate-900 font-medium">All Tools Directory</span>
        </nav>

        <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
          All Daily Online Tools &amp; Calculators
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
          Every calculator, converter, and utility on ClearKit has its own fast, search-indexed page.
        </p>
      </header>

      <div className="space-y-10">
        {CATEGORIES.map((cat) => {
          const tools = getToolsByCategory(cat.slug);
          return (
            <section key={cat.slug} className="space-y-4">
              <div className="flex items-baseline justify-between border-b border-slate-200 pb-2">
                <h2 className="font-display text-xl font-bold text-slate-900">{cat.name}</h2>
                <Link
                  href={`/category/${cat.slug}`}
                  className="text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap"
                >
                  Category hub
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {tools.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
