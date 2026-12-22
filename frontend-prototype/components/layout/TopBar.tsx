"use client";
import { usePathname } from "next/navigation";
import { NAV_AREAS } from "@/lib/nav";
import { StatusDot } from "@/components/ui/StatusDot";

export function TopBar({ onMenu }: { onMenu: () => void }) {
  const pathname = usePathname();
  const area = NAV_AREAS.find(
    (a) => pathname === a.href || pathname.startsWith(a.href + "/"),
  );
  const title =
    area?.label ??
    (pathname === "/"
      ? "Overview"
      : pathname === "/styleguide"
        ? "Styleguide"
        : "");

  return (
    <header className="sticky top-0 z-20 flex h-12 shrink-0 items-center gap-3 border-b border-white/[0.06] bg-background/95 px-3 backdrop-blur-sm">
      <button
        type="button"
        onClick={onMenu}
        aria-label="Open navigation"
        className="rounded p-1.5 text-text/70 hover:bg-white/[0.04] hover:text-text md:hidden"
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>
      {title ? (
        <span className="truncate text-sm font-medium text-text">{title}</span>
      ) : null}
      <div className="ml-auto flex items-center gap-3">
        <StatusDot tone="warning">Wallet locked</StatusDot>
      </div>
    </header>
  );
}
