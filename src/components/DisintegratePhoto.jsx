import { useEffect, useRef } from 'react';
import { prefersReduced } from '../lib/motion';

const GAP = 4;          // size of each particle in px
const OVER_X = 0.9;     // canvas extends past the photo (so dust can fly outside the box)
const OVER_TOP = 0.35;

export default function DisintegratePhoto({ src, fallback, play = true }) {
  const box = useRef(null);
  const canvasRef = useRef(null);
  const playRef = useRef(play);
  const t0 = useRef(0);

  // start the assembly shortly after the preloader finishes
  useEffect(() => {
    playRef.current = play;
    if (play && !t0.current) t0.current = performance.now() + 500;
  }, [play]);

  useEffect(() => {
    const wrap = box.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const img = new Image();

    let parts = [];
    let off = null;
    let W = 0, H = 0, iw = 0, ih = 0, ox = 0, oy = 0, dpr = 1, bs = GAP;
    let raf = 0, cur = 0, cleared = false, resizeT, triedFallback = false;

    // 1. cut the photo into small square blocks (each block = one particle)
    function build() {
      const r = wrap.getBoundingClientRect();
      if (!r.width || !img.width) return;

      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = r.width;
      H = r.height;
      const scale = Math.min(W / img.width, H / img.height);
      iw = Math.round(img.width * scale);
      ih = Math.round(img.height * scale);

      const padX = Math.round(W * OVER_X);
      const padTop = Math.round(H * OVER_TOP);
      canvas.style.left = -padX + 'px';
      canvas.style.top = -padTop + 'px';
      canvas.style.width = W + padX * 2 + 'px';
      canvas.style.height = H + padTop + 'px';
      canvas.width = Math.round((W + padX * 2) * dpr);
      canvas.height = Math.round((H + padTop) * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ox = Math.round(padX + (W - iw) / 2);
      oy = Math.round(padTop + (H - ih));

      // offscreen copy of the photo, with a soft fade at the bottom baked in
      off = document.createElement('canvas');
      off.width = Math.round(iw * dpr);
      off.height = Math.round(ih * dpr);
      const o = off.getContext('2d', { willReadFrequently: true });
      o.drawImage(img, 0, 0, off.width, off.height);
      o.globalCompositeOperation = 'destination-in';
      const g = o.createLinearGradient(0, 0, 0, off.height);
      g.addColorStop(0, '#000');
      g.addColorStop(0.82, '#000');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      o.fillStyle = g;
      o.fillRect(0, 0, off.width, off.height);
      const data = o.getImageData(0, 0, off.width, off.height).data;

      bs = Math.max(1, Math.round(GAP * dpr));
      parts = [];
      for (let y = 0; y < ih; y += GAP) {
        for (let x = 0; x < iw; x += GAP) {
          const sx = Math.round(x * dpr);
          const sy = Math.round(y * dpr);
          const cx = Math.min(off.width - 1, sx + (bs >> 1));
          const cy = Math.min(off.height - 1, sy + (bs >> 1));
          if (data[(cy * off.width + cx) * 4 + 3] < 40) continue; // skip empty background

          const a = Math.random() * Math.PI * 2;
          const s = 0.4 + Math.random();
          parts.push({
            x: ox + x, y: oy + y, sx, sy,
            // blown away: mostly up and to the right, like dust
            dx: Math.cos(a) * s * 240 + 140,
            dy: Math.sin(a) * s * 220 - 150,
            start: (1 - y / ih) * 0.35 + Math.random() * 0.25,   // body crumbles first, head last
            // flying in from far away on load
            ex: (Math.random() - 0.5) * W * 2.4,
            ey: -H * 0.3 - Math.random() * H * 0.9,
            delay: (y / ih) * 0.5 + Math.random() * 0.35,
          });
        }
      }
    }

    // 2. every frame: scroll -> how far the photo has crumbled
    function frame(now) {
      raf = requestAnimationFrame(frame);
      if (!off || !playRef.current || !t0.current) return;

      const target = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.75)));
      cur += (target - cur) * 0.12;
      const e = prefersReduced ? 1 : Math.min(1, Math.max(0, (now - t0.current) / 2600));

      const w = canvas.width / dpr;
      const h = canvas.height / dpr;

      // fully gone: nothing to draw
      if (cur > 0.998 && target >= 1) {
        if (!cleared) { ctx.clearRect(0, 0, w, h); cleared = true; }
        return;
      }
      cleared = false;
      ctx.clearRect(0, 0, w, h);

      // at rest: one cheap draw of the whole photo
      if (e >= 1 && cur < 0.002) {
        ctx.globalAlpha = 1;
        ctx.drawImage(off, ox, oy, iw, ih);
        return;
      }

      // moving: draw every particle
      for (let i = 0; i < parts.length; i++) {
        const q = parts[i];

        const ep = Math.min(1, Math.max(0, (e - q.delay * 0.5) / 0.5));       // entrance progress
        const ease = 1 - Math.pow(1 - ep, 3);
        const sp = Math.min(1, Math.max(0, (cur - q.start) / 0.45));          // crumble progress

        const alpha = Math.min(1, ep * 3) * (1 - sp);
        if (alpha <= 0.01) continue;

        const size = GAP * (1 - sp * 0.5);
        const x = q.x + q.ex * (1 - ease) + q.dx * sp;
        const y = q.y + q.ey * (1 - ease) + q.dy * sp;

        ctx.globalAlpha = alpha;
        ctx.drawImage(off, q.sx, q.sy, bs, bs, x, y, size, size);
      }
      ctx.globalAlpha = 1;
    }

    img.onload = () => { build(); raf = requestAnimationFrame(frame); };
    img.onerror = () => {
      if (fallback && !triedFallback) { triedFallback = true; img.src = fallback; }
    };
    img.src = src;

    const ro = new ResizeObserver(() => {
      clearTimeout(resizeT);
      resizeT = setTimeout(build, 150);
    });
    ro.observe(wrap);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      clearTimeout(resizeT);
    };
  }, [src, fallback]);

  return (
    <div className="dp" ref={box}>
      <canvas ref={canvasRef} className="dp-canvas" />
    </div>
  );
}