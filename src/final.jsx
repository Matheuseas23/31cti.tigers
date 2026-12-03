import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Botao, Foto, mola } from "./pecas.jsx";

const LOG = [
  "Clonando turma_31cti...",
  "Instalando 3 anos de aulas...",
  "Conferindo: rodou? rodou.",
  "0 erros. Muitas memórias.",
  "Atividade concluída: 6/6"
];
// Créditos: a sala inteira (DADOS.turma); sem a lista, quem mandou recado
const NOMES = DADOS.turma?.length ? DADOS.turma : DADOS.alunos.map(a => a.nome);
const TEMPO_CREDITOS = 6 + NOMES.length * 0.7;
// Recado da sala toda (DADOS.recadoDaTurma): tempo de leitura calmo, pelo número de palavras
const RECADO = (DADOS.recadoDaTurma || "").split(/\n\s*\n/).filter(Boolean);
const TEMPO_RECADO = 8 + RECADO.join(" ").split(/\s+/).length * 0.28;

// Cenas na ordem, com a duração em segundos. A última fica parada.
const CENAS = [
  { nome: "log", s: 6 },
  { nome: "tempo", s: 4.4 },
  { nome: "memoria", s: 4.6 },
  { nome: "foto", s: 6.5 },
  ...(RECADO.length ? [{ nome: "recado", s: TEMPO_RECADO }] : []),
  { nome: "creditos", s: TEMPO_CREDITOS },
  { nome: "obrigado", s: 0 }
];
export const ULTIMA = CENAS.length - 1;

function Frase({ pequena, grande }) {
  return (
    <div className="px-4 text-center">
      <motion.p className="font-pincel text-[clamp(2rem,6vw,4rem)] leading-tight" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={mola}>{pequena}</motion.p>
      <p className="font-grande text-[clamp(2.7rem,11vw,9rem)] leading-none uppercase [text-shadow:0_4px_18px_rgb(3_23_58/.3)]">
        {grande.split(" ").map((palavra, i) => (
          <motion.span key={i} className="mx-[.12em] inline-block" initial={{ opacity: 0, y: 80, rotate: 6 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ ...mola, delay: 0.25 + i * 0.18 }}>{palavra}</motion.span>
        ))}
      </p>
    </div>
  );
}

function Garras() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
      {[18, 41, 64].map((esquerda, i) => (
        <motion.i
          key={i}
          className="absolute -top-[10%] h-[120%] w-[14%] origin-top bg-linear-to-r from-ouro via-white to-ouro [clip-path:polygon(70%_0,100%_0,45%_55%,0_100%,30%_45%)]"
          style={{ left: esquerda + "%" }}
          initial={{ scaleY: 0, scaleX: 1, opacity: 1 }}
          animate={{ scaleY: [0, 1, 1], scaleX: [1, 1, 3], opacity: [1, 1, 0] }}
          transition={{ duration: 0.95, times: [0, 0.4, 1], delay: i * 0.07 }}
        />
      ))}
    </div>
  );
}

function Confete() {
  const ref = useRef(null);
  useEffect(() => {
    const tela = ref.current, ctx = tela.getContext("2d");
    tela.width = innerWidth; tela.height = innerHeight;
    const cores = ["#ffffff", "#e8a13c", "#052b67", "#bcd8ff"];
    const papeis = Array.from({ length: 110 }, (_, i) => ({
      x: Math.random() * tela.width, y: -Math.random() * tela.height, t: 5 + Math.random() * 8,
      v: 2 + Math.random() * 3, g: Math.random() * 6, cor: cores[i % cores.length]
    }));
    const inicio = performance.now();
    let id = requestAnimationFrame(function quadro(agora) {
      ctx.clearRect(0, 0, tela.width, tela.height);
      if (agora - inicio > 12000) return;
      for (const p of papeis) {
        p.y += p.v; p.g += 0.06;
        if (p.y > tela.height && agora - inicio < 8000) p.y = -20;
        ctx.save(); ctx.translate(p.x + Math.sin(p.g) * 18, p.y); ctx.rotate(p.g);
        ctx.fillStyle = p.cor; ctx.fillRect(-p.t / 2, -p.t / 2, p.t, p.t * 0.6); ctx.restore();
      }
      id = requestAnimationFrame(quadro);
    });
    return () => cancelAnimationFrame(id);
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 size-full" />;
}

function Cena({ nome, fechar, parado }) {
  if (nome === "log") return (
    <div className="w-[min(760px,90vw)] font-mono text-[clamp(.95rem,2vw,1.25rem)] leading-loose">
      {LOG.map((linha, i) => (
        <motion.p key={i} className={i === LOG.length - 1 ? "text-ouro" : ""} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 1.05 }}>&gt; {linha}</motion.p>
      ))}
    </div>
  );
  if (nome === "tempo") return <Frase pequena="o tempo" grande="não espera" />;
  if (nome === "memoria") return <Frase pequena="Hoje rotina," grande="amanhã memória" />;
  if (nome === "foto") return (
    <motion.div initial={{ scale: 1.15, rotate: 3 }} animate={{ scale: 1, rotate: -1 }} transition={{ duration: parado ? 0 : 6, ease: "easeOut" }}>
      <Foto src={DADOS.fotoDaTurma} alt="Foto da turma 31CTI" vazio="[foto da turma com o Marcio]" className="h-[min(70vh,700px)] w-[min(1050px,90vw)] border-[10px] border-solid border-white shadow-2xl" />
    </motion.div>
  );
  if (nome === "recado") return (
    <div className="max-h-[88vh] w-[min(1000px,92vw)] overflow-y-auto text-[clamp(1rem,min(2.1vw,2.7vh),1.5rem)] leading-[1.55] [text-shadow:0_1px_8px_rgb(3_23_58/.55)]">
      {RECADO.map((p, i) => {
        const ultimo = i === RECADO.length - 1, primeiro = i === 0;
        return (
          <motion.p key={i} className={`mb-[.9em] whitespace-pre-line ${primeiro ? "font-pincel text-[1.6em]" : ""} ${ultimo ? "text-right font-bold text-ouro" : ""}`}
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: parado ? 0 : 0.3 + i * 1.3, duration: 0.7 }}>{p}</motion.p>
        );
      })}
    </div>
  );
  if (nome === "creditos") return (
    <ul className={`text-center text-[clamp(1.5rem,4vw,2.6rem)] leading-[1.9] font-bold [text-shadow:0_1px_8px_rgb(3_23_58/.5)] ${parado ? "max-h-[85vh] overflow-y-auto" : "absolute inset-x-0 top-full"}`}
      ref={el => {
        if (!el || parado || el.dataset.ok) return;
        el.dataset.ok = "1";
        el.animate([{ transform: "none" }, { transform: `translateY(-${innerHeight + el.offsetHeight}px)` }], { duration: TEMPO_CREDITOS * 1000, fill: "forwards" });
      }}>
      {NOMES.map((nome, i) => <li key={i}>{nome}</li>)}
    </ul>
  );
  return (
    <div className="grid justify-items-center text-center">
      <motion.img src="assets/logo-tigers.png" alt="Logo da turma 31CTI Tigers" width="512" height="512" className="mb-5 h-auto w-[clamp(110px,16vw,180px)]"
        initial={{ scale: 0, rotate: -120 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 90, damping: 11 }} />
      <Frase pequena="obrigado," grande="professor" />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
        <p className="mt-5 text-[clamp(1.1rem,2.6vw,1.6rem)] font-bold [text-shadow:0_1px_8px_rgb(3_23_58/.55)]">31CTI Tigers, formandos 2026</p>
        <Botao className="mt-7" onClick={fechar}>Voltar para a atividade</Botao>
      </motion.div>
    </div>
  );
}

export function Final({ inicio = 0, fechar }) {
  const [n, setN] = useState(inicio);
  const parado = useReducedMotion();
  const caixa = useRef(null);
  const { nome, s } = CENAS[n];
  const avancar = () => setN(v => Math.min(v + 1, ULTIMA));

  // passa as cenas sozinho
  useEffect(() => {
    if (!s) return;
    const id = setTimeout(avancar, s * 1000);
    return () => clearTimeout(id);
  }, [n]);

  // música, teclado e trava da página de trás enquanto o final está aberto
  useEffect(() => {
    const audio = DADOS.musica ? new Audio(DADOS.musica) : null;
    audio?.play().catch(() => {});
    document.body.style.overflow = "hidden";
    caixa.current.focus();
    const tecla = e => {
      if (e.key === "Escape") fechar();
      if (e.key === "ArrowRight") avancar();
    };
    addEventListener("keydown", tecla);
    return () => { audio?.pause(); document.body.style.overflow = ""; removeEventListener("keydown", tecla); };
  }, []);

  useEffect(() => {
    if (nome === "obrigado") console.log("%cProfessor, sabíamos que o senhor ia abrir o F12. Obrigado por tudo. 31CTI Tigers", "font-size:18px;font-weight:bold;color:#4b87d5");
  }, [nome]);

  const azul = nome !== "log";
  return (
    <motion.div ref={caixa} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Homenagem"
      className="fixed inset-0 z-50 overflow-hidden bg-noite text-white outline-none"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div aria-hidden="true" className="ceu-aberto absolute inset-0" initial={false} animate={{ opacity: azul ? 1 : 0 }} transition={{ duration: 0.4, delay: n === 1 ? 0.3 : 0 }}>
        <div className="reticula absolute top-0 right-0 aspect-square w-[min(60vw,620px)] opacity-80 [mask:linear-gradient(225deg,#000,transparent_55%)]" />
        <div className="reticula absolute bottom-0 left-0 aspect-square w-[min(60vw,620px)] opacity-80 [mask:linear-gradient(45deg,#000,transparent_55%)]" />
      </motion.div>
      {nome === "tempo" && !parado && <Garras />}
      {nome === "obrigado" && !parado && <Confete />}
      {/* sem AnimatePresence: avançar rápido nunca pode travar uma cena */}
        <motion.div key={nome} className="absolute inset-0 z-10 grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
          <Cena nome={nome} fechar={fechar} parado={parado} />
        </motion.div>
      {n < ULTIMA && (
        <button type="button" onClick={avancar} className="absolute right-4 bottom-4 z-40 min-h-11 rounded-lg bg-noite/75 px-4">Avançar</button>
      )}
    </motion.div>
  );
}
