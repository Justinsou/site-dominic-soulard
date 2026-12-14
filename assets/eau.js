/* Eau vivante : la photo du hero ondule réellement (WebGL).
   Une onde part de la goutte toutes les 3,2 s ; toucher ou cliquer l'eau en crée d'autres.
   Zoom lent (Ken Burns) intégré. Rien ne bouge si l'appareil demande moins de mouvement,
   et la photo reste fixe si WebGL n'est pas disponible. */
(() => {
  const zone = document.querySelector('.hero-photo');
  const hero = document.querySelector('.hero');
  const photo = zone && zone.querySelector('img');
  if (!zone || !photo) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'eau';
  canvas.setAttribute('aria-hidden', 'true');
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, premultipliedAlpha: false });
  if (!gl) return;

  const vs = `attribute vec2 p;varying vec2 uv;void main(){uv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`;
  const fs = `precision mediump float;
  varying vec2 uv;
  uniform sampler2D img;
  uniform vec2 res;      // taille du canevas en pixels CSS
  uniform vec2 taille;   // taille de la photo
  uniform float t;
  uniform vec4 gouttes[10]; // x, y (0-1), départ (s), force
  void main(){
    // Cadrage comme object-fit: cover
    float ca = res.x / res.y, ia = taille.x / taille.y;
    vec2 s = ca > ia ? vec2(1., ia / ca) : vec2(ca / ia, 1.);
    // Ken Burns : 1 -> 1,08 sur 15 s, aller-retour
    float z = 1. + .08 * (.5 - .5 * cos(t * 6.2832 / 30.));
    vec2 decal = vec2(.01, .01) * (z - 1.) / .08;
    vec2 px = uv * res;
    vec2 off = vec2(0.);
    float lum = 0.;
    for (int i = 0; i < 10; i++){
      vec4 g = gouttes[i];
      float age = t - g.z;
      if (g.w <= 0. || age < 0. || age > 5.) continue;
      vec2 d = px - g.xy * res;
      float r = length(d) + .001;
      float front = age * 190.;
      float x = r - front;
      float env = g.w * exp(-age * .75) * exp(-x * x / 9000.) * smoothstep(0., 40., r);
      float onde = sin(x * .085);
      off += d / r * onde * env * 11.;
      lum += cos(x * .085) * env;
    }
    vec2 u = ((uv - .5) * s) / z + .5 - decal * s;
    u += off / res * s / z;
    vec3 c = texture2D(img, clamp(u, .001, .999)).rgb;
    c += lum * .06;
    gl_FragColor = vec4(c, 1.);
  }`;
  const shader = (type, src) => { const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh); return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null; };
  const v = shader(gl.VERTEX_SHADER, vs), f = shader(gl.FRAGMENT_SHADER, fs);
  if (!v || !f) return;
  const prog = gl.createProgram();
  gl.attachShader(prog, v); gl.attachShader(prog, f); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(prog, n);
  const uRes = U('res'), uTaille = U('taille'), uT = U('t'), uG = U('gouttes');

  const gouttes = new Float32Array(40);
  let prochaine = 0;
  const t0 = performance.now();
  const temps = () => (performance.now() - t0) / 1000;
  const goutte = (x, y, force) => {
    gouttes.set([x, y, temps(), force], prochaine * 4);
    prochaine = (prochaine + 1) % 10;
  };

  const demarrer = () => {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, photo);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform2f(uTaille, photo.naturalWidth, photo.naturalHeight);

    zone.insertBefore(canvas, photo.nextSibling);
    zone.classList.add('vivante');
    hero.classList.add('eau-active');

    const ajuster = () => {
      const r = zone.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, r.width, r.height);
    };
    ajuster();
    window.addEventListener('resize', ajuster);

    // Toucher l'eau, n'importe où sur le hero sauf les boutons et liens
    let dernier = 0;
    const toucher = (e, force) => {
      if (e.target.closest('a, button')) return;
      const r = zone.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      if (x < 0 || x > 1 || y < 0 || y > 1) return;
      goutte(x, y, force);
    };
    hero.addEventListener('pointerdown', e => toucher(e, 1));
    hero.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const n = performance.now();
      if (n - dernier < 260) return;
      dernier = n;
      toucher(e, .35);
    });

    // La goutte de la photo tombe régulièrement
    goutte(.5, .47, 1);
    let auto = null;
    let visible = true, rafId = 0;
    const boucle = () => {
      gl.uniform1f(uT, temps());
      gl.uniform4fv(uG, gouttes);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      rafId = visible ? requestAnimationFrame(boucle) : 0;
    };
    const lancer = () => {
      visible = true;
      if (!auto) auto = setInterval(() => goutte(.5, .47, 1), 3200);
      if (!rafId) rafId = requestAnimationFrame(boucle);
    };
    const arreter = () => { visible = false; clearInterval(auto); auto = null; };
    new IntersectionObserver(([e]) => (e.isIntersecting ? lancer() : arreter())).observe(zone);
    document.addEventListener('visibilitychange', () => (document.hidden ? arreter() : lancer()));
    lancer();
  };

  if (photo.complete && photo.naturalWidth) demarrer();
  else photo.addEventListener('load', demarrer, { once: true });
})();
