// Monta o HTML de cada página de cupom a partir de template.html + partners.js.
// Usado pelo build (Vercel) e pelo servidor local.
const fs = require('fs');
const path = require('path');
const { partners, SITE_URL } = require('./partners');

const TEMPLATE_PATH = path.join(__dirname, 'template.html');

function fileNameFor(partner) {
  return (partner.slug || 'index') + '.html';
}

function heroImage(p) {
  const img = p.image;
  return `          <img fetchpriority="high" decoding="async" width="${img.width}" height="${img.height}" src="${img.src}"
            alt="${img.alt}">`;
}

function heroCard(p) {
  const c = p.card;
  return `          <span class="coupon-card theme-${p.slug}" aria-hidden="true">
            <span class="coupon-card__brand">${c.logo
              ? `<img class="coupon-card__logo" src="${c.logo}" alt="${c.brand}" fetchpriority="high" decoding="async">`
              : c.brand}</span>
            <span class="coupon-card__tagline">${c.tagline}</span>
            <span class="coupon-card__offer">
              <span class="coupon-card__discount">${c.discount}</span>
              <span class="coupon-card__discount-label">${c.discountLabel}</span>
            </span>
            <span class="coupon-card__ticket">
              <span class="coupon-card__ticket-label">CUPOM DE DESCONTO</span>
              <span class="coupon-card__code">${p.coupon}</span>
            </span>
            <span class="coupon-card__cta">${c.cta}</span>
          </span>`;
}

// Só abre a loja quando o link já leva o cupom (ex.: ?cupom=MECABO).
// Se o link é só o endereço da loja, o clique apenas copia o cupom.
function opensStore(p) {
  return p.destUrl.toLowerCase().includes(p.coupon.toLowerCase());
}

function render(partner, gtmId) {
  const p = partner;
  const pageUrl = SITE_URL + '/' + p.slug;
  const ogImage = SITE_URL + '/' + (p.image ? p.image.og : 'assets/img/Banner-01-Desktop-1.webp');
  const preload = p.image
    ? `\n  <!-- Preload da imagem principal (LCP) para nota máxima de velocidade no Google Ads -->\n  <link rel="preload" as="image" href="${p.image.src}" type="image/webp" fetchpriority="high">\n`
    : '';

  const values = {
    ...p,
    pageUrl,
    ogImage,
    preload,
    heroCard: p.image ? heroImage(p) : heroCard(p),
    themeClass: p.theme ? ' ' + p.theme : '',
    openStore: String(opensStore(p)),
  };

  let html = fs.readFileSync(TEMPLATE_PATH, 'utf-8');
  // Remove o aviso "ATENÇÃO: este é o MODELO..." da página publicada
  html = html.replace(/\n\s*<!--\s*ATENÇÃO:[\s\S]*?-->\n/, '\n');
  html = html.replace(/\{\{(\w+)\}\}/g, (match, key) => {
    if (values[key] === undefined) {
      throw new Error(`partners.js: campo "${key}" faltando no parceiro "${p.slug || 'index'}"`);
    }
    return values[key];
  });
  return html.replace(/__GTM_ID__/g, gtmId || '');
}

function findPartnerBySlug(slug) {
  return partners.find((p) => p.slug === slug);
}

module.exports = { render, partners, fileNameFor, findPartnerBySlug };
