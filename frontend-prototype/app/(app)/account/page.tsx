import type { Metadata } from "next";
import { AreaPlaceholder } from "@/components/layout/AreaPlaceholder";

export const metadata: Metadata = {
  title: "Account",
};

export default function Page() {
  return <AreaPlaceholder areaKey="account" />;
}
