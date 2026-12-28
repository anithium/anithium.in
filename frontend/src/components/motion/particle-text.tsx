"use client";

import { useEffect, useRef } from "react";

type Particle = {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  size: number;
  alpha: number;
};

const headline = "Engineering what comes next.";
const DURATION = 2800;

export default function ParticleText() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !stage || !context) return;

    let frame = 0;
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let startedAt = 0;
    let hasAssembled = false;
    let disposed = false;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const buildParticles = (initial: boolean) => {
      const stageRect = stage.getBoundingClientRect();
      const hero = stage.closest<HTMLElement>(".hero-section");
      const heroRect = hero?.getBoundingClientRect();
      if (!heroRect) return;
      width = heroRect.width;
      height = heroRect.height;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.6);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.clearRect(0, 0, width, height);

      const mobile = width < 600;
      const fontSize = Math.min(mobile ? 57 : 100, stageRect.width * (mobile ? 0.112 : 0.102));
      const lineHeight = fontSize * 1.02;
      context.font = `800 ${fontSize}px ${getComputedStyle(stage).fontFamily}`;
      context.textBaseline = "alphabetic";

      const words = headline.split(" ");
      const lines: string[] = [];
      let line = "";
      for (const word of words) {
        const candidate = line ? `${line} ${word}` : word;
        if (line && context.measureText(candidate).width > stageRect.width - 12) {
          lines.push(line);
          line = word;
        } else {
          line = candidate;
        }
      }
      if (line) lines.push(line);

      const totalHeight = lines.length * lineHeight;
      const stageLeft = stageRect.left - heroRect.left;
      const stageTop = stageRect.top - heroRect.top;
      const firstBaseline = stageTop + (stageRect.height - totalHeight) / 2 + fontSize * 0.84;
      lines.forEach((text, index) => {
        context.fillText(text, stageLeft, firstBaseline + index * lineHeight);
      });

      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      const targets: { x: number; y: number }[] = [];
      const step = mobile ? 3 : 3;
      for (let y = 0; y < canvas.height; y += step) {
        for (let x = 0; x < canvas.width; x += step) {
          if (pixels[(y * canvas.width + x) * 4 + 3] > 100) {
            targets.push({ x: x / pixelRatio, y: y / pixelRatio });
          }
        }
      }
      context.clearRect(0, 0, width, height);

      particles = targets.map((target, index) => ({
        fromX: initial && !reduceMotion ? Math.random() * width : target.x,
        fromY: initial && !reduceMotion ? Math.random() * height : target.y,
        toX: target.x,
        toY: target.y,
        size: index % 11 === 0 ? 1.65 : 1.3,
        alpha: .94 + Math.random() * .06,
      }));
      if (initial && !reduceMotion) {
        startedAt = performance.now();
        hasAssembled = false;
      } else {
        hasAssembled = true;
      }
    };

    const draw = (now: number) => {
      if (disposed) return;
      context.clearRect(0, 0, width, height);

      const progress = hasAssembled
        ? 1
        : Math.min(1, (now - startedAt) / DURATION);
      const eased = 1 - Math.pow(1 - progress, 4);

      for (const particle of particles) {
        const x = particle.fromX + (particle.toX - particle.fromX) * eased;
        const y = particle.fromY + (particle.toY - particle.fromY) * eased;
        context.fillStyle = `rgba(241,245,249,${particle.alpha})`;
        context.shadowColor = "rgba(205,216,228,.35)";
        context.shadowBlur = progress < 1 ? 1.5 : .8;
        context.beginPath();
        context.arc(x, y, particle.size, 0, Math.PI * 2);
        context.fill();
      }
      context.shadowBlur = 0;

      if (progress >= 1) {
        hasAssembled = true;
        // The animation is a one-time entrance; leave the formed text perfectly still.
        return;
      }
      frame = requestAnimationFrame(draw);
    };

    const initialize = async () => {
      await document.fonts.ready;
      if (disposed) return;
      buildParticles(true);
      frame = requestAnimationFrame(draw);
    };

    const handleResize = () => {
      if (!hasAssembled) return;
      cancelAnimationFrame(frame);
      buildParticles(false);
      frame = requestAnimationFrame(draw);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(stage);
    window.addEventListener("resize", handleResize);

    void initialize();

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <div ref={stageRef} className="particle-text-stage" aria-hidden="true" />
      <div className="particle-text-overlay" aria-hidden="true">
        <canvas ref={canvasRef} />
      </div>
      <h1 className="sr-only">{headline}</h1>
    </>
  );
}
