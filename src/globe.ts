import * as T from "three";
import { LAND, POINTS } from "./land";

/** A globe of dots with a line from Dhaka to every country we work for. It can be turned with a finger or the mouse. */
export function globe(canvas: HTMLCanvasElement, places: readonly { lat: number; lon: number }[], labels: HTMLElement[], still: boolean) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true }); renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(28, 1, 0.1, 20), ball = new T.Group(); camera.position.z = 5.1; scene.add(ball);
  const on = (lat: number, lon: number, r = 1) => { const a = (lat * Math.PI) / 180, b = (lon * Math.PI) / 180; return new T.Vector3(Math.cos(a) * Math.sin(b) * r, Math.sin(a) * r, Math.cos(a) * Math.cos(b) * r); };
  // A white ball, so that the dots on the far side are hidden. Its edge is light blue.
  ball.add(new T.Mesh(new T.SphereGeometry(0.985, 64, 48), new T.ShaderMaterial({
    vertexShader: "varying vec3 n; void main(){ n = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: "varying vec3 n; void main(){ float e = pow(1.0 - max(n.z, 0.0), 2.2); gl_FragColor = vec4(mix(vec3(1.0), vec3(0.62, 0.76, 0.97), e * 0.85), 1.0); }",
  })));
  const bits = Uint8Array.from(atob(LAND), (c) => c.charCodeAt(0)), spots: T.Vector3[] = [];
  for (let i = 0; i < POINTS; i++) if (bits[i >> 3]! & (1 << (i & 7))) { const lat = (Math.asin(1 - (2 * (i + 0.5)) / POINTS) * 180) / Math.PI; spots.push(on(lat, ((i * 137.50776405003785) % 360) - 180)); }
  const land = new T.InstancedMesh(new T.CircleGeometry(0.0095, 8), new T.MeshBasicMaterial({ color: "#6f9fe8" }), spots.length), D = new T.Object3D();
  spots.forEach((v, i) => { D.position.copy(v); D.lookAt(v.x * 2, v.y * 2, v.z * 2); D.updateMatrix(); land.setMatrixAt(i, D.matrix); }); ball.add(land);

  const home = places[0]!, blue = new T.MeshBasicMaterial({ color: "#1d5fd0" }), pin = new T.SphereGeometry(0.022, 16, 12), ring = new T.RingGeometry(0.03, 0.036, 40);
  const pins = places.map((p, i) => { const v = on(p.lat, p.lon), m = new T.Mesh(pin, blue), r = new T.Mesh(ring, new T.MeshBasicMaterial({ color: "#1d5fd0", transparent: true, side: T.DoubleSide })); m.position.copy(v); if (!i) m.scale.setScalar(1.5); r.position.copy(v).multiplyScalar(1.004); r.lookAt(v.clone().multiplyScalar(2)); ball.add(m, r); return { v, r }; });
  const trips = places.slice(1).map((p, i) => {
    const a = on(home.lat, home.lon), b = on(p.lat, p.lon), far = a.angleTo(b), pts = Array.from({ length: 41 }, (_, k) => { const t = k / 40; return a.clone().multiplyScalar(Math.sin((1 - t) * far)).add(b.clone().multiplyScalar(Math.sin(t * far))).divideScalar(Math.sin(far)).multiplyScalar(1 + Math.sin(t * Math.PI) * far * 0.22); });
    const path = new T.CatmullRomCurve3(pts), line = new T.Mesh(new T.TubeGeometry(path, 60, 0.0052, 6), new T.MeshBasicMaterial({ color: "#5b92e6" })), dot = new T.Mesh(new T.SphereGeometry(0.017, 12, 10), blue); ball.add(line, dot); return { path, dot, line, start: i * 0.9, all: line.geometry.index!.count };
  });

  let raf = 0, run = false, t = still ? 9 : 0, before = 0, yaw = 0, pitch = 0, pull = 0, held: number | null = null, lastX = 0; const V = new T.Vector3(), base = -1.16;
  const draw = () => {
    ball.rotation.y = base + yaw + (still ? 0 : Math.sin(t * 0.22) * 0.2); ball.rotation.x = 0.42 + pitch; ball.updateMatrixWorld();
    trips.forEach((r) => { const grow = Math.min(1, Math.max(0, (t - r.start) / 1.4)); r.line.geometry.setDrawRange(0, Math.floor((r.all * (1 - (1 - grow) ** 3)) / 36) * 36); const k = ((t - r.start) * 0.28) % 1.35; r.dot.visible = grow === 1 && k < 1 && k > 0; if (r.dot.visible) r.path.getPoint(k, r.dot.position); });
    pins.forEach((p, i) => { const k = (t * 0.55 + i * 0.3) % 1; p.r.scale.setScalar(1 + k * 1.9); (p.r.material as T.MeshBasicMaterial).opacity = 1 - k; });
    const w = canvas.clientWidth, h = canvas.clientHeight;
    pins.forEach((p, i) => { V.copy(p.v).applyMatrix4(ball.matrixWorld); const front = V.z; V.project(camera); const e = labels[i]!; e.style.transform = `translate(${(((V.x + 1) / 2) * w).toFixed(1)}px, ${(((1 - V.y) / 2) * h).toFixed(1)}px)`; e.style.opacity = String(Math.min(1, Math.max(0, (front - 0.12) * 6))); });
    renderer.render(scene, camera);
  };
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; camera.aspect = w / h; camera.position.z = w < h ? (5.1 * h) / w : 5.1; camera.updateProjectionMatrix(); renderer.setSize(w, h, false); draw(); };
  const frame = (now: number) => { raf = run ? requestAnimationFrame(frame) : 0; const dt = Math.min(0.05, (now - before) / 1000 || 0); before = now; t += dt; yaw += pull * dt; if (held === null) { pull *= 1 - Math.min(1, dt * 3); yaw *= 1 - dt * 0.25; } draw(); };
  const down = (e: PointerEvent) => { held = e.pointerId; lastX = e.clientX; pull = 0; canvas.setPointerCapture(e.pointerId); }, up = () => { held = null; };
  const move = (e: PointerEvent) => { if (held !== e.pointerId) return; const d = (e.clientX - lastX) * 0.006; lastX = e.clientX; yaw += d; pull = d * 40; if (!run) draw(); };
  canvas.addEventListener("pointerdown", down); canvas.addEventListener("pointermove", move); canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
  const watch = new ResizeObserver(size); watch.observe(canvas); size();
  return {
    play(v: boolean) { if (still || v === run) return; run = v; if (v) { before = performance.now(); raf = requestAnimationFrame(frame); } else cancelAnimationFrame(raf); },
    stop() { run = false; cancelAnimationFrame(raf); watch.disconnect(); scene.traverse((o) => { const m = o as T.Mesh; m.geometry?.dispose(); if (m.material) [m.material].flat().forEach((x) => x.dispose()); }); renderer.dispose(); },
  };
}
