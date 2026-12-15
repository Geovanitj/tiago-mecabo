// Monta o HTML de cada página de cupom a partir de template.html + partners.js.
// Usado pelo build (Vercel) e pelo servidor local.
const fs = require('fs');
const path = require('path');
const { partners, SITE_URL } = require('./partners');

const TEMPLATE_PATH = path.join(__dirname, 'template.html');

function fileNameFor(partner) {
  return (partner.slug || 'index') + '.html';
}

// Converte uma caixa em pixels da arte para posição em % (acompanha o tamanho da imagem na tela)
function revealStyle(box, img) {
  const pct = (v, total) => ((v / total) * 100).toFixed(3) + '%';
  return [
    `left:${pct(box.x, img.width)}`,
    `top:${pct(box.y, img.height)}`,
    `width:${pct(box.w, img.width)}`,
    `height:${pct(box.h, img.height)}`,
    `background:${box.bg}`,
    `color:${box.color}`,
    `border-radius:${((box.radius / img.width) * 100).toFixed(3)}cqw`,
  ].join(';');
}

function heroImage(p) {
  const img = p.image;
  const tag = `<img fetchpriority="high" decoding="async" width="${img.width}" height="${img.height}" src="${img.src}"
              alt="${img.alt}">`;
  if (!p.reveal) {
    return `          <span class="hero-art">\n            ${tag}\n          </span>`;
  }
  // Camadas por cima da arte: o código fica à mostra no lugar dos asteriscos, e o botão da arte
  // vira "COPIAR CUPOM" (e "CUPOM COPIADO!" depois do clique).
  // Com hideCode, as camadas começam invisíveis e sem o código: a arte mostra os asteriscos e
  // o botão "VER CUPOM", e o JavaScript preenche o código só no clique.
  return `          <span class="hero-art has-reveal${p.hideCode ? ' code-hidden' : ''}">
            ${tag}
            <span class="reveal-code" id="reveal-code" style="${revealStyle(p.reveal.code, img)}" aria-hidden="true">${p.hideCode ? '' : p.coupon}</span>
            <span class="reveal-button" id="reveal-button" style="${revealStyle(p.reveal.button, img)}" aria-hidden="true">📋 COPIAR CUPOM</span>
          </span>`;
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

// Nenhuma página abre a loja: o clique só copia o cupom e a pessoa fica na página
// (decidido em 2026-12-14).
function opensStore(p) {
  return false;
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
    heroCard: p.noCoupon ? '' : p.image ? heroImage(p) : heroCard(p),
    themeClass: p.theme ? ' ' + p.theme : '',
    openStore: String(opensStore(p)),
    buttonLabel: p.hideCode
      ? `🎟️ VER CUPOM <span class="coupon-code-pill coupon-code-masked" aria-hidden="true">••••••</span> ${p.copyLabel}`
      : `📋 COPIAR CUPOM <span class="coupon-code-pill">${p.coupon}</span> ${p.copyLabel}`,
    legalCoupon: p.hideCode ? '' : ' ' + p.coupon,
  };

  let html = fs.readFileSync(TEMPLATE_PATH, 'utf-8');
  // Remove o aviso "ATENÇÃO: este é o MODELO..." da página publicada
  html = html.replace(/\n\s*<!--\s*ATENÇÃO:[\s\S]*?-->\n/, '\n');
  // Partes do cupom: saem da página sem cupom (noCoupon: a home, só com os cards de corrida)
  if (p.noCoupon) html = html.replace(/\[\[cupom\]\][\s\S]*?\[\[\/cupom\]\]\n?/g, (b) => (b.endsWith('\n') && !b.startsWith('[[cupom]]\n') ? '\n' : ''));
  html = html.replace(/^\[\[\/?cupom\]\]\n/gm, '').replace(/\[\[\/?cupom\]\]/g, '');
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
