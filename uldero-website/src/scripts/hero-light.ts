/*
  The quiet place — a single full-screen fragment shader.

  A dark, slowly drifting haze and one horizontal line of light. Scroll can
  "open" the line into a band of paper-coloured light that fills the screen,
  carrying the visitor from the quiet place into the rest of the page.

  Plain WebGL 1 (no library). Renders only while visible.
*/

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform vec2 uRes;
uniform float uTime;
uniform float uHorizon;   // 0..1, measured from the bottom
uniform float uOpen;      // 0..1, the line opening into light
uniform float uIntensity; // overall light level
uniform vec2 uMouse;      // -1..1, smoothed

float hash(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = m * p;
    a *= 0.5;
  }
  return v;
}

void main() {
  float aspect = uRes.x / uRes.y;
  // x centred and in screen-height units; y relative to the horizon
  vec2 p = vec2((vUv.x - 0.5) * aspect, vUv.y - uHorizon);
  float t = uTime;

  float open = clamp(uOpen, 0.0, 1.0);
  float band = 0.0006 + pow(open, 2.4) * 1.45;
  float d = max(abs(p.y) - band, 0.0);
  float above = step(0.0, p.y);

  // lateral falloff — the line is brightest at its centre, follows the pointer slightly
  float hx = abs(p.x - uMouse.x * 0.06);
  float span = aspect * 0.5;
  float lat = exp(-pow(hx / (span * 0.78), 2.0));
  float latWide = exp(-pow(hx / (span * 1.25), 2.0));

  // drifting haze
  float fog = fbm(vec2(p.x * 1.3 + t * 0.018, p.y * 2.4 - t * 0.012) + uMouse * 0.05);
  float fog2 = fbm(vec2(p.x * 3.1 - t * 0.01, p.y * 6.0 + t * 0.02));

  float core = exp(-pow(d / 0.0011, 2.0)) * lat;
  float g1 = exp(-d / 0.010) * lat;
  float g2 = exp(-d / mix(0.03, 0.12, above)) * latWide * (0.35 + 1.1 * fog);
  float g3 = exp(-length(vec2(p.x * 0.5, p.y * mix(2.2, 1.25, above))) / 0.32);

  // reflection on the floor below the horizon: vertical streaks
  float streak = noise(vec2(p.x * 70.0, p.y * 2.0 + t * 0.04));
  float refl = (1.0 - above) * exp(p.y / 0.05) * lat * (0.55 + 0.45 * streak);

  vec3 ink = vec3(0.047, 0.051, 0.055);
  vec3 amber = vec3(0.95, 0.60, 0.24);
  vec3 ember = vec3(0.40, 0.19, 0.07);
  vec3 warm = vec3(1.0, 0.93, 0.82);

  vec3 light = vec3(0.0);
  light += ember * g3 * (0.22 + 0.4 * fog2);
  light += amber * g2 * 0.3;
  light += amber * g1 * 0.85;
  light += warm * core * 1.6;
  light += amber * refl * 0.14;
  light *= uIntensity;

  vec3 col = ink + (1.0 - exp(-light * 1.25));

  // vignette
  vec2 vq = (vUv - 0.5) * vec2(aspect * 0.55, 1.0);
  col *= mix(0.7, 1.0, smoothstep(0.9, 0.12, length(vq)));

  // opening: the band floods with paper-coloured light
  vec3 paper = vec3(0.925, 0.922, 0.902);
  float edge = 0.002 + open * 0.035;
  float fill = 1.0 - smoothstep(band - edge, band + edge, abs(p.y));
  fill *= smoothstep(0.0, 0.06, open);
  fill *= mix(lat, 1.0, smoothstep(0.0, 0.45, open));
  col = mix(col, paper, fill);

  // film grain, removed as the light fills the screen
  float grain = hash(vUv * uRes + fract(t * 7.0) * 100.0) - 0.5;
  col += grain * 0.03 * (1.0 - fill);

  gl_FragColor = vec4(col, 1.0);
}
`;

export interface HeroLight {
  setOpen(v: number): void;
  setIntensity(v: number): void;
  resize(): void;
  /** Render one frame without starting the loop (reduced motion). */
  renderOnce(): void;
  destroy(): void;
}

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type)!;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(sh);
    gl.deleteShader(sh);
    throw new Error(`Shader compile failed: ${log}`);
  }
  return sh;
}

export function createHeroLight(
  canvas: HTMLCanvasElement,
  horizonEl: HTMLElement,
  opts: { animate: boolean },
): HeroLight | null {
  const gl = canvas.getContext('webgl', {
    antialias: false,
    alpha: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: false,
    powerPreference: 'high-performance',
  });
  if (!gl) return null;

  let program: WebGLProgram;
  try {
    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    program = gl.createProgram()!;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Program link failed');
  } catch (err) {
    console.warn('[hero-light]', err);
    return null;
  }

  gl.useProgram(program);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(program, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const u = {
    res: gl.getUniformLocation(program, 'uRes'),
    time: gl.getUniformLocation(program, 'uTime'),
    horizon: gl.getUniformLocation(program, 'uHorizon'),
    open: gl.getUniformLocation(program, 'uOpen'),
    intensity: gl.getUniformLocation(program, 'uIntensity'),
    mouse: gl.getUniformLocation(program, 'uMouse'),
  };

  const state = {
    open: 0,
    intensity: 1,
    horizon: 0.44,
    mouse: { x: 0, y: 0 },
    target: { x: 0, y: 0 },
    visible: true,
    raf: 0,
    start: performance.now(),
    /** A fixed time offset gives a pleasant first frame. */
    offset: 37,
  };

  // Cap the pixel budget: the image is soft, so full DPR on large screens is waste.
  const MAX_PIXELS = 2_400_000;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    const px = rect.width * rect.height * dpr * dpr;
    if (px > MAX_PIXELS) dpr *= Math.sqrt(MAX_PIXELS / px);
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl!.viewport(0, 0, w, h);
    // horizon element position relative to the canvas, flipped to GL space
    const hr = horizonEl.getBoundingClientRect();
    state.horizon = 1 - (hr.top - rect.top) / rect.height;
  }

  function draw(now: number) {
    const time = (now - state.start) / 1000 + state.offset;
    state.mouse.x += (state.target.x - state.mouse.x) * 0.04;
    state.mouse.y += (state.target.y - state.mouse.y) * 0.04;
    gl!.uniform2f(u.res, canvas.width, canvas.height);
    gl!.uniform1f(u.time, time);
    gl!.uniform1f(u.horizon, state.horizon);
    gl!.uniform1f(u.open, state.open);
    gl!.uniform1f(u.intensity, state.intensity);
    gl!.uniform2f(u.mouse, state.mouse.x, state.mouse.y);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
  }

  function loop(now: number) {
    draw(now);
    state.raf = state.visible ? requestAnimationFrame(loop) : 0;
  }

  function play() {
    if (!opts.animate || state.raf || !state.visible || document.hidden) return;
    state.raf = requestAnimationFrame(loop);
  }
  function pause() {
    if (state.raf) cancelAnimationFrame(state.raf);
    state.raf = 0;
  }

  const onPointer = (e: PointerEvent) => {
    state.target.x = (e.clientX / window.innerWidth) * 2 - 1;
    state.target.y = (e.clientY / window.innerHeight) * 2 - 1;
  };
  const onVisibility = () => (document.hidden ? pause() : play());

  const io = new IntersectionObserver(
    ([entry]) => {
      state.visible = entry.isIntersecting;
      state.visible ? play() : pause();
    },
    { threshold: 0 },
  );
  io.observe(canvas);

  const ro = new ResizeObserver(() => {
    resize();
    if (!state.raf) draw(performance.now());
  });
  ro.observe(canvas);

  if (opts.animate) window.addEventListener('pointermove', onPointer, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);

  resize();
  draw(performance.now());
  play();

  return {
    setOpen(v) {
      state.open = v;
      if (!state.raf) draw(performance.now());
    },
    setIntensity(v) {
      state.intensity = v;
      if (!state.raf) draw(performance.now());
    },
    resize,
    renderOnce() {
      resize();
      draw(performance.now());
    },
    destroy() {
      pause();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', onVisibility);
    },
  };
}
