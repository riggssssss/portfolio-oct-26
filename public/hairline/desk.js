/**
 * Desk: a desk organiser with four compartments, everything the shop is run
 * with in one place: a stack of order slips, two boxed products, a stack of
 * envelopes and a settings dial. The compartment under the pointer lifts what
 * it holds out of the tray; its neighbours lift a little, staggered from it.
 * At rest the order slips stand half out, bright. The slider is the lift.
 *
 * Picking takes the compartment whose resting centre is nearest the pointer
 * on screen, so contents rising cannot change the choice.
 */
const {
  Cam, circ, facing, fit, hull, open, poly, prism, proj, ringAt, rings, rrect, run, seg,
  tdone, tset, tval, tween, disposer, mk, pointer, put, register, solid,
} = HL;

const N = 4, WT = 2.4, CW = 38, W = N * CW + 2 * WT, D = 58, WH = 9, WR = 6;
const NAMES = ["orders", "products", "messages", "settings"];
const REST = 0, REST_K = 0.55, SIDE = [1, 0.22, 0.08, 0];

/** A run of points ordered left to right on screen. */
const LR = (pts) => (pts[0][0] <= pts[pts.length - 1][0] ? pts : pts.slice().reverse());

/** The tray, which never moves: `far` is painted before the contents, `near` after them. */
function tray(P, front, outer, inner) {
  const far = [
    [poly(hull(ringAt(P, outer, 0).concat(ringAt(P, outer, WH)))), "sil"],
    [poly(ringAt(P, inner, WH)), "nf"],
    [open(ringAt(P, run(inner, (q) => !front(q)), 1.5)), "nf lo"],
  ];
  const iF = LR(ringAt(P, run(inner, front), WH)), oT = LR(ringAt(P, run(outer, front), WH)), oB = LR(ringAt(P, run(outer, front), 0));
  const near = [
    [poly([...iF, oT[oT.length - 1], ...oB.slice().reverse(), oT[0]]), "fo"],
    [open(oT), "nf lo"],
    [open(iF), "nf"],
    [open([oT[0], ...oB, oT[oT.length - 1]]), "nf sil"],
  ];
  return { far, near };
}

/** A rounded block, and the marks on its top as a function of P and height. */
const block = (x0, y0, x1, y1, r, b, z0, z1, marks) => {
  const [ring, inner] = rings(x0, y0, x1, y1, r, b);
  return { ring, inner, z0, z1, marks };
};
const disc = (cx, cy, R, b, z0, z1, marks) => {
  const at = (q) => ({ ...q, u: q.u + cx, v: q.v + cy });
  return { ring: circ(R, 40).map(at), inner: circ(R - b, 40).map(at), z0, z1, marks };
};

/** What compartment i holds, back to front, centred on (cx, cy). */
function contents(i, cx, cy) {
  if (i === 0) {
    // order slips: three sheets, each a little off the one under it; ruled lines on the top one
    return [0, 1, 2].map((k) => {
      const x0 = cx - 12 + k * 1.4, y0 = cy - 16 - k * 1.2, x1 = x0 + 24, y1 = y0 + 31, z = k * 2.2;
      return block(x0, y0, x1, y1, 1.6, 0.7, z, z + 1.6, k < 2 ? null : (P, h) =>
        [8, 13, 18, 23].map((v, n) => seg(P(x0 + 4, y0 + v, h), P(x1 - (n === 3 ? 11 : 4), y0 + v, h))).join(""));
    });
  }
  if (i === 1) {
    // two boxed products, each with a strip of tape over its lid
    const tape = (x, y0, y1) => (P, h) => seg(P(x, y0, h), P(x, y1, h));
    return [
      block(cx - 15, cy - 19, cx + 1, cy - 2, 2, 1, 0, 15, tape(cx - 7, cy - 19, cy - 2)),
      block(cx - 5, cy + 3, cx + 12, cy + 18, 2, 1, 0, 11, tape(cx + 3.5, cy + 3, cy + 18)),
    ];
  }
  if (i === 2) {
    // a stack of envelopes, the flap drawn on the top one
    return [0, 1, 2].map((k) => {
      const x0 = cx - 13 + k * 1.2, y0 = cy - 11 - k * 1.6, x1 = x0 + 26, y1 = y0 + 21, z = k * 2;
      return block(x0, y0, x1, y1, 1.4, 0.6, z, z + 1.5, k < 2 ? null : (P, h) =>
        open([P(x0 + 0.6, y0 + 0.6, h), P((x0 + x1) / 2, y0 + 11, h), P(x1 - 0.6, y0 + 0.6, h)]));
    });
  }
  // a settings dial: a low drum, a knob on it, and the knob's pointer line
  return [
    disc(cx, cy, 13, 1.4, 0, 5, null),
    disc(cx, cy, 6.5, 1, 5, 10, (P, h) => seg(P(cx, cy, h), P(cx + 4.6, cy - 4.6, h))),
  ];
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let LIFT = value;

  const C = Cam(45, 0.5, 2);
  fit(C, [[0, 0, 0], [W, D, 0], [W, 0, 0], [0, D, 0], [0, 0, 36], [W, 0, 36]], 200, 166);
  const P = proj(C), front = facing(C);
  const outer = rrect(0, 0, W, D, WR, 6), inner = rrect(WT, WT, W - WT, D - WT, WR - WT, 6);
  const paths = tray(P, front, outer, inner);

  const g = mk("g", {}, svg);
  for (const [d, cls] of paths.far) mk("path", { d, class: cls }, g);

  const comps = [];
  for (let i = 0; i < N; i++) {
    const cx = WT + (i + 0.5) * CW, cy = D / 2;
    const grp = mk("g", {}, g);
    const pieces = contents(i, cx, cy).map((pc) => ({ ...pc, el: solid(grp), mark: pc.marks ? mk("path", { class: "nf lo" }, grp) : null }));
    comps.push({ cx, cy, pieces, k: tween(i === REST ? REST_K : 0), drawn: NaN });
    // the divider in front of this compartment, lower than the rim
    if (i < N - 1) {
      const xb = WT + (i + 1) * CW;
      put(solid(g), (() => { const [r, n] = rings(xb - 0.9, WT, xb + 0.9, D - WT, 0.9, 0.4); return prism(P, front, r, n, 0, WH - 2.5); })());
    }
  }
  for (const [d, cls] of paths.near) mk("path", { d, class: cls }, g);

  function draw(c, k) {
    if (k === c.drawn) return;
    c.drawn = k;
    const dz = k * LIFT;
    for (const pc of c.pieces) {
      put(pc.el, prism(P, front, pc.ring, pc.inner, pc.z0 + dz, pc.z1 + dz));
      if (pc.mark) pc.mark.setAttribute("d", pc.marks(P, pc.z1 + dz));
    }
  }

  const B = register(stage, (_dt, now) => {
    let m = false;
    comps.forEach((c) => { draw(c, tval(c.k, now)); if (!tdone(c.k, now)) m = true; });
    return m;
  });
  bag.add(B.unregister);

  // Hit test: the compartments' resting centres, on screen. Nearest in x, within reach in y.
  const centres = comps.map((c) => P(c.cx, c.cy, WH));
  function hit([x, y]) {
    let best = -1, bd = Infinity;
    centres.forEach((c, i) => { const dd = Math.abs(c[0] - x); if (dd < bd) { bd = dd; best = i; } });
    const c = centres[best];
    return bd < 40 && y > c[1] - 80 && y < c[1] + 46 ? best : -1;
  }

  let act = null;
  /** Lifts compartment a's contents, its neighbours a little, staggered outwards; -1 returns to rest. */
  function setActive(a) {
    if (a === act) return;
    act = a;
    const now = performance.now(), from = a >= 0 ? a : REST;
    comps.forEach((c, i) => {
      const k = a < 0 ? (i === REST ? REST_K : 0) : SIDE[Math.abs(i - a)];
      tset(c.k, k, now, Math.abs(i - from) * 45);
      const lit = a < 0 ? i === REST : i === a;
      c.pieces.forEach((pc) => pc.el.sil.classList.toggle("hi", lit));
    });
    read.textContent = a < 0 ? "rest" : NAMES[a];
    B.wake();
  }
  setActive(-1);

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { LIFT = v; comps.forEach((c) => (c.drawn = NaN)); B.wake(); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "desk",
  means: "A desk organiser holding orders, products, messages and settings: the compartment under the pointer lifts what it holds.",
  rules: [1, 2, 5, 9],
  range: [12, 18, 24],
  tour: [[173, 166], [280, 220], [226, 192], null],
  mount,
});
