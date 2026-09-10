"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type HomeLinkProps = {
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
};

export function HomeLink({ children, className, "aria-label": ariaLabel }: HomeLinkProps) {
  const pathname = usePathname();

  return (
    <Link
      className={className}
      href="/"
      aria-label={ariaLabel}
      onClick={(event) => {
        if (pathname !== "/") return;

        event.preventDefault();
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        window.history.replaceState(window.history.state, "", "/");
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      }}
    >
      {children}
    </Link>
  );
}
