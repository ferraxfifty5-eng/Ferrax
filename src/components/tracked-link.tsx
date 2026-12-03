"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { trackEvent } from "@/lib/analytics";

type TrackedLinkProps = ComponentProps<typeof Link> & {
  location: string;
  page: string;
};

export function TrackedLink({ location, page, onClick, ...props }: TrackedLinkProps) {
  return (
    <Link
      {...props}
      onClick={(event) => {
        trackEvent("cta_click", { location, page });
        onClick?.(event);
      }}
    />
  );
}
