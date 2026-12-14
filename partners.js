// Lista de parceiros com cupom. Cada item vira uma página: o "slug" é o endereço
// ("" = página principal "/", "neres" = "/neres", e assim por diante).
//
// Para criar um cupom novo: copie um bloco, troque os dados e rode `npm run build`.
// O card do topo pode ser:
//   - uma imagem pronta (campo "image"), como Growth, Neres e Crown; ou
//   - um card feito em código (campo "card"), sem precisar de arte, como a Acostamento.
//     Cores do card: crie um tema ".theme-<slug>" no style.css (opcional).
// O código do cupom fica à mostra na arte (camada "reveal.code") e no botão "Copiar cupom".
// Abrir a loja ou só copiar: é automático. Se o "destUrl" tem o cupom no link
// (ex.: ?cupom=MECABO), o clique copia e abre a loja. Se é só o endereço da loja,
// o clique apenas copia o cupom. Ajuste copyLabel/copiedLabel de acordo.

const SITE_URL = 'https://tiago-mecabo.vercel.app';

module.exports.SITE_URL = SITE_URL;

module.exports.partners = [
  {
    slug: '',
    partnerId: 'growth_supplements',
    brandName: 'Growth',
    coupon: 'TIAGOMECABO',
    destUrl: 'https://www.gsuplementos.com.br/?cupom=tiagomecabo',
    pageTitle: 'Tiago Mecabô | Cupom Growth TIAGOMECABO e Treinador de Corrida',
    metaDescription: 'Use o cupom TIAGOMECABO na Growth Supplements com desconto oficial do treinador de corrida Tiago Mecabô. Assessoria de corrida personalizada, fortalecimento e Protocolo Corra Mais Rápido.',
    keywords: 'cupom growth, TIAGOMECABO, cupom de desconto growth, tiago mecabo, treinador de corrida, assessoria de corrida, corra mais rápido',
    ogDescription: 'Use o cupom TIAGOMECABO na Growth Supplements. Assessoria e programas de corrida com Tiago Mecabô.',
    offerName: 'Cupom de Desconto Growth Supplements TIAGOMECABO',
    offerDescription: 'Cupom oficial TIAGOMECABO para desconto em suplementos e Whey Protein na Growth Supplements.',
    badgeHtml: 'Cupom <strong>TIAGOMECABO</strong> verificado e ativo hoje na Growth',
    srText: 'Cupom de Desconto Growth Supplements: TIAGOMECABO - Transforme seus treinos e acelere os seus resultados. Clique e aproveite no site oficial da Growth.',
    // Revelação na arte (px na imagem 1376x774): caixa do código e botão da arte
    reveal: {
      code: { x: 836, y: 392, w: 444, h: 68, bg: '#f4f1ee', color: '#b3001b', radius: 12 },
      button: { x: 822, y: 482, w: 471, h: 80, bg: '#1f7a4c', color: '#ffffff', radius: 16 },
    },
    image: {
      src: 'assets/img/growth-cupom.webp',
      og: 'assets/img/growth-cupom.png',
      width: 1376,
      height: 774,
      alt: 'Growth Supplements - Cupom de Desconto TIAGOMECABO - Whey Protein e Suplementos',
    },
    theme: '',
    copyLabel: 'E IR PARA A GROWTH',
    copiedLabel: 'COPIADO! ABRINDO A GROWTH...',
    toastStore: 'Growth',
    legalStore: 'Growth Supplements (gsuplementos.com.br)',
    legalProducts: ' dos suplementos',
  },
  {
    slug: 'neres',
    partnerId: 'neres_brasil',
    brandName: 'Neres Brasil',
    coupon: 'MECABO',
    destUrl: 'https://neresbrasil.com.br/',
    pageTitle: 'Tiago Mecabô | Cupom Neres Brasil MECABO (Até 15% OFF + Frete Grátis)',
    metaDescription: 'Use o cupom MECABO na Neres Brasil e ganhe até 15% OFF + Frete Grátis para todo o Brasil. Desconto oficial do treinador Tiago Mecabô em produtos Neres Brasil.',
    keywords: 'cupom neres brasil, MECABO, cupom de desconto neres brasil, neres brasil frete gratis, aparador neres brasil, tiago mecabo',
    ogDescription: 'Use o cupom MECABO na Neres Brasil: Até 15% OFF + Frete Grátis para todo o Brasil.',
    offerName: 'Cupom de Desconto Neres Brasil MECABO - Até 15% OFF e Frete Grátis',
    offerDescription: 'Cupom oficial MECABO para até 15% de desconto e Frete Grátis para todo o Brasil na Neres Brasil.',
    badgeHtml: 'Cupom <strong>MECABO</strong> ativo hoje: Até 15% OFF + Frete Grátis na Neres Brasil',
    srText: 'Cupom de Desconto Neres Brasil: MECABO - Até 15% OFF e Frete Grátis para todo o Brasil. Clique e aproveite no site oficial da Neres Brasil.',
    reveal: {
      code: { x: 950, y: 416, w: 350, h: 52, bg: '#f6f1e3', color: '#0e3b2a', radius: 8 },
      button: { x: 803, y: 565, w: 507, h: 103, bg: '#146342', color: '#ffffff', radius: 18 },
    },
    image: {
      src: 'assets/img/neres-cupom.webp',
      og: 'assets/img/neres-cupom.png',
      width: 1376,
      height: 774,
      alt: 'Neres Brasil - Cupom de Desconto MECABO - Até 15% OFF e Frete Grátis para todo o Brasil',
    },
    theme: 'neres-theme',
    copyLabel: 'DA NERES BRASIL',
    copiedLabel: 'COPIADO! COLE NO CARRINHO DA NERES BRASIL',
    toastStore: 'Neres Brasil',
    legalStore: 'Neres Brasil (neresbrasil.com.br)',
    legalProducts: '',
  },
  {
    slug: 'crown',
    partnerId: 'crown_training',
    brandName: 'Crown Training',
    coupon: 'MECABO',
    destUrl: 'https://www.crowntraining.com.br/?CUPOM=MECABO',
    pageTitle: 'Tiago Mecabô | Cupom Crown Training MECABO (Roupas de Treino com Desconto)',
    metaDescription: 'Use o cupom MECABO na Crown Training e ganhe desconto oficial do treinador Tiago Mecabô em roupas de treino, camisetas Dry Fit, regatas e bermudas de alta performance.',
    keywords: 'cupom crown training, MECABO, cupom de desconto crown training, crown training roupas de treino, camisetas dry fit crown training, tiago mecabo',
    ogDescription: 'Use o cupom MECABO na Crown Training para desconto oficial em roupas de treino de alta performance.',
    offerName: 'Cupom de Desconto Crown Training MECABO',
    offerDescription: 'Cupom oficial MECABO para desconto em roupas de treino de alta performance na Crown Training.',
    badgeHtml: 'Cupom <strong>MECABO</strong> verificado e ativo hoje na Crown Training',
    srText: 'Cupom de Desconto Crown Training: MECABO - Roupas de treino de alta performance com desconto. Clique e aproveite no site oficial da Crown Training.',
    reveal: {
      code: { x: 822, y: 416, w: 470, h: 106, bg: '#14110a', color: '#f5c85c', radius: 14 },
      button: { x: 820, y: 606, w: 474, h: 88, bg: '#f5c85c', color: '#14110a', radius: 16 },
    },
    image: {
      src: 'assets/img/crown-cupom.webp',
      og: 'assets/img/crown-cupom.png',
      width: 1376,
      height: 774,
      alt: 'Crown Training - Cupom de Desconto MECABO - Roupas de Treino de Alta Performance',
    },
    theme: 'crown-theme',
    copyLabel: 'E IR PARA A CROWN TRAINING',
    copiedLabel: 'COPIADO! ABRINDO CROWN TRAINING...',
    toastStore: 'Crown Training',
    legalStore: 'Crown Training (crowntraining.com.br)',
    legalProducts: '',
  },
  {
    slug: 'acostamento',
    partnerId: 'acostamento',
    brandName: 'Acostamento',
    coupon: 'MECABO',
    destUrl: 'https://www.acostamento.com.br/',
    pageTitle: 'Tiago Mecabô | Cupom Acostamento MECABO (10% OFF em Moda Masculina e Feminina)',
    metaDescription: 'Use o cupom MECABO na Acostamento e ganhe 10% de desconto oficial do treinador Tiago Mecabô em camisetas, polos, calças, jaquetas, tênis e moda masculina e feminina.',
    keywords: 'cupom acostamento, MECABO, cupom de desconto acostamento, acostamento 10% off, acostamento moda masculina, tiago mecabo',
    ogDescription: 'Use o cupom MECABO na Acostamento e ganhe 10% OFF em moda masculina e feminina.',
    offerName: 'Cupom de Desconto Acostamento MECABO - 10% OFF',
    offerDescription: 'Cupom oficial MECABO para 10% de desconto em moda masculina e feminina na Acostamento.',
    badgeHtml: 'Cupom <strong>MECABO</strong> ativo hoje: 10% OFF na Acostamento',
    srText: 'Cupom de Desconto Acostamento: MECABO - 10% OFF em moda masculina e feminina. Clique e aproveite no site oficial da Acostamento.',
    reveal: {
      code: { x: 822, y: 398, w: 480, h: 86, bg: '#0b0b0b', color: '#f5f2ea', radius: 14 },
      button: { x: 818, y: 618, w: 492, h: 72, bg: '#f5f2ea', color: '#0b0b0b', radius: 36 },
    },
    image: {
      src: 'assets/img/acostamento-cupom.webp',
      og: 'assets/img/acostamento-cupom.png',
      width: 1376,
      height: 774,
      alt: 'Acostamento - Cupom de Desconto MECABO - 10% de desconto em roupas de alto padrão',
    },
    theme: 'acostamento-theme',
    copyLabel: 'DA ACOSTAMENTO',
    copiedLabel: 'COPIADO! COLE NO CARRINHO DA ACOSTAMENTO',
    toastStore: 'Acostamento',
    legalStore: 'Acostamento (acostamento.com.br)',
    legalProducts: '',
  },
];
