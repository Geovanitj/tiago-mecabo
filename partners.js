// Lista de parceiros com cupom. Cada item vira uma página: o "slug" é o endereço
// ("growth" = "/growth", "neres" = "/neres", e assim por diante). A página principal "/"
// (slug "") não tem cupom (noCoupon): mostra só os cards de corrida.
//
// Para criar um cupom novo: copie um bloco, troque os dados e rode `npm run build`.
// O card do topo pode ser:
//   - uma imagem pronta (campo "image"), como Growth, Neres e Crown; ou
//   - um card feito em código (campo "card"), sem precisar de arte, como a Acostamento.
//     Cores do card: crie um tema ".theme-<slug>" no style.css (opcional).
// Com "hideCode: true" (todas as páginas) o código fica escondido até o clique em "Ver cupom",
// que é a conversão do Google Ads: não escreva o código em nenhum texto do parceiro.
// Sem "hideCode", o código fica à mostra e o botão vira "Copiar cupom".
// O clique só copia o cupom e a pessoa permanece na página (nenhum parceiro abre a loja).

const SITE_URL = 'https://tiago-mecabo.vercel.app';

module.exports.SITE_URL = SITE_URL;

module.exports.partners = [
  // Página principal "/": só os cards de corrida, sem cupom
  {
    slug: '',
    brandName: 'Página principal',
    noCoupon: true,
    pageTitle: 'Tiago Mecabô | Treinador de Corrida e Assessoria Personalizada',
    metaDescription: 'Treinador de corrida Tiago Mecabô: assessoria de corrida personalizada, fortalecimento para correr sem dor e Protocolo Corra Mais Rápido.',
    keywords: 'tiago mecabo, treinador de corrida, assessoria de corrida, planilha de corrida, fortalecimento para corrida, corra mais rápido',
    ogDescription: 'Assessoria de corrida personalizada, fortalecimento e programas de corrida com Tiago Mecabô.',
    legalProducts: '',
  },
  {
    slug: 'growth',
    partnerId: 'growth_supplements',
    brandName: 'Growth',
    coupon: 'TIAGOMECABO',
    hideCode: true,
    destUrl: 'https://www.gsuplementos.com.br/?cupom=tiagomecabo',
    pageTitle: 'Tiago Mecabô | Cupom de Desconto Growth Ativo Hoje (Suplementos e Whey Protein)',
    metaDescription: 'Cupom de desconto oficial da Growth Supplements do treinador de corrida Tiago Mecabô, ativo hoje. Assessoria de corrida personalizada, fortalecimento e Protocolo Corra Mais Rápido.',
    keywords: 'cupom growth, cupom de desconto growth, cupom growth supplements, tiago mecabo, treinador de corrida, assessoria de corrida, corra mais rápido',
    ogDescription: 'Cupom de desconto oficial da Growth Supplements ativo hoje. Assessoria e programas de corrida com Tiago Mecabô.',
    offerName: 'Cupom de Desconto Growth Supplements - Tiago Mecabô',
    offerDescription: 'Cupom oficial do treinador Tiago Mecabô para desconto em suplementos e Whey Protein na Growth Supplements.',
    badgeHtml: 'Cupom verificado e ativo hoje na Growth',
    srText: 'Cupom de Desconto Growth Supplements - Transforme seus treinos e acelere os seus resultados. Clique para ver o cupom.',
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
      alt: 'Growth Supplements - Cupom de Desconto - Whey Protein e Suplementos',
    },
    theme: '',
    copyLabel: 'DA GROWTH',
    copiedLabel: 'COPIADO! COLE NO CARRINHO DA GROWTH',
    toastStore: 'Growth',
    legalStore: 'Growth Supplements (gsuplementos.com.br)',
    legalProducts: ' dos suplementos',
  },
  {
    slug: 'neres',
    partnerId: 'neres_brasil',
    brandName: 'Neres Brasil',
    coupon: 'MECABO',
    hideCode: true,
    destUrl: 'https://neresbrasil.com.br/',
    pageTitle: 'Tiago Mecabô | Cupom de Desconto Neres Brasil Ativo Hoje (Até 15% OFF + Frete Grátis)',
    metaDescription: 'Cupom de desconto Neres Brasil ativo hoje: até 15% OFF + Frete Grátis para todo o Brasil. Desconto oficial do treinador Tiago Mecabô em produtos Neres Brasil.',
    keywords: 'cupom neres brasil, cupom de desconto neres brasil, neres brasil frete gratis, aparador neres brasil, tiago mecabo',
    ogDescription: 'Cupom de desconto Neres Brasil ativo hoje: Até 15% OFF + Frete Grátis para todo o Brasil.',
    offerName: 'Cupom de Desconto Neres Brasil - Até 15% OFF e Frete Grátis',
    offerDescription: 'Cupom oficial do treinador Tiago Mecabô para até 15% de desconto e Frete Grátis para todo o Brasil na Neres Brasil.',
    badgeHtml: 'Cupom ativo hoje: Até 15% OFF + Frete Grátis na Neres Brasil',
    srText: 'Cupom de Desconto Neres Brasil - Até 15% OFF e Frete Grátis para todo o Brasil. Clique para ver o cupom.',
    reveal: {
      code: { x: 950, y: 416, w: 350, h: 52, bg: '#f6f1e3', color: '#0e3b2a', radius: 8 },
      button: { x: 803, y: 565, w: 507, h: 103, bg: '#146342', color: '#ffffff', radius: 18 },
    },
    image: {
      src: 'assets/img/neres-cupom.webp',
      og: 'assets/img/neres-cupom.png',
      width: 1376,
      height: 774,
      alt: 'Neres Brasil - Cupom de Desconto - Até 15% OFF e Frete Grátis para todo o Brasil',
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
    hideCode: true,
    destUrl: 'https://www.crowntraining.com.br/?CUPOM=MECABO',
    pageTitle: 'Tiago Mecabô | Cupom de Desconto Crown Training Ativo Hoje (Roupas de Treino)',
    metaDescription: 'Cupom de desconto Crown Training ativo hoje: desconto oficial do treinador Tiago Mecabô em roupas de treino, camisetas Dry Fit, regatas e bermudas de alta performance.',
    keywords: 'cupom crown training, cupom de desconto crown training, crown training roupas de treino, camisetas dry fit crown training, tiago mecabo',
    ogDescription: 'Cupom de desconto Crown Training ativo hoje para roupas de treino de alta performance.',
    offerName: 'Cupom de Desconto Crown Training - Tiago Mecabô',
    offerDescription: 'Cupom oficial do treinador Tiago Mecabô para desconto em roupas de treino de alta performance na Crown Training.',
    badgeHtml: 'Cupom verificado e ativo hoje na Crown Training',
    srText: 'Cupom de Desconto Crown Training - Roupas de treino de alta performance com desconto. Clique para ver o cupom.',
    reveal: {
      code: { x: 822, y: 416, w: 470, h: 106, bg: '#14110a', color: '#f5c85c', radius: 14 },
      button: { x: 820, y: 606, w: 474, h: 88, bg: '#f5c85c', color: '#14110a', radius: 16 },
    },
    image: {
      src: 'assets/img/crown-cupom.webp',
      og: 'assets/img/crown-cupom.png',
      width: 1376,
      height: 774,
      alt: 'Crown Training - Cupom de Desconto - Roupas de Treino de Alta Performance',
    },
    theme: 'crown-theme',
    copyLabel: 'DA CROWN TRAINING',
    copiedLabel: 'COPIADO! COLE NO CARRINHO DA CROWN TRAINING',
    toastStore: 'Crown Training',
    legalStore: 'Crown Training (crowntraining.com.br)',
    legalProducts: '',
  },
  {
    slug: 'acostamento',
    partnerId: 'acostamento',
    brandName: 'Acostamento',
    coupon: 'MECABO',
    hideCode: true,
    destUrl: 'https://www.acostamento.com.br/',
    pageTitle: 'Tiago Mecabô | Cupom de Desconto Acostamento Ativo Hoje (10% OFF)',
    metaDescription: 'Cupom de desconto Acostamento ativo hoje: 10% de desconto oficial do treinador Tiago Mecabô em camisetas, polos, calças, jaquetas, tênis e moda masculina e feminina.',
    keywords: 'cupom acostamento, cupom de desconto acostamento, acostamento 10% off, acostamento moda masculina, tiago mecabo',
    ogDescription: 'Cupom de desconto Acostamento ativo hoje: 10% OFF em moda masculina e feminina.',
    offerName: 'Cupom de Desconto Acostamento - 10% OFF',
    offerDescription: 'Cupom oficial do treinador Tiago Mecabô para 10% de desconto em moda masculina e feminina na Acostamento.',
    badgeHtml: 'Cupom ativo hoje: 10% OFF na Acostamento',
    srText: 'Cupom de Desconto Acostamento - 10% OFF em moda masculina e feminina. Clique para ver o cupom.',
    reveal: {
      code: { x: 822, y: 398, w: 480, h: 86, bg: '#0b0b0b', color: '#f5f2ea', radius: 14 },
      button: { x: 818, y: 618, w: 492, h: 72, bg: '#f5f2ea', color: '#0b0b0b', radius: 36 },
    },
    image: {
      src: 'assets/img/acostamento-cupom.webp',
      og: 'assets/img/acostamento-cupom.png',
      width: 1376,
      height: 774,
      alt: 'Acostamento - Cupom de Desconto - 10% de desconto em roupas de alto padrão',
    },
    theme: 'acostamento-theme',
    copyLabel: 'DA ACOSTAMENTO',
    copiedLabel: 'COPIADO! COLE NO CARRINHO DA ACOSTAMENTO',
    toastStore: 'Acostamento',
    legalStore: 'Acostamento (acostamento.com.br)',
    legalProducts: '',
  },
];
