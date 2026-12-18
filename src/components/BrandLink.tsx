"use client";

import { useEffect, useId, useMemo, useRef } from "react";
import { animateBrand } from "./brandMotion";

export function BrandLink({
  svg,
  creative,
}: {
  svg: string;
  creative: boolean;
}) {
  const link = useRef<HTMLAnchorElement>(null);
  const mark = useRef<HTMLSpanElement>(null);
  const tooltip = useRef<HTMLSpanElement>(null);
  const id = useId();
  const prefix = "cats-" + id.replace(/[^\w-]/g, "") + "-";
  const tipId = prefix + "story";
  // This markup comes only from the checked-in brand asset. Preserve its geometry.
  const markup = useMemo(
    () =>
      svg
        .replace(
          /\bid="([^"]+)"/g,
          (_, name: string) => `id="${prefix}${name}"`,
        )
        .replace(
          /url\(#([^)]+)\)/g,
          (_, name: string) => `url(#${prefix}${name})`,
        ),
    [svg, prefix],
  );

  useEffect(() => {
    const artwork = mark.current?.querySelector("svg");
    if (!creative || !artwork) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;

    function sync() {
      if (document.hidden || reduced.matches) {
        stop?.();
        stop = undefined;
      } else {
        stop ??= animateBrand(artwork!, prefix);
      }
    }

    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      stop?.();
    };
  }, [creative, prefix]);

  useEffect(() => {
    const anchor = link.current;
    const story = tooltip.current;
    if (!creative || !anchor || !story) return;
    let timer = 0;
    const hide = () => {
      window.clearTimeout(timer);
      story.hidden = true;
    };
    const show = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        story.hidden = false;
      }, 900);
    };
    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    anchor.addEventListener(
      "pointerenter",
      (event) => {
        if (event.pointerType === "mouse") show();
      },
      options,
    );
    anchor.addEventListener("pointerleave", hide, options);
    anchor.addEventListener(
      "focus",
      () => {
        if (anchor.matches(":focus-visible")) show();
      },
      options,
    );
    anchor.addEventListener("blur", hide, options);
    document.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "Escape") hide();
      },
      options,
    );
    document.addEventListener("visibilitychange", hide, options);
    return () => {
      listeners.abort();
      hide();
    };
  }, [creative]);

  return (
    <a
      ref={link}
      className="brand"
      href="#top"
      aria-label="ankarali.dev"
      aria-describedby={creative ? tipId : undefined}
    >
      <span
        ref={mark}
        className="brand-mark"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: markup }}
      />
      ankarali.dev
      {creative && (
        <span
          ref={tooltip}
          className="brand-tooltip"
          id={tipId}
          role="tooltip"
          hidden
        >
          <strong>Meet Nomi &amp; Minerva.</strong>
          <em>Home is where curiosity lives.</em>
        </span>
      )}
    </a>
  );
}
