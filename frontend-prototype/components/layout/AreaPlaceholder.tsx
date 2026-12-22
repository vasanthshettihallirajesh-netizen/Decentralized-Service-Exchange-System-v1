import { getArea } from "@/lib/nav";
import { PageHeader } from "@/components/ui/PageHeader";
import { EmptyState } from "@/components/ui/EmptyState";

export function AreaPlaceholder({ areaKey }: { areaKey: string }) {
  const area = getArea(areaKey);

  return (
    <>
      <PageHeader
        eyebrow="Area"
        title={area.label}
        description={area.description}
        actions={
          <span className="rounded-sm border border-warning/25 bg-warning/10 px-1.5 py-0.5 font-mono text-[10px] uppercase leading-none tracking-wide text-warning">
            Mock data only
          </span>
        }
      />
      <EmptyState
        icon={<area.Icon className="h-6 w-6" />}
        title={`${area.label} screen is not implemented yet`}
        description="Step 2 delivers the shell, navigation, and shared components. This area will be built in a later step, after review."
      />
    </>
  );
}
