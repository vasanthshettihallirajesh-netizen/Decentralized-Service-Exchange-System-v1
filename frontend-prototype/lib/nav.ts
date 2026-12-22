import type { ComponentType, SVGProps } from "react";
import {
  AccountIcon,
  DealsIcon,
  ExplorerIcon,
  IdentityIcon,
  JuryIcon,
  MessagesIcon,
  StatusIcon,
  StyleguideIcon,
} from "@/components/ui/icons";

export type NavIcon = ComponentType<SVGProps<SVGSVGElement>>;

export interface NavArea {
  key: string;
  label: string;
  href: string;
  description: string;
  Icon: NavIcon;
}

/**
 * The seven SkillX areas. Single source of truth for navigation and page
 * scaffolding; mirrors the existing `skillx-web/src/views/` structure.
 */
export const NAV_AREAS: readonly NavArea[] = [
  {
    key: "account",
    label: "Account",
    href: "/account",
    description: "Derived balances and account totals",
    Icon: AccountIcon,
  },
  {
    key: "deals",
    label: "Deals",
    href: "/deals",
    description: "Deal lifecycle, escrow and deliverables",
    Icon: DealsIcon,
  },
  {
    key: "explorer",
    label: "Explorer",
    href: "/explorer",
    description: "Locally verified ledger entries",
    Icon: ExplorerIcon,
  },
  {
    key: "identity",
    label: "Identity",
    href: "/identity",
    description: "Encrypted vault, key rotation and pseudonym",
    Icon: IdentityIcon,
  },
  {
    key: "jury",
    label: "Jury",
    href: "/jury",
    description: "Open dispute cases and voting",
    Icon: JuryIcon,
  },
  {
    key: "messages",
    label: "Messages",
    href: "/messages",
    description: "End-to-end encrypted mailbox",
    Icon: MessagesIcon,
  },
  {
    key: "status",
    label: "Status",
    href: "/status",
    description: "Relay connection, network policy and privacy",
    Icon: StatusIcon,
  },
];

/** Secondary nav entry, shown in the sidebar footer (dev/review only). */
export const STYLEGUIDE_NAV: NavArea = {
  key: "styleguide",
  label: "Styleguide",
  href: "/styleguide",
  description: "Shared components and design tokens",
  Icon: StyleguideIcon,
};

export function getArea(key: string): NavArea {
  const area = NAV_AREAS.find((a) => a.key === key);
  if (!area) throw new Error(`Unknown area: ${key}`);
  return area;
}
