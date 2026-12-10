"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number; t: number };

/** How long each point stays on the ribbon: the trail's length, measured in time. */
const LIFE = 680;
/** Only the ember panels (hero, closing invitation) carry the trail, never reading content. */
const AREA = "[data-trail]";

/** Ember ramp along the ribbon: orange tail (life 0) → amber → white-hot gold head (life 1). */
function ember(life: number) {
  const stops = [
    [240, 138, 58],
    [242, 176, 94],
    [255, 242, 218],
  ];
  const scaled = Math.min(life, 1) * 2;
  const index = Math.min(Math.floor(scaled), 1);
  const mix = scaled - index;
  return stops[index].map((channel, k) => Math.round(channel + (stops[index + 1][k] - channel) * mix)).join(",");
}

/**
 * A shining ember ribbon that follows the mouse across [data-trail] areas. A wide soft halo and a thin
 * bright core are drawn with additive blending, so overlaps glow. Draws only while a trail exists.
 * Mouse pointers with motion allowed only.
 */
export function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    const canvas = canvasRef.current!;
    const context = canvas.getContext("2d")!;
    const points: Point[] = [];
    let frame = 0;
    let scale = 1;

    const resize = () => {
      scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * scale;
      canvas.height = window.innerHeight * scale;
    };

    const draw = (now: number) => {
      while (points.length && now - points[0].t > LIFE) points.shift();
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      if (points.length < 2) {
        frame = 0;
        return;
      }
      context.setTransform(scale, 0, 0, scale, 0, 0);
      context.lineCap = "round";
      context.lineJoin = "round";
      const head = points[points.length - 1];
      const glow = Math.max(0, 1 - (now - head.t) / LIFE);

      // Halo: one continuous stroke (no overlapping caps, so no beads), fading from tail to head, added on top.
      const halo = context.createLinearGradient(points[0].x, points[0].y, head.x, head.y);
      halo.addColorStop(0, "rgba(240,138,58,0)");
      halo.addColorStop(1, `rgba(240,138,58,${0.2 * glow})`);
      context.beginPath();
      context.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        const previous = points[i - 1];
        context.quadraticCurveTo(previous.x, previous.y, (previous.x + points[i].x) / 2, (previous.y + points[i].y) / 2);
      }
      context.lineTo(head.x, head.y);
      context.globalCompositeOperation = "lighter";
      context.strokeStyle = halo;
      for (const width of [22, 10]) {
        context.lineWidth = width;
        context.stroke();
      }

      // Core: quadratic curves through midpoints keep fast strokes smooth; each piece tapers and fades on its own.
      context.globalCompositeOperation = "source-over";
      for (let i = 1; i < points.length; i++) {
        const previous = points[i - 1];
        const current = points[i];
        const before = points[i - 2] ?? previous;
        const life = Math.max(0, 1 - (now - current.t) / LIFE);
        context.beginPath();
        context.moveTo((before.x + previous.x) / 2, (before.y + previous.y) / 2);
        context.quadraticCurveTo(previous.x, previous.y, (previous.x + current.x) / 2, (previous.y + current.y) / 2);
        context.strokeStyle = `rgba(${ember(life)},${Math.min(1, life * 1.3)})`;
        context.lineWidth = 0.8 + life * 4.2;
        context.stroke();
      }

      // A spark at the head that fades once the mouse rests.
      const spark = context.createRadialGradient(head.x, head.y, 0, head.x, head.y, 22);
      spark.addColorStop(0, `rgba(255,246,228,${glow})`);
      spark.addColorStop(0.3, `rgba(242,176,94,${0.55 * glow})`);
      spark.addColorStop(1, "rgba(240,138,58,0)");
      context.globalCompositeOperation = "lighter";
      context.fillStyle = spark;
      context.beginPath();
      context.arc(head.x, head.y, 22, 0, Math.PI * 2);
      context.fill();

      frame = requestAnimationFrame(draw);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (!(event.target as Element | null)?.closest?.(AREA)) return;
      points.push({ x: event.clientX, y: event.clientY, t: performance.now() });
      if (!frame) frame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="cursor-trail" aria-hidden="true" />;
}
