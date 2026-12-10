/**
 * Charts: an analytics board, a week of stacked bars along the back and a
 * pie chart in front of them. Each bar is a day's visits, and its lower
 * block is the share that ended in a purchase. The bar under the pointer
 * opens: its visits lift off the purchases, the bars beside it open a little,
 * staggered from it. At rest the best day stands open, its purchases bright.
 * The pie's three wedges stand at three heights and never move. The slider
 * is how far a bar opens.
 *
 * Picking takes the bar whose resting centre is nearest the pointer on
 * screen, so a bar opening cannot change the choice.
 */
const {
  Cam, facing, fillet, fit, prism, proj, rings, tdone, tset, tval, tween,
  disposer, mk, pointer, put, register, solid,
} = HL;

const N = 7, BW = 12, STEP = 18, BX = 9, BY0 = 8, BY1 = BY0 + BW, W = BX * 2 + (N - 1) * STEP + BW, D = 84;
const VISITS = [22, 30, 26, 36, 32, 46, 40], BUY = [7, 10, 8, 13, 10, 18, 14];
const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const BEST = 5, SIDE = [1, 0.35, 0.12, 0];
const DC = [W / 2 - 4, 56], PR = 22, SLICES = [[0.46, 5], [0.32, 8], [0.22, 12]];

/** A pie wedge from angle a0 to a1, pushed out from the centre by `out`, filleted, as a ring with outward normals so `facing` works. */
function wedge(a0, a1, r, out) {
  const m = (a0 + a1) / 2, cx = DC[0] + out * Math.cos(m), cy = DC[1] + out * Math.sin(m), n = 16;
  const pts = [[cx, cy]];
  for (let k = 0; k <= n; k++) { const a = a0 + ((a1 - a0) * k) / n; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
  const f = fillet(pts, pts.map((_, k) => (k === 0 ? 1.4 : k === 1 || k === n + 1 ? 1.8 : 0)), 3), len = f.length;
  // the wedge runs counter-clockwise on the ground, so the outward normal is the tangent turned right
  return f.map((p, k) => {
    const a = f[(k + len - 1) % len], b = f[(k + 1) % len], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1;
    return { u: p[0], v: p[1], nu: ty / l, nv: -tx / l };
  });
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let GAP = value;

  const C = Cam(45, 0.5, 1.72);
  fit(C, [[0, 0, -5], [W, D, -5], [W, 0, -5], [0, D, -5], [0, 0, 66], [W, 0, 66]], 200, 166);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);

  // the board
  const [br, bi] = rings(0, 0, W, D, 7, 2);
  put(solid(g), prism(P, front, br, bi, -5, 0));

  // the bars, back to front along x: purchases below, visits above
  const bars = [];
  for (let i = 0; i < N; i++) {
    const x0 = BX + i * STEP, [ring, inner] = rings(x0, BY0, x0 + BW, BY1, 2, 0.9);
    const grp = mk("g", {}, g), buy = solid(grp), vis = solid(grp);
    put(buy, prism(P, front, ring, inner, 0, BUY[i]));
    bars.push({ ring, inner, buy, vis, k: tween(i === BEST ? 1 : 0), drawn: NaN, cx: x0 + BW / 2 });
  }

  // the pie, in front of every bar: three wedges pulled apart, at three heights, painted far to near
  let a = -Math.PI * 0.75;
  const parts = SLICES.map(([share, h]) => {
    const a0 = a, a1 = a + share * Math.PI * 2, mid = (a0 + a1) / 2;
    a = a1;
    return { a0, a1, h, depth: Math.cos(mid) + Math.sin(mid) };
  }).sort((p, q) => p.depth - q.depth);
  for (const { a0, a1, h } of parts) put(solid(g), prism(P, front, wedge(a0, a1, PR, 2.2), wedge(a0 + 0.06, a1 - 0.06, PR - 1.2, 2.2 + 1), 0, h));

  function draw(b, i, k) {
    if (k === b.drawn) return;
    b.drawn = k;
    const z = BUY[i] + 0.6 + k * GAP;
    put(b.vis, prism(P, front, b.ring, b.inner, z, z + VISITS[i] - BUY[i]));
  }

  const B = register(stage, (_dt, now) => {
    let m = false;
    bars.forEach((b, i) => { draw(b, i, tval(b.k, now)); if (!tdone(b.k, now)) m = true; });
    return m;
  });
  bag.add(B.unregister);

  // Hit test: the bars' resting centres, on screen. Nearest in x, within reach in y.
  const centres = bars.map((b, i) => P(b.cx, (BY0 + BY1) / 2, VISITS[i] / 2));
  function hit([x, y]) {
    let best = -1, bd = Infinity;
    centres.forEach((c, i) => { const dd = Math.abs(c[0] - x); if (dd < bd) { bd = dd; best = i; } });
    const c = centres[best];
    return bd < STEP && y > c[1] - 70 && y < c[1] + 50 ? best : -1;
  }

  let act = null;
  /** Opens bar a, and its neighbours a little, staggered outwards; -1 returns to rest. */
  function setActive(sel) {
    if (sel === act) return;
    act = sel;
    const now = performance.now(), from = sel >= 0 ? sel : BEST;
    bars.forEach((b, i) => {
      const d = Math.abs(i - (sel >= 0 ? sel : BEST)), k = sel < 0 ? (i === BEST ? 1 : 0) : SIDE[Math.min(d, 3)];
      tset(b.k, k, now, Math.abs(i - from) * 45);
      b.buy.sil.classList.toggle("hi", sel < 0 ? i === BEST : i === sel);
    });
    read.textContent = sel < 0 ? "rest" : DAYS[sel];
    B.wake();
  }
  setActive(-1);

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { GAP = v; bars.forEach((b) => (b.drawn = NaN)); B.wake(); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "charts",
  means: "A week of stacked bars and a pie chart: the bar under the pointer opens, lifting its visits off what was bought.",
  rules: [1, 2, 5, 9],
  range: [8, 13, 18],
  tour: [[190, 128], [278, 157], [234, 136], null],
  mount,
});
