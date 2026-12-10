/**
 * Rack: a letter rack holding six envelopes, each with its flap and a stamp.
 * The envelope under the pointer stands up and lifts out; the ones in front
 * lean forward and the ones behind lean back, staggered outwards from it on
 * the 700ms lift curve. At rest the newest notice, third from the back,
 * stands half out, bright. The slider is the stagger, in ms.
 *
 * The pattern of Riffle: discrete items, a stagger by distance, and a hit
 * test on static bands along the resting top edges, so an envelope moving
 * out from under the pointer cannot flip the choice.
 */
const {
  Cam, clamp, facing, fillet, fit, hull, open, poly, proj, rad, ringAt, rrect, run,
  tdone, tset, tval, tween, disposer, mk, pointer, reflect, register,
} = HL;

const N = 6, W = 86, H = 52, G = 15, TK = 1.4;
const REST = -14, BACK = -26, FWD = 20, LIFT = 18, NEW = 2, NEW_TH = -4, NEW_LIFT = 8;
const X0 = -5, X1 = W + 5, Y0 = -9, Y1 = (N - 1) * G + 9, WH = 14, WR = 5, WT = 2.4;

const LR = (pts) => (pts[0][0] <= pts[pts.length - 1][0] ? pts : pts.slice().reverse());

/** The rack's base, which never moves: `far` is painted before the envelopes, `near` after them. */
function base(P, front, outer, inner) {
  const far = [
    [poly(hull(ringAt(P, outer, 0).concat(ringAt(P, outer, WH)))), "sil"],
    [poly(ringAt(P, inner, WH)), "nf"],
    [open(ringAt(P, run(inner, (q) => !front(q)), 2.5)), "nf lo"],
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

const SHAPE = fillet([[0, 0], [W, 0], [W, H], [0, H]], [1.6, 1.6, 1.6, 1.6]);

/** Envelope i leaning th degrees (negative leans back) and lifted by `lift`: its back edge, its face, its flap and its stamp. */
function pose(P, i, th, lift) {
  const yb = i * G, s = Math.sin(rad(th)), c = Math.cos(rad(th));
  const w = (u, v) => P(u, yb + v * s, v * c + lift);
  const wb = (u, v) => P(u, yb + v * s - TK * c, v * c + TK * s + lift);
  return {
    back: poly(SHAPE.map((p) => wb(p[0], p[1]))),
    face: poly(SHAPE.map((p) => w(p[0], p[1]))),
    flap: open([w(1.2, H - 1.2), w(W / 2, H * 0.46), w(W - 1.2, H - 1.2)]),
    stamp: poly(rrect(W - 19, H - 17, W - 7, H - 6, 1, 2).map((q) => w(q.u, q.v))),
  };
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;

  const C = Cam(45, 0.5, 1.7);
  fit(C, [[X0, Y0, 0], [X1, Y1, -8], [X1, Y0, 0], [X0, Y1, 0], [X0, Y0, H], [X1, Y0, H + LIFT]], 200, 166);
  const P = proj(C), front = facing(C);
  const outer = rrect(X0, Y0, X1, Y1, WR, 6), inner = rrect(X0 + WT, Y0 + WT, X1 - WT, Y1 - WT, WR - WT, 6);
  const paths = base(P, front, outer, inner);

  const g = mk("g", {}, svg);
  reflect(svg, g, P, front, outer, 0, 14);
  for (const [d, cls] of paths.far) mk("path", { d, class: cls }, g);

  const envs = [];
  for (let i = 0; i < N; i++) {
    const grp = mk("g", {}, g);
    const back = mk("path", { class: "lo" }, grp), face = mk("path", { class: "sil" }, grp);
    const flap = mk("path", { class: "nf" }, grp), stamp = mk("path", { class: "nf lo" }, grp);
    envs.push({ back, face, flap, stamp, a: tween(i === NEW ? NEW_TH : REST), z: tween(i === NEW ? NEW_LIFT : 0), drawn: "" });
  }
  for (const [d, cls] of paths.near) mk("path", { d, class: cls }, g);

  // hit bands: oblique strips along the RESTING top edges. They never move, and nothing draws them.
  const top = (i) => P(W / 2, i * G + H * Math.sin(rad(REST)), H * Math.cos(rad(REST)));
  const c0 = top(0), c1 = top(1), d = [c1[0] - c0[0], c1[1] - c0[1]];
  const px0 = P(0, 0, 0), px1 = P(1, 0, 0), ex = [px1[0] - px0[0], px1[1] - px0[1]];
  const HALF = W / 2 + 6, det = d[0] * ex[1] - d[1] * ex[0];
  function hit([x, y]) {
    const qx = x - c0[0], qy = y - c0[1];
    const s = (qx * ex[1] - qy * ex[0]) / det, r = (d[0] * qy - d[1] * qx) / det;
    if (Math.abs(r) > HALF || s < -0.5 || s > N + 1) return -1;
    return clamp(Math.round(s), 0, N - 1);
  }

  function draw(i, th, lift) {
    const e = envs[i], key = th + "," + lift;
    if (key === e.drawn) return;
    e.drawn = key;
    const q = pose(P, i, th, lift);
    e.back.setAttribute("d", q.back);
    e.face.setAttribute("d", q.face);
    e.flap.setAttribute("d", q.flap);
    e.stamp.setAttribute("d", q.stamp);
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    envs.forEach((e, i) => { draw(i, tval(e.a, now), tval(e.z, now)); if (!tdone(e.a, now) || !tdone(e.z, now)) moving = true; });
    return moving;
  });
  bag.add(B.unregister);

  let act = null;
  /** Pulls envelope a (-1 puts them back, the newest half out). The stagger spreads from the one pulled, or the one let go. */
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act >= 0 ? act : NEW;
    act = a;
    envs.forEach((e, i) => {
      const delay = Math.abs(i - from) * stag;
      const th = a < 0 ? (i === NEW ? NEW_TH : REST) : i < a ? BACK : i > a ? FWD : 0;
      const lift = a < 0 ? (i === NEW ? NEW_LIFT : 0) : i === a ? LIFT : 0;
      tset(e.a, th, now, delay); tset(e.z, lift, now, delay);
      const lit = a < 0 ? i === NEW : i === a;
      e.face.classList.toggle("hi", lit); e.flap.classList.toggle("hi", lit);
    });
    read.textContent = a < 0 ? "rest" : "notice " + (N - a);
    B.wake();
  }
  setActive(-1);

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { stag = v; },
    destroy: bag.dispose,
  };
}

hairline({
  name: "rack",
  means: "A letter rack of envelopes: the one under the pointer stands up to be read, and the rest lean away in turn.",
  rules: [1, 2, 8, 10],
  range: [0, 40, 90],
  tour: [[189, 130], [250, 100], [171, 145], null],
  mount,
});
