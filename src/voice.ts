/** A ball of dots that moves with the voice. Plain canvas: about 700 points, nothing to download. */
export function voice(canvas: HTMLCanvasElement, still: boolean) {
  const c = canvas.getContext("2d")!, N = 760, P = Array.from({ length: N }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * r, y, Math.sin(a) * r] as const; });
  const COLORS = { agent: [255, 255, 255], caller: [255, 210, 63], system: [156, 195, 251], quiet: [138, 172, 232] } as Record<string, number[]>;
  let who = "quiet", loud = 0.1, raf = 0, on = false, t = 0, before = 0, col = [...COLORS.quiet!];
  const draw = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight, dpr = Math.min(devicePixelRatio, 2); if (canvas.width !== Math.round(w * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h); const R = Math.min(w, h) * 0.33, a = t * 0.25, ca = Math.cos(a), sa = Math.sin(a);
    for (const [x, y, z] of P) {
      const wave = Math.sin(y * 5 + t * 5.2) * Math.cos(x * 4 - t * 3.1) + 0.6 * Math.sin(z * 7 + t * 7), k = 1 + loud * 0.17 * wave;
      const X = (x * ca + z * sa) * k, Z = (-x * sa + z * ca) * k, near = (Z + 1.3) / 2.6; c.globalAlpha = 0.14 + near * 0.86; c.fillStyle = `rgb(${col[0]! | 0},${col[1]! | 0},${col[2]! | 0})`;
      const s = 0.8 + near * near * 2.3; c.beginPath(); c.arc(w / 2 + X * R * (1 + Z * 0.12), h / 2 + y * k * R * (1 + Z * 0.12), s, 0, 7); c.fill();
    }
    c.globalAlpha = 1;
  };
  const frame = (now: number) => {
    raf = on ? requestAnimationFrame(frame) : 0; const dt = Math.min(0.05, (now - before) / 1000 || 0); before = now; t += dt;
    const talk = who === "agent" || who === "caller", want = talk ? 0.65 + 0.35 * Math.sin(t * 8.3) * Math.sin(t * 3.7) : who === "system" ? 0.25 : 0.12; loud += (want - loud) * dt * 7;
    COLORS[who]!.forEach((v, i) => { col[i]! += (v - col[i]!) * dt * 4; }); draw();
  };
  draw();
  return { speaks(w: string) { who = w; if (still) { col = [...COLORS[w]!]; draw(); } }, play(v: boolean) { if (still || v === on) return; on = v; if (v) { before = performance.now(); raf = requestAnimationFrame(frame); } else cancelAnimationFrame(raf); } };
}
