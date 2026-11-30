// Intro: a logo é desenhada (tigre e C juntos), TIGERS é escrito ao lado e a pata do tigre rasga a palavra.
// Qualquer clique, tecla ou rolagem pula. Para tirar: INTRO = false. Para testar um instante: ?intro=4.7 (segundos)
import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import TRACOS from "./logo-tracos.json";
import { FIM, IMAGENS, montaAbertura } from "./abertura.js";

const INTRO = true;
const ABERTURA = true; // o tigre que morde TIGERS, antes da intro (abertura.js). Para testar um instante dela: ?abertura=3.2
const RUGIDO = false; // true = o tigre é desenhado no centro, ruge e só depois o C aparece
const busca = new URLSearchParams(location.search);
const congelado = busca.has("intro") ? Number(busca.get("intro")) : null;
const congelaAb = busca.has("abertura") ? Number(busca.get("abertura")) : null;
export const TEM_INTRO = INTRO && !busca.has("ensaio");

// Tempos (segundos)
const T = RUGIDO ? { logo: 0.2, cheia: 1.45, rugido: 2.15, c: 3.85, palavra: 5.45, pata: 7.1, golpe: 8.3, fim: 10.4 } : { logo: 0.2, cheia: 1.9, rugido: 99, c: 99, palavra: 1.6, pata: 3.35, golpe: 4.6, fim: 6.9 };
const GOLPE = 0.25;

// Onde fica o C dentro da logo (512x512), para ele aparecer depois do tigre
const AREA_C = [
  [[359, 96], [359, 118], [332, 119], [328, 131], [342, 155], [359, 185], [362, 200], [358, 212], [362, 228], [362, 240], [462, 240], [462, 96]],
  [[158, 365], [168, 321], [186, 321], [196, 334], [237, 349], [262, 339], [272, 328], [289, 294], [300, 290], [306, 308], [312, 318], [365, 292], [462, 288], [462, 470], [150, 470]]
];
// 0 = boca fechada, 1 = rugido
function abreBoca(t) {
  const d = t - T.rugido;
  if (!RUGIDO || d < 0.22 || d > 1.8) return 0;
  if (d < 0.6) { const u = (d - 0.22) / 0.38; return suave(u) * (0.35 + 0.65 * u) ; } // abre devagar e estoura
  if (d < 1.35) return 0.95 + Math.sin(d * 47) * 0.035 + Math.sin(d * 31) * 0.015;
  return (1 - suave((d - 1.35) / 0.45)) * 0.95;
}

// Medidas do palco (o centro da tela é 0,0)
const LOGO = { x: -400, y: 0, r: 190 };
const PALAVRA = { x: 210, l: 740 };
const FUNDO = "#00142f";
const ESC_PATA = 0.86;
const PATA = { l: 820, a: 1400 };
// pontas das garras na imagem da pose 3 (medidas na renderização)
const PONTAS = [[139.3, 1299.8], [290.7, 1375.7], [456.8, 1380], [602.8, 1314.4]];
const ORIGEM = [372, 1340];

const prende = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const suave = t => { t = prende(t); return t * t * (3 - 2 * t); };
const saida = t => 1 - (1 - prende(t)) ** 3;
const graus = Math.PI / 180;
// números "aleatórios" sempre iguais
function dado(sem) { return () => { sem = (sem + 0x6d2b79f5) | 0; let t = Math.imul(sem ^ (sem >>> 15), 1 | sem); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ---------- movimento da pata ---------- */
const A = [300, -125], B = [420, -375], MEIO = [290, 20], C = [-35, 385];
function golpeEm(p) { // posição e giro ao longo do rasgo
  const q = 1 - p;
  return { x: q * q * B[0] + 2 * q * p * MEIO[0] + p * p * C[0], y: q * q * B[1] + 2 * q * p * MEIO[1] + p * p * C[1], rot: mix(14, 35, p) * graus };
}
function pataEm(t, alto) {
  const d = t - T.golpe;
  if (t < T.pata || d > 1.15) return null;
  if (d < -0.28) { // entra
    const u = saida((t - T.pata) / 0.8), resp = Math.sin((t - T.pata) * 5) * 4 * u;
    return { x: mix(640, A[0], u), y: mix(-alto - 120, A[1], u) + resp, rot: mix(4, 17, u) * graus, esc: 1.1, pose: 0, alt: 1 };
  }
  if (d < 0) { // arma o golpe: as garras saem
    const u = suave((d + 0.28) / 0.28);
    return { x: mix(A[0], B[0], u), y: mix(A[1], B[1], u), rot: mix(17, 14, u) * graus, esc: mix(1.1, 1.2, u), pose: u * 3, alt: 1 + u * 0.5 };
  }
  if (d < GOLPE) {
    const p = (d / GOLPE) ** 1.45;
    return { ...golpeEm(p), esc: mix(1.2, 1, prende(p / 0.16)), pose: 3, alt: 1.5 * (1 - prende(p / 0.16)), p };
  }
  // continua com o embalo, levanta e volta
  const u = saida((d - GOLPE) / 0.22), v = prende((d - GOLPE - 0.1) / 0.75), w = v * v * (1.6 - 0.6 * v);
  return { x: mix(C[0] - 60 * u, 560, w), y: mix(C[1] + 70 * u, -alto - 420, w), rot: mix(35 + 4 * u, 14, w) * graus, esc: 1 + 0.16 * suave(v * 2), pose: 3 - 2.5 * suave(v * 1.5), alt: suave(v * 2) * 1.4, p: 1 };
}

/* ---------- rasgos: seguem exatamente a ponta de cada garra ---------- */
const FAIXAS = [[0.13, 0.86], [0.04, 0.95], [0.05, 1], [0.12, 0.9]];
const LARGURAS = [19, 30, 31, 21];
const PTS = 90;
function fazRasgos() {
  return PONTAS.map(([px, py], j) => {
    const r = dado(40 + j), [a, b] = FAIXAS[j], pts = [];
    const ox = (px - ORIGEM[0]) * ESC_PATA, oy = (py - ORIGEM[1]) * ESC_PATA;
    let fe = 0, fd = 0;
    for (let i = 0; i <= PTS; i++) {
      const s = i / PTS, p = mix(a, b, s), g = golpeEm(p), c = Math.cos(g.rot), n = Math.sin(g.rot);
      fe = fe * 0.86 + (r() - 0.5) * 0.36; fd = fd * 0.86 + (r() - 0.5) * 0.36;
      const perfil = s ** 0.42 * (1 - s) ** 0.8 * 1.75, lasca = k => 1 + k + (r() < 0.06 ? r() * 0.3 : 0);
      pts.push({ s, p, x: g.x + ox * c - oy * n + (r() - 0.5) * 0.9, y: g.y + ox * n + oy * c, e: perfil * lasca(fe) * LARGURAS[j] * 0.5, d: perfil * lasca(fd) * LARGURAS[j] * 0.5, be: r(), bd: r() });
    }
    pts.forEach((q, i) => { // direção e normal
      const m = pts[Math.max(0, i - 2)], k = pts[Math.min(PTS, i + 2)], dx = k.x - m.x, dy = k.y - m.y, l = Math.hypot(dx, dy) || 1;
      q.tx = dx / l; q.ty = dy / l; q.nx = dy / l; q.ny = -dx / l; // normal aponta para a direita da tela
    });
    return pts;
  });
}
const RASGOS = fazRasgos();
// bordas do rasgo até o ponto p do golpe. abre = quanto a fenda já abriu; mais = folga extra
function bordas(pts, p, abre, mais, irregular) {
  const esq = [], dir = [];
  for (const q of pts) {
    if (q.p > p) break;
    const ponta = prende((p - q.p) / 0.07), k = abre * (p >= 1 ? 1 : ponta), m = mais * Math.min(1, q.e / 4);
    esq.push([q.x - q.nx * (q.e * k + (m + irregular * q.be ** 3) * k), q.y - q.ny * (q.e * k + (m + irregular * q.be ** 3) * k)]);
    dir.push([q.x + q.nx * (q.d * k + (m + irregular * q.bd ** 3) * k), q.y + q.ny * (q.d * k + (m + irregular * q.bd ** 3) * k)]);
  }
  return [esq, dir];
}
function linha(c, l, inicio = true) { l.forEach(([x, y], i) => (i || !inicio ? c.lineTo(x, y) : c.moveTo(x, y))); }
function poligono(c, [esq, dir]) { c.beginPath(); linha(c, esq); linha(c, [...dir].reverse(), false); c.closePath(); }

/* ---------- TIGERS escrito a pincel: o caminho da mão em cada letra ---------- */
const MAO = {
  T: [[[-0.1, 0.11], [1.1, 0.11]], [[0.5, 0], [0.5, 1.08]]],
  I: [[[0.5, -0.08], [0.5, 1.08]]],
  G: [[[0.86, 0.4], [0.84, 0.16], [0.5, 0.06], [0.17, 0.18], [0.14, 0.5], [0.17, 0.82], [0.48, 0.95], [0.82, 0.86], [0.86, 0.54], [0.5, 0.54]]],
  E: [[[0.22, -0.06], [0.22, 1.06]], [[0.1, 0.1], [1.08, 0.1]], [[0.2, 0.49], [1, 0.49]], [[0.1, 0.92], [1.08, 0.92]]],
  R: [[[0.2, -0.06], [0.2, 1.08]], [[0.15, 0.09], [0.6, 0.08], [0.85, 0.2], [0.84, 0.4], [0.6, 0.53], [0.2, 0.54]], [[0.6, 0.52], [0.82, 0.68], [0.86, 1.08]]],
  S: [[[0.88, 0.36], [0.82, 0.14], [0.5, 0.06], [0.18, 0.16], [0.18, 0.34], [0.5, 0.48], [0.82, 0.66], [0.84, 0.86], [0.5, 0.95], [0.18, 0.86], [0.13, 0.62]]]
};
function suaviza(pts) { // curva que passa pelos pontos
  if (pts.length < 3) return pts;
  const r = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i - 1] || pts[i], b = pts[i], c = pts[i + 1], d = pts[i + 2] || c;
    for (let k = 0; k < 8; k++) { const t = k / 8, f = q => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t); r.push([f(0), f(1)]); }
  }
  return [...r, pts.at(-1)];
}

const novaTela = (l, a) => Object.assign(document.createElement("canvas"), { width: Math.max(1, Math.ceil(l)), height: Math.max(1, Math.ceil(a)) });
const carrega = src => new Promise((ok, erro) => { const i = new Image(); i.onload = () => ok(i); i.onerror = erro; i.src = src; });

function monta(tela, [logo, rugido, ...poses]) {
  const ctx = tela.getContext("2d", { alpha: false });
  const [tracos, tracosC] = [TRACOS.tigre, TRACOS.c].map(l => l.map(([tipo, comp, d]) => ({ tipo, comp, via: new Path2D(d) })));
  // tigre e C misturados, para os dois serem desenhados ao mesmo tempo
  const juntos = [tracos, tracosC].flatMap(l => l.map((s, i) => [i / l.length, s])).sort((a, b) => a[0] - b[0]).map(p => p[1]);
  let W, H, k, alto, parede, letra, celulas, corte, mascara, borrao, fonte, topo, base;

  function medir() {
    const teto = (navigator.hardwareConcurrency || 4) <= 4 ? 1.5e6 : 2.6e6;
    const q = Math.min(devicePixelRatio || 1, 2, Math.sqrt(teto / (innerWidth * innerHeight)));
    W = tela.width = Math.round(innerWidth * q); H = tela.height = Math.round(innerHeight * q);
    k = Math.min(W / 1300, H / 720); alto = H / k / 2;

    // parede: luz de palco e textura
    parede = novaTela(W, H);
    const c = parede.getContext("2d");
    c.fillStyle = FUNDO; c.fillRect(0, 0, W, H);
    let g = c.createRadialGradient(W / 2, H * 0.44, 0, W / 2, H * 0.44, Math.max(W, H) * 0.62);
    g.addColorStop(0, "#0c3470"); g.addColorStop(0.5, "#05214d"); g.addColorStop(1, "#000b1f");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    const grao = novaTela(220, 220), gc = grao.getContext("2d"), r = dado(3);
    for (let i = 0; i < 5200; i++) { gc.fillStyle = r() > 0.5 ? `rgb(255 255 255 / ${r() * 0.035})` : `rgb(0 0 0 / ${r() * 0.1})`; gc.fillRect(r() * 220, r() * 220, 1 + r() * 1.6, 1 + r() * 1.6); }
    c.fillStyle = c.createPattern(grao, "repeat"); c.fillRect(0, 0, W, H);

    // palavra pronta, no estilo do C da logo: branco, vão marinho e contorno cinza
    letra = novaTela(W, H); corte = novaTela(W, H); mascara = novaTela(W, H); borrao = novaTela(W / 2, H / 2);
    const l = letra.getContext("2d");
    l.setTransform(k, 0, 0, k, W / 2, H / 2);
    l.font = '100px "Anton"'; l.letterSpacing = "8px";
    fonte = Math.min(330, (100 * PALAVRA.l) / l.measureText("TIGERS").width);
    l.font = `${fonte}px "Anton"`; l.letterSpacing = fonte * 0.08 + "px";
    const m = l.measureText("TIGERS");
    const asc = m.actualBoundingBoxAscent, desc = m.actualBoundingBoxDescent, ini = PALAVRA.x - m.width / 2;
    topo = -(asc + desc) / 2; base = topo + asc;
    let x = ini;
    celulas = [..."TIGERS"].map(n => { const w = l.measureText(n).width, o = { n, x, w: w - fonte * 0.08 }; x += w; return o; });
    l.textBaseline = "alphabetic"; l.lineJoin = "miter"; l.miterLimit = 3;
    l.lineWidth = 27; l.strokeStyle = "#a9a59d"; l.strokeText("TIGERS", ini, base);
    l.lineWidth = 15; l.strokeStyle = FUNDO; l.strokeText("TIGERS", ini, base);
    g = l.createLinearGradient(0, topo, 0, base);
    g.addColorStop(0, "#ffffff"); g.addColorStop(0.6, "#f7f6f1"); g.addColorStop(1, "#d9d9d6");
    l.fillStyle = g; l.fillText("TIGERS", ini, base);
  }

  // sombra macia da pata
  const sombra = novaTela(PATA.l / 5 + 60, PATA.a / 5 + 60), sc = sombra.getContext("2d");
  sc.filter = "blur(7px)"; sc.drawImage(poses[3], 30, 30, PATA.l / 5, PATA.a / 5);
  sc.filter = "none"; sc.globalCompositeOperation = "source-in"; sc.fillStyle = "#000613"; sc.fillRect(0, 0, 999, 999);
  const po = novaTela(64, 64), pc = po.getContext("2d"), pg = pc.createRadialGradient(32, 32, 0, 32, 32, 32);
  pg.addColorStop(0, "rgb(205 215 232 / .5)"); pg.addColorStop(1, "rgb(205 215 232 / 0)"); pc.fillStyle = pg; pc.fillRect(0, 0, 64, 64);

  // lascas e poeira que saem dos rasgos
  const r = dado(91), lascas = [];
  RASGOS.forEach((pts, j) => {
    for (let i = 0; i < 46; i++) {
      const q = pts[Math.floor(8 + r() * (PTS - 14))], naLetra = Math.abs(q.y) < 170, lado = r() < 0.5 ? -1 : 1, poeira = i > 33;
      if (poeira && i % 2 && j % 2) continue;
      const tam = poeira ? 30 + r() * 60 : (naLetra ? 2 + r() ** 3 * 17 : 1.5 + r() ** 2 * 5), v = poeira ? 60 + r() * 130 : 160 + r() * 620;
      lascas.push({ poeira, nasce: T.golpe + GOLPE * q.p ** (1 / 1.45), x: q.x, y: q.y, tam,
        vx: q.tx * v * 0.75 + q.nx * lado * r() * 260, vy: q.ty * v * 0.55 + q.ny * lado * r() * 200 - r() * 240,
        giro: r() * 6, vg: (r() - 0.5) * 22, vira: r() * 6, vv: (r() - 0.5) * 18, cor: naLetra && r() < 0.8 ? ["#f4f3ee", "#dcdad4", "#a9a59d"][Math.floor(r() * 3)] : ["#0b2d63", "#0a2148", "#274a80"][Math.floor(r() * 3)],
        forma: Array.from({ length: 5 }, (_, n) => { const a = (n / 5) * 6.283, m = 0.45 + r() * 0.75; return [Math.cos(a) * m, Math.sin(a) * m * 0.6]; }) });
    }
  });

  // logo sem o C (o C aparece depois)
  const semC = novaTela(512, 512), sm = semC.getContext("2d");
  sm.drawImage(logo, 0, 0, 512, 512); sm.fillStyle = FUNDO; sm.globalCompositeOperation = "source-atop";
  for (const [x, y, r2] of [[361, 183, 6], [356.5, 181, 4.5], [197, 337, 8], [193, 322, 7]]) { sm.beginPath(); sm.arc(x, y, r2, 0, 7); sm.fill(); }
  const viaC = new Path2D(AREA_C.map(p => "M" + p.map(q => q.join(" ")).join("L") + "Z").join("")); sm.fill(viaC);

  function risca(lista, u, dur) { // desenha os traços como se fosse à mão
    lista.forEach((s, i) => {
      const p = suave((u - (i / lista.length) * dur * 0.5 - (s.tipo ? 0.12 : 0)) / (0.3 + Math.min(1, s.comp / 1100) * dur * 0.5));
      if (p <= 0) return;
      ctx.strokeStyle = s.tipo ? "rgb(169 165 157 / .75)" : "#ffffff"; ctx.lineWidth = s.tipo ? 1.4 : 2.3;
      ctx.setLineDash(p < 1 ? [s.comp * p, s.comp * 2] : []); ctx.stroke(s.via);
    });
    ctx.setLineDash([]);
  }
  function desenhaLogo(t) {
    const u = t - T.logo;
    if (u < 0) return;
    const cheia = suave((t - T.cheia) / 0.55), o = abreBoca(t), r1 = t - T.rugido;
    const lado = RUGIDO ? suave((t - T.c - 1.05) / 0.75) : 1, lx = mix(0, LOGO.x, lado), lg = mix(1.6, 1, lado); // grande no centro e depois vai para o lado
    const folego = RUGIDO && r1 > 0 && r1 < 0.45 ? Math.sin((r1 / 0.45) * Math.PI) * 0.04 : 0, zoom = lg * (1 + o * 0.1 - folego);
    ctx.save();
    ctx.translate(lx + Math.sin(t * 71) * 2.6 * o, LOGO.y - folego * 420 + (9 + Math.cos(t * 83) * 2.2) * o); ctx.rotate(Math.sin(t * 9) * 0.02 * o);
    ctx.scale((LOGO.r / 256) * zoom, (LOGO.r / 256) * zoom); ctx.translate(-256, -256);
    if (cheia > 0) {
      ctx.globalAlpha = cheia; ctx.shadowColor = "rgb(0 6 20 / .6)"; ctx.shadowBlur = 34 * k; ctx.shadowOffsetY = 14 * k;
      const pronto = !RUGIDO || t > T.c + 1.15;
      ctx.drawImage(pronto ? logo : semC, 0, 0, 512, 512); ctx.shadowColor = "transparent";
      if (o > 0.004) { // o rugido: 12 quadros da própria logo (ver rugir.js nas ferramentas)
        const m = Math.round(Math.min(o, 1) * 11);
        ctx.drawImage(rugido, (m % 4) * 480, (m >> 2) * 594, 480, 594, 66, 30, 320, 396);
      }
      if (!pronto && t > T.c) { // agora o C
        ctx.lineCap = ctx.lineJoin = "round"; const tinta = suave((t - T.c - 0.65) / 0.45);
        ctx.globalAlpha = 1 - tinta; risca(tracosC, t - T.c, 0.7);
        ctx.globalAlpha = tinta; ctx.save(); ctx.clip(viaC); ctx.drawImage(logo, 0, 0, 512, 512); ctx.restore();
      }
    }
    if (cheia < 1) {
      ctx.globalAlpha = 1 - cheia; ctx.lineCap = ctx.lineJoin = "round";
      const aro = suave(u / 0.8);
      ctx.strokeStyle = "#dfe8f5"; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.arc(256, 256, 253, -1.9, -1.9 + aro * 6.2832); ctx.stroke();
      if (u > 0.12) RUGIDO ? risca(tracos, u - 0.12, 1) : risca(juntos, u - 0.12, 1.3);
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }
  // palavra até o instante t, já cortada, na tela "corte"
  function palavraEm(t) {
    const c = corte.getContext("2d");
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = "source-over"; c.clearRect(0, 0, W, H);
    const u = t - T.palavra;
    if (u < 0) return false;
    const total = 1.7;
    if (u < total + 0.2) { // escrevendo
      const mc = mascara.getContext("2d"), cerdas = 19;
      mc.setTransform(1, 0, 0, 1, 0, 0); mc.clearRect(0, 0, W, H); mc.setTransform(k, 0, 0, k, W / 2, H / 2);
      mc.lineCap = "round"; mc.lineJoin = "round"; mc.strokeStyle = "#000";
      const h = base - topo, rr = dado(12);
      celulas.forEach((cel, i) => {
        const tl = (u - (i / 6) * (total - 0.44)) / 0.42, nt = MAO[cel.n].length, pincel = Math.max(cel.n === "I" ? cel.w * 1.5 : cel.w * 0.56, 62);
        if (tl <= 0) return;
        mc.save(); mc.beginPath(); mc.rect(cel.x - 18, topo - 40, cel.w + 36, h + 80); mc.clip();
        MAO[cel.n].forEach((v, n) => {
          const via = suaviza(v).map(([a, b]) => [cel.x + a * cel.w, topo + b * h]);
          for (let z = 0; z < cerdas; z++) {
            const atraso = rr() * 0.24, fase = rr() * 9, onda = 1 + rr() * 3, p = prende((tl * nt - n - atraso) / (1 - 0.24)), o = (z / (cerdas - 1) - 0.5) * pincel, lw = (pincel / cerdas) * (2.3 + rr() * 1.5);
            if (p <= 0) continue;
            mc.lineWidth = lw; mc.beginPath();
            const ate = suave(p) * (via.length - 1), cheio = Math.floor(ate);
            for (let q = 0; q <= Math.min(cheio + 1, via.length - 1); q++) {
              const a = via[Math.max(0, q - 1)], b = via[Math.min(via.length - 1, q + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
              let [x, y] = via[q]; const o2 = o + Math.sin(q * 0.8 + fase) * onda;
              if (q === cheio + 1) { const f = ate - cheio; x = mix(via[cheio][0], x, f); y = mix(via[cheio][1], y, f); }
              q ? mc.lineTo(x + nx * o2, y + ny * o2) : mc.moveTo(x + nx * o2, y + ny * o2);
            }
            mc.stroke();
          }
        });
        const resto = suave((tl - 0.9) / 0.3); // completa os cantos da letra
        if (resto > 0) { mc.globalAlpha = resto; mc.fillRect(cel.x - 18, topo - 40, cel.w + 36, h + 80); mc.globalAlpha = 1; }
        mc.restore();
      });
      c.drawImage(mascara, 0, 0); c.globalCompositeOperation = "source-in"; c.drawImage(letra, 0, 0); c.globalCompositeOperation = "source-over";
      return true;
    }
    const d = t - T.golpe, p = d < 0 ? 0 : prende(d / GOLPE) ** 1.45;
    if (p <= 0) { c.drawImage(letra, 0, 0); return true; }
    // cada pedaço entre os rasgos se solta um pouco
    const m = Math.max(0, d - 0.2), mola = prende((d - 0.2) / 0.05) * (1 - Math.exp(-m * 11) * Math.cos(m * 34) * 0.75);
    if (!mola) c.drawImage(letra, 0, 0);
    else for (let i = 0; i <= 4; i++) {
      c.save(); c.setTransform(k, 0, 0, k, W / 2, H / 2); c.beginPath();
      const lado = j => { const g = RASGOS[j], a = g[0], z = g[PTS]; return [[a.x - a.tx * 900, a.y - a.ty * 900], ...g.filter((_, n) => n % 3 === 0).map(q => [q.x, q.y]), [z.x + z.tx * 900, z.y + z.ty * 900]]; };
      linha(c, i ? lado(i - 1) : [[-3000, -2000], [-3000, 2000]]);
      linha(c, (i < 4 ? lado(i) : [[3000, -2000], [3000, 2000]]).reverse(), false);
      c.closePath(); c.clip();
      const z = (i - 2) * 4.5 * mola;
      c.setTransform(1, 0, 0, 1, z * 0.9 * k, (z * 0.5 + Math.abs(i - 2) * 1.5 * mola) * k); c.drawImage(letra, 0, 0);
      c.restore();
    }
    c.setTransform(k, 0, 0, k, W / 2, H / 2); c.globalCompositeOperation = "destination-out"; c.fillStyle = "#000";
    for (const pts of RASGOS) { poligono(c, bordas(pts, p, 1, 2.5, 12)); c.fill(); }
    c.globalCompositeOperation = "source-over";
    return true;
  }

  function desenhaRasgos(t) {
    const d = t - T.golpe;
    if (d < 0) return;
    const p = prende(d / GOLPE) ** 1.45;
    ctx.lineJoin = "round"; ctx.lineCap = "round";
    for (const pts of RASGOS) {
      const b = bordas(pts, p, 1, 0, 2), [esq, dir] = b;
      if (esq.length < 4) continue;
      // relevo em volta: reboco levantado
      poligono(ctx, bordas(pts, p, 1, 5, 9)); ctx.fillStyle = "rgb(2 10 28 / .5)"; ctx.fill();
      ctx.save(); ctx.translate(-1.6, -1.4); poligono(ctx, bordas(pts, p, 1, 1.4, 4)); ctx.fillStyle = "rgb(120 152 204 / .34)"; ctx.fill(); ctx.restore();
      // fundo da fenda: escuro do lado da luz, claro do outro
      poligono(ctx, b); ctx.save(); ctx.clip();
      ctx.fillStyle = "#00040c"; ctx.fill();
      for (const [w, cor] of [[16, "rgb(14 40 84 / .5)"], [9, "rgb(38 76 136 / .45)"], [4, "rgb(86 126 188 / .4)"], [1.4, "rgb(196 216 246 / .5)"]]) { ctx.beginPath(); linha(ctx, dir); ctx.lineWidth = w; ctx.strokeStyle = cor; ctx.stroke(); }
      // fiapos dentro da fenda
      ctx.lineWidth = 0.9; ctx.strokeStyle = "rgb(150 180 225 / .22)"; ctx.beginPath();
      pts.forEach((q, n) => { if (n % 5 || q.p > p) return; const f = (q.be - 0.5) * 1.2; ctx.moveTo(q.x + q.nx * q.d * f, q.y + q.ny * q.d * f); ctx.lineTo(q.x + q.nx * q.d * f * 0.8 + q.tx * 26, q.y + q.ny * q.d * f * 0.8 + q.ty * 26); });
      ctx.stroke(); ctx.restore();
   }
  }

  function desenhaPalavra(t) {
    if (!palavraEm(t)) return;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, tremor[0] * k, tremor[1] * k);
    // espessura e sombra na parede
    ctx.shadowColor = "rgb(0 5 18 / .75)"; ctx.shadowBlur = 16 * k; ctx.shadowOffsetX = 5 * k; ctx.shadowOffsetY = 9 * k; ctx.drawImage(corte, 0, 0);
    if (t > T.golpe) { ctx.shadowColor = "#6f6c69"; ctx.shadowBlur = 0; ctx.shadowOffsetX = 1.6 * k; ctx.shadowOffsetY = 2.4 * k; ctx.drawImage(corte, 0, 0); }
    ctx.restore();
  }

  function desenhaLascas(t) {
    for (const l of lascas) {
      const d = t - l.nasce; if (d < 0 || d > 2.4) continue;
      const atrito = (1 - Math.exp(-d * (l.poeira ? 3.2 : 1.1))) / (l.poeira ? 3.2 : 1.1), x = l.x + l.vx * atrito, y = l.y + l.vy * atrito + (l.poeira ? -10 * d : 780 * d * d);
      if (l.poeira) { const a = prende(d / 0.08) * (1 - prende(d / 1.3)), s = l.tam * (1 + d * 1.7); ctx.globalAlpha = a * 0.3; ctx.drawImage(po, x - s, y - s, s * 2, s * 2); ctx.globalAlpha = 1; continue; }
      if (y > alto + 40) continue;
      ctx.save(); ctx.translate(x, y); ctx.rotate(l.giro + l.vg * d); ctx.scale(l.tam, l.tam * Math.cos(l.vira + l.vv * d));
      ctx.beginPath(); linha(ctx, l.forma); ctx.closePath(); ctx.fillStyle = l.cor; ctx.fill(); ctx.restore();
    }
  }

  function carimbaPata(c, e, forca, borrada) {
    c.save(); c.translate(e.x, e.y); c.rotate(e.rot); c.scale(e.esc * ESC_PATA, e.esc * ESC_PATA); c.translate(-ORIGEM[0], -ORIGEM[1]);
    // borrada: uma pose só, senão as cópias somadas estouram no branco
    const ps = prende(borrada ? Math.round(e.pose) : e.pose, 0, 3), n = Math.floor(ps), f = ps - n;
    c.globalAlpha = forca; c.drawImage(poses[n], 0, 0, PATA.l, PATA.a);
    if (f > 0.01) { c.globalAlpha = forca * f; c.drawImage(poses[n + 1], 0, 0, PATA.l, PATA.a); }
    c.restore();
  }
  function desenhaPata(t, dt) {
    const e = pataEm(t, alto);
    if (!e) return;
    // sombra: quanto mais alta a pata, mais longe e mais fraca
    ctx.save(); ctx.translate(e.x + 26 + e.alt * 46, e.y + 34 + e.alt * 62); ctx.rotate(e.rot); ctx.scale(e.esc * ESC_PATA, e.esc * ESC_PATA); ctx.translate(-ORIGEM[0], -ORIGEM[1]);
    ctx.globalAlpha = 0.62 - e.alt * 0.16; ctx.drawImage(sombra, -150, -150, sombra.width * 5, sombra.height * 5); ctx.restore();
    const antes = pataEm(t - Math.min(dt, 0.034) * 0.6, alto) || e, passo = Math.hypot(e.x - antes.x, e.y - antes.y);
    if (passo < 9) return carimbaPata(ctx, e, 1);
    // borrão de movimento, como o de uma câmera
    const n = Math.min(9, Math.max(3, Math.ceil(passo / 12))), c = borrao.getContext("2d");
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = "source-over"; c.clearRect(0, 0, W, H);
    c.setTransform(k / 2, 0, 0, k / 2, W / 4, H / 4); c.globalCompositeOperation = "lighter";
    for (let i = 0; i < n; i++) carimbaPata(c, pataEm(t - Math.min(dt, 0.034) * 0.6 * (i / (n - 1)), alto) || e, 1 / n, true);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(borrao, 0, 0, W, H); ctx.restore();
  }

  let tremor = [0, 0];
  function quadro(t, dt) {
    const d = t - T.golpe - 0.06;
    const o = abreBoca(t); // o rugido faz a tela vibrar
    tremor = [Math.sin(t * 91) * 3.2 * o, Math.cos(t * 77) * 3.2 * o];
    if (d > 0 && d < 0.7) { const a = 13 * Math.exp(-d * 8); tremor = [-Math.cos(d * 62) * a * 0.6, Math.cos(d * 55) * a]; }
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.drawImage(parede, 0, 0);
    ctx.setTransform(k, 0, 0, k, W / 2 + tremor[0] * k, H / 2 + tremor[1] * k);
    desenhaLogo(t); desenhaRasgos(t); desenhaPalavra(t); desenhaLascas(t); desenhaPata(t, dt);
  }
  medir();
  return { quadro, medir, ctx, palco: () => ({ k, W, H, parede }) };
}

export function Intro({ acabar }) {
  const ref = useRef(null);
  useEffect(() => {
    let id, vivo = true, peca, abre;
    document.body.style.overflow = "hidden";
    const fim = () => { if (vivo) { vivo = false; acabar(); } };
    const pular = e => { if (congelado === null && congelaAb === null && !["Shift", "Control", "Alt", "Meta", "F11", "F12", "F5"].includes(e.key)) fim(); };
    const mudou = () => { peca?.medir(); abre?.medir(peca.palco()); };
    const eventos = ["pointerdown", "keydown", "wheel", "touchmove"];
    eventos.forEach(n => addEventListener(n, pular, { passive: true }));
    addEventListener("resize", mudou);
    const limite = setTimeout(() => { if (!peca) fim(); }, 6000); // imagens não vieram: abre o site
    Promise.all([
      Promise.all(["logo-tigers.png", RUGIDO && "rugido.webp", "pata-0.webp", "pata-1.webp", "pata-2.webp", "pata-3.webp"].map(n => n && carrega("assets/" + n))),
      document.fonts.load('100px "Anton"', "TIGERS"),
      // se a abertura não carregar, a intro começa direto
      ABERTURA && congelado === null ? Promise.all(IMAGENS.map(n => carrega("assets/" + n))).catch(() => null) : null
    ]).then(([imagens, , daAbertura]) => {
      if (!vivo) return;
      peca = monta(ref.current, imagens);
      if (congelado !== null) return peca.quadro(congelado, 0.016);
      if (daAbertura) { abre = montaAbertura(peca.ctx, daAbertura); abre.medir(peca.palco()); }
      if (congelaAb !== null && abre) return abre.quadro(congelaAb);
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) { peca.quadro(T.fim, 0); return setTimeout(fim, 1500); }
      let t = abre ? -FIM : 0, antes = 0; // tempo negativo = abertura
      id = requestAnimationFrame(function passo(agora) {
        // em PC lento o tempo anda devagar em vez de pular o golpe
        const dt = antes ? Math.min((agora - antes) / 1000, 0.05) : 0.016;
        antes = agora; t += dt;
        if (t < 0) abre.quadro(t + FIM); else peca.quadro(t, dt);
        if (t > T.fim) return fim();
        if (vivo) id = requestAnimationFrame(passo);
      });
    }).catch(fim);
    return () => {
      vivo = false; cancelAnimationFrame(id); clearTimeout(limite); document.body.style.overflow = "";
      eventos.forEach(n => removeEventListener(n, pular)); removeEventListener("resize", mudou);
    };
  }, []);
  return (
    <motion.div role="img" aria-label="31CTI Tigers" className="fixed inset-0 z-60 bg-[#00142f]" exit={{ opacity: 0, scale: 1.08 }} transition={{ duration: 0.7, ease: "easeInOut" }}>
      <canvas ref={ref} className="size-full" />
    </motion.div>
  );
}
