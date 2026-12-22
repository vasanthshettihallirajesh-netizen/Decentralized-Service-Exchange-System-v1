import type { Metadata } from "next";
import { AreaPlaceholder } from "@/components/layout/AreaPlaceholder";

export const metadata: Metadata = {
  title: "Deals",
};

export default function Page() {
  return <AreaPlaceholder areaKey="deals" />;
}
