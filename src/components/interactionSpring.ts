export function interactionSpring(write: (x: number, y: number) => void) {
  let x = 0,
    y = 0,
    vx = 0,
    vy = 0;
  let targetX = 0,
    targetY = 0;
  let frame = 0,
    last = 0;
  function tick(now: number) {
    const dt = last ? Math.min((now - last) / 1000, 0.02) : 1 / 60;
    last = now;
    vx += ((targetX - x) * 460 - vx * 38) * dt;
    vy += ((targetY - y) * 460 - vy * 38) * dt;
    x += vx * dt;
    y += vy * dt;
    if (
      Math.abs(x - targetX) +
        Math.abs(y - targetY) +
        Math.abs(vx) +
        Math.abs(vy) <
      0.015
    ) {
      x = targetX;
      y = targetY;
      vx = vy = frame = last = 0;
    } else {
      frame = requestAnimationFrame(tick);
    }
    write(x, y);
  }
  return {
    get x() {
      return x;
    },
    move(nextX: number, nextY = 0) {
      if (targetX === nextX && targetY === nextY) return;
      targetX = nextX;
      targetY = nextY;
      if (!frame) frame = requestAnimationFrame(tick);
    },
    reset() {
      cancelAnimationFrame(frame);
      x = y = vx = vy = frame = last = targetX = targetY = 0;
      write(0, 0);
    },
  };
}
