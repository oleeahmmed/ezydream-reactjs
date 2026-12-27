import * as T from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/** The 3D set of the thumbnails: a laptop and a phone with real pages of the software, and things from that business around them.
    The pictures in public/art are made with it (see README), and the opening of the first page shows it live. */
const C = { blue: "#1d5fd0", deep: "#123f94", sky: "#9cc3fb", white: "#f7f9fc", grey: "#c9d1dc", ink: "#1b2740", orange: "#f28a1c", gold: "#f5b52e", carton: "#d79b5c", tape: "#efcf9f", red: "#e2483d", green: "#2fa866", bread: "#c9782f" };
type M = T.MeshStandardMaterial;
const PI = Math.PI;
const mat = (color: string, rough = 0.5, metal = 0): M => new T.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
const box = (w: number, h: number, d: number, color: string, r = 0.05, rough?: number, metal?: number) => new T.Mesh(new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), mat(color, rough, metal));
const tube = (a: number, b: number, h: number, color: string, rough?: number, metal?: number) => new T.Mesh(new T.CylinderGeometry(a, b, h, 56), mat(color, rough, metal));
const ball = (r: number, color: string, rough?: number) => new T.Mesh(new T.SphereGeometry(r, 48, 32), mat(color, rough));
const ring = (r: number, t: number, color: string, arc = PI * 2, rough?: number, metal?: number) => new T.Mesh(new T.TorusGeometry(r, t, 20, 64, arc), mat(color, rough, metal));
const turned = (points: [number, number][], color: string, rough?: number, metal?: number) => { const m = new T.Mesh(new T.LatheGeometry(points.map(([x, y]) => new T.Vector2(x, y)), 64), mat(color, rough, metal)); m.material.side = T.DoubleSide; return m; };
/** Puts a thing at x, y, z and turns it around y, x and z. */
const at = <O extends T.Object3D>(o: O, x: number, y: number, z: number, ry = 0, rx = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
const all = (...o: T.Object3D[]) => { const g = new T.Group(); g.add(...o); return g; };
const drawn = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) => { const e = document.createElement("canvas"); e.width = w; e.height = h; draw(e.getContext("2d")!); const t = new T.CanvasTexture(e); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
const paper = (w: number, h: number, map: T.Texture) => new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map, roughness: 0.75, transparent: true, side: T.DoubleSide }));
const cut = (shape: T.Shape, depth: number, color: string, bevel = 0.03, rough?: number, metal?: number) => { const g = new T.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 32 }); g.translate(0, 0, -depth / 2); return new T.Mesh(g, mat(color, rough, metal)); };

/* The things */
const carton = (s = 0.7, color = C.carton) => all(at(box(s, s * 0.8, s, color, 0.03, 0.85), 0, s * 0.4, 0), at(box(s * 0.2, s * 0.812, s * 1.01, C.tape, 0.01, 0.6), 0, s * 0.4, 0), at(box(s * 0.26, s * 0.2, 0.012, C.white, 0.005), s * 0.28, s * 0.3, s * 0.505));
const coin = (r = 0.3) => {
  const t = drawn(256, 256, (c) => { c.fillStyle = "#f7c04a"; c.fillRect(0, 0, 256, 256); c.strokeStyle = "#d8921a"; c.lineWidth = 12; c.beginPath(); c.arc(128, 128, 100, 0, 7); c.stroke(); c.fillStyle = "#b8730d"; c.font = "700 150px 'Anek Bangla Variable', sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("৳", 128, 138); });
  const face = new T.MeshStandardMaterial({ map: t, roughness: 0.35, metalness: 0.35 });
  return new T.Mesh(new T.CylinderGeometry(r, r, 0.08, 56), [mat(C.gold, 0.3, 0.55), face, face]);
};
const coins = (n: number, r = 0.3) => all(...Array.from({ length: n }, (_, i) => at(coin(r), Math.sin(i * 7) * 0.02, 0.045 + i * 0.088, Math.cos(i * 5) * 0.02, i)));
const bag = (color = C.orange) => all(at(box(0.8, 0.95, 0.4, color, 0.03, 0.7), 0, 0.475, 0), at(ring(0.17, 0.018, C.white, PI), 0, 0.93, 0.12), at(ring(0.17, 0.018, C.white, PI), 0, 0.93, -0.12), at(box(0.34, 0.34, 0.01, C.white, 0.004), 0, 0.45, 0.202));
const scanner = () => all(at(box(0.36, 0.26, 0.68, C.ink, 0.1, 0.35), 0, 0.98, 0.06, 0, 0.12), at(box(0.3, 0.17, 0.03, C.red, 0.01, 0.2), 0, 0.94, 0.405, 0, 0.12), at(box(0.2, 0.78, 0.25, C.ink, 0.09, 0.45), 0, 0.5, -0.12, 0, -0.18), at(box(0.09, 0.14, 0.07, C.orange, 0.03), 0, 0.72, 0.06), at(tube(0.27, 0.32, 0.09, C.grey, 0.4), 0, 0.05, -0.18));
const receipt = () => paper(0.62, 1.16, drawn(300, 560, (c) => {
  c.fillStyle = "#fff"; c.fillRect(0, 0, 300, 545); for (let x = 0; x < 300; x += 20) { c.beginPath(); c.moveTo(x, 544); c.lineTo(x + 10, 560); c.lineTo(x + 20, 544); c.fill(); }
  c.fillStyle = "#1d5fd0"; c.fillRect(90, 36, 120, 20); c.fillStyle = "#9aa6b8"; for (let i = 0; i < 7; i++) { c.fillRect(30, 100 + i * 38, 120 + ((i * 37) % 60), 10); c.fillRect(220, 100 + i * 38, 50, 10); }
  c.fillStyle = "#1b2740"; c.fillRect(30, 390, 90, 18); c.fillRect(190, 390, 80, 18); for (let i = 0; i < 40; i++) if ((i * 7) % 3) c.fillRect(50 + i * 5, 440, (i % 3) + 1.5, 70);
}));
const calculator = () => { const g = all(box(0.8, 1.12, 0.12, C.ink, 0.07, 0.4), at(box(0.64, 0.24, 0.02, "#cfe6d8", 0.01), 0, 0.36, 0.065)); for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) g.add(at(box(0.12, 0.11, 0.05, k === 3 ? C.orange : r === 3 && k === 0 ? C.red : C.white, 0.025), -0.24 + k * 0.16, 0.12 - r * 0.17, 0.07)); return g; };
const gear = (r = 0.5, teeth = 10, color = C.blue) => { const s = new T.Shape(), n = teeth * 4; for (let i = 0; i <= n; i++) { const a = (i / n) * PI * 2, q = i % 4 < 2 ? r : r * 0.78; if (i) s.lineTo(Math.cos(a) * q, Math.sin(a) * q); else s.moveTo(q, 0); } const hole = new T.Path(); hole.absarc(0, 0, r * 0.32, 0, PI * 2, true); s.holes.push(hole); return cut(s, 0.16, color, 0.025, 0.35, 0.25); };
const factory = () => {
  const s = new T.Shape(); s.moveTo(-0.75, 0); for (const [x, y] of [[-0.75, 0.85], [-0.25, 0.55], [-0.25, 0.85], [0.25, 0.55], [0.25, 0.85], [0.75, 0.55], [0.75, 0], [-0.75, 0]] as const) s.lineTo(x, y);
  return all(cut(s, 0.7, C.white, 0.02), at(tube(0.09, 0.12, 0.8, C.orange), -0.6, 1.05, -0.1), at(tube(0.095, 0.095, 0.1, C.white), -0.6, 1.3, -0.1), at(box(0.3, 0.34, 0.05, C.blue, 0.01), 0.42, 0.18, 0.38), ...[0, 1, 2].map((i) => at(box(0.18, 0.16, 0.04, C.sky, 0.01), -0.55 + i * 0.28, 0.3, 0.38)));
};
const cloche = () => all(at(tube(0.78, 0.68, 0.06, C.white, 0.25), 0, 0.05, 0), at(turned([[0.6, 0], [0.6, 0.04], [0.57, 0.2], [0.45, 0.4], [0.24, 0.53], [0, 0.57]], "#dfe6ef", 0.16, 0.85), 0, 0.08, 0), at(ball(0.07, C.orange, 0.3), 0, 0.71, 0));
const cup = () => all(at(tube(0.42, 0.34, 0.04, C.white, 0.25), 0, 0.03, 0), at(turned([[0, 0], [0.16, 0], [0.24, 0.12], [0.28, 0.36], [0.26, 0.36], [0.22, 0.13], [0, 0.03]], C.blue, 0.25), 0, 0.05, 0), at(tube(0.255, 0.255, 0.01, "#6a3d1c", 0.2), 0, 0.37, 0), at(ring(0.1, 0.028, C.blue, PI * 1.2, 0.25), 0.3, 0.25, 0, 0, 0, -1.9));
const bell = () => all(at(tube(0.46, 0.5, 0.1, C.ink, 0.4), 0, 0.05, 0), at(turned([[0.42, 0], [0.42, 0.04], [0.38, 0.2], [0.26, 0.34], [0.1, 0.4], [0, 0.41]], C.gold, 0.2, 0.75), 0, 0.1, 0), at(tube(0.05, 0.05, 0.1, C.gold, 0.2, 0.7), 0, 0.55, 0));
const key = () => {
  const t = drawn(256, 360, (c) => { c.fillStyle = "#fff"; c.font = "700 130px 'IBM Plex Sans Variable', sans-serif"; c.textAlign = "center"; c.fillText("204", 128, 235); });
  return all(box(0.5, 0.72, 0.08, C.blue, 0.08, 0.35), at(paper(0.46, 0.65, t), 0, 0, 0.045), at(ring(0.13, 0.02, C.gold, undefined, 0.25, 0.7), 0, 0.45, 0), at(tube(0.03, 0.03, 0.6, C.gold, 0.25, 0.7), 0.3, 0.3, 0.02, 0, 0, 0.5), at(ring(0.1, 0.03, C.gold, undefined, 0.25, 0.7), 0.13, 0.6, 0.02), at(box(0.16, 0.06, 0.04, C.gold, 0.01, 0.25, 0.7), 0.47, 0.13, 0.02, 0, 0, 0.5));
};
const badge = () => {
  const t = drawn(420, 580, (c) => {
    c.fillStyle = "#fff"; c.fillRect(0, 0, 420, 580); c.fillStyle = "#1d5fd0"; c.fillRect(0, 0, 420, 150); c.fillStyle = "#fff"; c.fillRect(150, 44, 120, 18);
    c.save(); c.fillStyle = "#dfe9f9"; c.beginPath(); c.arc(210, 240, 105, 0, 7); c.fill(); c.clip(); c.fillStyle = "#1b2740"; c.beginPath(); c.arc(210, 214, 42, 0, 7); c.fill(); c.beginPath(); c.ellipse(210, 340, 82, 76, 0, 0, 7); c.fill(); c.restore();
    c.fillStyle = "#1b2740"; c.fillRect(100, 385, 220, 24); c.fillStyle = "#9aa6b8"; c.fillRect(135, 428, 150, 14); for (let i = 0; i < 44; i++) if ((i * 5) % 3) c.fillRect(100 + i * 5, 480, (i % 3) + 1.5, 54);
  });
  const band = ring(0.42, 0.035, C.orange, PI); band.scale.set(0.7, 1.3, 0.6);
  return all(box(0.86, 1.18, 0.05, C.white, 0.05), at(paper(0.8, 1.1, t), 0, 0, 0.028), at(box(0.2, 0.1, 0.07, C.grey, 0.03, 0.3, 0.6), 0, 0.6, 0), at(band, 0, 0.62, -0.04));
};
const finger = () => {
  const t = drawn(256, 256, (c) => { c.strokeStyle = "#fff"; c.lineCap = "round"; c.lineWidth = 11; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(128, 142, 20 + i * 20, PI * 1.02, PI * 1.98); c.lineTo(128 + 20 + i * 20, 168 + i * 6); c.stroke(); } });
  return all(box(0.66, 0.92, 0.2, C.ink, 0.08, 0.35), at(box(0.46, 0.46, 0.03, C.blue, 0.015, 0.2), 0, -0.12, 0.1), at(paper(0.4, 0.4, t), 0, -0.12, 0.125), at(box(0.46, 0.14, 0.02, "#bfe8cf", 0.01), 0, 0.28, 0.1));
};
const bubble = (color: string, w = 0.95, h = 0.6) => {
  const s = new T.Shape(), r = 0.16, x = w / 2, y = h / 2; s.moveTo(-x + r, y); s.lineTo(x - r, y); s.quadraticCurveTo(x, y, x, y - r); s.lineTo(x, -y + r); s.quadraticCurveTo(x, -y, x - r, -y); s.lineTo(-x + 0.42, -y); s.lineTo(-x + 0.2, -y - 0.2); s.lineTo(-x + 0.2, -y); s.quadraticCurveTo(-x, -y, -x, -y + r); s.lineTo(-x, y - r); s.quadraticCurveTo(-x, y, -x + r, y);
  return cut(s, 0.12, color, 0.03, 0.4);
};
const talk = (color: string) => all(bubble(color), ...[-0.24, 0, 0.24].map((x) => at(ball(0.065, C.white, 0.4), x, 0, 0.1)));
const bars = () => all(at(box(1.3, 0.08, 0.5, C.white, 0.03), 0, 0.04, 0), ...[0.35, 0.55, 0.5, 0.85].map((h, i) => at(box(0.2, h, 0.24, i === 3 ? C.orange : C.blue, 0.03, 0.35), -0.45 + i * 0.3, 0.08 + h / 2, 0)));
const note = (color: string, done = false) => {
  const l = color === C.white ? C.grey : C.white, g = all(box(0.74, 0.74, 0.06, color, 0.03, 0.7), ...[0.2, 0.06, -0.08].map((y, i) => at(box(i === 2 ? 0.26 : 0.48, 0.05, 0.02, l, 0.01), i === 2 ? -0.11 : 0, y, 0.035)));
  if (done) g.add(at(tube(0.17, 0.17, 0.07, C.green, 0.4), 0.3, -0.3, 0.05, 0, PI / 2), at(box(0.05, 0.2, 0.03, C.white, 0.01), 0.33, -0.28, 0.1, 0, 0, -0.65), at(box(0.05, 0.11, 0.03, C.white, 0.01), 0.235, -0.32, 0.1, 0, 0, 0.75));
  return g;
};
const headset = () => {
  const ear = (x: number) => all(at(tube(0.27, 0.27, 0.2, C.ink, 0.35), x, 0, 0, 0, 0, PI / 2), at(tube(0.22, 0.22, 0.12, C.orange, 0.7), x * 0.84, 0, 0, 0, 0, PI / 2));
  return all(at(ring(0.62, 0.065, C.blue, PI, 0.3), 0, 0, 0), ear(-0.62), ear(0.62), new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[-0.64, -0.2, 0.04], [-0.56, -0.44, 0.2], [-0.32, -0.56, 0.36], [-0.08, -0.55, 0.42]].map((p) => new T.Vector3(...p))), 32, 0.026, 12), mat(C.ink, 0.4)), at(ball(0.085, C.ink, 0.5), -0.05, -0.55, 0.42));
};
const star = (r = 0.34) => { const s = new T.Shape(); for (let i = 0; i < 11; i++) { const a = PI / 2 + (i * PI) / 5, q = i % 2 ? r * 0.46 : r; if (i) s.lineTo(Math.cos(a) * q, Math.sin(a) * q); else s.moveTo(Math.cos(a) * q, Math.sin(a) * q); } return cut(s, 0.1, C.gold, 0.04, 0.3, 0.3); };
const van = () => {
  const wheel = (x: number, z: number) => all(at(tube(0.2, 0.2, 0.13, C.ink, 0.8), x, 0.2, z, 0, PI / 2), at(tube(0.1, 0.1, 0.14, C.grey, 0.3, 0.5), x, 0.2, z, 0, PI / 2));
  const s = new T.Shape(); s.moveTo(0, 0); for (const [x, y] of [[0.62, 0], [0.62, 0.36], [0.42, 0.78], [0, 0.78], [0, 0]] as const) s.lineTo(x, y);
  const glass = new T.Shape(); glass.moveTo(0.12, 0.42); for (const [x, y] of [[0.52, 0.42], [0.39, 0.7], [0.12, 0.7], [0.12, 0.42]] as const) glass.lineTo(x, y);
  return all(at(box(1.25, 0.98, 0.78, C.white, 0.05, 0.35), -0.32, 0.72, 0), at(cut(s, 0.72, C.blue, 0.03, 0.3), 0.36, 0.22, 0), at(cut(glass, 0.8, "#cfe2fd", 0, 0.1), 0.36, 0.22, 0), at(box(1.0, 0.16, 0.8, C.orange, 0.01), -0.32, 0.55, 0), wheel(-0.6, 0.33), wheel(-0.6, -0.33), wheel(0.62, 0.33), wheel(0.62, -0.33), at(box(0.05, 0.1, 0.16, C.gold, 0.02), 1.0, 0.36, 0.22));
};
const wrench = () => all(at(ring(0.2, 0.075, C.grey, PI * 1.45, 0.25, 0.8), 0, 0.55, 0, 0, 0, PI * 0.78), at(box(0.15, 0.95, 0.12, C.grey, 0.05, 0.25, 0.8), 0, -0.1, 0), at(ring(0.13, 0.06, C.grey, undefined, 0.25, 0.8), 0, -0.62, 0));
const shop = () => all(at(box(1.35, 0.9, 0.6, C.white, 0.03), 0, 0.45, 0), at(box(0.5, 0.44, 0.03, C.sky, 0.01, 0.1), -0.33, 0.42, 0.3), at(box(0.34, 0.6, 0.03, C.deep, 0.01), 0.36, 0.32, 0.3), ...Array.from({ length: 6 }, (_, i) => at(box(0.235, 0.07, 0.42, i % 2 ? C.white : C.orange, 0.03), -0.588 + i * 0.235, 0.86, 0.42, 0, 0.45)), at(box(1.4, 0.18, 0.12, C.blue, 0.03), 0, 1.02, 0.24));
const loaf = () => { const b = new T.Mesh(new T.CapsuleGeometry(0.24, 0.62, 12, 32), mat(C.bread, 0.7)); return all(at(b, 0, 0.22, 0, 0, 0, PI / 2), ...[-0.24, 0, 0.24].map((x) => at(box(0.05, 0.03, 0.26, "#eec28a", 0.012, 0.9), x, 0.455, 0, 0.5))); };
const cart = () => {
  const g = all(at(box(0.8, 0.03, 0.5, C.sky, 0.01), 0, 0.45, 0), at(box(0.32, 0.36, 0.32, C.orange, 0.03), -0.12, 0.66, 0.02), at(box(0.24, 0.5, 0.24, C.green, 0.03), 0.2, 0.72, 0), at(box(0.04, 0.46, 0.04, C.ink, 0.02), -0.5, 1, 0.2, 0, 0, 0.45), at(box(0.04, 0.46, 0.04, C.ink, 0.02), -0.5, 1, -0.2, 0, 0, 0.45), at(tube(0.03, 0.03, 0.5, C.ink), -0.6, 1.2, 0, 0, PI / 2));
  for (let i = 0; i < 6; i++) for (const z of [0.27, -0.27]) g.add(at(box(0.02, 0.42, 0.02, C.blue, 0.01), -0.4 + i * 0.16, 0.66, z));
  for (const y of [0.46, 0.66, 0.87]) { for (const z of [0.27, -0.27]) g.add(at(box(0.86, 0.035, 0.03, C.blue, 0.015), 0, y, z)); for (const x of [0.42, -0.42]) g.add(at(box(0.03, 0.035, 0.56, C.blue, 0.015), x, y, 0)); }
  for (const x of [-0.3, 0.3]) for (const z of [-0.2, 0.2]) g.add(at(box(0.03, 0.3, 0.03, C.ink, 0.01), x, 0.3, z), at(tube(0.1, 0.1, 0.06, C.ink, 0.6), x, 0.1, z, 0, PI / 2));
  return g;
};
const globe = () => all(ball(0.5, C.blue, 0.35), ...[0, 0.6, 1.2, 1.8, 2.4].map((r) => at(ring(0.505, 0.012, C.white), 0, 0, 0, r)), ...[-0.25, 0, 0.25].map((y) => at(ring(Math.sqrt(0.255 - y * y), 0.012, C.white), 0, y, 0, 0, PI / 2)));
const voice = () => all(ball(0.4, C.blue, 0.2), ...Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * PI * 2; return at(box(0.05, 0.12 + Math.abs(Math.sin(i * 1.7)) * 0.34, 0.05, i % 4 ? C.sky : C.orange, 0.024, 0.3), Math.cos(a) * 0.68, Math.sin(a) * 0.68, 0, 0, 0, a - PI / 2); }));

const cap = () => {
  const top = box(1.15, 0.07, 1.15, C.ink, 0.025, 0.5), string = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[0, 0.44, 0], [0.3, 0.46, 0.3], [0.56, 0.42, 0.52], [0.6, 0.14, 0.56]].map((p) => new T.Vector3(...p))), 32, 0.02, 10), mat(C.gold, 0.4));
  return all(at(tube(0.36, 0.4, 0.34, C.ink, 0.55), 0, 0.17, 0), at(top, 0, 0.38, 0), at(ball(0.055, C.gold, 0.35), 0, 0.44, 0), string, at(tube(0.03, 0.075, 0.24, C.gold, 0.5), 0.6, 0.04, 0.56));
};
const book = (color: string, w = 1, h = 0.2) => all(at(box(w, h, 0.72, color, 0.03, 0.5), 0, h / 2, 0), at(box(w * 0.94, h * 0.7, 0.72, C.white, 0.01, 0.9), w * 0.045, h / 2, 0.02), at(box(0.1, h * 1.01, 0.73, C.gold, 0.01, 0.4), -w * 0.3, h / 2, 0));
const books = () => all(book(C.blue, 1.1, 0.22), at(book(C.orange, 1, 0.19), 0.03, 0.22, 0, 0.16), at(book(C.green, 0.94, 0.17), -0.02, 0.41, 0, -0.1));
const marks = () => all(box(0.96, 1.26, 0.03, C.white, 0.02, 0.8), at(paper(0.92, 1.22, drawn(460, 610, (c) => {
  c.fillStyle = "#fff"; c.fillRect(0, 0, 460, 610); c.fillStyle = "#1d5fd0"; c.fillRect(0, 0, 460, 92); c.fillStyle = "#fff"; c.fillRect(130, 34, 200, 24);
  c.fillStyle = "#aab5c5"; for (let i = 0; i < 6; i++) { c.fillRect(40, 140 + i * 44, 130 + ((i * 41) % 80), 14); c.fillRect(350, 140 + i * 44, 60, 14); }
  c.strokeStyle = "#e2483d"; c.lineWidth = 11; c.beginPath(); c.ellipse(320, 490, 96, 74, -0.15, 0, 7); c.stroke(); c.fillStyle = "#e2483d"; c.font = "700 104px 'IBM Plex Sans Variable', sans-serif"; c.textAlign = "center"; c.fillText("A+", 322, 526);
})), 0, 0, 0.019));
const pencil = () => all(at(tube(0.06, 0.06, 0.9, C.gold, 0.4), 0, 0, 0), at(tube(0.06, 0.012, 0.17, "#efcf9f", 0.8), 0, -0.53, 0), at(tube(0.02, 0.002, 0.05, C.ink), 0, -0.6, 0), at(tube(0.063, 0.063, 0.08, C.grey, 0.3, 0.7), 0, 0.48, 0), at(tube(0.055, 0.06, 0.1, C.red, 0.7), 0, 0.56, 0));

const cement = (color: string) => {
  const t = drawn(300, 400, (c) => { c.fillStyle = "#f7f9fc"; c.fillRect(0, 0, 300, 400); c.fillStyle = color; c.fillRect(0, 0, 300, 70); c.fillRect(0, 330, 300, 70); c.font = "700 54px 'IBM Plex Sans Variable', sans-serif"; c.textAlign = "center"; c.fillText("CEMENT", 150, 190); c.fillStyle = "#1b2740"; c.font = "600 44px 'IBM Plex Sans Variable', sans-serif"; c.fillText("50 kg", 150, 262); });
  return all(at(box(1.05, 0.34, 0.78, "#e9edf3", 0.15, 0.85), 0, 0.17, 0), at(paper(0.62, 0.86, t), 0, 0.345, 0, 0, -PI / 2, PI / 2));
};
const rods = () => { const g = new T.Group(); [[0, 0], [1, 0], [2, 0], [3, 0], [0.5, 1], [1.5, 1], [2.5, 1], [1, 2], [2, 2]].forEach(([x, y]) => { g.add(at(tube(0.075, 0.075, 2.1, "#7d8797", 0.4, 0.75), 0, 0.08 + y! * 0.135, (x! - 1.5) * 0.155, 0, 0, PI / 2)); for (let i = 0; i < 13; i++) g.add(at(ring(0.077, 0.012, "#657083", undefined, 0.45, 0.7), -0.96 + i * 0.16, 0.08 + y! * 0.135, (x! - 1.5) * 0.155, PI / 2)); }); for (const x of [-0.62, 0.62]) g.add(at(box(0.06, 0.47, 0.66, C.orange, 0.02), x, 0.23, 0)); return g; };
const bricks = () => { const g = new T.Group(); for (let y = 0; y < 4; y++) for (let x = 0; x < 2; x++) g.add(at(box(0.44, 0.17, 0.42, (x + y) % 2 ? "#c65a3d" : "#b84f35", 0.025, 0.85), (x - 0.5) * 0.46, 0.09 + y * 0.18, 0, y % 2 ? 0.05 : -0.03)); return g; };
const router = () => all(at(box(1.15, 0.2, 0.72, C.ink, 0.08, 0.35), 0, 0.14, 0), ...[-0.44, 0, 0.44].map((x) => at(tube(0.035, 0.045, 0.85, C.ink, 0.4), x * 1.08, 0.58, -0.26, 0, -0.12, -x * 0.35)), ...[0, 1, 2, 3].map((i) => at(ball(0.03, i === 3 ? C.orange : "#4ade80", 0.2), -0.24 + i * 0.16, 0.16, 0.362)));
const waves = () => all(ball(0.09, C.orange, 0.3), ...[0.28, 0.5, 0.72].map((r) => at(ring(r, 0.055, r > 0.6 ? C.sky : C.white, PI / 2, 0.3), 0, 0, 0, 0, 0, PI / 4)));
const dish = () => all(at(tube(0.3, 0.36, 0.08, C.grey, 0.4), 0, 0.04, 0), at(tube(0.05, 0.05, 0.75, C.grey, 0.3, 0.6), 0, 0.42, 0), at(all(turned([[0, 0], [0.25, 0.04], [0.5, 0.16], [0.66, 0.3], [0.69, 0.3]], C.white, 0.35), at(tube(0.02, 0.02, 0.62, C.ink), 0, 0.32, 0), at(ball(0.075, C.orange, 0.3), 0, 0.64, 0)), 0, 0.95, 0.1, 0, 0.95));
const fridge = () => all(at(box(0.92, 0.66, 0.72, "#dfe6ef", 0.05, 0.25, 0.35), 0, 1.47, 0), at(box(0.92, 1.1, 0.72, "#dfe6ef", 0.05, 0.25, 0.35), 0, 0.57, 0), at(box(0.05, 0.36, 0.06, C.blue, 0.02), -0.33, 1.42, 0.38), at(box(0.05, 0.56, 0.06, C.blue, 0.02), -0.33, 0.74, 0.38), at(box(0.26, 0.1, 0.02, C.orange, 0.01), 0.22, 1.58, 0.362));
const bike = () => {
  const wheel = (x: number) => all(at(ring(0.36, 0.095, C.ink, undefined, 0.8), x, 0.45, 0), at(ring(0.25, 0.025, C.grey, undefined, 0.25, 0.8), x, 0.45, 0), at(tube(0.08, 0.08, 0.16, C.grey, 0.3, 0.7), x, 0.45, 0, 0, PI / 2), ...[0, 1, 2].map((i) => at(box(0.5, 0.025, 0.03, C.grey, 0.01, 0.3, 0.7), x, 0.45, 0, 0, 0, i * PI / 3)));
  const bar = (x: number, y: number, x2: number, y2: number, z: number, r = 0.035, c: string = C.ink) => at(tube(r, r, Math.hypot(x2 - x, y2 - y), c, 0.35, 0.5), (x + x2) / 2, (y + y2) / 2, z, 0, 0, Math.atan2(x - x2, y2 - y));
  const tank = new T.Mesh(new T.CapsuleGeometry(0.17, 0.3, 12, 32), mat(C.blue, 0.2, 0.15)); tank.scale.set(1, 1, 0.85);
  return all(wheel(-0.78), wheel(0.78), bar(0.78, 0.45, 0.5, 1.2, 0.12, 0.035, C.grey), bar(0.78, 0.45, 0.5, 1.2, -0.12, 0.035, C.grey), bar(-0.78, 0.45, -0.1, 0.5, 0.1), bar(-0.78, 0.45, -0.1, 0.5, -0.1), bar(-0.7, 0.5, -0.5, 0.92, 0.12, 0.03, C.orange), bar(-0.7, 0.5, -0.5, 0.92, -0.12, 0.03, C.orange), bar(-0.1, 0.5, 0.52, 1.05, 0, 0.05), at(box(0.42, 0.36, 0.28, C.grey, 0.07, 0.3, 0.6), 0.05, 0.52, 0), at(tank, 0.18, 1.02, 0, 0, 0, PI / 2 - 0.12), at(box(0.72, 0.12, 0.26, C.ink, 0.06, 0.8), -0.42, 0.98, 0, 0, 0, -0.06), at(box(0.3, 0.1, 0.2, C.blue, 0.04, 0.25), -0.82, 1.02, 0, 0, 0, -0.35), at(tube(0.028, 0.028, 0.72, C.ink), 0.46, 1.26, 0, 0, PI / 2), at(ball(0.13, C.white, 0.15), 0.62, 1.1, 0), at(tube(0.05, 0.065, 0.75, C.grey, 0.2, 0.85), -0.4, 0.36, 0.17, 0, 0, PI / 2 - 0.08), at(box(0.42, 0.04, 0.2, C.blue, 0.02), 0.78, 0.94, 0, 0, 0, -0.15));
};

const shirt = (color: string) => {
  const s = new T.Shape(); s.moveTo(-0.2, 0.62); for (const [x, y] of [[-0.42, 0.56], [-0.78, 0.2], [-0.56, 0.02], [-0.4, 0.16], [-0.4, -0.62], [0.4, -0.62], [0.4, 0.16], [0.56, 0.02], [0.78, 0.2], [0.42, 0.56], [0.2, 0.62]] as const) s.lineTo(x, y); s.quadraticCurveTo(0, 0.4, -0.2, 0.62);
  return all(cut(s, 0.1, color, 0.035, 0.8), at(box(0.04, 0.3, 0.03, C.white, 0.01), 0, -0.02, 0.09), at(ring(0.1, 0.018, C.ink, PI * 1.3, 0.3, 0.6), 0.03, 0.86, 0, 0, 0, -0.5), at(tube(0.016, 0.016, 0.22, C.ink, 0.3, 0.6), 0, 0.68, 0), at(box(0.2, 0.13, 0.03, C.white, 0.01), 0.3, 0.02, 0.1, 0, 0, 0.12));
};
const shoe = (color: string) => {
  const s = new T.Shape(); s.moveTo(-0.62, 0.12); s.lineTo(-0.64, 0.56); s.quadraticCurveTo(-0.44, 0.44, -0.24, 0.58); s.quadraticCurveTo(0.02, 0.3, 0.42, 0.28); s.quadraticCurveTo(0.7, 0.25, 0.68, 0.12); s.lineTo(-0.62, 0.12);
  return all(cut(s, 0.3, color, 0.05, 0.5), at(box(1.42, 0.13, 0.44, C.white, 0.06, 0.5), 0.02, 0.08, 0), ...[0, 1, 2].map((i) => at(box(0.05, 0.03, 0.3, C.white, 0.012), -0.12 + i * 0.13, 0.52 - i * 0.075, 0, 0, 0, -0.6)));
};
const bottle = () => {
  const t = drawn(420, 240, (c) => { c.fillStyle = "#fff"; c.fillRect(0, 0, 420, 240); c.fillStyle = "#1d5fd0"; c.fillRect(0, 0, 420, 54); c.fillStyle = "#2fa866"; c.fillRect(186, 92, 48, 116); c.fillRect(152, 126, 116, 48); });
  const label = new T.Mesh(new T.CylinderGeometry(0.405, 0.405, 0.56, 56, 1, true, -PI / 2.6, PI / 1.3), new T.MeshStandardMaterial({ map: t, roughness: 0.6 }));
  return all(at(tube(0.4, 0.4, 0.9, "#d8872d", 0.2), 0, 0.45, 0), at(label, 0, 0.45, 0), at(tube(0.26, 0.36, 0.12, "#d8872d", 0.2), 0, 0.95, 0), at(tube(0.32, 0.32, 0.24, C.white, 0.4), 0, 1.1, 0));
};
const capsule = (a: string, b: string) => { const half = (color: string, up: number) => { const m = new T.Mesh(new T.CapsuleGeometry(0.15, 0.24, 12, 32), mat(color, 0.25)); m.scale.set(up > 0 ? 1.02 : 1, 1, up > 0 ? 1.02 : 1); return at(m, 0, up * 0.11, 0); }; return all(half(a, 1), half(b, -1)); };
const strip = () => { const g = all(box(0.72, 1.2, 0.04, "#cfd8e4", 0.03, 0.25, 0.7)); for (let y = 0; y < 5; y++) for (let x = 0; x < 2; x++) { const p = ball(0.11, y === 4 && x ? "#aeb9c8" : C.white, 0.3); p.scale.set(1, 0.82, 0.55); g.add(at(p, (x - 0.5) * 0.34, 0.44 - y * 0.22, 0.03)); } return g; };
const pin = (color = C.red) => all(at(ball(0.34, color, 0.3), 0, 0.72, 0), at(tube(0.29, 0.01, 0.56, color, 0.3), 0, 0.29, 0), at(ball(0.14, C.white, 0.4), 0, 0.76, 0.24));

/** What stands around the two screens, and how far it floats up and down. The laptop is at 0, the phone right in front of it. */
type Thing = [T.Object3D, number?];
const SETS: Record<string, () => Thing[]> = {
  erp: () => [[at(shop(), -2.35, 0, 0.75, 0.5)], [at(factory(), 2.95, 0, -0.75, -0.45)], [at(coins(4), -1.1, 0, 1.72)], [at(coins(2), -0.42, 0, 1.95)], [at(coin(0.26), 2.45, 2.05, 0, 0.4, 1.2, 0.3), 0.12]],
  crm: () => [[at(talk(C.orange), -2.2, 1.95, 0.35, 0.4), 0.1], [at(talk(C.blue), 2.35, 2.25, -0.35, -0.35), 0.12], [at(bars(), -2.05, 0, 1, 0.45)], [at(coins(3, 0.26), -0.85, 0, 1.85)]],
  pos: () => [[at(scanner(), -2.05, 0, 1, 0.9)], [at(bag(), 2.75, 0, -0.2, -0.35)], [at(receipt(), -2.35, 1.85, 0.1, 0.45, 0, 0.14), 0.09], [at(coins(3, 0.26), -0.95, 0, 1.85)]],
  school: () => [[at(books(), -2.1, 0, 0.9, 0.42)], [at(cap(), -2.1, 0.6, 0.9, 0.3, 0, -0.06)], [at(marks(), 2.5, 1.95, -0.35, -0.38, 0, -0.07), 0.08], [at(pencil(), -2.75, 2.15, -0.1, 0, 0.2, -0.6), 0.1], [at(book(C.blue, 0.9, 0.2), 2.85, 0, -0.1, -0.5)]],
  fashion: () => [[at(shirt(C.orange), -2.3, 1.85, 0.3, 0.42, 0, 0.05), 0.08], [at(shoe(C.blue), -1.95, 0, 1.2, 0.35)], [at(bag(C.blue), 2.8, 0, -0.2, -0.35)], [at(receipt(), 2.55, 2.1, -0.5, -0.38, 0, -0.1), 0.08]],
  pharmacy: () => [[at(bottle(), -2.15, 0, 0.85, 0.35)], [at(strip(), 2.6, 1.75, -0.3, -0.4, 0, -0.16), 0.08], [at(capsule(C.red, C.white), -2.45, 1.95, 0.1, 0.3, 0, 0.7), 0.12], [at(capsule(C.blue, C.white), -1.1, 0.16, 1.75, 0.4, 0, PI / 2)], [at(carton(0.7), 2.85, 0, -0.1, -0.35)]],
  distribution: () => [[at(van(), -2.05, 0, 0.95, 0.35)], [at(pin(), -2.35, 1.6, 0.2), 0.12], [at(carton(0.85), 2.8, 0, -0.2, -0.3)], [at(carton(0.6, "#e3ae72"), 2.75, 0.68, -0.2, 0.15)], [at(coins(3, 0.26), -0.7, 0, 1.95)]],
  build: () => [[at(cement(C.blue), -2.15, 0, 0.85, 0.35)], [at(cement(C.blue), -2.2, 0.33, 0.82, 0.25)], [at(cement(C.orange), -2.12, 0.66, 0.85, 0.42)], [at(rods(), -0.55, 0, 2.05, 0.12)], [at(bricks(), 2.85, 0, 0.05, -0.4)]],
  isp: () => [[at(router(), -2.05, 0, 1.05, 0.4)], [at(waves(), -2.2, 1.75, 0.4, 0.4), 0.09], [at(dish(), 2.8, 0, -0.2, -0.55)], [at(coins(3, 0.26), -0.85, 0, 1.85)]],
  showroom: () => [[at(bike(), -1.95, 0, 0.95, 0.42)], [at(fridge(), 2.75, 0, -0.35, -0.38)], [at(coin(0.26), -2.35, 2.15, 0.1, 0.4, 1.2, 0.3), 0.12]],
  accounting: () => [[at(calculator(), -2.1, 0.6, 0.95, 0.5, -0.22)], [at(coins(7), 2.5, 0, 0.1)], [at(coins(4), 2.95, 0, 0.5)], [at(coins(3), -0.9, 0, 1.8)], [at(coin(0.3), -2.3, 2.1, 0.2, 0.5, 1.1, 0.4), 0.12]],
  inventory: () => [[at(carton(0.95), -2.2, 0, 0.55, 0.45)], [at(carton(0.7), -2.15, 0.76, 0.5, 0.2)], [at(carton(0.62), -1.25, 0, 1.6, -0.3)], [at(carton(0.9), 2.8, 0, -0.3, -0.3)], [at(carton(0.55, "#e3ae72"), 2.72, 0.72, -0.3, 0.2)]],
  production: () => [[at(factory(), -2.25, 0, 0.55, 0.5)], [at(gear(0.52), 2.4, 2.05, -0.4, -0.35), 0.06], [at(gear(0.34, 8, C.orange), 2.95, 1.4, -0.25, -0.35, 0, 0.2), 0.06], [at(loaf(), -1, 0, 1.75, 0.3)], [at(carton(0.7), 2.75, 0, -0.1, -0.3)]],
  restaurant: () => [[at(cloche(), -2, 0, 0.95)], [at(cup(), 2.6, 0, 0.35, 0.4)], [at(receipt(), -2.45, 1.85, -0.1, 0.45, 0, 0.12), 0.09]],
  hotel: () => [[at(bell(), -1.75, 0, 1.25)], [at(key(), -2.4, 1.45, 0.3, 0.45, 0, 0.15), 0.08], [at(cup(), 2.6, 0, 0.35, 0.4)]],
  hr: () => [[at(badge(), -2.2, 1.15, 0.7, 0.45, 0, 0.06), 0.07], [at(finger(), 2.8, 1.35, -0.2, -0.4, 0, -0.05), 0.08], [at(coins(4, 0.27), -1.05, 0, 1.75)]],
  project: () => [[at(note(C.orange), -2.35, 1.95, 0.2, 0.4, 0, 0.1), 0.08], [at(note(C.white, true), -2.05, 0.95, 0.85, 0.45, 0, -0.06), 0.06], [at(note(C.blue, true), 2.5, 1.85, -0.45, -0.4, 0, -0.08), 0.1]],
  helpdesk: () => [[at(headset(), -2.05, 1.05, 0.85, 0.5), 0.05], [at(talk(C.orange), 2.4, 2.15, -0.35, -0.35), 0.1], [at(star(), -2.45, 2.3, -0.1, 0.4, 0, 0.1), 0.1], [at(star(0.24), -1.8, 2.45, -0.3, 0.4, 0, -0.15), 0.12]],
  fleet: () => [[at(van(), -2.05, 0, 0.95, 0.35)], [at(wrench(), 2.75, 1.25, -0.1, -0.3, 0, -0.5), 0.08], [at(gear(0.32, 8, C.orange), 2.95, 2.2, -0.4, -0.3), 0.08]],
  agents: () => [[at(voice(), -2.2, 1.75, 0.3, 0.4), 0.06], [at(headset(), 2.62, 1.6, -0.3, -0.4), 0.05], [at(talk(C.orange), -1.75, 0.45, 1.35, 0.4), 0.05]],
  web: () => [[at(cart(), -2.05, 0, 0.95, 0.5)], [at(globe(), 2.4, 2, -0.4, -0.2, 0.3), 0.08], [at(bag(), 2.75, 0, -0.2, -0.35)]],
};
/** Which pages are on the laptop and the phone, when it is not the first picture of the system itself. */
const SHOWS: Record<string, [string, string]> = { agents: ["/sys/crm-3-1440.webp", "call"], web: ["/sites/fresh-1080.webp", "/sites/fresh-m.webp"] };

const load = (url: string, sharp: number) => new T.TextureLoader().loadAsync(url).then((t) => { t.colorSpace = T.SRGBColorSpace; t.anisotropy = sharp; return t; });
/** Cuts a picture to the shape of the screen, from its top. */
const fit = (t: T.Texture, shape: number) => { const i = t.image as { width: number; height: number }, own = i.width / i.height; if (own < shape) { t.repeat.y = own / shape; t.offset.y = 1 - t.repeat.y; } else t.repeat.x = shape / own; return t; };
const calling = () => drawn(420, 909, (c) => {
  const g = c.createLinearGradient(0, 0, 0, 909); g.addColorStop(0, "#1d5fd0"); g.addColorStop(1, "#0f2f70"); c.fillStyle = g; c.fillRect(0, 0, 420, 909);
  for (const [r, f] of [[120, "#ffffff26"], [84, "#fff"]] as const) { c.fillStyle = f; c.beginPath(); c.arc(210, 300, r, 0, 7); c.fill(); }
  c.fillStyle = "#1d5fd0"; c.font = "700 72px 'IBM Plex Sans Variable', sans-serif"; c.textAlign = "center"; c.fillText("AI", 210, 326);
  c.fillStyle = "#fff"; for (let i = 0; i < 17; i++) { const h = 16 + Math.abs(Math.sin(i * 1.3)) * 74; c.beginPath(); c.roundRect(74 + i * 16.4, 540 - h / 2, 8, h, 4); c.fill(); }
  for (const [x, f] of [[120, "#e2483d"], [300, "#2fa866"]] as const) { c.fillStyle = f; c.beginPath(); c.arc(x, 750, 50, 0, 7); c.fill(); }
});
const rounded = (w: number, h: number, r: number) => {
  const s = new T.Shape(), x = w / 2, y = h / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -PI / 2, 0, false); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, PI / 2, false); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, PI / 2, PI, false); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, PI, PI * 1.5, false);
  const g = new T.ShapeGeometry(s, 12), p = g.getAttribute("position"), uv = g.getAttribute("uv"); for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5); return g;
};
const lit = (w: number, h: number, r: number, map: T.Texture) => new T.Mesh(rounded(w, h, r), new T.MeshBasicMaterial({ map, toneMapped: false }));

function laptop(map: T.Texture) {
  const keys = drawn(1024, 640, (c) => {
    c.fillStyle = "#dfe5ee"; c.fillRect(0, 0, 1024, 640); c.fillStyle = "#27334a"; const cap = (x: number, y: number, w: number, h: number, r: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
    for (let r = 0; r < 5; r++) for (let k = 0; k < 14; k++) if (r !== 4 || k < 4 || k > 8) cap(52 + k * 66, 36 + r * 66, 57, 57, 9);
    cap(316, 300, 321, 57, 9); c.fillStyle = "#cfd7e3"; cap(342, 400, 340, 210, 16);
  });
  const lid = all(at(box(3.5, 2.28, 0.09, "#dfe5ee", 0.07, 0.3, 0.35), 0, 1.14, 0), at(new T.Mesh(rounded(3.42, 2.2, 0.07), mat("#11182a", 0.25)), 0, 1.14, 0.047), at(lit(3.26, 2.0375, 0.03, map), 0, 1.15, 0.05));
  return all(at(box(3.5, 0.13, 2.25, "#dfe5ee", 0.06, 0.3, 0.35), 0, 0.085, 0), at(new T.Mesh(new T.PlaneGeometry(3.34, 2.05), new T.MeshStandardMaterial({ map: keys, roughness: 0.5 })), 0, 0.152, 0.02, 0, -PI / 2), at(lid, 0, 0.13, -1.1, 0, -0.2));
}
const phone = (map: T.Texture) => all(box(0.98, 2.05, 0.1, C.ink, 0.13, 0.25, 0.4), at(lit(0.9, 1.948, 0.1, map), 0, 0, 0.053));

export interface Stage { play(on: boolean): void; size(): void; point(x: number, y: number): void; /** Somebody turns it by hand. */ turn(by: number): void; stop(): void }
export async function mount(canvas: HTMLCanvasElement, name: string, still = false, /** Called when this computer is too slow for it. */ slow?: () => void): Promise<Stage> {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance", preserveDrawingBuffer: still });
  renderer.setPixelRatio(still ? 1 : Math.min(devicePixelRatio, 1.75)); renderer.toneMapping = T.NeutralToneMapping; renderer.toneMappingExposure = 1.06; renderer.shadowMap.enabled = true;
  const scene = new T.Scene(), room = new T.PMREMGenerator(renderer); scene.environment = room.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.75;
  const sun = new T.DirectionalLight("#ffffff", 2.1); sun.position.set(-3.5, 7, 5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 5; Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 18 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; scene.add(sun);
  const [one, two] = SHOWS[name] ?? [`/sys/${name}-1-1440.webp`, `/sys/${name}-m-840.webp`], sharp = renderer.capabilities.getMaxAnisotropy();
  await Promise.all([document.fonts.load("700 40px 'Anek Bangla Variable'", "৳"), document.fonts.load("700 40px 'IBM Plex Sans Variable'")]).catch(() => {});
  const [a, b] = await Promise.all([load(one, sharp), two === "call" ? calling() : load(two, sharp)]);
  const world = new T.Group(), things = SETS[name]!(); scene.add(world);
  world.add(laptop(fit(a, 1.6)), at(phone(fit(b, 0.462)), 1.45, 1.06, 1.35, -0.3, -0.13), ...things.map(([o]) => o));
  const ground = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShadowMaterial({ color: "#0b2556", opacity: 0.26 })); ground.rotation.x = -PI / 2; ground.receiveShadow = true; scene.add(ground);
  world.traverse((o) => { const m = o as T.Mesh; if (m.isMesh && !(m.material instanceof T.MeshBasicMaterial)) { m.castShadow = true; m.receiveShadow = true; } });
  const camera = new T.PerspectiveCamera(17.2, 1, 0.1, 60); camera.position.set(-1.5, 3.5, 12.4); camera.lookAt(0.08, 0.98, 0);
  const rest = things.map(([o]) => o.position.y), side = things.map(([o]) => o.rotation.y); let raf = 0, on = false, px = 0, py = 0, x = 0, y = 0, hand = 0, by = 0, begin = 0, last = 0, seen = 0, late = 0;
  const draw = (now = 0) => {
    x += (px - x) * 0.06; y += (py - y) * 0.06; hand += (by - hand) * 0.09;
    // It starts exactly like the picture that was there, and then begins to sway.
    if (on) { begin ||= now; const gap = now - last; last = now; if (gap < 1000 && ++seen <= 60) { if (gap > 45) late++; if (seen === 60 && late > 30 && slow) return slow(); } }
    const sway = on ? Math.min(1, (now - begin) / 2500) : 0; world.rotation.set(y * 0.07, x * 0.2 + hand + Math.sin((now - begin) / 2600) * 0.07 * sway, 0);
    things.forEach(([o, far], i) => { if (far) { o.position.y = rest[i]! + Math.sin(now / 1300 + i * 1.7) * far * 1.4 * sway; o.rotation.y = side[i]! + Math.sin(now / 1700 + i) * 0.22 * sway; } });
    renderer.render(scene, camera); if (on) raf = requestAnimationFrame(draw);
  };
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); if (!on) draw(); };
  size();
  return {
    size, play(v) { if (v === on) return; on = v; if (on) raf = requestAnimationFrame(draw); else cancelAnimationFrame(raf); }, point(a2, b2) { px = a2; py = b2; }, turn(v) { by = Math.max(-0.75, Math.min(0.75, v)); },
    stop() { on = false; cancelAnimationFrame(raf); scene.traverse((o) => { const m = o as T.Mesh; m.geometry?.dispose(); if (m.material) [m.material].flat().forEach((k) => { (k as M).map?.dispose(); k.dispose(); }); }); room.dispose(); renderer.dispose(); },
  };
}
