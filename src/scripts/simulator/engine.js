const Sim = (function () {
  var PLAN = {
    price: 100, qv: 77, retail: 20, rate: 4.4,
    ranks: [
      { n: 'Agent', pv: 0 },
      { n: 'Active Agent', pv: 55 },
      { n: 'Single Sapphire', pv: 75, gv: 750, bp: .10, bm: 100 },
      { n: 'Double Sapphire', pv: 75, gv: 1500, bp: .10, bm: 500, prb: 100, dbl: 1 },
      { n: 'Triple Sapphire', pv: 75, gv: 2500, bp: .10, bm: 1500, prb: 250, dbl: 1 },
      { n: 'Single Ruby', pv: 110, gv: 5000, bb: 1000, bp: .11, bm: 2500, prb: 500, dbl: 1, mm: [.20], mx: 250 },
      { n: 'Double Ruby', pv: 110, gv: 10000, bb: 2000, bp: .11, bm: 3500, prb: 1000, mm: [.20, .15], mx: 500 },
      { n: 'Triple Ruby', pv: 110, gv: 20000, bb: 3000, bp: .11, bm: 5000, prb: 2000, mm: [.20, .15, .10], mx: 1000 },
      { n: 'Single Emerald', pv: 200, gv: 40000, ol: 5000, bb: 5000, bp: .12, bm: 7500, prb: 5000, mm: [.20, .15, .10, .07], mx: 2000 },
      { n: 'Double Emerald', pv: 200, gv: 100000, ol: 10000, bb: 10000, bp: .12, bm: 10000, mm: [.20, .15, .10, .07, .07], mx: 3000 },
      { n: 'Triple Emerald', pv: 200, gv: 200000, ol: 15000, bb: 15000, bp: .12, bm: 15000, mm: [.20, .15, .10, .07, .07, .05], mx: 4000 },
      { n: 'Single Diamond', pv: 200, gv: 400000, ol: 50000, bb: 20000, bp: .13, bm: 20000, mm: [.20, .15, .10, .07, .07, .05], mx: 5000 },
      { n: 'Double Diamond', pv: 200, gv: 1000000, ol: 100000, bb: 25000, bp: .13, bm: 25000, mm: [.20, .15, .10, .07, .07, .07], mx: 5000 },
      { n: 'Triple Diamond', pv: 200, gv: 2500000, ol: 200000, bb: 30000, bp: .13, bm: 25000, mm: [.20, .15, .10, .07, .07, .07], mx: 5000 }
    ],
    packs: [
      { n: 'Starter', price: 25, qv: 0, psb: 0 },
      { n: 'Three-X', price: 295, qv: 180, psb: 35 },
      { n: 'Six-X', price: 535, qv: 300, psb: 75 },
      { n: 'Eleven-X', price: 975, qv: 500, psb: 165 },
      { n: 'Twenty-X', price: 1750, qv: 555, psb: 405 }
    ],
    cp: [[1200, .20], [600, .10], [300, .05]],
    binCap: .31, mmCap: .15, minPay: 25
  };
  var DIFF = {
    easy: { c: 1.3, r: 1.3, h: .7 },
    normal: { c: 1, r: 1, h: 1 },
    hard: { c: .8, r: .75, h: 1.3 }
  };
  var PACKMIX = [.30, .42, .18, .07, .03];
  var MAXN = 60000, MAXC = 50, MAXP = 20;
  function costs(df) { var dd = DIFF[df] || DIFF.normal; return { c: Math.round(3 / (RATE.cust * dd.c)), a: Math.round(3 / (RATE.rec * dd.r)) }; }

  function acc(o, k, x) { o[k] = (o[k] || 0) + x; var n = Math.floor(o[k] + 1e-9); o[k] -= n; return n; }
  function mixPick(g, k, mix) {
    var c = g[k] || (g[k] = mix.map(function () { return 0; })), tot = 1, best = 0, gap = -1;
    for (var i = 0; i < c.length; i++) tot += c[i];
    for (var j = 0; j < mix.length; j++) { var d = mix[j] * tot - c[j]; if (d > gap + 1e-9) { gap = d; best = j; } }
    c[best]++; return best;
  }
  var DRIVES = [.08, .30, .70], DRIVEMIX = [.55, .30, .15];
  var RATE = { cust: .06, rec: .025, ev: 1.6, adC: 1, adR: .2, npcC: .20, npcR: .085 };

  function newAgent(g, sp, pack, t, dr, sup) {
    var id = g.A.length;
    var a = {
      id: id, sp: sp, bp: -1, side: 0, kids: [], bl: -1, br: -1, join: t, drive: dr, sup: sup,
      quit: false, ord: true, pack: pack, cust: [0, 0, 0, 0], own: [0, 0, 0, 0], cq: [0, 0, 0, 0],
      lq: [], rq: [], sL: [0, 0, 0, 0], sR: [0, 0, 0, 0], rank: 0, title: 0, tw: {}, rq4: {}, paid2: {},
      since: 0, earn: 0, earnLife: 0, spend: PLAN.packs[pack].price, inc: [0, 0, 0, 0], nc: 0, nr: 0
    };
    g.A.push(a);
    if (sp >= 0) g.A[sp].kids.push(id);
    return a;
  }
  function legSize(g, i) { return g.size[i] || 0; }

  function place(g, a, side) {
    var p = g.A[a.sp];
    if (side < 0) side = (legSize(g, p.bl) <= legSize(g, p.br)) ? 0 : 1;
    var cur = p, guard = 0;
    while (guard++ < 100000) {
      var nx = side === 0 ? cur.bl : cur.br;
      if (nx < 0) break;
      cur = g.A[nx];
    }
    if (side === 0) cur.bl = a.id; else cur.br = a.id;
    a.bp = cur.id; a.side = side;
    var k = a.id;
    while (k >= 0) { g.size[k] = (g.size[k] || 0) + 1; k = g.A[k].bp; }
  }

  function create(o) {
    var g = {
      o: o, t: 0, A: [], size: {}, cash: o.cash, pend: 0, log: [], hist: [],
      dif: DIFF[o.diff] || DIFF.normal, done: false, won: false, bestRank: 0, last: null, tlp: 0, wonAt: -1
    };
    var me = newAgent(g, -1, o.pack, 0, 1, 1);
    me.player = true;
    g.size[0] = 1;
    g.cash -= PLAN.packs[o.pack].price;
    g.startSpend = PLAN.packs[o.pack].price;
    g.lastSide = 0;
    return g;
  }

  function addLog(g, k, v) { g.log.unshift({ t: g.t, k: k, v: v }); if (g.log.length > 120) g.log.pop(); }

  function step(g, act) {
    if (g.done) return;
    var t = g.t, A = g.A, P = PLAN, d = g.dif, ri = t & 3;
    var me = A[0];
    var W = { tlbBV: 0, psbN: [0, 0, 0, 0, 0], psbMiss: 0, cpPct: 0, orders: 0, binPct: 0, binMax: 0, binRaw: 0, binScale: 1, t: t, retail: 0, cp: 0, psb: 0, tlb: 0, bin: 0, lmb: 0, prb: 0, cost: 0, nc: 0, nr: 0, quit: 0, joined: 0 };
    var sat = 1 / (1 + A.length / 50000);

    // 1. The player's picks: customers first, then packs, limited by cash
    var ht = 3;
    var want = Math.min(MAXC, Math.max(0, Math.floor(act.nc || 0))), wp = [], wt = 0;
    for (var p0 = 0; p0 < P.packs.length; p0++) { var v0 = Math.max(0, Math.floor((act.np || [])[p0] || 0)); v0 = Math.min(v0, MAXP - wt); wp.push(v0); wt += v0; }
    var cC = g.o.free ? 0 : costs(g.o.diff).c, cA = g.o.free ? 0 : costs(g.o.diff).a;
    var nc = 0, cost = 0, gotP = [0, 0, 0, 0, 0], short = 0;
    for (var c0 = 0; c0 < want; c0++) { if (cost + cC > g.cash + 1e-9) { short = 1; break; } cost += cC; nc++; }
    var joins = [];
    for (var p1 = 0; p1 < wp.length; p1++) for (var k1 = 0; k1 < wp[p1]; k1++) {
      if (cost + cA > g.cash + 1e-9 || A.length + joins.length >= MAXN) { short = 1; break; }
      cost += cA; gotP[p1]++; joins.push([0, act.place, p1]);
    }
    g.cash -= cost; W.cost += cost; me.spend += cost;
    if (short) addLog(g, 'short', 0);
    me.cust[ri] += nc; W.nc = nc; W.np = gotP;

    // 2. The team wins customers and enrols agents at fixed rates
    var N0 = A.length;
    for (var i = 1; i < N0; i++) {
      var a = A[i];
      if (a.quit || !a.ord) continue;
      var boost = (t - a.join < 8 ? 1.5 : 1) * (1 + a.sup);
      var c = acc(a, 'aC', a.drive * RATE.npcC * boost * d.c);
      if (c) { a.cust[ri] += c; a.nc += c; a.cwk = t; a.cnew = c; }
      var r = acc(a, 'aR', a.drive * RATE.npcR * boost * d.r * sat);
      for (var k = 0; k < r && A.length + joins.length < MAXN; k++) joins.push([i, -1]);
    }
    for (var q = 0; q < joins.length; q++) {
      var spi = joins[q][0];
      var na = newAgent(g, spi, joins[q][2] != null ? joins[q][2] : mixPick(g, 'mixP', PACKMIX), t, DRIVES[mixPick(g, 'mixD', DRIVEMIX)], spi === 0 ? 0.5 : 0.2);
      place(g, na, joins[q][1] == null ? -1 : joins[q][1]);
      A[spi].nr++;
      if (spi === 0) W.nr++;
      W.joined++;
    }

    // 3. Support and training
    var front = me.kids.filter(function (k) { return !A[k].quit; });
    var per = ht > 0 ? Math.min(.6, ht * .5 / Math.max(3, front.length)) : 0;
    for (var i2 = 1; i2 < A.length; i2++) { A[i2].sup *= .9; }
    front.forEach(function (k) {
      A[k].sup = Math.min(1, A[k].sup + per);
      A[k].kids.forEach(function (k2) { A[k2].sup = Math.min(1, A[k2].sup + per / 2); });
    });
    for (var i3 = 1; i3 < A.length; i3++) {
      var L = A[i3];
      if (!L.quit && L.rank >= 4 && L.drive > .45) L.kids.forEach(function (k3) { A[k3].sup = Math.min(1, A[k3].sup + .08); });
    }

    // 4. Drop-outs
    var risk = [], expQ = 0;
    for (var i4 = 1; i4 < A.length; i4++) {
      var b = A[i4];
      if (b.quit) continue;
      var age = t - b.join;
      if (age > 0) {
        var h = (age < 12 ? .06 : .02) * d.h * (1 - .5 * b.sup) * (b.drive > .45 ? .6 : 1);
        var inc4 = b.inc[0] + b.inc[1] + b.inc[2] + b.inc[3];
        if (inc4 >= 100) h *= .35;
        expQ += h; risk.push([h, b.join, i4]);
      }
      b.cust[ri] -= acc(b, 'aX', (b.cust[ri] - (b.cwk === t ? b.cnew : 0)) * .08);
    }
    var nq = acc(g, 'aQ', expQ);
    risk.sort(function (x1, x2) { return x2[0] - x1[0] || x1[1] - x2[1]; });
    for (var qi = 0; qi < nq && qi < risk.length; qi++) { var qb = A[risk[qi][2]]; qb.quit = true; qb.ord = false; qb.cust = [0, 0, 0, 0]; W.quit++; }
    me.cust[ri] -= acc(me, 'aX', (me.cust[ri] - nc) * .07);

    // 5. Orders and volume this week
    var N = A.length, totalBV = 0;
    var w = new Float64Array(N);
    for (var i5 = 0; i5 < N; i5++) {
      var e = A[i5], own = 0, age2 = t - e.join;
      if (e.ord) {
        if (age2 === 0) {
          own = P.packs[e.pack].qv + (e.pack === 0 ? P.qv : 0);
          if (e.pack === 0) e.spend += P.price;
        } else if (age2 % 4 === 0) {
          if (e.pack === 4 && (age2 === 4 || age2 === 8)) own = 110;
          else if (i5 === 0) {
            if (act.auto && g.cash >= P.price) { own = P.qv; g.cash -= P.price; W.cost += P.price; e.spend += P.price; }
            else addLog(g, 'noorder', 0);
          } else { own = P.qv; e.spend += P.price; }
        }
      }
      e.own[ri] = own;
      e.cq[ri] = e.cust[ri] * P.qv;
      e.since += own;
      w[i5] = own + e.cq[ri];
      totalBV += w[i5];
    }

    // 6. Rolling 4-week totals
    var pv = new Float64Array(N), cr = new Float64Array(N), ownR = new Float64Array(N), tdv = new Float64Array(N);
    for (var i6 = 0; i6 < N; i6++) {
      var f6 = A[i6];
      ownR[i6] = f6.own[0] + f6.own[1] + f6.own[2] + f6.own[3];
      cr[i6] = f6.cq[0] + f6.cq[1] + f6.cq[2] + f6.cq[3];
      pv[i6] = ownR[i6] + cr[i6];
      tdv[i6] = pv[i6];
    }
    for (var i7 = N - 1; i7 > 0; i7--) tdv[A[i7].sp] += tdv[i7];

    // 7. Binary volume (customer SV adds none)
    var sub = new Float64Array(N), addL = new Float64Array(N), addR = new Float64Array(N);
    for (var i8 = 0; i8 < N; i8++) sub[i8] = A[i8].own[ri];
    for (var i9 = N - 1; i9 > 0; i9--) {
      var x = A[i9];
      if (x.bp >= 0) { if (x.side === 0) addL[x.bp] += sub[i9]; else addR[x.bp] += sub[i9]; sub[x.bp] += sub[i9]; }
    }
    for (var i10 = 0; i10 < N; i10++) {
      var y = A[i10];
      var Lt = y.lT || 0, Rt = y.rT || 0;
      var weakL = Lt <= Rt;
      var extra = 0;
      if ((t - y.join) % 4 === 3) { extra += Math.max(0, y.since - 110); y.since = 0; }
      if (weakL) addL[i10] += extra; else addR[i10] += extra;
      if (addL[i10] > 0) { y.lq.push([t, addL[i10]]); y.lT = (y.lT || 0) + addL[i10]; }
      if (addR[i10] > 0) { y.rq.push([t, addR[i10]]); y.rT = (y.rT || 0) + addR[i10]; }
      y.sL[ri] = addL[i10]; y.sR[ri] = addR[i10];
      if (pv[i10] < 55) { y.lq = []; y.rq = []; y.lT = 0; y.rT = 0; continue; }
      var payIsL = (y.lT || 0) <= (y.rT || 0), aL = payIsL ? 24 : 52, aR = payIsL ? 52 : 24;
      while (y.lq.length && t - y.lq[0][0] >= aL) y.lT -= y.lq.shift()[1];
      while (y.rq.length && t - y.rq[0][0] >= aR) y.rT -= y.rq.shift()[1];
      if (!y.lq.length) y.lT = 0; if (!y.rq.length) y.rT = 0;
    }

    // 8. Ranks
    var rk = new Int8Array(N);
    for (var i11 = 0; i11 < N; i11++) {
      var z = A[i11];
      if (pv[i11] < 55) { rk[i11] = 0; continue; }
      var r2 = 1, tot = tdv[i11];
      var bL = z.sL[0] + z.sL[1] + z.sL[2] + z.sL[3], bR = z.sR[0] + z.sR[1] + z.sR[2] + z.sR[3];
      for (var n = 13; n >= 2; n--) {
        var K = P.ranks[n];
        if (tot < K.gv) continue;
        var pvq = n >= 8 ? Math.min(ownR[i11], 110) + cr[i11] : pv[i11];
        if (pvq < K.pv) continue;
        if (K.bb && (bL < K.bb || bR < K.bb)) continue;
        var cap = K.gv * .5, q2 = pv[i11], legs = [];
        for (var m = 0; m < z.kids.length; m++) { var v = tdv[z.kids[m]]; q2 += Math.min(v, cap); if (K.ol) legs.push(v); }
        if (q2 < K.gv) continue;
        if (K.ol) { legs.sort(function (p1, p2) { return p2 - p1; }); var o2 = pv[i11]; for (var m2 = 2; m2 < legs.length; m2++) o2 += legs[m2]; if (o2 < K.ol) continue; }
        r2 = n; break;
      }
      rk[i11] = r2;
    }

    // 9. Bonuses
    var earn = new Float64Array(N), binE = new Float64Array(N), tlbE = new Float64Array(N), mmE = new Float64Array(N);

    // 9a. Retail profit, customer bonus, pack sale bonus
    for (var i12 = 0; i12 < N; i12++) {
      var u = A[i12];
      var orders = u.cust[ri];
      var rp = orders * P.retail, cp = 0;
      for (var c2 = 0; c2 < P.cp.length; c2++) if (cr[i12] >= P.cp[c2][0]) { cp = u.cq[ri] * P.cp[c2][1]; break; }
      earn[i12] += rp + cp;
      if (i12 === 0) { W.retail = rp; W.cp = cp; W.orders = orders; W.cqWk = u.cq[ri]; W.cpPct = cr[0] >= 1200 ? 20 : cr[0] >= 600 ? 10 : cr[0] >= 300 ? 5 : 0; W.ownWk = u.own[ri]; W.addL = u.sL[ri]; W.addR = u.sR[ri]; }
      if (u.join === t && u.sp >= 0 && pv[u.sp] >= 55) {
        var pb = P.packs[u.pack].psb;
        earn[u.sp] += pb; if (u.sp === 0) { W.psb += pb; W.psbN[u.pack]++; }
      } else if (u.join === t && u.sp === 0) W.psbMiss++;
    }
    // 9b. Binary bonus
    var binTot = 0; W.binL = A[0].lT || 0; W.binR = A[0].rT || 0;
    for (var i13 = 0; i13 < N; i13++) {
      if (rk[i13] < 2) continue;
      var s = A[i13], L2 = s.lT || 0, R2 = s.rT || 0, pay = Math.min(L2, R2);
      if (pay < 300) continue;
      var K2 = P.ranks[rk[i13]];
      binE[i13] = Math.min(pay * K2.bp, K2.bm); binTot += binE[i13];
      if (i13 === 0) { W.binPay = pay; W.binPct = K2.bp; W.binMax = K2.bm; W.binRaw = pay * K2.bp; }
      consume(s.lq, pay); consume(s.rq, pay); s.lT = s.lq.length ? L2 - pay : 0; s.rT = s.rq.length ? R2 - pay : 0;
    }
    if (binTot > totalBV * P.binCap) { var fb = totalBV * P.binCap / binTot; W.binScale = fb; for (var i14 = 0; i14 < N; i14++) binE[i14] *= fb; }
    // 9c. Team level bonus
    for (var i15 = 1; i15 < N; i15++) {
      if (w[i15] <= 0) continue;
      var k4 = A[i15].sp;
      while (k4 >= 0 && pv[k4] <= 0) k4 = A[k4].sp;
      if (k4 === 0) W.tlbBV += w[i15];
      if (k4 >= 0 && rk[k4] >= 2) tlbE[k4] += w[i15] * .10;
    }
    // 9d. Leader matching bonus
    var mmTot = 0;
    for (var i16 = 1; i16 < N; i16++) {
      if (rk[i16] < 5) continue;
      var base = binE[i16] + tlbE[i16];
      if (base <= 0) continue;
      var gen = 1, k5 = A[i16].sp;
      while (k5 >= 0 && gen <= 6) {
        if (rk[k5] >= 5) {
          var M = P.ranks[rk[k5]];
          if (gen <= M.mm.length) { var mv = Math.min(base * M.mm[gen - 1], M.mx); mmE[k5] += mv; mmTot += mv; }
          gen++;
        }
        k5 = A[k5].sp;
      }
    }
    if (mmTot > totalBV * P.mmCap) { var fm = totalBV * P.mmCap / mmTot; for (var i17 = 0; i17 < N; i17++) mmE[i17] *= fm; }

    // 9e. Promotion bonus and totals
    for (var i18 = 0; i18 < N; i18++) {
      var v2 = A[i18], r3 = rk[i18], prb = 0;
      v2.rank = r3;
      for (var key in v2.tw) {
        var rr = +key; if (v2.paid2[rr] || r3 < rr || t === v2.tw[rr]) continue;
        if (t - v2.tw[rr] > 52) { v2.paid2[rr] = -1; continue; }
        v2.rq4[rr] = (v2.rq4[rr] || 0) + 1;
        if (v2.rq4[rr] >= 4) {
          v2.paid2[rr] = 1;
          var KK = P.ranks[rr]; prb += KK.prb / 2 * (KK.dbl && t - v2.tw[rr] <= 16 ? 2 : 1);
        }
      }
      if (r3 > v2.title) {
        var KN = P.ranks[r3];
        if (KN.prb) { prb += KN.prb / 2 * (KN.dbl && t - v2.join < 8 ? 2 : 1); v2.tw[r3] = t; }
        if (i18 === 0) addLog(g, 'title', r3);
        v2.title = r3;
      }
      earn[i18] += binE[i18] + tlbE[i18] + mmE[i18] + prb;
      if (i18 === 0) { W.bin = binE[0]; W.tlb = tlbE[0]; W.lmb = mmE[0]; W.prb = prb; }
      v2.inc[ri] = earn[i18];
      v2.earnLife += earn[i18];
    }
    if (rk[0] >= 11) g.tlp += rk[0] === 11 ? 1 : rk[0] === 12 ? 5 : 15;

    // 10. Payout and weekly record
    var gross = earn[0];
    g.pend += gross;
    var paid = 0;
    if (g.pend >= P.minPay) { paid = g.pend; g.cash += paid; g.pend = 0; }
    W.gross = gross; W.paid = paid; W.cash = g.cash;

    var act2 = 0, tot2 = N - 1, ldr = 0;
    for (var i19 = 1; i19 < N; i19++) { if (pv[i19] >= 55) act2++; if (rk[i19] >= 5) ldr++; }
    W.team = tot2; W.active = act2; W.leaders = ldr;
    W.rank = rk[0]; W.pv = pv[0]; W.cust = me.cust[0] + me.cust[1] + me.cust[2] + me.cust[3];
    W.tdv = tdv[0]; W.L = me.lT || 0; W.R = me.rT || 0;
    W.bL = me.sL[0] + me.sL[1] + me.sL[2] + me.sL[3]; W.bR = me.sR[0] + me.sR[1] + me.sR[2] + me.sR[3];
    W.kids = me.kids.map(function (k6) { return tdv[k6]; });
    W.ownR = ownR[0]; W.cr = cr[0];
    if (W.joined) addLog(g, 'join', W.joined);
    if (W.quit) addLog(g, 'quit', W.quit);
    if (W.nr) addLog(g, 'myrec', W.nr);
    g.hist.push(W);
    g.last = W;
    g.pvArr = pv; g.rkArr = rk;
    if (rk[0] > g.bestRank) g.bestRank = rk[0];

    var m4 = 0; for (var h2 = Math.max(0, g.hist.length - 4); h2 < g.hist.length; h2++) m4 += g.hist[h2].gross;
    W.m4 = m4;
    if (!g.won && ((g.o.mode === 'rank' && rk[0] >= g.o.goalRank) || (g.o.mode === 'income' && m4 >= g.o.goalInc))) { g.won = true; g.wonAt = t; addLog(g, 'won', 0); }
    g.t++;
    if (g.t >= g.o.weeks) g.done = true;
  }

  function cpAgent(a) {
    var o = Object.assign({}, a);
    o.kids = a.kids.slice(); o.cust = a.cust.slice(); o.own = a.own.slice(); o.cq = a.cq.slice();
    o.lq = a.lq.slice(); o.rq = a.rq.slice(); o.sL = a.sL.slice(); o.sR = a.sR.slice(); o.inc = a.inc.slice();
    o.tw = Object.assign({}, a.tw); o.rq4 = Object.assign({}, a.rq4); o.paid2 = Object.assign({}, a.paid2);
    return o;
  }
  function clone(g) {
    var c = {};
    for (var k in g) {
      var v = g[k];
      if (k === 'A') c.A = v.map(cpAgent);
      else if (k === 'o') c.o = v;
      else if (v && ArrayBuffer.isView(v)) c[k] = v.slice();
      else if (Array.isArray(v)) c[k] = v.slice();
      else if (v !== null && typeof v === 'object') c[k] = Object.assign({}, v);
      else c[k] = v;
    }
    return c;
  }
  function consume(q, amt) {
    while (amt > 0 && q.length) {
      if (q[0][1] <= amt) { amt -= q[0][1]; q.shift(); } else { q[0] = [q[0][0], q[0][1] - amt]; amt = 0; }
    }
  }
  function summary(g) {
    var A = g.A, n = A.length - 1, quit = 0, ahead = 0, active = 0, earnArr = [];
    for (var i = 1; i < A.length; i++) {
      var a = A[i]; if (a.quit) quit++; else if (g.pvArr && g.pvArr[i] >= 55) active++;
      if (a.earnLife > a.spend) ahead++;
      earnArr.push(a.earnLife - a.spend);
    }
    earnArr.sort(function (x, y) { return x - y; });
    var me = A[0], earned = 0; g.hist.forEach(function (h) { earned += h.gross; });
    return {
      team: n, quit: quit, active: active, ahead: ahead,
      medianNet: n ? earnArr[Math.floor(n / 2)] : 0,
      earned: earned, spent: me.spend, net: earned - me.spend
    };
  }
  return { PLAN: PLAN, RATE: RATE, DIFF: DIFF, MAXC: MAXC, MAXP: MAXP, MAXN: MAXN, costs: costs, clone: clone, create: create, step: step, summary: summary };
})();

export default Sim;
