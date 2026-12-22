import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Pill } from "@/components/ui/Pill";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { StatusDot } from "@/components/ui/StatusDot";
import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/Table";
import { Stat } from "@/components/ui/Stat";
import { Skeleton } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import {
  MOCK_NOTE,
  MOCK_DEALS,
  MOCK_ACCOUNT_TOTALS,
  ACCOUNT_AMOUNT_LABELS,
  MOCK_HEALTH,
  MOCK_LEDGER_ENTRIES,
} from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Styleguide",
};

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-10">
      <div className="mb-3">
        <h2 className="text-[11px] font-medium uppercase tracking-wider text-accent/80">
          {title}
        </h2>
        {description ? (
          <p className="mt-1 text-xs text-text/50">{description}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

export default function StyleguidePage() {
  const short = (s: string, n = 12) => (s.length > n ? s.slice(0, n) + "…" : s);

  return (
    <>
      <PageHeader
        eyebrow="Review"
        title="Styleguide"
        description={MOCK_NOTE}
      />

      <Section title="Palette" description="Tokens defined in tailwind.config.ts.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["background", "#111827", "bg-background"],
            ["surface", "#1F2937", "bg-surface"],
            ["accent", "#22D3EE", "bg-accent"],
            ["text", "#F9FAFB", "bg-text"],
            ["success", "#22C55E", "bg-success"],
            ["warning", "#F59E0B", "bg-warning"],
            ["danger", "#EF4444", "bg-danger"],
            ["danger-text", "#F87171", "bg-danger-text"],
          ].map(([name, hex, bg]) => (
            <div
              key={name}
              className="rounded border border-white/[0.06] bg-surface p-3"
            >
              <div
                className={`h-10 w-full rounded border border-white/[0.06] ${bg}`}
              />
              <p className="mt-2 font-mono text-xs text-text">{name}</p>
              <p className="font-mono text-[11px] text-text/40">{hex}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[11px] text-text/40">
          Error rule: <code className="font-mono text-danger">danger</code> for
          indicators, icons, borders.{" "}
          <code className="font-mono text-danger-text">danger-text</code> for
          error text.
        </p>
      </Section>

      <Section title="Button" description="Variants × sizes. Loading + disabled states.">
        <Card>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="primary" disabled>
                Disabled
              </Button>
              <Button variant="primary" loading>
                Loading
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
          </div>
        </Card>
      </Section>

      <Section title="Badge & Pill" description="Square mono badges for status; pills for filters.">
        <Card>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge>Neutral</Badge>
              <Badge tone="accent">Accent</Badge>
              <Badge tone="success">Success</Badge>
              <Badge tone="warning">Warning</Badge>
              <Badge tone="danger">Danger</Badge>
            </div>
            <div className="flex flex-wrap gap-2">
              <Pill selected>DealCreated</Pill>
              <Pill>DealAccepted</Pill>
              <Pill>DisputeOpened</Pill>
              <Pill>EscrowReleased</Pill>
            </div>
          </div>
        </Card>
      </Section>

      <Section title="Status dot" description="Dot + label. Only place rounded-full is used.">
        <Card>
          <div className="flex flex-wrap items-center gap-6">
            <StatusDot tone="neutral">Idle</StatusDot>
            <StatusDot tone="accent">Syncing</StatusDot>
            <StatusDot tone="success">Connected</StatusDot>
            <StatusDot tone="warning">Wallet locked</StatusDot>
            <StatusDot tone="danger">Disconnected</StatusDot>
            <StatusDot tone="accent" pulse>
              Relay pending
            </StatusDot>
          </div>
        </Card>
      </Section>

      <Section title="Input & Textarea" description="Label, hint, error, mono variants.">
        <Card>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Relay URL" placeholder="https://relay.example" mono />
            <Input
              label="Deal ID"
              placeholder="D-104"
              hint="Case-sensitive."
            />
            <Input
              label="Amount"
              placeholder="250000"
              error="Amount must be a positive integer."
              mono
            />
            <Input label="Disabled" placeholder="Not editable" disabled />
            <Textarea
              label="Evidence notes"
              placeholder="Describe the submitted deliverable…"
              hint="Mock only — no submission."
            />
            <Textarea
              label="Error state"
              error="Too large (max 8 KB)."
              mono
            />
          </div>
        </Card>
      </Section>

      <Section title="Stat" description="Monospaced numeric readouts.">
        <div className="grid gap-3 sm:grid-cols-4">
          <Stat label="Tip" value={MOCK_HEALTH.tip} hint="Last accepted sequence" />
          <Stat
            label="Read-only"
            value={MOCK_HEALTH.readOnly ? "yes" : "no"}
            tone="accent"
          />
          <Stat label="Deals" value={MOCK_DEALS.length} />
          <Stat label="Mode" value="mock" tone="warning" hint="No relay writes" />
        </div>
      </Section>

      <Section title="Table" description="Dense rows, mono for hashes and pubkeys.">
        <Table>
          <THead>
            <TR>
              <TH>Seq</TH>
              <TH>Type</TH>
              <TH>Deal</TH>
              <TH>Signer</TH>
              <TH>Timestamp</TH>
            </TR>
          </THead>
          <TBody>
            {MOCK_LEDGER_ENTRIES.map((entry) => (
              <TR key={entry.receipt.sequence}>
                <TD className="font-mono tabular-nums">
                  {entry.receipt.sequence}
                </TD>
                <TD>
                  <Badge tone="accent">{entry.event.type}</Badge>
                </TD>
                <TD className="font-mono text-xs">
                  {String(entry.event.payload.deal_id ?? "—")}
                </TD>
                <TD className="font-mono text-xs">
                  {short(entry.event.signer)}
                </TD>
                <TD className="font-mono text-xs tabular-nums text-text/60">
                  {entry.event.timestamp}
                </TD>
              </TR>
            ))}
          </TBody>
        </Table>
      </Section>

      <Section
        title="Account totals"
        description="Derived totals example, mirroring skillx-web account labels."
      >
        <Table>
          <THead>
            <TR>
              <TH>Bucket</TH>
              <TH className="text-right">Amount</TH>
            </TR>
          </THead>
          <TBody>
            {MOCK_ACCOUNT_TOTALS.map(({ key, amount }) => (
              <TR key={key}>
                <TD>{ACCOUNT_AMOUNT_LABELS[key]}</TD>
                <TD className="text-right font-mono tabular-nums">
                  {amount}
                </TD>
              </TR>
            ))}
          </TBody>
        </Table>
      </Section>

      <Section title="Skeleton & EmptyState">
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader
              title="Loading skeleton"
              description="Shimmering placeholder blocks."
            />
            <div className="space-y-2">
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-5/6" />
              <Skeleton className="h-3 w-4/6" />
            </div>
          </Card>
          <EmptyState
            title="No deals yet"
            description="Once a DealCreated event is observed on the relay, it will show up here."
          />
        </div>
      </Section>
    </>
  );
}
