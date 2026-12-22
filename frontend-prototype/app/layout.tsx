import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "SkillX",
    template: "%s · SkillX",
  },
  description:
    "SkillX frontend prototype. Mock data only. No API calls, signatures, or transactions.",
  applicationName: "SkillX Prototype",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
