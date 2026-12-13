const LOGO_SRC = `${import.meta.env.BASE_URL}assets/emblem-128.png`;

export function BrandLogo({
  size = 'md',
  showSubtitle = false,
}: {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}) {
  const dim = size === 'lg' ? 40 : size === 'sm' ? 28 : 32;
  const iconClass =
    size === 'lg' ? 'w-10 h-10 rounded-xl' : size === 'sm' ? 'w-7 h-7 rounded-lg' : 'w-8 h-8 rounded-lg';
  const textClass =
    size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-base' : 'text-xl';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <img
        src={LOGO_SRC}
        alt="ClearKit emblem"
        width={dim}
        height={dim}
        decoding="async"
        className={`${iconClass} object-contain bg-white ring-1 ring-slate-200/80 p-0.5 shadow-xs shrink-0`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display ${textClass} font-extrabold tracking-[-0.035em] inline-flex items-baseline`}
        >
          <span className="text-slate-900">Clear</span>
          <span className="bg-gradient-to-r from-[#0B3AA8] via-blue-600 to-[#00AEEF] bg-clip-text text-transparent">
            Kit
          </span>
          <span className="ml-0.5 inline-block w-1.5 h-1.5 rounded-full bg-[#00AEEF]" aria-hidden="true" />
        </span>
        {showSubtitle && (
          <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-slate-400 mt-1">
            Daily US Utilities
          </span>
        )}
      </span>
    </span>
  );
}
