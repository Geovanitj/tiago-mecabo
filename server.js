const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

// Carrega .env local caso exista
const envPath = path.join(ROOT, '.env');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf-8');
  envContent.split(/\r?\n/).forEach((line) => {
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
    if (match && !process.env[match[1]]) {
      process.env[match[1]] = (match[2] || '').replace(/^['"]|['"]$/g, '').trim();
    }
  });
}

const GTM_ID = process.env.GTM_ID || '';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.ico': 'image/x-icon'
};

const { render, partners, findPartnerBySlug } = require('./render');

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split('?')[0]);

  // Páginas de cupom: geradas na hora a partir de template.html + partners.js
  const slug = urlPath.replace(/^\/+|\/+$/g, '').replace(/^index(\.html)?$/, '').replace(/\.html$/, '');
  const partner = findPartnerBySlug(slug);
  if (partner) {
    try {
      res.writeHead(200, { 'Content-Type': MIME_TYPES['.html'] });
      res.end(render(partner, GTM_ID), 'utf-8');
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Erro ao montar a página: ' + err.message);
    }
    return;
  }

  let filePath = path.join(ROOT, urlPath === '/' ? 'index.html' : urlPath);

  // Suporte a rotas limpas igual à Vercel (/neres -> neres.html, /crown -> crown.html)
  if (!path.extname(filePath)) {
    if (fs.existsSync(filePath + '.html')) {
      filePath = filePath + '.html';
    } else if (fs.existsSync(path.join(filePath, 'index.html'))) {
      filePath = path.join(filePath, 'index.html');
    }
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 - Página não encontrada');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    if (ext === '.html') {
      const html = content.toString('utf-8').replace(/__GTM_ID__/g, GTM_ID);
      res.end(html, 'utf-8');
    } else {
      res.end(content);
    }
  });
});

function getLocalIPs() {
  const interfaces = os.networkInterfaces();
  const ips = ['127.0.0.1'];
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        ips.push(iface.address);
      }
    }
  }
  return ips;
}

function startServer(port) {
  const onError = (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`Porta ${port} ocupada, tentando porta ${port + 1}...`);
      startServer(port + 1);
    } else {
      console.error('Erro no servidor:', err);
    }
  };

  server.once('error', onError);

  server.listen(port, '0.0.0.0', () => {
    server.removeListener('error', onError);
    const ips = getLocalIPs();
    console.log(`\n🚀 Servidor local rodando em todos os IPs (0.0.0.0:${port})!`);
    ips.forEach((ip) => {
      console.log(`\n🌐 Pelo IP ${ip}:`);
      partners.forEach((p) => {
        console.log(`   👉 ${p.brandName.padEnd(16)} http://${ip}:${port}/${p.slug}`);
      });
    });
    console.log('');
  });
}

startServer(Number(PORT));
