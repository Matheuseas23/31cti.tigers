/* ============================================================
   TUDO O QUE A TURMA PRECISA TROCAR FICA NESTE ARQUIVO.
   - Textos entre [colchetes] são espaços reservados.
   - Fotos: colocar em assets/fotos/ e escrever o caminho aqui.
   - foto: "" mostra um quadro vazio no lugar.
   - foco: (opcional) parte da foto que aparece no quadro, ex.: "50% 20%".
   ============================================================ */
const DADOS = {

  // Tarefa 1: SÓ fotos com o Marcinho (pedido da turma)
  fotos: [
    { foto: "assets/fotos/tech-week-26.jpg", legenda: "Semana do TI 2026", foco: "50% 60%" },
    { foto: "assets/fotos/palco.jpg", legenda: "Semana do TI 2026", foco: "50% 58%" },
    { foto: "", legenda: "[foto com o Marcinho]" },
    { foto: "", legenda: "[foto com o Marcinho]" },
    { foto: "", legenda: "[foto com o Marcinho]" },
    { foto: "", legenda: "[foto com o Marcinho]" }
  ],

  // Tarefa 2: a história, em formato de "git log"
  historia: [
    { ano: "1º ano", texto: "[o primeiro dia e a primeira aula com ele]" },
    { ano: "1º ano", texto: "[o primeiro site que a turma fez]" },
    { ano: "2º ano", texto: "[uma história que todo mundo lembra]" },
    { ano: "2º ano", texto: "[o maior erro de código da sala]" },
    { ano: "3º ano", texto: "Terceirão & terceirinho" },
    { ano: "3º ano", texto: "Trote do pijama" },
    { ano: "3º ano", texto: "Inter 26" },
    { ano: "3º ano", texto: "[o dia em que escolhemos o paraninfo]" }
  ],

  // Tarefa 3: quem fala isso? (frases da arte do Terceirão)
  // certa: "professor" ou "turma". null = a turma ainda não confirmou
  quiz: [
    { frase: "Rodou?", certa: "professor" },
    { frase: "Atualiza a página", certa: "professor" },
    { frase: "Meus queridos!", certa: "professor" },
    { frase: "Vale nota?", certa: "turma" },
    { frase: "Deu erro!", certa: "professor" },
    { frase: "Libera mais cedo!", certa: "turma" }
  ],

  // Tarefa 4: um item por aluno (foto do aluno com o Marcinho)
  alunos: [
    { nome: "Matheus Garcia", foto: "", recado: "[recado do Matheus]" },
    { nome: "[nome]", foto: "", recado: "[recado]" },
    { nome: "[nome]", foto: "", recado: "[recado]" },
    { nome: "[nome]", foto: "", recado: "[recado]" },
    { nome: "[nome]", foto: "", recado: "[recado]" },
    { nome: "[nome]", foto: "", recado: "[recado]" }
  ],

  // Tarefa 5: a carta. Um item por parágrafo
  carta: [
    "[A carta da turma entra aqui.]",
    "[Segundo parágrafo.]",
    "[Último parágrafo.]"
  ],

  // Final
  fotoDaTurma: "",          // a turma com o Marcinho, ex.: "assets/fotos/turma.jpg"
  musica: ""                // ex.: "assets/musica.mp3"
};
