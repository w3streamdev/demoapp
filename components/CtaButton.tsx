"use client";

import Link from "next/link";
import { track } from "./Analytics";

export function CtaButton({
  href,
  event,
  props,
  children,
  className = "",
}: {
  href: string;
  event?: string;
  props?: Record<string, unknown>;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      onClick={() => event && track(event, props)}
      className={className}
    >
      {children}
    </Link>
  );
}
