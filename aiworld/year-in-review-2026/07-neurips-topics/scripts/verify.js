// Playwright MCP snippet (browser_run_code_unsafe, filename=this file).
// Proves the frozen copy draws the same chart as the original.
// Before: source/viz_topic_sankey.html with local d3 and d3-sankey (scripts/make_before.sh), served at /before/
// After:  this folder, served at /after/viz.html?controls=0
// Both pages get the same fixed chart box, 1200 by 600, then render() runs again. The dump holds every
// node (name, box, value, fill), every link (id, path, width, colour, value, growth), every label, the
// tooltip HTML of all 24 nodes and 80 links, and the percentage labels each hover draws.
async (page) => {
  const BASE = 'http://localhost:8771';
  const dump = async (url) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto(url);
    await page.waitForSelector('#sankey .nodes rect');
    return await page.evaluate(() => {
      const st = document.createElement('style');
      st.textContent = '#viz{position:fixed!important;left:0!important;top:0!important;width:1200px!important;height:600px!important;flex:none!important}';
      document.head.appendChild(st);
      render();
      const r = n => Math.round(n * 1000) / 1000;
      const nodes = [...document.querySelectorAll('#sankey .nodes g')].map(g => {
        const d = g.__data__;
        return { name: d.name, x0: r(d.x0), y0: r(d.y0), x1: r(d.x1), y1: r(d.y1), value: d.value,
          fill: g.querySelector('rect').getAttribute('fill'), label: g.querySelector('text').textContent,
          lx: g.querySelector('text').getAttribute('x'), anchor: g.querySelector('text').getAttribute('text-anchor') };
      });
      const links = [...document.querySelectorAll('#sankey .links path')].map(p => {
        const d = p.__data__;
        return { id: d.id, d: p.getAttribute('d'), w: p.getAttribute('stroke-width'), stroke: p.getAttribute('stroke'),
          value: d.value, growth: d.growth };
      });
      const tip = document.querySelector('.tooltip');
      const fire = (el, type) => el.dispatchEvent(new MouseEvent(type, { bubbles: false, clientX: 300, clientY: 200 }));
      const hover = el => {
        fire(el, 'mouseover');
        const out = { tip: tip.innerHTML,
          labels: [...document.querySelectorAll('#sankey .link-labels text')].map(t => t.textContent + '@' + r(+t.getAttribute('x')) + ',' + r(+t.getAttribute('y'))) };
        fire(el, 'mouseout');
        return out;
      };
      const nodeTips = [...document.querySelectorAll('#sankey .nodes g')].map(hover);
      const linkTips = [...document.querySelectorAll('#sankey .links path')]
        .sort((a, b) => a.__data__.id < b.__data__.id ? -1 : 1).map(el => ({ id: el.__data__.id, ...hover(el) }));
      return { nodes, links, nodeTips, linkTips, years: [...document.querySelectorAll('#containerYear div')].map(d => d.textContent) };
    });
  };
  const a = await dump(BASE + '/before/viz.html');
  const b = await dump(BASE + '/after/viz.html?controls=0');
  const res = {};
  for (const k of Object.keys(a)) {
    const A = JSON.stringify(a[k]), B = JSON.stringify(b[k]);
    res[k] = { count: a[k].length, same: A === B };
    if (A !== B) {
      const i = a[k].findIndex((x, j) => JSON.stringify(x) !== JSON.stringify(b[k][j]));
      res[k].firstDiff = { before: a[k][i], after: b[k][i] };
    }
  }
  res.sampleNodeTips = [a.nodeTips[0].tip, a.nodeTips[10].tip, a.nodeTips[17].tip];
  res.sampleLinkTip = a.linkTips[0];
  res.allNodeTips = a.nodeTips.map(t => t.tip);
  return res;
}
