const { chromium } = require(process.env.PW || 'playwright');
(async () => {
  const b = await chromium.launch();
  for (const [n, w, h] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); await p.goto('http://localhost:3100/'); await p.waitForTimeout(800);
    const r = await p.evaluate(() => {
      const parse = (c) => { const m = c.match(/[\d.]+/g).map(Number); return { r: m[0], g: m[1], b: m[2], a: m[3] ?? 1 }; };
      const lum = ({ r, g, b }) => { const f = (v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
      const bg = (el) => { let e = el; while (e) { const cs = getComputedStyle(e); if (cs.backgroundImage !== 'none') return 'gradient'; const c = parse(cs.backgroundColor); if (c.a > .5) return c; e = e.parentElement; } return { r: 255, g: 255, b: 255, a: 1 }; };
      const bad = []; let checked = 0, grad = 0;
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const seen = new Set();
      while (walker.nextNode()) {
        const t = walker.currentNode; if (!t.textContent.trim()) continue; const el = t.parentElement; if (seen.has(el)) continue; seen.add(el);
        const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none' || el.closest('.srOnly,[hidden]')) continue;
        const rc = el.getBoundingClientRect(); if (rc.width === 0 || rc.height === 0) continue;
        if (el.closest('button:disabled')) continue;
        const B = bg(el); if (B === 'gradient') { grad++; continue; }
        const F = parse(cs.color); const l1 = lum(F), l2 = lum(B); const ratio = (Math.max(l1, l2) + .05) / (Math.min(l1, l2) + .05);
        const size = parseFloat(cs.fontSize), bold = parseInt(cs.fontWeight) >= 700; const large = size >= 24 || (size >= 18.66 && bold);
        checked++; if (ratio < (large ? 3 : 4.5)) bad.push(`${ratio.toFixed(2)} "${t.textContent.trim().slice(0, 24)}" ${el.className.toString().slice(0, 24)}`);
      }
      const noName = [...document.querySelectorAll('button,a[href],input,[role=combobox]')].filter(e => !(e.getAttribute('aria-label') || e.textContent.trim() || (e.id && document.querySelector(`label[for="${e.id}"]`)))).length;
      const small = [...document.querySelectorAll('button,a[href]')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.width < 24 || r.height < 24) && getComputedStyle(e).display !== 'inline'; }).map(e => (e.getAttribute('aria-label') || e.textContent).trim().slice(0, 20) + ` ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`);
      const imgs = document.querySelectorAll('img').length;
      const lm = [...document.querySelectorAll('header,nav,main,footer,[role=search]')].length;
      const dupIds = [...document.querySelectorAll('[id]')].map(e => e.id).filter((id, i, a) => a.indexOf(id) !== i);
      return { checked, grad, bad: bad.slice(0, 15), badCount: bad.length, noName, small: small.slice(0, 8), imgs, landmarks: lm, dupIds };
    });
    console.log(n, JSON.stringify(r, null, 1));
    // perf: CLS + LCP + long tasks in the static harness
    const perf = await p.evaluate(() => new Promise((res) => { let cls = 0, lcp = 0; new PerformanceObserver((l) => l.getEntries().forEach(e => { if (!e.hadRecentInput) cls += e.value; })).observe({ type: 'layout-shift', buffered: true }); new PerformanceObserver((l) => l.getEntries().forEach(e => lcp = e.startTime)).observe({ type: 'largest-contentful-paint', buffered: true }); setTimeout(() => res({ cls: +cls.toFixed(4), lcp: Math.round(lcp) }), 1500); }));
    console.log(n, 'perf (static harness, local, no throttling):', JSON.stringify(perf));
  }
  await b.close();
})();
