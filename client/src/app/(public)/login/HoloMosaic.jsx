"use client";

import React, { useEffect, useRef } from "react";

export default function HoloMosaic({ tileSize = 52, gap = 2, className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let activeTileSize = tileSize;
    let tiles = [];

    // 🟢 Read :root Brand Theme Colors (with exact fallbacks)
    const parseColor = (value, fallback) => {
      const str = (value || "").trim() || fallback;
      if (str.startsWith("#")) {
        let hex = str.slice(1);
        if (hex.length === 3) {
          hex = hex
            .split("")
            .map((ch) => ch + ch)
            .join("");
        }
        const num = parseInt(hex, 16);
        if (!Number.isNaN(num)) {
          return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
        }
      }
      const rgbMatch = str.match(/\d+/g);
      if (rgbMatch && rgbMatch.length >= 3) {
        return [Number(rgbMatch[0]), Number(rgbMatch[1]), Number(rgbMatch[2])];
      }
      return parseColor(fallback, "#00d2ff");
    };

    const rootStyles = getComputedStyle(document.documentElement);
    const bgHex =
      rootStyles.getPropertyValue("--background").trim() || "#090d16";
    const surfaceHex =
      rootStyles.getPropertyValue("--surface").trim() || "#121826";

    const primaryRgb = parseColor(
      rootStyles.getPropertyValue("--primary"),
      "#00d2ff",
    ); // Electric Cyan
    const accentRgb = parseColor(
      rootStyles.getPropertyValue("--accent"),
      "#d946ef",
    ); // Cyber Magenta
    const secondaryRgb = parseColor(
      rootStyles.getPropertyValue("--secondary"),
      "#ff9f1c",
    ); // Gear Orange

    const lerpRgb = (a, b, t) => [
      Math.round(a[0] + (b[0] - a[0]) * t),
      Math.round(a[1] + (b[1] - a[1]) * t),
      Math.round(a[2] + (b[2] - a[2]) * t),
    ];

    // Smoothly cycle: Electric Cyan -> Cyber Magenta -> Gear Orange -> Electric Cyan
    const getBrandHoloColor = (phase, alpha) => {
      const p = ((phase % 1) + 1) % 1;
      let rgb;
      if (p < 0.4) {
        rgb = lerpRgb(primaryRgb, accentRgb, p / 0.4);
      } else if (p < 0.75) {
        rgb = lerpRgb(accentRgb, secondaryRgb, (p - 0.4) / 0.35);
      } else {
        rgb = lerpRgb(secondaryRgb, primaryRgb, (p - 0.75) / 0.25);
      }
      return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
    };

    const pointer = {
      x: -9999,
      y: -9999,
      targetX: 0.5,
      targetY: 0.5,
      smoothX: 0.5,
      smoothY: 0.5,
      active: false,
    };

    const waves = [];
    const startTime = performance.now();

    const hash = (x, y) => {
      const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
      return n - Math.floor(n);
    };

    const buildGrid = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      // Smaller crisp tiles on mobile screens
      activeTileSize = width < 640 ? Math.min(38, tileSize) : tileSize;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const step = activeTileSize + gap;
      cols = Math.ceil(width / step) + 1;
      rows = Math.ceil(height / step) + 1;

      tiles = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          tiles.push({
            c,
            r,
            x: c * step,
            y: r * step,
            cx: c * step + activeTileSize / 2,
            cy: r * step + activeTileSize / 2,
            introDelay: (c + r) * 0.028,
            tiltSeed: hash(c, r),
            glitter: [
              {
                gx: 0.18 + hash(c + 1, r) * 0.64,
                gy: 0.18 + hash(c, r + 1) * 0.64,
                phase: hash(c + 3, r + 7) * Math.PI * 2,
              },
              {
                gx: 0.18 + hash(c + 5, r + 2) * 0.64,
                gy: 0.18 + hash(c + 2, r + 9) * 0.64,
                phase: hash(c + 8, r + 4) * Math.PI * 2,
              },
            ],
          });
        }
      }
    };

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.targetX = Math.max(0, Math.min(1, pointer.x / (width || 1)));
      pointer.targetY = Math.max(0, Math.min(1, pointer.y / (height || 1)));
      pointer.active = true;
    };

    const handlePointerDown = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && y >= 0 && x <= width && y <= height) {
        waves.push({ x, y, time: performance.now() });
        if (waves.length > 5) waves.shift();
      }
    };

    const render = (now) => {
      const elapsed = (now - startTime) / 1000;

      // Smooth pointer / ambient drift when idle
      const idleX = 0.5 + Math.cos(elapsed * 0.45) * 0.28;
      const idleY = 0.5 + Math.sin(elapsed * 0.35) * 0.25;
      const destX = pointer.active ? pointer.targetX : idleX;
      const destY = pointer.active ? pointer.targetY : idleY;

      pointer.smoothX += (destX - pointer.smoothX) * 0.06;
      pointer.smoothY += (destY - pointer.smoothY) * 0.06;

      // Midnight Black (--background) base
      ctx.fillStyle = bgHex;
      ctx.fillRect(0, 0, width, height);

      // Prune finished click waves
      for (let i = waves.length - 1; i >= 0; i--) {
        if ((now - waves[i].time) / 1000 > 1.8) {
          waves.splice(i, 1);
        }
      }

      const lightX = pointer.smoothX * width;
      const lightY = pointer.smoothY * height;
      const lightRadius = width < 640 ? 320 : 480;

      for (let i = 0; i < tiles.length; i++) {
        const tile = tiles[i];

        // 1. Flip-in intro animation
        const introT = Math.max(
          0,
          Math.min(1, (elapsed - tile.introDelay) / 0.55),
        );
        if (introT <= 0) continue;
        const easeIntro = 1 - Math.pow(1 - introT, 3);
        const flipScaleX = Math.max(0.05, Math.sin(easeIntro * Math.PI * 0.5));

        // 2. Sweeping holographic light proximity
        const dx = tile.cx - lightX;
        const dy = tile.cy - lightY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const proximity = Math.max(0, 1 - dist / lightRadius);

        // 3. Click waves
        let waveBoost = 0;
        let waveFlip = 1;
        for (let w = 0; w < waves.length; w++) {
          const wave = waves[w];
          const age = (now - wave.time) / 1000;
          const waveRadius = age * 520;
          const wdx = tile.cx - wave.x;
          const wdy = tile.cy - wave.y;
          const wDist = Math.sqrt(wdx * wdx + wdy * wdy);
          const ringDiff = Math.abs(wDist - waveRadius);

          if (ringDiff < 95) {
            const strength = (1 - ringDiff / 95) * Math.max(0, 1 - age / 1.8);
            waveBoost += strength;
            waveFlip = Math.min(waveFlip, 1 - strength * 0.35);
          }
        }

        // 4. Brand Holo Phase (Cyan -> Magenta -> Orange)
        const wavePhase =
          tile.cx * 0.00075 +
          tile.cy * 0.00095 +
          elapsed * 0.11 +
          pointer.smoothX * 0.35 +
          pointer.smoothY * 0.25 +
          tile.tiltSeed * 0.12 +
          waveBoost * 0.35;

        const intensity = Math.min(
          1,
          0.14 + proximity * 0.62 + waveBoost * 0.78,
        );

        const drawW = activeTileSize * flipScaleX * waveFlip;
        const drawH = activeTileSize * (0.92 + easeIntro * 0.08);
        const drawX = tile.cx - drawW / 2;
        const drawY = tile.cy - drawH / 2;

        // Tech Navy (--surface) tile base
        ctx.fillStyle = surfaceHex;
        ctx.fillRect(drawX, drawY, drawW, drawH);

        // Brand holographic gradient split across the tile
        const grad = ctx.createLinearGradient(
          drawX,
          drawY,
          drawX + drawW,
          drawY + drawH,
        );
        const alpha = (0.08 + intensity * 0.42) * easeIntro;
        grad.addColorStop(0, getBrandHoloColor(wavePhase, alpha));
        grad.addColorStop(
          0.5,
          getBrandHoloColor(wavePhase + 0.16, alpha * 0.85),
        );
        grad.addColorStop(1, getBrandHoloColor(wavePhase + 0.32, alpha));

        ctx.fillStyle = grad;
        ctx.fillRect(drawX, drawY, drawW, drawH);

        // Specular neon bevel border
        ctx.strokeStyle = getBrandHoloColor(
          wavePhase + 0.08,
          (0.1 + intensity * 0.42) * easeIntro,
        );
        ctx.lineWidth = 1;
        ctx.strokeRect(drawX + 0.5, drawY + 0.5, drawW - 1, drawH - 1);

        // 5. Glitter sparkles on illuminated tiles
        if (intensity > 0.26) {
          for (let g = 0; g < tile.glitter.length; g++) {
            const gl = tile.glitter[g];
            const sparkle = Math.pow(
              Math.max(0, Math.sin(elapsed * 4.5 + gl.phase + proximity * 4)),
              6,
            );
            if (sparkle > 0.15) {
              const sx = drawX + gl.gx * drawW;
              const sy = drawY + gl.gy * drawH;
              const sAlpha = sparkle * intensity * easeIntro;
              ctx.fillStyle = `rgba(255, 255, 255, ${sAlpha})`;
              ctx.beginPath();
              ctx.arc(sx, sy, 1.3 + sparkle * 1.1, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    buildGrid();
    animationFrameId = requestAnimationFrame(render);

    const resizeObserver = new ResizeObserver(() => buildGrid());
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    window.addEventListener("resize", buildGrid);
    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      window.removeEventListener("resize", buildGrid);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [tileSize, gap]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        display: "block",
      }}
    />
  );
}
