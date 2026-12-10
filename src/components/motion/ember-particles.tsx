"use client";

import { useEffect, useRef } from "react";

type Spark = { x: number; y: number; vx: number; vy: number; size: number; age: number; life: number; sway: number };

/**
 * Embers drifting up through the hero glow, parting around the pointer. Fills its positioned parent,
 * draws a pre-rendered glow sprite per spark, and runs only while the parent is on screen.
 * Off under reduced motion.
 */
export function EmberParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;

    const canvas = canvasRef.current!;
    const host = canvas.parentElement!;
    const context = canvas.getContext("2d")!;
    const count = window.matchMedia("(max-width: 720px)").matches ? 16 : 34;
    const pointer = { x: -1e4, y: -1e4 };
    const sparks: Spark[] = [];
    let width = 0;
    let height = 0;
    let scale = 1;
    let frame = 0;

    // One soft glowing dot, drawn once and reused for every spark.
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 32;
    const spriteContext = sprite.getContext("2d")!;
    const glow = spriteContext.createRadialGradient(16, 16, 0, 16, 16, 16);
    glow.addColorStop(0, "rgba(255,240,214,1)");
    glow.addColorStop(0.25, "rgba(247,190,110,0.85)");
    glow.addColorStop(1, "rgba(240,138,58,0)");
    spriteContext.fillStyle = glow;
    spriteContext.fillRect(0, 0, 32, 32);

    // Sparks rise from the glow side (right half), so they read as coming off the ember light.
    const reset = (spark: Spark, anywhere: boolean) => {
      spark.x = width * (0.35 + Math.random() * 0.65);
      spark.y = anywhere ? Math.random() * height : height + 8;
      spark.vx = (Math.random() - 0.5) * 0.2;
      spark.vy = -(0.25 + Math.random() * 0.6);
      spark.size = 5 + Math.random() * 11;
      spark.age = 0;
      spark.life = 260 + Math.random() * 380;
      spark.sway = Math.random() * Math.PI * 2;
      return spark;
    };

    const resize = () => {
      const box = host.getBoundingClientRect();
      scale = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      height = box.height;
      canvas.width = width * scale;
      canvas.height = height * scale;
    };

    const tick = () => {
      context.setTransform(scale, 0, 0, scale, 0, 0);
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = "lighter";
      for (const spark of sparks) {
        // Part around the pointer: a gentle push that fades with distance.
        const dx = spark.x - pointer.x;
        const dy = spark.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 130 && distance > 0.1) {
          const push = (1 - distance / 130) * 0.35;
          spark.vx += (dx / distance) * push;
          spark.vy += (dy / distance) * push * 0.5;
        }
        spark.vx *= 0.97;
        spark.vy = spark.vy * 0.98 - 0.006;
        spark.x += spark.vx + Math.sin(spark.age * 0.03 + spark.sway) * 0.25;
        spark.y += spark.vy;
        spark.age++;
        if (spark.age > spark.life || spark.y < -12) reset(spark, false);
        const fadeIn = Math.min(1, spark.age / 40);
        const fadeOut = Math.min(1, (spark.life - spark.age) / 90);
        context.globalAlpha = 0.9 * fadeIn * fadeOut;
        context.drawImage(sprite, spark.x - spark.size / 2, spark.y - spark.size / 2, spark.size, spark.size);
      }
      context.globalAlpha = 1;
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const onMove = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
    };
    const onLeave = () => {
      pointer.x = pointer.y = -1e4;
    };

    resize();
    for (let i = 0; i < count; i++) sparks.push(reset({} as Spark, true));
    const visibility = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    visibility.observe(host);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    return () => {
      stop();
      visibility.disconnect();
      resizeObserver.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-embers" aria-hidden="true" />;
}
