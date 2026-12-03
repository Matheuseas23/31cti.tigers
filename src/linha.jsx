// Linha do tempo: abre quando ele roda o git log. Cada projeto numa janela com o site ao vivo.
// Só os que têm rolagem (rola: true no dados.js) aceitam interação: clicar no card liga, clicar fora ou Esc desliga.
import { Fragment, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { Botao, mola } from "./pecas.jsx";

const ANOS = [[2024, "1º ano"], [2025, "2º ano"], [2026, "3º ano"]];
const TELA = [1280, 800]; // o site é aberto como numa tela de computador e reduzido
// No celular, girar em 3D um card com site ao vivo dentro deixava pedaços pretos (bug de desenho do Android, 03/12).
// Lá os cards só deslizam e crescem, sem giro. PC e telão continuam com o 3D.
const CELULAR = typeof matchMedia !== "undefined" && matchMedia("(max-width: 1023px)").matches;

/* O site de verdade, só montado perto da tela (poupa memória). Sem internet, fica a foto. */
function SiteAoVivo({ p, raiz, ativo, margem = "250px 0px" }) {
  const caixa = useRef(null);
  const perto = useInView(caixa, { root: raiz, margin: margem });
  const [escala, setEscala] = useState(0.4);
  const [rede, setRede] = useState(false);
  const [pronto, setPronto] = useState(false);
  useEffect(() => {
    const o = new ResizeObserver(([e]) => setEscala(e.contentRect.width / TELA[0]));
    o.observe(caixa.current);
    return () => o.disconnect();
  }, []);
  useEffect(() => {
    if (p.soFoto) return;
    if (!perto) { setRede(false); setPronto(false); return; }
    let vivo = true;
    fetch(p.url, { mode: "no-cors", referrerPolicy: "no-referrer" }).then(() => vivo && setRede(true)).catch(() => {});
    return () => { vivo = false; };
  }, [perto, p.url]);
  return (
    <div ref={caixa} className="relative aspect-[8/5] overflow-hidden rounded-b-2xl bg-noite">
      {p.foto
        ? <img src={`assets/linha/${p.foto}.webp`} alt={`Tela do projeto ${p.nome}`} className="absolute inset-0 size-full object-cover object-top" />
        : <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-linear-to-br from-[#0a3f9c] to-noite px-4 text-center font-titulo text-[1.6rem] leading-tight uppercase">{p.nome}</span>}
      {rede && (
        <iframe
          src={p.url} title={`${p.nome} ao vivo`} tabIndex={ativo ? 0 : -1} sandbox="allow-scripts allow-same-origin" referrerPolicy="no-referrer"
          onLoad={() => setTimeout(() => setPronto(true), 500)}
          style={{ width: TELA[0], height: TELA[1], transform: `scale(${escala})`, pointerEvents: ativo ? "auto" : "none" }}
          className={`absolute top-0 left-0 origin-top-left border-0 bg-white transition-opacity duration-500 ${pronto ? "opacity-100" : "opacity-0"}`}
        />
      )}
      {pronto && (
        <span className="pointer-events-none absolute right-3 bottom-3 flex items-center gap-2 rounded-full bg-black/75 px-3 py-1 text-sm font-bold text-white">
          <motion.i className="size-2.5 rounded-full bg-[#ff4b4b]" animate={{ opacity: [1, 0.2] }} transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }} />
          ao vivo
        </span>
      )}
    </div>
  );
}

/* Coroa do primeiro projeto: cai em cima do card, quica e fica brilhando */
function Coroa({ chegou }) {
  const parado = useReducedMotion();
  return (
    <motion.span aria-hidden="true" className="pointer-events-none absolute -top-[4.6rem] left-1/2 z-10 -ml-16 block w-32 origin-bottom drop-shadow-[0_0_22px_rgb(255_200_80/.75)]"
      initial={{ y: -220, rotate: -35, opacity: 0 }} animate={chegou ? { y: 0, rotate: -6, opacity: 1 } : {}} transition={{ type: "spring", stiffness: 190, damping: 11, delay: 0.15 }}>
      <motion.svg viewBox="0 0 128 84" className="block h-auto w-full overflow-visible" animate={parado ? {} : { rotate: [-2, 2, -2], y: [0, -3, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}>
        <defs>
          <linearGradient id="ouro-coroa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff1b8" /><stop offset=".38" stopColor="#f7c548" /><stop offset=".72" stopColor="#d98f1c" /><stop offset="1" stopColor="#a8650c" /></linearGradient>
          <linearGradient id="faixa-coroa" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b06d10" /><stop offset=".3" stopColor="#ffdf7e" /><stop offset=".55" stopColor="#e09a24" /><stop offset=".8" stopColor="#ffd76a" /><stop offset="1" stopColor="#a8650c" /></linearGradient>
          <clipPath id="corte-coroa"><path d="M12 66 5 24l27 19L48 8l16 31L80 8l16 35 27-19-7 42z" /></clipPath>
        </defs>
        <path d="M12 66 5 24l27 19L48 8l16 31L80 8l16 35 27-19-7 42z" fill="url(#ouro-coroa)" stroke="#6b3f06" strokeWidth="3" strokeLinejoin="round" />
        <path d="M64 39 48 8 32 43l16 23h16zM96 43 80 8 70 28l10 38h22z" fill="#fff" opacity=".16" />
        {!parado && <g clipPath="url(#corte-coroa)"><motion.rect y="0" width="18" height="84" fill="#fff" opacity=".75" style={{ skewX: -20 }} initial={{ x: -40 }} animate={{ x: 170 }} transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 2 }} /></g>}
        <rect x="10" y="62" width="108" height="16" rx="6" fill="url(#faixa-coroa)" stroke="#6b3f06" strokeWidth="3" />
        {[[5, 22], [48, 7], [80, 7], [123, 22]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill="#ffe9a3" stroke="#6b3f06" strokeWidth="2.5" />)}
        {[[34, "#4b87d5"], [64, "#053886"], [94, "#4b87d5"]].map(([x, c]) => <g key={x}><path d={`M${x} 63.5l7 6.5-7 6.5-7-6.5z`} fill={c} stroke="#fff3c4" strokeWidth="1.5" /><path d={`M${x} 63.5l7 6.5h-14z`} fill="#fff" opacity=".4" /></g>)}
      </motion.svg>
    </motion.span>
  );
}

function Projeto({ p, i, raiz, ativo, ativar }) {
  const ref = useRef(null);
  const parado = useReducedMotion();
  const lado = i % 2 ? 1 : -1; // par à esquerda, ímpar à direita
  const { scrollYProgress } = useScroll({ target: ref, container: raiz, offset: ["start end", "end start"] });
  const s = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  const giro = useTransform(s, [0, 0.38, 0.62, 1], parado || CELULAR ? [0, 0, 0, 0] : [lado * -26, 0, 0, lado * 12]);
  const tomba = useTransform(s, [0, 0.38, 0.62, 1], parado || CELULAR ? [0, 0, 0, 0] : [16, 0, 0, -10]);
  const x = useTransform(s, [0, 0.38], parado ? [0, 0] : [lado * 120, 0]);
  const escala = useTransform(s, [0, 0.4, 0.6, 1], parado ? [1, 1, 1, 1] : [0.8, 1, 1, 0.9]);
  const textoX = useTransform(s, [0, 0.42], parado ? [0, 0] : [lado * -90, 0]);
  const brilho = useTransform(s, [0.05, 0.35, 0.75, 1], parado ? [1, 1, 1, 1] : [0, 1, 1, 0.35]);
  const chegou = useInView(ref, { root: raiz, once: true, margin: "-35% 0px -35% 0px" });
  const Moldura = p.rola ? motion.button : motion.div;
  return (
    <li ref={ref} className="relative grid items-center gap-6 pl-12 lg:grid-cols-2 lg:gap-28 lg:pl-0" style={CELULAR ? undefined : { perspective: 1400 }}>
      {/* o ponto do commit */}
      <span aria-hidden="true" className="absolute top-6 left-4 z-10 -translate-x-1/2 lg:top-1/2 lg:left-1/2 lg:-translate-y-1/2">
        <motion.i className="block size-6 rounded-full border-4 border-black bg-ouro" initial={{ scale: 0 }} animate={{ scale: chegou ? 1 : 0.5, backgroundColor: chegou ? "#e8a13c" : "#4b87d5" }} transition={{ type: "spring", stiffness: 320, damping: 12 }} />
        {chegou && <motion.i className="absolute inset-0 rounded-full border-3 border-ouro" initial={{ scale: 1, opacity: 1 }} animate={{ scale: 3.6, opacity: 0 }} transition={{ duration: 0.9 }} />}
      </span>
      <motion.div style={{ x, rotateY: giro, rotateX: tomba, scale: escala, opacity: brilho }} className={`relative min-w-0 will-change-transform ${lado > 0 ? "lg:order-2" : ""}`}>
        {p.coroa && <Coroa chegou={chegou} />}
        <Moldura
          {...(p.rola ? { type: "button", onClick: e => { e.stopPropagation(); ativar(i); }, "aria-pressed": ativo, "aria-label": `${ativo ? "Rolando" : "Rolar"} o site ${p.nome}` } : {})}
          animate={{ boxShadow: p.coroa ? "0 0 0 4px #f0b442, 0 0 80px rgb(240 180 66 / .5)" : ativo ? "0 0 0 4px #e8a13c, 0 0 70px rgb(232 161 60 / .55)" : "0 0 0 1px rgb(255 255 255 / .22), 0 26px 70px rgb(0 0 0 / .65)" }}
          whileHover={p.rola && !ativo ? { y: -8 } : undefined} transition={mola}
          className="block w-full overflow-hidden rounded-2xl bg-noite text-left"
        >
          <span className="flex items-center gap-2 bg-linear-to-b from-[#16386f] to-[#0b2450] px-4 py-2.5">
            <i className="size-3 rounded-full bg-[#ff5f57]" /><i className="size-3 rounded-full bg-[#febc2e]" /><i className="size-3 rounded-full bg-[#28c840]" />
            <b className="min-w-0 flex-1 truncate pl-2">{p.nome}</b>
            {p.rola && <span className={`rounded-full px-3 text-sm font-bold whitespace-nowrap ${ativo ? "bg-ouro text-noite" : "bg-white/15"}`}>{ativo ? "Clique fora para soltar" : "Clique para rolar"}</span>}
          </span>
          <SiteAoVivo p={p} raiz={raiz} ativo={ativo} />
        </Moldura>
      </motion.div>
      <motion.div style={{ x: textoX, opacity: brilho }} className={`min-w-0 font-mono ${lado > 0 ? "lg:order-1 lg:text-right" : ""}`}>
        <p className="text-ouro">commit {p.hash}</p>
        <h3 className="font-titulo text-[clamp(2rem,4vw,3.6rem)] leading-tight uppercase">{p.nome}</h3>
        <p className="text-white/80">{p.data}</p>
        <p className="mt-2 wrap-anywhere">“{p.commit}”</p>
        {p.coroa && <p className="mt-3 inline-block rounded-2xl bg-ouro px-4 py-1 font-sans font-bold text-noite">{p.coroa}</p>}
        {p.primeiro && <p className="mt-3 inline-block rounded-full bg-ouro px-4 py-1 font-sans font-bold text-noite">1º commit: {p.primeiro}</p>}
      </motion.div>
    </li>
  );
}

/* Murais (Edutec e TCC): vários sites da sala juntos, atravessados pela linha do tempo */
function CardMural({ p, i, chave, sozinho, raiz, ativo, ativar }) {
  const ref = useRef(null);
  const parado = useReducedMotion();
  const Moldura = p.rola ? motion.button : motion.div;
  return (
    <motion.li
      ref={ref} className={`w-full ${sozinho ? "max-w-2xl" : "sm:w-[calc(50%-.75rem)] lg:w-[calc(33.333%-1.34rem)]"}`}
      initial={parado ? false : { opacity: 0, y: 130, scale: 0.6, rotate: [-9, 5, 9][i % 3] }} whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
      viewport={{ root: raiz, once: true, amount: 0.15 }} transition={{ type: "spring", stiffness: 150, damping: 15, delay: (i % 3) * 0.12 }}
    >
      <Moldura
        {...(p.rola ? { type: "button", onClick: e => { e.stopPropagation(); ativar(chave); }, "aria-pressed": ativo, "aria-label": `${ativo ? "Rolando" : "Rolar"} o site ${p.nome}` } : {})}
        animate={{ boxShadow: ativo ? "0 0 0 4px #e8a13c, 0 0 70px rgb(232 161 60 / .55)" : "0 0 0 2px rgb(109 178 255 / .55), 0 22px 60px rgb(0 0 0 / .65)" }}
        whileHover={p.rola && !ativo ? { y: -8 } : undefined} transition={mola}
        className="block w-full overflow-hidden rounded-2xl bg-noite text-left"
      >
        <span className="flex min-h-11 items-center gap-2 bg-linear-to-b from-[#16386f] to-[#0b2450] px-4">
          <i className="size-3 rounded-full bg-[#ff5f57]" /><i className="size-3 rounded-full bg-[#febc2e]" /><i className="size-3 rounded-full bg-[#28c840]" />
          {p.rola && <span className={`ml-auto rounded-full px-3 text-sm font-bold whitespace-nowrap ${ativo ? "bg-ouro text-noite" : "bg-white/15"}`}>{ativo ? "Clique fora para soltar" : "Clique para rolar"}</span>}
        </span>
        <SiteAoVivo p={p} raiz={raiz} ativo={ativo} margem="0px" />
      </Moldura>
      <h3 className="pt-3 text-center font-titulo text-[clamp(1.5rem,2.3vw,2.2rem)] leading-tight uppercase wrap-anywhere">{p.nome}</h3>
      {p.grupo && <p className="text-center text-white/80 wrap-anywhere">{p.grupo}</p>}
      {p.selo && (
        <motion.p className="mx-auto mt-3 w-fit rounded-2xl bg-[#7c3aed] px-4 py-1.5 text-center leading-snug font-bold text-white shadow-[0_0_34px_rgb(139_92_246/.7)] wrap-anywhere"
          initial={parado ? false : { scale: 0, rotate: -6 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ root: raiz, once: true }} transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.5 }}>{p.selo}</motion.p>
      )}
    </motion.li>
  );
}

function Mural({ id, titulo, selo, sites, raiz, ativo, ativar }) {
  const ref = useRef(null);
  const parado = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, container: raiz, offset: ["start end", "start 0.1"] });
  const x = useTransform(scrollYProgress, [0, 1], parado ? ["0%", "0%"] : ["-18%", "0%"]);
  if (!sites?.length) return null;
  return (
    <li className="relative pl-12 lg:pl-0">
      <div ref={ref} className="relative grid justify-items-center gap-3 pb-12 text-center">
        <motion.p aria-hidden="true" style={{ x, WebkitTextStroke: "3px rgb(120 170 255 / .55)" }} className="-mb-[.42em] font-titulo text-[clamp(6rem,19vw,16rem)] leading-none text-transparent uppercase select-none">{titulo}</motion.p>
        <motion.h3 className="rounded-full bg-ouro px-8 py-2 font-titulo text-[clamp(1.6rem,3.6vw,3rem)] leading-tight text-noite uppercase" initial={{ scale: 0, rotate: 8 }} whileInView={{ scale: 1, rotate: -2 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 260, damping: 14 }}>{selo}</motion.h3>
      </div>
      <ul className="relative z-[21] flex flex-wrap justify-center gap-x-6 gap-y-12 lg:gap-x-8">
        {sites.map((p, i) => <CardMural key={p.url} p={p} i={i} chave={id + i} sozinho={sites.length === 1} raiz={raiz} ativo={ativo === id + i} ativar={ativar} />)}
      </ul>
    </li>
  );
}

// Card de uma história (DADOS.historia). Usado com .map(Historia)
function Historia(h, i) {
  return (
    <motion.li key={i} className={`rounded-2xl border px-6 py-4 text-center text-[1.15em] wrap-anywhere ${h.destaque ? "border-white/45 bg-[#1c4a8f] shadow-[0_0_40px_rgb(110_170_255/.35)]" : "border-white/25 bg-noite"}`} initial={{ opacity: 0, scale: 0.7, rotate: i % 2 ? 4 : -4 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ ...mola, delay: i * 0.08 }}>
      {h.foto && <img src={h.foto} alt={h.texto} loading="lazy" className="mx-auto mb-3 w-full rounded-xl object-cover" />}
      {h.titulo && <p className="mb-1 text-[.7em] font-bold tracking-wider text-[#bcd8ff] uppercase">{h.titulo}</p>}
      {h.texto}
    </motion.li>
  );
}

function Ano({ ano, nome, raiz }) {
  const ref = useRef(null);
  const parado = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, container: raiz, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], parado ? ["0%", "0%"] : ["22%", "-22%"]);
  return (
    <div ref={ref} className="relative grid place-items-center py-10">
      <motion.p aria-hidden="true" style={{ x, WebkitTextStroke: "3px rgb(120 170 255 / .55)" }} className="font-titulo text-[clamp(7rem,26vw,22rem)] leading-none text-transparent select-none">{ano}</motion.p>
      <motion.h2 className="absolute rounded-full bg-white px-8 py-2 font-titulo text-[clamp(1.8rem,4vw,3.2rem)] text-royal uppercase" initial={{ scale: 0, rotate: -8 }} whileInView={{ scale: 1, rotate: -3 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 260, damping: 14 }}>{nome}</motion.h2>
    </div>
  );
}

/* O comando é digitado sozinho no topo da página */
function Digitado({ texto }) {
  const parado = useReducedMotion();
  const [n, setN] = useState(parado ? texto.length : 0);
  useEffect(() => {
    if (n >= texto.length) return;
    const id = setTimeout(() => setN(n + 1), 55);
    return () => clearTimeout(id);
  }, [n, texto]);
  return <p className="min-h-[1.6em] font-mono text-ouro" aria-label={texto}>{texto.slice(0, n)}<motion.span aria-hidden="true" animate={{ opacity: [1, 0] }} transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}>▌</motion.span></p>;
}

function Pagina({ fechar }) {
  const raiz = useRef(null), lista = useRef(null), botao = useRef(null);
  const parado = useReducedMotion();
  const [ativo, setAtivo] = useState(null);
  const { scrollYProgress } = useScroll({ target: lista, container: raiz, offset: ["start 0.6", "end 0.6"] });
  const linha = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const ponta = useTransform(linha, v => `${v * 100}%`);
  useEffect(() => {
    const antes = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    botao.current?.focus({ preventScroll: true });
    return () => { document.documentElement.style.overflow = antes; };
  }, []);
  useEffect(() => {
    const tecla = e => { if (e.key !== "Escape") return; if (ativo !== null) setAtivo(null); else fechar(); };
    addEventListener("keydown", tecla);
    return () => removeEventListener("keydown", tecla);
  }, [ativo, fechar]);
  return (
    <motion.div
      ref={raiz} role="dialog" aria-modal="true" aria-label="Linha do tempo dos projetos" onClick={() => setAtivo(null)}
      className={`fixed inset-0 z-50 overflow-x-hidden overscroll-contain bg-black text-white [scrollbar-gutter:stable] ${ativo === null ? "overflow-y-auto" : "overflow-y-hidden"}`} /* com um site ativo, só ele rola */
      initial={{ opacity: 0, y: "12vh" }} animate={{ opacity: 1, y: 0, transitionEnd: { transform: "none" } }} exit={{ opacity: 0, y: "8vh" }} transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <div aria-hidden="true" className="sticky top-0 h-0 w-full"><div className="manchas" /></div>
      <div className="sticky top-4 z-30 flex h-0 justify-end px-4"><button ref={botao} type="button" onClick={fechar} className="h-11 rounded-full bg-white px-5 font-bold text-royal shadow-lg">Voltar para a atividade</button></div>
      <div className="relative mx-auto w-[min(1280px,100%-2rem)] pb-32">
        <header className="grid min-h-[78vh] content-center gap-4">
          <Digitado texto="$ git log --reverse --graph" />
          <motion.h1 className="font-titulo text-[clamp(3.4rem,13vw,11rem)] leading-[.95] uppercase" initial={{ opacity: 0, x: -80 }} animate={{ opacity: 1, x: 0 }} transition={{ ...mola, delay: 0.5 }}>Linha do<br />tempo</motion.h1>
          <motion.p className="max-w-[34em] text-[1.15em]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>Três anos de aula, site por site. As telas estão ao vivo.</motion.p>
          <motion.span aria-hidden="true" className="mt-4 block h-16 w-1 rounded bg-ouro" animate={parado ? {} : { scaleY: [0.2, 1, 0.2], originY: 0 }} transition={{ duration: 1.6, repeat: Infinity }} />
        </header>
        <div ref={lista} className="relative">
          <span aria-hidden="true" className="absolute inset-y-0 left-4 w-1 -translate-x-1/2 rounded bg-white/15 lg:left-1/2" />
          <motion.span aria-hidden="true" style={{ scaleY: parado ? 1 : linha }} className="absolute inset-y-0 left-4 w-1.5 -translate-x-1/2 origin-top rounded bg-linear-to-b from-[#6db2ff] via-white to-ouro lg:left-1/2" />
          {!parado && <motion.span aria-hidden="true" style={{ top: ponta }} className="absolute left-4 z-20 size-5 -translate-1/2 rounded-full bg-white shadow-[0_0_30px_10px_rgb(120_180_255/.9)] lg:left-1/2" />}
          {ANOS.map(([ano, nome], a) => (
            <section key={ano} aria-label={nome}>
              <Ano ano={ano} nome={nome} raiz={raiz} />
              <ol className="space-y-24 lg:space-y-36">
                {DADOS.projetos.map((p, i) => p.ano === ano && (
                  <Fragment key={p.nome}>
                    {i === DADOS.projetos.length - 1 && <Mural id="tcc" titulo="TCC" selo="Os TCCs da sala" sites={DADOS.tcc} raiz={raiz} ativo={ativo} ativar={setAtivo} />}
                    {i === DADOS.projetos.length - 1 && DADOS.historia.some(h => h.depoisDoTcc) && (
                      <li><ul className="relative mx-auto grid max-w-3xl gap-4 pl-12 lg:pl-0">{DADOS.historia.filter(h => h.depoisDoTcc).map(Historia)}</ul></li>
                    )}
                    <Projeto p={p} i={i} raiz={raiz} ativo={ativo === i} ativar={setAtivo} />
                  </Fragment>
                ))}
                {ano === 2025 && DADOS.edutec && <Mural id="edutec" {...DADOS.edutec} raiz={raiz} ativo={ativo} ativar={setAtivo} />}
              </ol>
              <ul className="relative mx-auto mt-20 grid max-w-3xl gap-4 pl-12 lg:pl-0">
                {DADOS.historia.filter(h => h.ano === nome && !h.depoisDoTcc).map(Historia)}
              </ul>
            </section>
          ))}
        </div>
        <footer className="grid justify-items-center gap-6 pt-28 text-center">
          <motion.p className="font-titulo text-[clamp(2.4rem,8vw,6.5rem)] leading-none uppercase" initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={mola}>HEAD → 31C TIGERS</motion.p>
          <Botao onClick={fechar}>Voltar para a atividade</Botao>
        </footer>
      </div>
    </motion.div>
  );
}

export function LinhaDoTempo({ aberta, fechar }) {
  return createPortal(<AnimatePresence>{aberta && <Pagina fechar={fechar} />}</AnimatePresence>, document.body);
}