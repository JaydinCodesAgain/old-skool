"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { trackEvent } from "@/lib/analytics";

type HomeLinkProps = Omit<ComponentProps<typeof Link>, "href" | "onClick"> & { href: string } & (
  | { sourcePage: string; subsidiaryName?: never; courseEntry?: never }
  | { subsidiaryName: string; sourcePage?: never; courseEntry?: never }
  | { courseEntry: true; sourcePage?: never; subsidiaryName?: never }
);

export function HomeLink({ sourcePage, subsidiaryName, courseEntry, ...props }: HomeLinkProps) {
  return (
    <Link
      {...props}
      prefetch={false}
      onClick={() => {
        if (subsidiaryName) {
          trackEvent("subsidiary_click", { subsidiaryName, sourceSection: "home_snapshot" });
        } else if (courseEntry) {
          trackEvent("course_platform_entry", { sourcePage: "/", trackFilter: "All Tracks" });
        } else if (sourcePage) {
          trackEvent("pathway_card_click", { destination: props.href, sourcePage });
        }
      }}
    />
  );
}