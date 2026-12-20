// The homepage opening: a soft rainy morning seen through a window. Behind the glass, out-of-focus garden light
// (bokeh); on the glass, raindrops that gather, grow, and now and then run down, leaving a trail.
// Each drop shows the garden behind it upside down, as a real drop does. Pauses when off screen; a still frame
// for visitors who prefer less motion.
(() => {
  const cv = document.getElementById('rain');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DPR = Math.min(2, devicePixelRatio || 1);
  let W = 0, H = 0, bg, glass, gctx, drops = [], runners = [], running = true, last = 0, t0 = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);

  // the garden behind the glass, out of focus
  function paintBg() {
    bg = document.createElement('canvas'); bg.width = W; bg.height = H;
    const b = bg.getContext('2d');
    const g = b.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#C9D8EE'); g.addColorStop(.55, '#DCE3EA'); g.addColorStop(1, '#EADFCF');
    b.fillStyle = g; b.fillRect(0, 0, W, H);
    // morning light from the top right
    const sun = b.createRadialGradient(W * .82, H * .1, 0, W * .82, H * .1, Math.max(W, H) * .6);
    sun.addColorStop(0, 'rgba(255,244,222,.9)'); sun.addColorStop(.35, 'rgba(255,240,215,.35)'); sun.addColorStop(1, 'rgba(255,240,215,0)');
    b.fillStyle = sun; b.fillRect(0, 0, W, H);
    // soft foliage masses low in the frame
    const greens = ['#A9C3A0', '#B8CFA9', '#9DB89A', '#C6D6B4'];
    for (let i = 0; i < 9; i++) {
      const x = rnd(-.1, 1.1) * W, y = rnd(.62, 1.05) * H, r = rnd(.18, .34) * Math.max(W, H);
      const f = b.createRadialGradient(x, y, 0, x, y, r);
      f.addColorStop(0, greens[i % 4] + 'AA'); f.addColorStop(1, greens[i % 4] + '00');
      b.fillStyle = f; b.fillRect(0, 0, W, H);
    }
    // bokeh: blossoms, light and sky
    const cols = ['#F3D9DD', '#F6E7C8', '#FFFFFF', '#D8E4F4', '#E9C9CF', '#CFE0C4'];
    const n = Math.round(W * H / (DPR * DPR) / 9000) + 16;
    for (let i = 0; i < n; i++) {
      const x = rnd(0, W), y = rnd(0, H) * (Math.random() < .6 ? 1 : .55), r = rnd(10, 46) * DPR;
      const c = cols[i % cols.length], a = rnd(.18, .45);
      const gr = b.createRadialGradient(x, y, r * .15, x, y, r);
      gr.addColorStop(0, hexA(c, a * .75)); gr.addColorStop(.82, hexA(c, a)); gr.addColorStop(1, hexA(c, 0));
      b.fillStyle = gr; b.beginPath(); b.arc(x, y, r, 0, 7); b.fill();
    }
    // a faint mist on the glass
    b.fillStyle = 'rgba(246,239,227,.18)'; b.fillRect(0, 0, W, H);
  }
  function hexA(h, a) { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; }

  // one raindrop: the scene behind it, flipped and squeezed; a darker rim; a bright highlight
  function drawDrop(c, x, y, r, stretch = 1) {
    const ry = r * stretch;
    c.save();
    c.beginPath(); c.ellipse(x, y + r * .18, r * .96, ry * .96, 0, 0, 7); c.fillStyle = 'rgba(40,40,60,.10)'; c.fill();
    c.beginPath(); c.ellipse(x, y, r, ry, 0, 0, 7); c.clip();
    const s = r * 5;
    c.translate(x, y); c.scale(1, -1);
    c.drawImage(bg, x - s, y - s, s * 2, s * 2, -r, -ry, r * 2, ry * 2);
    c.setTransform(1, 0, 0, 1, 0, 0);
    const rim = c.createRadialGradient(x, y + ry * .25, r * .2, x, y, Math.max(r, ry) * 1.05);
    rim.addColorStop(0, 'rgba(255,255,255,0)'); rim.addColorStop(.75, 'rgba(255,255,255,.06)'); rim.addColorStop(1, 'rgba(60,70,95,.32)');
    c.fillStyle = rim; c.fillRect(x - r, y - ry, r * 2, ry * 2);
    c.restore();
    c.beginPath(); c.ellipse(x - r * .32, y - ry * .38, r * .26, ry * .18, -.5, 0, 7); c.fillStyle = 'rgba(255,255,255,.75)'; c.fill();
  }

  function addDrop(x = rnd(0, W), y = rnd(0, H), r = Math.random() < .8 ? rnd(1.2, 3.6) * DPR : rnd(4.5, 11) * DPR) {
    drops.push({ x, y, r }); drawDrop(gctx, x, y, r);
  }
  function eraseAt(x, y, r) {
    gctx.save(); gctx.globalCompositeOperation = 'destination-out';
    gctx.beginPath(); gctx.arc(x, y, r, 0, 7); gctx.fill(); gctx.restore();
  }

  function resize() {
    const w = Math.round(cv.clientWidth * DPR), h = Math.round(cv.clientHeight * DPR);
    if (w === W && h === H) return;
    W = cv.width = w; H = cv.height = h;
    paintBg();
    glass = document.createElement('canvas'); glass.width = W; glass.height = H; gctx = glass.getContext('2d');
    drops = []; runners = [];
    const n = Math.round(W * H / (DPR * DPR) / 1700);
    for (let i = 0; i < (reduce ? n : n * .25); i++) addDrop();
    if (reduce) { for (let i = 0; i < 6; i++) addDrop(rnd(0, W), rnd(0, H), rnd(7, 12) * DPR); frame(0); }
  }

  function frame(now) {
    if (!running) return;
    const dt = Math.min(50, now - (last || now)); last = now; if (!t0) t0 = now;
    const age = (now - t0) / 1000;
    if (!reduce) {
      // the rain picks up over the first seconds, then keeps a gentle pace
      const target = W * H / (DPR * DPR) / 1700, rate = age < 2.5 ? .9 : .25;
      if (drops.length < target * 1.2) for (let i = 0; i < rate * dt / 16; i++) addDrop();
      // now and then a large drop starts to run
      if (runners.length < 6 && Math.random() < (age < 1 ? .01 : .035)) {
        runners.push({ x: rnd(0, W), y: rnd(-.1, .5) * H, r: rnd(5, 9) * DPR, v: 0, wob: rnd(0, 6), trail: 0 });
      }
      for (const d of runners) {
        d.v = Math.min(d.v + .02 * dt * DPR / 16, (1.4 + d.r / DPR / 8) * DPR);
        d.y += d.v * dt / 16; d.x += Math.sin(d.y / (40 * DPR) + d.wob) * .35 * DPR;
        eraseAt(d.x, d.y, d.r * 1.05);
        d.trail += d.v * dt / 16;
        if (d.trail > 9 * DPR) { d.trail = 0; if (Math.random() < .7) addDrop(d.x + rnd(-1, 1) * DPR, d.y - d.r * 1.6, rnd(.9, 2.2) * DPR); }
      }
      runners = runners.filter(d => d.y - d.r < H);
      // keep the glass from filling up: old small drops fade away
      if (drops.length > target * 1.15) { const o = drops.shift(); eraseAt(o.x, o.y, o.r * 1.25); }
    }
    ctx.drawImage(bg, 0, 0);
    ctx.drawImage(glass, 0, 0);
    for (const d of runners) drawDrop(ctx, d.x, d.y, d.r, 1 + Math.min(.35, d.v / (6 * DPR)));
    if (!reduce) requestAnimationFrame(frame);
  }

  resize();
  addEventListener('resize', () => { clearTimeout(resize.t); resize.t = setTimeout(resize, 200); });
  if (!reduce) {
    new IntersectionObserver(([e]) => {
      const was = running; running = e.isIntersecting;
      if (running && !was) { last = 0; requestAnimationFrame(frame); }
    }).observe(cv);
    requestAnimationFrame(frame);
  }
})();
