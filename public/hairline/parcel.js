/**
 * Parcel: a taped parcel on a looped track, with four stops on it: placed,
 * shipped and delivered along the near side, and refund on the far side, on
 * the way back. The pointer, put on the ground, is followed round the loop:
 * the parcel rides to the point of the track nearest it on a spring, turning
 * with the bends, and the stops it has passed since placed show a medium
 * dot. Near a stop the parcel is caught by it. At rest it waits at shipped.
 * The slider is how far a stop reaches to catch it, in world units.
 *
 * The hit test is on the ground plane, which never moves, and the spring
 * chases the nearest equivalent of the target, so the loop has no seam.
 */
const {
  Cam, clamp, facing, fit, open, prism, proj, rings, rrect, seg, unproj,
  spring, stepS, flatDot, disposer, mk, place, pointer, put, register, solid,
} = HL;

const A = 44, R = 30, TW = 18, RIM = 9, L = 4 * A + 2 * Math.PI * R;
const STOPS = [["placed", 10], ["shipped", A], ["delivered", 2 * A - 10], ["refund", 2 * A + Math.PI * R + A]];
const REST = 1, PS = 10, PH = 16;

/** The point s along the loop's centre line: the near side left to right, the right bend, the far side back, the left bend. */
function at(s) {
  s = ((s % L) + L) % L;
  if (s < 2 * A) return [-A + s, R];
  s -= 2 * A;
  if (s < Math.PI * R) return [A + R * Math.sin(s / R), R * Math.cos(s / R)];
  s -= Math.PI * R;
  if (s < 2 * A) return [A - s, -R];
  s -= 2 * A;
  return [-A - R * Math.sin(s / R), -R * Math.cos(s / R)];
}
/** The s of the loop point nearest a ground point. */
function sOf(x, y) {
  if (Math.abs(x) <= A) return y >= 0 ? x + A : 2 * A + Math.PI * R + (A - x);
  if (x > A) return 2 * A + R * Math.atan2(x - A, y);
  return 4 * A + Math.PI * R + R * Math.atan2(-(x + A), -y);
}
/** A ring turned by angle a and moved to (x, y): its normals turn with it, so facing still works. */
const turn = (ring, a, x, y) => {
  const c = Math.cos(a), s = Math.sin(a);
  return ring.map((q) => ({ u: x + q.u * c - q.v * s, v: y + q.u * s + q.v * c, nu: q.nu * c - q.nv * s, nv: q.nu * s + q.nv * c }));
};

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let CATCH = value;
  const X = A + R + TW / 2 + RIM, Y = R + TW / 2 + RIM;
  const C = Cam(45, 0.5, 1.86);
  fit(C, [[-X, -Y, -6], [X, Y, -6], [X, -Y, -6], [-X, Y, -6], [-X, -Y, PH + 4]], 200, 166);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);

  // The plinth, rounded at the bends with more steps than rings gives (rule 09, a large round).
  put(solid(g), prism(P, front, rrect(-X, -Y, X, Y, Y, 14), rrect(-X + 2, -Y + 2, X - 2, Y - 2, Y - 2, 14), -6, 0));
  // The track's centre line, a dashed guide on the floor, painted before everything on it.
  const line = [];
  for (let k = 0; k <= 96; k++) { const p = at((k / 96) * L); line.push(P(p[0], p[1], 0)); }
  mk("path", { d: open(line), class: "nf dash" }, g);

  // The stops: a flat pad on the track, each with its dot.
  const stops = STOPS.map(([name, s]) => {
    const [x, y] = at(s), [ring, inner] = rings(x - 7, y - 7, x + 7, y + 7, 2.4, 1);
    put(solid(g), prism(P, front, ring, inner, 0, 1.2));
    const dot = flatDot(g, C, 1.3, "dot off");
    place(dot, P(x, y, 1.2));
    return { name, s, dot };
  });

  // The island inside the loop, low, so the parcel on the far side stays in view.
  const IR = R - TW / 2;
  const island = solid(g);
  put(island, prism(P, front, rrect(-A - IR, -IR, A + IR, IR, IR, 14), rrect(-A - IR + 1.6, -IR + 1.6, A + IR - 1.6, IR - 1.6, IR - 1.6, 14), 0, 5));

  // The parcel: a box, a strip of tape along it and one across.
  const pg = mk("g", {}, g), box = solid(pg), tape = mk("path", { class: "nf lo" }, pg);
  box.sil.classList.add("hi");
  const [bRing, bInner] = rings(-PS, -PS, PS, PS, 2.4, 1.1);

  const sp = spring(STOPS[REST][1]);
  let drawn = NaN, inFront = null;
  function draw(s) {
    if (s === drawn) return;
    drawn = s;
    const [x, y] = at(s), a = at(s + 0.5), b = at(s - 0.5), ang = Math.atan2(a[1] - b[1], a[0] - b[0]);
    put(box, prism(P, front, turn(bRing, ang, x, y), turn(bInner, ang, x, y), 0, PH));
    const c = Math.cos(ang), sn = Math.sin(ang), T = (u, v) => P(x + u * c - v * sn, y + u * sn + v * c, PH);
    tape.setAttribute("d", seg(T(-PS + 1, 0), T(PS - 1, 0)) + seg(T(0, -PS + 1), T(0, PS - 1)));
    // In front of the island on the near side and the right bend, behind it on the far side.
    const front2 = x - clamp(x, -A, A) + y > 0;
    if (front2 !== inFront) { inFront = front2; if (front2) island.g.after(pg); else island.g.before(pg); }
    // The stops passed since placed take the medium dot.
    const done = (((s - STOPS[0][1]) % L) + L) % L;
    stops.forEach((st) => st.dot.setAttribute("class", "dot " + ((st.s - STOPS[0][1] + L) % L <= done + 0.5 ? "m" : "off")));
  }

  const B = register(stage, (dt) => { const m = stepS(sp, dt); draw(sp.x); return m; });
  bag.add(B.unregister);

  /** Sends the parcel to loop point s (null: back to rest), caught by a stop within reach, the short way round. */
  function go(s) {
    let t = STOPS[REST][1], name = "rest";
    if (s !== null) {
      t = s;
      const near = STOPS.map(([n, ss]) => [n, ss, Math.abs(((s - ss + L / 2) % L + L) % L - L / 2)]).reduce((p, q) => (q[2] < p[2] ? q : p));
      if (near[2] <= CATCH) t = near[1];
      name = near[0];
    }
    sp.t = t + Math.round((sp.t - t) / L) * L;
    read.textContent = name;
    B.wake();
  }
  go(null);
  draw(sp.x);

  bag.add(pointer(stage, {
    move: (p) => { const w = unproj(C, p[0], p[1], 0); go(sOf(w[0], w[1])); },
    leave: () => go(null),
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { CATCH = v; },
    destroy: bag.dispose,
  };
}

hairline({
  name: "parcel",
  means: "A parcel on a looped track of stops: it follows the pointer from placed to delivered, and round the back to refund.",
  rules: [1, 3, 5, 8],
  range: [0, 12, 24],
  tour: [[192, 213], [297, 226], [239, 158], null],
  mount,
});
