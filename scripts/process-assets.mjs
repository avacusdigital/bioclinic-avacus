import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { Jimp, intToRGBA } from 'jimp';
import pngToIco from 'png-to-ico';

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, 'assets-src', 'mh');
const PUBLIC_DIR = path.join(ROOT, 'public');
const IMG_OUT = path.join(PUBLIC_DIR, 'images');

const LOGO_SRC = path.join(SRC_DIR, 'logo-mh-clinic.jpg');
const HERO_SRC = path.join(SRC_DIR, 'mh-hero-editorial.jpg');
const ABOUT_SRC = path.join(SRC_DIR, 'mh-about-stilllife.jpg');
const SCULPT_SRC = path.join(SRC_DIR, 'mh-proc-sculpture.jpg');

fs.mkdirSync(IMG_OUT, { recursive: true });

function findBrowser() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error('Chrome/Edge executable not found.');
}

function fileToDataUri(filePath, mime = 'image/jpeg') {
  return `data:${mime};base64,${fs.readFileSync(filePath).toString('base64')}`;
}

function findForegroundBounds(img, yStart, yEnd) {
  const bg = intToRGBA(img.getPixelColor(8, 8));
  let minX = img.width;
  let minY = yEnd;
  let maxX = 0;
  let maxY = yStart;

  for (let y = yStart; y < yEnd; y++) {
    for (let x = 0; x < img.width; x++) {
      const p = intToRGBA(img.getPixelColor(x, y));
      const diff = Math.abs(p.r - bg.r) + Math.abs(p.g - bg.g) + Math.abs(p.b - bg.b);
      if (diff > 42) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  return { minX, minY, maxX, maxY, bg };
}

async function buildLogoAndFavicons() {
  const logo = await Jimp.read(LOGO_SRC);
  const w = logo.width;
  const h = logo.height;

  const fullBounds = findForegroundBounds(logo, Math.round(h * 0.2), Math.round(h * 0.8));
  const fullPadX = Math.round((fullBounds.maxX - fullBounds.minX) * 0.14);
  const fullPadY = Math.round((fullBounds.maxY - fullBounds.minY) * 0.24);
  const fx = Math.max(0, fullBounds.minX - fullPadX);
  const fy = Math.max(0, fullBounds.minY - fullPadY);
  const fw = Math.min(w - fx, fullBounds.maxX - fullBounds.minX + fullPadX * 2);
  const fh = Math.min(h - fy, fullBounds.maxY - fullBounds.minY + fullPadY * 2);

  await logo
    .clone()
    .crop({ x: fx, y: fy, w: fw, h: fh })
    .write(path.join(IMG_OUT, 'logo-mh-full.jpg'), { quality: 92 });

  const markBounds = findForegroundBounds(logo, Math.round(h * 0.25), Math.round(h * 0.5));
  const mw = markBounds.maxX - markBounds.minX + 1;
  const mh = markBounds.maxY - markBounds.minY + 1;
  const croppedMark = logo.clone().crop({
    x: markBounds.minX,
    y: markBounds.minY,
    w: mw,
    h: mh,
  });

  const bgHex =
    ((fullBounds.bg.r & 0xff) << 24) |
    ((fullBounds.bg.g & 0xff) << 16) |
    ((fullBounds.bg.b & 0xff) << 8) |
    0xff;
  const baseSize = 512;
  const squareMark = new Jimp({ width: baseSize, height: baseSize, color: bgHex >>> 0 });
  const targetMax = Math.round(baseSize * 0.66);
  const scale = Math.min(targetMax / mw, targetMax / mh);
  const resizedW = Math.round(mw * scale);
  const resizedH = Math.round(mh * scale);
  croppedMark.resize({ w: resizedW, h: resizedH });

  squareMark.composite(
    croppedMark,
    Math.round((baseSize - resizedW) / 2),
    Math.round((baseSize - resizedH) / 2),
  );

  await squareMark.clone().resize({ w: 256, h: 256 }).write(path.join(IMG_OUT, 'logo-mh-mark.png'));

  for (const spec of [
    { file: 'favicon-16x16.png', size: 16 },
    { file: 'favicon-32x32.png', size: 32 },
    { file: 'apple-touch-icon.png', size: 180 },
    { file: 'icon-192.png', size: 192 },
    { file: 'icon-512.png', size: 512 },
  ]) {
    await squareMark.clone().resize({ w: spec.size, h: spec.size }).write(path.join(PUBLIC_DIR, spec.file));
  }

  const ico48Path = path.join(ROOT, 'scripts', '.tmp-fav-48.png');
  await squareMark.clone().resize({ w: 48, h: 48 }).write(ico48Path);
  const icoBuf = await pngToIco([
    path.join(PUBLIC_DIR, 'favicon-16x16.png'),
    path.join(PUBLIC_DIR, 'favicon-32x32.png'),
    ico48Path,
  ]);
  fs.writeFileSync(path.join(PUBLIC_DIR, 'favicon.ico'), icoBuf);
  fs.rmSync(ico48Path, { force: true });

  console.log('✅ Logo oficial MH Clinic, selo monograma e favicons gerados.');
}

async function buildHeroAndAboutImages() {
  const hero = await Jimp.read(HERO_SRC);
  await hero.clone().cover({ w: 1920, h: 1080 }).write(path.join(IMG_OUT, 'mh-hero-desktop.jpg'), {
    quality: 86,
  });
  await hero.clone().cover({ w: 1080, h: 1620 }).write(path.join(IMG_OUT, 'mh-hero-mobile.jpg'), {
    quality: 84,
  });

  const about = await Jimp.read(ABOUT_SRC);
  await about.clone().cover({ w: 896, h: 1120 }).write(path.join(IMG_OUT, 'mh-about-editorial.jpg'), {
    quality: 88,
  });

  console.log('✅ Imagens editoriais do Hero e Sobre geradas.');
}

/**
 * Gera 11 placas editoriais genuinamente distintas (800x600) em uma única passada ultrarrápida
 * via Chrome headless (grade 4x3 de 800x600 = 3200x1800) + recorte exato em Jimp.
 * Alterna composições fotográficas exclusivas, macro-recortes únicos e placas estúdio velvet-plum & champagne.
 */
async function buildProcedureEditorialPlates() {
  const browser = findBrowser();
  const heroImg = await Jimp.read(HERO_SRC);
  const aboutImg = await Jimp.read(ABOUT_SRC);
  const sculptImg = await Jimp.read(SCULPT_SRC);

  const toUri = async (img) =>
    `data:image/jpeg;base64,${(await img.getBuffer('image/jpeg', { quality: 90 })).toString('base64')}`;

  // Recortes macro distintos para evitar repetição visual entre cartões
  const uriSculptFull = await toUri(sculptImg.clone().cover({ w: 800, h: 600 }));
  const uriHeroFull = await toUri(heroImg.clone().cover({ w: 800, h: 600 }));
  const uriAboutFull = await toUri(aboutImg.clone().cover({ w: 800, h: 600 }));
  // Macro somente orquídea branca + luz solar (lado esquerdo do hero)
  const uriOrchidMacro = await toUri(
    heroImg
      .clone()
      .crop({ x: 60, y: 120, w: 540, h: 520 })
      .cover({ w: 800, h: 600 }),
  );
  // Macro somente arco profundo plum da suíte (lado direito do hero)
  const uriArchMacro = await toUri(
    heroImg
      .clone()
      .crop({ x: 760, y: 40, w: 600, h: 640 })
      .cover({ w: 800, h: 600 }),
  );
  // Macro somente prisma arco-íris + pedra quartzo (metade inferior do about, sem o frasco)
  const uriPrismMacro = await toUri(
    aboutImg
      .clone()
      .crop({ x: 180, y: 580, w: 700, h: 560 })
      .cover({ w: 800, h: 600 }),
  );
  // Macro somente fita de seda champagne + travertino (canto inferior direito da escultura)
  const uriSilkMacro = await toUri(
    sculptImg
      .clone()
      .crop({ x: 460, y: 450, w: 720, h: 440 })
      .cover({ w: 800, h: 600 }),
  );
  // Macro somente luz de janela em travertino (lado esquerdo da escultura, sem o objeto)
  const uriTravertineMacro = await toUri(
    sculptImg
      .clone()
      .crop({ x: 0, y: 0, w: 540, h: 560 })
      .cover({ w: 800, h: 600 }),
  );

  const plates = [
    // 1. Harmonização Facial — Escultura marfim + proporção áurea
    {
      file: 'proc-harmonizacao-facial.jpg',
      bgCss: `background-image: url('${uriSculptFull}'); background-size: cover; background-position: center;`,
      overlayCss:
        'background: linear-gradient(135deg, rgba(70,30,42,0.34) 0%, rgba(198,169,139,0.10) 52%, rgba(49,18,28,0.46) 100%);',
      svg: `
        <ellipse cx="400" cy="300" rx="145" ry="200" fill="none" stroke="rgba(231,208,188,0.78)" stroke-width="1.6" />
        <ellipse cx="400" cy="300" rx="175" ry="225" fill="none" stroke="rgba(231,208,188,0.32)" stroke-width="1" stroke-dasharray="5 8" />
        <line x1="400" y1="65" x2="400" y2="535" stroke="rgba(231,208,188,0.35)" stroke-width="1" />
        <circle cx="400" cy="272" r="4" fill="#E7D0BC" />
      `,
    },
    // 2. Harmonização Facial Full Face — Arquitetura travertino completa + anéis harmônicos
    {
      file: 'proc-full-face.jpg',
      bgCss: `background-image: url('${uriHeroFull}'); background-size: cover; background-position: center;`,
      overlayCss:
        'background: linear-gradient(150deg, rgba(49,18,28,0.52) 0%, rgba(70,30,42,0.22) 48%, rgba(231,208,188,0.15) 100%);',
      svg: `
        <circle cx="400" cy="300" r="185" fill="none" stroke="rgba(231,208,188,0.65)" stroke-width="1.5" />
        <circle cx="400" cy="300" r="126" fill="none" stroke="rgba(231,208,188,0.45)" stroke-width="1.1" />
        <circle cx="400" cy="300" r="68" fill="none" stroke="rgba(231,208,188,0.32)" stroke-width="1" />
        <circle cx="400" cy="174" r="3.5" fill="#E7D0BC" />
        <circle cx="400" cy="426" r="3.5" fill="#E7D0BC" />
        <circle cx="274" cy="300" r="3.5" fill="#E7D0BC" />
        <circle cx="526" cy="300" r="3.5" fill="#E7D0BC" />
      `,
    },
    // 3. Preenchimentos Faciais — Still-life sérum dourado + curva de contorno
    {
      file: 'proc-preenchimentos.jpg',
      bgCss: `background-image: url('${uriAboutFull}'); background-size: cover; background-position: 50% 45%;`,
      overlayCss:
        'background: linear-gradient(125deg, rgba(49,18,28,0.48) 0%, rgba(70,30,42,0.15) 55%, rgba(198,169,139,0.20) 100%);',
      svg: `
        <path d="M 110 420 C 240 245, 375 215, 505 310 C 585 370, 655 290, 710 205" fill="none" stroke="rgba(231,208,188,0.82)" stroke-width="1.8" />
        <path d="M 95 452 C 235 280, 375 248, 510 342 C 590 402, 665 322, 725 238" fill="none" stroke="rgba(231,208,188,0.38)" stroke-width="1.1" />
        <circle cx="375" cy="260" r="14" fill="none" stroke="rgba(231,208,188,0.72)" stroke-width="1.2" />
        <circle cx="375" cy="260" r="4" fill="#E7D0BC" />
      `,
    },
    // 4. Redução de Rugas Periorais — Placa Estúdio Velvet Plum + Caligrafia Dourada de Contorno Labial
    {
      file: 'proc-rugas-periorais.jpg',
      bgCss: `background: radial-gradient(circle at 26% 24%, rgba(231,208,188,0.24), transparent 46%), radial-gradient(circle at 78% 76%, rgba(174,142,110,0.20), transparent 50%), linear-gradient(135deg, #270C15 0%, #461E2A 52%, #33131D 100%);`,
      overlayCss: 'background: transparent;',
      svg: `
        <circle cx="400" cy="300" r="215" fill="rgba(231,208,188,0.04)" stroke="rgba(231,208,188,0.22)" stroke-width="1" />
        <path d="M 175 305 C 255 242, 338 242, 400 280 C 462 242, 545 242, 625 305" fill="rgba(231,208,188,0.07)" stroke="#E7D0BC" stroke-width="2" />
        <path d="M 175 305 C 280 375, 520 375, 625 305" fill="rgba(231,208,188,0.05)" stroke="#E7D0BC" stroke-width="1.7" />
        <path d="M 215 305 C 315 326, 485 326, 585 305" fill="none" stroke="rgba(231,208,188,0.48)" stroke-width="1.1" />
        <path d="M 240 218 Q 400 185 560 218" fill="none" stroke="rgba(231,208,188,0.26)" stroke-width="1" stroke-dasharray="4 7" />
        <path d="M 240 392 Q 400 424 560 392" fill="none" stroke="rgba(231,208,188,0.26)" stroke-width="1" stroke-dasharray="4 7" />
      `,
    },
    // 5. Rejuvenescimento Facial — Macro exclusivo da orquídea branca sob luz solar suave
    {
      file: 'proc-rejuvenescimento-facial.jpg',
      bgCss: `background-image: url('${uriOrchidMacro}'); background-size: cover; background-position: center;`,
      overlayCss:
        'background: linear-gradient(145deg, rgba(250,248,245,0.12) 0%, rgba(198,169,139,0.14) 48%, rgba(70,30,42,0.44) 100%);',
      svg: `
        <path d="M 255 510 L 255 260 A 145 145 0 0 1 545 260 L 545 510" fill="none" stroke="rgba(252,249,244,0.82)" stroke-width="1.6" />
        <path d="M 288 510 L 288 265 A 112 112 0 0 1 512 265 L 512 510" fill="none" stroke="rgba(231,208,188,0.45)" stroke-width="1.1" />
      `,
    },
    // 6. Rejuvenescimento de Pescoço — Macro seda champagne dourada + linhas escultóricas de pescoço
    {
      file: 'proc-rejuvenescimento-pescoco.jpg',
      bgCss: `background-image: url('${uriSilkMacro}'); background-size: cover; background-position: center;`,
      overlayCss:
        'background: linear-gradient(170deg, rgba(49,18,28,0.48) 0%, rgba(70,30,42,0.28) 50%, rgba(34,11,18,0.62) 100%);',
      svg: `
        <path d="M 295 85 C 308 225, 330 305, 255 520" fill="none" stroke="#E7D0BC" stroke-width="1.8" />
        <path d="M 505 85 C 492 225, 470 305, 545 520" fill="none" stroke="#E7D0BC" stroke-width="1.8" />
        <path d="M 312 275 Q 400 315 488 275" fill="none" stroke="rgba(231,208,188,0.65)" stroke-width="1.3" />
        <path d="M 302 335 Q 400 380 498 335" fill="none" stroke="rgba(231,208,188,0.42)" stroke-width="1.1" />
        <circle cx="400" cy="300" r="4" fill="#E7D0BC" />
      `,
    },
    // 7. Bioestimuladores de Colágeno — Placa Estúdio Champagne/Plum com Esferas Luminosas de Colágeno
    {
      file: 'proc-bioestimuladores.jpg',
      bgCss: `background: radial-gradient(circle at 65% 32%, rgba(231,208,188,0.34), transparent 44%), radial-gradient(circle at 25% 75%, rgba(198,169,139,0.22), transparent 48%), linear-gradient(140deg, #3A1723 0%, #562535 46%, #2C0F19 100%);`,
      overlayCss: 'background: transparent;',
      svg: `
        <defs>
          <radialGradient id="pearlGrad" cx="35%" cy="32%" r="65%">
            <stop offset="0%" stop-color="#FCF9F4" stop-opacity="0.58" />
            <stop offset="55%" stop-color="#E7D0BC" stop-opacity="0.20" />
            <stop offset="100%" stop-color="#461E2A" stop-opacity="0.06" />
          </radialGradient>
        </defs>
        <circle cx="315" cy="270" r="88" fill="url(#pearlGrad)" stroke="rgba(231,208,188,0.78)" stroke-width="1.5" />
        <circle cx="445" cy="235" r="62" fill="url(#pearlGrad)" stroke="rgba(231,208,188,0.72)" stroke-width="1.4" />
        <circle cx="415" cy="360" r="76" fill="url(#pearlGrad)" stroke="rgba(231,208,188,0.68)" stroke-width="1.3" />
        <circle cx="525" cy="325" r="42" fill="url(#pearlGrad)" stroke="rgba(231,208,188,0.58)" stroke-width="1.1" />
        <circle cx="245" cy="365" r="34" fill="url(#pearlGrad)" stroke="rgba(231,208,188,0.48)" stroke-width="1" />
        <path d="M 315 270 L 445 235 L 415 360 Z" fill="none" stroke="rgba(252,249,244,0.38)" stroke-width="1" />
      `,
    },
    // 8. Fios de Sustentação — Macro arco plum profundo + vetores tensores dourados ascendentes
    {
      file: 'proc-fios-sustentacao.jpg',
      bgCss: `background-image: url('${uriArchMacro}'); background-size: cover; background-position: center;`,
      overlayCss:
        'background: linear-gradient(135deg, rgba(34,11,18,0.62) 0%, rgba(70,30,42,0.34) 54%, rgba(198,169,139,0.22) 100%);',
      svg: `
        <path d="M 130 490 C 275 375, 420 235, 670 115" fill="none" stroke="#E7D0BC" stroke-width="2" />
        <path d="M 170 520 C 315 405, 460 265, 695 152" fill="none" stroke="rgba(231,208,188,0.62)" stroke-width="1.3" />
        <path d="M 100 455 C 245 340, 390 200, 635 86" fill="none" stroke="rgba(231,208,188,0.42)" stroke-width="1.1" />
        <polygon points="670,115 646,119 657,138" fill="#E7D0BC" />
        <circle cx="290" cy="362" r="3.5" fill="#FCF9F4" />
        <circle cx="435" cy="245" r="3.5" fill="#FCF9F4" />
        <circle cx="565" cy="162" r="3.5" fill="#FCF9F4" />
      `,
    },
    // 9. Luminous Skin — Macro exclusivo do prisma luminoso sobre pedra de quartzo (sem frasco!)
    {
      file: 'proc-luminous-skin.jpg',
      bgCss: `background-image: url('${uriPrismMacro}'); background-size: cover; background-position: center;`,
      overlayCss:
        'background: radial-gradient(circle at 50% 48%, rgba(252,249,244,0.22) 0%, rgba(198,169,139,0.18) 42%, rgba(49,18,28,0.58) 100%);',
      svg: `
        <circle cx="400" cy="300" r="150" fill="rgba(252,249,244,0.06)" stroke="rgba(231,208,188,0.62)" stroke-width="1.3" />
        <path d="M 400 120 Q 406 294 580 300 Q 406 306 400 480 Q 394 306 220 300 Q 394 294 400 120 Z" fill="rgba(252,249,244,0.18)" stroke="#FCF9F4" stroke-width="1.5" />
        <circle cx="400" cy="300" r="10" fill="#FCF9F4" opacity="0.85" />
      `,
    },
    // 10. Remoção de Gordura Localizada — Macro luz arquitetônica em travertino claro + silhueta escultórica
    {
      file: 'proc-gordura-localizada.jpg',
      bgCss: `background-image: url('${uriTravertineMacro}'); background-size: cover; background-position: center;`,
      overlayCss:
        'background: linear-gradient(145deg, rgba(70,30,42,0.54) 0%, rgba(143,113,84,0.28) 54%, rgba(49,18,28,0.56) 100%);',
      svg: `
        <path d="M 278 85 C 325 188, 338 258, 308 318 C 272 392, 282 465, 312 522" fill="none" stroke="#E7D0BC" stroke-width="2" />
        <path d="M 522 85 C 475 188, 462 258, 492 318 C 528 392, 518 465, 488 522" fill="none" stroke="#E7D0BC" stroke-width="2" />
        <path d="M 326 304 Q 400 332 474 304" fill="none" stroke="rgba(252,249,244,0.52)" stroke-width="1.2" stroke-dasharray="5 7" />
        <circle cx="316" cy="304" r="3.5" fill="#E7D0BC" />
        <circle cx="484" cy="304" r="3.5" fill="#E7D0BC" />
      `,
    },
    // 11. Saúde Integrativa / Estética Facial e Corporal — Placa Estúdio Champagne Silk + Equilíbrio Borboleta
    {
      file: 'proc-saude-integrativa.jpg',
      bgCss: `background: radial-gradient(circle at 50% 50%, rgba(252,249,244,0.88) 0%, rgba(243,236,228,0.92) 44%, rgba(215,185,157,0.85) 100%);`,
      overlayCss:
        'background: radial-gradient(circle at 50% 50%, transparent 45%, rgba(70,30,42,0.18) 100%);',
      svg: `
        <circle cx="342" cy="300" r="128" fill="rgba(70,30,42,0.05)" stroke="#461E2A" stroke-width="1.5" opacity="0.72" />
        <circle cx="458" cy="300" r="128" fill="rgba(70,30,42,0.05)" stroke="#461E2A" stroke-width="1.5" opacity="0.72" />
        <path d="M 400 184 C 430 236, 430 364, 400 416 C 370 364, 370 236, 400 184 Z" fill="rgba(70,30,42,0.14)" stroke="#461E2A" stroke-width="1.6" />
        <circle cx="400" cy="300" r="5" fill="#461E2A" />
        <circle cx="400" cy="300" r="190" fill="none" stroke="rgba(143,113,84,0.42)" stroke-width="1" stroke-dasharray="5 9" />
      `,
      darkBorder: true,
    },
  ];

  const tilesHtml = plates
    .map(
      (p) => `
    <div class="tile">
      <div class="bg" style="${p.bgCss}"></div>
      <div class="ov" style="${p.overlayCss}"></div>
      <div class="fr" style="border-color: ${p.darkBorder ? 'rgba(70,30,42,0.28)' : 'rgba(231,208,188,0.44)'};"></div>
      <svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">${p.svg}</svg>
    </div>`,
    )
    .join('\n');

  const tmpHtml = path.join(ROOT, 'scripts', '.tmp-proc-grid.html');
  const tmpPng = path.join(ROOT, 'scripts', '.tmp-proc-grid.png');

  const html = `<!doctype html>
<html>
<head>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: 3200px; height: 1800px; overflow: hidden; background: #31121C; }
  .grid { display: grid; grid-template-columns: repeat(4, 800px); grid-template-rows: repeat(3, 600px); width: 3200px; height: 1800px; }
  .tile { position: relative; width: 800px; height: 600px; overflow: hidden; }
  .bg, .ov { position: absolute; inset: 0; }
  .fr { position: absolute; inset: 18px; border: 1.5px solid; border-radius: 14px; }
  svg { position: absolute; inset: 0; width: 800px; height: 600px; }
</style>
</head>
<body><div class="grid">${tilesHtml}</div></body>
</html>`;

  fs.writeFileSync(tmpHtml, html, 'utf-8');
  const fileUrl = `file:///${tmpHtml.replace(/\\/g, '/')}`;

  execFileSync(
    browser,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      '--window-size=3200,1800',
      '--virtual-time-budget=3000',
      `--screenshot=${tmpPng}`,
      fileUrl,
    ],
    { stdio: 'pipe' },
  );

  const fullGrid = await Jimp.read(tmpPng);
  for (let i = 0; i < plates.length; i++) {
    const x = (i % 4) * 800;
    const y = Math.floor(i / 4) * 600;
    const tile = fullGrid.clone().crop({ x, y, w: 800, h: 600 });
    await tile.write(path.join(IMG_OUT, plates[i].file), { quality: 88 });
  }

  // Salva versão reduzida da grade para inspeção visual
  await fullGrid
    .clone()
    .resize({ w: 1280, h: 720 })
    .write(path.join(ROOT, 'scripts', '.tmp-mh-contact-sheet.jpg'), { quality: 86 });

  fs.rmSync(tmpHtml, { force: true });
  fs.rmSync(tmpPng, { force: true });
  console.log('✅ 11 placas editoriais distintas geradas em 1 passada (public/images/proc-*.jpg).');
}

async function main() {
  await buildLogoAndFavicons();
  await buildHeroAndAboutImages();
  await buildProcedureEditorialPlates();
}

main().catch((err) => {
  console.error('❌ Falha ao processar ativos MH Clinic:', err);
  process.exit(1);
});
