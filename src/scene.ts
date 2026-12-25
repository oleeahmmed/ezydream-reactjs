import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/* The company as a small floor plan: a call comes in, the agent answers it, and the order runs along the wires
   through sales, stock and the books until it is on the phone of the owner. */

const INK = "#16294a", BLUE = "#1d5fd0", SKY = "#6aa0f0", LINE = "#dbe5f3", WIRE = "#a9c3ea", EDGE = "#9db9e4";
type V2 = [number, number];
interface Node { group: T.Group; bump: number; speed: number; base: number }
interface Plan { at: Record<string, V2>; wires: { from: string; to: string; via: V2[]; every: number; offset: number; color: string }[]; half: number; look: V2 }

/** Two arrangements of the same things: wide for a desk, tall for a phone. */
const WIDE: Plan = {
  at: { owner: [0, 0], call: [0.1, 5.9], agent: [2.9, 5.7], sales: [7.4, 3.7], stock: [5.4, -0.9], factory: [5.4, -5.4], pos: [-0.9, -5.4], boss: [-5.5, -2.1] },
  wires: [
    { from: "call", to: "agent", via: [], every: 7, offset: 0, color: BLUE },
    { from: "agent", to: "sales", via: [[4.9, 5.7], [4.9, 3.7]], every: 7, offset: 1.5, color: SKY },
    { from: "sales", to: "stock", via: [[6.1, 3.7], [6.1, -0.9]], every: 7, offset: 3, color: BLUE },
    { from: "stock", to: "owner", via: [[3.4, -0.9], [3.4, 0]], every: 7, offset: 4.2, color: BLUE },
    { from: "owner", to: "boss", via: [[-3.8, 0], [-3.8, -2.1]], every: 7, offset: 5.6, color: SKY },
    { from: "pos", to: "owner", via: [[0.7, -5.4], [0.7, 0]], every: 3.4, offset: 0.6, color: SKY },
    { from: "factory", to: "stock", via: [], every: 0, offset: 0, color: BLUE },
  ],
  half: 6, look: [0.55, -0.4],
};
const TALL: Plan = {
  at: { owner: [0, 0], call: [-1.9, 3.9], agent: [1.7, 4.6], stock: [5.3, 1.7], pos: [0.4, -4.5], boss: [-4.3, -1.7] },
  wires: [
    { from: "call", to: "agent", via: [[-0.6, 3.9], [-0.6, 4.6]], every: 6, offset: 0, color: BLUE },
    { from: "agent", to: "stock", via: [[5.3, 4.6]], every: 6, offset: 1.4, color: SKY },
    { from: "stock", to: "owner", via: [[3.6, 1.7], [3.6, 0]], every: 6, offset: 2.9, color: BLUE },
    { from: "owner", to: "boss", via: [[-3, 0], [-3, -1.7]], every: 6, offset: 4.4, color: SKY },
    { from: "pos", to: "owner", via: [[1.3, -4.5], [1.3, 0]], every: 3.2, offset: 0.6, color: SKY },
  ],
  half: 5.4, look: [0.3, 0.3],
};

const round = (w: number, d: number, r: number) => {
  const s = new T.Shape(), x = -w / 2, y = -d / 2;
  s.moveTo(x + r, y).lineTo(x + w - r, y).quadraticCurveTo(x + w, y, x + w, y + r).lineTo(x + w, y + d - r).quadraticCurveTo(x + w, y + d, x + w - r, y + d)
    .lineTo(x + r, y + d).quadraticCurveTo(x, y + d, x, y + d - r).lineTo(x, y + r).quadraticCurveTo(x, y, x + r, y);
  return s;
};
const canvasTexture = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) => {
  const el = document.createElement("canvas"); el.width = w; el.height = h; draw(el.getContext("2d")!);
  const t = new T.CanvasTexture(el); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
};

export interface Scene { play(on: boolean): void; point(x: number, y: number): void; /** 0 at the top of the page, 1 when the scene has gone. */ scroll(k: number): void; size(): void; stop(): void }

export async function build(canvas: HTMLCanvasElement, still: boolean): Promise<Scene> {
  const tall = () => canvas.clientWidth < 720;
  const plan = tall() ? TALL : WIDE;
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new T.Scene(), camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 120);
  scene.add(new T.HemisphereLight("#ffffff", "#c3d4ef", 2.3));
  const sun = new T.DirectionalLight("#ffffff", 1.75); sun.position.set(3, 9, 7); scene.add(sun);
  const world = new T.Group(); scene.add(world);
  const flat = (color: string) => new T.MeshLambertMaterial({ color });
  const M = { white: flat("#ffffff"), blue: flat(BLUE), ink: flat("#22375c"), pale: flat("#e3edfb"), box: flat("#ffffff"), tape: flat("#7fb0f5"), wire: new T.MeshBasicMaterial({ color: WIRE }) };

  // The floor: a grid that fades out, and soft shadows that are painted once instead of worked out in every frame.
  const grid = canvasTexture(2048, 2048, (c) => {
    c.strokeStyle = LINE; c.lineWidth = 1.6;
    for (let i = 0; i <= 32; i++) { const p = i * 64; c.beginPath(); c.moveTo(p, 0); c.lineTo(p, 2048); c.moveTo(0, p); c.lineTo(2048, p); c.stroke(); }
    const g = c.createRadialGradient(1024, 1024, 380, 1024, 1024, 1010); g.addColorStop(0, "#0000"); g.addColorStop(1, "#000"); c.globalCompositeOperation = "destination-out"; c.fillStyle = g; c.fillRect(0, 0, 2048, 2048);
  });
  const floor = new T.Mesh(new T.PlaneGeometry(32, 32), new T.MeshBasicMaterial({ map: grid, transparent: true, depthWrite: false }));
  floor.rotation.x = -Math.PI / 2; world.add(floor);
  const blur = canvasTexture(256, 256, (c) => { c.filter = "blur(20px)"; c.fillStyle = "#16325c"; c.beginPath(); c.roundRect(48, 48, 160, 160, 18); c.fill(); });
  const shade = (g: T.Group, w: number, d: number, dark = 0.22) => {
    const m = new T.Mesh(new T.PlaneGeometry(w * 1.6, d * 1.6), new T.MeshBasicMaterial({ map: blur, transparent: true, opacity: dark, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.set(-0.22, 0.012, 0.3); g.add(m);
  };

  const loader = new T.TextureLoader(), waits: Promise<unknown>[] = [];
  const picture = (url: string) => {
    const t = new T.Texture(); t.colorSpace = T.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    waits.push(loader.loadAsync(url).then((l) => { t.image = l.image; t.needsUpdate = true; }).catch(() => 0)); return t;
  };
  /** A rounded plate with a picture on it. */
  const plate = (w: number, d: number, h: number, side: T.Material, map: T.Texture | null, r = 0.14) => {
    const g = new T.Group();
    const body = new T.ExtrudeGeometry(round(w, d, r), { depth: h, bevelEnabled: false, curveSegments: 6 }); body.rotateX(-Math.PI / 2);
    g.add(new T.Mesh(body, side));
    if (map) {
      const face = new T.ShapeGeometry(round(w - 0.07, d - 0.07, r * 0.8), 6), p = face.attributes.position!, uv = face.attributes.uv!;
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / (w - 0.07) + 0.5, p.getY(i) / (d - 0.07) + 0.5);
      const top = new T.Mesh(face, new T.MeshBasicMaterial({ map, toneMapped: false })); top.rotation.x = -Math.PI / 2; top.position.y = h + 0.004; g.add(top);
    }
    return g;
  };
  const thin = new T.LineBasicMaterial({ color: EDGE });
  /** A thin line around the upper edge of a plate, like the border of a card. */
  const border = (g: T.Group, w: number, d: number, y: number, r = 0.14) => { const p = round(w, d, r).getPoints(8).map((v) => new T.Vector3(v.x, y + 0.006, -v.y)); g.add(new T.LineLoop(new T.BufferGeometry().setFromPoints(p), thin)); };
  const edges = (shape: T.BufferGeometry) => new T.LineSegments(new T.EdgesGeometry(shape), thin);
  const nodes: Record<string, Node> = {};
  const put = (key: string, g: T.Group, w: number, d: number, lift = 0) => {
    const at = plan.at[key]; if (!at) return;
    const holder = new T.Group(); holder.position.set(at[0], 0, at[1]); shade(holder, w, d); g.position.y = lift; holder.add(g); world.add(holder);
    nodes[key] = { group: g, bump: 0, speed: 0, base: lift };
  };
  await document.fonts.load("600 40px 'IBM Plex Sans Variable'").catch(() => 0);
  /** Words painted on the floor, along the front edge of a thing. */
  const words = (key: string, text: string, w: number, d: number) => {
    const at = plan.at[key]; if (!at) return;
    const W = 1024, H = 128, tex = canvasTexture(W, H, (c) => { c.font = "600 78px 'IBM Plex Sans Variable', sans-serif"; c.fillStyle = INK; c.textBaseline = "middle"; c.fillText(text, 4, H / 2); });
    const wide = 4.1, m = new T.Mesh(new T.PlaneGeometry(wide, (wide * H) / W), new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.set(at[0] - w / 2 + wide / 2, 0.02, at[1] + d / 2 + 0.42); world.add(m);
  };

  // The owner's page in the middle, on two plates of the colours of the house.
  const S = tall() ? 0.84 : 1, ow = 5.4 * S, od = 3.375 * S, owner = new T.Group();
  const low = plate(ow, od, 0.12, M.blue, null), mid = plate(ow, od, 0.1, M.pale, null), up = plate(ow, od, 0.1, M.white, picture("/sys/erp-1-1440.webp")); border(mid, ow, od, 0.1); border(up, ow, od, 0.1); border(up, ow, od, -0.006);
  mid.position.y = 0.32; up.position.y = 0.64; owner.add(low, mid, up); put("owner", owner, ow, od); words("owner", "Dashboard", ow, od);

  // A phone that rings.
  const ringing = canvasTexture(420, 880, (c) => {
    c.fillStyle = INK; c.fillRect(0, 0, 420, 880); c.textAlign = "center"; c.fillStyle = "#fff"; c.font = "600 50px 'IBM Plex Sans Variable', sans-serif"; c.fillText("Customer", 210, 210);
    c.fillStyle = "#b5c7e6"; c.font = "400 32px 'IBM Plex Sans Variable', sans-serif"; c.fillText("is calling", 210, 262);
    c.fillStyle = "#35507d"; c.beginPath(); c.arc(210, 420, 82, 0, 7); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.arc(210, 396, 26, 0, 7); c.fill(); c.beginPath(); c.ellipse(210, 462, 46, 30, 0, Math.PI, 0); c.fill();
    for (const [x, col] of [[115, "#d8344a"], [305, "#23a566"]] as const) { c.fillStyle = col; c.beginPath(); c.arc(x, 720, 54, 0, 7); c.fill(); }
  });
  const pw = 1.25, pd = 2.6;
  put("call", plate(pw, pd, 0.16, M.ink, ringing, 0.2), pw, pd, 0.1);
  put("boss", plate(pw, pd * 1.04, 0.16, M.ink, picture("/sys/erp-m-420.webp"), 0.2), pw, pd, 0.1); words("boss", "You", pw, pd * 1.04);

  // The agent: a ball that listens, with a ring of bars that speak.
  const agent = new T.Group(), dish = new T.Mesh(new T.CylinderGeometry(1.32, 1.32, 0.18, 56), M.white), inner = new T.Mesh(new T.CylinderGeometry(0.82, 0.82, 0.1, 48), M.pale);
  dish.position.y = 0.09; inner.position.y = 0.22; const ball = new T.Mesh(new T.SphereGeometry(0.5, 40, 28), new T.MeshStandardMaterial({ color: BLUE, roughness: 0.35 })); ball.position.y = 0.78;
  const BARS = 36, bars = new T.InstancedMesh(new RoundedBoxGeometry(0.085, 1, 0.085, 2, 0.04), M.blue, BARS); agent.add(dish, inner, ball, bars); put("agent", agent, 2.6, 2.6); words("agent", "AI on the phone", 2.6, 2.6);
  const D = new T.Object3D();
  const speak = (t: number, loud: number) => {
    for (let i = 0; i < BARS; i++) {
      const a = (i / BARS) * Math.PI * 2, h = 0.12 + loud * (0.32 + 0.3 * Math.sin(t * 7 + i * 1.7) + 0.2 * Math.sin(t * 11.3 + i * 0.6)) ;
      D.position.set(Math.cos(a) * 1.07, 0.18 + Math.max(0.1, h) / 2, Math.sin(a) * 1.07); D.scale.set(1, Math.max(0.1, h), 1); D.rotation.y = -a; D.updateMatrix(); bars.setMatrixAt(i, D.matrix);
    }
    bars.instanceMatrix.needsUpdate = true; ball.scale.setScalar(1 + loud * 0.07 * Math.sin(t * 9));
  };

  const sw = 3.9, sd = 2.44, card = (w: number, d: number, src: string) => { const g = plate(w, d, 0.12, M.white, picture(src)); border(g, w, d, 0.12); border(g, w, d, -0.006); return g; };
  if (plan.at.sales) { put("sales", card(sw, sd, "/sys/crm-1-1440.webp"), sw, sd); words("sales", "Sales", sw, sd); }
  const cw = 3.7 * (tall() ? 0.9 : 1), cd = 2.31 * (tall() ? 0.9 : 1); put("pos", card(cw, cd, "/sys/pos-1-1440.webp"), cw, cd); words("pos", "Shop counter", cw, cd);

  // Stock: boxes on a pallet. They also come in from the factory on a belt.
  const box = new RoundedBoxGeometry(0.62, 0.5, 0.62, 2, 0.035), crate = (n: number) => { const g = new T.Group(), b = new T.InstancedMesh(box, M.box, n), t = new T.InstancedMesh(new T.BoxGeometry(0.13, 0.505, 0.625), M.tape, n); g.add(b, t); return { g, b, t }; };
  const stock = new T.Group(); stock.add(plate(2.5, 2.5, 0.14, M.white, null)); const high = [3, 2, 1, 2, 3, 2, 1, 1, 2], pile = crate(high.reduce((a, b) => a + b, 0)); let n = 0;
  high.forEach((h, i) => { for (let y = 0; y < h; y++) { D.scale.set(1, 1, 1); D.rotation.set(0, 0, 0); D.position.set(((i % 3) - 1) * 0.74, 0.4 + y * 0.51, (Math.floor(i / 3) - 1) * 0.74); D.updateMatrix(); pile.b.setMatrixAt(n, D.matrix); pile.t.setMatrixAt(n++, D.matrix); } });
  border(stock, 2.5, 2.5, 0.14); { const one = new T.EdgesGeometry(new T.BoxGeometry(0.62, 0.5, 0.62)).attributes.position!.array, all: number[] = []; high.forEach((h, i) => { for (let y = 0; y < h; y++) for (let k = 0; k < one.length; k += 3) all.push(one[k]! + ((i % 3) - 1) * 0.74, one[k + 1]! + 0.4 + y * 0.51, one[k + 2]! + (Math.floor(i / 3) - 1) * 0.74); }); const l = new T.BufferGeometry(); l.setAttribute("position", new T.Float32BufferAttribute(all, 3)); stock.add(new T.LineSegments(l, thin)); }
  stock.add(pile.g); put("stock", stock, 2.5, 2.5); words("stock", "Stock", 2.5, 2.5);
  const belt = crate(3); const F = plan.at.factory, K = plan.at.stock!;
  if (F) {
    const g = new T.Group(), house = new T.Mesh(new T.BoxGeometry(2.2, 1.5, 1.7), M.white), roof = new T.Mesh(new RoundedBoxGeometry(2.36, 0.16, 1.86, 2, 0.06), M.blue), gate = new T.Mesh(new T.PlaneGeometry(0.95, 0.8), new T.MeshBasicMaterial({ color: "#7fb0f5" })), pipe = new T.Mesh(new T.CylinderGeometry(0.16, 0.2, 0.8, 20), M.white);
    house.position.y = 0.75; roof.position.y = 1.56; gate.position.set(0, 0.52, 0.853); pipe.position.set(-0.65, 2, -0.3); const line = edges(house.geometry); line.position.y = 0.75; g.add(house, line, roof, gate, pipe); put("factory", g, 2.3, 1.8);
    const long = K[1] - F[1] - 2.1, rail = plate(1.1, long, 0.12, M.pale, null, 0.08); rail.position.set(F[0], 0.02, F[1] + 0.85 + long / 2); world.add(rail, belt.g);
    const W = 1024, tex = canvasTexture(W, 128, (c) => { c.font = "600 78px 'IBM Plex Sans Variable', sans-serif"; c.fillStyle = INK; c.textBaseline = "middle"; c.fillText("Factory", 4, 64); });
    const m = new T.Mesh(new T.PlaneGeometry(4.1, 0.51), new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })); m.rotation.set(-Math.PI / 2, 0, 0); m.position.set(F[0] - 2.75 + 2.05, 0.02, F[1] + 1.35); world.add(m);
  }
  const move = (t: number) => {
    if (!F) return; const from = F[1] + 0.6, to = K[1] - 1.35;
    for (let i = 0; i < 3; i++) { const k = (t * 0.12 + i / 3) % 1; D.scale.setScalar(k < 0.04 ? k * 25 : k > 0.97 ? (1 - k) * 33 : 1); D.rotation.set(0, 0, 0); D.position.set(F[0], 0.4, from + (to - from) * k); D.updateMatrix(); belt.b.setMatrixAt(i, D.matrix); belt.t.setMatrixAt(i, D.matrix); }
    belt.b.instanceMatrix.needsUpdate = belt.t.instanceMatrix.needsUpdate = true;
  };

  // Wires on the floor, with rounded corners, and what travels along them.
  const runs = plan.wires.filter((w) => w.every).map((w) => {
    const pts = [plan.at[w.from]!, ...w.via, plan.at[w.to]!].map(([x, z]) => new T.Vector3(x, 0.05, z)), path = new T.CurvePath<T.Vector3>(); let last = pts[0]!;
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i]!, next = pts[i + 1]; if (!next) { path.add(new T.LineCurve3(last, p)); break; }
      const r = Math.min(0.45, p.distanceTo(last) / 2, p.distanceTo(next) / 2), a = p.clone().add(last.clone().sub(p).setLength(r)), b = p.clone().add(next.clone().sub(p).setLength(r));
      path.add(new T.LineCurve3(last, a)); path.add(new T.QuadraticBezierCurve3(a, p, b)); last = b;
    }
    world.add(new T.Mesh(new T.TubeGeometry(path as unknown as T.Curve<T.Vector3>, 90, 0.035, 6), M.wire));
    const dots = new T.InstancedMesh(new T.SphereGeometry(0.13, 14, 10), new T.MeshBasicMaterial({ color: w.color }), 7); dots.frustumCulled = false; world.add(dots);
    return { ...w, path, dots, long: path.getLength(), hit: false };
  });
  const V = new T.Vector3();
  const travel = (t: number) => {
    for (const r of runs) {
      const local = (((t - r.offset) % r.every) + r.every) % r.every, head = (local * 4.6) / r.long;
      for (let i = 0; i < 7; i++) { const k = head - (i * 0.17) / r.long, on = k > 0 && k < 1; if (on) r.path.getPoint(k, V); D.rotation.set(0, 0, 0); D.position.set(V.x, 0.1, V.z); D.scale.setScalar(on ? 1 - i * 0.12 : 0.0001); D.updateMatrix(); r.dots.setMatrixAt(i, D.matrix); }
      r.dots.instanceMatrix.needsUpdate = true;
      if (head > 0.93 && !r.hit) { r.hit = true; const n = nodes[r.to]; if (n) n.speed += 1.5; } else if (head < 0.5) r.hit = false;
    }
  };

  let px = 0, py = 0, far = 0, open = 0, sx = 0, sy = 0, raf = 0, on = false, clock = 0, life = 0, before = 0;
  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; const under = matchMedia("(max-width: 1099px)").matches, wide = plan === WIDE;
    // On a desk the scene sits right of the words. On a tablet and a phone it has its own place under them.
    const a = w / h, half = under ? Math.max(wide ? 5 : 3.9, (wide ? 7.7 : 5.94) / a) : Math.max(plan.half, 10 / a), shift = under ? (wide ? -0.9 : 0) : half * a * 0.27, drop = under ? 0.1 : -0.15;
    camera.left = -half * a - shift; camera.right = half * a - shift; camera.top = half + drop; camera.bottom = -half + drop; camera.updateProjectionMatrix(); renderer.setSize(w, h, false); draw();
  };
  const draw = () => {
    const yaw = Math.PI / 4 + sx * 0.16 - open * 0.55, tilt = 0.6155 + sy * 0.09 + open * 0.22, R = 40; if (camera.zoom !== 1 + open * 0.16) { camera.zoom = 1 + open * 0.16; camera.updateProjectionMatrix(); }
    camera.position.set(plan.look[0] + Math.sin(yaw) * Math.cos(tilt) * R, Math.sin(tilt) * R, plan.look[1] + Math.cos(yaw) * Math.cos(tilt) * R); camera.lookAt(plan.look[0], 0, plan.look[1]); renderer.render(scene, camera);
  };
  const frame = (now: number) => {
    raf = on ? requestAnimationFrame(frame) : 0; const dt = Math.min(0.05, (now - before) / 1000 || 0); before = now; clock += dt;
    sx += (px - sx) * dt * 3; sy += (py - sy) * dt * 3; open += (far - open) * Math.min(1, dt * 7);
    for (const k in nodes) { const n = nodes[k]!; n.speed += (-n.bump * 90 - n.speed * 9) * dt; n.bump += n.speed * dt; n.group.position.y = n.base + Math.max(-0.05, n.bump) * 2.2; }
    mid.position.y = 0.32 + open * 0.9 + 0.03 * Math.sin(clock * 1.3); up.position.y = 0.64 + open * 1.9 + 0.06 * Math.sin(clock * 1.3 - 0.4);
    // At the start everything hops once, from the middle outwards.
    for (const k in nodes) { const at = plan.at[k]!, due = Math.hypot(at[0], at[1]) * 0.09; if (life <= due && life + dt > due) nodes[k]!.speed += 2.6; } life += dt;
    const talk = (clock + 1) % 3.6; speak(clock, talk < 2.5 ? 0.9 : 0.15); move(clock); travel(clock); draw();
  };
  await Promise.all(waits);
  clock = 2.3; speak(clock, 0.9); move(clock); travel(clock); await renderer.compileAsync(scene, camera); size();
  return {
    play(v) { if (still || v === on) return; on = v; if (v) { before = performance.now(); raf = requestAnimationFrame(frame); } else cancelAnimationFrame(raf); },
    point(x, y) { px = x; py = y; }, scroll(k) { far = k; }, size,
    stop() { on = false; cancelAnimationFrame(raf); scene.traverse((o) => { const m = o as T.Mesh; m.geometry?.dispose(); const l = m.material ? [m.material].flat() : []; l.forEach((x) => { (x as T.MeshBasicMaterial).map?.dispose(); x.dispose(); }); }); renderer.dispose(); },
  };
}
