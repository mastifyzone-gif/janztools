import { ArrowRight, Calculator, Compass, FileImage, FileText, SlidersHorizontal, Terminal } from 'lucide-react';
import { getCategoryBySlug, type CategorySlug, type ToolMeta } from '../data/seoRoutes';
import { Link } from '../utils/router';

function CategoryGlyph({ category }: { category: CategorySlug }) {
  const cls = 'w-4 h-4 text-blue-700';
  switch (category) {
    case 'finance':
      return <Calculator className={cls} aria-hidden="true" />;
    case 'pdf-image':
      return <FileImage className={cls} aria-hidden="true" />;
    case 'converters':
      return <Compass className={cls} aria-hidden="true" />;
    case 'text':
      return <FileText className={cls} aria-hidden="true" />;
    case 'health-utility':
      return <SlidersHorizontal className={cls} aria-hidden="true" />;
    case 'developer':
      return <Terminal className={cls} aria-hidden="true" />;
  }
}

export function ToolCard({ tool }: { tool: ToolMeta }) {
  const cat = getCategoryBySlug(tool.category);

  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group flex flex-col justify-between p-5 rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)] hover:border-blue-400 hover:shadow-[0_8px_24px_-8px_rgba(29,78,216,0.14)] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="text-xs text-slate-500 truncate">
            <span>{cat?.shortLabel}</span>
            <span aria-hidden="true"> · </span>
            <span>{tool.searchIntentNote}</span>
          </div>
          <span className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center justify-center shrink-0 group-hover:bg-blue-50 group-hover:border-blue-200 transition-colors">
            <CategoryGlyph category={tool.category} />
          </span>
        </div>

        <h3 className="mt-2.5 font-display text-base font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
          {tool.name}
        </h3>
        <p className="mt-1.5 text-sm text-slate-600 leading-relaxed line-clamp-2">{tool.tagline}</p>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-700">
        <span>Open Tool</span>
        <ArrowRight
          className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
