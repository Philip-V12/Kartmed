/* Kartmed temporary Christmas theme.
   Loaded by one line at the end of js/main.js, after the page has finished loading.
   To remove it early: delete that line and this folder. */
(function () {
  'use strict';
  const ENDS = Date.parse('2027-01-21T00:00:00+05:30'); // end of 20 January 2027, India time
  const NO_THEME = /(^|[\/_-])(payment|pay|checkout|cart|login|log-in|signin|sign-in|account)([\/._-]|$)/i;
  const STORE = 'kartmed-christmas';
  if (Date.now() >= ENDS || NO_THEME.test(location.pathname) || document.getElementById('kx-snow')) return;

  const root = document.documentElement;
  const main = document.querySelector('main');
  const header = document.querySelector('.site-header');
  if (!main || !header) return;
  const isHome = !!main.querySelector('.hero');
  const base = document.currentScript ? document.currentScript.src.replace(/[^\/]*$/, '') : 'christmas/';
  const added = [];

  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = base + 'theme.css';
  css.onload = start;
  document.head.append(css);

  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  function layer(tag, cls, parent, html) {
    const e = document.createElement(tag);
    e.className = 'kx ' + cls;
    e.setAttribute('aria-hidden', 'true');
    if (html) e.innerHTML = html;
    parent.append(e);
    added.push(e);
    return e;
  }

  /* ---------------------------------------------------------------- artwork */
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const pick = (a) => a[Math.floor(rnd() * a.length)];

  function wreathArt() {
    const leaf = (deg, r, tilt, len, wide, fill, vein) =>
      `<g transform="rotate(${deg.toFixed(1)} 100 100) translate(100 ${(100 - r).toFixed(1)}) rotate(${tilt.toFixed(1)})">` +
      `<path d="M0 0C${wide} ${-len * .25} ${wide * .8} ${-len * .75} 0 ${-len}C${-wide * .8} ${-len * .75} ${-wide} ${-len * .25} 0 0Z" fill="${fill}"/>` +
      `<path d="M0 -2V${-len * .8}" stroke="${vein}" stroke-width="1"/></g>`;
    let s = '<svg viewBox="0 0 200 224" fill="none"><circle cx="100" cy="100" r="62" stroke="#5e0a16" stroke-width="26"/>';
    for (let i = 0; i < 15; i++) s += leaf(i * 24 + rnd() * 10, 62 + rnd() * 8, i % 2 ? 62 : 118, 38, 9, pick(['#17452f', '#1f5a3c']), '#2f7a54');
    for (let i = 0; i < 30; i++) s += leaf(i * 12 + rnd() * 6, 64, 38 + rnd() * 20, 34, 10, pick(['#7d0d1c', '#8f1122']), '#b02a3c');
    for (let i = 0; i < 28; i++) s += leaf(i * 12.86 + rnd() * 6, 54, 105 + rnd() * 28, 30, 9, pick(['#a01326', '#8f1122']), '#c63a4d');
    for (let i = 0; i < 26; i++) s += leaf(i * 13.85 + rnd() * 6, 60, 68 + rnd() * 24, 31, 9, pick(['#c21d33', '#d32a41', '#b3182d']), '#ea6a7a');
    for (let i = 0; i < 9; i++) s += leaf(i * 40 + 14 + rnd() * 10, 62, i % 2 ? 50 : 122, 33, 8, pick(['#1d5a3a', '#26704a']), '#5aa07c');
    const at = (deg, r) => [100 + r * Math.sin(deg * Math.PI / 180), 100 - r * Math.cos(deg * Math.PI / 180)].map((n) => n.toFixed(1));
    [18, 72, 118, 236, 288, 340].forEach((d) => {
      [[0, 60], [7, 67], [8, 56]].forEach(([o, r]) => {
        const [x, y] = at(d + o, r);
        s += `<circle cx="${x}" cy="${y}" r="5" fill="#f0162f" stroke="#8b0a1a" stroke-width=".8"/><circle cx="${x - 1.6}" cy="${y - 1.7}" r="1.4" fill="#ffc2c8"/>`;
      });
    });
    [45, 95, 140, 222, 263, 314].forEach((d, i) => {
      const [x, y] = at(d, i % 2 ? 70 : 54);
      s += `<circle cx="${x}" cy="${y}" r="7" fill="#d9a53a" stroke="#a87416" stroke-width=".9"/><path d="M${x - 4} ${y - 1}a4.500 4.500 0 0 1 4-3.600" stroke="#fff0c0" stroke-width="1.700" stroke-linecap="round"/>`;
    });
    /* bow */
    return s + '<path d="M94 166L76 214L88 208L95 218L104 170Z" fill="#c08a22"/><path d="M106 166L124 214L112 208L105 218L96 170Z" fill="#d6a033"/>' +
      '<path d="M98 164C78 138 52 142 54 162C55 182 80 184 98 168Z" fill="#e3b04a"/><path d="M102 164C122 138 148 142 146 162C145 182 120 184 102 168Z" fill="#e3b04a"/>' +
      '<path d="M94 164C82 152 66 151 66 161C66 171 82 173 94 167Z" fill="#b57f1d"/><path d="M106 164C118 152 134 151 134 161C134 171 118 173 106 167Z" fill="#b57f1d"/>' +
      '<rect x="90" y="155" width="20" height="22" rx="7" fill="#f0c566"/><path d="M96 158v16M104 158v16" stroke="#c08a22" stroke-width="1.500"/></svg>';
  }

  function deer(x, lead) {
    const coat = lead ? '#9a6238' : '#875230', dark = '#5f3820';
    const leg = (lx, bend) => `<path d="M${lx} 66L${lx + bend} 80L${lx + bend * .3} 95" stroke="${coat}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M${lx + bend * .3} 94v3" stroke="#2c1a10" stroke-width="5.500" stroke-linecap="round"/>`;
    return `<g transform="translate(${x} 0)" fill="none">` +
      `<g class="kx-legs-a" style="transform-origin:14px 64px">${leg(12, -9)}</g><g class="kx-legs-b" style="transform-origin:46px 64px">${leg(47, 10)}</g>` +
      `<path d="M4 53C-3 50 -5 43 -1 41C4 42 8 47 9 52Z" fill="#f4e6d3"/>` +
      `<path d="M6 58C6 46 18 45 30 46C40 46 45 42 48 32L57 25L64 32C61 42 60 54 55 64C48 73 34 68 24 69C13 72 6 68 6 58Z" fill="${coat}"/>` +
      `<path d="M14 68C26 66 40 71 50 67C44 73 24 74 14 68Z" fill="#d9b48c"/>` +
      `<g class="kx-legs-b" style="transform-origin:18px 64px">${leg(19, -5)}</g><g class="kx-legs-a" style="transform-origin:50px 64px">${leg(52, 13)}</g>` +
      /* antlers, ear, head */
      `<path d="M54 22C49 15 48 9 50 2M50 13C45 12 42 9 41 5M60 21C60 14 63 8 68 4M61 13C65 14 69 13 72 11" stroke="${dark}" stroke-width="2.800" stroke-linecap="round"/>` +
      `<path d="M51 26C44 25 41 21 41 18C46 17 51 20 54 24Z" fill="${dark}"/>` +
      `<path d="M50 28C51 20 60 18 66 22L78 29C82 32 80 38 75 38C67 39 61 40 56 38C51 36 49 33 50 28Z" fill="${coat}"/>` +
      `<circle cx="64" cy="27" r="1.900" fill="#1d120b"/>` +
      `<circle cx="79" cy="31.500" r="${lead ? 4.6 : 2.9}" fill="${lead ? '#f0162f' : '#2c1a10'}"/>` + (lead ? '<circle cx="77.600" cy="30" r="1.200" fill="#ffc2c8"/>' : '') +
      /* collar and harness */
      `<path d="M47 39C51 43 56 45 61 44" stroke="#c21d33" stroke-width="4.500" stroke-linecap="round"/><circle cx="55" cy="47" r="2.700" fill="#e3b04a"/><path d="M30 46C29 54 29 62 31 69" stroke="#c21d33" stroke-width="3.500"/></g>`;
  }

  function sleighArt() {
    return '<svg viewBox="0 0 350 108" fill="none">' +
      '<path d="M112 58C150 50 172 56 196 56M196 56C230 50 262 54 286 54" stroke="#e3b04a" stroke-width="1.800"/>' +
      deer(168, false) + deer(262, true) +
      /* sack in the back */
      '<path d="M16 52C10 32 20 20 32 20C46 20 54 34 50 54Z" fill="#35a56c"/><path d="M24 22C29 26 36 26 41 22L38 15H27Z" fill="#4dbb82"/><path d="M24 22C30 25 36 25 41 22" stroke="#e3b04a" stroke-width="2.500"/>' +
      /* Santa, seated */
      '<path d="M52 66C48 44 58 35 70 35C84 35 92 46 90 66Z" fill="#cf2036"/><path d="M53 57H90" stroke="#26201f" stroke-width="5"/><rect x="69" y="53.500" width="8" height="7" rx="1.500" fill="#e3b04a"/>' +
      '<path d="M74 43C84 46 92 52 102 55" stroke="#b3182d" stroke-width="9" stroke-linecap="round"/><path d="M99 50L97 59" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="106" cy="57" r="4.800" fill="#26201f"/>' +
      '<circle cx="75" cy="25" r="10.500" fill="#f3c6a5"/><path d="M65 24C64 38 70 46 78 46C86 45 88 36 86 28C82 31 76 31 73 28C70 27 67 26 65 24Z" fill="#fff"/><circle cx="85.500" cy="26" r="2.500" fill="#e89a7f"/><circle cx="80" cy="22.500" r="1.400" fill="#26201f"/>' +
      '<path d="M64 19C64 8 74 3 84 8C86 11 87 14 87 18Z" fill="#cf2036"/><path d="M70 9C60 5 52 9 48 17" stroke="#cf2036" stroke-width="7" stroke-linecap="round"/><circle cx="47" cy="19" r="4.600" fill="#fff"/><path d="M64 19H87" stroke="#fff" stroke-width="6" stroke-linecap="round"/>' +
      /* sleigh body, gold trim, runner */
      '<path d="M6 40C2 30 14 28 15 38C17 50 26 54 44 54H92C104 54 112 48 114 38C124 40 124 56 116 68C110 78 100 82 88 82H36C16 82 8 64 6 40Z" fill="#b3182d"/>' +
      '<path d="M6 40C2 30 14 28 15 38C17 50 26 54 44 54H92C104 54 112 48 114 38" stroke="#e3b04a" stroke-width="3.500" stroke-linecap="round"/>' +
      '<path d="M26 66C38 74 48 62 60 68C72 74 84 62 98 67" stroke="#e3b04a" stroke-width="2.200" stroke-linecap="round"/>' +
      '<path d="M36 82L32 95M86 82L90 95" stroke="#c08a22" stroke-width="3.500"/><path d="M10 95H112C126 95 132 86 126 78C121 74 115 79 119 84" stroke="#e3b04a" stroke-width="4" stroke-linecap="round"/></svg>';
  }

  function santaArt() {
    return '<svg viewBox="0 0 230 250" fill="none">' +
      /* sack contents: stethoscope, first-aid case with green cross, gift */
      '<path d="M30 118C14 96 22 72 38 74C52 76 50 94 46 112" stroke="#33475c" stroke-width="5" stroke-linecap="round"/><circle cx="29" cy="121" r="8" fill="#c9d3dd" stroke="#33475c" stroke-width="3"/>' +
      '<g transform="rotate(-9 62 98)"><path d="M52 80v-7h20v7" stroke="#b9c6d2" stroke-width="4" stroke-linejoin="round"/><rect x="36" y="80" width="52" height="48" rx="5" fill="#fff"/><path d="M36 85a5 5 0 0 1 5-5h42a5 5 0 0 1 5 5v5H36Z" fill="#dfe7ee"/><path d="M58 94h8v7h7v8h-7v7h-8v-7h-7v-8h7Z" fill="#0B9B72"/></g>' +
      '<g transform="rotate(14 98 112)"><rect x="84" y="98" width="28" height="36" fill="#cf2036"/><path d="M98 98v36M84 109h28" stroke="#e3b04a" stroke-width="5"/><path d="M98 97C90 84 82 90 88 96ZM98 97C106 84 114 90 108 96Z" fill="#e3b04a"/></g>' +
      /* sack */
      '<path d="M26 128C8 158 4 206 18 236H104C118 206 116 158 100 128Z" fill="#35a56c"/><path d="M42 134C30 164 28 206 34 236M72 136C78 166 78 206 74 236" stroke="#247d50" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M22 126C44 138 82 138 104 126" stroke="#e3b04a" stroke-width="7" stroke-linecap="round"/>' +
      /* boots and trousers */
      '<path d="M122 206h26v22h-26zM156 206h26v22h-26z" fill="#a01326"/><path d="M118 224h31v16h-39c0-9 3-13 8-16zM155 224h31c5 3 8 7 8 16h-39z" fill="#26201f"/>' +
      /* waving arm, behind the head */
      '<g class="kx-arm" style="transform-origin:184px 134px"><path d="M180 136C200 130 208 112 208 92" stroke="#b3182d" stroke-width="23" stroke-linecap="round"/><path d="M197 88L220 90" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M199 80C196 66 202 58 210 58C219 58 223 68 219 82Z" fill="#26201f"/><path d="M202 76C195 74 192 69 193 65" stroke="#26201f" stroke-width="7" stroke-linecap="round"/></g>' +
      /* coat */
      '<path d="M112 214C106 168 114 122 152 120C190 122 198 168 192 214Z" fill="#cf2036"/><path d="M152 122V212" stroke="#fff" stroke-width="12"/><path d="M109 212H195" stroke="#fff" stroke-width="15" stroke-linecap="round"/>' +
      '<path d="M110 178C136 184 168 184 194 178V192C168 198 136 198 110 192Z" fill="#26201f"/><rect x="140" y="177" width="24" height="20" rx="3" fill="#e3b04a"/><rect x="146" y="182.500" width="12" height="9" rx="1" fill="#26201f"/>' +
      /* arm holding the sack */
      '<path d="M124 138C112 146 108 150 102 146" stroke="#b3182d" stroke-width="22" stroke-linecap="round"/><path d="M107 135L98 155" stroke="#fff" stroke-width="11" stroke-linecap="round"/><circle cx="90" cy="139" r="11.500" fill="#26201f"/>' +
      /* head: beard, face, hat */
      '<path d="M118 82C110 112 124 146 152 154C180 146 194 112 186 82Z" fill="#fff"/><path d="M130 128C136 140 144 146 152 149M174 128C170 136 164 142 160 144" stroke="#dbe4ee" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M124 74H180C182 94 172 106 152 106C132 106 122 94 124 74Z" fill="#f3c6a5"/><circle cx="131" cy="93" r="6" fill="#ec9d86"/><circle cx="173" cy="93" r="6" fill="#ec9d86"/>' +
      '<path d="M135 84q4-5 8 0M161 84q4-5 8 0" stroke="#26201f" stroke-width="3" stroke-linecap="round"/><path d="M132 76q6-4 12-1M160 75q6-3 12 1" stroke="#fff" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M144 112C147 119 157 119 160 112Z" fill="#a01326"/><path d="M152 101C143 97 130 101 126 111C137 115 148 113 152 107C156 113 167 115 178 111C174 101 161 97 152 101Z" fill="#fff" stroke="#dbe4ee" stroke-width="1.500"/><ellipse cx="152" cy="96" rx="7" ry="5.500" fill="#e58d74"/>' +
      '<path d="M120 66C120 34 140 16 164 22C178 28 184 46 184 66Z" fill="#cf2036"/><path d="M146 22C124 14 104 26 100 50" stroke="#cf2036" stroke-width="17" stroke-linecap="round"/><path d="M142 30C126 26 114 34 109 46" stroke="#a01326" stroke-width="3" stroke-linecap="round"/><circle cx="99" cy="57" r="11" fill="#fff"/>' +
      '<path d="M122 67C140 62 164 62 182 67" stroke="#fff" stroke-width="16" stroke-linecap="round"/></svg>';
  }

  /* the tail and pom-pom are one group, so they swing on their own */
  const hatArt = '<div class="kx-hop"><svg viewBox="0 0 64 54" fill="none">' +
    '<path d="M17 44C17 25 26 9 41 8C52 12 56 28 56 44Z" fill="#cf2036"/><path d="M44 10C52 16 55 30 55.500 44H48C49 30 48 18 44 10Z" fill="#a01326"/>' +
    '<g class="kx-tail"><path d="M50 15C45 1 17 -1 7 25L14 28C19 19 27 18 32 24C38 27 46 23 50 15Z" fill="#cf2036"/><path d="M31 24C27 17 19 18 14 28" stroke="#a01326" stroke-width="2.400" stroke-linecap="round"/>' +
    '<circle cx="9.500" cy="30" r="7" fill="#fff" stroke="#b4c5d6" stroke-width="1.600"/></g>' +
    '<path d="M18 38C22 35 25 38 28 36.500C31 34.500 35 37.500 38 36C42 34.500 45 37.500 48 36.500C52 35 55 37 57 39C62 41 62 49 57 50C54 52.500 50 50 47 51.500C43 53 40 50.500 36 51.500C32 53 29 50.500 25 51.500C21 52.500 19 50.500 16 50C11 48 12 40 18 38Z" fill="#fff" stroke="#b4c5d6" stroke-width="1.600" stroke-linejoin="round"/></svg></div>';

  const driftArt = '<svg viewBox="0 0 1200 52" preserveAspectRatio="none"><path d="M0 26C160 2 330 4 520 22C720 40 900 34 1010 14C1090 2 1150 8 1200 18V52H0Z" fill="#cfdcf0"/><path d="M0 38C180 18 360 20 560 30C760 42 930 42 1040 28C1110 20 1160 22 1200 30V52H0Z" fill="#fff"/></svg>';
  const edgeArt = '<svg xmlns="http://www.w3.org/2000/svg" width="420" height="18" viewBox="0 0 420 18" preserveAspectRatio="none"><path fill="#fff" d="M0 0H420V7C408 7 404 14 390 14C376 14 372 6 358 6C346 6 342 11 330 11C316 11 312 18 294 18C278 18 276 8 262 8C250 8 246 13 234 13C220 13 218 5 202 5C188 5 186 16 168 16C152 16 150 7 136 7C124 7 122 12 108 12C94 12 92 6 78 6C62 6 60 17 42 17C24 17 20 7 0 7Z"/></svg>';

  /* ------------------------------------------------------------- measuring */
  const BOXES = 'img,video,iframe,form,input,select,textarea,button,table,details,.btn,.tile,.card,.pillar,.map-card,.stage,.art,svg,canvas';
  /* every line of text, and every picture, button, form and card in a section */
  function obstacles(section) {
    const out = [], sr = section.getBoundingClientRect();
    const push = (r) => { if (r.width > 1 && r.height > 1) out.push({ l: r.left - sr.left, t: r.top - sr.top, r: r.right - sr.left, b: r.bottom - sr.top }); };
    const skip = (e) => e.closest('.kx,.scene,script,style');
    const walk = document.createTreeWalker(section, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    while (walk.nextNode()) {
      const n = walk.currentNode;
      if (!n.data.trim() || skip(n.parentElement)) continue;
      range.selectNodeContents(n);
      for (const r of range.getClientRects()) push(r);
    }
    section.querySelectorAll(BOXES).forEach((e) => { if (!skip(e)) push(e.getBoundingClientRect()); });
    return { list: out, w: sr.width, h: sr.height };
  }
  const free = (o, l, t, w, h, gap) => l >= 0 && t >= 0 && l + w <= o.w && t + h <= o.h &&
    !o.list.some((b) => l < b.r + gap && l + w > b.l - gap && t < b.b + gap && t + h > b.t - gap);

  /* --------------------------------------------------------------- wreaths */
  const RATIO = 224 / 200;
  let ring = '', topPair = [], small = [];
  function makeWreath(section, alt) {
    const e = layer('div', 'kx-wreath' + (alt ? ' kx-alt' : ''), section, '<div class="kx-ribbon"></div><div class="kx-ring">' + ring + '</div>');
    return { e, section };
  }
  function putWreath(w, size, left, top, ribbon) {
    w.e.style.display = size ? '' : 'none';
    if (!size) return;
    const h = size * RATIO;
    w.e.style.cssText = `left:${left}px;top:${top}px;width:${size}px;height:${h + ribbon}px`;
    w.e.firstChild.style.height = ribbon + size * .16 + 'px';
    w.e.lastChild.style.height = h + 'px';
  }

  function placeTopPair() {
    if (!topPair.length) return;
    const section = topPair[0].section, o = obstacles(section);
    const top = header.offsetHeight - section.getBoundingClientRect().top - scrollY;
    const inset = clamp(o.w * .02, 10, 40);
    const best = [0, 1].map((side) => {
      for (let s = 184; s >= 40; s -= 4) {
        const rib = clamp(s * .3, 16, 54), pad = s * .04; // pad: room for the sway
        const left = side ? o.w - inset - s : inset;
        if (free(o, left - pad, top, s + pad * 2, s * RATIO + rib, 12)) return s;
      }
      return 0;
    });
    const s = best[0] && best[1] ? Math.min(...best) : 0; // a matching pair
    topPair.forEach((w, side) => {
      const size = s || best[side];
      putWreath(w, size, side ? o.w - inset - size : inset, top, clamp(size * .3, 16, 54));
    });
  }

  function placeSmall() {
    let side = 1, used = 0;
    small.forEach((w) => {
      w.e.style.display = 'none';
      if (used >= 4) return;
      const o = obstacles(w.section), sr = w.section.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(w.heading);
      const hr = range.getBoundingClientRect(), wr = (w.heading.closest('.wrap') || w.section).getBoundingClientRect();
      const mid = (hr.top + hr.bottom) / 2 - sr.top, L = wr.left - sr.left, R = wr.right - sr.left;
      const find = (right) => {
        for (let s = 112; s >= 40; s -= 4) {
          const h = s * RATIO + 10, pad = s * .06; // pad: room for the sway
          const xs = right ? [R - s, hr.right - sr.left + 32, R + 14] : [L - s - 14, hr.left - sr.left - s - 32, L];
          for (const y of [mid - h / 2, hr.top - sr.top - h - 14])
            for (const x of xs)
              if (x - pad >= 4 && x + s + pad <= o.w - 4 && free(o, x - pad, y, s + pad * 2, h, 10)) return [s, x, y];
        }
        return null;
      };
      const spot = find(side > 0);
      if (!spot) return;
      putWreath(w, spot[0], spot[1], spot[2], 10);
      used++; side = -side;
    });
  }

  /* ----------------------------------------------------------------- Santa */
  let fly = null, santa = null, cta = null;
  function placeFly() {
    if (!fly) return;
    const section = fly.parentElement, o = obstacles(section);
    const top = header.offsetHeight + 20;
    const textTop = Math.min(...o.list.map((b) => b.t));
    const h = clamp(textTop - top - 14, 0, 104);
    fly.style.display = h < 34 ? 'none' : '';
    fly.style.height = h + 'px';
    fly.style.width = h * 350 / 108 + 'px';
    fly.style.top = top + 4 + 'px';
    /* translateX(%) is relative to the sleigh, so pass the banner width in px */
    fly.style.setProperty('--kx-w', o.w + 'px');
  }
  function placeSanta() {
    if (!santa) return;
    cta.style.paddingBottom = '';
    const put = (h, left) => { santa.style.cssText = `height:${h}px;width:${h * .92}px;left:${left}px;bottom:16px`; };
    let o = obstacles(cta);
    if (o.w > 700) {
      for (let h = 230; h >= 170; h -= 10) {
        const w = h * .92;
        /* the clear gap nearest the middle of the section */
        for (let d = 0; d < o.w / 2 - w; d += 12)
          for (const x of [o.w / 2 - w / 2 - d, o.w / 2 - w / 2 + d])
            if (free(o, x, o.h - h - 16, w, h, 20)) return put(h, x);
      }
    }
    /* no clear gap: stand below the button, with extra space */
    const h = o.w > 700 ? 210 : 180, low = Math.max(...o.list.map((b) => b.b));
    cta.style.paddingBottom = h + 16 + 32 + 'px';
    o = { w: o.w, low };
    put(h, o.w / 2 - h * .46);
  }

  /* ------------------------------------------------------------------ snow */
  let canvas, ctx, W = 0, H = 0, dpr = 1, flakes = [], zones = [], raf = 0, last = 0, on = false;
  const sprites = {};
  function makeSprites() {
    const colours = { dark: ['#ffffff', '#ffffff'], light: ['#9fbbe4', '#86a6d8'] };
    for (const key in colours) sprites[key] = colours[key].map((c, k) => {
      const s = document.createElement('canvas'), g = s.getContext('2d');
      s.width = s.height = 64;
      g.translate(32, 32);
      if (k === 0) {
        const f = g.createRadialGradient(0, 0, 0, 0, 0, 30);
        f.addColorStop(0, c); f.addColorStop(.5, c); f.addColorStop(1, c + '00');
        g.fillStyle = f; g.beginPath(); g.arc(0, 0, 30, 0, 7); g.fill();
      } else {
        g.strokeStyle = c; g.lineWidth = 3.4; g.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
          g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -28);
          g.moveTo(-8, -25); g.lineTo(0, -17); g.lineTo(8, -25);
          g.stroke();
          g.rotate(Math.PI / 3);
        }
      }
      return s;
    });
  }
  const newFlake = (y) => {
    const crystal = Math.random() < .2, z = Math.random();
    return { x: Math.random() * W, y, k: crystal ? 1 : 0, r: crystal ? 6 + z * 5 : 1.6 + z * 3.4, v: 22 + z * 42, a: .45 + Math.random() * .5, p: Math.random() * 6.28, q: .4 + Math.random() * .7, s: 7 + Math.random() * 14, t: (Math.random() - .5) * .8 };
  };
  /* which bands of the page are dark, so that snow stays visible on white */
  const lum = (c) => { const m = c.match(/[\d.]+/g); return !m || m[3] === '0' ? null : (.299 * m[0] + .587 * m[1] + .114 * m[2]) / 255; };
  function measureZones() {
    zones = [];
    document.querySelectorAll('main > section, main > * > section, .site-footer').forEach((s) => {
      const r = s.getBoundingClientRect(), cs = getComputedStyle(s), t = r.top + scrollY, b = r.bottom + scrollY;
      const stops = cs.backgroundImage.match(/rgba?\([^)]+\)/g);
      if (stops && lum(cs.backgroundColor) === null) {
        zones.push({ t, b: t + 80, d: lum(stops[0]) < .6 }, { t: t + 80, b, d: lum(stops[stops.length - 1]) < .6 });
      } else { const l = lum(cs.backgroundColor); zones.push({ t, b, d: l !== null && l < .6 }); }
    });
  }
  function sizeSnow() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = root.clientWidth; H = innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    const n = Math.round(clamp(W * H / 6800, 56, 190));
    while (flakes.length < n) flakes.push(newFlake(Math.random() * H));
    flakes.length = n;
  }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, .05), y0 = scrollY;
    last = now;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.y += f.v * dt; f.p += f.q * dt;
      if (f.y > H + 12) Object.assign(f, newFlake(-12));
      const x = f.x + Math.sin(f.p) * f.s, py = f.y + y0;
      let dark = false;
      for (const z of zones) if (py >= z.t && py < z.b) { dark = z.d; break; }
      const img = sprites[dark ? 'dark' : 'light'][f.k];
      ctx.globalAlpha = dark ? f.a : Math.min(1, f.a + .2);
      if (f.k) {
        const c = Math.cos(f.p * f.t), s = Math.sin(f.p * f.t);
        ctx.setTransform(c * dpr, s * dpr, -s * dpr, c * dpr, x * dpr, f.y * dpr);
        ctx.drawImage(img, -f.r, -f.r, f.r * 2, f.r * 2);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      } else ctx.drawImage(img, x - f.r, f.y - f.r, f.r * 2, f.r * 2);
    }
  }
  function runSnow() {
    cancelAnimationFrame(raf); raf = 0;
    if (on && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); }
    else if (!on) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); }
  }

  /* ---------------------------------------------------------------- button */
  let button;
  function setOn(v, save) {
    on = v;
    root.classList.toggle('kx-on', on);
    button.setAttribute('aria-label', on ? 'Stop the snow and festive movement' : 'Start the snow and festive movement');
    button.title = on ? 'Stop the snow' : 'Start the snow';
    if (save) try { localStorage.setItem(STORE, on ? 'on' : 'off'); } catch (e) { /* storage blocked */ }
    runSnow();
  }
  function placeButton() {
    /* lift above anything else fixed in the bottom left corner, such as a mobile bar */
    button.style.bottom = '';
    const r = button.getBoundingClientRect();
    let lift = 0;
    for (const [x, y] of [[r.left + 2, r.bottom - 2], [r.right - 2, r.bottom - 2], [r.left + 22, r.top + 2]])
      for (let e of document.elementsFromPoint(x, y))
        for (; e && e !== document.body; e = e.parentElement)
          if (!e.closest('.kx,.kx-btn,.site-header') && getComputedStyle(e).position === 'fixed') lift = Math.max(lift, innerHeight - e.getBoundingClientRect().top + 12);
    if (lift && lift < innerHeight / 2) button.style.bottom = lift + 'px';
  }

  /* ---------------------------------------------- hats, red + on the logos */
  const logo = header.querySelector('.brand img');
  const contact = header.querySelector('.nav .cta');
  const logoSrc = logo && logo.getAttribute('src');
  const icons = [...document.querySelectorAll('link[rel="icon"]')];
  let redIcon = null;
  function dressHeader() {
    if (logo) { layer('div', 'kx-hat kx-hat-k', logo.parentElement, hatArt); logo.src = base + 'kartmed-logo-red.svg'; }
    if (contact) layer('div', 'kx-hat kx-hat-cta', contact, hatArt);
    redIcon = Object.assign(document.createElement('link'), { rel: 'icon', type: 'image/png', href: base + 'favicon-red.png' });
    icons.forEach((i) => i.remove());
    document.head.append(redIcon);
  }
  function undressHeader() {
    if (logo) logo.src = logoSrc;
    if (redIcon) { redIcon.remove(); document.head.append(...icons); }
  }

  /* ----------------------------------------------------------------- start */
  let edge, watcher, timer = 0, ticker = 0;
  function layout() {
    edge.style.top = header.offsetHeight - 1 + 'px';
    placeSanta(); placeTopPair(); placeSmall(); placeFly(); placeButton(); measureZones();
  }
  const queue = () => { clearTimeout(timer); timer = setTimeout(layout, 160); };
  const onResize = () => { sizeSnow(); queue(); };
  const onVisible = () => { if (Date.now() >= ENDS) stopForGood(); else runSnow(); };

  function start() {
    root.classList.add('kx-themed');
    canvas = layer('canvas', '', document.body); canvas.id = 'kx-snow'; ctx = canvas.getContext('2d');
    edge = layer('div', 'kx-edge', document.body);
    edge.style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(edgeArt)}")`;

    button = document.createElement('button');
    button.type = 'button'; button.className = 'kx-btn';
    button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.500v19M3.800 7.250l16.400 9.500M20.200 7.250L3.800 16.750M9.500 4L12 6.500 14.500 4M9.500 20l2.500-2.500 2.500 2.500M3.900 10.600l3.400-.9-.9-3.400M17.600 17.700l-.9-3.400 3.400-.9M3.900 13.400l3.400.9-.9 3.400M17.600 6.300l-.9 3.400 3.400.9"/><path class="kx-slash" d="M4 4l16 16" stroke="#ff5a6a" stroke-width="2.600"/></svg>';
    button.addEventListener('click', () => setOn(!on, true));
    document.body.append(button); added.push(button);

    dressHeader();
    ring = wreathArt();
    const sections = [...main.querySelectorAll('section')];
    topPair = [makeWreath(sections[0], false), makeWreath(sections[0], true)];
    if (isHome) {
      fly = layer('div', 'kx-fly', sections[0], '<div class="kx-bob">' + sleighArt() + '</div>');
      cta = sections.filter((s) => s.querySelector('.band .btn')).pop();
      if (cta) { layer('div', 'kx-drift', cta, driftArt); santa = layer('div', 'kx-santa', cta, santaArt()); }
    }
    sections.slice(1).filter((s) => s !== cta).forEach((s, i) => {
      const heading = s.querySelector('h2');
      if (heading) small.push(Object.assign(makeWreath(s, i % 2), { heading }));
    });

    makeSprites(); sizeSnow(); layout();
    let saved = null;
    try { saved = localStorage.getItem(STORE); } catch (e) { /* storage blocked */ }
    setOn(saved ? saved === 'on' : !matchMedia('(prefers-reduced-motion: reduce)').matches, false);

    addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisible);
    watcher = new ResizeObserver(queue); // late images, opened FAQs
    watcher.observe(main);
    if (document.fonts) document.fonts.ready.then(queue);
    setTimeout(queue, 3000); // after the banner text has finished easing in
    ticker = setInterval(() => { if (Date.now() >= ENDS) stopForGood(); }, 60000);
  }

  function stopForGood() {
    cancelAnimationFrame(raf); clearInterval(ticker); clearTimeout(timer);
    removeEventListener('resize', onResize);
    document.removeEventListener('visibilitychange', onVisible);
    if (watcher) watcher.disconnect();
    if (cta) cta.style.paddingBottom = '';
    added.forEach((e) => e.remove());
    undressHeader();
    root.classList.remove('kx-on', 'kx-themed');
    css.remove();
  }
})();
