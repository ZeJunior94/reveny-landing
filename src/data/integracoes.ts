// Páginas de integração (reveny.com.br/integracoes/<slug>/).
// Regra: só o que a integração faz HOJE no produto. Mudou no app, muda aqui.

export interface Integracao {
  slug: string;
  nome: string;
  tipo: 'Loja virtual' | 'Ferramenta de envio';
  /** <title> da página (até ~60 caracteres) */
  titulo: string;
  /** meta description (até ~160 caracteres) */
  descricao: string;
  /** H1 */
  h1: string;
  /** resposta direta logo abaixo do H1 (o trecho que o Google e as IAs citam) */
  resposta: string;
  recursos: { titulo: string; texto: string }[];
  conectar: { passos: string[]; nota?: string };
  plano: string;
  faq: { q: string; a: string }[];
}

export const INTEGRACOES: Integracao[] = [
  {
    slug: 'nuvemshop',
    nome: 'Nuvemshop',
    tipo: 'Loja virtual',
    titulo: 'E-mail marketing para Nuvemshop com IA | Reveny',
    descricao: 'Conecte sua loja Nuvemshop à Reveny e crie e-mails de marketing com os produtos, fotos e preços reais da loja, em minutos e com a cara da marca.',
    h1: 'E-mail marketing para lojas Nuvemshop, com os produtos reais da loja',
    resposta: 'A Reveny se conecta à sua loja Nuvemshop e cria campanhas de e-mail marketing com os produtos, fotos e preços que estão na loja. Você pede a campanha (pelo link do produto ou só pelo nome) e recebe o e-mail pronto, com banner, texto e vitrine de produtos, no visual da marca.',
    recursos: [
      { titulo: 'Produto pelo link ou pelo nome', texto: 'Cole o link de um produto ou escreva "campanha da camiseta X". A Reveny encontra o produto na loja e traz nome, fotos, preço e preço promocional.' },
      { titulo: 'O catálogo da loja inteira', texto: 'A Reveny lê todos os produtos da loja e mantém a lista atualizada sozinha, todo dia de madrugada. Na hora de criar, ela já sabe o que existe e o que está em promoção.' },
      { titulo: 'Banner com a foto real', texto: 'O banner do e-mail é montado com a foto do produto da loja, não com uma imagem inventada. O que o cliente vê no e-mail é o que ele encontra no site.' },
      { titulo: 'Vendas da loja no painel', texto: 'Com a loja conectada, a aba Relatórios mostra pedidos, faturamento e ticket médio, pra você decidir as próximas campanhas com números da própria loja.' },
    ],
    conectar: {
      passos: [
        'Na Reveny, abra Configurações e a aba Integrações.',
        'Escolha a marca (cada marca conecta a sua loja).',
        'Clique em "Conectar loja Nuvemshop" e autorize o acesso na tela da Nuvemshop.',
        'Pronto: a loja aparece como conectada e os produtos passam a vir direto dela.',
      ],
      nota: 'A Reveny só lê dados da loja. Ela não muda produtos, preços nem pedidos.',
    },
    plano: 'A conexão com a Nuvemshop funciona em todos os planos, inclusive no Gratuito.',
    faq: [
      { q: 'Preciso conectar a loja para usar a Reveny com Nuvemshop?', a: 'Não é obrigatório. Na maioria das lojas a Reveny consegue ler o produto pelo link público. Conectar deixa tudo mais rápido e confiável: o catálogo inteiro, o preço sempre certo e as vendas da loja nos relatórios.' },
      { q: 'A Reveny altera alguma coisa na minha loja?', a: 'Não. O acesso é só de leitura: produtos, categorias e pedidos. Nada é criado ou alterado na loja.' },
      { q: 'O e-mail sai pela Nuvemshop?', a: 'Não. A Reveny cria o e-mail. O envio acontece na ferramenta de envio da marca: a Reveny manda o rascunho direto para o Klaviyo ou a Flowbiz, ou você exporta o HTML para a ferramenta que já usa.' },
      { q: 'Dá para conectar várias lojas Nuvemshop na mesma conta?', a: 'Sim. Cada marca da conta conecta a sua própria loja. É assim que as agências usam: uma conta, várias marcas, cada uma com a sua loja.' },
    ],
  },
  {
    slug: 'klaviyo',
    nome: 'Klaviyo',
    tipo: 'Ferramenta de envio',
    titulo: 'Criar e-mails para o Klaviyo com IA, em português | Reveny',
    descricao: 'A Reveny cria o e-mail com IA e manda a campanha em rascunho direto para o Klaviyo, com assunto, público e remetente. Você só revisa e agenda.',
    h1: 'Crie e-mails com IA e mande a campanha pronta para o Klaviyo',
    resposta: 'A Reveny cria o e-mail de marketing com IA, no visual da marca, e manda a campanha em rascunho direto para o Klaviyo, já com assunto, pré-header, remetente e público escolhidos. Ela nunca dispara nada: você revisa no Klaviyo e agenda quando quiser.',
    recursos: [
      { titulo: 'Campanha em rascunho, pronta para revisar', texto: 'O e-mail vai para o Klaviyo como campanha em rascunho: HTML, assunto, pré-header, remetente e a lista ou segmento que você escolheu. O envio continua na sua mão.' },
      { titulo: 'Sem copiar e colar HTML', texto: 'Nada de exportar o código e montar a campanha do zero. O link de descadastro do Klaviyo entra sozinho no e-mail.' },
      { titulo: 'Resultados de cada campanha', texto: 'A aba Relatórios traz aberturas, cliques e receita das campanhas da marca, lidos direto do Klaviyo.' },
      { titulo: 'Olho nas automações', texto: 'A Reveny lê os fluxos de automação da conta e aponta o que falta ou está fraco, como boas-vindas e carrinho abandonado.' },
    ],
    conectar: {
      passos: [
        'No Klaviyo, crie uma chave privada de API (Settings → API keys → Create Private API Key).',
        'Dê acesso completo (Full) a Campaigns e Templates, e acesso de leitura (Read) a Lists, Segments, Metrics, Flows e Accounts.',
        'Na Reveny, abra Configurações, a aba Integrações e escolha a marca.',
        'Cole a chave no campo do Klaviyo, preencha o remetente e clique em "Conectar Klaviyo".',
      ],
      nota: 'A chave fica guardada só no servidor da Reveny. Na tela aparecem apenas os últimos caracteres.',
    },
    plano: 'Mandar o rascunho para o Klaviyo faz parte dos planos pagos (Core, Pro e Sob medida). No Gratuito, você cria o e-mail e exporta o HTML.',
    faq: [
      { q: 'A Reveny envia a campanha pelo Klaviyo?', a: 'Não. Ela só cria a campanha em rascunho. Quem revisa, agenda e envia é você, dentro do Klaviyo.' },
      { q: 'O e-mail fica em português?', a: 'Sim. A Reveny escreve em português do Brasil, no tom de voz da marca, e o editor também é todo em português.' },
      { q: 'Posso editar o e-mail antes de mandar para o Klaviyo?', a: 'Sim. Você ajusta tudo no editor visual da Reveny (texto, imagens, produtos, botões) e só depois manda o rascunho.' },
      { q: 'Funciona para agências com várias contas Klaviyo?', a: 'Sim. Cada marca da Reveny conecta a sua própria conta do Klaviyo, com a sua chave.' },
    ],
  },
  {
    slug: 'flowbiz',
    nome: 'Flowbiz',
    tipo: 'Ferramenta de envio',
    titulo: 'Criar e-mails para a Flowbiz com IA | Reveny',
    descricao: 'A Reveny cria o e-mail com IA e manda a campanha em rascunho direto para a Flowbiz da marca, com público e remetente. Sem copiar HTML.',
    h1: 'Crie e-mails com IA e mande a campanha pronta para a Flowbiz',
    resposta: 'A Reveny cria o e-mail de marketing com IA, no visual de cada marca, e manda a campanha em rascunho direto para a Flowbiz, com o público e o remetente escolhidos. Nada é disparado: a equipe revisa na Flowbiz e agenda o envio.',
    recursos: [
      { titulo: 'Rascunho direto na Flowbiz', texto: 'O e-mail chega na Flowbiz como campanha em rascunho, com a lista ou o segmento que você escolheu. Sem baixar HTML e sem montar campanha na mão.' },
      { titulo: 'Descadastro e nome do contato no lugar certo', texto: 'O link de descadastro exigido pela Flowbiz e o nome do contato entram no e-mail sozinhos.' },
      { titulo: 'Peça a campanha no Claude', texto: 'Com o MCP da Reveny, a equipe pede a campanha numa conversa com o Claude e o rascunho já cai na Flowbiz.' },
      { titulo: 'Resultados e automações', texto: 'A aba Relatórios traz o desempenho das campanhas e uma leitura das automações da conta, com o que vale melhorar.' },
    ],
    conectar: {
      passos: [
        'Pegue com a Flowbiz o endereço da API e a chave da API da conta da marca.',
        'Na Reveny, abra Configurações, a aba Integrações e escolha a marca.',
        'No quadro da Flowbiz, cole o endereço e a chave e preencha o nome e o e-mail do remetente.',
        'Clique em "Conectar Flowbiz". A Reveny testa a conexão antes de salvar.',
      ],
      nota: 'A chave fica guardada só no servidor da Reveny. Na tela aparecem apenas os últimos caracteres.',
    },
    plano: 'Mandar o rascunho para a Flowbiz faz parte dos planos pagos (Core, Pro e Sob medida). No Gratuito, você cria o e-mail e exporta o HTML.',
    faq: [
      { q: 'A Reveny dispara a campanha pela Flowbiz?', a: 'Não. Ela só cria o rascunho. O envio é feito pela sua equipe, dentro da Flowbiz.' },
      { q: 'Funciona para agência com várias contas na Flowbiz?', a: 'Sim. Cada marca da Reveny conecta a sua própria conta da Flowbiz.' },
      { q: 'Posso ajustar o e-mail antes de mandar?', a: 'Sim. Tudo é editável no editor visual da Reveny antes de o rascunho ir para a Flowbiz.' },
      { q: 'Preciso saber programar para conectar?', a: 'Não. É só colar o endereço e a chave da API num formulário. A Reveny testa a conexão e avisa se algo estiver errado.' },
    ],
  },
];

/** Integrações sem página própria ainda (aparecem só na lista). */
export const OUTRAS = {
  integradas: [
    { nome: 'Martz', texto: 'Lê pedidos e clientes da Martz para os relatórios de CRM da marca.' },
    { nome: 'Magazord', texto: 'Lê produtos, fotos e preços da loja pelo link.' },
    { nome: 'Google Shopping', texto: 'Lê o catálogo de produtos pelo feed do Google Shopping.' },
  ],
  emLiberacao: ['Shopify', 'VTEX', 'Uappi', 'Wbuy', 'GA4'],
};
