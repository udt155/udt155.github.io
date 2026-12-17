/**
 * Arm: a three-joint robot arm on a work table with three blocks. The pointer
 * is projected onto the table; the gripper follows it on a spring, the arm
 * solving its two links by inverse kinematics, clamped to its reach. Over a
 * block the gripper drops and closes, and the block takes the bright stroke.
 * At rest the arm hovers over the first block. The slider is the link length.
 */
const {
  Cam, clamp, facing, fit, hull, open, poly, prism, proj, rings, rrect, unproj,
  spring, stepS, tween, tset, tval, tdone, mk, place, pointer, put, register, disposer, solid,
} = HL;

const T = 140, BX = 30, BY = 30, H0 = 22, RB = 10, FL = 9;
const BLOCKS = [[98, 54, 16], [58, 102, 10], [108, 106, 22]];

/** depth toward the viewer at the 2:1 view: larger is nearer */
const depth = (p) => 0.612 * (p[0] + p[1]) + 0.5 * p[2];

/** A capsule between world points a and b, radius r: a silhouette and one crease along its top. */
function capsule(P, a, b, r) {
  const pts = [];
  for (const e of [a, b]) for (const [dz, s] of [[-r, 0], [-0.7 * r, 0.71], [0, 1], [0.7 * r, 0.71], [r, 0]]) {
    if (!s) { pts.push(P(e[0], e[1], e[2] + dz)); continue; }
    for (let k = 0; k < 16; k++) { const q = (k / 16) * 2 * Math.PI; pts.push(P(e[0] + s * r * Math.cos(q), e[1] + s * r * Math.sin(q), e[2] + dz)); }
  }
  const up = r * 0.55;
  return { sil: poly(hull(pts)), crease: open([P(a[0], a[1], a[2] + up), P(b[0], b[1], b[2] + up)]) };
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.68);
  fit(C, [[-6, -6, -6], [T + 6, T + 6, -6], [T + 6, -6, -6], [-6, T + 6, -6], [BX, BY, 92]], 200, 166);
  const P = proj(C), front = facing(C);
  let L = value, over = null, overBlock = null, pick = 0;

  const g = mk("g", {}, svg);
  const [tr, ti] = rings(-6, -6, T + 6, T + 6, 10, 2.2);
  put(solid(g), prism(P, front, tr, ti, -6, 0));
  // a dashed reach circle on the table, under everything that stands on it
  const reachEl = mk("path", { class: "dash nf" }, g);

  const blocks = BLOCKS.map(([x, y, h], i) => {
    const [ring, inner] = rings(x - 9, y - 9, x + 9, y + 9, 3, 1.1);
    const el = solid(g);
    put(el, prism(P, front, ring, inner, 0, h));
    return { i, x, y, h, el, d: depth([x, y, h / 2]) };
  });

  // the arm: pedestal, turret, shoulder axle, two links, wrist, two fingers, joint dots
  const arm = mk("g", {}, g);
  const ped = solid(arm), tur = solid(arm);
  const [pr, pi] = [rrect(BX - RB, BY - RB, BX + RB, BY + RB, RB, 8), rrect(BX - RB + 1.6, BY - RB + 1.6, BX + RB - 1.6, BY + RB - 1.6, RB - 1.6, 8)];
  put(ped, prism(P, front, pr, pi, 0, 6));
  const [qr, qi] = [rrect(BX - 7, BY - 7, BX + 7, BY + 7, 7, 8), rrect(BX - 5.8, BY - 5.8, BX + 5.8, BY + 5.8, 5.8, 8)];
  put(tur, prism(P, front, qr, qi, 6, H0 - 4));
  const parts = ["axle", "l1", "l2", "wrist", "f1", "f2"].map((n) => ({ n, el: solid(arm), d: 0 }));
  const by = Object.fromEntries(parts.map((p) => [p.n, p]));
  const dots = [0, 1, 2].map(() => mk("circle", { r: 1.5, class: "dot m" }, arm));

  const sx = spring(BLOCKS[0][0]), sy = spring(BLOCKS[0][1]), sz = spring(BLOCKS[0][2] + FL + 5);
  const grip = tween(1);
  let drawn = "", order = "";

  function solve(now) {
    let dx = sx.x - BX, dy = sy.x - BY, r = Math.hypot(dx, dy) || 1;
    const zw = sz.x, rel = zw - H0, rmax = Math.sqrt(Math.max(1, (1.94 * L) ** 2 - rel * rel));
    const rr = clamp(r, 18, rmax), ux = dx / r, uy = dy / r;
    const D = Math.hypot(rr, rel), a = Math.atan2(rel, rr), b = Math.acos(clamp(D / (2 * L), -1, 1));
    const sh = [BX, BY, H0], el = [BX + ux * L * Math.cos(a + b), BY + uy * L * Math.cos(a + b), H0 + L * Math.sin(a + b)];
    const wr = [BX + ux * rr, BY + uy * rr, zw];
    const o = (tval(grip, now) * 2.6) + 1.4, px = -uy, py = ux;
    return { sh, el, wr, ux, uy, px, py, o };
  }

  function draw(now) {
    const k = solve(now);
    const key = [k.wr, k.el, k.o].flat().map((v) => v.toFixed(2)).join();
    if (key === drawn) return;
    drawn = key;
    const { sh, el, wr, px, py, o } = k;
    const set = (n, a, b, r) => { const p = by[n]; put(p.el, capsule(P, a, b, r)); p.d = depth([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]); };
    set("axle", [sh[0] - px * 7, sh[1] - py * 7, sh[2]], [sh[0] + px * 7, sh[1] + py * 7, sh[2]], 4.2);
    set("l1", sh, el, 3.6);
    set("l2", el, wr, 3);
    set("wrist", [wr[0] - px * 4.5, wr[1] - py * 4.5, wr[2]], [wr[0] + px * 4.5, wr[1] + py * 4.5, wr[2]], 2.4);
    for (const [n, s] of [["f1", -1], ["f2", 1]]) {
      const fx = wr[0] + px * o * s, fy = wr[1] + py * o * s;
      set(n, [fx, fy, wr[2] - 1], [fx, fy, wr[2] - FL], 1.1);
    }
    by.axle.d = Math.min(by.axle.d, by.l1.d - 0.01);
    by.wrist.d = Math.min(by.wrist.d, by.f1.d + 0.5, by.f2.d + 0.5);
    [sh, el, wr].forEach((p, i) => place(dots[i], P(p[0], p[1], p[2])));
    // the arm's own parts, back to front, then the joint dots on top
    const sorted = parts.slice().sort((a, b) => a.d - b.d);
    sorted.forEach((p) => arm.append(p.el.g));
    dots.forEach((d) => arm.append(d));
    // the arm between the blocks it stands behind and those in front of it
    const ad = depth(wr) - 4, behind = blocks.filter((b) => b.d < ad);
    const ord = behind.map((b) => b.i).join();
    if (ord !== order) {
      order = ord;
      const last = behind.length ? behind.reduce((a, b) => (b.d > a.d ? b : a)) : null;
      if (last) last.el.g.after(arm); else reachEl.after(arm);
    }
  }

  function drawReach() {
    const R = Math.min(1.94 * L, Math.hypot(T, T)), pts = [];
    for (let q = 0.08; q <= Math.PI / 2 - 0.08; q += 0.05) pts.push(P(BX + R * Math.cos(q), BY + R * Math.sin(q), 0));
    reachEl.setAttribute("d", open(pts));
  }

  function mark() {
    const fingers = pick < 0;
    blocks.forEach((b) => b.el.sil.classList.toggle("hi", b.i === pick));
    by.f1.el.sil.classList.toggle("hi", fingers);
    by.f2.el.sil.classList.toggle("hi", fingers);
  }

  const B = register(stage, (dt, now) => {
    let m = stepS(sx, dt) | stepS(sy, dt) | stepS(sz, dt);
    if (!tdone(grip, now)) m = true;
    draw(now);
    return !!m;
  });
  bag.add(B.unregister);

  function retarget() {
    const now = performance.now();
    if (!over) { pick = 0; sx.t = BLOCKS[0][0]; sy.t = BLOCKS[0][1]; sz.t = BLOCKS[0][2] + FL + 5; tset(grip, 1, now, 0); read.textContent = "rest"; }
    else {
      const x = clamp(over[0], 0, T), y = clamp(over[1], 0, T);
      const hit = overBlock;
      const reach = hit ? Math.hypot(hit.x - BX, hit.y - BY) <= 1.94 * L : false;
      pick = hit && reach ? hit.i : -1;
      sx.t = hit ? hit.x : x; sy.t = hit ? hit.y : y;
      const d0 = Math.hypot(x - BX, y - BY) || 1, f = Math.min(1, (1.86 * L) / d0);
      if (!hit) { sx.t = BX + (x - BX) * f; sy.t = BY + (y - BY) * f; }
      const near = blocks.reduce((m, b) => (Math.hypot(sx.t - b.x, sy.t - b.y) < 22 ? Math.max(m, b.h + FL + 5) : m), FL + 4);
      sz.t = hit ? hit.h + FL + 1 : near;
      tset(grip, pick >= 0 ? 0 : 1, now, 0);
      read.textContent = pick >= 0 ? `grasp ${pick + 1}` : hit ? `block ${hit.i + 1} · far` : `reach ${Math.round(Math.min(1, Math.hypot(x - BX, y - BY) / (1.94 * L)) * 100)}%`;
    }
    mark();
    B.wake();
  }

  bag.add(pointer(stage, {
    move: (p) => {
      over = unproj(C, p[0], p[1], 0);
      // a block is hit on its own rest top, the nearest first, so a tall one in front wins
      const tops = blocks.filter((b) => { const q = unproj(C, p[0], p[1], b.h); return Math.abs(q[0] - b.x) < 10 && Math.abs(q[1] - b.y) < 10; });
      overBlock = tops.length ? tops.reduce((a, b) => (b.d > a.d ? b : a)) : null;
      retarget();
    },
    leave: () => { over = null; overBlock = null; retarget(); },
  }));
  bag.add(() => svg.replaceChildren());
  drawReach(); mark(); draw(performance.now()); read.textContent = "rest";

  return {
    set: (v) => { L = v; drawn = ""; drawReach(); retarget(); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "arm",
  means: "A robot arm solves its joints to put the gripper under the pointer, and grasps the block it reaches.",
  rules: [1, 3, 4, 5],
  range: [40, 50, 60],
  tour: [[202, 219], [148, 205], [262, 180], null],
  mount,
});
