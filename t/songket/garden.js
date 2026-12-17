// Living garden: engraved plants drawn with WebGL, each one bending in the wind from its base,
// in three depth rows, tinted with the card's theme colours. Falls back to nothing (caller keeps
// the static strip) when WebGL is unavailable.
const VS = `
attribute vec2 a;            // a.x across 0..1, a.y down 0..1 (1 = base)
uniform vec2 res;
uniform vec4 rect;           // x, baseY, drawn width, unused (css px)
uniform float ar;            // height / width of the sprite
uniform float t, ph, amp, spd, grow, flip, push, gust;
varying vec2 uv; varying float bend;
void main(){
  float b = 1.0 - a.y; bend = b;
  float b2 = b * b;
  float s = sin(t*spd + ph) + 0.35*sin(t*spd*2.3 + ph*1.7 + b*2.5);
  float g = sin(t*0.55 - rect.x*0.006) * gust;       // a slow gust rolling across the bed
  float hh = rect.z * ar;
  float dx = (s*amp + g + push) * b2 * hh * 0.09;
  float y = rect.y - b * hh * grow;
  float x = rect.x + (a.x - 0.5) * rect.z * (0.6 + 0.4*grow) + dx;
  y += abs(dx) * 0.18 * b;                            // bending shortens the plant a little
  uv = vec2(flip > 0.5 ? 1.0 - a.x : a.x, a.y);
  vec2 c = vec2(x, y) / res * 2.0 - 1.0;
  gl_Position = vec4(c.x, -c.y, 0.0, 1.0);
}`;
const FS = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D tex; uniform vec3 col, paper; uniform float alpha, t, ph;
varying vec2 uv; varying float bend;
void main(){
  vec2 u = uv;
  u.x += sin(u.y*38.0 + t*3.1 + ph) * 0.0022 * bend;   // leaves flutter a little near the tips
  vec4 s = texture2D(tex, u);                           // r = ink lines, a = solid silhouette
  float a = s.a * alpha;
  vec3 c = mix(paper, col, s.r);
  gl_FragColor = vec4(c * a, a);
}`;

const hex2rgb = h => { h = (h || '#000').trim().replace('#', ''); if (h.length === 3) h = h.replace(/./g, c => c + c); const n = parseInt(h, 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255] };
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);

function rng(seed) { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296 }

export async function createGarden(canvas, { base = '', manifest, seed = 7, rows = null, density = 1 } = {}) {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: true, alpha: true });
  if (!gl) { console.warn('garden: no webgl'); return null }
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn('garden link', gl.getProgramInfoLog(pr)); return null }
  gl.useProgram(pr);
  const U = {}; for (const n of ['res', 'rect', 'ar', 't', 'ph', 'amp', 'spd', 'grow', 'flip', 'push', 'gust', 'tex', 'col', 'paper', 'alpha']) U[n] = gl.getUniformLocation(pr, n);
  // a strip mesh: 2 columns x 18 rows of vertices
  const N = 18, v = [];
  for (let i = 0; i < N; i++) { const y0 = i / N, y1 = (i + 1) / N; v.push(0, y0, 1, y0, 0, y1, 1, y0, 1, y1, 0, y1) }
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const list = await (await fetch(base + manifest)).json();
  const imgs = await Promise.all(list.map(p => new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = base + p.f })));
  const tex = imgs.map(im => { if (!im) return null; const tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); return tx });
  const byKind = k => list.map((p, i) => ({ ...p, i })).filter(p => p.k === k && tex[p.i]);

  // rows, back to front: [kinds, count, height range (fraction of canvas height), tint, depth, base offset]
  const R = rows || [
    { kinds: ['tall'], n: 6, h: [.75, 1], tint: 'back', d: .55, y: .9, amp: .55, mid: .3 },
    { kinds: ['tall', 'flower'], n: 7, h: [.55, .78], tint: 'mid', d: .85, y: .97, amp: .7, mid: .36 },
    { kinds: ['low', 'low', 'flower'], n: 8, h: [.28, .46], tint: 'front', d: 1.25, y: 1.06, amp: .8, mid: .62 }
  ];
  let plants = [], W = 0, H = 0, dpr = 1;
  function layout() {
    const r = rng(seed); plants = [];
    R.forEach((row, ri) => {
      const pool = row.kinds.flatMap(byKind); if (!pool.length) return;
      const n = Math.max(2, Math.round(row.n * density * Math.max(.8, W / 420)));
      for (let k = 0; k < n; k++) {
        const p = pool[Math.floor(r() * pool.length)];
        const x = (k + .5 + (r() - .5) * .7) / n * (W * 1.16) - W * .08;
        // keep the middle low so the house stays visible; tall plants gather at the sides
        const edge = Math.min(1, Math.abs(x / W - .5) * 2.6), cap = row.mid == null ? 1 : row.mid + (1 - row.mid) * edge;
        const ar = p.h / p.w, hh = H * (row.h[0] + r() * (row.h[1] - row.h[0])) * cap, ww = hh / ar;
        const isFlower = p.k === 'flower' || (p.k === 'low' && p.fl && r() < .5);
        plants.push({ tx: tex[p.i], ar, x, w: ww, by: H * row.y, row: ri, d: row.d, tint: row.tint, flower: isFlower,
          ph: r() * 6.28, spd: .7 + r() * .6, amp: row.amp * (.7 + r() * .6) * (p.k === 'tall' ? 1 : .8), flip: r() < .5 ? 1 : 0,
          delay: ri * 260 + (x / W) * 500 + r() * 300, push: 0, pushT: 0 });
      }
    });
  }
  let cols = {};
  function colours() {
    const cs = getComputedStyle(document.documentElement), g = n => hex2rgb(cs.getPropertyValue(n));
    const pri = g('--pri'), sec = g('--sec'), stone = g('--stone'), paper = g('--paper');
    cols = { paper, back: mix(sec, paper, .45), mid: sec, front: mix(sec, [0, 0, 0], .12), flowerBack: mix(pri, paper, .25), flower: pri };
  }
  function resize() {
    const r = canvas.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); layout();
  }
  colours(); resize();
  let started = 0, skip = false, running = false, visible = true, px = -9999, py = -9999, cx = 0, cy = 0, sy = 0;
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting }); io.observe(canvas);
  addEventListener('resize', () => resize()); addEventListener('tema', () => colours());
  const onPtr = e => { const r = canvas.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top };
  addEventListener('pointermove', onPtr, { passive: true }); addEventListener('pointerdown', onPtr, { passive: true });
  function frame(now) {
    if (!running) return; requestAnimationFrame(frame);
    if (!visible || document.hidden) return;
    const t = now / 1000, el = now - started;
    gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(U.res, W, H); gl.uniform1f(U.t, t); gl.uniform1i(U.tex, 0); gl.activeTexture(gl.TEXTURE0);
    for (const p of plants) {
      const k = Math.max(0, Math.min(1, (el - p.delay) / 1500)); if (k <= 0) continue;
      const grow = 1 - Math.pow(1 - k, 3) + Math.sin(k * Math.PI) * .06;          // springs up with a small overshoot
      const ox = cx * p.d * 10, oy = cy * p.d * 5 - sy * (p.d - .8) * .12;      // depth: rows drift by different amounts
      // a finger or cursor near a plant pushes it aside
      const dxp = p.x + ox - px, near = py > p.by - p.w * p.ar - 40 && py < H + 40 ? Math.max(0, 1 - Math.abs(dxp) / (90 + p.w * .4)) : 0;
      p.pushT = near * Math.sign(dxp || 1) * 1.4; p.push += (p.pushT - p.push) * .06;
      gl.bindTexture(gl.TEXTURE_2D, p.tx);
      gl.uniform4f(U.rect, p.x + ox, p.by + oy, p.w, 0); gl.uniform1f(U.ar, p.ar);
      gl.uniform1f(U.ph, p.ph); gl.uniform1f(U.amp, p.amp * .5); gl.uniform1f(U.spd, p.spd); gl.uniform1f(U.grow, grow);
      gl.uniform1f(U.flip, p.flip); gl.uniform1f(U.push, p.push); gl.uniform1f(U.gust, .35);
      const c = p.flower ? (p.row < 2 ? cols.flowerBack : cols.flower) : cols[p.tint];
      gl.uniform3f(U.col, c[0], c[1], c[2]); gl.uniform3f(U.paper, cols.paper[0], cols.paper[1], cols.paper[2]); gl.uniform1f(U.alpha, 1);
      gl.drawArrays(gl.TRIANGLES, 0, N * 6);
    }
  }
  return {
    start() { if (running) return; running = true; started = performance.now() - (skip ? 1e5 : 0); requestAnimationFrame(frame) },
    show() { skip = true; started = performance.now() - 1e5 },          // skip the growing (reduced motion)
    depth(x, y, s) { cx = x; cy = y; sy = s },
    colours, resize
  };
}
