import { useEffect, useRef, useState } from 'react';

export default function FleetStopsCard() {
  const mapRef = useRef(null);
  const [flipped, setFlipped] = useState(false);
  const [hasFlippedOnce, setHasFlippedOnce] = useState(false);
  const flippedRef = useRef(false);
  const flipStartRef = useRef(0);
  const hasFlippedOnceRef = useRef(false);

  useEffect(() => {
    flippedRef.current = flipped;
    flipStartRef.current = performance.now();
  }, [flipped]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.innerHTML = '';

    const R = [
      {
        name: 'Bike',
        plan: [
          ['shop', 'Shop', 2],
          ['shop', 'Shop', 2],
        ],
        color: '#C8A6FF',
        type: 'bike',
        speed: 30,
        pts: [
          [60, 540],
          [220, 540],
          [220, 420],
          [380, 420],
          [380, 60],
          [540, 60],
        ],
      },
      {
        name: 'Truck',
        plan: [
          ['tea', 'Tea Break', 2],
          ['shop', 'Shop', 2],
        ],
        color: '#E0C6FF',
        type: 'truck',
        speed: 38,
        pts: [
          [60, 420],
          [60, 300],
          [540, 300],
          [540, 180],
          [700, 180],
          [700, 60],
          [840, 60],
        ],
      },
      {
        name: 'Chalat',
        plan: [
          ['tea', 'Tea Break', 2],
          ['shop', 'Shop', 2],
        ],
        color: '#B894F6',
        type: 'walk',
        speed: 7,
        pts: [
          [220, 540],
          [700, 540],
          [700, 420],
          [840, 420],
          [840, 300],
        ],
      },
    ];

    function el(tag, a, parent = map) {
      const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
      for (const k in a) e.setAttribute(k, a[k]);
      parent.appendChild(e);
      return e;
    }

    // SVG Glow Filter for neon-lavender routes & nodes
    const defs = el('defs', {});
    defs.innerHTML =
      `<filter id="tf-glow" x="-30%" y="-30%" width="160%" height="160%">` +
      `<feGaussianBlur stdDeviation="3.5" result="blur"/>` +
      `<feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>` +
      `</filter>`;

    const X = [60, 220, 380, 540, 700, 840];
    const Y = [60, 180, 300, 420, 540];
    const EX = [-580, -420, -260, -100, ...X, 1000, 1160];
    const EY = [-180, -60, ...Y, 660, 780];

    // City blocks in muted dark purple
    for (let i = 0; i < EX.length - 1; i++) {
      for (let j = 0; j < EY.length - 1; j++) {
        const x = EX[i] + 14;
        const y = EY[j] + 14;
        const w = EX[i + 1] - EX[i] - 28;
        const h = EY[j + 1] - EY[j] - 28;
        const c = (i + j) % 4 === 0 ? '#5C4B6D' : '#534363';
        el('rect', { x, y, width: w * 0.48, height: h, rx: 5, fill: c, opacity: 0.72 });
        el('rect', { x: x + w * 0.54, y, width: w * 0.46, height: h, rx: 5, fill: c, opacity: 0.65 });
      }
    }

    // Subtle dark river
    const river = 'M-600 252C-120 252 160 215 380 222S680 262 1180 248';
    el('path', { d: river, fill: 'none', stroke: '#3C2F4A', 'stroke-width': 44, opacity: 0.85 });
    el('path', {
      d: river,
      fill: 'none',
      stroke: '#8B77A1',
      'stroke-width': 1.4,
      'stroke-dasharray': '14 18',
      opacity: 0.45,
    });

    // Roads in soft lavender-slate
    const roadX = [-420, -260, -100, ...X, 1000];
    const roadY = [-60, ...Y, 660];
    [...roadX.map((x) => `M${x} -200V800`), ...roadY.map((y) => `M-600 ${y}H1180`)].forEach((d) => {
      el('path', { d, stroke: '#453654', 'stroke-width': 12 });
      el('path', { d, stroke: '#7A688C', 'stroke-width': 7.5, opacity: 0.65 });
    });

    // Architectural buildings & shops on city blocks (dark-purple themed)
    const landmarks = el('g', { style: 'pointer-events:none' });
    landmarks.innerHTML =
      `<g transform="translate(106 86)">` +
      `<rect width="68" height="68" rx="6" fill="#5D4C6E" stroke="#7A688C" stroke-width="1" opacity="0.75"/>` +
      `<rect x="10" y="10" width="48" height="48" rx="4" fill="#4B3B5B"/>` +
      `<rect x="18" y="18" width="14" height="14" rx="2" fill="#6E5B82"/>` +
      `</g>` +
      `<g transform="translate(412 88)">` +
      `<rect width="96" height="62" rx="5" fill="#5D4C6E" stroke="#7A688C" stroke-width="1" opacity="0.75"/>` +
      `<path d="M14 12v38M32 12v38M50 12v38M68 12v38M82 12v38" stroke="#473857" stroke-width="2"/>` +
      `<rect x="34" y="20" width="28" height="22" rx="3" fill="#736087" opacity="0.5"/>` +
      `</g>` +
      `<g transform="translate(588 94)">` +
      `<rect width="64" height="52" rx="5" fill="#5D4C6E" stroke="#7A688C" stroke-width="1" opacity="0.78"/>` +
      `<rect x="10" y="10" width="44" height="24" rx="2" fill="#4B3B5B"/>` +
      `<path d="M6 36h52l4 10H2z" fill="#B91A19" opacity="0.55"/>` +
      `</g>` +
      `<g transform="translate(266 332)">` +
      `<rect width="68" height="54" rx="5" fill="#5D4C6E" stroke="#7A688C" stroke-width="1" opacity="0.75"/>` +
      `<rect x="10" y="10" width="48" height="24" rx="3" fill="#4B3B5B"/>` +
      `<path d="M6 36h56l3 10H3z" fill="#CEA72B" opacity="0.55"/>` +
      `</g>` +
      `<g transform="translate(734 326)">` +
      `<rect width="74" height="66" rx="6" fill="#5D4C6E" stroke="#7A688C" stroke-width="1" opacity="0.78"/>` +
      `<rect x="10" y="10" width="24" height="46" rx="3" fill="#4B3B5B"/>` +
      `<rect x="40" y="10" width="24" height="46" rx="3" fill="#4B3B5B"/>` +
      `</g>` +
      `<g transform="translate(426 452)">` +
      `<rect width="68" height="52" rx="5" fill="#5D4C6E" stroke="#7A688C" stroke-width="1" opacity="0.75"/>` +
      `<rect x="10" y="10" width="48" height="24" rx="2" fill="#4B3B5B"/>` +
      `<path d="M6 36h56l3 10H3z" fill="#8C6FB0" opacity="0.6"/>` +
      `</g>`;

    function rounded(p) {
      let d = 'M' + p[0];
      for (let i = 1; i < p.length - 1; i++) {
        const b = p[i];
        const toward = (q) => {
          const l = Math.hypot(q[0] - b[0], q[1] - b[1]);
          return [b[0] + ((q[0] - b[0]) * 22) / l, b[1] + ((q[1] - b[1]) * 22) / l];
        };
        d += `L${toward(p[i - 1])}Q${b} ${toward(p[i + 1])}`;
      }
      return d + 'L' + p[p.length - 1];
    }

    const wheel = (x, y, w, h) =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#1A161D" stroke="#1A161D" stroke-width=".6"/>`;

    const art = {
      truck: () =>
        `<rect x="2" y="-3" width="7" height="6" fill="#3B2D46"/>` +
        `<rect x="7" y="-8.5" width="15" height="17" rx="4" fill="#FFFFFF" stroke="#1A161D" stroke-width="1.1"/>` +
        `<path d="M15 -6.5C18.5 -6 20 -4 20 0C20 4 18.5 6 15 6.5Z" fill="#3B2D46" stroke="#1A161D" stroke-width=".7"/>` +
        `<rect x="8.5" y="-5.5" width="5" height="11" rx="1.5" fill="#E5D4FF" stroke="#1A161D33" stroke-width=".8"/>` +
        `<ellipse cx="21.5" cy="-5.5" rx="1.5" ry="2" fill="#CEA72B"/><ellipse cx="21.5" cy="5.5" rx="1.5" ry="2" fill="#CEA72B"/>`,
      truckTrailer: () =>
        `<ellipse cx="-12" cy="2" rx="20" ry="11.5" fill="#1A161D44"/>` +
        wheel(-26, -11.5, 8, 3.2) +
        wheel(-26, 8.3, 8, 3.2) +
        wheel(-8, -11.5, 8, 3.2) +
        wheel(-8, 8.3, 8, 3.2) +
        `<rect x="-28" y="-9" width="32" height="18" rx="3" fill="#2A2033" stroke="#C8A6FF" stroke-width="1"/>` +
        `<path d="M-21 -7v14M-13 -7v14M-5 -7v14" stroke="#7A688C" stroke-width="1.2" opacity="0.6"/>` +
        `<rect x="-28" y="-7" width="2" height="3.5" rx="0.8" fill="#EF4444"/><rect x="-28" y="3.5" width="2" height="3.5" rx="0.8" fill="#EF4444"/>`,
      bike: () =>
        `<ellipse cx="0" cy="2" rx="22" ry="8" fill="#1A161D44"/><rect x="-21" y="-3" width="12" height="6" rx="3" fill="#1A161D"/><rect x="10" y="-3" width="12" height="6" rx="3" fill="#1A161D"/><rect x="-13" y="-4.5" width="26" height="9" rx="4.5" fill="#FFFFFF" stroke="#1A161D" stroke-width="1"/><ellipse cx="15" cy="0" rx="2.2" ry="3" fill="#CEA72B" stroke="#1A161D" stroke-width=".8"/><path d="M9 -11Q11 -6 10 0Q11 6 9 11" fill="none" stroke="#1A161D" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="-3" cy="0" rx="6" ry="8.5" fill="#3B2D46"/><circle cx="-1" cy="0" r="6.5" fill="#FFFFFF" stroke="#C8A6FF" stroke-width="2"/>`,
      walk: () =>
        `<ellipse cx="0" cy="2" rx="9" ry="12" fill="#1A161D33"/><ellipse class="f1" cy="-4.5" rx="5.5" ry="2.8" fill="#1A161D"/><ellipse class="f2" cy="4.5" rx="5.5" ry="2.8" fill="#1A161D"/><ellipse class="a1" cx="2" cy="-10" rx="4.5" ry="2.6" fill="#e2a87b"/><ellipse class="a2" cx="-1" cy="10" rx="4.5" ry="2.6" fill="#e2a87b"/><ellipse cx="-1" cy="0" rx="6.5" ry="10.5" fill="#FFFFFF" stroke="#1A161D" stroke-width=".8"/><rect x="-7" y="-5.5" width="4.5" height="11" rx="2" fill="#C8A6FF"/><circle cx="1" cy="0" r="5.5" fill="#f2c49b" stroke="#1A161D" stroke-width=".8"/><path d="M1 -5.5A5.5 5.5 0 0 0 1 5.5C-1 3 -1 -3 1 -5.5Z" fill="#1A161D"/>`,
    };

    let sel = 1;
    let last;
    let hov = -1;
    let rafId;

    R.forEach((r) => {
      const d = rounded(r.pts);
      r.line = el('path', {
        d,
        fill: 'none',
        stroke: '#B59AD6',
        'stroke-width': 2.5,
        'stroke-dasharray': '7 7',
        'stroke-linejoin': 'round',
        'stroke-linecap': 'round',
        opacity: 0.4,
      });
      r.len = r.line.getTotalLength();
      r.s = 0;
    });

    const pick = (a) => a[(Math.random() * a.length) | 0];

    function randomRoute() {
      const flat = Math.random() < 0.75;
      const A = flat ? X : Y;
      const B = flat ? Y : X;
      const end = flat ? 888 : 588;
      let v = pick(B);
      const p = [[12, v]];
      [...A]
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .sort((m, n) => m - n)
        .forEach((u) => {
          const n = pick(B.filter((q) => q !== v));
          p.push([u, v], [u, n]);
          v = n;
        });
      p.push([end, v]);
      let pts = flat ? p : p.map(([m, n]) => [n, m]);
      if (Math.random() < 0.5) pts.reverse();
      return { pts };
    }

    function pieces(p) {
      const o = [];
      for (let i = 1; i < p.length; i++) {
        const [a, b] = [p[i - 1], p[i]];
        const h = a[1] === b[1];
        const k = h ? 0 : 1;
        const lo = Math.min(a[k], b[k]);
        const hi = Math.max(a[k], b[k]);
        const c = [12, ...(h ? X : Y), h ? 888 : 588].filter((v) => v >= lo && v <= hi);
        for (let j = 1; j < c.length; j++) o.push([h, a[1 - k], c[j - 1], c[j]].join());
      }
      return o;
    }

    function freshRoute(r) {
      const used = new Set(R.filter((q) => q !== r && q.pts && q.ready).flatMap((q) => pieces(q.pts)));
      let best;
      let score = 1e9;
      for (let i = 0; i < 300 && score; i++) {
        const n = randomRoute();
        const s = pieces(n.pts).filter((x) => used.has(x)).length;
        if (s < score) {
          best = n;
          score = s;
        }
      }
      return best;
    }

    // Destination pin for the primary/selected route
    const destMarker = el('g', { style: 'pointer-events:none' });
    destMarker.innerHTML =
      `<circle cx="0" cy="0" r="14" fill="#EF4444" opacity="0.22"/>` +
      `<circle cx="0" cy="0" r="7" fill="#FFFFFF" stroke="#EF4444" stroke-width="3"/>` +
      `<g class="tf-pill-upright">` +
      `<g transform="translate(-48 -38)">` +
      `<rect x="0" y="0" width="96" height="26" rx="13" fill="#3B2D46" stroke="#8C73A8" stroke-width="1"/>` +
      `<circle cx="14" cy="13" r="8" fill="#EF4444"/>` +
      `<path d="M11.5 9.5v7M11.5 9.5h4.5l-1 2.2 1 2.3h-4.5" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="0.6"/>` +
      `<text x="27" y="17" style="font:600 11px Inter,system-ui,sans-serif;fill:#FFFFFF;stroke:none">Destination</text>` +
      `</g>` +
      `</g>`;

    function updateDest() {
      const endPt = R[sel].pts.at(-1);
      destMarker.setAttribute('transform', `translate(${endPt[0]} ${endPt[1]})`);
      map.appendChild(destMarker);
    }

    function load(r, initialOffset = 0) {
      const n = freshRoute(r);
      r.ready = true;
      r.pts = n.pts;
      const d = rounded(n.pts);
      r.line.setAttribute('d', d);
      r.trail.setAttribute('d', d);
      r.hit.setAttribute('d', d);
      r.trail.style.opacity = 0;
      r.len = r.line.getTotalLength();
      r.s = initialOffset ? r.len * initialOffset : 0;
      r.wait = 0;
      r.pause = 0;
      r.at = null;
      r.ang = null;
      r.trailerAng = null;
      r.lastStopS = null;
      r.sg = r.sg || el('g', { style: 'pointer-events:none' });
      r.sg.innerHTML = '';
      r.stops = r.plan.map(([icon, name, min], i) => {
        const s = (r.len * (i + 1)) / (r.plan.length + 1);
        const p = r.line.getPointAtLength(s);
        const g = el('g', { transform: `translate(${p.x} ${p.y})` }, r.sg);
        const doneInitial = r.s >= s;
        // Glowing node on route
        const ring = el(
          'circle',
          {
            r: 6.5,
            fill: '#FFFFFF',
            stroke: doneInitial ? '#22C55E' : '#B59AD6',
            'stroke-width': 3.5,
            filter: 'url(#tf-glow)',
          },
          g
        );
        // Pill badge above node (counter-rotates when map is flipped)
        const pillW = icon === 'tea' ? 104 : 84;
        const pillWrap = el('g', { class: 'tf-pill-upright' }, g);
        const pill = el('g', { transform: `translate(${-pillW / 2} -34)` }, pillWrap);
        el(
          'rect',
          {
            width: pillW,
            height: 24,
            rx: 12,
            fill: '#3B2D46',
            stroke: '#7D6892',
            'stroke-width': 1,
          },
          pill
        );
        const iconG = el('g', { transform: 'translate(14 12)' }, pill);
        iconG.innerHTML =
          icon === 'shop'
            ? `<rect x="-4.5" y="-2.5" width="9" height="6" rx="1" fill="none" stroke="#EDE0FF" stroke-width="1.2"/><path d="M-5.5 -2.5l1.2 -3h8.6l1.2 3z" fill="#EDE0FF"/>`
            : `<path d="M-4 -2h6v4a3 3 0 0 1 -6 0z" fill="none" stroke="#EDE0FF" stroke-width="1.2"/><path d="M2 -1h1.5a1 1 0 0 1 0 2H2" fill="none" stroke="#EDE0FF" stroke-width="1.1"/>`;
        const txt = el(
          'text',
          {
            x: 24,
            y: 16,
            style: 'font:600 11px Inter,system-ui,sans-serif;fill:#FFFFFF;stroke:none',
          },
          pill
        );
        txt.textContent = name;
        const check = el(
          'g',
          { transform: `translate(${pillW - 12} 12)`, style: `display:${doneInitial ? 'block' : 'none'}` },
          pill
        );
        check.innerHTML =
          `<circle r="6.5" fill="#22C55E"/>` +
          `<path d="M-2.8 0.2l1.8 1.8 3.8-4" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`;

        return { s, name, min, ring, check, done: doneInitial };
      });
    }

    R.forEach((r) => {
      r.trail = el('path', {
        fill: 'none',
        stroke: r.color,
        'stroke-width': 4,
        'stroke-linejoin': 'round',
        'stroke-linecap': 'round',
        filter: 'url(#tf-glow)',
        style: 'cursor:pointer',
      });
    });

    R.forEach((r) => {
      r.hit = el('path', {
        fill: 'none',
        stroke: 'transparent',
        'stroke-width': 18,
        style: 'pointer-events:stroke;cursor:pointer',
      });
    });

    // Stagger initial positions so all 3 vehicles are visibly moving across the map on load
    const initialOffsets = [0.28, 0.55, 0.18];
    R.forEach((r, idx) => load(r, initialOffsets[idx]));

    R.forEach((r, i) => {
      r.g = el('g', { class: 'v' });
      el('circle', { r: 24, fill: 'transparent' }, r.g);
      el('circle', { r: 16, class: 'tf-tracker-halo' }, r.g);
      if (r.type === 'truck') {
        r.trailer = el('g', {}, r.g);
        r.trailer.innerHTML = art.truckTrailer();
      }
      r.body = el('g', {}, r.g);
      r.body.innerHTML = art[r.type]();
      r.g.onclick = r.trail.onclick = () => choose(i);
      r.tracker = el('g', { style: 'pointer-events:none' });
      r.tracker.innerHTML =
        `<circle cx="0" cy="-10.5" r="8.5" class="tf-tracker-pulse" style="animation-delay:${i * 0.55}s"/>` +
        `<path d="M0 3C-5.5 -3 -8.5 -6.5 -8.5 -10.5A8.5 8.5 0 1 1 8.5 -10.5C8.5 -6.5 5.5 -3 0 3Z" fill="#3B2D46" stroke="#FFFFFF" stroke-width="1.5"/>` +
        `<circle cx="0" cy="-10.5" r="3.5" fill="#22C55E"/>` +
        `<path d="M-5 -20.5a7 7 0 0 1 10 0" fill="none" stroke="#22C55E" stroke-width="1.6" stroke-linecap="round"/>` +
        `<path d="M-8 -23.5a11 11 0 0 1 16 0" fill="none" stroke="#22C55E" stroke-width="1.5" stroke-linecap="round" opacity="0.8"/>`;
    });

    function paint() {
      const anyHov = hov >= 0;
      R.forEach((q, k) => {
        const isHov = k === hov;
        const on = anyHov ? isHov : k === sel;
        const dim = anyHov && !isHov;
        q.g.style.opacity = dim ? '0.3' : '1';
        q.tracker.style.opacity = dim ? '0.3' : '1';
        if (q.sg) q.sg.style.opacity = dim ? '0.3' : '1';
        q.trail.style.stroke = isHov ? '#FFFFFF' : q.color;
        q.trail.style.strokeWidth = isHov ? 6 : on ? 4.5 : 3.2;
        q.trail.style.opacity = q.s > 1 ? (dim ? 0.25 : 1) : 0;
        q.line.style.stroke = isHov ? '#F3E8FF' : '#B59AD6';
        q.line.style.strokeWidth = isHov ? 3.8 : 2.5;
        q.line.style.opacity = isHov ? 0.92 : dim ? 0.16 : 0.42;
        q.line.setAttribute('filter', isHov ? 'url(#tf-glow)' : '');
      });
    }

    function over(i) {
      if (i === hov) return;
      hov = i;
      if (i >= 0) choose(i);
      else paint();
    }

    R.forEach((r, i) => {
      map.insertBefore(r.hit, R[0].g);
      r.hit.setAttribute('stroke-width', 26);
      [r.g, r.hit, r.trail].forEach((e) => {
        e.onpointerenter = e.onpointerdown = () => over(i);
        e.onpointerleave = (ev) => {
          if (ev.pointerType === 'mouse') over(-1);
        };
      });
    });

    const handleMapPointerDown = (e) => {
      if (!R.some((r) => r.g.contains(e.target) || r.hit === e.target || r.trail === e.target)) over(-1);
    };
    map.addEventListener('pointerdown', handleMapPointerDown);

    function choose(i) {
      sel = i;
      updateDest();
      map.appendChild(R[sel].g);
      if (R[sel].tracker) map.appendChild(R[sel].tracker);
      paint();
    }

    const M = 5;
    const TIME = 60;
    const isPlaying =
      typeof window === 'undefined' ||
      !window.matchMedia ||
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const angleDiff = (a, b) => ((((b - a + 180) % 360) + 360) % 360) - 180;

    function tick(now) {
      const dt = Math.min((now - (last ?? now)) / 1000, 0.05);
      const k = 1;
      last = now;

      R.forEach((r, i) => {
        const curP = r.line.getPointAtLength(r.s);
        const curA = r.line.getPointAtLength(Math.max(r.s - 4, 0));
        const curB = r.line.getPointAtLength(Math.min(r.s + 4, r.len));
        const curAng = (Math.atan2(curB.y - curA.y, curB.x - curA.x) * 180) / Math.PI;
        const aheadA = r.line.getPointAtLength(Math.min(r.s + 14, r.len));
        const aheadB = r.line.getPointAtLength(Math.min(r.s + 24, r.len));
        const aheadAng =
          r.s + 24 <= r.len ? (Math.atan2(aheadB.y - aheadA.y, aheadB.x - aheadA.x) * 180) / Math.PI : curAng;
        const turnMag = Math.abs(angleDiff(curAng, aheadAng));

        if (isPlaying) {
          if (r.pause > 0) {
            r.pause -= dt * k;
            if (r.pause <= 0) {
              r.pause = 0;
              r.at = null;
            }
          } else {
            const next = r.stops.find((q) => !q.done);
            const edgeDist = Math.min(r.s, r.len - r.s);
            const edgeZone = Math.min(90, r.len * 0.14);
            const tEdge = edgeZone > 0 ? Math.min(1, Math.max(0, edgeDist / edgeZone)) : 1;
            const stopDist = Math.min(
              next ? next.s - r.s : 1e9,
              r.lastStopS != null ? r.s - r.lastStopS : 1e9
            );
            const tStop = Math.min(1, Math.max(0, stopDist / 50));
            const t = Math.min(tEdge, tStop);
            const ease = 0.2 + 0.8 * (t * t * (3 - 2 * t));
            const turnFactor =
              r.type === 'walk'
                ? 1 - Math.min(0.25, (turnMag / 90) * 0.25)
                : 1 - Math.min(0.55, (turnMag / 90) * 0.55);
            r.s = Math.min(r.len, r.s + (((r.speed / 3.6) * TIME * k * dt) / M) * ease * turnFactor);
            if (next && r.s >= next.s) {
              r.s = next.s;
              next.done = true;
              next.ring.setAttribute('stroke', '#22C55E');
              next.check.style.display = 'block';
              r.pause = next.min;
              r.at = next.name;
              r.lastStopS = next.s;
            }
          }
          if (r.s >= r.len && (r.wait += dt * k) > 1) {
            load(r, 0);
            if (i === sel) updateDest();
          }
        }
        const p = isPlaying ? r.line.getPointAtLength(r.s) : curP;
        const a = isPlaying ? r.line.getPointAtLength(Math.max(r.s - 4, 0)) : curA;
        const b = isPlaying ? r.line.getPointAtLength(Math.min(r.s + 4, r.len)) : curB;
        const targetAng = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
        r.ang = r.ang == null ? targetAng : r.ang + angleDiff(r.ang, targetAng) * Math.min(1, dt * 14);
        const trailDim = hov >= 0 && hov !== i ? 0.25 : 1;
        r.trail.style.strokeDasharray = `${r.s} ${r.len + 20}`;
        r.trail.style.opacity = r.s > 1 ? trailDim : 0;
        r.g.setAttribute('transform', `translate(${p.x} ${p.y})`);
        const flipU = hasFlippedOnceRef.current
          ? Math.min(1, Math.max(0, (now - flipStartRef.current) / 1150))
          : 1;
        const rotT = flipU <= 0.28 ? 0 : flipU >= 0.72 ? 1 : (flipU - 0.28) / 0.44;
        const smoothRot = rotT * rotT * (3 - 2 * rotT);
        const trackerAng = isPlaying
          ? flippedRef.current
            ? smoothRot * 180
            : (1 - smoothRot) * 180
          : flippedRef.current
            ? 180
            : 0;
        const trackerRad = (trackerAng * Math.PI) / 180;
        r.tracker.setAttribute(
          'transform',
          `translate(${p.x} ${p.y - 18 * Math.cos(trackerRad)}) rotate(${trackerAng})`
        );
        const lean = r.type === 'bike' ? 1 - Math.min(0.14, (turnMag / 90) * 0.14) : 1;
        r.body.setAttribute('transform', `rotate(${r.ang}) scale(1 ${lean})`);
        if (r.type === 'truck' && r.trailer) {
          const rear = r.line.getPointAtLength(Math.max(0, r.s - 22));
          const targetTrailer =
            r.s > 3 ? (Math.atan2(p.y - rear.y, p.x - rear.x) * 180) / Math.PI : r.ang;
          r.trailerAng =
            r.trailerAng == null
              ? targetTrailer
              : r.trailerAng + angleDiff(r.trailerAng, targetTrailer) * Math.min(1, dt * 10);
          r.trailer.setAttribute('transform', `rotate(${r.trailerAng})`);
        }
        if (r.type === 'walk') {
          const f = r.s < r.len && !r.pause ? Math.sin(r.s * 0.45) * 8 : 0;
          r.body.querySelector('.f1').setAttribute('cx', f);
          r.body.querySelector('.f2').setAttribute('cx', -f);
          r.body.querySelector('.a1').setAttribute('cx', 2 - f * 0.55);
          r.body.querySelector('.a2').setAttribute('cx', -1 + f * 0.55);
        }
      });

      rafId = requestAnimationFrame(tick);
    }

    choose(1);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      map.removeEventListener('pointerdown', handleMapPointerDown);
    };
  }, []);

  return (
    <div className="tf-fleet-hero-bg absolute inset-0 overflow-hidden select-none">
      <style>{`
        .tf-fleet-hero-bg {
          background-color: #483956;
        }
        .tf-fleet-hero-bg .tf-fleet-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          transform-origin: 60% 50%;
        }
        @keyframes tf-map-flip-forward {
          0% { transform: rotate(-4deg) scale(1.08); }
          28% { transform: rotate(-4deg) scale(1.25); }
          72% { transform: rotate(176deg) scale(1.25); }
          100% { transform: rotate(176deg) scale(1.08); }
        }
        @keyframes tf-map-flip-back {
          0% { transform: rotate(176deg) scale(1.08); }
          28% { transform: rotate(176deg) scale(1.25); }
          72% { transform: rotate(-4deg) scale(1.25); }
          100% { transform: rotate(-4deg) scale(1.08); }
        }
        @keyframes tf-pill-upright-forward {
          0%, 28% { transform: rotate(0deg); }
          72%, 100% { transform: rotate(180deg); }
        }
        @keyframes tf-pill-upright-back {
          0%, 28% { transform: rotate(180deg); }
          72%, 100% { transform: rotate(0deg); }
        }
        .tf-fleet-hero-bg .tf-fleet-svg.tf-flipped .tf-pill-upright {
          transform: rotate(180deg);
        }
        @media (prefers-reduced-motion: no-preference) {
          .tf-fleet-hero-bg .tf-fleet-svg.tf-flip-forward {
            animation: tf-map-flip-forward 1.15s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          }
          .tf-fleet-hero-bg .tf-fleet-svg.tf-flip-back {
            animation: tf-map-flip-back 1.15s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          }
          .tf-fleet-hero-bg .tf-fleet-svg.tf-flip-forward .tf-pill-upright {
            animation: tf-pill-upright-forward 1.15s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          }
          .tf-fleet-hero-bg .tf-fleet-svg.tf-flip-back .tf-pill-upright {
            animation: tf-pill-upright-back 1.15s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          }
        }
        .tf-fleet-hero-bg .v {
          cursor: pointer;
        }
        .tf-fleet-hero-bg .tf-tracker-halo {
          fill: rgba(200, 166, 255, 0.18);
          stroke: #C8A6FF;
          stroke-width: 1.5;
          stroke-opacity: 0.65;
          pointer-events: none;
        }
        .tf-fleet-hero-bg .tf-tracker-pulse {
          fill: none;
          stroke: #22C55E;
          stroke-width: 2;
          pointer-events: none;
          transform-box: fill-box;
          transform-origin: center;
          opacity: 0;
        }
        @keyframes tf-tracker-ping {
          0% {
            transform: scale(0.85);
            opacity: 0.85;
          }
          100% {
            transform: scale(2.1);
            opacity: 0;
          }
        }
        @media (prefers-reduced-motion: no-preference) {
          .tf-fleet-hero-bg .tf-tracker-pulse {
            animation: tf-tracker-ping 1.8s cubic-bezier(0, 0, 0.2, 1) infinite;
          }
        }
        .tf-fleet-fade {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            linear-gradient(90deg, #534360 0%, rgba(83, 67, 96, 0.96) 32%, rgba(83, 67, 96, 0.58) 54%, rgba(83, 67, 96, 0.08) 80%, rgba(83, 67, 96, 0.25) 100%),
            linear-gradient(180deg, rgba(83, 67, 96, 0.55) 0%, rgba(83, 67, 96, 0) 20%, rgba(83, 67, 96, 0) 80%, rgba(83, 67, 96, 0.8) 100%);
        }
      `}</style>

      <svg
        ref={mapRef}
        className={`tf-fleet-svg${flipped ? ' tf-flipped' : ''}${
          hasFlippedOnce ? (flipped ? ' tf-flip-forward' : ' tf-flip-back') : ''
        }`}
        style={{ transform: `rotate(${flipped ? 176 : -4}deg) scale(1.08)` }}
        viewBox="-440 -70 1400 740"
        preserveAspectRatio="xMidYMid slice"
        aria-label="Team Trackify live fleet route map"
      />

      {/* Gradient fade keeping left hero text crisp */}
      <div className="tf-fleet-fade" />

      {/* Bottom Compass & Scale Bar */}
      <div className="hidden sm:flex items-center gap-4 absolute bottom-6 left-[36%] z-10 text-white/80">
        <button
          type="button"
          onClick={() => {
            hasFlippedOnceRef.current = true;
            setHasFlippedOnce(true);
            setFlipped((f) => !f);
          }}
          aria-label="Rotate map 180 degrees"
          title="Rotate map (N / S / E / W)"
          className="relative w-14 h-14 rounded-full border border-white/25 bg-[#3B2D46]/75 hover:bg-[#3B2D46]/95 hover:border-white/50 backdrop-blur-sm flex items-center justify-center cursor-pointer transition-colors duration-300 shadow-lg"
        >
          <div
            className="relative w-full h-full flex items-center justify-center transition-transform duration-700"
            style={{ transform: flipped ? 'rotate(180deg)' : 'rotate(0deg)' }}
          >
            <span className="absolute top-1 left-1/2 -translate-x-1/2 text-[9px] font-bold leading-none text-[#CEA72C]">
              N
            </span>
            <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[9px] font-semibold leading-none text-white/65">
              S
            </span>
            <span className="absolute left-1.5 top-1/2 -translate-y-1/2 text-[9px] font-semibold leading-none text-white/65">
              W
            </span>
            <span className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[9px] font-semibold leading-none text-white/65">
              E
            </span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <polygon points="12,3 15,12 12,10.5 9,12" fill="#CEA72C" />
              <polygon points="12,21 15,12 12,13.5 9,12" fill="#EDD3FA" opacity="0.55" />
              <circle cx="12" cy="12" r="1.6" fill="#FFFFFF" />
            </svg>
          </div>
        </button>
        <div className="flex flex-col items-start pointer-events-none">
          <span className="text-[11px] font-medium text-white/75 mb-1 ml-1">350 m</span>
          <div className="w-24 h-1.5 border-b border-l border-r border-white/60" />
        </div>
      </div>
    </div>
  );
}
