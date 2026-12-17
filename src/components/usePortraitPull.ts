import { useEffect, useRef } from "react";
import { interactionSpring } from "./interactionSpring";

export function usePortraitPull() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const stage = ref.current;
    if (!stage) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = matchMedia("(max-width: 700px)");
    const tablet = matchMedia("(max-width: 1050px)");
    const spring = interactionSpring((x) =>
      stage.style.setProperty("--pull", x.toFixed(3) + "%"),
    );
    let drag:
      { id: number; x: number; start: number; width: number } | undefined;

    function release(immediate = false) {
      const current = drag;
      drag = undefined;
      stage!.removeAttribute("data-dragging");
      if (current && stage!.hasPointerCapture(current.id))
        stage!.releasePointerCapture(current.id);
      if (immediate) spring.reset();
      else spring.move(0);
    }

    function down(event: PointerEvent) {
      if (
        drag ||
        reduced.matches ||
        event.button !== 0 ||
        !event.isPrimary ||
        !(event.target instanceof Element && event.target.closest(".portrait"))
      )
        return;
      drag = {
        id: event.pointerId,
        x: event.clientX,
        start: spring.x,
        width: stage!.clientWidth,
      };
      stage!.setPointerCapture(event.pointerId);
      stage!.setAttribute("data-dragging", "");
    }

    function move(event: PointerEvent) {
      if (reduced.matches) return;
      if (drag) {
        if (event.pointerId !== drag.id) return;
        const distance = ((drag.x - event.clientX) / drag.width) * 100;
        // An exponential curve adds resistance without exceeding the image edge.
        const limit = narrow.matches ? 10 : tablet.matches ? 10 : 7;
        const travel = narrow.matches ? -distance : distance;
        const remaining = limit - drag.start;
        spring.move(
          travel < 0
            ? Math.max(0, drag.start + travel)
            : drag.start + remaining * (1 - Math.exp(-travel / (limit * 0.78))),
        );
      } else if (event.pointerType === "mouse" && !narrow.matches) {
        const bounds = stage!.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const rest = tablet.matches ? 0.45 : 0.41;
        spring.move(
          event.target instanceof Element && event.target.closest(".portrait")
            ? Math.max(0, (x - rest) * 9.5) + 1
            : 0,
        );
      }
    }

    function end(event: PointerEvent) {
      if (drag?.id === event.pointerId) release();
    }

    const leave = () => {
      if (!drag) release();
    };
    const reset = () => release(true);
    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    stage.addEventListener("pointerdown", down, options);
    stage.addEventListener("pointermove", move, options);
    stage.addEventListener("pointerleave", leave, options);
    stage.addEventListener("pointerup", end, options);
    stage.addEventListener("pointercancel", end, options);
    stage.addEventListener("lostpointercapture", end, options);
    window.addEventListener("blur", reset, options);
    window.addEventListener("scroll", () => release(), { ...options, passive: true });
    document.addEventListener("visibilitychange", reset, options);
    reduced.addEventListener("change", reset, options);
    narrow.addEventListener("change", reset, options);
    tablet.addEventListener("change", reset, options);
    return () => {
      listeners.abort();
      reset();
    };
  }, []);
  return ref;
}
