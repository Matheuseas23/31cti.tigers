// Abertura, antes da intro: TIGERS ocupa a tela, a cabeça do tigre da logo (em 3D) sobe atrás dela, morde, a palavra
// quebra, ele solta fumaça pelo nariz e sai por baixo. Para tirar: ABERTURA = false no intro.jsx.
// As imagens vêm das ferramentas mascote.js e palavra.js (pasta intro-tigers).
export const FIM = 7.5;
export const IMAGENS = ["palavra", "presas", "mandibula", "dentes", "lingua", "cara0", "cara1", "cara2", "cara3", "cara4", "cara5", "cara6"].map(n => `abertura/${n}.webp`);

const T = { letras: 0.25, sobe: 1.55, mordida: 3.5, quebra: 4.05, puxa: 4.85, solta: 5.15, desce: 6.1 };
const PAL = { l: 1500, a: 540, esc: 0.88, y: 110 }; // a imagem da palavra; o tamanho vem da tela (medir)
const LETRAS = [[30, 258], [258, 419], [419, 686], [686, 923], [923, 1186], [1186, 1460]];
const TIG = { esc: 2.1, alto: 360, cx: 237, cy: 337, x0: 52, y0: 28, l: 370, a: 440, ja: 84, ac: 332 }; // unidades da logo

const prende = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const suave = t => { t = prende(t); return t * t * (3 - 2 * t); };
const saida = t => 1 - (1 - prende(t)) ** 3;
function dado(sem) { return () => { sem = (sem + 0x6d2b79f5) | 0; let t = Math.imul(sem ^ (sem >>> 15), 1 | sem); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const tela = (l, a) => Object.assign(document.createElement("canvas"), { width: Math.max(1, Math.ceil(l)), height: Math.max(1, Math.ceil(a)) });

/* ---------- tigre: expressão, posição, boca e fôlego ---------- */
// caras: 0 calmo, 1 encara, 2 bravo, 3 rugindo; 4, 5 e 6 bufando cada vez mais forte
const RUGE = [0, 1, 2, 3], BUFA = [2, 4, 5, 6];
const bufada = d => (d < 0 ? 0 : d < 0.06 ? d / 0.06 : d < 0.2 ? 1 : Math.exp(-(d - 0.2) * 9)); // sopro seco: estoura e solta
function caraEm(t) {
  const anda = (l, v) => { v = prende(v) * (l.length - 1); const i = Math.min(l.length - 2, Math.floor(v)); return { a: l[i], b: l[i + 1], m: v - i, raiva: 0 }; };
  if (t >= T.puxa) {
    const s = Math.max(0.25 * suave((t - T.puxa) / 0.25) * (1 - suave((t - T.solta - 0.45) / 0.2)), bufada(t - T.solta));
    return { ...anda(BUFA, s), raiva: 0.72 };
  }
  let r = 0.08 + 0.52 * suave((t - T.sobe - 0.75) / 0.16); // chega e fecha a cara
  r = mix(r, 1, suave((t - T.mordida + 0.6) / 0.3)); // ruge
  if (t > T.mordida && t < T.quebra) r = 0.86 + 0.14 * Math.sin((t - T.mordida) * 27); // força a mordida
  if (t > T.quebra) r = mix(1, 2 / 3, suave((t - T.quebra - 0.25) / 0.3));
  return { ...anda(RUGE, r), raiva: r };
}
function tigreEm(t) {
  if (t < T.sobe || t > T.desce + 0.95) return null;
  const s = { y: 0, esc: 1, rot: 0, o: 0, frente: false };
  const q = TIG.esc / 2.1, fora = (TIG.alto + 290 * TIG.esc) / q; // fora da tela, por baixo
  const sobe = saida((t - T.sobe) / 0.95), arma = suave((t - T.mordida + 0.6) / 0.4), bote = suave((t - T.mordida + 0.16) / 0.16);
  s.y = mix(fora, 150, sobe) - 135 * arma + 25 * bote; // sobe, encara, arma o bote e crava
  s.esc = 1 - 0.02 * arma + 0.1 * bote; s.sac = 0; s.cara = caraEm(t); s.presa = suave((t - T.quebra - 0.2) / 0.25); s.sx = s.sy = 1;
  s.frente = t > T.mordida - 0.1;
  s.o = suave((t - T.mordida + 0.6) / 0.42);
  const m = t - T.mordida;
  if (m > 0) s.o = mix(1, 0.5, prende(m / 0.07));
  if (m > 0 && t < T.quebra) { // sacode a presa, como fera
    const f = suave(m / 0.1) * (1 - suave((t - T.quebra + 0.1) / 0.1));
    s.rot = Math.sin(m * 27) * 0.055 * f; s.sac = Math.cos(m * 33) * 7 * f; s.y += s.sac;
  }
  if (t > T.quebra) s.o = 0.5 * (1 - suave((t - T.quebra) / 0.16)) + 0.08 * Math.sin(prende((t - T.quebra - 0.35) / 0.4) * Math.PI);
  const longe = suave((t - T.quebra - 0.1) / 0.85); s.esc *= 1 - 0.155 * longe; s.y += 127 * longe; // a cabeça inteira, ocupando a tela
  // estica e amassa, como mascote: chega quicando, enche o peito e dá dois coices de ar
  const c = t - T.sobe - 0.5; if (c > 0 && c < 1.2) { const f = Math.exp(-c * 5) * Math.sin(c * 15) * 0.035; s.sy += f; s.sx -= f; }
  const p = suave((t - T.puxa) / 0.2) * (1 - suave((t - T.solta) / 0.06)), b = bufada(t - T.solta);
  s.y += -20 * p + 26 * b; s.sy += 0.03 * p - 0.045 * b; s.sx += -0.018 * p + 0.04 * b;
  const d = prende((t - T.desce) / 0.95); s.y += fora * 1.1 * d * d * (1.7 - 0.7 * d);
  s.y *= q; s.sac *= q; return s;
}

/* ---------- cacos: Voronoi com bordas irregulares ---------- */
const FOCO = [PAL.l / 2, PAL.a * 0.5];
function fazCacos() {
  const r = dado(77), pts = [];
  for (let i = 0; i < 132; i++) { // mais cacos perto da mordida
    const perto = i < 54; pts.push(perto ? [FOCO[0] + (r() + r() - 1) * 420, FOCO[1] + (r() - 0.5) * PAL.a * 0.8] : [20 + r() * (PAL.l - 40), 30 + r() * (PAL.a - 50)]);
  }
  const borda = (a, b) => { // a mesma fissura dos dois lados
    const ch = p => Math.round(p[0]) * 4001 + Math.round(p[1]), inv = ch(a) > ch(b), [p, q] = inv ? [b, a] : [a, b], rr = dado(Math.abs(ch(p) * 31 + ch(q)) | 0), c = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.min(7, Math.floor(c / 13)), o = [];
    for (let i = 1; i < n; i++) { const f = i / n, d = (rr() - 0.5) * Math.min(11, c * 0.16); o.push([mix(p[0], q[0], f) - (q[1] - p[1]) / c * d, mix(p[1], q[1], f) + (q[0] - p[0]) / c * d]); }
    return inv ? o.reverse() : o;
  };
  return pts.map((s, i) => {
    let pol = [[0, 0], [PAL.l, 0], [PAL.l, PAL.a], [0, PAL.a]];
    pts.forEach((q, j) => {
      if (j === i || !pol.length) return;
      const nx = q[0] - s[0], ny = q[1] - s[1], k = nx * (q[0] + s[0]) / 2 + ny * (q[1] + s[1]) / 2, f = p => p[0] * nx + p[1] * ny - k, n = [];
      pol.forEach((a, z) => { const b = pol[(z + 1) % pol.length], fa = f(a), fb = f(b); if (fa <= 0) n.push(a); if (fa * fb < 0) { const u = fa / (fa - fb); n.push([mix(a[0], b[0], u), mix(a[1], b[1], u)]); } });
      pol = n;
    });
    const via = []; pol.forEach((a, z) => { const b = pol[(z + 1) % pol.length]; via.push(a, ...borda(a, b)); });
    return { s, via };
  }).filter(c => c.via.length > 2);
}
const CACOS = fazCacos();

export function montaAbertura(ctx, [palavra, presas, mandibula, dentes, lingua, ...caras]) {
  let k = 1, W, H, alto = 360, parede;
  const r = dado(21);
  const caminho = (c, l) => { c.beginPath(); l.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); };

  // cada caco já pronto: face + espessura de pedra
  for (const [n, c] of CACOS.entries()) {
    const xs = c.via.map(p => p[0]), ys = c.via.map(p => p[1]), x0 = Math.floor(Math.min(...xs)) - 3, y0 = Math.floor(Math.min(...ys)) - 3, l = Math.ceil(Math.max(...xs)) - x0 + 22, a = Math.ceil(Math.max(...ys)) - y0 + 28;
    const face = tela(l, a), f = face.getContext("2d"); f.translate(-x0, -y0);
    f.save(); caminho(f, c.via); f.clip(); f.drawImage(palavra, 0, 0); f.restore();
    const borda = tela(l, a), b = borda.getContext("2d"); b.drawImage(face, 0, 0); b.globalCompositeOperation = "source-in"; b.fillStyle = "#fff"; b.fillRect(0, 0, l, a);
    const pronto = tela(l, a), p = pronto.getContext("2d"), camada = tela(l, a), cc = camada.getContext("2d");
    for (let z = 9; z > 0; z--) { // miolo de pedra quebrada
      cc.globalCompositeOperation = "source-over"; cc.clearRect(0, 0, l, a); cc.drawImage(borda, 0, 0); cc.globalCompositeOperation = "source-in"; const v = 150 - z * 10; cc.fillStyle = `rgb(${v} ${v} ${v + 8})`; cc.fillRect(0, 0, l, a);
      p.drawImage(camada, z * 0.7 + (z % 2 ? 0.8 : 0), z * 1.2);
    }
    p.drawImage(face, 0, 0);
    // fio de luz na quina quebrada
    p.save(); p.globalCompositeOperation = "source-atop"; p.translate(-x0, -y0); p.lineJoin = "round"; caminho(p, c.via); p.lineWidth = 3; p.strokeStyle = "rgb(8 14 28 / .55)"; p.stroke(); p.translate(1.3, 1.3); p.lineWidth = 1.4; p.strokeStyle = "rgb(255 255 255 / .6)"; p.stroke(); p.restore();
    const dx = c.s[0] - FOCO[0], dy = c.s[1] - FOCO[1], dist = Math.hypot(dx, dy) || 1, forca = 1 / (1 + dist / 260), longe = dist / 620;
    Object.assign(c, { img: pronto, x0, y0, l, a, mx: c.s[0] - x0, my: c.s[1] - y0, espera: longe * 0.2 + r() * 0.06,
      vx: dx / dist * (150 + 620 * forca * (0.5 + r())) + (r() - 0.5) * 130, vy: dy / dist * (90 + 330 * forca * r()) - 160 - 330 * r() * forca, giro: (r() - 0.5) * 7, tomba: (r() - 0.5) * 13, eixo: r() * 3.14,
      vz: n % 9 === 0 ? 1.2 + r() * 1.4 : (r() - 0.35) * 0.7, dist });
  }
  // fissuras, do ponto da mordida para fora
  const fissuras = CACOS.flatMap(c => c.via.map((a, i) => { const b = c.via[(i + 1) % c.via.length], x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2; return { a, b, d: Math.min(Math.hypot(x - FOCO[0] + 60, y - FOCO[1] + 50), Math.hypot(x - FOCO[0] - 60, y - FOCO[1] + 50)) }; }));

  // fumaça: 4 tufos feitos de bolhas macias
  const tufos = [0, 1, 2, 3].map(n => {
    const c = tela(160, 160), x = c.getContext("2d"), rr = dado(300 + n);
    for (let i = 0; i < 70; i++) { const an = rr() * 6.283, d = rr() ** 0.7 * 50, px = 80 + Math.cos(an) * d, py = 80 + Math.sin(an) * d, t = 8 + rr() * 22 * (1 - d / 75), v = 195 + (80 - py + 60) * 0.3 + rr() * 45, g = x.createRadialGradient(px, py, 0, px, py, t); g.addColorStop(0, `rgb(${v} ${v} ${Math.min(255, v + 8)} / .26)`); g.addColorStop(0.6, `rgb(${v} ${v} ${Math.min(255, v + 8)} / .11)`); g.addColorStop(1, `rgb(${v} ${v} ${v} / 0)`); x.fillStyle = g; x.fillRect(px - t, py - t, t * 2, t * 2); }
    x.globalCompositeOperation = "destination-in"; const g = x.createRadialGradient(80, 80, 20, 80, 80, 78); g.addColorStop(0, "#000"); g.addColorStop(1, "transparent"); x.fillStyle = g; x.fillRect(0, 0, 160, 160);
    return c;
  });
  // fumaça 2D, de touro bravo: um jato por narina, fino na saída, que abre num tufo com espirais
  const JATO = [[60, -14, 108, -30, 146, -58], [150, -96, 202, -108, 220, -74], [246, -104, 298, -74, 280, -34], [326, -30, 330, 22, 290, 28], [306, 68, 262, 92, 232, 64], [218, 98, 166, 92, 158, 54], [112, 32, 60, 14, 0, 7]];
  const ESPIRAIS = [[[220, -74], [204, -66, 198, -44, 214, -36], [226, -31, 234, -42, 226, -50]], [[280, -34], [260, -44, 238, -28, 246, -10], [252, 2, 268, -4, 264, -15]], [[290, 28], [272, 34, 252, 22, 258, 6]], [[232, 64], [216, 56, 210, 36, 226, 28], [238, 23, 244, 35, 236, 41]]];
  const VENTO = [[[30, -3], [90, -10], [176, -40], 3.4], [[46, 3], [110, 8], [196, 4], 3], [[60, 7], [104, 20], [160, 34], 2.6]];
  // poeira e lascas da quebra
  const poeira = Array.from({ length: 54 }, (_, i) => { const x = (r() - 0.5) * 900 * (i < 26 ? 0.45 : 1), y = PAL.y + (r() - 0.5) * 190; return { nasce: (i < 12 ? T.mordida + 0.02 : T.quebra + Math.abs(x) / 2600) + r() * 0.06, x, y, vx: x * 0.9 + (r() - 0.5) * 240, vy: (r() - 0.6) * 190, tam: 30 + r() * 50, img: tufos[i % 4], g0: r() * 6 }; });
  const lascas = Array.from({ length: 150 }, (_, i) => { const cedo = i < 46, x = (r() - 0.5) * (cedo ? 250 : 1000), y = PAL.y + (r() - 0.5) * 190, an = Math.atan2(y - PAL.y, x) + (r() - 0.5), v = 140 + r() * 620; return { nasce: cedo ? T.mordida + r() * 0.1 + (i % 3) * 0.14 : T.quebra + Math.abs(x) / 2600, x, y, vx: Math.cos(an) * v, vy: Math.sin(an) * v * 0.6 - 180 * r(), tam: 1.6 + r() ** 3 * 11, g: r() * 6, vg: (r() - 0.5) * 24, vira: r() * 6, vv: (r() - 0.5) * 20, cor: ["#e9e7e2", "#c9c6c0", "#8f8d8b", "#b3afa8"][i % 4], forma: Array.from({ length: 5 }, (_, n) => { const w = (n / 5) * 6.283, d = 0.45 + r() * 0.75; return [Math.cos(w) * d, Math.sin(w) * d * 0.7]; }) }; });

  // partes do tigre que passam na frente da palavra
  const px = caras[0].width / TIG.l;
  const recorta = (img, desenho) => { const c = tela(img.width, img.height), x = c.getContext("2d"); x.drawImage(img, 0, 0); x.globalCompositeOperation = "destination-in"; const m = tela(img.width, img.height), y = m.getContext("2d"); y.filter = `blur(${1 * px}px)`; y.setTransform(px, 0, 0, px, -TIG.x0 * px, -TIG.y0 * px); y.fillStyle = "#000"; desenho(y); x.drawImage(m, 0, 0); return c; };
  const [focinho2, focinho3] = [caras[2], caras[3]].map(img => recorta(img, c => { c.beginPath(); c.moveTo(160, 238); c.lineTo(204, 196); c.lineTo(270, 196); c.lineTo(314, 238); c.lineTo(312, 262); c.lineTo(298, 302); c.lineTo(176, 302); c.lineTo(162, 262); c.closePath(); c.fill(); }));
  const queixo = recorta(mandibula, c => { caminho(c, [[178, 366], [296, 366], [296, 391], [273, 393], [270, 424], [237, 436], [204, 424], [201, 393], [178, 391]]); c.fill(); });

  // sombra pronta: calcular a cada quadro pesa
  const sombra = tela(PAL.l / 2, PAL.a / 2 + 40), so = sombra.getContext("2d"); so.filter = "blur(9px)"; so.drawImage(palavra, 0, 14, PAL.l / 2, PAL.a / 2); so.filter = "none"; so.globalCompositeOperation = "source-in"; so.fillStyle = "rgb(0 5 18 / .7)"; so.fillRect(0, 0, sombra.width, sombra.height);
  let palT = -1;
  const pal = tela(PAL.l, PAL.a), pl = pal.getContext("2d");
  function palavraEm(t) { // palavra com brilho e fissuras
    const fase = t < 1.12 ? 0 : t < 1.72 ? t : t < T.mordida ? 2 : Math.min(t, T.mordida + 0.42); if (fase === palT) return; palT = fase; // só refaz quando muda
    pl.globalCompositeOperation = "source-over"; pl.clearRect(0, 0, PAL.l, PAL.a); pl.drawImage(palavra, 0, 0); pl.globalCompositeOperation = "source-atop";
    const b = (t - 1.12) / 0.6;
    if (b > 0 && b < 1) { const x = mix(-300, PAL.l + 300, suave(b)), g = pl.createLinearGradient(x - 130, 0, x + 130, 90); g.addColorStop(0, "rgb(255 255 255 / 0)"); g.addColorStop(0.5, "rgb(255 255 255 / .65)"); g.addColorStop(1, "rgb(255 255 255 / 0)"); pl.fillStyle = g; pl.fillRect(0, 0, PAL.l, PAL.a); }
    const m = t - T.mordida;
    if (m > 0) {
      const R = 120 + 760 * saida(m / 0.5) ** 1.6; pl.lineCap = "round";
      for (const [cor, w, d] of [["rgb(255 255 255 / .55)", 1.6, 1.6], ["rgb(6 10 20 / .9)", 2.6, 0]]) { pl.strokeStyle = cor; pl.lineWidth = w; pl.beginPath(); for (const f of fissuras) if (f.d < R) { pl.moveTo(f.a[0] + d, f.a[1] + d); pl.lineTo(f.b[0] + d, f.b[1] + d); } pl.stroke(); }
      for (const x of [FOCO[0] - 60, FOCO[0] + 60]) { const g = pl.createRadialGradient(x, FOCO[1] - 55, 4, x, FOCO[1] - 55, 80); g.addColorStop(0, "rgb(0 4 12 / .6)"); g.addColorStop(1, "rgb(0 4 12 / 0)"); pl.fillStyle = g; pl.fillRect(0, 0, PAL.l, PAL.a); }
    }
  }
  const desvio = t => -100 * (1 - suave((t - T.sobe - 0.1) / 0.8)); // a palavra entra no meio e desce um pouco quando o tigre aparece
  function palavraViva(t, e) {
    if (t > T.quebra) return;
    const s = PAL.esc;
    if (t < T.letras + 1) { // as letras batem uma a uma
      LETRAS.forEach(([a, b], i) => {
        const u = (t - T.letras - i * 0.1) / 0.24; if (u <= 0) return;
        const q = prende(u), z = u < 1 ? mix(2.3, 1, q * q) : 1 + 0.05 * Math.exp(-(u - 1) * 7) * Math.cos((u - 1) * 16), n = u < 1 ? 4 : 1, mx = (a + b) / 2;
        for (let c = n - 1; c >= 0; c--) { // rastro de velocidade
          const zc = u < 1 ? mix(2.3, 1, Math.max(0, q - c * 0.05) ** 2) : z;
          ctx.save(); ctx.globalAlpha = (u < 1 ? suave(q * 2) : 1) * (n === 1 ? 1 : c ? 0.22 : 0.8); ctx.translate((mx - PAL.l / 2) * s, PAL.y + desvio(t) + (1 - Math.min(1, q)) * -60); ctx.scale(s * zc, s * zc);
          if (n === 1) ctx.drawImage(sombra, a / 2, 0, (b - a) / 2, sombra.height, a - mx, -PAL.a / 2, b - a, sombra.height * 2);
          ctx.drawImage(palavra, a, 0, b - a, PAL.a, a - mx, -PAL.a / 2, b - a, PAL.a); ctx.restore();
        }
      });
      return;
    }
    palavraEm(t);
    const m = t - T.mordida, aperto = m > 0 ? Math.exp(-m * 12) * 0.05 : 0;
    ctx.save(); ctx.translate(0, PAL.y + desvio(t) + (m > 0 && e ? e.sac * 0.8 + 3 : 0)); if (m > 0 && e) ctx.rotate(e.rot * 0.9);
    ctx.scale(s * (1 + aperto), s * (1 - aperto)); ctx.drawImage(sombra, -PAL.l / 2, -PAL.a / 2, PAL.l, sombra.height * 2);
    ctx.drawImage(pal, -PAL.l / 2, -PAL.a / 2); ctx.restore();
  }
  function riscos(t) { // riscos de luz da entrada
    const u = t - T.letras; if (u < 0 || u > 1.3) return;
    for (let i = 0; i < 7; i++) { const d = u - i * 0.09; if (d < 0 || d > 0.6) continue; const x = mix(-900, 900, saida(d / 0.6)) * (i % 2 ? -1 : 1), y = PAL.y + desvio(t) + [-206, 206, -222, 220, -198, 235, -236][i], l = 360 + i * 40, g = ctx.createLinearGradient(x - l, 0, x + l, 0), a = Math.sin(prende(d / 0.6) * Math.PI) * 0.75; g.addColorStop(0, "rgb(160 200 255 / 0)"); g.addColorStop(0.5, `rgb(255 255 255 / ${a})`); g.addColorStop(1, "rgb(160 200 255 / 0)"); ctx.fillStyle = g; ctx.fillRect(x - l, y, l * 2, 2.4 - (i % 3) * 0.6); }
  }

  const naCabeca = (e, f) => { ctx.save(); ctx.translate(0, PAL.y + 14 + e.y); ctx.rotate(e.rot); ctx.scale(TIG.esc * e.esc * e.sx, TIG.esc * e.esc * e.sy); ctx.translate(-TIG.cx, -TIG.cy); f(); ctx.restore(); };
  const subida = o => TIG.ja * (1 - o) + 27 * (1 - suave(o / 0.5)); // fechada, o queixo encosta no focinho
  // a mandíbula foi feita aberta: fechar = comprimir a lateral e subir o queixo inteiro
  function mand(img, o) {
    const a0 = 262, a1 = 300 + TIG.ja, sobe = subida(o), pxm = img.width / TIG.l, faixa = (y0, y1, d0, d1) => ctx.drawImage(img, 0, (y0 - TIG.y0) * pxm, img.width, (y1 - y0) * pxm, TIG.x0, d0, TIG.l, d1 - d0);
    faixa(TIG.y0, a0, TIG.y0, a0 + 0.4); faixa(a0, a1, a0, a1 - sobe + 0.4); faixa(a1, TIG.y0 + TIG.a, a1 - sobe, TIG.y0 + TIG.a - sobe);
  }
  const poeCara = img => ctx.drawImage(img, TIG.x0, TIG.y0, TIG.l, TIG.ac);
  const gengiva = e => -18 * (0.15 + 0.75 * e.cara.raiva - 0.55); // as presas acompanham o beiço
  const poe = (img, dy = 0) => ctx.drawImage(img, TIG.x0, TIG.y0 + dy, TIG.l, TIG.a);
  const escondeP = (o, p = 0) => (-46 + 25 * p) * (1 - suave(o / 0.45)), escondeD = o => -subida(o) + 44 * (1 - suave(o / 0.45));
  function tigreTras(e) {
    naCabeca(e, () => {
      const g = ctx.createRadialGradient(237, mix(285, 335, e.o), 2, 237, mix(285, 335, e.o), 66); g.addColorStop(0, "#000a1c"); g.addColorStop(1, "#00142f"); ctx.fillStyle = g;
      ctx.beginPath(); ctx.ellipse(237, mix(284, 334, e.o), 72, 30 + 54 * e.o, 0, 0, 7); ctx.fill();
      ctx.globalAlpha = suave((e.o - 0.1) / 0.2); poe(lingua, escondeD(e.o)); poe(dentes, escondeD(e.o)); ctx.globalAlpha = 1; const lado = suave((e.o - 0.06) / 0.3); // fechada, some a lateral da mandíbula
      if (lado > 0) { ctx.globalAlpha = lado; mand(mandibula, e.o); ctx.globalAlpha = 1; }
      mand(queixo, e.o); poe(presas, escondeP(e.o, e.presa) + gengiva(e)); // depois da mordida as presas ficam à mostra
      const { a, b, m } = e.cara; if (m < 0.98) poeCara(caras[a]); if (m > 0.02) { ctx.globalAlpha = m; poeCara(caras[b]); ctx.globalAlpha = 1; }
    });
  }
  function tigreFrente(e) { naCabeca(e, () => { poe(dentes, escondeD(e.o)); mand(queixo, e.o); poe(presas, escondeP(e.o) + gengiva(e)); const { a, m } = e.cara, f = a < 2 ? 0 : m; if (f < 0.98) poeCara(focinho2); if (f > 0.02) { ctx.globalAlpha = f; poeCara(focinho3); ctx.globalAlpha = 1; } }); }

  function cacosEm(t) {
    if (t < T.quebra) return;
    for (const c of [...CACOS].sort((a, b) => a.vz - b.vz)) {
      const d = Math.max(0, t - T.quebra - c.espera), z = 1 + c.vz * Math.min(d, 1.4), x = (c.s[0] - PAL.l / 2) * PAL.esc + c.vx * d, y = PAL.y + (c.s[1] - PAL.a / 2) * PAL.esc + c.vy * d + 760 * d * d;
      if (y > alto + 260 || z < 0.1) continue;
      const vira = c.tomba * d, cs = Math.cos(vira);
      ctx.save(); ctx.globalAlpha = c.vz > 1 ? prende(1.6 - d * 1.3) : 1; ctx.translate(x, y); ctx.rotate(c.eixo); ctx.scale(1, Math.abs(cs) < 0.08 ? 0.08 : cs); ctx.rotate(c.giro * d - c.eixo); ctx.scale(PAL.esc * z, PAL.esc * z);
      ctx.drawImage(c.img, -c.mx, -c.my); ctx.restore();
    }
  }
  function particulas(t) {
    for (const p of poeira) { const d = t - p.nasce; if (d < 0 || d > 1.05) continue; const f = (1 - Math.exp(-d * 2.6)) / 2.6, s = p.tam * (1 + d * 2.2); ctx.save(); ctx.globalAlpha = prende(d / 0.07) * (1 - d / 1.05) ** 1.4 * 0.7; ctx.translate(p.x + p.vx * f, p.y + p.vy * f - 12 * d); ctx.rotate(p.g0 + d * 0.5); ctx.drawImage(p.img, -s, -s, s * 2, s * 2); ctx.restore(); }
    for (const l of lascas) { const d = t - l.nasce; if (d < 0 || d > 2) continue; const y = l.y + l.vy * d + 800 * d * d; if (y > alto + 30) continue; ctx.save(); ctx.translate(l.x + l.vx * d, y); ctx.rotate(l.g + l.vg * d); ctx.scale(l.tam, l.tam * Math.cos(l.vira + l.vv * d)); caminho(ctx, l.forma); ctx.fillStyle = l.cor; ctx.fill(); ctx.restore(); }
  }
  function fumacaEm(t) {
    let d = t - T.solta; if (d < 0 || d > 0.56) return;
    d = Math.floor(d * 24) / 24 + 0.02; // quadro a quadro, como desenho animado
    const o = tigreEm(T.solta + 0.06), q = TIG.esc / 2.5, s = TIG.esc * o.esc;
    const h = saida(d / 0.14), c = suave((d - 0.19) / 0.16), fim = prende((d - 0.27) / 0.25); if (fim >= 1) return;
    const rabo = 150 * c, X = x => (x < 150 ? rabo + x * (1 - rabo / 150) : x), fecha = 1 - c; // o rabo solta da narina
    const ex = (0.2 + 0.8 * h) * (1 + 0.16 * fim), ey = (0.3 + 0.7 * h) * (1 - fim ** 1.5) * (1 + 0.05 * Math.sin(d * 70));
    const forma = () => { ctx.beginPath(); ctx.moveTo(X(0), -7 * fecha); for (const [a, b, e, g, x, y] of JATO) ctx.bezierCurveTo(X(a), b, X(e), g, X(x), x ? y : y * fecha); ctx.closePath(); };
    const fita = ([a, b, e, w]) => { ctx.beginPath(); ctx.moveTo(X(a[0]), a[1]); ctx.quadraticCurveTo(X(b[0]), b[1] - w, X(e[0]), e[1]); ctx.quadraticCurveTo(X(b[0]), b[1] + w, X(a[0]), a[1]); ctx.fill(); };
    for (const m of [-1, 1]) {
      ctx.save(); ctx.translate(m * 20 * s, PAL.y + 14 + o.y + (239 - TIG.cy) * s * o.sy); ctx.scale(m * q, q); ctx.rotate(0.5); ctx.translate(60 * prende((d - 0.12) / 0.4), 0); ctx.scale(ex, ey); ctx.lineJoin = ctx.lineCap = "round";
      forma(); ctx.lineWidth = 11; ctx.strokeStyle = "#00142f"; ctx.stroke(); ctx.fillStyle = "#b4c6e4"; ctx.fill();
      ctx.save(); forma(); ctx.clip(); ctx.translate(-9, -15); forma(); ctx.fillStyle = "#fff"; ctx.fill(); ctx.restore();
      ctx.strokeStyle = "#00142f"; ctx.lineWidth = 5; for (const [p, ...cs] of ESPIRAIS) { ctx.beginPath(); ctx.moveTo(...p); for (const k2 of cs) ctx.bezierCurveTo(...k2); ctx.stroke(); }
      ctx.fillStyle = "#7f9bca"; for (const v of VENTO) fita(v);
      if (d < 0.3) { ctx.fillStyle = "#fff"; fita([[70, -52], [130, -84], [196, -134], 4 * (1 - fim)]); fita([[74, 48], [130, 78], [180, 124], 4 * (1 - fim)]); } // riscos de velocidade
      ctx.restore();
    }
  }
  function tremor(t) {
    let x = 0, y = 0; const bate = (d, a, q) => { if (d > 0 && d < 0.8) { const f = a * Math.exp(-d * q); x += Math.sin(d * 71) * f; y += Math.cos(d * 63) * f; } };
    for (let i = 0; i < 6; i++) bate(t - T.letras - i * 0.1 - 0.24, 6, 13);
    bate(t - T.mordida, 20, 8); bate(t - T.quebra, 24, 6);
    if (t > T.sobe - 0.15 && t < T.sobe + 1) { const f = 2.4 * Math.sin(prende((t - T.sobe + 0.15) / 1.15) * Math.PI); x += Math.sin(t * 83) * f; y += Math.cos(t * 97) * f; }
    return [x, y];
  }
  return {
    medir(m) { ({ k, W, H, parede } = m); alto = H / k / 2; TIG.alto = alto; TIG.esc = Math.min(alto / 144, W / k / 380); PAL.esc = Math.min(1.2, (W / k) * 0.985 / 1455); },
    quadro(t) {
      const [tx, ty] = tremor(t), e = tigreEm(t);
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.drawImage(parede, 0, 0);
      ctx.setTransform(k, 0, 0, k, W / 2 + tx * k, H / 2 + ty * k);
      riscos(t);
      if (e) tigreTras(e);
      palavraViva(t, e);
      if (e && e.frente && t < T.quebra) tigreFrente(e);
      cacosEm(t); particulas(t); fumacaEm(t);
    }
  };
}
