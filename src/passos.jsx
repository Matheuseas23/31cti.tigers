import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { Botao, Foto, mola } from "./pecas.jsx";

const aoVer = { once: true, amount: 0.25 };

/* 1. Fotos: cada uma cai no lugar e balança de leve com a rolagem */
function Polaroide({ item, i, abrir }) {
  const ref = useRef(null);
  const parado = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const suave = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const lado = i % 2 ? 1 : -1;
  const giro = useTransform(suave, [0, 1], parado ? [lado, lado] : [lado * 5, lado * -3]);
  const altura = useTransform(suave, [0, 1], parado ? [0, 0] : [14 + (i % 3) * 8, -14 - (i % 3) * 8]);
  return (
    <motion.figure
      ref={ref}
      className="relative"
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={aoVer}
      transition={{ ...mola, delay: (i % 3) * 0.1 }}
    >
      <motion.button
        type="button"
        onClick={() => abrir(item)}
        aria-label={`Ampliar foto: ${item.legenda}`}
        style={{ rotate: giro, y: altura }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        className="block w-full rounded-3xl border border-white/25 bg-white/15 p-2.5 pb-3 shadow-[inset_0_1px_0_rgb(255_255_255/.35),0_14px_34px_rgb(1_10_40/.38)]"
      >
        <Foto src={item.foto} alt={item.legenda} className="aspect-4/5 w-full rounded-2xl" style={{ objectPosition: item.foco || "center" }} />
        <span className="mt-2 block font-pincel text-xl leading-tight">{item.legenda}</span>
      </motion.button>
    </motion.figure>
  );
}

function Fotos() {
  const [aberta, setAberta] = useState(null);
  const fechar = useRef(null);
  useEffect(() => {
    if (!aberta) return;
    const origem = document.activeElement;
    fechar.current?.focus();
    const tecla = e => { if (e.key === "Escape") setAberta(null); };
    addEventListener("keydown", tecla);
    return () => { removeEventListener("keydown", tecla); origem?.focus?.({ preventScroll: true }); };
  }, [aberta]);
  return (
    <>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 py-4 md:grid-cols-3 md:gap-x-6">
        {DADOS.fotos.map((item, i) => <Polaroide key={i} item={item} i={i} abrir={setAberta} />)}
      </div>
      <AnimatePresence>
        {aberta && (
          <motion.div
            role="dialog" aria-modal="true" aria-label={aberta.legenda}
            className="fixed inset-0 z-40 grid place-items-center bg-noite/90 p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setAberta(null)}
          >
            <motion.figure className="vidro-fosco p-3" initial={{ scale: 0.8, rotate: -4 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0.9 }} transition={mola}>
              <Foto src={aberta.foto} alt={aberta.legenda} className="h-[min(72vh,900px)] max-w-[88vw] min-w-60 rounded-2xl object-contain" />
              <figcaption className="flex items-center justify-between gap-4 pt-2">
                <span className="font-pincel text-2xl">{aberta.legenda}</span>
                <button ref={fechar} type="button" className="min-h-11 rounded-full bg-white px-5 font-bold text-royal">Fechar</button>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* 2. Git log: a linha se desenha conforme a rolagem */
function Historia() {
  const ref = useRef(null);
  const parado = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.6"] });
  const desenho = useSpring(scrollYProgress, { stiffness: 110, damping: 26 });
  return (
    <div className="vidro-fosco vidro-noite p-5 font-mono text-[.95em] sm:p-7">
      <p>$ git log --reverse</p>
      <ol ref={ref} className="relative mt-4 space-y-6 pl-8">
        <motion.span aria-hidden="true" style={{ scaleY: parado ? 1 : desenho }} className="absolute top-2 bottom-2 left-1.5 w-1 origin-top rounded bg-ceu" />
        {DADOS.historia.map((c, i) => (
          <motion.li key={i} className="relative wrap-anywhere" initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.6 }} transition={mola}>
            <motion.span
              aria-hidden="true" className="absolute top-1.5 -left-8 size-4 rounded-full bg-ouro"
              initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 300, damping: 12, delay: 0.15 }}
            />
            <span className="block text-ouro">{c.ano}</span>
            {c.texto}
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

/* 3. Quiz */
function Quiz() {
  const total = DADOS.quiz.length;
  const [n, setN] = useState(0);
  const [resposta, setResposta] = useState(null);
  const [acertos, setAcertos] = useState(0);
  const item = DADOS.quiz[n];

  function responder(valor) {
    setResposta(valor);
    if (item.certa === valor) setAcertos(a => a + 1);
  }
  function retorno() {
    if (item.certa === null) return "[a turma precisa confirmar quem fala isso]";
    if (item.certa === resposta) return "Rodou de primeira!";
    return `Deu erro! Quem fala isso é ${item.certa === "professor" ? "o professor" : "a turma"}.`;
  }

  return (
    <div className="vidro grid min-h-72 place-items-center overflow-hidden p-4 text-center" aria-live="polite">
        <motion.div
          key={n + (resposta || "")}
          initial={{ opacity: 0, x: 70, rotate: 3 }} animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.28 }}
          className="grid justify-items-center gap-5 px-2"
        >
          {!item ? (
            <>
              <p className="-rotate-3 text-5xl font-bold">{acertos} de {total}</p>
              <p>Vale nota? Vale. Siga para o próximo passo.</p>
            </>
          ) : (
            <>
              <p className="-rotate-3 text-[clamp(1.7rem,5vw,2.8rem)] leading-tight font-bold">“{item.frase}”</p>
              {resposta ? (
                <>
                  <p>{retorno()}</p>
                  <Botao onClick={() => { setResposta(null); setN(n + 1); }}>{n < total - 1 ? "Próxima" : "Ver resultado"}</Botao>
                </>
              ) : (
                <div className="flex flex-wrap justify-center gap-3">
                  <Botao onClick={() => responder("professor")}>O professor</Botao>
                  <Botao onClick={() => responder("turma")}>A turma</Botao>
                </div>
              )}
            </>
          )}
        </motion.div>
    </div>
  );
}

/* 4. Recados: entram dos lados */
function Recados() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {DADOS.alunos.map((a, i) => (
        <motion.article
          key={i}
          className="vidro p-4"
          initial={{ opacity: 0, y: 50, rotate: i % 2 ? 3 : -3 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={aoVer} transition={{ ...mola, delay: (i % 3) * 0.08 }} whileHover={{ y: -6 }}
        >
          <div className="flex items-center gap-3">
            <Foto src={a.foto} alt="" className="size-16 shrink-0 rounded-full" />
            <h3 className="min-w-0 leading-tight font-bold wrap-anywhere">{a.nome}</h3>
          </div>
          <p className="mt-2 wrap-anywhere">{a.recado}</p>
        </motion.article>
      ))}
    </div>
  );
}

/* 5. Carta: as palavras acendem conforme a leitura desce */
function Palavra({ children, progresso, de, ate }) {
  const opacity = useTransform(progresso, [de, ate], [0.25, 1]);
  return <><motion.span style={{ opacity }}>{children}</motion.span>{" "}</>;
}
function Paragrafo({ texto }) {
  const ref = useRef(null);
  const parado = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", "end 0.7"] });
  if (parado) return <p>{texto}</p>;
  const palavras = texto.split(" ");
  return (
    <p ref={ref} className="relative">
      {palavras.map((p, i) => (
        <Palavra key={i} progresso={scrollYProgress} de={i / palavras.length} ate={(i + 1) / palavras.length}>{p}</Palavra>
      ))}
    </p>
  );
}
function Carta() {
  return (
    <div className="vidro-fosco vidro-noite p-6 text-[1.12em] leading-loose sm:p-10"><div className="relative mx-auto max-w-[34em] space-y-6">
      {DADOS.carta.map((t, i) => <Paragrafo key={i} texto={t} />)}
    </div></div>
  );
}

export const PASSOS = [
  { etiqueta: "VS Code", texto: <>Abra a pasta <code>turma_31cti</code> e veja o que tem dentro</>, Conteudo: Fotos },
  { etiqueta: "Terminal", texto: <>Rode <code>git log</code> para ver os commits dos três anos</>, Conteudo: Historia },
  { etiqueta: "TESTE", linha: true, texto: <>Quem fala isso: o professor ou a turma?</>, Conteudo: Quiz },
  { etiqueta: "MySQL", texto: <>Execute <code>SELECT recado FROM alunos</code></>, Conteudo: Recados },
  { etiqueta: "PENSE", linha: true, texto: <>Quantas vidas um professor muda em três anos?</>, Conteudo: Carta },
  { etiqueta: "Vercel", texto: <>Publique o projeto: clique em <code>Deploy</code></>, Conteudo: null }
];
