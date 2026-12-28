"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  tx: number;
  ty: number;
  size: number;
  phase: number;
};

const copy = "Engineering what comes next.";

export default function ParticleText() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let frame = 0;
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let start = performance.now();
    let disposed = false;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const wrapText = (ctx: CanvasRenderingContext2D, text: string, maxWidth: number) => {
      const words = text.split(" ");
      const lines: string[] = [];
      let line = "";
      for (const word of words) {
        const next = line ? line + " " + word : word;
        if (line && ctx.measureText(next).width > maxWidth) {
          lines.push(line);
          line = word;
        } else line = next;
      }
      if (line) lines.push(line);
      return lines;
    };

    const rebuild = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(280, rect.width);
      height = Math.max(150, rect.height);
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.6);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const mobile = width < 600;
      const displayFont = getComputedStyle(canvas).fontFamily;
      const fontSize = Math.min(mobile ? 58 : 94, width * (mobile ? 0.112 : 0.092));
      const lineHeight = fontSize * 1.02;
      context.font = `700 ${fontSize}px ${displayFont}`;
      const lines = wrapText(context, copy, width - (mobile ? 8 : 18));
      const totalHeight = lines.length * lineHeight;
      const top = (height - totalHeight) / 2 + fontSize * 0.82;
      const targets: { x: number; y: number }[] = [];

      lines.forEach((line, index) => {
        const lineWidth = context.measureText(line).width;
        const left = (width - lineWidth) / 2;
        const image = context.getImageData(0, 0, canvas.width, canvas.height);
        context.clearRect(0, 0, width, height);
        context.fillStyle = "#fff";
        context.font = `700 ${fontSize}px "Space Grotesk", Arial, sans-serif`;
        context.textBaseline = "alphabetic";
        context.fillText(line, left, top + index * lineHeight);
        const data = context.getImageData(0, 0, canvas.width, canvas.height).data;
        const step = mobile ? 4 : 4;
        for (let y = 0; y < canvas.height; y += step) {
          for (let x = 0; x < canvas.width; x += step) {
            if (data[(y * canvas.width + x) * 4 + 3] > 110) {
              targets.push({ x: x / pixelRatio, y: y / pixelRatio });
            }
          }
        }
        context.putImageData(image, 0, 0);
      });

      // Add a few ambient points around the letterforms without changing their silhouette.
      particles = targets.map((point, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        tx: point.x,
        ty: point.y,
        size: index % 9 === 0 ? 1.7 : 1.15,
        phase: Math.random() * Math.PI * 2,
      }));
      start = performance.now();
    };

    const resizeObserver = new ResizeObserver(rebuild);
    resizeObserver.observe(canvas);
    rebuild();

    const draw = (now: number) => {
      if (disposed) return;
      context.clearRect(0, 0, width, height);
      const elapsed = reduceMotion ? 5 : ((now - start) / 1000) % 8.8;
      const assemble = Math.min(1, Math.max(0, (elapsed - 1.0) / 1.8));
      const hold = elapsed >= 2.8 && elapsed < 5.8;
      const scatter = elapsed >= 5.8 ? Math.min(1, (elapsed - 5.8) / 1.8) : 0;
      const ease = assemble * assemble * (3 - 2 * assemble);
      const disperse = scatter * scatter * (3 - 2 * scatter);

      for (const particle of particles) {
        const driftX = Math.sin(now * 0.00055 + particle.phase) * 3.2;
        const driftY = Math.cos(now * 0.00048 + particle.phase * 1.3) * 2.4;
        const assembledX = particle.x + (particle.tx - particle.x) * ease;
        const assembledY = particle.y + (particle.ty - particle.y) * ease;
        const x = hold || elapsed < 5.8
          ? assembledX + driftX * (1 - ease * 0.92)
          : particle.tx + (particle.x - particle.tx) * disperse + driftX;
        const y = hold || elapsed < 5.8
          ? assembledY + driftY * (1 - ease * 0.92)
          : particle.ty + (particle.y - particle.ty) * disperse + driftY;
        const alpha = elapsed < 1 ? 0.12 : elapsed < 2.8 ? 0.12 + ease * 0.88 : elapsed < 5.8 ? 0.96 : 0.96 - disperse * 0.82;
        context.fillStyle = `rgba(239,243,247,${alpha})`;
        context.shadowColor = "rgba(205,216,228,.48)";
        context.shadowBlur = hold ? 2.5 : 1.2;
        context.beginPath();
        context.arc(x, y, particle.size, 0, Math.PI * 2);
        context.fill();
      }
      context.shadowBlur = 0;
      frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div className="particle-text-stage" aria-label={copy} role="img">
      <h1 className="sr-only">{copy}</h1>
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
