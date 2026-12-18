/**
 * CONFIGURAÇÃO CENTRAL — personalize este arquivo para cada cliente.
 * Não coloque dados sensíveis. Preencha apenas informações públicas e confirmadas.
 */
const CONFIG = {
  tema: 'padaria', // padaria | cafeteria | confeitaria
  siteUrl: '', // Ex.: https://www.seudominio.com.br (sem barra final)
  imagemCompartilhamento: './imagens/og-image.jpg',
  demonstracao: true, // true impede dados fictícios de serem publicados como dados estruturados
  negocio: {
    nome: 'Trigo & Torra',
    descricao: 'Padaria e cafeteria de bairro. Pão quente, café coado e encomendas sob medida.',
    tipo: 'Bakery',
    whatsapp: '5511999999999', // DDI + DDD + número, somente dígitos
    fuso: 'America/Sao_Paulo',
    endereco: 'Rua das Palmeiras, 123, Bairro Jardim, Cidade - UF',
    telefone: '+55 (11) 99999-9999',
    email: '',
    instagram: '',
    facebook: '',
    latitude: '',
    longitude: '',
    mapaUrl: '', // URL opcional do Google Maps para incorporar; vazio oculta o mapa
    logo: './imagens/logo.svg',
    slogan: 'Pão quente de manhã. Café coado o dia inteiro.',
    historiaTitulo: 'Uma padaria que conhece o freguês pelo nome',
    historia: [
      'Conte aqui a história real do estabelecimento.',
      'Apresente os diferenciais, os produtos e o atendimento.'
    ]
  },
  seo: {
    titulo: '',
    descricao: '',
    imagemCompartilhamento: './imagens/og-image.jpg',
    autor: ''
  },
  horarios: {
    0: [7, 14], 1: [6, 20], 2: [6, 20], 3: [6, 20],
    4: [6, 20], 5: [6, 20], 6: [6, 20]
  },
  excecoes: {
    // '2027-12-25': null,
    // '2027-12-24': [6, 14]
  },
  tiposEncomenda: [
    { nome: 'Bolo de aniversário', antecedenciaDias: 2 },
    { nome: 'Caixa de salgados', antecedenciaDias: 1 },
    { nome: 'Cesta de café da manhã', antecedenciaDias: 1 },
    { nome: 'Pães para evento', antecedenciaDias: 1 },
    { nome: 'Outro pedido', antecedenciaDias: 0 }
  ],
  fornadas: [
    { hora: '06:00', dias: [1, 2, 3, 4, 5, 6], titulo: 'Pão francês e pão de sal', descricao: 'A primeira fornada, crocante por fora e macia por dentro.' },
    { hora: '07:30', dias: [0, 1, 2, 3, 4, 5, 6], titulo: 'Croissants e folhados', descricao: 'Manteiga de verdade, massa folhada no ponto.' },
    { hora: '10:00', dias: [0, 1, 2, 3, 4, 5, 6], titulo: 'Pão de queijo', descricao: 'Quentinho para acompanhar o café.' },
    { hora: '12:00', dias: [0, 1, 2, 3, 4, 5, 6], titulo: 'Focaccia e fermentação natural', descricao: 'Pães assados para o almoço.' },
    { hora: '15:30', dias: [1, 2, 3, 4, 5, 6], titulo: 'Bolos e tortas', descricao: 'Opções para o café da tarde.' },
    { hora: '17:30', dias: [1, 2, 3, 4, 5, 6], titulo: 'Segunda fornada de pão francês', descricao: 'Pão fresco para levar para casa.' }
  ],
  categorias: [
    { id: 'padaria', nome: 'Padaria', produtos: [
      { nome: 'Pão francês', descricao: 'Casca fina, miolo aberto.', preco: 1.8, unidade: 'un.' },
      { nome: 'Baguete de fermentação natural', descricao: 'Fermentada por 24 horas.', preco: 12 },
      { nome: 'Pão de queijo', descricao: 'Polvilho azedo e queijo meia cura.', preco: 4.5, unidade: 'un.' },
      { nome: 'Focaccia de alecrim', descricao: 'Azeite, sal grosso e alecrim fresco.', preco: 9, unidade: 'fatia' },
      { nome: 'Pão de forma caseiro', descricao: 'Macio, sem conservantes.', preco: 18 },
      { nome: 'Croissant de manteiga', descricao: 'Folhado em 27 camadas.', preco: 11 }
    ]},
    { id: 'cafes', nome: 'Cafés', produtos: [
      { nome: 'Espresso', descricao: 'Blend da casa, torra média.', preco: 6 },
      { nome: 'Café coado', descricao: 'Passado na hora, no filtro de papel.', preco: 7 },
      { nome: 'Cappuccino', descricao: 'Espresso, leite vaporizado e cacau.', preco: 12 },
      { nome: 'Café com leite', descricao: 'Na xícara grande, do jeito de casa.', preco: 9 },
      { nome: 'Mocha', descricao: 'Espresso com chocolate meio amargo.', preco: 14 },
      { nome: 'Café gelado com laranja', descricao: 'Espresso, gelo e suco de laranja.', preco: 13 }
    ]},
    { id: 'doces', nome: 'Doces', produtos: [
      { nome: 'Bolo de fubá com goiabada', descricao: 'Receita de família, sai às 15h30.', preco: 10, unidade: 'fatia' },
      { nome: 'Bolo de cenoura com chocolate', descricao: 'Cobertura de brigadeiro cremoso.', preco: 11, unidade: 'fatia' },
      { nome: 'Torta de limão', descricao: 'Massa amanteigada e merengue maçaricado.', preco: 14, unidade: 'fatia' },
      { nome: 'Cookie de chocolate', descricao: 'Com pedaços de chocolate 70%.', preco: 9 },
      { nome: 'Pão de mel', descricao: 'Recheio de doce de leite.', preco: 8 }
    ]},
    { id: 'salgados', nome: 'Salgados', produtos: [
      { nome: 'Pão na chapa', descricao: 'Com manteiga, na chapa quente.', preco: 7 },
      { nome: 'Sanduíche de queijo e presunto', descricao: 'Pão de forma caseiro, queijo minas e presunto.', preco: 19 },
      { nome: 'Croissant de peru e requeijão', descricao: 'Salada de folhas e tomate.', preco: 21 },
      { nome: 'Quiche do dia', descricao: 'Pergunte no balcão qual é o sabor de hoje.', preco: 16 },
      { nome: 'Ovos mexidos com torrada', descricao: 'Dois ovos, manteiga e pão de fermentação natural.', preco: 18 }
    ]}
  ],
  combos: [
    { nome: 'Café da manhã', descricao: 'Café coado, pão na chapa, pão de queijo e suco do dia.', horario: 'Até 11h', preco: 24 },
    { nome: 'Almoço rápido', descricao: 'Sanduíche à escolha, suco natural e um cookie de sobremesa.', horario: '11h às 15h', preco: 32 },
    { nome: 'Café da tarde', descricao: 'Cappuccino e uma fatia de bolo ou torta do dia.', horario: 'A partir das 15h', preco: 21 }
  ]
};
