/* ============================================================
   TUDO O QUE A TURMA PRECISA TROCAR FICA NESTE ARQUIVO.
   - Textos entre [colchetes] são espaços reservados.
   - Fotos: colocar em assets/fotos/ e escrever o caminho aqui.
   - foto: "" mostra um quadro vazio no lugar.
   - foco: (opcional) parte da foto que aparece no quadro, ex.: "50% 20%".
   ============================================================ */
const DADOS = {

  // Tarefa 1: SÓ fotos com o Marcio (pedido da turma)
  // largo: quadro deitado, do tamanho de 2 fotos. inteiro: a largura toda da galeria. foco: parte da foto que aparece no corte.
  // As 3 fotos de 03/12 (marcio-sala, inter-faixa, inter-selfie-2) eram prints do Instagram: ganharam um pouco de nitidez.
  fotos: [
    { foto: "assets/fotos/marcio-sala.jpg", legenda: "", inteiro: true, foco: "40% 30%" },   // a única foto só do Marcio: abre a galeria
    { foto: "assets/fotos/aleatoria-laboratorio.jpg", legenda: "" },   // foto aleatória: sem legenda (pedido do Matheus)
    { foto: "assets/fotos/palco.jpg", legenda: "Semana do TI 2026", largo: true },   // largo: quadro deitado, do tamanho de 2 fotos
    { foto: "assets/fotos/turma-tigers.jpg", legenda: "Foto da turma", largo: true },
    { foto: "assets/fotos/turma-x.jpg", legenda: "Foto da turma" },
    { foto: "assets/fotos/trote-pijama.jpg", legenda: "Trote do pijama", largo: true },   // veio da linha do tempo (03/12)
    { foto: "assets/fotos/inter-arquibancada.jpg", legenda: "Inter 26" },                  // veio da linha do tempo (03/12)
    { foto: "assets/fotos/inter-faixa.jpg", legenda: "Inter 26" },
    { foto: "assets/fotos/inter-selfie-2.jpg", legenda: "Inter 26", largo: true },
    { foto: "assets/fotos/inter-trio.jpg", legenda: "Inter 26", largo: true },
    { foto: "assets/fotos/inter-selfie.jpg", legenda: "Inter 26", foco: "62% 50%" }
  ],

  // Tarefa 2: a história, em formato de "git log"
  historia: [
    // ano: "1º ano", "2º ano" ou "3º ano". titulo: (opcional) etiqueta pequena em cima. destaque: true = card num azul mais claro.
    // foto: (opcional) aparece em cima do texto.
    // Tiradas em 03/12 (decisão do Matheus): 1º ano, paraninfo, "Terceirão & terceirinho" (excluído),
    // "Trote do pijama" e "Inter 26" (as fotos foram para a galeria).
    { ano: "2º ano", titulo: "A história que todo mundo lembra", texto: "Correções Anti IA do Márcio e o Figma do Cristiano", destaque: true },
    // depoisDoTcc: true = aparece logo depois dos TCCs, antes do último projeto (Minhas Músicas)
    { ano: "3º ano", titulo: "O maior erro de código da sala", texto: "A banca do TCC, quando a maioria dos servidores dos grupos parou de funcionar", depoisDoTcc: true }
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
    { nome: "Projeto Minhas Músicas", ano: 2026, data: "26 nov 2026", hash: "53c71d3", commit: "Arrastar as músicas para mudar a ordem", coroa: "Último Projeto. O fim de um ciclo", url: "https://musicas-frontend-nine.vercel.app", foto: "musicas", rola: true }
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
    { nome: "Maturebox", url: "https://www.matureboxinc.com.br", foto: "tcc-maturebox", rola: true },   // selo da ajuda do Matheus tirado a pedido dele (03/12)
    { nome: "Inovatech", url: "https://inovatech-tcc.vercel.app", foto: "tcc-inovatech", rola: true },
    { nome: "Readapt", url: "https://readapt-frontend.vercel.app/", foto: "tcc-readapt", rola: true },
    { nome: "VisionTech", url: "https://med-tech-tcc.vercel.app/", foto: "tcc-visiontech", rola: true },
    // Dev Minds (EcoIncubadora): ao vivo só aparece a tela de login, então fica o print do painel, tirado com uma conta de teste (03/12)
    { nome: "Dev Minds", url: "https://frontend-incubadora-tcc.vercel.app/", foto: "tcc-devminds", soFoto: true }
  ],

  // Tarefa 3: quem fala isso? (frases da arte do Terceirão)
  // certa: "professor" ou "turma". null = a turma ainda não confirmou
  quiz: [
    { frase: "Rodou?", certa: "professor" },
    { frase: "Atualiza a página", certa: "professor" },
    { frase: "Meus queridos!", certa: "professor" },
    { frase: "Vale nota?", certa: "turma" },
    { frase: "Deu erro!", certa: "turma" },   // corrigido pelo Matheus (03/12): quem fala é a turma
    { frase: "Libera mais cedo!", certa: "turma" }
  ],

  // Tarefa 4: um item por aluno (foto do aluno com o Marcio). Recados exatamente como cada um mandou.
  // \n no recado = quebra de linha. foto: assets/fotos/alunos/<nome>.jpg (quadrada). destaque: card em azul forte com essa etiqueta.
  alunos: [
    // recado do Matheus: rascunho do Claude a partir do que ele contou (02/12/2026)
    { nome: "Matheus Garcia", foto: "assets/fotos/alunos/matheus-garcia.jpg",recado: "Marcio, foi você que me apresentou o Antigravity, e isso mudou o meu jeito de programar e me fez evoluir muito no desenvolvimento web. Do Projeto Meus links, o primeiro que fizemos com você, até este site aqui, cada passo teve um pouco das suas aulas. Valeu por abrir essa porta, pela paciência e por acreditar na turma. Este site é a prova de que você ensinou bem!\nass: Matheus" },
    { nome: "Geovanna", foto: "assets/fotos/alunos/geovana.jpg", destaque: "Representante da sala", recado: "Sou muito feliz e grata por ter tido o senhor como meu professor! Obrigada por todos os momentos que compartilhamos, por cada conversa, pelas fofocas, pelas risadas e por todos os conselhos. Obrigada também por ter despertado em mim essa paixão pelo TI e por tornar os dias mais leves e divertidos. Vou levar comigo não só tudo o que aprendi em sala de aula, mas também cada momento e cada lembrança que construímos ao longo desse tempo. O senhor é muito especial e tenho certeza de que será sempre lembrado com muito carinho. Foi um privilégio ter sido sua aluna! Espero que saiba o quanto marcou minha trajetória e o quanto sou grata por isso. ❤️" },
    { nome: "Leciane", foto: "assets/fotos/alunos/leciane.jpg", recado: "Obrigada por todos os ensinamentos. Saiba que foi muito bom te ter como professor durante esses anos. Assim como a minha irmã, eu tive o privilégio de ter você como professor; você conseguia ser engraçado até quando passava dos limites com a gente (claro que, muitas vezes, você estava certo e a sala merecia a bronca), mas poder ouvir cada risada sua logo após as broncas era incrível. Vou guardar todas as aulas no meu coração, mesmo que eu não lembre da maioria, mas sempre vou lembrar que ter compartilhado esses anos com você foi maravilhoso.\nass. Leci" },
    { nome: "Pedro Xavier", foto: "assets/fotos/alunos/xavier.jpg", recado: "marcio foi um prazer ser seu aluno vc foi um otimo professor e quero ter vc como um amigo mais pra frente tmjj gordao vc ta no meu coraçao te considero um amigo do peito agr q acabou" },
    { nome: "Eros Max", foto: "assets/fotos/alunos/eros.jpg", recado: "Monjaro ❌️ Academia ✅" },
    { nome: "Vitor Garcia", foto: "assets/fotos/alunos/vitor.jpg", recado: "Márcio, sou muito grato por ter conhecido você e ter superado todas as coisas ótimas que eu já ouvia sobre sua pessoa quando eu sonhava em entrar no TI. O Senhor te usa para auxiliar e abençoar diariamente, seja em tratamento de professor ou em tratamento de amigo. A proximidade que você cria com os alunos é inexplicável e nós auxilia muito. Espero falar contigo mais vezes Maestro! ass: Vitor" },
    // recado escrito pelo Claude a pedido do próprio Gustavo (02/12/2026)
    { nome: "Gustavo Lima", foto: "assets/fotos/alunos/gustavo.jpg", recado: "Marcio, obrigado por esses três anos! Aprendi com você muito mais do que HTML, CSS e JavaScript: aprendi a não desistir quando o código não roda (e a ouvir um \"Rodou?\" logo depois 😂). Valeu pela paciência com a sala, pelas risadas e por todos os conselhos. Você foi muito mais que um professor, foi um amigo pra turma toda. Vou levar suas aulas comigo pra sempre. Tmj, professor!\nass: Gustavo" },
    { nome: "Pietra", foto: "assets/fotos/alunos/pietra.jpg", recado: "Obrigado pelos seus ensinamentos e didáticas Marcio. Você é um professor muito bom" },
    { nome: "Brandão", foto: "assets/fotos/alunos/brandao.jpg", recado: "Obrigado pelos ensinamentos e aprendizado Márcio, saiba que levarei todos  os aprendizados para a minha vida. Sentirei saudade de encher o seu saco todos os dias e ficar apertando sua teta kkkkkkkkkkkk. Um abraço Marcinho, que Deus te abençoe sempre🫂 - Brandão" },
    { nome: "Brenno", foto: "assets/fotos/alunos/brenno.jpg", recado: "Márcio, obrigado por todos os momentos, pelos ensinamentos e por fazer parte da minha jornada. Obrigado também pelas conversas, risadas e até pelo churrasco na sua casa! Agora, vamos celebrar juntos o encerramento dessa etapa tão especial. Espero que você tenha muito sucesso e saiba o quanto foi importante para nós. Obrigado por tudo!" },
    // Chaves (Felipe Lorenzo Chaves) mandou por áudio: transcrição do WhatsApp revisada pelo Claude (02/12/2026)
    { nome: "Chaves", foto: "assets/fotos/alunos/chaves.jpg", recado: "Quero agradecer por tudo que aconteceu nesses três anos. Obrigado pelas aulas, pela paciência, pelo menos comigo, né? Agradeço pelos ensinamentos. Sei que às vezes a gente pode ter exagerado durante os momentos de aula, zoado um pouco, perdido um pouco a linha, você também perdeu a linha com a gente e tal, mas eu gostei muito de ter tido aula com você. E fico feliz de ter conseguido aprender tanto nesses três anos, mesmo algumas pessoas acabando não gostando do jeito de tudo. Eu curti bastante, mesmo sendo bem difícil em alguns momentos, tipo a prova do primeiro ano que tinha que escrever, Deus me livre, hein! Mas foi boa, foi bom pra memorizar e guardar o conteúdo. Agradeço por tudo, então é isso. Obrigado, Marcio, estamos juntos!" },
    { nome: "Kauan", foto: "assets/fotos/alunos/kauan.jpg", recado: "Eai, rena de Natal, pet do papai noel!! Tudo bem? Muito obrigado por esse período que esteve conosco, nos ajudando e ensinando a matéria, que ano que vem você venha ter mais paciência, mais calma, que não se estresse !! Que Deus abençoe você e sua família, fica com Deus Márcio!! Obrigado pelos estresses - brincadeira 😜 🫪. Que você e sua esposa venham ser felizes e que dê tudo certo na sua vida." },
    { nome: "Matheus Novaes", foto: "assets/fotos/alunos/novaes.jpg", recado: "Obrigado por todos os ensinamentos" },
    // Masson = Matheus Masson
    { nome: "Masson", foto: "assets/fotos/alunos/masson.jpg", recado: "Márcio, eu agradeço muito por todos esses anos tendo aula com você, pude aprender muita coisa e a forma que você ensinava é o que deixava tudo mais fácil. Cada aula foi maravilhosa, tinha dia que a gente brincava, dava risada e se divertia muito, lembro até hoje de  quando você estava cantando uma música de Karaokê e deixou todos chocados de tão Bonito que cantou. Quero dizer que vou sentir muita saudade de você e agradeço muito por cada ensinamento e momentos engraçados." },
    { nome: "Pedro Henrique", foto: "assets/fotos/alunos/pedro-henrique.jpg", recado: "Professor Marcio, depois de 3 anos aguentando a gente, você merece até um prêmio KKKKK. Foram muitas aulas, trabalhos, códigos que não funcionavam e bugs que eu nem tinha paciência de fazer. Obrigado por todos os ensinamentos e pela paciência! Sentirei falta das suas aulas, mas acho que você vai sentir mais falta da gente (ou não kk). E vê se pega leve no mounjaro, professor!" },
    { nome: "Bryan", foto: "assets/fotos/alunos/bryan.jpg", recado: "Amo o meu xoxonho🩷" },
    { nome: "Victoria Duque", foto: "assets/fotos/alunos/victoria.jpg", recado: "Márcinhoooo, queria te agradecer por esses três anos e por tudo que você me ensinou ao longo desse tempo. Sou muito grata a Deus por ter colocado você na minha caminhada e por ter tido a oportunidade de ter você como professor. Obrigada por todos os momentos que vivemos, desde os aprendizados até as conversas e risadas durante as aulas.\nÉ muito estranho pensar que esse ciclo está chegando ao fim e que não teremos mais essa rotina. Com certeza, vou sentir muita saudade!\nObrigada por toda a paciência, por sempre tentar nos incentivar e por tornar esses três anos mais especiais. Tenho um carinho e uma admiração enormes por você e espero que saiba o quanto foi importante na minha trajetória.\nQue Deus continue abençoando muito a sua vida e te usando para fazer a diferença na vida de tantos outros alunos, assim como você fez na minha. Vou levar comigo muitos dos seus ensinamentos e, principalmente, as boas lembranças." },
    // Paulo = Paulo Henrique (da lista da turma)
    { nome: "Paulo", foto: "assets/fotos/alunos/paulo.jpg", recado: "Márcio, seu lindo\nMuito grato por ter tido você como professor, apesar de todas as reclamações sempre vi que o senhor era um bom professor e que me ensinou bastante com seu conteúdo de Desenvolvimento Web, no qual é um dos meus pontos mais fortes na área de T.I. Apesar das desavenças de não deixar eu mexer no celular e eu ter tomado suspensão por causa disso, sou grato ao senhor. Obrigado pelos ensinamentos da vida, das coisas boas que o senhor mesmo tinha dito que eu iria descobrir e pelas resenhas do cotidiano." }
  ],

  // A sala inteira (43), em ordem alfabética: aparece nos créditos do final
  turma: [
    "Ana Clara Botelho", "Arthur Moreira", "Arthur Sodré", "Brenno Sena", "Bryan Emerson",
    "Daniel Landim", "Davi Moisés Cratz", "Eloísa Cândido", "Erika Rodrigues", "Eros Max",
    "Eyshila", "Felipe Lorenzo Chaves", "Geovanna Rodrigues", "Gustavo Lima", "Gustavo Vinic",
    "Hellen", "Jéssica Caetano", "José Guilherme", "Kauan Ferreira", "Kauê Marques",
    "Leciane Leonardo", "Letícia Nascimento", "Luan Ferreira", "Luís Otávio", "Maria Eduarda Schilder",
    "Mariane Mendes", "Matheus Garcia", "Matheus Masson", "Matheus Novaes", "Matheus Souza",
    "Nathan Arkhanjo", "Otávio Lima", "Paulo Henrique", "Pedro Henrique", "Pedro Otávio",
    "Pedro Xavier", "Pietra Cavalcanti", "Raphael Brandão", "Sophia Batista", "Sophia Oliveira",
    "Thiago Tivium", "Victoria Duque", "Vitor Garcia"
  ],

  // Tarefa 5: a carta. Um item por parágrafo.
  // Escrita pelo Claude a pedido do Matheus, juntando o que os recados repetem (03/12/2026).
  carta: [
    "Marcio,",
    "Foram três anos de aulas, trabalhos, provas (inclusive aquela prova escrita do primeiro ano), códigos que não rodavam e um \"Rodou?\" logo em seguida. A gente brincou, exagerou e levou bronca, e quase sempre merecia. Mas depois de cada bronca vinha a sua risada, e é disso que a gente mais vai lembrar.",
    "Você ensinou muito mais do que HTML, CSS e JavaScript. Ensinou a não desistir quando o código quebra, despertou em muita gente a paixão pelo TI e foi, ao mesmo tempo, professor, conselheiro e amigo. Teve conversa, fofoca e um karaokê que deixou todo mundo de boca aberta.",
    "Obrigado pela paciência (a gente sabe que precisou de muita), por acreditar na turma e por aceitar ser o nosso paraninfo. Que Deus abençoe você e sua família sempre.",
    "Com carinho, 31C TIGERS 🐯"
  ],

  // Final
  fotoDaTurma: "assets/fotos/turma.jpg",   // a foto principal da turma (na escadaria)
  // recadoDaTurma: "texto" (opcional) = cena de recado no final, entre a foto e os créditos. Parágrafos separados por linha em branco.
  // Tirado em 03/12: o texto virou a carta da tarefa 5, e repetir no final ficaria igual.
  // Créditos: primeiro "Site desenvolvido por: <autor>", some de leve, e os nomes sobem com o título em cima.
  // comando: linha pequena estilo terminal em cima do título ("" para não mostrar).
  creditos: { autor: "Matheus Garcia", comando: "", titulo: "Elenco principal" },   // título escolhido pelo Matheus (03/12)
  toque: "assets/toque.m4a",   // toque da chamada ("Standard Ring", arquivo que o Matheus mandou). "" = toque feito no navegador
  musica: ""                // ex.: "assets/musica.mp3"
};
