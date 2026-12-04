// Playwright MCP snippet (browser_run_code_unsafe, filename=this file).
// Measures the particle layer at 1280 by 720 in Chromium.
// before-p: the original with PARTICLES = true (scripts/make_before.sh). after: this folder with ?particles=1.
// For each page it waits 3 s for the flow to fill, then records 6 s of frames.
// cpu = CDP TaskDuration over wall time, the share of one core the page's main thread used.
// frame = gaps between requestAnimationFrame calls. tick = time spent inside one particle frame,
// found by wrapping the page's own tickParticles.
async (page) => {
  const BASE = 'http://localhost:8771';
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Performance.enable');
  const metric = async () => {
    const m = (await cdp.send('Performance.getMetrics')).metrics;
    const g = n => m.find(x => x.name === n).value;
    return { task: g('TaskDuration'), script: g('ScriptDuration'), t: g('Timestamp') };
  };
  const stats = a => {
    if (!a.length) return { n: 0 };
    const s = [...a].sort((x, y) => x - y), q = p => s[Math.min(s.length - 1, Math.floor(p * s.length))];
    const mean = s.reduce((x, y) => x + y, 0) / (s.length || 1);
    return { n: s.length, mean: +mean.toFixed(2), p50: +q(0.5).toFixed(2), p95: +q(0.95).toFixed(2), max: +(s[s.length - 1] || 0).toFixed(2) };
  };
  const run = async (url, setup) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto(url);
    await page.waitForSelector('#sankey .nodes rect');
    if (setup) await setup();
    await page.evaluate(() => {
      window.__ticks = [];
      if (typeof tickParticles === 'function') {
        const orig = tickParticles;
        window.tickParticles = function (e) { const t0 = performance.now(); orig(e); window.__ticks.push(performance.now() - t0); };
      }
    });
    await page.waitForTimeout(3000);
    await page.evaluate(() => {
      window.__frames = []; window.__ticks = []; let last = performance.now();
      const f = now => { window.__frames.push(now - last); last = now; if (window.__frames.length < 2000) requestAnimationFrame(f); };
      requestAnimationFrame(f);
    });
    const m0 = await metric();
    await page.waitForTimeout(6000);
    const m1 = await metric();
    const r = await page.evaluate(() => ({ frames: window.__frames, ticks: window.__ticks,
      particles: (typeof particles !== 'undefined') ? particles.length : null,
      timerRunning: (typeof particleTimer !== 'undefined') ? !!particleTimer : null }));
    const wall = m1.t - m0.t;
    return { cpu: +((m1.task - m0.task) / wall * 100).toFixed(1) + '%', script: +((m1.script - m0.script) / wall * 100).toFixed(1) + '%',
      frame: stats(r.frames), tick: stats(r.ticks), particlesOnScreen: r.particles, timerRunning: r.timerRunning };
  };
  const out = {};
  out.beforeParticles = await run(BASE + '/before-p/viz.html');
  out.afterParticles = await run(BASE + '/after/viz.html?controls=0&particles=1');
  out.beforeDefault = await run(BASE + '/before/viz.html');
  out.afterDefault = await run(BASE + '/after/viz.html?controls=0');
  // the tab reported hidden: the page's visibilitychange handler should stop the loop
  out.afterHidden = await run(BASE + '/after/viz.html?controls=0&particles=1', async () => {
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
      document.dispatchEvent(new Event('visibilitychange'));
    });
  });
  // the chart pushed off screen: the IntersectionObserver should stop the loop
  out.afterOffscreen = await run(BASE + '/after/viz.html?controls=0&particles=1', async () => {
    await page.evaluate(() => { document.getElementById('viz').style.transform = 'translateY(-5000px)'; });
    await page.waitForTimeout(300);
  });
  // reduced motion asked for after load: the matchMedia listener should stop the loop
  out.afterReducedMotion = await run(BASE + '/after/viz.html?controls=0&particles=1', async () => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.waitForTimeout(300);
  });
  return out;
}
