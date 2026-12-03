import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Botao, Foto, mola } from "./pecas.jsx";

const LOG = [
  "Clonando turma_31c...",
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
  // logo depois do "amanhã memória", a formatura liga; ao atender, aparece a foto da turma (03/12, pedido do Matheus)
  { nome: "chamada", s: 40 },   // fica tocando até ele atender ou recusar (se ninguém tocar, segue sozinho em 40 s)
  { nome: "foto", s: 6.5 },
  ...(RECADO.length ? [{ nome: "recado", s: TEMPO_RECADO }] : []),
  { nome: "autor", s: 5.5 },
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

/* Toque da chamada: o arquivo que o Matheus escolheu (DADOS.toque, o "Standard Ring"), repetindo.
   Se não tiver arquivo ou ele não tocar, entra o arpejo feito no navegador (o primeiro toque). */
function useToque(ligado) {
  useEffect(() => {
    if (!ligado) return;
    const nada = () => {};
    if (!DADOS.toque) return arpejo() || nada;
    let vivo = true, parar = nada;
    const audio = new Audio(DADOS.toque);
    audio.loop = true;
    audio.play().then(() => { parar = () => { audio.pause(); audio.currentTime = 0; }; if (!vivo) parar(); })
      .catch(() => { if (vivo) parar = arpejo() || nada; });
    return () => { vivo = false; audio.pause(); parar(); };
  }, [ligado]);
}
// arpejo curto que repete (03/12: ele testou um "trrrim-trrrim" de telefone antigo e não gostou). Devolve a função de parar.
function arpejo() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  const ctx = new Ctx();
  ctx.resume?.().catch(() => {});
  const notas = [659.25, 830.61, 987.77, 1318.51, 987.77, 1318.51];
  const tocar = () => {
    const t0 = ctx.currentTime + 0.05;
    notas.forEach((f, i) => {
      const t = t0 + i * 0.13, o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "triangle"; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.45);
    });
  };
  tocar();
  const id = setInterval(tocar, 2300);
  return () => { clearInterval(id); ctx.close?.(); };
}

const ICONE_FONE = "M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z";

// Botão redondo da chamada (fica fora da Chamada para não ser recriado a cada mudança)
function BotaoChamada({ cor, rotulo, giro, balanca, onClick }) {
  return (
    <div className="grid justify-items-center gap-3">
      <motion.button type="button" onClick={onClick} aria-label={rotulo}
        className={`grid size-[clamp(4.5rem,9vh,6rem)] place-items-center rounded-full ${cor} shadow-[0_10px_30px_rgb(0_0_0/.45)]`}
        animate={balanca ? { y: [0, -10, 0, -6, 0], rotate: [0, -12, 12, -8, 0] } : { y: 0, rotate: 0 }}
        transition={balanca ? { duration: 1.1, repeat: Infinity, repeatDelay: 0.9 } : { duration: 0.2 }}
        whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}>
        <svg viewBox="0 0 24 24" className="size-[45%] fill-white" style={{ transform: `rotate(${giro}deg)` }} aria-hidden="true"><path d={ICONE_FONE} /></svg>
      </motion.button>
      <span className="text-[clamp(1rem,2vh,1.3rem)] font-bold">{rotulo}</span>
    </div>
  );
}

/* Tela de chamada recebida, em tela cheia: "Formatura 🎓" ligando. Atender ou recusar, os dois seguem. */
function Chamada({ avancar, parado }) {
  const [estado, setEstado] = useState("tocando"); // tocando | atendeu | recusou
  const espera = useRef(null);
  useToque(estado === "tocando");
  // se a cena sair antes (Avançar, seta), cancela o avanço pendente: senão pularia duas cenas
  useEffect(() => () => clearTimeout(espera.current), []);
  const responder = tipo => {
    if (estado !== "tocando") return;
    setEstado(tipo);
    espera.current = setTimeout(avancar, tipo === "atendeu" ? 1600 : 2200);
  };
  return (
    <div className="absolute inset-0 overflow-hidden bg-noite">
      <img src={DADOS.fotoDaTurma} alt="" aria-hidden="true" className="absolute inset-0 size-full scale-110 object-cover blur-2xl brightness-50" />
      <div className="absolute inset-0 bg-linear-to-b from-black/40 via-noite/30 to-black/80" />
      <div className="relative grid h-full grid-rows-[auto_1fr_auto] justify-items-center px-6 pt-[7vh] pb-24 text-center sm:pb-[7vh]">
        <p className="rounded-full bg-white/15 px-5 py-1.5 text-[clamp(1rem,2vh,1.25rem)] font-bold backdrop-blur">
          {estado === "atendeu" ? "Chamada em andamento" : estado === "recusou" ? "Chamada recusada" : "Chamada recebida"}
        </p>
        <div className="grid content-center justify-items-center gap-[2.5vh]">
          <div className="relative grid place-items-center">
            {estado === "tocando" && !parado && [0, 1, 2].map(i => (
              <motion.span key={i} aria-hidden="true" className="absolute inset-0 rounded-full border-2 border-white/60"
                initial={{ scale: 1, opacity: 0.7 }} animate={{ scale: 2.1, opacity: 0 }} transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.8, ease: "easeOut" }} />
            ))}
            <img src="assets/logo-tigers.png" alt="Logo da turma 31C TIGERS" width="512" height="512" className="relative size-[clamp(8rem,22vh,13rem)] rounded-full bg-noite object-contain p-3 ring-4 ring-white/80" />
          </div>
          <h2 className="font-titulo text-[clamp(2.4rem,min(9vh,14vw),6rem)] leading-none whitespace-nowrap uppercase [text-shadow:0_4px_20px_rgb(0_0_0/.5)]">Formatura <span className="font-sans normal-case">🎓</span></h2>
          <p className="text-[clamp(1.1rem,2.6vh,1.6rem)] text-white/85">
            {estado === "atendeu" ? "00:01" : estado === "recusou" ? "Não dá pra recusar a formatura 😄" : <>chamando<motion.span animate={parado ? {} : { opacity: [0, 1, 0] }} transition={{ duration: 1.4, repeat: Infinity }}>...</motion.span></>}
          </p>
        </div>
        <div className="flex w-[min(520px,90vw)] justify-between">
          <BotaoChamada cor="bg-[#ff3b30]" rotulo="Recusar" giro={135} onClick={() => responder("recusou")} />
          <BotaoChamada cor="bg-[#34c759]" rotulo="Atender" giro={0} balanca={estado === "tocando" && !parado} onClick={() => responder("atendeu")} />
        </div>
      </div>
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

function Cena({ nome, fechar, parado, avancar }) {
  if (nome === "chamada") return <Chamada avancar={avancar} parado={parado} />;
  if (nome === "autor") return (
    <motion.div className="grid justify-items-center gap-3 text-center"
      initial={parado ? false : { opacity: 0, y: 16 }} animate={parado ? { opacity: 1 } : { opacity: [0, 1, 1, 0], y: [16, 0, 0, -10] }} transition={parado ? { duration: 0 } : { duration: 5.5, times: [0, 0.18, 0.8, 1], ease: "easeInOut" }}>
      <p className="text-[clamp(1.1rem,2.6vw,1.7rem)] font-bold tracking-wide text-white/85">Site desenvolvido por:</p>
      <p className="font-titulo text-[clamp(3rem,10vw,8rem)] leading-none uppercase [text-shadow:0_4px_18px_rgb(3_23_58/.35)]">{DADOS.creditos?.autor || "Matheus Garcia"}</p>
    </motion.div>
  );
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
      <Foto src={DADOS.fotoDaTurma} alt="Foto da turma 31C" vazio="[foto da turma com o Marcio]" className="h-[min(70vh,700px)] w-[min(1050px,90vw)] border-[10px] border-solid border-white shadow-2xl" />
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
      {DADOS.creditos?.titulo && (
        <li className="mb-[1.2em] leading-tight">
          {DADOS.creditos.comando && <span className="block font-mono text-[.55em] font-normal text-[#bcd8ff]">$ {DADOS.creditos.comando}</span>}
          <span className="block font-titulo text-[1.5em] uppercase">{DADOS.creditos.titulo}</span>
        </li>
      )}
      {NOMES.map((nome, i) => <li key={i}>{nome}</li>)}
    </ul>
  );
  return (
    <div className="grid justify-items-center text-center">
      <motion.img src="assets/logo-tigers.png" alt="Logo da turma 31C TIGERS" width="512" height="512" className="mb-5 h-auto w-[clamp(110px,16vw,180px)]"
        initial={{ scale: 0, rotate: -120 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 90, damping: 11 }} />
      <Frase pequena="obrigado," grande="professor" />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
        <p className="mt-5 text-[clamp(1.1rem,2.6vw,1.6rem)] font-bold [text-shadow:0_1px_8px_rgb(3_23_58/.55)]">31C TIGERS, formandos 2026</p>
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
    if (nome === "obrigado") console.log("%cProfessor, sabíamos que o senhor ia abrir o F12. Obrigado por tudo. 31C TIGERS", "font-size:18px;font-weight:bold;color:#4b87d5");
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
          <Cena nome={nome} fechar={fechar} parado={parado} avancar={avancar} />
        </motion.div>
      {n < ULTIMA && (
        <button type="button" onClick={avancar} className="absolute right-4 bottom-4 z-40 min-h-11 rounded-lg bg-noite/75 px-4">Avançar</button>
      )}
    </motion.div>
  );
}
