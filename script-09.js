/* Liquid glass nav tabs (adapted from zerowing.in/optic "Liquid Tabs").
   Reads its tabs from the existing <ul id="menu"> links, follows the page's scroll-spy (aria-current),
   and clicks the real link to navigate. Sound is off unless the element has a `sound` attribute. */
(() => {
  const clamp = (v, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
  const smoothstep = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
  const sdCapsuleH = (px, py, cx, cy, w, h) => {
    const r = Math.max(1, h * 0.5);
    const dx = Math.max(0, Math.abs(px - cx) - Math.max(0, w * 0.5 - r));
    return Math.hypot(dx, py - cy) - r;
  };
  const sdCircle = (px, py, cx, cy, r) => Math.hypot(px - cx, py - cy) - r;
  const smin = (a, b, k) => {
    const diff = Math.abs(a - b);
    if (diff >= k) return a < b ? a : b;
    const h = (k - diff) / k;
    return (a < b ? a : b) - h * h * h * k * (1 / 6);
  };
  const lerpColor = (hexA, hexB, t) => {
    t = clamp(t);
    const a = parseInt(hexA.slice(1), 16), b = parseInt(hexB.slice(1), 16);
    const m = (s) => Math.round(((a >> s) & 255) + (((b >> s) & 255) - ((a >> s) & 255)) * t);
    return `rgb(${m(16)},${m(8)},${m(0)})`;
  };

  class Spring {
    constructor(v, k, c) { this.v = v; this.target = v; this.vel = 0; this.k = k; this.c = c; }
    set(v) { this.v = this.target = v; this.vel = 0; }
    step(dt) {
      const n = dt > 0.02 ? 2 : 1, h = dt / n;
      for (let i = 0; i < n; i++) {
        this.vel += ((this.target - this.v) * this.k - this.vel * this.c) * h;
        this.v += this.vel * h;
      }
      return this.v;
    }
    settled(eps = 0.08) { return Math.abs(this.v - this.target) < eps && Math.abs(this.vel) < eps * 3.5; }
  }

  // Marching-squares contour of an SDF -> smooth closed SVG path (grid sized per instance)
  const MS = [[], [[3, 0]], [[0, 1]], [[3, 1]], [[1, 2]], [[3, 2], [1, 0]], [[0, 2]], [[3, 2]],
    [[2, 3]], [[2, 0]], [[0, 3], [2, 1]], [[2, 1]], [[1, 3]], [[1, 0]], [[0, 3]], []];
  class Contour {
    constructor(x0, y0, step, cols, rows) {
      Object.assign(this, { x0, y0, step, cols, rows, stride: cols + 1 });
      const n = (cols + 1) * (rows + 1);
      this.field = new Float32Array(n);
      this.nA = new Int32Array(n * 2).fill(-1);
      this.nB = new Int32Array(n * 2).fill(-1);
      this.ex = new Float32Array(n * 2);
      this.ey = new Float32Array(n * 2);
      this.seen = new Uint8Array(n * 2);
      this.active = new Int32Array(8192);
    }
    evaluate(fn) {
      for (let iy = 0; iy <= this.rows; iy++) {
        const py = this.y0 + iy * this.step, off = iy * this.stride;
        for (let ix = 0; ix <= this.cols; ix++) this.field[off + ix] = fn(this.x0 + ix * this.step, py);
      }
    }
    trace(iso) {
      const { field: F, nA, nB, ex, ey, seen, active, stride: S, step: G } = this;
      let count = 0;
      const add = (k1, x1, y1, k2, x2, y2) => {
        if (count > 8000) return;
        if (nA[k1] === -1) { active[count++] = k1; ex[k1] = x1; ey[k1] = y1; nA[k1] = k2; } else nB[k1] = k2;
        if (nA[k2] === -1) { active[count++] = k2; ex[k2] = x2; ey[k2] = y2; nA[k2] = k1; } else nB[k2] = k1;
      };
      for (let iy = 0; iy < this.rows; iy++) {
        const r0 = iy * S, r1 = (iy + 1) * S, py = this.y0 + iy * G;
        for (let ix = 0; ix < this.cols; ix++) {
          const v0 = F[r0 + ix], v1 = F[r0 + ix + 1], v2 = F[r1 + ix + 1], v3 = F[r1 + ix];
          let code = 0;
          if (v0 < iso) code |= 1; if (v1 < iso) code |= 2; if (v2 < iso) code |= 4; if (v3 < iso) code |= 8;
          if (code === 0 || code === 15) continue;
          let segs = MS[code];
          if (code === 5 || code === 10) {
            const inside = (v0 + v1 + v2 + v3) * 0.25 < iso;
            segs = code === 5 ? (inside ? [[3, 2], [1, 0]] : [[3, 0], [1, 2]]) : (inside ? [[0, 3], [2, 1]] : [[0, 1], [2, 3]]);
          }
          const px = this.x0 + ix * G;
          const edge = (e) => {
            if (e === 0) return [(r0 + ix) * 2, px + clamp((iso - v0) / (v1 - v0 || 1e-6)) * G, py];
            if (e === 1) return [(r0 + ix + 1) * 2 + 1, px + G, py + clamp((iso - v1) / (v2 - v1 || 1e-6)) * G];
            if (e === 2) return [(r1 + ix) * 2, px + clamp((iso - v3) / (v2 - v3 || 1e-6)) * G, py + G];
            return [(r0 + ix) * 2 + 1, px, py + clamp((iso - v0) / (v3 - v0 || 1e-6)) * G];
          };
          for (const [a, b] of segs) {
            const A = edge(a), B = edge(b);
            if (A[0] !== B[0]) add(A[0], A[1], A[2], B[0], B[1], B[2]);
          }
        }
      }
      let d = '';
      for (let i = 0; i < count; i++) {
        const start = active[i];
        if (seen[start]) continue;
        const pts = [];
        let prev = -1, cur = start, guard = 0;
        while (cur !== -1 && !seen[cur] && guard++ < 4096) {
          seen[cur] = 1;
          pts.push(ex[cur], ey[cur]);
          const n1 = nA[cur], n2 = nB[cur];
          const next = n1 !== prev && n1 !== -1 ? n1 : n2 !== prev ? n2 : -1;
          prev = cur; cur = next;
        }
        const n = pts.length >> 1;
        if (n < 4) continue;
        const sx = new Float32Array(n), sy = new Float32Array(n);
        for (let j = 0; j < n; j++) {
          const p = (j - 1 + n) % n, q = (j + 1) % n;
          sx[j] = pts[j * 2] * 0.66 + (pts[p * 2] + pts[q * 2]) * 0.17;
          sy[j] = pts[j * 2 + 1] * 0.66 + (pts[p * 2 + 1] + pts[q * 2 + 1]) * 0.17;
        }
        const sp = n > 28 ? 2 : 1, rx = [], ry = [];
        for (let j = 0; j < n; j += sp) { rx.push(sx[j]); ry.push(sy[j]); }
        const m = rx.length;
        if (m < 3) continue;
        d += `M${((rx[m - 1] + rx[0]) / 2).toFixed(2)},${((ry[m - 1] + ry[0]) / 2).toFixed(2)}`;
        for (let j = 0; j < m; j++) {
          const q = (j + 1) % m;
          d += `Q${rx[j].toFixed(2)},${ry[j].toFixed(2)} ${((rx[j] + rx[q]) / 2).toFixed(2)},${((ry[j] + ry[q]) / 2).toFixed(2)}`;
        }
        d += 'Z';
      }
      for (let i = 0; i < count; i++) { const k = active[i]; nA[k] = -1; nB[k] = -1; seen[k] = 0; }
      return d;
    }
  }

  // Optional glass-timbre foley (off by default)
  let audio = null;
  const pop = (freq) => {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === 'suspended') audio.resume();
      const t = audio.currentTime, o = audio.createOscillator(), g = audio.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, t);
      o.frequency.exponentialRampToValueAtTime(freq * 1.42, t + 0.08);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.045, t + 0.009);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
      o.connect(g).connect(audio.destination);
      o.start(t); o.stop(t + 0.09);
    } catch (e) {}
  };

  // Layout + palette
  const TRACK_H = 50, IND_H = 36, M = 16, H = 58, CY = H / 2, INSET = 7, CELL_PAD = 26, FONT = 14;
  const MUTED = '#B9A99B', LIT = '#F7F3EC';
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let seq = 0;

  class GlassTabs extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this.uid = `gt${++seq}`;
      this.active = 0;
      this.raf = 0;
      this.last = 0;
      this.locked = false;
      this.pos = new Spring(0, 240, 21);
      this.wid = new Spring(60, 250, 22);
    }

    connectedCallback() {
      this.src = document.getElementById(this.getAttribute('for') || 'menu');
      if (!this.src) return;
      this.links = [...this.src.querySelectorAll('a')];
      if (!this.links.length) return;
      const cur = this.links.findIndex((a) => a.hasAttribute('aria-current'));
      this.active = cur >= 0 ? cur : 0;
      this.build();

      this.shadowRoot.addEventListener('click', (e) => {
        const g = e.target.closest('.hit');
        if (g) this.go(Number(g.dataset.i));
      });
      this.shadowRoot.addEventListener('keydown', (e) => {
        const g = e.target.closest && e.target.closest('.hit');
        if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); this.go(Number(g.dataset.i)); }
      });

      this.mo = new MutationObserver(() => { if (!this.locked) this.sync(); });
      this.mo.observe(this.src, { attributes: true, attributeFilter: ['aria-current'], subtree: true });

      this.refit = () => { if (this.isConnected) this.build(); };
      if (document.fonts) {
        document.fonts.ready.then(this.refit);
        document.fonts.addEventListener('loadingdone', this.refit);
      }
    }

    disconnectedCallback() {
      cancelAnimationFrame(this.raf);
      this.raf = 0;
      if (this.mo) this.mo.disconnect();
      if (document.fonts && this.refit) document.fonts.removeEventListener('loadingdone', this.refit);
    }

    measure() {
      const ctx = (GlassTabs._cv = GlassTabs._cv || document.createElement('canvas').getContext('2d'));
      ctx.font = `500 ${FONT}px "DM Sans", system-ui, sans-serif`;
      return this.links.map((a) => {
        const label = a.textContent.trim();
        return { label, href: a.getAttribute('href'), w: Math.ceil(ctx.measureText(label).width) + CELL_PAD * 2 };
      });
    }

    build() {
      const u = this.uid;
      const tabs = this.measure();
      const trackW = tabs.reduce((s, t) => s + t.w, 0) + INSET * 2;
      const W = trackW + M * 2;
      this.W = W; this.trackW = trackW; this.cx = W / 2;
      let x = M + INSET;
      tabs.forEach((t) => { t.x = x + t.w / 2; x += t.w; });
      this.tabs = tabs;
      this.style.width = `${W}px`;
      this.style.aspectRatio = `${W} / ${H}`;

      const hits = tabs.map((t, i) => `
        <g class="hit" data-i="${i}" role="link" tabindex="0" aria-label="${t.label}">
          <rect x="${(t.x - t.w / 2).toFixed(1)}" y="${CY - TRACK_H / 2}" width="${t.w}" height="${TRACK_H}" fill="transparent"/>
          <rect class="ring" x="${(t.x - t.w / 2 + 2).toFixed(1)}" y="${CY - IND_H / 2 - 1}" width="${t.w - 4}" height="${IND_H + 2}" rx="${IND_H / 2 + 1}" fill="none" stroke="#E8D3A3" stroke-width="1.6" opacity="0"/>
          <text class="lbl" x="${t.x.toFixed(1)}" y="${CY + 4.8}" text-anchor="middle" fill="${MUTED}">${t.label}</text>
        </g>`).join('');

      this.shadowRoot.innerHTML = `
        <style>
          :host { display: block; max-width: 100%; min-width: 0; flex: 0 1 auto; -webkit-tap-highlight-color: transparent; user-select: none; -webkit-user-select: none; touch-action: manipulation; }
          svg { width: 100%; height: 100%; display: block; overflow: visible; }
          text { font: 500 ${FONT}px/1 "DM Sans", system-ui, sans-serif; letter-spacing: -.005em; pointer-events: none; }
          .hit { cursor: pointer; outline: none; }
          .hit:focus-visible .ring { opacity: .95; }
        </style>
        <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="${u}-sh" x="-8%" y="-70%" width="116%" height="250%">
              <feDropShadow dx="0" dy="9" stdDeviation="9" flood-color="#000" flood-opacity="0.55"/>
              <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000" flood-opacity="0.4"/>
            </filter>
            <filter id="${u}-lens" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#000" flood-opacity="0.55"/>
              <feDropShadow dx="0" dy="1" stdDeviation="1.4" flood-color="#000" flood-opacity="0.4"/>
            </filter>
            <linearGradient id="${u}-body" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#2D211B" stop-opacity="0.94"/>
              <stop offset="46%" stop-color="#1D1511" stop-opacity="0.95"/>
              <stop offset="100%" stop-color="#140E0B" stop-opacity="0.97"/>
            </linearGradient>
            <linearGradient id="${u}-crown" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.16"/>
              <stop offset="22%" stop-color="#FFF4DC" stop-opacity="0.05"/>
              <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0"/>
              <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="${u}-bounce" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#E8D3A3" stop-opacity="0"/>
              <stop offset="76%" stop-color="#E8D3A3" stop-opacity="0"/>
              <stop offset="96%" stop-color="#F3DFB4" stop-opacity="0.08"/>
              <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.13"/>
            </linearGradient>
            <linearGradient id="${u}-spec" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.38"/>
              <stop offset="28%" stop-color="#F0E4CC" stop-opacity="0.15"/>
              <stop offset="72%" stop-color="#A89580" stop-opacity="0.09"/>
              <stop offset="100%" stop-color="#F3DFB4" stop-opacity="0.24"/>
            </linearGradient>
            <linearGradient id="${u}-prism" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#F3D9A4" stop-opacity="0.65"/>
              <stop offset="32%" stop-color="#FFF4DC" stop-opacity="0.28"/>
              <stop offset="68%" stop-color="#E7B8A0" stop-opacity="0.3"/>
              <stop offset="100%" stop-color="#F5A623" stop-opacity="0.5"/>
            </linearGradient>
            <linearGradient id="${u}-ind" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#5A4034" stop-opacity="0.92"/>
              <stop offset="55%" stop-color="#3A291F" stop-opacity="0.95"/>
              <stop offset="100%" stop-color="#27190F" stop-opacity="0.98"/>
            </linearGradient>
            <linearGradient id="${u}-indrim" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.5"/>
              <stop offset="50%" stop-color="#E8D3A3" stop-opacity="0.18"/>
              <stop offset="100%" stop-color="#F5A623" stop-opacity="0.34"/>
            </linearGradient>
            <radialGradient id="${u}-caus" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#D6B477" stop-opacity="0.6"/>
              <stop offset="55%" stop-color="#F5A623" stop-opacity="0.16"/>
              <stop offset="100%" stop-color="#F5A623" stop-opacity="0"/>
            </radialGradient>
            <clipPath id="${u}-clip"><path class="clip" d=""/></clipPath>
          </defs>

          <path class="body" d="" fill="url(#${u}-body)" filter="url(#${u}-sh)"/>
          <g clip-path="url(#${u}-clip)">
            <ellipse class="caus" cx="${this.cx}" cy="${CY}" rx="40" ry="26" fill="url(#${u}-caus)" opacity="0.6" pointer-events="none"/>
            <rect class="ind" x="0" y="${CY - IND_H / 2}" width="60" height="${IND_H}" rx="${IND_H / 2}" fill="url(#${u}-ind)" stroke="url(#${u}-indrim)" stroke-width="1.1" filter="url(#${u}-lens)" pointer-events="none"/>
            <line class="glint" x1="0" y1="0" x2="0" y2="0" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="1.2" stroke-linecap="round" pointer-events="none"/>
            ${hits}
            <path class="crown" d="" fill="url(#${u}-crown)" pointer-events="none"/>
            <path class="bounce" d="" fill="url(#${u}-bounce)" pointer-events="none"/>
          </g>
          <path class="caustic" d="" fill="none" stroke="url(#${u}-prism)" stroke-width="1.2" stroke-opacity="0.5" pointer-events="none"/>
          <path class="bevel" d="" fill="none" stroke="url(#${u}-spec)" stroke-width="1.1" pointer-events="none"/>
        </svg>`;

      const q = (s) => this.shadowRoot.querySelector(s);
      this.el = {
        body: q('.body'), crown: q('.crown'), bounce: q('.bounce'), bevel: q('.bevel'), clip: q('.clip'),
        caustic: q('.caustic'), ind: q('.ind'), glint: q('.glint'), caus: q('.caus'),
      };
      this.lbls = [...this.shadowRoot.querySelectorAll('.lbl')];
      this.hitEls = [...this.shadowRoot.querySelectorAll('.hit')];

      const step = 4, pad = 24;
      this.grid = new Contour(-pad, -pad, step, Math.ceil((W + pad * 2) / step), Math.ceil((H + pad * 2) / step));

      const t = tabs[this.active];
      this.pos.set(t.x);
      this.wid.set(t.w - 2);
      this.pos.target = t.x;
      this.wid.target = t.w - 2;
      this.mark();
      this.frame(0.016);
    }

    mark() {
      this.hitEls.forEach((g, i) => {
        if (i === this.active) g.setAttribute('aria-current', 'location');
        else g.removeAttribute('aria-current');
      });
    }

    select(i, sound = true) {
      this.active = clamp(i, 0, this.tabs.length - 1);
      const t = this.tabs[this.active];
      this.pos.target = t.x;
      this.wid.target = t.w - 2;
      this.mark();
      if (sound && this.hasAttribute('sound')) pop(480 + this.active * 70);
      if (still) { this.pos.set(t.x); this.wid.set(t.w - 2); }
      this.kick();
    }

    // Follow the page's scroll-spy
    sync() {
      const i = this.links.findIndex((a) => a.hasAttribute('aria-current'));
      if (i >= 0 && i !== this.active) this.select(i, false);
    }

    // Hold the indicator on the clicked tab until the smooth scroll has stopped
    hold() {
      this.locked = true;
      if (this.onScroll) removeEventListener('scroll', this.onScroll);
      const done = () => {
        this.locked = false;
        removeEventListener('scroll', this.onScroll);
        this.sync();
      };
      this.onScroll = () => { clearTimeout(this.lt); this.lt = setTimeout(done, 160); };
      addEventListener('scroll', this.onScroll, { passive: true });
      this.onScroll();
    }

    go(i) {
      this.select(i, true);
      this.hold();
      this.links[i].click();
    }

    kick() {
      if (!this.raf) {
        this.last = performance.now();
        this.raf = requestAnimationFrame((n) => this.loop(n));
      }
    }

    loop(now) {
      this.raf = 0;
      const dt = Math.min(0.033, Math.max(0.001, (now - this.last) / 1000));
      this.last = now;
      if (this.frame(dt)) this.raf = requestAnimationFrame((n) => this.loop(n));
    }

    frame(dt) {
      const px = this.pos.step(dt), iw = this.wid.step(dt), speed = Math.abs(this.pos.vel);
      const stretchW = clamp(speed * 0.045, 0, 26), squashH = clamp(speed * 0.0085, 0, 5);
      const curW = iw + stretchW, curH = IND_H - squashH, e = this.el;

      e.ind.setAttribute('x', (px - curW / 2).toFixed(2));
      e.ind.setAttribute('y', (CY - curH / 2).toFixed(2));
      e.ind.setAttribute('width', curW.toFixed(2));
      e.ind.setAttribute('height', curH.toFixed(2));
      e.ind.setAttribute('rx', (curH / 2).toFixed(2));
      const gy = (CY - curH / 2 + 3.4).toFixed(2);
      e.glint.setAttribute('x1', (px - curW * 0.26).toFixed(2));
      e.glint.setAttribute('x2', (px + curW * 0.26).toFixed(2));
      e.glint.setAttribute('y1', gy);
      e.glint.setAttribute('y2', gy);
      e.caus.setAttribute('cx', px.toFixed(1));
      e.caus.setAttribute('rx', (40 + stretchW * 0.9).toFixed(1));
      e.caus.setAttribute('opacity', clamp(0.45 + speed * 0.0014, 0.45, 0.98).toFixed(3));

      // Outer glass swells around the gliding lens
      const bulge = 2.6 + clamp(speed * 0.011, 0, 6.2), cx = this.cx, tw = this.trackW;
      const lensR = TRACK_H / 2 - 2 + bulge;
      this.grid.evaluate((x, y) => smin(sdCapsuleH(x, y, cx, CY, tw, TRACK_H), sdCircle(x, y, px, CY, lensR), 26));
      const d = this.grid.trace(0), dc = this.grid.trace(-1.8);
      e.body.setAttribute('d', d);
      e.crown.setAttribute('d', d);
      e.bounce.setAttribute('d', d);
      e.bevel.setAttribute('d', d);
      e.clip.setAttribute('d', d);
      e.caustic.setAttribute('d', dc);

      this.lbls.forEach((el, i) => {
        const hot = smoothstep(1 - Math.abs(px - this.tabs[i].x) / (this.tabs[i].w * 0.9));
        el.setAttribute('fill', lerpColor(MUTED, LIT, hot));
      });

      return !this.pos.settled() || !this.wid.settled();
    }
  }

  customElements.define('glass-tabs', GlassTabs);
})();
