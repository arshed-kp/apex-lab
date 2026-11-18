import Link from "next/link";

export function BrandLogo({ context = "APEX LABS", compact = false }: { context?: string; compact?: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${context}: APEX LABS home`}
      className="group inline-flex shrink-0 items-center gap-2.5 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-fixed"
    >
      <img
        src="/apex-labs-emblem.svg"
        alt=""
        aria-hidden="true"
        className={`${compact ? "h-8 w-8" : "h-10 w-10"} shrink-0`}
      />
      <span className="flex flex-col items-start leading-none">
        <span className={`font-headline-sm ${compact ? "text-[16px]" : "text-[18px]"} font-extrabold tracking-[0.09em] text-on-surface`}>
          APEX
        </span>
        <span className={`mt-1 pl-0.5 font-label-caps text-[9px] font-bold tracking-[0.42em] text-primary-fixed`}>
          LABS
        </span>
      </span>
    </Link>
  );
}
