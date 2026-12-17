"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import type { Project } from "@/types/portfolio";
import { ProjectPoster } from "./ProjectArt";
import { interactionSpring } from "./interactionSpring";

export function PosterLink({
  project,
  children,
}: {
  project: Project;
  children: ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const followsPointer = project.id === "numa" || project.id === "bankshift-ai";

  useEffect(() => {
    const link = ref.current;
    if (!link || !followsPointer) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const spring = interactionSpring((x, y) => {
      link.style.setProperty("--motion-x", x.toFixed(3));
      link.style.setProperty("--motion-y", y.toFixed(3));
    });
    function move(event: PointerEvent) {
      if (reduced.matches || event.pointerType !== "mouse") return;
      const bounds = link!.getBoundingClientRect();
      spring.move(
        ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
        ((event.clientY - bounds.top) / bounds.height) * 2 - 1,
      );
    }
    const leave = () => spring.move(0, 0);
    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    link.addEventListener("pointermove", move, options);
    link.addEventListener("pointerleave", leave, options);
    link.addEventListener("pointercancel", leave, options);
    window.addEventListener("blur", spring.reset, options);
    reduced.addEventListener("change", spring.reset, options);
    return () => {
      listeners.abort();
      spring.reset();
    };
  }, [followsPointer]);

  return (
    <Link
      ref={ref}
      className="poster-link"
      aria-label={"Explore " + project.title}
      href={"/work/" + project.slug}
    >
      <ProjectPoster project={project} />
      <span>{children}</span>
    </Link>
  );
}
