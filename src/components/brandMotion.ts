type Point = { x: number; y: number };

const eyes = ["nomi-eye-1", "nomi-eye-2", "minerva-eye-1", "minerva-eye-2"];
const between = (min: number, max: number) => min + Math.random() * (max - min);
const resting = { x: 8, y: -8 };

export function animateBrand(svg: SVGSVGElement, prefix: string) {
  const elements = eyes.map((id) => {
    const group = svg.querySelector<SVGGElement>("#" + prefix + id)!;
    const pupil = group.querySelector("circle")!;
    const eye = group.querySelector("ellipse")!;
    return {
      group,
      pupil,
      cx: eye.cx.baseVal.value,
      cy: eye.cy.baseVal.value,
      position: { ...resting },
    };
  });
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  const timeouts = new Set<number>();
  const blinks = new Set<Animation>();
  let pointer: Point | undefined;
  let glance: number | undefined;
  let frame = 0;
  let previousTime = 0;

  function later(action: () => void, delay: number) {
    const id = window.setTimeout(() => {
      timeouts.delete(id);
      action();
    }, delay);
    timeouts.add(id);
  }

  function blink(cat: number) {
    later(
      () => {
        const duration = between(140, 220);
        for (const { group } of elements.slice(cat * 2, cat * 2 + 2)) {
          const animation = group.animate(
            [
              { transform: "scaleY(1)", offset: 0 },
              { transform: "scaleY(0.08)", offset: 0.43 },
              { transform: "scaleY(1)", offset: 1 },
            ],
            { duration, easing: "ease-in-out" },
          );
          blinks.add(animation);
          animation.onfinish = () => blinks.delete(animation);
        }
        blink(cat);
      },
      between(4000, 9000),
    );
  }

  function update(now: number) {
    frame = 0;
    const dt = previousTime ? Math.min(now - previousTime, 50) : 16;
    previousTime = now;
    const bounds = svg.getBoundingClientRect();
    const distance = pointer
      ? Math.hypot(
          Math.max(bounds.left - pointer.x, 0, pointer.x - bounds.right),
          Math.max(bounds.top - pointer.y, 0, pointer.y - bounds.bottom),
        )
      : Infinity;
    if (distance >= 180) pointer = undefined;
    const matrix = pointer ? svg.getScreenCTM() : null;
    const point =
      pointer && matrix
        ? new DOMPoint(pointer.x, pointer.y).matrixTransform(matrix.inverse())
        : undefined;
    // Keep the edge of the tracking area soft so the default gaze takes over gradually.
    const influence = Math.min(1, (180 - distance) / 55);
    let moving = false;
    elements.forEach(({ pupil, cx, cy, position }, index) => {
      let target = resting;
      if (point) {
        const dx = (point.x - cx) * 0.2;
        const dy = (point.y - cy) * 0.2;
        const limit = Math.max(1, Math.hypot(dx / 9, dy / 15));
        target = {
          x: resting.x + (dx / limit - resting.x) * influence,
          y: resting.y + (dy / limit - resting.y) * influence,
        };
      } else if (glance === Math.floor(index / 2)) {
        target = { x: glance === 0 ? 8.5 : -8.5, y: 1.5 };
      }

      if (target.x === position.x && target.y === position.y) return;
      const unsettled =
        Math.hypot(target.x - position.x, target.y - position.y) > 0.08;
      const weight = unsettled ? 1 - Math.exp(-dt / 75) : 1;
      position.x += (target.x - position.x) * weight;
      position.y += (target.y - position.y) * weight;
      if (position.x === resting.x && position.y === resting.y) {
        pupil.removeAttribute("transform");
      } else {
        pupil.setAttribute(
          "transform",
          `translate(${(position.x - resting.x).toFixed(2)} ${(position.y - resting.y).toFixed(2)})`,
        );
      }
      moving ||= unsettled;
    });
    if (moving) schedule();
    else previousTime = 0;
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  const fine = matchMedia("(any-hover: hover) and (any-pointer: fine)");
  function idleGlance() {
    later(
      () => {
        if (!pointer && fine.matches) {
          glance = Math.random() < 0.5 ? 0 : 1;
          schedule();
          later(
            () => {
              glance = undefined;
              schedule();
            },
            between(340, 570),
          );
        }
        idleGlance();
      },
      between(15000, 27000),
    );
  }

  // Cache the pointer, not SVG geometry. A frame reads current geometry once.
  const forgetPointer = () => {
    pointer = undefined;
    glance = undefined;
    schedule();
  };
  document.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse" || !fine.matches) return;
      pointer = { x: event.clientX, y: event.clientY };
      glance = undefined;
      schedule();
    },
    { ...options, passive: true },
  );
  document.addEventListener(
    "pointerout",
    (event) => {
      if (!event.relatedTarget) forgetPointer();
    },
    options,
  );
  document.addEventListener(
    "pointerdown",
    (event) => {
      if (event.pointerType === "touch") forgetPointer();
    },
    { ...options, passive: true },
  );
  window.addEventListener("scroll", forgetPointer, {
    ...options,
    passive: true,
    capture: true,
  });
  window.addEventListener("blur", forgetPointer, options);
  fine.addEventListener("change", forgetPointer, options);

  blink(0);
  blink(1);
  idleGlance();
  return () => {
    listeners.abort();
    timeouts.forEach((id) => window.clearTimeout(id));
    blinks.forEach((animation) => animation.cancel());
    cancelAnimationFrame(frame);
    elements.forEach(({ pupil }) => pupil.removeAttribute("transform"));
  };
}
