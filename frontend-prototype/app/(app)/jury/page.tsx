import type { Metadata } from "next";
import { AreaPlaceholder } from "@/components/layout/AreaPlaceholder";

export const metadata: Metadata = {
  title: "Jury",
};

export default function Page() {
  return <AreaPlaceholder areaKey="jury" />;
}
