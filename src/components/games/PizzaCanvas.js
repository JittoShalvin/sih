import React, { useEffect, useRef } from "react";

export default function PizzaCanvas({ size = 280, totalSlices = 8, leftSlices = 3 }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = size + "px";
    canvas.style.height = size + "px";
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawPizza(ctx, size, totalSlices, leftSlices);
  }, [size, totalSlices, leftSlices]);

  return <canvas ref={ref} width={size} height={size} aria-label="Pizza visual" role="img" />;
}

function drawPizza(ctx, size, total, left) {
  ctx.clearRect(0, 0, size, size);
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.42;
  const crustRadius = radius + 10;

  // shadow
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.15)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 6;

  // crust
  ctx.beginPath();
  ctx.arc(cx, cy, crustRadius, 0, Math.PI * 2);
  ctx.fillStyle = "#c6863b";
  ctx.fill();
  ctx.closePath();

  // base
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = "#ffd27f";
  ctx.fill();
  ctx.closePath();

  ctx.restore();

  // slices
  const anglePer = (Math.PI * 2) / total;
  for (let i = 0; i < total; i++) {
    const start = -Math.PI / 2 + i * anglePer;
    const end = start + anglePer;
    const isLeft = i < left;

    // slice wedge with enhanced greying
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, start, end);
    ctx.closePath();
    
    if (isLeft) {
      // Remaining slices - bright and colorful
      ctx.fillStyle = "#ffcc66";
    } else {
      // Eaten slices - greyed out
      ctx.fillStyle = "#888888";
    }
    ctx.fill();

    // Add grey overlay on eaten slices for extra effect
    if (!isLeft) {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, start, end);
      ctx.closePath();
      ctx.fillStyle = "rgba(0, 0, 0, 0.4)"; // Dark overlay
      ctx.fill();
    }

    // pepperoni only on remaining slices
    if (isLeft) {
      drawPepperoniOnSlice(ctx, cx, cy, radius, start, end);
    }

    // slice separators
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + radius * Math.cos(start), cy + radius * Math.sin(start));
    ctx.strokeStyle = "rgba(139,69,19,0.35)";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // outer ring for the cut lines
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(139,69,19,0.35)";
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawPepperoniOnSlice(ctx, cx, cy, r, start, end) {
  const mid = (start + end) / 2;
  const positions = [
    { d: r * 0.6, a: mid },
    { d: r * 0.4, a: mid - 0.25 },
    { d: r * 0.8, a: mid + 0.2 },
  ];
  ctx.fillStyle = "#b22222";
  positions.forEach((p) => {
    const x = cx + p.d * Math.cos(p.a);
    const y = cy + p.d * Math.sin(p.a);
    ctx.beginPath();
    ctx.arc(x, y, r * 0.06, 0, Math.PI * 2);
    ctx.fill();
  });
}
