// @ts-nocheck
import Sim from './engine.js';
import { computePath } from './path.js';
import { T } from './strings.js';

const RATE = Sim.PLAN.rate;
const LAYOUT_KEY = 'product-x-sim-layout';
const GAME_KEY = 'product-x-sim-game';
const TABS = ['ranks', 'results', 'chart', 'team', 'history'];

const RANK_BM = [
  'Ejen',
  'Ejen Aktif',
  'Sapphire Tunggal',
  'Sapphire Berganda',
  'Sapphire Tiga',
  'Ruby Tunggal',
  'Ruby Berganda',
  'Ruby Tiga',
  'Emerald Tunggal',
  'Emerald Berganda',
  'Emerald Tiga',
  'Diamond Tunggal',
  'Diamond Berganda',
  'Diamond Tiga',
];

function defaultLayout() {
  return { tab: '' };
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore quota / private mode */
  }
}

function cloneAct(act) {
  return { nc: act.nc, np: act.np.slice(), auto: act.auto, place: act.place };
}

function defaultAct() {
  return { nc: 1, np: [0, 1, 0, 0, 0], auto: 1, place: -1 };
}

export function initSimulator(root) {
  const lang = root.dataset.lang === 'ms' ? 'bm' : 'en';
  const isBm = lang === 'bm';
  const rankSwap = [
    ['Triple Diamond', 'Diamond Tiga'],
    ['Double Diamond', 'Diamond Berganda'],
    ['Single Diamond', 'Diamond Tunggal'],
    ['Triple Emerald', 'Emerald Tiga'],
    ['Double Emerald', 'Emerald Berganda'],
    ['Single Emerald', 'Emerald Tunggal'],
    ['Triple Ruby', 'Ruby Tiga'],
    ['Double Ruby', 'Ruby Berganda'],
    ['Single Ruby', 'Ruby Tunggal'],
    ['Triple Sapphire', 'Sapphire Tiga'],
    ['Double Sapphire', 'Sapphire Berganda'],
    ['Single Sapphire', 'Sapphire Tunggal'],
    ['Active Agent', 'Ejen Aktif'],
  ];
  const keepProductX = (value) => {
    if (typeof value === 'string') {
      let next = value.replaceAll('Produk X', 'Product X');
      if (isBm) for (const [en, bm] of rankSwap) next = next.replaceAll(en, bm);
      return next;
    }
    if (typeof value === 'function') return (...args) => keepProductX(value(...args));
    if (Array.isArray(value)) return value.map(keepProductX);
    if (value && typeof value === 'object') {
      const out = {};
      for (const key of Object.keys(value)) out[key] = keepProductX(value[key]);
      return out;
    }
    return value;
  };
  const t = keepProductX(T[lang]);

  const setup = root.querySelector('[data-setup]');
  const play = root.querySelector('[data-play]');
  const endDialog = root.querySelector('[data-end]');
  const cashInput = setup.querySelector('[name="cash"]');
  const packSelect = setup.querySelector('[name="pack"]');
  const modeSelect = setup.querySelector('[name="mode"]');
  const rankField = setup.querySelector('[data-rank-field]');
  const incField = setup.querySelector('[data-inc-field]');
  const rankSelect = setup.querySelector('[name="targetRank"]');
  const incInput = setup.querySelector('[name="targetIncome"]');
  const yearsInput = setup.querySelector('[name="years"]');
  const costSelect = setup.querySelector('[name="cost"]');
  const diffSelect = setup.querySelector('[name="difficulty"]');

  let currency = 'RM';
  let g = null;
  let options = null;
  let acts = [];
  let act = defaultAct();
  let preview = null;
  let previewTimer = 0;
  let pathTimer = 0;
  let pathCache = { key: '', data: null };
  let treeLevels = 8;
  let treeZoom = 1;
  const TREE_ZOOM_MIN = 0.5;
  const TREE_ZOOM_MAX = 1.6;
  let layout = normalizeLayout(loadJson(LAYOUT_KEY, defaultLayout()));
  let endDismissed = false;

  function rankName(index) {
    if (isBm) return RANK_BM[index] ?? Sim.PLAN.ranks[index]?.n ?? '';
    return Sim.PLAN.ranks[index]?.n ?? '';
  }

  function packName(index) {
    if (index === 0) return isBm ? 'Permulaan' : 'Starter';
    return Sim.PLAN.packs[index].n;
  }

  function toDisplay(usd) {
    return currency === 'RM' ? usd * RATE : usd;
  }

  function fromDisplay(value) {
    const n = Number(value) || 0;
    return currency === 'RM' ? n / RATE : n;
  }

  function money(usd, digits = 2) {
    const n = toDisplay(usd);
    const abs = Math.abs(n).toLocaleString('en-US', {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
    const sign = n < 0 ? '-' : '';
    return currency === 'RM' ? `${sign}RM${abs}` : `${sign}$${abs}`;
  }

  function moneyShort(usd) {
    return money(usd, Math.abs(toDisplay(usd)) >= 100 ? 0 : 2);
  }

  function num(value) {
    return Math.round(value).toLocaleString('en-US');
  }

  function vol(value) {
    return Math.round(value).toLocaleString('en-US');
  }

  function normalizeLayout(raw) {
    const next = defaultLayout();
    if (!raw || typeof raw !== 'object') return next;
    next.tab = TABS.includes(raw.tab) ? raw.tab : '';
    return next;
  }

  function persistLayout() {
    saveJson(LAYOUT_KEY, layout);
  }

  function persistGame() {
    if (!options) return;
    saveJson(GAME_KEY, { options, acts, act, currency });
  }

  function applyLayout() {
    const active = TABS.includes(layout.tab) ? layout.tab : '';
    root.querySelectorAll('[data-tab]').forEach((btn, index) => {
      const on = btn.dataset.tab === active;
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
      btn.tabIndex = on || (!active && index === 0) ? 0 : -1;
    });
    root.querySelectorAll('[data-tab-panel]').forEach((panel) => {
      panel.hidden = panel.dataset.tabPanel !== active;
    });
  }

  function fillPackOptions() {
    const selected = packSelect.value || '3';
    packSelect.innerHTML = Sim.PLAN.packs
      .map((pack, index) => {
        const sv =
          index === 4
            ? isBm
              ? '775 SV (555 sekarang, kemudian 110 pada setiap dua bulan seterusnya)'
              : '775 SV (555 now plus 110 in each of the next two months)'
            : `${pack.qv} SV`;
        return `<option value="${index}">${packName(index)}: ${money(pack.price, 0)}, ${sv}</option>`;
      })
      .join('');
    packSelect.value = selected;
  }

  function fillRankOptions() {
    const selected = rankSelect.value || '14';
    rankSelect.innerHTML = Sim.PLAN.ranks
      .map((_, index) => `<option value="${index + 1}">${index + 1}. ${rankName(index)}</option>`)
      .join('');
    rankSelect.value = selected;
  }

  function syncModeFields() {
    const income = modeSelect.value === 'income';
    rankField.hidden = income;
    incField.hidden = !income;
  }

  function setCurrency(next, convertFields) {
    if (convertFields && next !== currency) {
      const cashUsd = fromDisplay(cashInput.value);
      const incUsd = fromDisplay(incInput.value);
      currency = next;
      cashInput.value = String(Math.round(toDisplay(cashUsd)));
      incInput.value = String(Math.round(toDisplay(incUsd)));
    } else {
      currency = next;
    }
    root.querySelectorAll('[data-currency]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.currency === currency ? 'true' : 'false');
    });
    root.querySelectorAll('[data-cur-label]').forEach((el) => {
      el.textContent = currency;
    });
    fillPackOptions();
    if (g) {
      renderAll();
      persistGame();
    }
  }

  function readOptions() {
    const years = Math.max(1, Math.min(10, Math.round(Number(yearsInput.value) || 5)));
    yearsInput.value = String(years);
    const cashDisplay = Math.max(100, Number(cashInput.value) || 5000);
    cashInput.value = String(cashDisplay);
    const goalIncDisplay = Math.max(100, Number(incInput.value) || (currency === 'RM' ? 8800 : 2000));
    incInput.value = String(goalIncDisplay);
    return {
      diff: diffSelect.value || 'easy',
      cash: fromDisplay(cashDisplay),
      pack: Number(packSelect.value) || 0,
      weeks: years * 52,
      mode: modeSelect.value === 'income' ? 'income' : 'rank',
      goalRank: Math.max(1, Math.min(14, Number(rankSelect.value) || 14)) - 1,
      goalInc: fromDisplay(goalIncDisplay),
      free: costSelect.value !== 'pay',
    };
  }

  function currentPicks() {
    const packs = act.np.reduce((s, n) => s + n, 0);
    act.nc = Math.max(0, Math.min(Sim.MAXC, act.nc));
    act.np[0] = 0;
    if (packs > Sim.MAXP) {
      let extra = packs - Sim.MAXP;
      for (let i = 4; i >= 1 && extra > 0; i--) {
        const cut = Math.min(act.np[i], extra);
        act.np[i] -= cut;
        extra -= cut;
      }
    }
    act.auto = root.querySelector('[name="order"]').checked ? 1 : 0;
    act.place = Number(root.querySelector('[name="placement"]').value);
    return cloneAct(act);
  }

  function writeSteppers() {
    root.querySelector('[data-step="nc"]').textContent = String(act.nc);
    for (let i = 1; i <= 4; i++) {
      root.querySelector(`[data-step="p${i}"]`).textContent = String(act.np[i]);
    }
    root.querySelector('[name="order"]').checked = !!act.auto;
    root.querySelector('[name="placement"]').value = String(act.place);
  }

  function changePick(kind, delta) {
    if (kind === 'nc') act.nc = Math.max(0, Math.min(Sim.MAXC, act.nc + delta));
    else {
      const i = Number(kind.slice(1));
      const total = act.np.reduce((s, n) => s + n, 0);
      if (delta > 0 && total >= Sim.MAXP) return;
      act.np[i] = Math.max(0, act.np[i] + delta);
    }
    writeSteppers();
    schedulePreview();
    persistGame();
  }

  function schedulePreview() {
    if (!g) return;
    root.querySelector('[data-working]').hidden = false;
    clearTimeout(previewTimer);
    const wait = g.A.length > 8000 ? 250 : 40;
    previewTimer = setTimeout(runPreview, wait);
  }

  function runPreview() {
    if (!g) return;
    const picks = currentPicks();
    const clone = Sim.clone(g);
    if (!clone.done) Sim.step(clone, picks);
    preview = clone;
    root.querySelector('[data-working]').hidden = true;
    renderLive();
    clearTimeout(pathTimer);
    pathTimer = setTimeout(runPath, 0);
  }

  function runPath() {
    if (!g) return;
    const picks = currentPicks();
    const key = `${g.t}|${g.cash}|${picks.nc}|${picks.np.join(',')}|${picks.auto}|${picks.place}|${g.A.length}`;
    if (pathCache.key !== key) {
      pathCache = { key, data: computePath(g, picks) };
    }
    renderPath(pathCache.data);
  }

  function startGame(saved) {
    options = saved?.options ?? readOptions();
    g = Sim.create(options);
    acts = [];
    act = saved?.act ? cloneAct(saved.act) : defaultAct();
    endDismissed = false;
    if (saved?.acts?.length) {
      for (const stepAct of saved.acts) {
        Sim.step(g, stepAct);
        acts.push(cloneAct(stepAct));
      }
    }
    setup.hidden = true;
    play.hidden = false;
    writeSteppers();
    persistGame();
    renderAll();
    schedulePreview();
    if (!saved) play.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function newGame() {
    g = null;
    options = null;
    acts = [];
    preview = null;
    endDismissed = false;
    try {
      localStorage.removeItem(GAME_KEY);
    } catch {
      /* ignore */
    }
    cashInput.value = '5000';
    incInput.value = '8800';
    packSelect.value = '3';
    modeSelect.value = 'rank';
    rankSelect.value = '14';
    yearsInput.value = '5';
    costSelect.value = 'free';
    diffSelect.value = 'easy';
    act = defaultAct();
    setCurrency('RM', false);
    syncModeFields();
    play.hidden = true;
    setup.hidden = false;
    if (endDialog.open) endDialog.close();
  }

  function playWeeks(count) {
    if (!g || g.done) return;
    const picks = currentPicks();
    for (let i = 0; i < count; i++) {
      if (g.done) break;
      Sim.step(g, picks);
      acts.push(cloneAct(picks));
      if (g.won && !endDismissed) break;
    }
    persistGame();
    renderAll();
    schedulePreview();
    maybeEnd();
  }

  function undoWeek() {
    if (!g || !acts.length) return;
    const last = acts.pop();
    act = cloneAct(last);
    g = Sim.create(options);
    for (const stepAct of acts) Sim.step(g, stepAct);
    endDismissed = false;
    writeSteppers();
    persistGame();
    renderAll();
    schedulePreview();
    if (endDialog.open) endDialog.close();
  }

  function maybeEnd() {
    if (!g) return;
    if ((g.won || g.done) && !endDismissed) showEnd();
  }

  function showEnd() {
    const sum = Sim.summary(g);
    const last = g.last || {};
    const quitPct = sum.team ? Math.round((sum.quit / sum.team) * 100) : 0;
    const aheadPct = sum.team ? Math.round((sum.ahead / sum.team) * 100) : 0;
    const values = [
      g.won ? String((g.wonAt ?? 0) + 1) : isBm ? 'Tidak dicapai' : 'Not reached',
      rankName(g.bestRank),
      money(last.m4 || 0),
      money(sum.earned),
      money(sum.spent),
      money(sum.net),
      String(sum.team),
      `${sum.quit} (${quitPct}%)`,
      `${sum.ahead} (${aheadPct}%)`,
      money(sum.medianNet),
    ];
    root.querySelector('[data-end-title]').textContent = g.won ? t.endWin : t.endLose;
    root.querySelector('[data-end-rows]').innerHTML = t.endRows
      .map((label, i) => `<tr><td>${label}</td><td>${values[i]}</td></tr>`)
      .join('');
    root.querySelector('[data-end-note]').textContent = t.endNote;
    const closeBtn = root.querySelector('[data-end-close]');
    closeBtn.hidden = !(g.won && !g.done);
    endDialog.showModal();
  }

  function previewWeek() {
    return preview?.last ?? g?.last ?? null;
  }

  function renderWeekResult() {
    if (!g) return;
    const played = acts.length > 0;
    const week = played ? g.last : previewWeek();
    const cashAfter = played ? g.cash : preview ? preview.cash : g.cash;
    const label = root.querySelector('[data-out="weekResultLabel"]');
    const rankEl = root.querySelector('[data-out="weekResultRank"]');
    const incomeEl = root.querySelector('[data-out="weekResultIncome"]');
    const cashEl = root.querySelector('[data-out="weekResultCash"]');
    if (!label || !rankEl || !incomeEl || !cashEl) return;
    label.textContent = played
      ? isBm
        ? 'Keputusan minggu lepas'
        : 'Last week result'
      : isBm
        ? 'Minggu ini jika anda set'
        : 'This week if you play';
    rankEl.textContent = rankName(week?.rank ?? 0);
    incomeEl.textContent = money(week?.gross || 0);
    cashEl.textContent = money(cashAfter || 0);
  }

  function renderStats() {
    const last = g.last;
    const me = g.A[0];
    root.querySelector('[data-out="week"]').textContent = `${g.t} / ${options.weeks}`;
    root.querySelector('[data-out="cash"]').textContent = money(g.cash);
    root.querySelector('[data-out="income4"]').textContent = money(last?.m4 || 0);
    root.querySelector('[data-out="paidRank"]').textContent = rankName(last?.rank ?? 0);
    root.querySelector('[data-out="career"]').textContent = rankName(me.title);
    root.querySelector('[data-out="team"]').textContent = `${last?.active ?? 0} / ${last?.team ?? 0}`;
    root.querySelector('[data-out="customers"]').textContent = String(last?.cust ?? 0);
    renderWeekResult();
    const goal =
      options.mode === 'income'
        ? t.goalI(money(options.goalInc, 0))
        : `${isBm ? 'Sasaran' : 'Goal'}: ${rankName(options.goalRank)}`;
    root.querySelector('[data-out="goal"]').textContent = goal;
  }

  function nextRankIndex(week) {
    const rank = week?.rank ?? 0;
    return Math.max(2, Math.min(13, rank + 1));
  }

  function renderNext(week) {
    const box = root.querySelector('[data-next-body]');
    if (!week) {
      box.innerHTML = `<p class="sim-note">${isBm ? 'Main atau ubah pilihan untuk melihat kemajuan.' : 'Play or change picks to see progress.'}</p>`;
      return;
    }
    if (week.rank >= 13) {
      box.innerHTML = `<p class="sim-note">${t.top}</p>`;
      return;
    }
    const index = nextRankIndex(week);
    const K = Sim.PLAN.ranks[index];
    root.querySelector('[data-out="nextRank"]').textContent = rankName(index);
    const pvHave = index >= 8 ? Math.min(week.ownR || 0, 110) + (week.cr || 0) : week.pv || 0;
    const cap = (K.gv || 0) / 2;
    const gvHave = (week.pv || 0) + (week.kids || []).reduce((s, v) => s + Math.min(v, cap), 0);
    const rows = [];
    rows.push(progressRow(t.reqPV, pvHave, K.pv || 0));
    if (K.gv) rows.push(progressRow(t.reqGV, gvHave, K.gv));
    if (K.bb) rows.push(progressRow(t.reqBB, Math.min(week.bL || 0, week.bR || 0), K.bb));
    if (K.ol) {
      const legs = (week.kids || []).slice().sort((a, b) => b - a);
      const outside = (week.pv || 0) + legs.slice(2).reduce((s, v) => s + v, 0);
      rows.push(progressRow(t.reqOL, outside, K.ol));
    }
    const note = index >= 8 ? `<p class="sim-note">${t.pvNote}</p>` : '';
    box.innerHTML = rows.join('') + note;
  }

  function progressRow(label, have, need) {
    const pct = need > 0 ? Math.max(0, Math.min(100, (have / need) * 100)) : 100;
    return `<div class="sim-progress"><div class="sim-progress-label"><span>${label}</span><strong>${vol(have)} / ${vol(need)}</strong></div><div class="sim-progress-bar"><i style="width:${pct}%"></i></div></div>`;
  }

  function renderPath(data) {
    const box = root.querySelector('[data-path-body]');
    const week = previewWeek();
    const rank = week?.rank ?? g.last?.rank ?? 0;
    if (rank >= 5) {
      box.innerHTML = `<p class="sim-note">${t.pathDone}</p>`;
      return;
    }
    if (!data) {
      box.innerHTML = `<p class="sim-note">${t.working}</p>`;
      return;
    }
    const parts = [`<p class="sim-note">${t.pathNote}</p>`];
    for (const item of data.out) {
      parts.push(`<h4>${rankName(item.x)}</h4>`);
      if (!item.ways) {
        parts.push(`<p class="sim-note">${t.pathActive}</p>`);
        continue;
      }
      const K = Sim.PLAN.ranks[item.x];
      parts.push(`<p class="sim-note">${t.pathReq(K.pv, num(K.gv), K.bb || 0)}${t.pathHave(vol(item.pv), vol(item.have))}</p>`);
      const rows = [];
      if (item.mix) {
        const bits = [];
        if (item.mix.c) bits.push(t.custN(item.mix.c));
        item.mix.n.forEach((n, i) => {
          if (n) bits.push(`${n} ${packName(i)}`);
        });
        rows.push({
          way: t.mixH,
          add: bits.join(', ') || t.met,
          sales: money(item.mix.cost),
          mix: true,
        });
      }
      for (const way of item.ways) {
        let add = t.pathNo;
        let sales = '—';
        if (!way.b) {
          add = way.pack === 0 && K.bb ? t.pathNoBin : t.pathNo;
        } else if (way.b.n === 0) {
          add = t.met;
          sales = money(0);
        } else if (way.pack === 0) {
          add = t.custN(way.b.n);
          if (way.b.k > 1) add += t.overWeeks(way.b.n, way.b.k);
          sales = money(way.b.n * Sim.PLAN.price);
        } else {
          add = `${way.b.n} ${packName(way.pack)}`;
          if (way.b.c) add += ` + ${t.custN(way.b.c)}`;
          if (way.b.k > 1) add += t.overWeeks(way.b.n, way.b.k);
          if (way.b.auto) add += t.withAuto;
          sales = money(way.b.n * Sim.PLAN.packs[way.pack].price + (way.b.c || 0) * Sim.PLAN.price);
        }
        rows.push({ way: way.pack === 0 ? t.custOnly : packName(way.pack), add, sales, mix: false });
      }
      parts.push(
        `<div class="sim-table-scroll"><table class="sim-table"><thead><tr>${t.pathCols
          .map((c) => `<th>${c}</th>`)
          .join('')}</tr></thead><tbody>${rows
          .map((r) => `<tr class="${r.mix ? 'is-mix' : ''}"><td>${r.way}</td><td>${r.add}</td><td>${r.sales}</td></tr>`)
          .join('')}</tbody></table></div>`,
      );
    }
    box.innerHTML = parts.join('');
  }

  function renderChart() {
    const svg = root.querySelector('[data-chart]');
    const w = 640;
    const h = 200;
    const pad = 28;
    const hist = g.hist;
    if (!hist.length) {
      svg.innerHTML = `<text x="${w / 2}" y="${h / 2}" text-anchor="middle" fill="#6b6b6b" font-size="14">${isBm ? 'Main satu minggu untuk melihat carta' : 'Play a week to see the chart'}</text>`;
      return;
    }
    const points = [];
    for (let i = 3; i < hist.length; i += 4) points.push(hist[i]);
    if (!points.length) points.push(hist[hist.length - 1]);
    const maxIncome = Math.max(1, ...points.map((p) => toDisplay(p.m4 || 0)));
    const maxTeam = Math.max(1, ...points.map((p) => p.active || 0));
    const slot = (w - pad * 2) / points.length;
    const bars = points
      .map((p, i) => {
        const bh = ((toDisplay(p.m4 || 0) / maxIncome) * (h - pad * 2));
        const x = pad + i * slot + slot * 0.18;
        const y = h - pad - bh;
        return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(slot * 0.64).toFixed(1)}" height="${Math.max(0, bh).toFixed(1)}" fill="#0a0a0a"></rect>`;
      })
      .join('');
    const line = points
      .map((p, i) => {
        const x = pad + i * slot + slot / 2;
        const y = h - pad - ((p.active || 0) / maxTeam) * (h - pad * 2);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
    svg.innerHTML = `
      <line x1="${pad}" y1="${h - pad}" x2="${w - pad}" y2="${h - pad}" stroke="rgba(0,0,0,0.15)" />
      <line x1="${pad}" y1="${pad}" x2="${pad}" y2="${h - pad}" stroke="rgba(0,0,0,0.15)" />
      ${bars}
      <polyline fill="none" stroke="#c2410c" stroke-width="2.5" points="${line}" />
      <text x="${pad}" y="${pad - 8}" fill="#6b6b6b" font-size="12">${money(maxIncome / (currency === 'RM' ? RATE : 1))} · ${maxTeam}</text>
      <text x="${pad}" y="${h - 6}" fill="#6b6b6b" font-size="12">${t.chartX}</text>
    `;
  }

  function countLeg(startId) {
    if (startId < 0) return 0;
    let n = 0;
    const stack = [startId];
    while (stack.length) {
      const id = stack.pop();
      const a = g.A[id];
      if (!a.quit) n++;
      if (a.bl >= 0) stack.push(a.bl);
      if (a.br >= 0) stack.push(a.br);
    }
    return n;
  }

  function renderTree() {
    const box = root.querySelector('[data-tree]');
    const last = g.last;
    root.querySelector('[data-out="leftCarry"]').textContent = vol(last?.L || g.A[0].lT || 0);
    root.querySelector('[data-out="rightCarry"]').textContent = vol(last?.R || g.A[0].rT || 0);
    root.querySelector('[data-out="leftCount"]').textContent = t.tLeg('l', countLeg(g.A[0].bl));
    root.querySelector('[data-out="rightCount"]').textContent = t.tLeg('r', countLeg(g.A[0].br));

    if (g.A.length === 1) {
      box.innerHTML = `<p class="sim-note">${t.treeEmpty}</p>`;
      return;
    }

    const gapX = 46;
    const gapY = 68;
    const positions = {};
    let cursor = 0;
    let maxDepth = 0;
    const cut = [];

    const walk = (id, depth) => {
      const a = g.A[id];
      maxDepth = Math.max(maxDepth, depth);
      const hideKids = depth + 1 >= treeLevels;
      if (!hideKids && a.bl >= 0) walk(a.bl, depth + 1);
      else if (hideKids && (a.bl >= 0 || a.br >= 0)) cut.push(id);
      else if (!hideKids && a.bl < 0 && a.br >= 0) cursor += 0;
      positions[id] = { x: cursor * gapX + gapX / 2, y: 36 + depth * gapY, depth };
      cursor += 1;
      if (!hideKids && a.br >= 0) walk(a.br, depth + 1);
    };
    walk(0, 0);

    const width = Math.max(320, cursor * gapX + 40);
    const height = 56 + maxDepth * gapY + 36;
    const links = [];
    const nodes = [];

    const drawLinks = (id) => {
      const a = g.A[id];
      const pos = positions[id];
      if (!pos) return;
      const kids = [];
      if (positions[a.bl]) kids.push(['bl', a.bl, 'is-left']);
      if (positions[a.br]) kids.push(['br', a.br, 'is-right']);
      for (const [, childId, cls] of kids) {
        const child = positions[childId];
        const mid = (pos.y + child.y) / 2;
        links.push(`<path class="sim-link ${cls}" d="M ${pos.x} ${pos.y + 16} V ${mid} H ${child.x} V ${child.y - 16}" />`);
        drawLinks(childId);
      }
    };
    drawLinks(0);

    Object.keys(positions).forEach((key) => {
      const id = Number(key);
      const a = g.A[id];
      const pos = positions[id];
      const pv = g.pvArr ? g.pvArr[id] : 0;
      const active = pv >= 55;
      const classes = ['sim-node'];
      if (id === 0) classes.push('is-you');
      else if (a.quit) classes.push('is-quit');
      else if (a.sp === 0) classes.push(active ? 'is-mine' : 'is-mine-off');
      else if (!active) classes.push('is-off');
      if (a.rank >= 5) classes.push('is-leader');
      const r = id === 0 ? 18 : 15;
      const label = id === 0 ? t.you : String(id);
      nodes.push(
        `<g class="${classes.join(' ')}" data-node="${id}"><circle cx="${pos.x}" cy="${pos.y}" r="${r}" /><text x="${pos.x}" y="${pos.y}">${label}</text></g>`,
      );
    });

    const more = cut
      .map((id) => {
        const pos = positions[id];
        return `<text class="sim-more" x="${pos.x}" y="${pos.y + 28}">…</text>`;
      })
      .join('');

    box.innerHTML = `<div class="sim-tree-zoom" data-tree-zoom><svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" data-tree-w="${width}" data-tree-h="${height}" role="img" aria-label="${t.treeH}">${links.join('')}${nodes.join('')}${more}</svg></div>`;
    applyTreeZoom(treeZoom);
  }

  function clampTreeZoom(value) {
    const n = Number(value);
    if (!Number.isFinite(n)) return 1;
    return Math.min(TREE_ZOOM_MAX, Math.max(TREE_ZOOM_MIN, n));
  }

  function applyTreeZoom(next, anchor) {
    const box = root.querySelector('[data-tree]');
    const prev = treeZoom;
    treeZoom = clampTreeZoom(next);
    const slider = root.querySelector('[data-zoom]');
    const label = root.querySelector('[data-out="zoom"]');
    if (slider) slider.value = String(Math.round(treeZoom * 100) / 100);
    if (label) label.textContent = treeZoom.toFixed(1);

    const zoomEl = box?.querySelector('[data-tree-zoom]');
    const svg = zoomEl?.querySelector('svg');
    if (!box || !zoomEl || !svg) return;

    const baseW = Number(svg.dataset.treeW);
    const baseH = Number(svg.dataset.treeH);
    if (!baseW || !baseH) return;

    let relX = 0;
    let relY = 0;
    let viewX = 0;
    let viewY = 0;
    if (prev > 0) {
      const rect = box.getBoundingClientRect();
      viewX = anchor ? anchor.x - rect.left : box.clientWidth / 2;
      viewY = anchor ? anchor.y - rect.top : box.clientHeight / 2;
      relX = (box.scrollLeft + viewX) / prev;
      relY = (box.scrollTop + viewY) / prev;
    }

    const width = baseW * treeZoom;
    const height = baseH * treeZoom;
    zoomEl.style.width = `${width}px`;
    zoomEl.style.height = `${height}px`;
    svg.setAttribute('width', String(width));
    svg.setAttribute('height', String(height));

    if (anchor && prev !== treeZoom) {
      box.scrollLeft = relX * treeZoom - viewX;
      box.scrollTop = relY * treeZoom - viewY;
    }
  }

  function bindTreeGestures() {
    const box = root.querySelector('[data-tree]');
    if (!box || box.dataset.zoomBound === '1') return;
    box.dataset.zoomBound = '1';

    box.addEventListener(
      'wheel',
      (event) => {
        if (!box.querySelector('[data-tree-zoom]')) return;
        event.preventDefault();
        const direction = event.deltaY < 0 ? 1 : -1;
        const step = event.ctrlKey ? 0.08 : 0.1;
        applyTreeZoom(treeZoom + direction * step, { x: event.clientX, y: event.clientY });
      },
      { passive: false },
    );

    let pinch = null;
    const touchDist = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    const touchMid = (a, b) => ({
      x: (a.clientX + b.clientX) / 2,
      y: (a.clientY + b.clientY) / 2,
    });

    box.addEventListener(
      'touchstart',
      (event) => {
        if (event.touches.length === 2) {
          pinch = {
            dist: touchDist(event.touches[0], event.touches[1]),
            zoom: treeZoom,
          };
        }
      },
      { passive: true },
    );

    box.addEventListener(
      'touchmove',
      (event) => {
        if (!pinch || event.touches.length !== 2) return;
        event.preventDefault();
        const dist = touchDist(event.touches[0], event.touches[1]);
        if (pinch.dist <= 0) return;
        applyTreeZoom(pinch.zoom * (dist / pinch.dist), touchMid(event.touches[0], event.touches[1]));
      },
      { passive: false },
    );

    const endPinch = (event) => {
      if (event.touches.length < 2) pinch = null;
    };
    box.addEventListener('touchend', endPinch);
    box.addEventListener('touchcancel', endPinch);
    box.addEventListener(
      'gesturestart',
      (event) => {
        event.preventDefault();
      },
      { passive: false },
    );
  }

  function findMe() {
    const box = root.querySelector('[data-tree]');
    const node = box.querySelector('[data-node="0"] circle');
    if (!node) return;
    const boxRect = box.getBoundingClientRect();
    const nodeRect = node.getBoundingClientRect();
    box.scrollLeft += nodeRect.left + nodeRect.width / 2 - (boxRect.left + boxRect.width / 2);
    box.scrollTop += nodeRect.top + nodeRect.height / 2 - (boxRect.top + boxRect.height / 2);
  }

  function salesText(week) {
    const parts = [];
    const np = week.np || [0, 0, 0, 0, 0];
    np.forEach((n, i) => {
      if (n) parts.push(`${n} ${packName(i)} × ${money(Sim.PLAN.packs[i].price)}`);
    });
    if (week.nc) parts.push(t.custOrd(week.nc, money(Sim.PLAN.price)));
    return t.sales(parts.join(', '));
  }

  function renderResults(week, cashAfter) {
    const box = root.querySelector('[data-results-body]');
    if (!week) {
      box.innerHTML = `<p class="sim-note">${t.pvNote2}</p>`;
      return;
    }
    const rank = week.rank || 0;
    const K = Sim.PLAN.ranks[rank] || {};
    const packBits = (week.psbN || [])
      .map((n, i) => (n ? `${n} ${packName(i)} × ${money(Sim.PLAN.packs[i].psb)}` : ''))
      .filter(Boolean)
      .join(', ');
    const rows = [
      [t.earn[0], t.calc.retail(week.orders || 0, money(Sim.PLAN.retail)), money(week.retail || 0)],
      [t.earn[1], t.calc.cp(week.cpPct || 0, vol(week.cqWk || 0), vol(week.cr || 0)), money(week.cp || 0)],
      [t.earn[2], t.calc.psb(packBits, week.psbMiss || 0), money(week.psb || 0)],
      [t.earn[3], t.calc.tlb(rank >= 2, vol(week.tlbBV || 0)), money(week.tlb || 0)],
      [
        t.earn[4],
        t.calc.bin(
          rank >= 2,
          vol(week.binL || 0),
          vol(week.binR || 0),
          Math.round(week.binPay || 0),
          Math.round((week.binPct || K.bp || 0) * 100),
          money(week.binMax || K.bm || 0),
          money(week.binRaw || 0),
          week.binScale == null ? 1 : week.binScale,
          (week.binRaw || 0) > (week.binMax || K.bm || 0) + 1e-9,
        ),
        money(week.bin || 0),
      ],
      [t.earn[5], t.calc.lmb(rank >= 5, week.lmb || 0), money(week.lmb || 0)],
      [t.earn[6], t.calc.prb(week.prb || 0), money(week.prb || 0)],
    ];

    box.innerHTML = `
      <p class="sim-note">${t.pvNote2}</p>
      <div class="sim-preview-stats">
        <div><span>${t.pvS[0]}</span><strong>${rankName(rank)}</strong></div>
        <div><span>${t.pvS[1]}</span><strong>${money(week.gross || 0)}</strong></div>
        <div><span>${t.pvS[2]}</span><strong>${money(cashAfter)}</strong></div>
      </div>
      <h4>${t.volH}</h4>
      <table class="sim-table">
        <tbody>
          <tr><td>${t.vol[0]}</td><td>${vol(week.ownWk || 0)}</td></tr>
          <tr><td>${t.vol[1]}</td><td>${vol(week.cqWk || 0)}</td></tr>
          <tr><td>${t.vol[2]}</td><td>${vol(week.addL || 0)}</td></tr>
          <tr><td>${t.vol[3]}</td><td>${vol(week.addR || 0)}</td></tr>
          <tr><td>${t.vol[4]}</td><td>${vol(week.pv || 0)}</td></tr>
          <tr><td>${t.vol[5]}</td><td>${vol(week.tdv || 0)}</td></tr>
        </tbody>
      </table>
      <h4>${t.calcH}</h4>
      <p class="sim-note"><strong>${t.salesH}.</strong> ${salesText(week)}</p>
      <div class="sim-table-scroll">
        <table class="sim-table">
          <thead><tr><th>${t.cBonus}</th><th>${t.cHow}</th><th>${t.cAmt}</th></tr></thead>
          <tbody>
            ${rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}
            <tr class="is-total"><td>${t.tot}</td><td></td><td>${money(week.gross || 0)}</td></tr>
            <tr><td>${t.paid}</td><td>${t.calc.paid(week.paid || 0)}</td><td>${money(week.paid || 0)}</td></tr>
            <tr><td>${t.costs}</td><td>${t.calc.cost}</td><td>${money(week.cost || 0)}</td></tr>
            <tr><td>${t.tlp}</td><td></td><td>${g.tlp || 0}</td></tr>
          </tbody>
        </table>
      </div>
    `;
    root.querySelector('[data-out="previewTitle"]').textContent = t.pvH((g.t || 0) + 1);
  }

  function renderLog() {
    const list = root.querySelector('[data-log]');
    const entries = (g.log || []).slice(0, 40);
    list.innerHTML = entries.length
      ? entries
          .map((item) => {
            const fn = t.lg[item.k];
            const text = fn ? fn(item.k === 'title' ? item.v : item.v) : item.k;
            const shown = item.k === 'title' ? (isBm ? `Gelaran kerjaya baharu: ${rankName(item.v)}.` : text) : text;
            return `<li>${isBm ? 'Minggu' : 'Week'} ${item.t + 1}: ${shown}</li>`;
          })
          .join('')
      : `<li>${isBm ? 'Belum ada minggu yang dimainkan.' : 'No weeks played yet.'}</li>`;
  }

  function renderCostNote() {
    const note = root.querySelector('[data-cost-note]');
    if (options.free) note.textContent = t.costNoteF(Sim.MAXP);
    else {
      const c = Sim.costs(options.diff);
      const picks = currentPicks();
      const tot = picks.nc * c.c + picks.np.reduce((s, n) => s + n, 0) * c.a;
      note.textContent = t.costNoteP(money(c.c), money(c.a), money(tot), Sim.MAXP);
    }
  }

  function renderLive() {
    if (!g) return;
    const week = previewWeek();
    const cashAfter = preview ? preview.cash : g.cash;
    renderNext(week);
    renderResults(week, cashAfter);
    renderCostNote();
    renderWeekResult();
  }

  function renderAll() {
    if (!g) return;
    renderStats();
    renderChart();
    renderTree();
    renderLog();
    renderLive();
    const undo = root.querySelector('[data-undo]');
    undo.disabled = !acts.length;
    root.querySelector('[data-play-1]').disabled = !!g.done;
    root.querySelector('[data-play-4]').disabled = !!g.done;
    if (g.A.length >= Sim.MAXN) root.querySelector('[data-full]').hidden = false;
    else root.querySelector('[data-full]').hidden = true;
  }

  function bindTabs() {
    const tabs = [...root.querySelectorAll('[data-tab]')];
    tabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        layout.tab = layout.tab === btn.dataset.tab ? '' : btn.dataset.tab;
        persistLayout();
        applyLayout();
        if (layout.tab === 'chart' && g) renderChart();
        if (layout.tab === 'team' && g) renderTree();
      });
      btn.addEventListener('keydown', (event) => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const i = tabs.indexOf(btn);
        const next =
          event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? tabs.length - 1
              : (i + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        tabs[next].focus();
      });
    });
  }

  // Header strings and setup labels are already in the markup; fill dynamic selects.
  fillRankOptions();
  fillPackOptions();
  syncModeFields();
  applyLayout();
  bindTabs();
  bindTreeGestures();

  root.querySelectorAll('[data-currency]').forEach((btn) => {
    btn.addEventListener('click', () => setCurrency(btn.dataset.currency, true));
  });
  modeSelect.addEventListener('change', syncModeFields);
  setup.addEventListener('submit', (event) => {
    event.preventDefault();
    startGame();
  });

  root.querySelectorAll('[data-stepper]').forEach((btn) => {
    btn.addEventListener('click', () => changePick(btn.dataset.stepper, Number(btn.dataset.delta)));
  });
  root.querySelector('[data-play-1]').addEventListener('click', () => playWeeks(1));
  root.querySelector('[data-play-4]').addEventListener('click', () => playWeeks(4));
  root.querySelector('[data-undo]').addEventListener('click', undoWeek);
  root.querySelector('[data-new]').addEventListener('click', newGame);
  root.querySelector('[name="order"]').addEventListener('change', () => {
    currentPicks();
    schedulePreview();
  });
  root.querySelector('[name="placement"]').addEventListener('change', () => {
    currentPicks();
    schedulePreview();
  });
  root.querySelector('[data-reset-layout]').addEventListener('click', () => {
    layout = defaultLayout();
    persistLayout();
    applyLayout();
  });
  root.querySelector('[data-levels]').addEventListener('input', (event) => {
    treeLevels = Number(event.target.value);
    root.querySelector('[data-out="levels"]').textContent = String(treeLevels);
    if (g) renderTree();
  });
  root.querySelector('[data-zoom]').addEventListener('input', (event) => {
    applyTreeZoom(Number(event.target.value));
  });
  root.querySelector('[data-find]').addEventListener('click', findMe);
  root.querySelector('[data-end-close]').addEventListener('click', () => {
    endDismissed = true;
    endDialog.close();
  });
  endDialog.addEventListener('cancel', (event) => {
    if (g?.won && !g.done) {
      endDismissed = true;
      return;
    }
    event.preventDefault();
  });

  setCurrency('RM', false);

  const saved = loadJson(GAME_KEY, null);
  if (saved?.currency === 'USD' || saved?.currency === 'RM') setCurrency(saved.currency, false);
  if (saved?.options) startGame(saved);
}
