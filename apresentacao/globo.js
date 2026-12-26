/* Globo da Legacy Ecosystem, em WebGL puro.
   NexusGlobo.desenha(estado) pinta a esfera e devolve a posição de São Paulo na tela.
   Para mudar os pontos, edite CIDADES (latitude, longitude). O primeiro é o destino das linhas. */
(() => {
  const CIDADES = [
    [-23.55, -46.63], // São Paulo: destino
    [-8.05, -34.9], [-3.73, -38.5], [-12.97, -38.5], [-3.1, -60], [-15.8, -47.9], [-30.03, -51.2], [-1.45, -48.5],
    [-34.6, -58.4], [-33.45, -70.7], [4.7, -74], [25.76, -80.2], [40.7, -74], [38.7, -9.1], [6.5, 3.4],
    [-33.9, 18.4], [51.5, -.1], [30, 31.2], [28.6, 77.2], [35.7, 139.7], [1.35, 103.8]
  ];
  const LINHAS = 15; // quantas cidades mandam linha para São Paulo
  const R = Math.PI / 180, cv = document.getElementById('globo'), lz = document.getElementById('luzes');
  const x2 = lz.getContext('2d');
  const vetor = ([la, lo]) => { la *= R; lo *= R; return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)]; };
  const pts = CIDADES.map(vetor);

  // Arcos já amostrados sobre a esfera
  const N = 44;
  const arcos = pts.slice(1, LINHAS + 1).map(a => {
    const b = pts[0], ang = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])), s = Math.sin(ang), out = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N, u = Math.sin((1 - t) * ang) / s, v = Math.sin(t * ang) / s, h = 1 + Math.sin(Math.PI * t) * (.06 + ang * .16);
      out.push([(a[0] * u + b[0] * v) * h, (a[1] * u + b[1] * v) * h, (a[2] * u + b[2] * v) * h]);
    }
    return out;
  });

  const gl = cv.getContext('webgl2', { preserveDrawingBuffer:true, alpha: true, premultipliedAlpha: true, antialias: false });
  const VS = `#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
  const FS = `#version 300 es
precision highp float;
uniform vec2 c;uniform float r;uniform vec4 g;uniform float noite,grao;uniform sampler2D t;out vec4 o;
float tex(vec2 uv,float parte,vec2 dx,vec2 dy){
  uv.y=(clamp(uv.y,.002,.998)+parte)*.5;
  return textureGrad(t,uv,dx*vec2(1.,.5),dy*vec2(1.,.5)).r;}
void main(){
  vec2 p=(gl_FragCoord.xy-c)/r;float d=length(p);
  float fora=exp(-max(d-1.,0.)*9.)*(.55+.45*p.y);
  vec4 halo=vec4(.16,.42,1.,0.)*fora*.55*noite;halo.a=fora*.4*noite;
  if(d>1.004){o=halo*smoothstep(1.45,1.1,d);return;}
  float z=sqrt(max(1.-d*d,0.));
  float y=p.y*g.z+z*g.w,z1=-p.y*g.w+z*g.z;
  vec3 w=vec3(p.x*g.x+z1*g.y,y,-p.x*g.y+z1*g.x);
  float lon=atan(w.x,w.z)/6.2831853+.5,lat=.5-asin(clamp(w.y,-1.,1.))/3.1415927;
  float l2=fract(lon+.5)-.5;
  vec2 a=vec2(lon,lat),b=vec2(l2,lat);
  vec2 dx=fwidth(lon)<=fwidth(l2)?dFdx(a):dFdx(b),dy=fwidth(lon)<=fwidth(l2)?dFdy(a):dFdy(b);
  float luz=tex(a,0.,dx,dy),ter=tex(a,1.,dx,dy);
  float sol=clamp(dot(vec3(p,z),normalize(vec3(-.45,.75,.5))),0.,1.);
  vec3 mar=vec3(.014,.02,.045),chao=vec3(.12,.165,.29);
  vec3 cor=mix(mar,chao*(.35+ter*.95),smoothstep(.08,.4,ter))*(.42+sol*.95);
  cor+=vec3(.74,.86,1.)*pow(luz,1.25)*1.5;
  float g1=fract(sin(dot(floor(gl_FragCoord.xy/grao),vec2(12.9898,78.233)))*43758.5453);
  cor+=(g1-.5)*.075;
  float borda=pow(1.-z,3.2);
  cor+=vec3(.2,.46,1.)*borda*(.12+.9*smoothstep(-.4,1.,p.y));
  float dentro=1.-smoothstep(1.-1.6/r,1.+.4/r,d);
  o=vec4(cor,1.)*dentro+halo*(1.-dentro);
}`;
  let U = null, pronta = false;
  if (gl) {
    const pr = gl.createProgram();
    for (const [tipo, fonte] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
      const s = gl.createShader(tipo); gl.shaderSource(s, fonte); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
      gl.attachShader(pr, s);
    }
    gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    U = Object.fromEntries(['c', 'r', 'g', 'noite', 'grao'].map(n => [n, gl.getUniformLocation(pr, n)]));
  }

  const img = new Image();
  const carregada = new Promise(ok => {
    img.onload = () => {
      if (gl) {
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      }
      pronta = true; cv.classList.add('on'); lz.classList.add('on'); ok(img);
    };
    img.src = window.TERRA;
  });

  // Brilho dos pontos, desenhado uma vez
  const brilho = document.createElement('canvas'); brilho.width = brilho.height = 64;
  { const b = brilho.getContext('2d'), q = b.createRadialGradient(32, 32, 0, 32, 32, 32);
    q.addColorStop(0, 'rgba(246,249,255,1)'); q.addColorStop(.14, 'rgba(218,230,255,1)'); q.addColorStop(.22, 'rgba(85,139,255,.8)'); q.addColorStop(1, 'rgba(50,115,255,0)');
    b.fillStyle = q; b.fillRect(0, 0, 64, 64); }

  let W = 0, H = 0, D = 1, sujo = false;
  function mede() {
    D = devicePixelRatio; W = innerWidth; H = innerHeight;
    // no celular a barra do navegador muda a altura: usa a altura real da camada
    H = cv.clientHeight || H;
    for (const c of [cv, lz]) { c.width = Math.round(W * D); c.height = Math.round(H * D); }
  }

  function desenha({ cx, cy, r, lon, lat, noite, acesos, linhas, t, esconde }) {
    const visivel = pronta && cy + r * 1.45 > 0 && cy - r * 1.45 < H;
    if (!visivel) {
      if (sujo) { x2.setTransform(1, 0, 0, 1, 0, 0); x2.clearRect(0, 0, lz.width, lz.height); if (gl) { gl.disable(gl.SCISSOR_TEST); gl.clear(gl.COLOR_BUFFER_BIT); } sujo = false; }
    }
    const cl = Math.cos(lon * R), sl = Math.sin(lon * R), ct = Math.cos(lat * R), st = Math.sin(lat * R);
    const tela = ([x, y, z]) => { const z1 = x * sl + z * cl; return [cx + (x * cl - z * sl) * r, cy - (y * ct - z1 * st) * r, y * st + z1 * ct]; };
    const sp = tela(pts[0]);
    if (!visivel) return sp;
    sujo = true;
    if (gl) {
      const e = r * 1.45 * D, X = cx * D, Y = (H - cy) * D;
      gl.viewport(0, 0, cv.width, cv.height); gl.disable(gl.SCISSOR_TEST); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.SCISSOR_TEST); gl.scissor(Math.floor(X - e), Math.floor(Y - e), Math.ceil(e * 2), Math.ceil(e * 2));
      gl.uniform2f(U.c, X, Y); gl.uniform1f(U.r, r * D); gl.uniform4f(U.g, cl, sl, ct, st); gl.uniform1f(U.noite, noite); gl.uniform1f(U.grao, Math.max(1, D * .75));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    x2.setTransform(D, 0, 0, D, 0, 0); x2.clearRect(0, 0, W, H);
    if (!gl) { x2.fillStyle = '#0A0E18'; x2.beginPath(); x2.arc(cx, cy, r, 0, 7); x2.fill(); }
    x2.lineCap = 'round';
    const tapado = p => p[2] < 0 && Math.hypot(p[0] - cx, p[1] - cy) < r;
    if (linhas > 0) arcos.forEach((arco, i) => {
      const k = Math.min(1, Math.max(0, linhas * 1.9 - i * .06)); if (!k) return;
      const fim = 1 - (1 - k) ** 3, n = fim * N;
      x2.strokeStyle = '#8CB0FF'; x2.lineWidth = Math.max(1.2, r * .0048);
      x2.beginPath(); let solto = true, p;
      for (let j = 0; j <= n; j++) { p = tela(arco[j]); if (tapado(p)) { solto = true; continue; } solto ? x2.moveTo(p[0], p[1]) : x2.lineTo(p[0], p[1]); solto = false; }
      x2.globalAlpha = .85; x2.stroke(); x2.globalAlpha = 1;
      // uma luz percorre a linha até São Paulo
      if (k === 1) { p = tela(arco[Math.floor(((t * .28 + i * .37) % 1) * N)]); if (!tapado(p)) { const s = r * .05; x2.drawImage(brilho, p[0] - s / 2, p[1] - s / 2, s, s); } }
    });
    pts.forEach((v, i) => {
      if (i === 0 && esconde) return;
      const k = Math.min(1, Math.max(0, acesos - i * .11) / .5); if (!k) return;
      const p = tela(v); if (p[2] < .04) return;
      const forte = i === 0 ? 1.7 + linhas * .9 : 1;
      const s = Math.max(20, r * .085) * forte * k * (1 + .1 * Math.sin(t * 2.2 + i * 1.7)) * Math.min(1, .35 + p[2]);
      x2.drawImage(brilho, p[0] - s / 2, p[1] - s / 2, s, s);
    });
    return sp;
  }
  window.NexusGlobo = { mede, desenha, carregada };
})();
