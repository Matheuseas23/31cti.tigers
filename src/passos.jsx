import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { Botao, Foto, mola } from "./pecas.jsx";
import { LinhaDoTempo } from "./linha.jsx";

const aoVer = { once: true, amount: 0.25 };

/* ---------- Tarefas: ele faz, e o site marca sozinho ---------- */

// 1. Clicar na pasta
function AbrirPasta({ concluir }) {
  return (
    <div className="vidro grid justify-items-center gap-2 p-8 text-center">
      <motion.button type="button" onClick={concluir} whileHover={{ scale: 1.08, rotate: -3 }} whileTap={{ scale: 0.92 }} className="relative grid justify-items-center gap-2 rounded-2xl p-3">
        <svg viewBox="0 0 96 72" className="h-auto w-28" aria-hidden="true">
          <path d="M4 14a8 8 0 0 1 8-8h22l9 10h41a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8H12a8 8 0 0 1-8-8z" fill="#e8a13c" />
          <path d="M4 28h88v32a8 8 0 0 1-8 8H12a8 8 0 0 1-8-8z" fill="#f6c578" />
        </svg>
        <span className="font-mono">turma_31c</span>
      </motion.button>
      <p className="relative">Clique na pasta para abrir.</p>
    </div>
  );
}

// 2 e 4. Digitar no terminal ou no MySQL
function Digitar({ antes, depois, rotulo, certo, erro, botao, concluir }) {
  const [valor, setValor] = useState("");
  const [aviso, setAviso] = useState("");
  function enviar(e) {
    e.preventDefault();
    const limpo = valor.trim().toLowerCase().replace(/\s+/g, " ").replace(/;$/, "").trim();
    if (limpo === certo) concluir();
    else setAviso(limpo ? "Deu erro! " + erro(limpo) : "Digite antes de executar.");
  }
  return (
    <form onSubmit={enviar} className="vidro-fosco vidro-noite p-5 font-mono sm:p-7">
      <div className="relative flex flex-wrap items-center gap-x-3 gap-y-2">
        <span>{antes}</span>
        <input
          value={valor} onChange={e => setValor(e.target.value)} aria-label={rotulo}
          autoCapitalize="none" autoCorrect="off" autoComplete="off" spellCheck={false}
          className="min-h-11 w-40 min-w-0 flex-1 rounded-lg border border-white/40 bg-white/10 px-3 text-ouro"
        />
        {depois && <span>{depois}</span>}
      </div>
      <p role="status" className="relative min-h-[1.6em] pt-2 text-ouro wrap-anywhere">{aviso}</p>
      <div className="relative mt-2 flex flex-wrap items-center gap-3 font-sans">
        <Botao as="submit">{botao}</Botao>
        <button type="button" onClick={() => setValor(certo)} className="min-h-11 rounded-full px-3 underline underline-offset-4">Preencher para mim</button>
      </div>
    </form>
  );
}
const RodarGitLog = p => <Digitar {...p} antes="$" rotulo="Comando do terminal" certo="git log" botao="Executar" erro={c => `O comando "${c}" não é o pedido.`} />;
const Consultar = p => <Digitar {...p} antes="SELECT recado FROM" depois=";" rotulo="Nome da tabela" certo="alunos" botao="Executar" erro={c => `A tabela "${c}" não existe.`} />;

// 5. Responder com as próprias palavras (a resposta não é enviada nem guardada)
function Responder({ concluir }) {
  const [valor, setValor] = useState("");
  return (
    <form onSubmit={e => { e.preventDefault(); if (valor.trim()) concluir(valor.trim()); }} className="vidro grid gap-4 p-5 sm:p-7">
      <label className="relative grid gap-2">
        Sua resposta:
        <textarea value={valor} onChange={e => setValor(e.target.value)} required rows={2} maxLength={200} className="w-full rounded-2xl border border-white/40 bg-noite/50 p-3" />
      </label>
      <div className="relative"><Botao as="submit">Responder</Botao></div>
    </form>
  );
}

// 6. Deploy
export function Publicar({ concluir }) {
  return (
    <div className="vidro grid justify-items-center gap-3 p-8 text-center">
      <p className="relative">Último passo. Pode publicar.</p>
      <motion.div className="relative" animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 1.6, repeat: Infinity }}>
        <Botao onClick={concluir} className="px-10 text-xl">Deploy</Botao>
      </motion.div>
    </div>
  );
}

/* ---------- O que cada tarefa revela ---------- */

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
      className={`relative ${item.inteiro ? "col-span-2 md:col-span-3" : item.largo ? "col-span-2" : ""}`}
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={aoVer}
      transition={{ ...mola, delay: (i % 3) * 0.1 }}
    >
      <motion.button
        type="button"
        onClick={() => abrir(item)}
        aria-label={item.legenda ? `Ampliar foto: ${item.legenda}` : "Ampliar foto da turma"}
        style={{ rotate: giro, y: altura }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        className="block w-full rounded-3xl border border-white/25 bg-white/15 p-2.5 pb-3 shadow-[inset_0_1px_0_rgb(255_255_255/.35),0_14px_34px_rgb(1_10_40/.38)]"
      >
        <Foto src={item.foto} alt={item.legenda || "Foto da turma 31C"} className={`${item.inteiro || item.largo ? "aspect-16/10" : "aspect-4/5"} w-full rounded-2xl`} style={{ objectPosition: item.foco || "center" }} />
        <span className="mt-2 block font-pincel text-xl leading-tight">{item.legenda || " "}</span>
      </motion.button>
    </motion.figure>
  );
}

function Galeria() {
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
      <div className="grid grid-flow-dense grid-cols-2 gap-x-4 gap-y-8 py-4 md:grid-cols-3 md:gap-x-6">
        {DADOS.fotos.map((item, i) => <Polaroide key={i} item={item} i={i} abrir={setAberta} />)}
      </div>
      <AnimatePresence>
        {aberta && (
          <motion.div
            role="dialog" aria-modal="true" aria-label={aberta.legenda || "Foto da turma"}
            className="fixed inset-0 z-40 grid place-items-center bg-noite/90 p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setAberta(null)}
          >
            <motion.figure className="vidro-fosco p-3" initial={{ scale: 0.8, rotate: -4 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0.9 }} transition={mola}>
              <Foto src={aberta.foto} alt={aberta.legenda || "Foto da turma 31C"}className="h-[min(72vh,900px)] max-w-[88vw] min-w-60 rounded-2xl object-contain" />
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

/* 3. Quiz */
function Quiz({ feito, concluir }) {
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
    // 03/12, pedido do Matheus: "Correto" ou "Incorreto" (antes era "Rodou de primeira!" / "Deu erro!")
    if (item.certa === resposta) return "Correto!";
    return `Incorreto! Quem fala isso é ${item.certa === "professor" ? "o professor" : "a turma"}.`;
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
                  <Botao onClick={() => { setResposta(null); setN(n + 1); if (n === total - 1 && !feito) concluir(); }}>{n < total - 1 ? "Próxima" : "Ver resultado"}</Botao>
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
function Mural() {
  return (
    <div className="columns-1 gap-5 sm:columns-2">
      {DADOS.alunos.map((a, i) => (
        <motion.article
          key={i}
          className={`vidro mb-5 break-inside-avoid p-5 ${a.destaque ? "vidro-destaque" : ""}`}
          initial={{ opacity: 0, y: 50, rotate: i % 2 ? 3 : -3 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={aoVer} transition={{ ...mola, delay: (i % 3) * 0.08 }} whileHover={{ y: -6 }}
        >
          <div className="flex items-center gap-3">
            <Foto src={a.foto} alt="" className="size-16 shrink-0 rounded-full" />
            <div className="min-w-0">
              <h3 className="leading-tight font-bold wrap-anywhere">{a.nome}</h3>
              {a.destaque && <p className="mt-1 w-fit rounded-full bg-white px-3 py-0.5 text-sm font-bold whitespace-nowrap text-royal">{a.destaque}</p>}
            </div>
          </div>
          <p className="mt-3 whitespace-pre-line wrap-break-word">{a.recado}</p>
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
function Carta({ resposta }) {
  return (
    <div className="vidro-fosco vidro-noite p-6 text-[1.12em] leading-loose sm:p-10"><div className="relative mx-auto max-w-[34em] space-y-6">
      {resposta && <p className="text-ouro wrap-anywhere">A sua resposta: “{resposta}”</p>}
      <p className="font-pincel text-3xl leading-tight">A nossa resposta:</p>
      {DADOS.carta.map((t, i) => <Paragrafo key={i} texto={t} />)}
    </div></div>
  );
}

const Fotos = p => (p.feito ? <Galeria /> : <AbrirPasta {...p} />);
// 2. O git log abre a página da linha do tempo
function Historia(p) {
  const [aberta, setAberta] = useState(false);
  return (
    <>
      {p.feito ? (
        <div className="vidro-fosco vidro-noite grid justify-items-start gap-4 p-5 sm:p-7">
          <p className="relative font-mono">$ git log --reverse --graph</p>
          <p className="relative">{DADOS.projetos.length + (DADOS.tcc?.length ?? 0) + (DADOS.edutec?.sites.length ?? 0)} projetos em três anos.</p>
          <div className="relative"><Botao onClick={() => setAberta(true)}>Abrir a linha do tempo</Botao></div>
        </div>
      ) : <RodarGitLog {...p} concluir={() => { p.concluir(); setAberta(true); }} />}
      <LinhaDoTempo aberta={aberta} fechar={() => setAberta(false)} />
    </>
  );
}
const Recados = p => (p.feito ? <Mural /> : <Consultar {...p} />);
function Pense({ feito, concluir }) {
  const [resposta, setResposta] = useState("");
  return feito ? <Carta resposta={resposta} /> : <Responder concluir={r => { setResposta(r); concluir(); }} />;
}

export const PASSOS = [
  { etiqueta: "VS Code", texto: <>Abra a pasta <code>turma_31c</code> e veja o que tem dentro</>, Conteudo: Fotos },
  { etiqueta: "Terminal", texto: <>Rode <code>git log</code> para ver os commits dos três anos</>, Conteudo: Historia },
  { etiqueta: "TESTE", linha: true, texto: <>Quem fala isso: o professor ou a turma?</>, Conteudo: Quiz },
  { etiqueta: "MySQL", texto: <>Complete a consulta para ler os recados da tabela <code>alunos</code></>, Conteudo: Recados },
  { etiqueta: "PENSE", linha: true, texto: <>Quantas vidas um professor muda em três anos?</>, Conteudo: Pense },
  { etiqueta: "Vercel", texto: <>Publique o projeto: clique em <code>Deploy</code></>, Conteudo: Publicar }
];
