import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');

function assert(cond, msg) {
  if (!cond) {
    console.error('❌ FAIL:', msg);
    process.exitCode = 1;
  } else {
    console.log('✅ PASS:', msg);
  }
}

const html = fs.readFileSync(path.join(DIST, 'index.html'), 'utf-8');

// 1. Arquivos fundamentais
for (const f of [
  'index.html',
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  'site.webmanifest',
  'favicon.ico',
  'favicon-16x16.png',
  'favicon-32x32.png',
  'apple-touch-icon.png',
  'icon-192.png',
  'icon-512.png',
  'og-image.jpg',
]) {
  const full = path.join(DIST, f);
  assert(fs.existsSync(full) && fs.statSync(full).size > 0, `Arquivo gerado: dist/${f}`);
}

// 2. SSR / Pré-renderização e conteúdo institucional Dra. Mariana Harkbart
assert(!html.includes('<!--app-html-->'), 'Placeholder <!--app-html--> substituído pelo HTML SSR');
assert(!html.includes('<!--app-head-->'), 'Placeholder <!--app-head--> substituído pelo JSON-LD');
assert(html.includes('Dra. Mariana Harkbart'), 'Nome Dra. Mariana Harkbart presente no HTML estático');
assert(html.includes('MH Clinic'), 'Marca MH Clinic presente no HTML estático');
assert(html.includes('CRBM 20177'), 'Registro CRBM 20177 presente no HTML estático');
assert(html.includes('27.526.693/0001-07'), 'CNPJ 27.526.693/0001-07 presente no HTML estático');
assert(html.includes('Vitória da Conquista'), 'Cidade Vitória da Conquista presente no HTML estático');
assert(html.includes('Harmonização Facial Full Face'), 'Procedimento Harmonização Facial Full Face presente');
assert(html.includes('Bioestimuladores de Colágeno'), 'Procedimento Bioestimuladores de Colágeno presente');
assert(html.includes('Luminous Skin'), 'Procedimento Luminous Skin presente');
assert(html.includes('557799892025'), 'WhatsApp oficial +55 77 9989-2025 presente');

// 3. Verificação rigorosa de ZERO vestígios do projeto anterior (BioClinic / Fabiana Tavares / São Luís)
const htmlWithoutHost = html.replace(/https:\/\/bioclinic-producao\.vercel\.app/g, '');
const forbiddenTerms = [
  'fabiana',
  '11622',
  'são luís',
  'sao luis',
  'cohatrac',
  '98811',
  'bioclinic',
  '#f7e4de',
  '#4a1010',
];
for (const term of forbiddenTerms) {
  assert(
    !htmlWithoutHost.toLowerCase().includes(term),
    `Zero vestígio do termo anterior no HTML: "${term}"`,
  );
}

// 4. Metadados SEO e Open Graph
assert(html.includes('<html lang="pt-BR"'), 'Atributo lang="pt-BR" presente');
assert(html.includes('rel="canonical"'), 'Tag canonical configurada');
assert(html.includes('property="og:image"'), 'Meta og:image configurada');
assert(html.includes('property="og:title"'), 'Meta og:title configurada');
assert(html.includes('name="twitter:card"'), 'Meta twitter:card configurada');
assert(!/noindex/i.test(html), 'Ausência de diretiva noindex indevida');

// 5. Exatamente um <h1>
const h1Matches = html.match(/<h1[\s>]/g) || [];
assert(h1Matches.length === 1, `Exatamente um H1 principal encontrado (total: ${h1Matches.length})`);

// 6. Ordem das 8 seções principais + footer
const sectionIds = [...html.matchAll(/<section[^>]+id="([^"]+)"/g)].map((m) => m[1]);
const expectedOrder = [
  'inicio',
  'procedimentos',
  'sobre',
  'antes-e-depois',
  'avaliacoes',
  'agendamento',
  'contato',
  'faq',
];
assert(
  JSON.stringify(sectionIds) === JSON.stringify(expectedOrder),
  `Ordem das 8 seções + footer: ${sectionIds.join(' → ')}`,
);
assert(html.includes('<footer'), 'Seção 9 (Footer) presente');

// 7. JSON-LD válido e sem AggregateRating fictício
const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
assert(Boolean(ldMatch), 'Bloco JSON-LD presente no head');
if (ldMatch) {
  const json = JSON.parse(ldMatch[1]);
  const types = json['@graph'].map((g) => g['@type']);
  assert(types.includes('Organization'), 'JSON-LD inclui Organization');
  assert(types.includes('HealthAndBeautyBusiness'), 'JSON-LD inclui HealthAndBeautyBusiness');
  assert(types.includes('FAQPage'), 'JSON-LD inclui FAQPage');
  assert(types.includes('BreadcrumbList'), 'JSON-LD inclui BreadcrumbList');
  assert(!ldMatch[1].includes('AggregateRating'), 'JSON-LD sem AggregateRating fictício');
  const faqNode = json['@graph'].find((g) => g['@type'] === 'FAQPage');
  assert(faqNode.mainEntity.length === 6, `FAQPage possui exatamente 6 perguntas (${faqNode.mainEntity.length})`);
}

// 8. robots.txt
const robots = fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf-8');
assert(
  robots.includes('Googlebot') &&
    robots.includes('Bingbot') &&
    robots.includes('GPTBot') &&
    robots.includes('OAI-SearchBot'),
  'robots.txt permite Googlebot, Bingbot, GPTBot e OAI-SearchBot',
);
assert(!/Disallow:\s*\/assets/i.test(robots), 'robots.txt não bloqueia CSS/JS');

// 9. Todas as imagens referenciadas em /images/ existem em dist/
const imgRefs = [...new Set([...html.matchAll(/\/images\/[a-zA-Z0-9._-]+/g)].map((m) => m[0]))];
for (const ref of imgRefs) {
  const full = path.join(DIST, ref.replace(/^\//, ''));
  assert(fs.existsSync(full), `Imagem referenciada existe: ${ref}`);
}

console.log('\nVerificação técnica MH Clinic concluída!');
