/*
 * Fluted glass over a soft two-ink gradient, drawn with WebGL.
 *   fluted(canvas, { center: [x, y], size: [w, h], flute: px })
 * center and size are fractions of the canvas. Without WebGL the canvas stays
 * empty and the CSS background behind it shows instead.
 */
(function () {
  const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const FRAG = `
precision highp float;
uniform vec2 uRes, uCenter, uSize, uMouse;
uniform float uTime, uFlute;

vec3 ramp(float v) {
  vec3 c = vec3(.953, .906, .859);                                        // paper
  c = mix(c, vec3(.949, .772, .624), smoothstep(.10, .36, v));            // peach
  c = mix(c, vec3(.231, .757, .792), smoothstep(.40, .54, v));            // cyan
  c = mix(c, vec3(.016, .251, .224), smoothstep(.60, .78, v));            // deep teal
  return c;
}

// The shape behind the glass: a leaning blob with a light hollow in it
float field(vec2 px) {
  vec2 q = (px / uRes - uCenter - uMouse * .02) / uSize;
  q.y += q.x * .28 + .07 * sin(q.x * 2.6 + uTime * .22);
  q.x += .06 * sin(q.y * 3.1 - uTime * .17);
  float v = 1.12 * exp(-dot(q, q) * 1.9);
  vec2 h = q - vec2(.12 + .05 * sin(uTime * .19), .04);
  v -= .62 * exp(-dot(h * vec2(1., 1.9), h * vec2(1., 1.9)) * 13.);
  vec2 k = q - vec2(1.25, 1.05);
  v += .26 * exp(-dot(k, k) * 2.2);
  return v;
}

float hash(vec2 p) {
  vec3 a = fract(vec3(p.xyx) * .1031);
  a += dot(a, a.yzx + 33.33);
  return fract((a.x + a.y) * a.z);
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float u = fract(px.x / uFlute);
  float bend = uFlute * 2.7 * u * u * u;            // glass bends hardest at its right edge
  vec3 col;                                          // each channel bends a little differently
  col.r = ramp(field(px - vec2(bend * .93, 0.))).r;
  col.g = ramp(field(px - vec2(bend, 0.))).g;
  col.b = ramp(field(px - vec2(bend * 1.08, 0.))).b;
  col *= mix(1.025, .895, smoothstep(.05, 1., u));
  col += .10 * smoothstep(.035, .0, u);
  col += (hash(gl_FragCoord.xy) - .5) * .085;
  gl_FragColor = vec4(col, 1.);
}`;

  window.fluted = function (canvas, opts) {
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) { canvas.style.display = 'none'; return; }
    const make = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, make(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, make(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(prog)); canvas.style.display = 'none'; return; }
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(prog, 0, 'p');
    gl.vertexAttribPointer(gl.getAttribLocation(prog, 'p'), 2, gl.FLOAT, false, 0, 0);
    const U = (n) => gl.getUniformLocation(prog, n);
    const u = { res: U('uRes'), center: U('uCenter'), size: U('uSize'), mouse: U('uMouse'), time: U('uTime'), flute: U('uFlute') };

    const still = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = true, last = 0, raf = 0, mx = 0, my = 0, tx = 0, ty = 0;

    function draw(ms) {
      const o = typeof opts === 'function' ? opts() : opts;
      const dpr = canvas.width / Math.max(1, canvas.clientWidth);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u.res, canvas.width, canvas.height);
      gl.uniform2fv(u.center, o.center);
      gl.uniform2fv(u.size, o.size);
      gl.uniform2f(u.mouse, mx, my);
      gl.uniform1f(u.time, ms / 1000);
      gl.uniform1f(u.flute, o.flute * dpr);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function resize() {
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr)), h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      draw(last);
    }
    function loop(ms) {
      raf = 0;
      if (!visible || still.matches) return;
      if (ms - last > 32) { mx += (tx - mx) * .06; my += (ty - my) * .06; last = ms; draw(ms); }
      raf = requestAnimationFrame(loop);
    }
    const play = () => { if (!raf && visible && !still.matches) raf = requestAnimationFrame(loop); };

    new ResizeObserver(resize).observe(canvas);
    new IntersectionObserver(e => { visible = e[0].isIntersecting; play(); }).observe(canvas);
    still.addEventListener('change', play);
    addEventListener('pointermove', e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; }, { passive: true });
    resize();
    play();
  };
})();
