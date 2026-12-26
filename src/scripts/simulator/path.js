import Sim from './engine.js';
const P = Sim.PLAN;

// g = current game, cur = this week's picks { nc, np, auto, place }
function tryWeeks(base, weeks) {
  const c = Sim.clone(base);
  for (const a of weeks) { if (c.done) break; Sim.step(c, a); }
  return c.last ? c.last.rank : 0;
}
export function spread(n, k) {
  const o = [];
  for (let i = 0; i < k; i++) o.push(Math.floor(n / k) + (i < n % k ? 1 : 0));
  return o;
}
function smallest(ok, max) {
  if (ok(0)) return 0;
  let hi = 1;
  while (hi < max && !ok(hi)) hi *= 2;
  if (hi >= max) { hi = max; if (!ok(hi)) return null; }
  let lo = hi >> 1;
  while (lo + 1 < hi) { const m = (lo + hi) >> 1; if (ok(m)) hi = m; else lo = m; }
  return hi;
}
// Fewest packs of one kind (or customers when pack = 0) that reach the target rank
function planWay(g, cur, target, pack, extraC, pl) {
  const cap = pack ? Sim.MAXP : Sim.MAXC, sum = a => a.reduce((s, v) => s + v, 0);
  for (const k of (pack ? [1, 2, 4] : [1])) {
    const ok = n => {
      const wk = spread(n, k).map((x, i) => {
        const a = i === 0 ? { nc: cur.nc, np: cur.np.slice() } : { nc: 0, np: [0, 0, 0, 0, 0] };
        a.auto = cur.auto; a.place = pl;
        if (pack) { a.np[pack] += x; if (i === 0) a.nc += extraC; } else a.nc += x;
        return a;
      });
      if (wk[0].nc > Sim.MAXC || wk.some(a => sum(a.np) > Sim.MAXP)) return false;
      return tryWeeks(g, wk) >= target;
    };
    const n = k === 1 ? smallest(ok, cap) : smallest(m => m >= k && ok(m), cap * k);
    if (n != null) return { n, k };
  }
  return null;
}
// Mix of packs and customers with the lowest total sales value, this week only
function cheapestMix(g, cur, x, pl, Wb) {
  const K = P.ranks[x], cap = K.gv / 2, C = P.qv, PK = P.packs;
  const pv0 = Wb.pv || 0, kids0 = (Wb.kids || []).reduce((s, v) => s + Math.min(v, cap), 0);
  const needL = K.bb ? Math.max(0, K.bb - (Wb.bL || 0)) : 0, needR = K.bb ? Math.max(0, K.bb - (Wb.bR || 0)) : 0;
  const maxC = Sim.MAXC - cur.nc, maxP = Sim.MAXP - cur.np.reduce((s, v) => s + v, 0);
  if (maxC < 0 || maxP < 0) return null;
  const combos = [];
  for (let a = 0; a <= maxP; a++) for (let b = 0; a + b <= maxP; b++) for (let d = 0; a + b + d <= maxP; d++) for (let e = 0; a + b + d + e <= maxP; e++) {
    const n = [0, a, b, d, e]; let pc = 0, q = 0, Q = 0;
    for (let i = 1; i < 5; i++) { pc += n[i] * PK[i].price; q += n[i] * Math.min(PK[i].qv, cap); Q += n[i] * PK[i].qv; }
    if (K.bb && (Q < needL + needR || (pl === 0 && needR > 0) || (pl === 1 && needL > 0))) continue;
    const cMin = Math.max(0, Math.ceil((K.pv - pv0) / C) - 2, Math.ceil((K.gv - pv0 - kids0 - q) / C) - 2);
    if (cMin > maxC) continue;
    combos.push({ n, pc, cMin });
  }
  combos.sort((u, v) => (u.pc + u.cMin * P.price) - (v.pc + v.cMin * P.price));
  const ok = (n, c) => tryWeeks(g, [{ nc: cur.nc + c, np: cur.np.map((v, i) => v + n[i]), auto: cur.auto, place: pl }]) >= x;
  let best = null;
  for (const m of combos) {
    if (best && m.pc + m.cMin * P.price >= best.cost) break;
    const cmax = Math.min(maxC, best ? Math.floor((best.cost - 1 - m.pc) / P.price) : maxC);
    if (cmax < m.cMin) continue;
    if (!ok(m.n, cmax)) continue;
    let lo = m.cMin, hi = cmax;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (ok(m.n, mid)) hi = mid; else lo = mid + 1; }
    const cost = m.pc + lo * P.price;
    if (!best || cost < best.cost) best = { n: m.n, c: lo, cost };
  }
  return best;
}
// Main entry. Covers the next one or two ranks, up to Single Ruby (index 5).
export function computePath(g, cur) {
  if (g.done) return { r: g.last ? g.last.rank : 0, out: [] };
  const run = a => { const c = Sim.clone(g); Sim.step(c, a); return c.last; };
  const W = g.last || run({ nc: 0, np: [0, 0, 0, 0, 0], auto: cur.auto, place: cur.place });
  const Wp = run(cur), r = W.rank || 0, out = [];
  for (const x of [r + 1, r + 2]) {
    if (x > 5) break;
    const K = P.ranks[x];
    if (!K.gv) { out.push({ x }); continue; } // Active Agent: just keep the monthly order
    const have = (Wp.pv || 0) + (Wp.kids || []).reduce((s, v) => s + Math.min(v, K.gv / 2), 0);
    const extraC = Math.max(0, Math.ceil((K.pv - (Wp.pv || 0)) / P.qv));
    const ways = [{ name: 'customers', pack: 0, b: planWay(g, cur, x, 0, 0, cur.place) }];
    for (let i = 1; i < P.packs.length; i++) {
      let b = planWay(g, cur, x, i, extraC, cur.place);
      if (!b && cur.place !== -1) { b = planWay(g, cur, x, i, extraC, -1); if (b) b.auto = 1; }
      if (b) b.c = extraC;
      ways.push({ name: P.packs[i].n, pack: i, b });
    }
    let mix = cheapestMix(g, cur, x, cur.place, Wp);
    if (!mix && cur.place !== -1) { mix = cheapestMix(g, cur, x, -1, Wp); if (mix) mix.auto = 1; }
    out.push({ x, have, pv: Wp.pv || 0, ways, mix });
  }
  return { r, out };
}
