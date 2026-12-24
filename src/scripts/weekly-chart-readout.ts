function columnsIn(chart: HTMLElement) {
  return [...chart.querySelectorAll<HTMLElement>('.weekly-chart-col')];
}

function scrollerIn(chart: HTMLElement) {
  return chart.querySelector<HTMLElement>('.weekly-chart-scroll');
}

function maxScrollLeft(scroller: HTMLElement) {
  return Math.max(0, scroller.scrollWidth - scroller.clientWidth);
}

function scrollToLatest(chart: HTMLElement) {
  const scroller = scrollerIn(chart);
  if (!scroller) return;
  scroller.scrollLeft = maxScrollLeft(scroller);
}

function isShowingLatest(scroller: HTMLElement) {
  return maxScrollLeft(scroller) - scroller.scrollLeft <= 2;
}

function setIdle(chart: HTMLElement) {
  const readout = chart.querySelector<HTMLElement>('.weekly-chart-readout');
  const week = readout?.querySelector<HTMLElement>('[data-readout-week]');
  const meta = readout?.querySelector<HTMLElement>('[data-readout-meta]');
  const total = readout?.querySelector<HTMLElement>('[data-readout-total]');
  if (!readout || !week || !meta || !total) return;

  readout.classList.remove('is-active');
  week.textContent = chart.dataset.idle ?? '';
  meta.textContent = '';
  total.textContent = '';
  meta.hidden = true;
  total.hidden = true;
  columnsIn(chart).forEach((col) => col.classList.remove('is-active'));
}

function setActive(chart: HTMLElement, col: HTMLElement) {
  const readout = chart.querySelector<HTMLElement>('.weekly-chart-readout');
  const week = readout?.querySelector<HTMLElement>('[data-readout-week]');
  const meta = readout?.querySelector<HTMLElement>('[data-readout-meta]');
  const total = readout?.querySelector<HTMLElement>('[data-readout-total]');
  if (!readout || !week || !meta || !total) return;

  readout.classList.add('is-active');
  week.textContent = col.dataset.week ?? '';
  meta.textContent = col.dataset.meta ?? '';
  total.textContent = col.dataset.totalLabel ?? '';
  meta.hidden = !col.dataset.meta;
  total.hidden = !col.dataset.totalLabel;
  columnsIn(chart).forEach((item) => item.classList.toggle('is-active', item === col));
}

function scrollColumnIntoView(chart: HTMLElement, col: HTMLElement) {
  const scroller = scrollerIn(chart);
  if (!scroller) return;
  const colBox = col.getBoundingClientRect();
  const scrollerBox = scroller.getBoundingClientRect();
  if (colBox.left < scrollerBox.left) {
    scroller.scrollLeft -= scrollerBox.left - colBox.left + 8;
  } else if (colBox.right > scrollerBox.right) {
    scroller.scrollLeft += colBox.right - scrollerBox.right + 8;
  }
}

function focusColumn(chart: HTMLElement, col: HTMLElement) {
  columnsIn(chart).forEach((item) => {
    item.tabIndex = item === col ? 0 : -1;
  });
  col.focus();
  scrollColumnIntoView(chart, col);
}

function bindChart(chart: HTMLElement) {
  if (chart.dataset.readoutBound === 'true') return;
  chart.dataset.readoutBound = 'true';

  const cols = columnsIn(chart);
  if (!cols.length) return;

  const latestIndex = cols.length - 1;
  let pinned: HTMLElement | null = null;
  let hovered: HTMLElement | null = null;
  let stickToLatest = true;

  const current = () => hovered ?? pinned ?? (document.activeElement instanceof HTMLElement && cols.includes(document.activeElement) ? document.activeElement : null);

  const render = () => {
    const col = current();
    if (col) setActive(chart, col);
    else setIdle(chart);
  };

  cols.forEach((col, index) => {
    col.tabIndex = index === latestIndex ? 0 : -1;

    col.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'touch') return;
      hovered = col;
      render();
    });

    col.addEventListener('pointerleave', (event) => {
      if (event.pointerType === 'touch') return;
      if (hovered === col) hovered = null;
      render();
    });

    col.addEventListener('focus', () => {
      hovered = null;
      setActive(chart, col);
    });

    col.addEventListener('blur', () => {
      window.requestAnimationFrame(render);
    });

    col.addEventListener('click', (event) => {
      event.stopPropagation();
      pinned = col;
      hovered = col;
      focusColumn(chart, col);
      render();
    });

    col.addEventListener('keydown', (event) => {
      const last = cols.length - 1;
      let next = index;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = Math.min(last, index + 1);
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = Math.max(0, index - 1);
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = last;
      else if (event.key === 'Escape') {
        pinned = null;
        hovered = null;
        setIdle(chart);
        col.blur();
        return;
      } else return;

      event.preventDefault();
      pinned = cols[next];
      focusColumn(chart, cols[next]);
    });
  });

  chart.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'touch') return;
    hovered = null;
    render();
  });

  document.addEventListener('pointerdown', (event) => {
    if (!(event.target instanceof Node) || chart.contains(event.target)) return;
    pinned = null;
    hovered = null;
    render();
  });

  const scroller = scrollerIn(chart);
  const pinLatest = () => {
    stickToLatest = true;
    scrollToLatest(chart);
  };

  pinLatest();
  requestAnimationFrame(pinLatest);

  scroller?.addEventListener(
    'scroll',
    () => {
      stickToLatest = isShowingLatest(scroller);
    },
    { passive: true },
  );

  window.addEventListener('resize', () => {
    if (stickToLatest) pinLatest();
  });
}

function initWeeklyChartReadouts() {
  document.querySelectorAll<HTMLElement>('.weekly-chart[data-readout]').forEach(bindChart);
}

initWeeklyChartReadouts();
document.addEventListener('astro:page-load', initWeeklyChartReadouts);
