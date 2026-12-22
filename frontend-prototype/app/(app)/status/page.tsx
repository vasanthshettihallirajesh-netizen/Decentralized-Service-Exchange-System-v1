import type { Metadata } from "next";
import { AreaPlaceholder } from "@/components/layout/AreaPlaceholder";

export const metadata: Metadata = {
  title: "Status",
};

export default function Page() {
  return <AreaPlaceholder areaKey="status" />;
}
