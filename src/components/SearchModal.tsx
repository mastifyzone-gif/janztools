import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { CATEGORIES, TOOLS_CATALOG } from '../data/seoRoutes';
import { useRouter } from '../utils/router';
import { searchTools } from '../utils/smartSearch';

const QUICK_HINTS = ['401k', 'merge pdf', 'invoice', 'calorie', 'youtube', 'wifi qr', 'regex', 'mortgage'];

export function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { navigate } = useRouter();

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const matches = useMemo(() => {
    const q = query.trim();
    if (!q) return TOOLS_CATALOG.slice(0, 10);
    return searchTools(TOOLS_CATALOG, q).slice(0, 18);
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!open) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown' && matches.length > 0) {
        e.preventDefault();
        setActiveIndex((i) => (i + 1) % matches.length);
      } else if (e.key === 'ArrowUp' && matches.length > 0) {
        e.preventDefault();
        setActiveIndex((i) => (i - 1 + matches.length) % matches.length);
      } else if (e.key === 'Enter' && matches[activeIndex]) {
        e.preventDefault();
        onClose();
        navigate(`/tools/${matches[activeIndex].slug}`);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, matches, activeIndex, navigate]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-start justify-center pt-14 sm:pt-20 px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search tools"
    >
      <div
        className="w-full max-w-xl bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200">
          <Search className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${TOOLS_CATALOG.length} tools (e.g. merge pdf, 401k, calorie, youtube, wifi qr)...`}
            className="w-full text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 min-h-[36px] min-w-[36px] flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-4 py-2 bg-slate-50 border-b border-slate-100 flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="text-slate-500 font-medium mr-1">Try:</span>
          {QUICK_HINTS.map((hint) => (
            <button
              key={hint}
              type="button"
              onClick={() => setQuery(hint)}
              className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 hover:border-blue-400 hover:text-blue-700 transition-colors"
            >
              {hint}
            </button>
          ))}
        </div>

        <div className="max-h-96 overflow-y-auto divide-y divide-slate-100">
          {matches.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              No tools matched &ldquo;{query}&rdquo;. Try &ldquo;merge pdf&rdquo;, &ldquo;401k&rdquo;, &ldquo;calorie&rdquo;, or &ldquo;qr&rdquo;.
            </div>
          ) : (
            matches.map((tool, idx) => {
              const cat = CATEGORIES.find((c) => c.slug === tool.category);
              const selected = idx === activeIndex;
              return (
                <a
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={(e) => {
                    e.preventDefault();
                    onClose();
                    navigate(`/tools/${tool.slug}`);
                  }}
                  className={`flex items-center justify-between gap-4 px-4 py-3 transition-colors ${
                    selected ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 truncate">{tool.name}</div>
                    <div className="text-xs text-slate-500 truncate mt-0.5">
                      {cat?.shortLabel} · {tool.tagline}
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 ${selected ? 'text-blue-700' : 'text-slate-400'}`}
                    aria-hidden="true"
                  />
                </a>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
