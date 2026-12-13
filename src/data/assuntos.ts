// Conteúdo das páginas de assunto (/assuntos/...).
// Cada assunto junta os artigos do blog, as Dicas rápidas e as perguntas frequentes do mesmo tema.
// As dicas entram sozinhas, pelo campo "assuntos" de cada dica em src/data/dicas.ts.

export type Assunto = {
  id: string;            // o mesmo id usado nas dicas
  slug: string;          // endereço da página: /assuntos/<slug>
  nome: string;
  chamada: string;       // frase curta para os cartões e para o Google
  texto: string[];       // parágrafos de abertura da página
  artigos: string[];     // nome dos arquivos em src/content/blog, sem .md
  perguntas: { id: string; pergunta: string }[]; // perguntas da página /faq
};

export const assuntosPaginas: Assunto[] = [
  {
    id: 'registro',
    slug: 'registro-e-matricula',
    nome: 'Registro e matrícula',
    chamada: 'Matrícula, escritura, registro e averbação: o que cada um faz e por que o registro decide quem é o dono.',
    texto: [
      'A matrícula é o documento do imóvel no Cartório de Registro de Imóveis. Ela mostra quem é o dono, o que foi construído e o que mudou ao longo do tempo.',
      'É o registro na matrícula que torna alguém proprietário. Pagar e assinar o contrato não bastam, e o que não foi registrado ou averbado costuma aparecer na hora de vender, financiar ou deixar o imóvel de herança.',
    ],
    artigos: ['paguei-tudo-pelo-imovel-mas-ainda-nao-sou-dono', 'due-diligence-imobiliaria-historia-juridica-do-imovel'],
    perguntas: [
      { id: 'escritura-e-registro', pergunta: 'Qual a diferença entre escritura e registro de imóvel?' },
      { id: 'posse-e-propriedade', pergunta: 'Qual a diferença entre posse e propriedade de um imóvel?' },
      { id: 'contrato-de-gaveta', pergunta: 'O que é um contrato de gaveta e ele tem valor legal?' },
    ],
  },
  {
    id: 'compra',
    slug: 'compra-e-venda',
    nome: 'Compra e venda',
    chamada: 'O que conferir antes de fechar negócio, quais custos vêm além do preço e o passo que falta depois de pagar.',
    texto: [
      'Antes de falar de preço, vale entender a situação do imóvel e de quem vende, e conferir se o contrato traz tudo o que foi combinado.',
      'Comprar também tem custos além do valor do imóvel, como ITBI, escritura e registro. E, depois de pagar, ainda falta levar a compra ao cartório para o imóvel ficar no seu nome.',
    ],
    artigos: ['due-diligence-imobiliaria-historia-juridica-do-imovel', 'paguei-tudo-pelo-imovel-mas-ainda-nao-sou-dono'],
    perguntas: [
      { id: 'contrato-de-gaveta', pergunta: 'O que é um contrato de gaveta e ele tem valor legal?' },
      { id: 'escritura-e-registro', pergunta: 'Qual a diferença entre escritura e registro de imóvel?' },
      { id: 'adjudicacao-compulsoria', pergunta: 'O que é adjudicação compulsória?' },
      { id: 'o-que-e-itbi', pergunta: 'O que é ITBI e quando ele é cobrado?' },
    ],
  },
  {
    id: 'usucapiao',
    slug: 'usucapiao',
    nome: 'Usucapião',
    chamada: 'Como a posse de longo tempo pode virar propriedade, inclusive direto no cartório.',
    texto: [
      'A usucapião é o caminho para quem tem a posse de um imóvel há muito tempo, nas condições que a lei pede, transformar essa posse em propriedade.',
      'Em muitos casos ela pode ser feita direto no cartório, sem processo judicial. O tempo e as condições da posse, os documentos que mostram a sua relação com o imóvel e a situação da matrícula pesam na análise de cada caso.',
    ],
    artigos: ['morar-num-imovel-nao-significa-ser-dono'],
    perguntas: [
      { id: 'o-que-e-usucapiao', pergunta: 'O que é usucapião e quando posso pedir?' },
      { id: 'usucapiao-no-cartorio', pergunta: 'Posso fazer usucapião sem entrar na Justiça?' },
      { id: 'moro-sem-escritura', pergunta: 'Moro há anos num imóvel sem escritura. Tenho algum direito?' },
    ],
  },
  {
    id: 'regularizacao',
    slug: 'regularizacao',
    nome: 'Regularização',
    chamada: 'Quando a documentação não acompanha a realidade do imóvel, e os caminhos para colocar tudo em ordem.',
    texto: [
      'Um imóvel regularizado é aquele em que os documentos acompanham a realidade: ele está no nome de quem é dono, o que foi construído aparece na matrícula e não há pendências escondidas.',
      'Usucapião, adjudicação compulsória e Reurb são alguns dos caminhos. A escolha depende de cada situação, e o primeiro passo é entender como está a documentação.',
    ],
    artigos: ['due-diligence-imobiliaria-historia-juridica-do-imovel', 'morar-num-imovel-nao-significa-ser-dono'],
    perguntas: [
      { id: 'moro-sem-escritura', pergunta: 'Moro há anos num imóvel sem escritura. Tenho algum direito?' },
      { id: 'reurb', pergunta: 'O que é regularização fundiária urbana (Reurb)?' },
      { id: 'adjudicacao-compulsoria', pergunta: 'O que é adjudicação compulsória?' },
      { id: 'tempo-para-regularizar', pergunta: 'Quanto tempo leva para regularizar um imóvel?' },
    ],
  },
  {
    id: 'impostos',
    slug: 'iptu-e-itbi',
    nome: 'IPTU e ITBI',
    chamada: 'Os dois impostos da prefeitura que aparecem na compra e na regularização do imóvel.',
    texto: [
      'O ITBI é o imposto da prefeitura cobrado quando o imóvel é transferido numa compra. O IPTU é o imposto anual da prefeitura sobre o imóvel.',
      'Os dois aparecem na compra, na regularização e na hora de pedir certidões. Débitos em aberto podem travar o processo, por isso vale conferir a situação antes.',
    ],
    artigos: [],
    perguntas: [
      { id: 'o-que-e-itbi', pergunta: 'O que é ITBI e quando ele é cobrado?' },
      { id: 'contestar-itbi', pergunta: 'Posso contestar o valor do ITBI cobrado pela prefeitura?' },
    ],
  },
];
