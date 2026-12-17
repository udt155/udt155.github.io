/**
 * Humanoid: an upper-body robot behind a work table, two three-joint arms,
 * four blocks. Point at a block and the arm on that side reaches, grips and
 * lifts it; the block rides the hand wherever the pointer goes; hold still and
 * the hand sets it down there, on the table or on another block. Both arms
 * solve their joints by inverse kinematics, clamped to their reach. The slider
 * is the arm length.
 */
const {
  Cam, clamp, facing, fit, hull, open, poly, prism, proj, rings, rrect, unproj,
  spring, stepS, tween, tset, tval, tdone, mk, place, pointer, put, register, disposer, solid,
} = HL;

const T = 96, TX = -15, TY = -15, SH = 66, SW = 15, FL = 8, BS = 15, BH = 13, DWELL = 650;
const D = [Math.SQRT1_2, Math.SQRT1_2], LAT = [Math.SQRT1_2, -Math.SQRT1_2];
const depth = (p) => 0.612 * (p[0] + p[1]) + 0.5 * p[2];

/** A capsule between world points a and b, radius r: its silhouette, and one crease along its top. */
function capsule(P, a, b, r) {
  const pts = [];
  for (const e of [a, b]) for (const [dz, s] of [[-r, 0], [-0.7 * r, 0.71], [0, 1], [0.7 * r, 0.71], [r, 0]]) {
    if (!s) { pts.push(P(e[0], e[1], e[2] + dz)); continue; }
    for (let k = 0; k < 16; k++) { const q = (k / 16) * 2 * Math.PI; pts.push(P(e[0] + s * r * Math.cos(q), e[1] + s * r * Math.sin(q), e[2] + dz)); }
  }
  return { sil: poly(hull(pts)), crease: open([P(a[0], a[1], a[2] + r * 0.55), P(b[0], b[1], b[2] + r * 0.55)]) };
}
/** A rounded rectangle turned to face the table: u runs along LAT, v along D. */
const turned = (ring, cx, cy) => ring.map((s) => ({ ...s, u: cx + s.u * LAT[0] + s.v * D[0], v: cy + s.u * LAT[1] + s.v * D[1], nu: s.nu * LAT[0] + s.nv * D[0], nv: s.nu * LAT[1] + s.nv * D[1] }));

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.55);
  fit(C, [[-6, -6, -6], [T + 6, T + 6, -6], [T + 6, -6, -6], [-6, T + 6, -6], [TX, TY, SH + 34]], 200, 160);
  const P = proj(C), front = facing(C);
  let L = value, over = null, overBlock = null, still = 0, hold = null, phase = "idle", placed = null, moved = false, aimAt = null, clock = 0, ptr = [0, 0], from = [0, 0];

  const g = mk("g", {}, svg);
  // the body stands behind the table's far corner; the plate, painted after it, hides its lower half
  const torso = solid(g), neck = solid(g), head = solid(g);
  put(torso, prism(P, front, turned(rrect(-SW - 3, -9, SW + 3, 9, 8, 6), TX, TY), turned(rrect(-SW - 1.6, -7.6, SW + 1.6, 7.6, 6.6, 6), TX, TY), -40, SH + 4));
  put(neck, capsule(P, [TX, TY, SH + 4], [TX, TY, SH + 12], 4));
  put(head, capsule(P, [TX, TY, SH + 22], [TX, TY, SH + 25], 10));
  const visor = mk("path", { class: "nf", d: open([-5, -2, 1, 4, 7].map((k) => P(TX + D[0] * 9.4 + LAT[0] * k, TY + D[1] * 9.4 + LAT[1] * k, SH + 24))) }, g);
  for (const [z, w] of [[SH - 16, SW - 2], [14, SW - 4]]) mk("path", { class: "nf lo", d: open([-1, -0.5, 0, 0.5, 1].map((k) => P(TX + D[0] * 9 + LAT[0] * w * k, TY + D[1] * 9 + LAT[1] * w * k, z - 3 * (1 - k * k)))) }, g);
  const [tr, ti] = rings(-6, -6, T + 6, T + 6, 10, 2.2);
  put(solid(g), prism(P, front, tr, ti, -6, 0));
  const live = mk("g", {}, g);

  const blocks = [[50, 16], [72, 46], [20, 52], [44, 70]].map(([x, y], i) => ({ i, x, y, z: 0, el: solid(live), d: 0 }));
  const arms = [-1, 1].map((side) => {
    const sh = [TX + LAT[0] * SW * side, TY + LAT[1] * SW * side, SH];
    const rest = [TX + D[0] * 44 + LAT[0] * 24 * side, TY + D[1] * 44 + LAT[1] * 24 * side, 36];
    const parts = ["ball", "up", "fore", "wrist", "f1", "f2"].map((n) => ({ n, el: solid(live), d: 0 }));
    const dots = [0, 1, 2].map(() => mk("circle", { r: 1.4, class: "dot m" }, live));
    return { side, sh, rest, parts, dots, x: spring(rest[0]), y: spring(rest[1]), z: spring(rest[2]), grip: tween(1) };
  });

  /** clamps a wrist target into an arm's reach */
  function reach(a, x, y, z) {
    const dx = x - a.sh[0], dy = y - a.sh[1], r = Math.hypot(dx, dy) || 1, dz = z - a.sh[2];
    const rmax = Math.sqrt(Math.max(1, (1.9 * L) ** 2 - dz * dz)), f = Math.min(1, rmax / r);
    return [a.sh[0] + dx * f, a.sh[1] + dy * f, z];
  }
  const aim = (a, p) => { const q = reach(a, p[0], p[1], p[2]); a.x.t = q[0]; a.y.t = q[1]; a.z.t = q[2]; };
  const arrived = (a) => Math.hypot(a.x.x - a.x.t, a.y.x - a.y.t, a.z.x - a.z.t) < 1.2;
  const sideOf = (x, y) => ((x - TX) * LAT[0] + (y - TY) * LAT[1] >= 0 ? 1 : 0);
  /** the highest block a block set down at x, y would land on, or null for the table */
  const topAt = (x, y, skip) => blocks.reduce((m, b) => (b !== skip && Math.abs(b.x - x) < BS && Math.abs(b.y - y) < BS && (!m || b.z > m.z) ? b : m), null);

  function drawArm(a, now) {
    const w = [a.x.x, a.y.x, a.z.x], dx = w[0] - a.sh[0], dy = w[1] - a.sh[1], r = Math.hypot(dx, dy) || 1, dz = w[2] - a.sh[2];
    const Dd = clamp(Math.hypot(r, dz), 8, 1.98 * L), al = Math.atan2(dz, r), be = Math.acos(clamp(Dd / (2 * L), -1, 1));
    const out = 5 * a.side, el = [a.sh[0] + (dx / r) * L * Math.cos(al - be) + LAT[0] * out, a.sh[1] + (dy / r) * L * Math.cos(al - be) + LAT[1] * out, a.sh[2] + L * Math.sin(al - be)];
    const px = -dy / r, py = dx / r, o = tval(a.grip, now) * 3.2 + BS / 2 - 1.2 * (1 - tval(a.grip, now));
    const set = (n, p, q, rad) => { const part = a.parts.find((s) => s.n === n); put(part.el, capsule(P, p, q, rad)); part.d = depth([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2]); };
    set("ball", a.sh, a.sh, 5.4);
    set("up", a.sh, el, 4.4);
    set("fore", el, w, 3.6);
    set("wrist", [w[0] - px * (o + 1.5), w[1] - py * (o + 1.5), w[2]], [w[0] + px * (o + 1.5), w[1] + py * (o + 1.5), w[2]], 2.2);
    for (const [n, s] of [["f1", -1], ["f2", 1]]) set(n, [w[0] + px * o * s, w[1] + py * o * s, w[2] - 1], [w[0] + px * o * s, w[1] + py * o * s, w[2] - FL], 1.1);
    [a.sh, el, w].forEach((p, i) => place(a.dots[i], P(p[0], p[1], p[2])));
    return w;
  }

  function draw(now) {
    const hands = arms.map((a) => drawArm(a, now));
    if (hold) { const w = hands[hold.arm]; hold.b.x = w[0]; hold.b.y = w[1]; hold.b.z = w[2] - FL + 2 - BH; }
    for (const b of blocks) {
      const [ring, inner] = rings(b.x - BS / 2, b.y - BS / 2, b.x + BS / 2, b.y + BS / 2, 3, 1.1);
      put(b.el, prism(P, front, ring, inner, b.z, b.z + BH));
      b.d = depth([b.x, b.y, b.z + BH / 2]) - 1.5;
    }
    const items = blocks.map((b) => ({ d: b.d, nodes: [b.el.g] }));
    for (const a of arms) for (const p of a.parts) items.push({ d: p.d, nodes: [p.el.g] });
    items.sort((p, q) => p.d - q.d).forEach((it) => live.append(...it.nodes));
    arms.forEach((a) => live.append(...a.dots));
    const lit = hold ? hold.b : overBlock || (over ? null : blocks[0]);
    blocks.forEach((b) => b.el.sil.classList.toggle("hi", b === lit));
  }

  /** the pick-and-place cycle: reach, grip, carry, wait for the pointer to rest, set down, let go */
  function think(now) {
    if (!hold && overBlock && phase !== "release") {
      const a = arms[sideOf(overBlock.x, overBlock.y)], k = arms.indexOf(a);
      aim(a, [overBlock.x, overBlock.y, overBlock.z + BH + FL - 2]);
      tset(a.grip, 1, now, 0);
      const q = reach(a, overBlock.x, overBlock.y, overBlock.z + BH + FL - 2), ok = Math.hypot(q[0] - overBlock.x, q[1] - overBlock.y) < 1;
      if (!ok) read.textContent = `block ${overBlock.i + 1} · far`;
      if (arrived(a) && ok) { hold = { arm: k, b: overBlock }; tset(a.grip, 0, now, 0); phase = "carry"; moved = false; from = ptr; read.textContent = `grip ${overBlock.i + 1}`; }
    } else if (hold) {
      const a = arms[hold.arm], p = aimAt || [hold.b.x, hold.b.y];
      let q = reach(a, p[0], p[1], 0), base = 0;
      const under = topAt(q[0], q[1], hold.b);
      if (under) { q = [under.x, under.y]; base = under.z + BH; } // set it squarely on the block below
      if (Math.hypot(reach(a, q[0], q[1], base + BH + FL - 2)[0] - q[0], reach(a, q[0], q[1], base + BH + FL - 2)[1] - q[1]) > 1) q = reach(a, p[0], p[1], 0), base = 0;
      if (phase === "carry") { aim(a, [q[0], q[1], base + BH + FL + 16]); if (moved && now - still > DWELL && arrived(a)) phase = "lower"; }
      if (phase === "lower") { aim(a, [q[0], q[1], base + BH + FL - 2]); if (arrived(a)) { hold.b.z = base; placed = hold.b; hold = null; tset(a.grip, 1, now, 0); phase = "release"; still = now; read.textContent = "placed"; } }
    } else if (phase === "release" && now - still > 300) phase = "idle";
    const busy = hold ? hold.arm : overBlock && phase === "idle" ? sideOf(overBlock.x, overBlock.y) : -1;
    arms.forEach((a, k) => { if (k !== busy && !(phase === "release" && !arrived(a))) aim(a, a.rest); });
  }

  const B = register(stage, (dt, now) => {
    clock = now;
    think(now);
    let m = false;
    for (const a of arms) { if (stepS(a.x, dt) | stepS(a.y, dt) | stepS(a.z, dt)) m = true; if (!tdone(a.grip, now)) m = true; }
    draw(now);
    return m || !!hold || !!overBlock || phase !== "idle";
  });
  bag.add(B.unregister);

  bag.add(pointer(stage, {
    move: (p) => {
      over = unproj(C, p[0], p[1], 0);
      aimAt = unproj(C, p[0], p[1], BH);
      still = clock; ptr = p;
      if (Math.hypot(p[0] - from[0], p[1] - from[1]) > 8) moved = true; // a carry starts once the pointer has really moved
      const under = (b) => { const q = unproj(C, p[0], p[1], b.z + BH); return Math.abs(q[0] - b.x) < BS / 2 + 2 && Math.abs(q[1] - b.y) < BS / 2 + 2; };
      if (placed && !under(placed)) placed = null; // a block just set down waits for the pointer to leave it
      const tops = blocks.filter((b) => !(hold && hold.b === b) && b !== placed && under(b));
      overBlock = hold ? null : tops.length ? tops.reduce((a, b) => (b.d > a.d ? b : a)) : null;
      if (!hold) read.textContent = overBlock ? `block ${overBlock.i + 1}` : "reach";
      B.wake();
    },
    leave: () => { over = null; overBlock = null; aimAt = null; still = 0; moved = true; if (!hold) read.textContent = "rest"; B.wake(); },
  }));
  bag.add(() => svg.replaceChildren());
  read.textContent = "rest";
  draw(0);

  return { set: (v) => { L = v; B.wake(); }, destroy: bag.dispose };
}

hairline({
  name: "humanoid",
  means: "A two-armed humanoid picks up the block under the pointer, carries it, and sets it down where the pointer rests.",
  rules: [1, 3, 4, 5],
  range: [50, 60, 70],
  tour: [[228, 223], [279, 228], [279, 211], [228, 240], null],
  mount,
});
