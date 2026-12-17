// The songket selendang over the invitation: a WebGL cloth that breathes in the breeze and, when
// opened, is lifted from the middle of its hem, folding and gathering upward to reveal the scene.
const VS = `
attribute vec2 a;                 // u across 0..1, v down 0..1
uniform vec2 res;
uniform float L, t, up;
varying vec2 uv; varying float shade;
void main(){
  float u = a.x, v = a.y;
  float c = exp(-pow((u - 0.5) / 0.26, 2.0));
  float e = res.y - L * (1.0 + 0.6 * c);               // the hem: its middle is lifted first
  float k = clamp(e / res.y, 0.0, 1.0), g = 1.0 - k;    // g: how gathered this column is
  float ph = u * 34.0 + v * 2.6 + t * 0.7;
  float fold = 0.62 * sin(ph) + 0.38 * sin(u * 15.0 - t * 0.45 + v);
  float dfold = 0.62 * 34.0 * cos(ph) + 0.38 * 15.0 * cos(u * 15.0 - t * 0.45 + v);
  float idle = sin(v * 8.0 - t * 1.3 + u * 3.5);       // a soft breeze through the cloth
  float didle = cos(v * 8.0 - t * 1.3 + u * 3.5);
  float depth = (0.25 + 0.75 * v);
  float z = fold * 46.0 * g * depth * smoothstep(0.0, 0.08, g) + idle * 3.0;
  float x = u * res.x + (0.5 - u) * res.x * g * 0.2 * v + fold * g * 6.0 * v;
  float y = v * res.y * k + sin(u * 12.566 + t) * g * 10.0 * v - up;
  vec2 p = vec2(x, y), m = res * 0.5;
  p = m + (p - m) * (1.0 + z / 1100.0);
  shade = 1.0 + clamp(dfold / 30.0, -1.0, 1.0) * (0.42 * g) * depth
              + didle * 0.05 - g * 0.22 * v;
  uv = vec2(u, v);
  vec2 cl = p / res * 2.0 - 1.0;
  gl_Position = vec4(cl.x, -cl.y, 0.0, 1.0);
}`;
const FS = `
precision mediump float;
uniform sampler2D tex;
varying vec2 uv; varying float shade;
void main(){
  vec4 c = texture2D(tex, uv);
  vec3 col = c.rgb * shade + max(shade - 1.15, 0.0) * 0.6 * c.a;   // folds catch the light on the gold
  gl_FragColor = vec4(col, c.a);
}`;

export function createVeil(canvas) {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: true });
  if (!gl) return null;
  const sh = (ty, src) => { const s = gl.createShader(ty); gl.shaderSource(s, src); gl.compileShader(s); return s };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn('veil', gl.getProgramInfoLog(pr)); return null }
  gl.useProgram(pr);
  const U = {}; for (const n of ['res', 'L', 't', 'up', 'tex']) U[n] = gl.getUniformLocation(pr, n);
  const NX = 56, NY = 90, v = [];
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
    const u0 = i / NX, u1 = (i + 1) / NX, v0 = j / NY, v1 = (j + 1) / NY;
    v.push(u0, v0, u1, v0, u0, v1, u1, v0, u1, v1, u0, v1);
  }
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx);
  for (const [p, q] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, p, q);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  let W = 0, H = 0, ready = false, running = true, L = 0, up = 0, t0 = performance.now();
  function size() { const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; canvas.width = Math.round(W * d); canvas.height = Math.round(H * d) }
  function frame(now) {
    if (!running) return; requestAnimationFrame(frame);
    if (!ready || document.hidden) return;
    gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(U.res, W, H); gl.uniform1f(U.t, (now - t0) / 1000); gl.uniform1f(U.L, L); gl.uniform1f(U.up, up); gl.uniform1i(U.tex, 0);
    gl.drawArrays(gl.TRIANGLES, 0, NX * NY * 6);
  }
  size(); requestAnimationFrame(frame);
  return {
    setTexture(src) { size(); gl.bindTexture(gl.TEXTURE_2D, tx); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); ready = true },
    lift(dur = 3400) {
      return new Promise(res => {
        const s = performance.now();
        const step = now => {
          const p = Math.min(1, (now - s) / dur), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
          L = e * H * 1.3; up = Math.max(0, (p - .78) / .22) ** 2 * H * .25;
          if (p < 1) requestAnimationFrame(step); else { running = false; res() }
        };
        requestAnimationFrame(step);
      });
    }
  };
}
