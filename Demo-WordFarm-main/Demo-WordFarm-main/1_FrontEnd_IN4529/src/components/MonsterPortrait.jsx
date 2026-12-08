// ============================================================================
// MonsterPortrait.jsx — Cắt đúng Frame 0 từ spritesheet JSON cho Sổ Quái & Popup
// Khắc phục triệt để lỗi hiển thị nguyên tấm spritesheet thành lưới chấm nhỏ!
// ============================================================================
import React, { useEffect, useRef } from 'react';

const jsonCache = new Map();

async function getFirstFrame(jsonUrl) {
  if (!jsonUrl) return null;
  if (jsonCache.has(jsonUrl)) return jsonCache.get(jsonUrl);
  try {
    const res = await fetch(jsonUrl);
    const data = await res.json();
    const frame = Array.isArray(data?.frames) && data.frames.length > 0 ? data.frames[0].frame : null;
    jsonCache.set(jsonUrl, frame);
    return frame;
  } catch {
    jsonCache.set(jsonUrl, null);
    return null;
  }
}

export default function MonsterPortrait({ monster, size = '3.6rem', style = {} }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!monster?.json || !canvasRef.current) return;
    let cancelled = false;
    const cvs = canvasRef.current;
    const ctx = cvs.getContext('2d');

    Promise.all([
      getFirstFrame(monster.json),
      new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = monster.img;
      }),
    ]).then(([fr, img]) => {
      if (cancelled || !ctx || !img) return;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, cvs.width, cvs.height);
      if (fr && fr.w > 0 && fr.h > 0) {
        const scale = Math.min((cvs.width - 4) / fr.w, (cvs.height - 4) / fr.h);
        const dw = fr.w * scale;
        const dh = fr.h * scale;
        ctx.drawImage(img, fr.x, fr.y, fr.w, fr.h, (cvs.width - dw) / 2, (cvs.height - dh) / 2, dw, dh);
      } else {
        ctx.drawImage(img, 0, 0, cvs.width, cvs.height);
      }
    });

    return () => { cancelled = true; };
  }, [monster?.img, monster?.json]);

  if (!monster) return null;
  if (!monster.json) {
    return (
      <img
        src={monster.img}
        alt={monster.name}
        style={{ width: size, height: size, objectFit: 'contain', imageRendering: 'pixelated', ...style }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      width={64}
      height={64}
      aria-label={monster.name}
      style={{ width: size, height: size, imageRendering: 'pixelated', display: 'block', ...style }}
    />
  );
}
