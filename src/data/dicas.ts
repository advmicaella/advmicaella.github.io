// Dados das Dicas rápidas, usados na página /dicas e nas páginas de cada assunto.

// Assuntos usados nos botões do topo.
export const assuntos = [
  { id: 'registro', nome: 'Registro e matrícula', slug: 'registro-e-matricula' },
  { id: 'compra', nome: 'Compra e venda', slug: 'compra-e-venda' },
  { id: 'usucapiao', nome: 'Usucapião', slug: 'usucapiao' },
  { id: 'regularizacao', nome: 'Regularização', slug: 'regularizacao' },
  { id: 'impostos', nome: 'IPTU e ITBI', slug: 'iptu-e-itbi' },
];

// Artigos do blog ligados às dicas.
export const artigos = {
  historia: { href: '/blog/due-diligence-imobiliaria-historia-juridica-do-imovel', titulo: 'O imóvel pode estar perfeito. A história dele, nem sempre.' },
  morar: { href: '/blog/morar-num-imovel-nao-significa-ser-dono', titulo: 'Morar num imóvel não significa ser dono — mas pode valer muito' },
  paguei: { href: '/blog/paguei-tudo-pelo-imovel-mas-ainda-nao-sou-dono', titulo: 'Paguei tudo pelo imóvel — mas ainda não sou dono?' },
};

// Para incluir uma dica nova: copie um bloco, troque o link, o título, o resumo e os assuntos.
// Os títulos e resumos saem das legendas dos posts. Ordem: do mais novo para o mais antigo.
export type Dica = { url: string; titulo: string; resumo: string; assuntos: string[]; artigo?: keyof typeof artigos };
export const dicas: Dica[] = [
  {
    url: 'https://www.instagram.com/p/DgyKzvRkr_p/',
    titulo: 'Esqueceram da documentação!',
    resumo: '5 sinais de que a documentação do imóvel pode ter pendências: compra sem registro, dívidas, obra fora da matrícula, metragem diferente e estado civil desatualizado.',
    assuntos: ['registro', 'regularizacao'],
  },
  {
    url: 'https://www.instagram.com/reel/DgvcLDNSbiq/',
    titulo: 'Comprou um imóvel? Ainda falta um passo',
    resumo: 'Escritura, ITBI e registro: os três passos para o imóvel ficar no seu nome. Sem o registro, quem comprou continua, no papel, sem ser o dono.',
    assuntos: ['compra', 'registro', 'impostos'],
    artigo: 'paguei',
  },
  {
    url: 'https://www.instagram.com/reel/DgvVzQDKG6X/',
    titulo: 'Dá para negociar a dívida de IPTU?',
    resumo: 'Alguns municípios têm programas de Refis, com desconto em juros e multas e parcelamento. Cada prefeitura define as regras, então vale conferir antes de pagar.',
    assuntos: ['impostos'],
  },
  {
    url: 'https://www.instagram.com/p/Dgqb3cbktYR/',
    titulo: 'IPTU, ITBI, escritura e registro: qual a diferença?',
    resumo: 'Os quatro nomes que aparecem na compra de um imóvel, um por um: dois impostos da prefeitura, o documento que formaliza a compra e o registro que passa o imóvel para o seu nome.',
    assuntos: ['impostos', 'compra', 'registro'],
  },
  {
    url: 'https://www.instagram.com/p/DghcLYXoGUZ/',
    titulo: 'Usucapião: 3 pontos que podem mudar o rumo da regularização',
    resumo: 'O tempo e as condições da posse, os documentos que mostram a sua relação com o imóvel e a situação da matrícula pesam na análise de cada caso.',
    assuntos: ['usucapiao', 'regularizacao'],
    artigo: 'morar',
  },
  {
    url: 'https://www.instagram.com/p/Dgdg88qIPfo/',
    titulo: 'Antes de assinar, confira estes 4 pontos no contrato',
    resumo: 'Assinar um contrato de compra e venda exige atenção aos detalhes. Confira se todas as informações e condições negociadas estão escritas corretamente.',
    assuntos: ['compra'],
    artigo: 'historia',
  },
  {
    url: 'https://www.instagram.com/reel/DgYbgX1qk85/',
    titulo: 'Dívida antiga de IPTU: confira antes de pagar',
    resumo: 'A cobrança de tributos tem prazo, e uma dívida antiga pode estar prescrita. Mas o prazo pode ser interrompido, então deixar o IPTU atrasar de propósito pode sair mais caro.',
    assuntos: ['impostos'],
  },
  {
    url: 'https://www.instagram.com/reel/DgVYBT_qDQT/',
    titulo: 'Comprar um imóvel tem custos além do preço',
    resumo: 'ITBI, escritura e registro entram na conta de quem compra. Os valores mudam conforme a cidade e o estado, e vale conferir a documentação antes de fechar.',
    assuntos: ['compra', 'impostos', 'registro'],
  },
  {
    url: 'https://www.instagram.com/p/DgOUEFtmR2j/',
    titulo: 'Em regularização? Olhe também o IPTU',
    resumo: 'Além dos documentos, o imóvel tem uma situação com a prefeitura. Vale conferir parcelas atrasadas, débitos de anos anteriores e cobranças em andamento.',
    assuntos: ['impostos', 'regularizacao'],
  },
  {
    url: 'https://www.instagram.com/reel/DgGkR1SK_xN/',
    titulo: 'Deixar o registro para depois pode sair caro',
    resumo: 'Sem o registro, a propriedade não passa para quem comprou, e isso atrapalha na hora de vender, financiar, transferir ou resolver uma herança.',
    assuntos: ['registro', 'regularizacao'],
    artigo: 'paguei',
  },
  {
    url: 'https://www.instagram.com/reel/DgB8tedO7ev/',
    titulo: 'CND: o IPTU em dia faz diferença',
    resumo: 'Para regularizar, muitas vezes pedem a certidão negativa de débitos. Com IPTU ou taxa de lixo em aberto, ela pode não sair, e cada débito precisa ser analisado.',
    assuntos: ['regularizacao', 'impostos'],
  },
  {
    url: 'https://www.instagram.com/reel/DgB16IWK1_c/',
    titulo: 'A matrícula é o espelho do imóvel',
    resumo: 'Ela precisa mostrar quem é o dono, o que foi construído e o que mudou. O que não foi registrado ou averbado aparece na hora de vender, financiar ou herdar.',
    assuntos: ['registro'],
  },
  {
    url: 'https://www.instagram.com/reel/DgBtlxCq3Zj/',
    titulo: 'Registrar tem custo. Não registrar também',
    resumo: 'Quando a matrícula não mostra a realidade do imóvel, o problema aparece na hora de financiar, vender ou deixar de herança.',
    assuntos: ['registro'],
    artigo: 'paguei',
  },
  {
    url: 'https://www.instagram.com/p/Df8BefEGZO_/',
    titulo: 'Como perder seu imóvel em 10 dias',
    resumo: 'Um guia às avessas com erros que deixam a documentação cheia de problemas, como deixar o registro para depois, não conferir a matrícula e combinar tudo só de boca.',
    assuntos: ['regularizacao', 'registro'],
  },
  {
    url: 'https://www.instagram.com/reel/Df5JjhzKep5/',
    titulo: 'Morar há 20 anos não faz de você o dono',
    resumo: 'Posse é o uso de fato do imóvel e é protegida pela lei. Propriedade só existe por inteiro com o registro no cartório. Dependendo do caso, a posse pode virar propriedade.',
    assuntos: ['usucapiao', 'registro'],
    artigo: 'morar',
  },
  {
    url: 'https://www.instagram.com/p/Df3CRNPmeTS/',
    titulo: 'Antes de falar de preço, peça 3 documentos',
    resumo: 'A matrícula atualizada, as certidões do vendedor e os comprovantes de IPTU e condomínio ajudam a entender a situação do imóvel e de quem vende.',
    assuntos: ['compra'],
    artigo: 'historia',
  },
  {
    url: 'https://www.instagram.com/p/DfYCZbpmQ3A/',
    titulo: 'Um problema, uma solução',
    resumo: 'Situações do dia a dia com imóveis que merecem atenção, cada uma com o problema e o caminho para resolver.',
    assuntos: ['regularizacao'],
  },
  {
    url: 'https://www.instagram.com/p/DfCNpLYoHba/',
    titulo: 'A documentação precisa acompanhar a realidade',
    resumo: 'Registro em nome de quem já faleceu, compra nunca levada ao cartório: o problema passa de geração em geração e aparece na hora de vender, transferir ou dividir.',
    assuntos: ['regularizacao', 'registro'],
  },
  {
    url: 'https://www.instagram.com/reel/De-zqpkOCym/',
    titulo: 'Matrícula, escritura, registro e averbação: não confunda',
    resumo: 'Cada documento tem uma função. A matrícula é o RG do imóvel, a escritura formaliza o negócio, o registro transfere a propriedade e a averbação atualiza a matrícula.',
    assuntos: ['registro'],
  },
  {
    url: 'https://www.instagram.com/reel/De-XOR6KoHR/',
    titulo: 'Seu imóvel está realmente regularizado?',
    resumo: 'Para vender, financiar ou deixar o imóvel para os filhos com tranquilidade, a documentação precisa estar em ordem. O primeiro passo é entender a situação dos documentos.',
    assuntos: ['regularizacao'],
  },
  {
    url: 'https://www.instagram.com/reel/De72qK6q4wA/',
    titulo: 'Seu imóvel pode estar irregular sem você saber',
    resumo: 'Pendências na documentação podem passar despercebidas e só aparecer numa venda ou transferência. A análise antes evita a surpresa.',
    assuntos: ['regularizacao'],
    artigo: 'historia',
  },
  {
    url: 'https://www.instagram.com/p/DesWwosmU9U/',
    titulo: 'Mora há anos no imóvel? Isso não faz dele seu',
    resumo: 'A usucapião depende de requisitos da lei. O tempo de posse conta, mas o tipo de usucapião, a forma da posse e a situação do imóvel também pesam.',
    assuntos: ['usucapiao'],
    artigo: 'morar',
  },
  {
    url: 'https://www.instagram.com/reel/DeiGYOUKViL/',
    titulo: 'Due diligence: antes de comprar ou regularizar',
    resumo: 'A análise jurídica dos documentos mostra a situação do imóvel, as pendências e os caminhos possíveis antes de uma decisão.',
    assuntos: ['compra', 'regularizacao'],
    artigo: 'historia',
  },
  {
    url: 'https://www.instagram.com/p/DeiBKRNGTUc/',
    titulo: 'O imóvel da família nunca foi para o seu nome?',
    resumo: 'O tempo de ocupação não quer dizer que a propriedade está regularizada. Isso pesa quando a família quer vender, financiar ou transferir.',
    assuntos: ['regularizacao'],
  },
  {
    url: 'https://www.instagram.com/reel/Dec3oaMq80b/',
    titulo: 'Repete comigo: morar 20 anos não faz a casa ser sua',
    resumo: 'O tempo de posse pode ser importante para a usucapião, mas sozinho não garante a propriedade. Posse e propriedade não são a mesma coisa.',
    assuntos: ['usucapiao'],
    artigo: 'morar',
  },
  {
    url: 'https://www.instagram.com/p/DeNWnavqqUk/',
    titulo: 'Documentação não é burocracia. É proteção',
    resumo: 'Imóveis que estão na família há décadas também precisam estar certos no papel, para vender, herdar ou financiar sem problema.',
    assuntos: ['regularizacao'],
  },
  {
    url: 'https://www.instagram.com/p/Dd4xkqhmQHx/',
    titulo: 'Ninguém imagina precisar de uma advogada imobiliária',
    resumo: 'Nem todo problema com imóvel começa com um grande conflito. Às vezes começa com um documento que não foi conferido ou uma situação de família que ficou pendente.',
    assuntos: ['regularizacao'],
  },
  {
    url: 'https://www.instagram.com/p/DdAbtQIFI9c/',
    titulo: 'Tenho contrato, pago IPTU e moro aqui. É minha?',
    resumo: 'Sem o registro no cartório, a propriedade não foi transferida, mesmo com contrato e impostos em dia. O primeiro passo é entender a situação real do imóvel.',
    assuntos: ['registro', 'compra'],
    artigo: 'paguei',
  },
  {
    url: 'https://www.instagram.com/reel/DcR9bKDKeEX/',
    titulo: 'Regularizar não é só reunir documentos',
    resumo: 'É preciso identificar o que está irregular, entender o que precisa ser feito e definir o caminho, antes de investir, vender ou transferir um imóvel.',
    assuntos: ['regularizacao'],
  },
  {
    url: 'https://www.instagram.com/p/DVdb2umDrai/',
    titulo: 'Na compra, a propriedade passa com o registro na matrícula',
    resumo: 'Morar há anos no imóvel ou ter um contrato particular não faz de alguém o proprietário. Na compra e venda, a propriedade passa ao comprador com o registro na matrícula.',
    assuntos: ['registro'],
    artigo: 'paguei',
  },
  {
    url: 'https://www.instagram.com/reel/DR0NQZpEk-3/',
    titulo: 'Por que guardar os documentos do seu imóvel',
    resumo: 'Contas de luz e água, comprovantes e papéis com seu nome e endereço ajudam a provar a posse, por exemplo na usucapião. Organize tudo em uma linha do tempo.',
    assuntos: ['usucapiao', 'regularizacao'],
  },
  {
    url: 'https://www.instagram.com/reel/DJIcj6IOuKi/',
    titulo: 'Usucapião extrajudicial: os requisitos',
    resumo: 'Dá para regularizar o imóvel direto no cartório, sem processo judicial, quando a posse, o tempo, o tipo de imóvel e os documentos cumprem o que a lei pede.',
    assuntos: ['usucapiao'],
  },
  {
    url: 'https://www.instagram.com/p/DIKpD2KoN-e/',
    titulo: 'Três etapas para regularizar seu imóvel pela usucapião',
    resumo: 'Para quem mora há anos no imóvel, já reformou e paga IPTU, mas ele ainda não está no seu nome.',
    assuntos: ['usucapiao'],
  },
];

export const nomeAssunto = (id: string) => assuntos.find(a => a.id === id)?.nome ?? id;
