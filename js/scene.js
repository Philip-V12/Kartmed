/* Cinematic hero scene: growing neurovascular network, drifting particles, Dubai skyline with parallax. */
(function () {
  const scene = document.querySelector('.scene');
  if (!scene) return;
  const canvas = scene.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const compact = scene.dataset.mode === 'compact';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const skylineSvg = scene.querySelector('.skyline');

  /* seeded random so the scene looks the same on every load */
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

  /* ---------- skyline ---------- */
  function buildSkyline() {
    if (!skylineSvg) return;
    const NS = 'http://www.w3.org/2000/svg';
    const W = 1600, H = 400;
    skylineSvg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    skylineSvg.setAttribute('preserveAspectRatio', 'xMidYMax slice');
    const mk = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
    const defs = mk('defs', {});
    defs.innerHTML = '<linearGradient id="bk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f5c45" stop-opacity=".75"/><stop offset="1" stop-color="#062a20" stop-opacity=".95"/></linearGradient>' +
      '<linearGradient id="md" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#083528"/><stop offset="1" stop-color="#031a13"/></linearGradient>';
    skylineSvg.appendChild(defs);

    const layer = (fill, count, minH, maxH, minW, maxW, spikes) => {
      const g = mk('g', { fill });
      let x = -20;
      while (x < W + 20) {
        const w = minW + rnd() * (maxW - minW);
        const h = minH + rnd() * (maxH - minH);
        const y = H - h;
        if (spikes && rnd() > 0.72) {
          g.appendChild(mk('path', { d: `M${x},${H} V${y + 20} L${x + w / 2},${y - 26} L${x + w},${y + 20} V${H}Z` }));
        } else {
          g.appendChild(mk('rect', { x, y, width: w, height: h }));
          if (rnd() > 0.8) g.appendChild(mk('rect', { x: x + w / 2 - 1.5, y: y - 24, width: 3, height: 24 }));
        }
        x += w + rnd() * 6;
      }
      return g;
    };
    skylineSvg.appendChild(layer('url(#bk)', 0, 80, 210, 26, 60, true));

    /* Burj Khalifa — stepped, tapering spire */
    const bx = 1090;
    const half = [[36, 400], [36, 270], [28, 270], [28, 190], [20, 190], [20, 124], [13, 124], [13, 70], [7, 70], [7, 36], [2.4, 36], [1.2, 6]];
    let d = `M${bx - half[0][0]},400`;
    half.forEach(([hw, y]) => { d += ` L${bx - hw},${y}`; });
    for (let i = half.length - 1; i >= 0; i--) d += ` L${bx + half[i][0]},${half[i][1]}`;
    d += ' Z';
    const burjGroup = mk('g', {});
    burjGroup.appendChild(mk('path', { d, fill: 'url(#md)' }));
    burjGroup.appendChild(mk('path', { d, fill: 'none', stroke: 'rgba(47,211,154,.35)', 'stroke-width': '1' }));
    skylineSvg.appendChild(burjGroup);

    /* Burj Al Arab sail */
    const sx = 380;
    skylineSvg.appendChild(mk('path', { d: `M${sx},400 V250 Q${sx + 6},190 ${sx + 30},140 Q${sx + 70},210 ${sx + 62},250 V400Z`, fill: 'url(#md)' }));

    skylineSvg.appendChild(layer('#02100b', 0, 40, 150, 22, 58, false));

    /* window lights */
    const lights = mk('g', { class: 'lights', fill: '#e9d9a0' });
    for (let i = 0; i < 70; i++) {
      const c = mk('circle', { cx: (rnd() * W).toFixed(0), cy: (300 + rnd() * 95).toFixed(0), r: (0.9 + rnd() * 0.9).toFixed(1) });
      c.style.animationDelay = (rnd() * 5).toFixed(2) + 's';
      lights.appendChild(c);
    }
    for (let y = 80; y < 390; y += 22) {
      const c = mk('circle', { cx: bx + (rnd() * 6 - 3), cy: y, r: 1 });
      c.style.animationDelay = (rnd() * 5).toFixed(2) + 's';
      lights.appendChild(c);
    }
    skylineSvg.appendChild(lights);
  }
  buildSkyline();

  /* ---------- vascular network ---------- */
  let W = 0, H = 0, DPR = 1, branches = [], particles = [], pulses = [];
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

  function grow(x, y, ang, len, depth, t0, out, maxDepth) {
    const pts = [{ x, y }];
    const steps = Math.max(8, Math.floor(len / 14));
    let a = ang;
    for (let i = 0; i < steps; i++) {
      a += (rnd() - 0.5) * 0.34;
      const s = len / steps;
      x += Math.cos(a) * s; y += Math.sin(a) * s;
      pts.push({ x, y });
    }
    const dur = 0.35 + len / 700;
    const br = { pts, depth, t0, dur, width: Math.max(0.6, (maxDepth - depth) * 1.25 + 0.4), length: len };
    out.push(br);
    if (depth < maxDepth) {
      const kids = depth < 2 ? 2 : (rnd() > 0.3 ? 2 : 1);
      for (let k = 0; k < kids; k++) {
        const spread = 0.42 + rnd() * 0.5;
        const na = a + (k === 0 ? -spread : spread) * (kids === 1 ? (rnd() > .5 ? 1 : -1) : 1);
        grow(x, y, na, len * (0.68 + rnd() * 0.12), depth + 1, t0 + dur * 0.9, out, maxDepth);
      }
    }
  }

  function build() {
    seed = 11;
    branches = []; particles = []; pulses = [];
    const maxD = compact ? 5 : 7;
    const rootX = compact ? W * 0.86 : W * (W < 760 ? 0.62 : 0.72);
    const rootY = compact ? H + 10 : H * 0.92;
    const base = Math.min(W, H) * (compact ? 0.32 : (W < 760 ? 0.2 : 0.3));
    grow(rootX, rootY, -Math.PI / 2 + 0.12, base, 0, 0, branches, maxD);
    if (!compact) {
      grow(W * 0.9, H * 0.96, -Math.PI / 2 - 0.35, base * 0.7, 1, 0.6, branches, maxD);
      grow(W * 0.52, H * 0.98, -Math.PI / 2 + 0.2, base * 0.55, 2, 1.2, branches, maxD);
    }
    const nPart = compact ? 25 : (W < 760 ? 35 : 70);
    for (let i = 0; i < nPart; i++) particles.push({ x: rnd() * W, y: rnd() * H, r: 0.6 + rnd() * 1.8, vx: (rnd() - 0.5) * 0.12, vy: -0.05 - rnd() * 0.18, a: 0.15 + rnd() * 0.5, p: rnd() * 6 });
    const nPulse = compact ? 10 : 26;
    for (let i = 0; i < nPulse; i++) {
      const b = branches[Math.floor(rnd() * branches.length)];
      pulses.push({ b, u: rnd(), s: 0.06 + rnd() * 0.12 });
    }
  }

  function resize() {
    const r = scene.getBoundingClientRect();
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = W * DPR; canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    build();
    if (reduce) draw(99);
  }

  function pointAt(b, u) {
    const f = u * (b.pts.length - 1), i = Math.min(Math.floor(f), b.pts.length - 2), k = f - i;
    return { x: b.pts[i].x + (b.pts[i + 1].x - b.pts[i].x) * k, y: b.pts[i].y + (b.pts[i + 1].y - b.pts[i].y) * k };
  }

  function strokeBranch(b, prog, ox, oy) {
    const n = Math.max(1, Math.floor((b.pts.length - 1) * prog));
    ctx.beginPath();
    ctx.moveTo(b.pts[0].x + ox, b.pts[0].y + oy);
    for (let i = 1; i <= n; i++) {
      const p = b.pts[i], q = b.pts[i - 1];
      ctx.quadraticCurveTo(q.x + ox, q.y + oy, (p.x + q.x) / 2 + ox, (p.y + q.y) / 2 + oy);
    }
    ctx.stroke();
  }

  let start = performance.now(), last = start, running = true;
  function draw(time) {
    ctx.clearRect(0, 0, W, H);
    mouse.x += (mouse.tx - mouse.x) * 0.04; mouse.y += (mouse.ty - mouse.y) * 0.04;
    const ox = mouse.x * -14, oy = mouse.y * -8;
    const t = reduce ? 99 : time;

    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';

    for (const b of branches) {
      const prog = Math.min(1, Math.max(0, (t - b.t0 - 0.4) / b.dur));
      if (prog <= 0) continue;
      const fade = 0.25 + (1 - b.depth / 8) * 0.5;
      ctx.strokeStyle = `rgba(47,211,154,${0.10 * fade})`;
      ctx.lineWidth = b.width * 5;
      strokeBranch(b, prog, ox, oy);
      ctx.strokeStyle = `rgba(120,240,190,${0.55 * fade})`;
      ctx.lineWidth = b.width;
      strokeBranch(b, prog, ox, oy);
    }

    for (const p of pulses) {
      const b = p.b;
      const grown = Math.min(1, Math.max(0, (t - b.t0 - 0.4) / b.dur));
      if (grown < 1) continue;
      const q = pointAt(b, p.u);
      const g = ctx.createRadialGradient(q.x + ox, q.y + oy, 0, q.x + ox, q.y + oy, 12 + b.width * 3);
      g.addColorStop(0, 'rgba(230,255,244,.95)'); g.addColorStop(0.3, 'rgba(47,211,154,.5)'); g.addColorStop(1, 'rgba(47,211,154,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(q.x + ox, q.y + oy, 12 + b.width * 3, 0, 6.283); ctx.fill();
    }

    for (const p of particles) {
      const tw = 0.5 + 0.5 * Math.sin(t * 0.8 + p.p);
      ctx.fillStyle = `rgba(191,238,219,${p.a * tw})`;
      ctx.beginPath(); ctx.arc(p.x + ox * 1.6, p.y + oy * 1.6, p.r, 0, 6.283); ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  function frame(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const time = (now - start) / 1000;
    for (const p of pulses) {
      p.u += p.s * dt;
      if (p.u >= 1) { p.b = branches[Math.floor(rnd() * branches.length)]; p.u = 0; }
    }
    for (const p of particles) {
      p.x += p.vx; p.y += p.vy;
      if (p.y < -10) { p.y = H + 10; p.x = rnd() * W; }
      if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10;
    }
    draw(time);
    if (skylineSvg) skylineSvg.style.transform = `translate(${mouse.x * 10}px, ${mouse.y * 4}px)`;
    requestAnimationFrame(frame);
  }

  window.addEventListener('resize', () => { clearTimeout(window.__rz); window.__rz = setTimeout(resize, 150); });
  if (!reduce) {
    scene.parentElement.addEventListener('pointermove', (e) => {
      const r = scene.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width - 0.5;
      mouse.ty = (e.clientY - r.top) / r.height - 0.5;
    });
    new IntersectionObserver((es) => {
      const vis = es[0].isIntersecting;
      if (vis && !running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
      if (!vis) running = false;
    }).observe(scene);
  }
  resize();
  if (!reduce) requestAnimationFrame(frame);
})();
