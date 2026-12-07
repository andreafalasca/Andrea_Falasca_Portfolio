import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks";

/**
 * Hero visual: a Möbius ribbon built from square "pixels", projected in 3D on a 2D canvas.
 * No libraries. Pauses off-screen / when the tab is hidden. Adaptive density for small devices.
 */
export default function MobiusCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const small = window.innerWidth < 768;
    const U = small ? 120 : 190;
    const V = small ? 7 : 10;
    const N = U * V;
    const pts = new Float32Array(N * 3);
    const kind = new Uint8Array(N);
    let k = 0;
    for (let i = 0; i < U; i++) {
      const u = (i / U) * Math.PI * 2;
      for (let j = 0; j < V; j++) {
        const v = (j / (V - 1) - 0.5) * 1.35;
        const r = 1 + v * Math.cos(u / 2);
        pts[k * 3] = r * Math.cos(u);
        pts[k * 3 + 1] = r * Math.sin(u);
        pts[k * 3 + 2] = v * Math.sin(u / 2);
        kind[k] = (i + j * 3) % 11 === 0 ? 1 : 0; // a few paper-coloured accents
        k++;
      }
    }

    let w = 0;
    let h = 0;
    let dpr = 1;
    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    let t = 0;
    let raf = 0;
    let visible = true;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      if (reduced || !visible) draw();
    };

    const draw = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const scale = Math.min(canvas.width, canvas.height) * (small ? 0.3 : 0.24);
      const d = 5;
      const ry = t * 0.00035 + mx * 0.7;
      const rx = 0.62 + my * 0.3 + Math.sin(t * 0.0004) * 0.3;
      const cyaw = Math.cos(ry);
      const syaw = Math.sin(ry);
      const cpit = Math.cos(rx);
      const spit = Math.sin(rx);
      const unit = dpr * (small ? 1.6 : 2);

      for (let pass = 0; pass < 2; pass++) {
        ctx.fillStyle = pass === 0 ? "#D6FF3D" : "#ECE8DF";
        for (let i = 0; i < N; i++) {
          if (kind[i] !== pass) continue;
          const x = pts[i * 3];
          const y = pts[i * 3 + 1];
          const z = pts[i * 3 + 2];
          const x1 = x * cyaw + z * syaw;
          const z1 = -x * syaw + z * cyaw;
          const y1 = y * cpit - z1 * spit;
          const z2 = y * spit + z1 * cpit;
          const s = d / (d + z2);
          const size = unit * (0.55 + s * 0.75);
          ctx.globalAlpha = Math.min(1, Math.max(0.12, 0.35 + (s - 0.8) * 1.6));
          ctx.fillRect(cx + x1 * scale * s - size / 2, cy + y1 * scale * s - size / 2, size, size);
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      t = now;
      mx += (tx - mx) * 0.05;
      my += (ty - my) * 0.05;
      draw();
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reduced || raf || !visible || document.hidden) return;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const onPointer = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onVis = () => (document.hidden ? stop() : start());

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      visible ? start() : stop();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", onVis);

    if (reduced) {
      t = 900;
      resize();
    } else {
      window.addEventListener("pointermove", onPointer, { passive: true });
      resize();
      start();
    }

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [reduced]);

  return <canvas ref={ref} className={className} aria-hidden="true" role="presentation" />;
}
