"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_AREAS, STYLEGUIDE_NAV } from "@/lib/nav";
import { cx } from "@/lib/cx";

export function Sidebar({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <aside className="sticky top-0 flex h-screen w-60 shrink-0 flex-col border-r border-white/[0.06] bg-surface/40">
      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm font-semibold tracking-tight text-text">
              SkillX
            </span>
            <span className="rounded-sm border border-warning/25 bg-warning/10 px-1.5 py-0.5 font-mono text-[10px] uppercase leading-none tracking-wide text-warning">
              prototype
            </span>
          </div>
          <p className="mt-0.5 text-[11px] text-text/40">Mock data only</p>
        </div>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="rounded p-1 text-text/50 hover:bg-white/[0.04] hover:text-text md:hidden"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        ) : null}
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-3" aria-label="SkillX areas">
        <ul className="space-y-0.5">
          {NAV_AREAS.map(({ key, label, href, Icon }) => {
            const active = isActive(href);
            return (
              <li key={key}>
                <Link
                  href={href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={cx(
                    "flex items-center gap-2.5 rounded px-2.5 py-1.5 text-sm transition-colors",
                    active
                      ? "bg-accent/10 text-accent"
                      : "text-text/65 hover:bg-white/[0.03] hover:text-text",
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-white/[0.06] px-2 py-2">
        <Link
          href={STYLEGUIDE_NAV.href}
          onClick={onClose}
          aria-current={isActive(STYLEGUIDE_NAV.href) ? "page" : undefined}
          className={cx(
            "flex items-center gap-2.5 rounded px-2.5 py-1.5 text-xs transition-colors",
            isActive(STYLEGUIDE_NAV.href)
              ? "bg-accent/10 text-accent"
              : "text-text/50 hover:bg-white/[0.03] hover:text-text/80",
          )}
        >
          <STYLEGUIDE_NAV.Icon className="h-3.5 w-3.5 shrink-0" />
          <span>{STYLEGUIDE_NAV.label}</span>
        </Link>
      </div>
    </aside>
  );
}
