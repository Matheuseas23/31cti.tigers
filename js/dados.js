/* ============================================================
   TUDO O QUE A TURMA PRECISA TROCAR FICA NESTE ARQUIVO.
   - Textos entre [colchetes] são espaços reservados.
   - Fotos: colocar em assets/fotos/ e escrever o caminho aqui.
   - foto: "" mostra um quadro vazio no lugar.
   - foco: (opcional) parte da foto que aparece no quadro, ex.: "50% 20%".
   ============================================================ */
const DADOS = {

  // Tarefa 1: SÓ fotos com o Marcio (pedido da turma)
  fotos: [
    { foto: "assets/fotos/tech-week-26.jpg", legenda: "Semana do TI 2026", foco: "50% 60%" },
    { foto: "assets/fotos/palco.jpg", legenda: "Semana do TI 2026", foco: "50% 58%" },
    { foto: "", legenda: "[foto com o Marcio]" },
    { foto: "", legenda: "[foto com o Marcio]" },
    { foto: "", legenda: "[foto com o Marcio]" },
    { foto: "", legenda: "[foto com o Marcio]" }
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

  // Linha do tempo (abre com o git log): sites ao vivo. rola: true = dá para clicar no card e rolar o site.
  // coroa: coloca a coroa em cima do card e mostra a frase. primeiro: quem fez o primeiro commit do repositório (aparece no card). Se faltar internet, aparece a foto em assets/linha/
  projetos: [
    { nome: "Projeto Meus links", ano: 2024, data: "17 mar 2024", hash: "faf9828", commit: "primeiro commit do projeto", coroa: "Primeiro Projeto. O início de tudo", url: "https://links-matheussilva12a.vercel.app", foto: "meus-links" },
    { nome: "Projeto Receitas", ano: 2024, data: "31 mar 2024", hash: "c7d089f", commit: "Finalização do projeto", primeiro: "Marcio Marçal", url: "https://receita-matheussilva12a.vercel.app", foto: "receita", rola: true },
    { nome: "Projeto Feedback", ano: 2024, data: "28 abr 2024", hash: "e37397d", commit: "Java script dos agradecimentos (Css, JS, e HTML)", primeiro: "Marcio Marçal", url: "https://feedbacmatheussilva12a-matheus-da-silva-garcias-projects.vercel.app", foto: "feedback" },
    { nome: "Projeto Resultados", ano: 2024, data: "3 jun 2024", hash: "09698d1", commit: "Finished", primeiro: "Marcio Marçal", url: "https://matheussilva12a.vercel.app", foto: "resultados" },
    { nome: "Projeto Vertigo", ano: 2024, data: "19 set 2024", hash: "92ebf09", commit: "Projeto Finalizado :)", url: "https://vertigo-rose.vercel.app", foto: "vertigo", rola: true },
    { nome: "Projeto Display-flex", ano: 2024, data: "11 out 2024", hash: "0979b6c", commit: "Commit para conectar o VSCode a este repositório", url: "https://displayflex-henna.vercel.app", foto: "display-flex", rola: true },
    { nome: "Projeto Calculadora de gorjeta", ano: 2025, data: "10 abr 2025", hash: "eb64f9d", commit: "Função para resetar todas as funções da Calculadora", url: "https://calculadora-de-gorjeta-dun.vercel.app", foto: "gorjeta" },
    { nome: "Projeto Quicklist", ano: 2025, data: "8 jun 2025", hash: "15925be", commit: "Organização dos itens do array utilizando a função sort", url: "https://projeto-quicklist.vercel.app", foto: "quicklist" },
    { nome: "Projeto Notícias", ano: 2025, data: "8 jun 2025", hash: "179f091", commit: "Adição dos efeitos de hover, estilização da terceira seção e término do projeto", url: "https://noticiasmatheussilva21c.vercel.app", foto: "noticias", rola: true },
    { nome: "Projeto Catálogo de filmes", ano: 2026, data: "3 set 2026", hash: "09fbfd8", commit: "correção de arquivos para o deploy na vercel funcionar e nao dar erro 404", url: "https://cadastro-de-produtos-pi.vercel.app", foto: "filmes" },
    { nome: "Projeto Minhas Músicas", ano: 2026, data: "26 nov 2026", hash: "53c71d3", commit: "Arrastar as músicas para mudar a ordem", url: "https://musicas-frontend-nine.vercel.app", foto: "musicas", rola: true }
  ],

  // Sites da Edutec: aparecem juntos no fim do 2º ano da linha do tempo. Campos dos sites iguais aos do TCC, logo abaixo.
  edutec: {
    titulo: "Edutec",
    selo: "Outubro de 2025",
    sites: [
      { nome: "Bioceans", url: "https://site-edutec.vercel.app/", foto: "edutec-bioceans", rola: true }
    ]
  },

  // Sites do TCC (Inovatech) da sala: aparecem juntos, antes do último projeto da linha do tempo.
  // Um item por grupo, com só o nome do grupo (sem "Projeto"). Só nome e url são obrigatórios.
  //   selo: frase num selo roxo embaixo do nome. grupo: linha pequena embaixo do nome. rola: true = dá para clicar e rolar.
  //   foto: imagem de assets/linha/ (sem o .webp) para quando faltar internet; sem ela aparece o nome.
  //   soFoto: true = não abre ao vivo (para site que não deixa ser mostrado em janela).
  tcc: [
    { nome: "Vertex", url: "https://site-vertex.vercel.app/inicio/index.html", foto: "tcc-vertex" },
    { nome: "Cuidado Eterno", url: "https://tcc-site-dusky.vercel.app/pags/detalhes.html", foto: "tcc-cuidado-eterno", rola: true },
    { nome: "Maturebox", url: "https://www.matureboxinc.com.br", foto: "tcc-maturebox", rola: true, selo: "Matheus Garcia ajudou a conectar o backend com o protótipo" },
    { nome: "Inovatech", url: "https://inovatech-tcc.vercel.app", foto: "tcc-inovatech", rola: true },
    { nome: "Readapt", url: "https://readapt-frontend.vercel.app/", foto: "tcc-readapt", rola: true },
    { nome: "VisionTech", url: "https://med-tech-tcc.vercel.app/", foto: "tcc-visiontech", rola: true }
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

  // Tarefa 4: um item por aluno (foto do aluno com o Marcio)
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
  fotoDaTurma: "",          // a turma com o Marcio, ex.: "assets/fotos/turma.jpg"
  musica: ""                // ex.: "assets/musica.mp3"
};
