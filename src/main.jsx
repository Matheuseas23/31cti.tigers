// Atividade final | 31C TIGERS
// Ensaio: ?ensaio=3 marca os 3 primeiros passos; ?ensaio=6 toca o final; ?ensaio=fim abre a última tela.
import { useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, MotionConfig, motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { PASSOS } from "./passos.jsx";
import { Final, ULTIMA } from "./final.jsx";
import { Intro, TEM_INTRO } from "./intro.jsx";
import { mola } from "./pecas.jsx";

// baixa já as fontes que só aparecem depois
for (const f of ["Anton", "Abril Fatface", "Kaushan Script", "JetBrains Mono"]) document.fonts.load(`1em "${f}"`);

const TOTAL = PASSOS.length;
const ensaio = new URLSearchParams(location.search).get("ensaio");

/* MODO DE CONSTRUÇÃO (temporário, só enquanto a turma monta o site).
   Ligado: o progresso fica salvo no aparelho, cada tarefa tem o botão "Pular" e aparece a etiqueta
   "Modo de teste" com "Recomeçar". ANTES DA APRESENTAÇÃO: EM_CONSTRUCAO = false ("tira o modo de construção").
   Desligado, nada é lido nem gravado: o Marcio sempre começa do zero. */
const EM_CONSTRUCAO = false;   // desligado em 03/12/2026, antes do jantar de formatura (pedido do Matheus)
const CHAVE = "atividade-31cti-feitos";
const salvo = EM_CONSTRUCAO ? Math.min(Number(localStorage.getItem(CHAVE)) || 0, TOTAL) : 0;
const inicial = ensaio === "fim" ? TOTAL : ensaio !== null ? Math.min(Number(ensaio) || 0, TOTAL) : salvo;

function ModoDeTeste() {
  return (
    <div className="fixed bottom-3 left-3 z-40 flex items-center gap-2 rounded-full bg-black/80 py-1.5 pr-1.5 pl-4 text-sm font-bold text-white shadow-lg">
      Modo de teste
      <button type="button" onClick={() => { localStorage.removeItem(CHAVE); location.replace(location.pathname); }} className="min-h-9 rounded-full bg-ouro px-3 text-noite">Recomeçar</button>
    </div>
  );
}

/* Fundo: a marca d'água TIGERS, deslizando com a rolagem.
   Nada aqui recebe clique nem muda a rolagem: só acompanha.
   Cada linha tem 20 palavras; andar 5% é andar uma palavra, por isso o ciclo não dá tranco. */
function Fundo() {
  const parado = useReducedMotion();
  const { scrollY } = useScroll();
  const suave = useSpring(scrollY, { stiffness: 60, damping: 22 });
  const ida = useTransform(suave, v => (parado ? "0%" : `${-((v * 0.0025) % 5)}%`));
  const volta = useTransform(suave, v => (parado ? "-2.5%" : `${-7.5 + ((v * 0.0025) % 5)}%`));
  // manchas de luz: andam com a rolagem
  const luz1 = useTransform(suave, v => (parado ? 0 : (1 - Math.cos(v / 900)) * 320));
  const luz2 = useTransform(luz1, v => -v);
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-royal">
      <motion.div style={{ x: luz1, y: luz1 }} className="absolute -top-[60vmax] -left-[60vmax] size-[130vmax] rounded-full bg-[radial-gradient(circle,rgb(75_135_213/.7),transparent_62%)] will-change-transform" />
      <motion.div style={{ x: luz2, y: luz2 }} className="absolute -right-[60vmax] -bottom-[60vmax] size-[130vmax] rounded-full bg-[radial-gradient(circle,rgb(1_16_80/.85),transparent_62%)] will-change-transform" />
      <div className="absolute -inset-x-20 -top-20 -rotate-6">
        {/* só 2 camadas se movem (linhas pares e ímpares), para a rolagem ficar leve */}
        {[ida, volta].map((x, camada) => (
          <motion.div key={camada} style={{ x, top: camada * 108 }} className="absolute left-0 will-change-transform">
            {Array.from({ length: 6 }, (_, i) => (
              <p key={i} className="mb-30 font-titulo text-8xl leading-none whitespace-pre text-white/[.07] uppercase select-none">{"Tigers ".repeat(20)}</p>
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* Frases da arte da turma nas laterais (só em telas largas) */
const FRASES = [
  { t: "Manda no grupo!", lado: "left-[2vw]", top: "22%", v: -0.1, r: -8 },
  { t: "É pra hoje?", lado: "right-[2vw]", top: "30%", v: -0.18, r: 7 },
  { t: "Pessoal", lado: "left-[3vw]", top: "62%", v: -0.22, r: 6 },
  { t: "Intervalo!", lado: "right-[3vw]", top: "74%", v: -0.12, r: -7 }
];
function FraseSolta({ f }) {
  const { scrollY } = useScroll();
  const suave = useSpring(scrollY, { stiffness: 50, damping: 20 });
  const parado = useReducedMotion();
  // vai e volta numa faixa curta, para nunca sair da tela
  const y = useTransform(suave, v => (parado ? 0 : Math.sin(v * f.v * 0.02) * 70));
  return <motion.p style={{ y, top: f.top, rotate: f.r }} className={`absolute ${f.lado} text-lg font-bold text-white/85`}>“{f.t}”</motion.p>;
}

function Topo() {
  const parado = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], parado ? [0, 0] : [0, 130]);
  const escala = useTransform(scrollY, [0, 600], parado ? [1, 1] : [1, 1.08]);
  return (
    <header className="relative overflow-hidden border-b-4 border-ceu bg-papel">
      <motion.div style={{ y, scale: escala }} className="will-change-transform">
        <motion.img
          src="assets/arte-banner.webp" width="2560" height="854" alt="Arte do Terceirão 2K26, Tigers"
          className="mx-auto block h-auto w-full max-w-[1280px] [mask:linear-gradient(90deg,transparent,#000_4%_96%,transparent)]"
          initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        />
      </motion.div>
    </header>
  );
}

function Barra({ feitos }) {
  return (
    <div className="sticky top-3 z-30 mt-5">
      <div className="vidro vidro-pilula mx-auto flex w-[min(900px,100%-2rem)] items-center gap-3 py-2 pr-5 pl-2">
        <motion.img src="assets/logo-tigers.png" alt="" width="512" height="512" className="size-11" animate={{ rotate: feitos * 360 }} transition={mola} />
        <div role="progressbar" aria-label="Passos concluídos" aria-valuemin={0} aria-valuemax={TOTAL} aria-valuenow={feitos} className="h-3.5 flex-1 overflow-hidden rounded-full bg-white/20">
          <motion.span className="block h-full origin-left bg-linear-to-r from-white to-ouro" initial={false} animate={{ scaleX: feitos / TOTAL }} transition={mola} />
        </div>
        <motion.span key={feitos} role="status" className="relative font-mono" initial={{ scale: 1.6 }} animate={{ scale: 1 }} transition={mola}>{feitos}/{TOTAL}</motion.span>
      </div>
    </div>
  );
}

/* A caixinha é marcada com um arranhão de tigre */
const GARRAS = ["M19 3 Q15 24 5 47 Q9 22 15 4Z", "M31 2 Q27 26 16 50 Q21 24 27 3Z", "M43 4 Q39 26 29 48 Q33 24 39 5Z"];
function Caixa({ feito, atual }) {
  return (
    <span aria-hidden="true" className={`relative size-10 shrink-0 rounded-xl border-3 border-white ${feito ? "bg-white/25" : "bg-white/10"}`}>
      {atual && (
        <motion.span className="absolute -inset-1 rounded-2xl border-3 border-white" animate={{ scale: [1, 1.28], opacity: [0.8, 0] }} transition={{ duration: 1.5, repeat: Infinity }} />
      )}
      {feito && (
        <svg viewBox="0 0 48 52" className="absolute -inset-x-1.5 -inset-y-2 h-12 w-12 overflow-visible">
          {GARRAS.map((d, i) => (
            <motion.path key={i} d={d} fill="#e8a13c" stroke="#052b67" strokeWidth="1.6" strokeLinejoin="round"
              initial={{ scaleY: 0, opacity: 0 }} animate={{ scaleY: 1, opacity: 1 }} style={{ originY: 0 }} transition={{ duration: 0.18, delay: i * 0.08 }} />
          ))}
        </svg>
      )}
    </span>
  );
}

// O passo atual fica aberto com a tarefa. Terminou: marca sozinho e mostra a surpresa.
function Passo({ passo, i, feitos, marcar }) {
  const feito = i < feitos, atual = i === feitos, ultimo = i === TOTAL - 1;
  const [aberto, setAberto] = useState(true);
  const { Conteudo } = passo;
  const mostrar = atual || (feito && aberto);
  const Cabeca = feito ? "button" : "div";
  return (
    <motion.li aria-current={atual ? "step" : undefined}
      initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.05 }} transition={{ ...mola, delay: feitos ? 0 : i * 0.07 }}
    >
      <Cabeca {...(feito ? { type: "button", onClick: () => setAberto(v => !v), "aria-expanded": aberto } : {})}
        className={`vidro flex w-full items-center gap-4 px-5 py-4 text-left transition-[background-color] ${feito || atual ? "" : "text-white/75"}`}>
        <Caixa feito={feito} atual={atual} />
        <span className="min-w-0">
          <span className={`mr-1.5 inline-block rounded border-2 border-white px-2 text-[.8em] font-bold ${passo.linha ? "text-white" : "bg-white text-royal"}`}>{passo.etiqueta}</span>
          {passo.texto}
        </span>
        <span className="sr-only">{feito ? "Concluído" : atual ? "Passo atual" : "Bloqueado"}</span>
      </Cabeca>
      <AnimatePresence initial={false}>
        {mostrar && (
          <motion.div className="overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}>
            <div className="px-1 pt-4 pb-6 sm:px-3">
              <Conteudo feito={feito && !ultimo} concluir={() => marcar(i + 1)} />
              {EM_CONSTRUCAO && atual && <button type="button" onClick={() => marcar(i + 1)} className="mt-4 min-h-11 rounded-full border-2 border-dashed border-white/70 px-5 font-bold">Pular (modo de teste)</button>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}
function App() {
  const [feitos, setFeitos] = useState(inicial);
  // progresso salvo: ao reabrir não toca o final de novo (dá para tocar pelo Deploy)
  const [final, setFinal] = useState(inicial === TOTAL && ensaio !== null);
  function marcar(n) {
    setFeitos(f => {
      const novo = Math.max(f, n);
      if (EM_CONSTRUCAO) localStorage.setItem(CHAVE, novo);
      return novo;
    });
    if (n === TOTAL) setFinal(true);
  }
  return (
    <MotionConfig reducedMotion="user">
      <Fundo />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 max-xl:hidden">
        {FRASES.map(f => <FraseSolta key={f.t} f={f} />)}
      </div>
      <Topo />
      <Barra feitos={feitos} />
      <main className="mx-auto w-[min(900px,100%-2rem)] pt-8 pb-24 md:pt-14">
        <motion.h1 className="font-titulo text-[clamp(2.6rem,8vw,4.8rem)] leading-none uppercase" initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ ...mola, delay: 0.25 }}>Atividade final</motion.h1>
        <p className="mt-3 max-w-[36em]">31C TIGERS. Desta vez, quem passa a atividade é a turma. Faça cada passo, na ordem. Quando terminar, ele é marcado sozinho.</p>
        <ol className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-4">
          {PASSOS.map((p, i) => <Passo key={i} passo={p} i={i} feitos={feitos} marcar={marcar} />)}
        </ol>
      </main>
      {EM_CONSTRUCAO && <ModoDeTeste />}
      <AnimatePresence>
        {final && <Final inicio={ensaio === "fim" ? ULTIMA : 0} fechar={() => setFinal(false)} />}
      </AnimatePresence>
    </MotionConfig>
  );
}

/* Fluidez: mede os quadros enquanto a página rola. Computador lento perde a água
   (leve-1) e, se ainda engasgar, o desfoque (leve-2). Para desligar: MEDIR_FLUIDEZ = false */
const MEDIR_FLUIDEZ = true;
if (MEDIR_FLUIDEZ) {
  let nivel = 0, ultimo = 0, soma = 0, quadros = 0, ate = 0, rodando = false;
  function medir(agora) {
    const d = agora - ultimo;
    if (ultimo) { soma += d; quadros++; }
    ultimo = agora;
    if (quadros >= 12 && soma > 400) {
      if (soma / quadros > 30) { nivel++; document.documentElement.dataset.leve = nivel; }
      soma = quadros = 0;
    }
    if (agora < ate && nivel < 2) requestAnimationFrame(medir);
    else { rodando = false; ultimo = 0; }
  }
  addEventListener("scroll", () => {
    ate = performance.now() + 250;
    if (!rodando && nivel < 2) { rodando = true; requestAnimationFrame(medir); }
  }, { passive: true });
}

// O site só é montado quando a intro acaba: assim a animação de entrada aparece e o PC não divide o esforço
function Raiz() {
  const [intro, setIntro] = useState(TEM_INTRO);
  return (
    <>
      {!intro && <App />}
      <AnimatePresence>{intro && <Intro acabar={() => setIntro(false)} />}</AnimatePresence>
    </>
  );
}

createRoot(document.getElementById("app")).render(<Raiz />);
