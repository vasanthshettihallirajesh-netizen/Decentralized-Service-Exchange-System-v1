import Link from "next/link";
import { NAV_AREAS } from "@/lib/nav";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";

export default function OverviewPage() {
  return (
    <>
      <PageHeader
        eyebrow="Prototype"
        title="Overview"
        description="UI prototype for the SkillX ledger. All data is mock. No API calls, signatures, transactions, or wallet changes."
      />
      <section aria-labelledby="areas-heading">
        <h2
          id="areas-heading"
          className="mb-3 text-[11px] font-medium uppercase tracking-wider text-text/40"
        >
          Areas
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {NAV_AREAS.map(({ key, label, href, description, Icon }) => (
            <Link key={key} href={href} className="group block">
              <Card className="h-full transition-colors hover:border-white/15">
                <div className="flex items-start gap-3">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-text/40 transition-colors group-hover:text-accent" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-text">{label}</p>
                    <p className="mt-1 text-xs text-text/50">{description}</p>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
