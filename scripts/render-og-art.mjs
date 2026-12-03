import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { Jimp } from 'jimp';

const ROOT = process.cwd();
const LOGO_FULL_PATH = path.join(ROOT, 'public', 'images', 'logo-mh-full.jpg');
const EDITORIAL_IMG_PATH = path.join(ROOT, 'public', 'images', 'mh-about-editorial.jpg');
const HERO_BG_PATH = path.join(ROOT, 'public', 'images', 'mh-hero-desktop.jpg');
const TMP_HTML = path.join(ROOT, 'scripts', '.tmp-og-art.html');
const TMP_PNG = path.join(ROOT, 'scripts', '.tmp-og-art.png');
const OUT_OG_JPG = path.join(ROOT, 'public', 'og-image.jpg');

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
  throw new Error('Chrome/Edge executable not found for OG art rendering.');
}

function fileToDataUri(filePath, mime = 'image/jpeg') {
  const b64 = fs.readFileSync(filePath).toString('base64');
  return `data:${mime};base64,${b64}`;
}

async function main() {
  const browser = findBrowser();
  const logoUri = fileToDataUri(LOGO_FULL_PATH, 'image/jpeg');
  const editorialUri = fileToDataUri(EDITORIAL_IMG_PATH, 'image/jpeg');
  const heroBgUri = fileToDataUri(HERO_BG_PATH, 'image/jpeg');

  const html = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Gilda+Display&family=Josefin+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 1200px;
      height: 630px;
      overflow: hidden;
      background: #461E2A;
      font-family: 'DM Sans', system-ui, sans-serif;
      color: #FCF9F4;
      -webkit-font-smoothing: antialiased;
    }
    .canvas {
      position: relative;
      width: 1200px;
      height: 630px;
      background: linear-gradient(132deg, #2B0E17 0%, #461E2A 54%, #35141E 100%);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 46px 56px;
      overflow: hidden;
    }
    .bg-wash {
      position: absolute;
      inset: 0;
      background-image: url('${heroBgUri}');
      background-size: cover;
      background-position: center;
      opacity: 0.14;
      filter: grayscale(30%);
    }
    .glow-1 {
      position: absolute;
      left: -80px;
      top: -60px;
      width: 440px;
      height: 440px;
      border-radius: 999px;
      background: radial-gradient(circle, rgba(231, 208, 188, 0.18), transparent 65%);
    }
    .glow-2 {
      position: absolute;
      right: 220px;
      bottom: -90px;
      width: 420px;
      height: 420px;
      border-radius: 999px;
      background: radial-gradient(circle, rgba(198, 169, 139, 0.16), transparent 65%);
    }
    .frame-outer {
      position: absolute;
      inset: 18px;
      border: 1.5px solid rgba(231, 208, 188, 0.48);
      border-radius: 26px;
      pointer-events: none;
    }
    .frame-inner {
      position: absolute;
      inset: 25px;
      border: 1px solid rgba(231, 208, 188, 0.18);
      border-radius: 20px;
      pointer-events: none;
    }
    .left {
      position: relative;
      z-index: 2;
      width: 675px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding-left: 10px;
    }
    .pill {
      display: inline-flex;
      align-items: center;
      gap: 9px;
      width: fit-content;
      padding: 7px 16px;
      border-radius: 999px;
      background: rgba(34, 11, 18, 0.56);
      border: 1px solid rgba(231, 208, 188, 0.36);
      font-family: 'Josefin Sans', sans-serif;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: #E7D0BC;
    }
    .pill-dot {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      background: #E7D0BC;
    }
    .brand-row {
      margin-top: 22px;
      display: flex;
      align-items: center;
      gap: 22px;
    }
    .logo-box {
      width: 170px;
      height: 112px;
      border-radius: 20px;
      background: #461E2A;
      border: 1.5px solid rgba(231, 208, 188, 0.52);
      box-shadow: 0 18px 36px -14px rgba(18, 4, 8, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 10px;
      flex-shrink: 0;
    }
    .logo-box img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
    .titles h1 {
      font-family: 'Gilda Display', Georgia, serif;
      font-size: 46px;
      font-weight: 400;
      line-height: 1.06;
      color: #FCF9F4;
      letter-spacing: -0.01em;
    }
    .titles .sub {
      margin-top: 8px;
      font-family: 'Josefin Sans', sans-serif;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 0.26em;
      text-transform: uppercase;
      color: #E7D0BC;
    }
    .divider {
      margin: 24px 0 20px;
      width: 150px;
      height: 1.8px;
      border-radius: 999px;
      background: linear-gradient(90deg, #E7D0BC 0%, #C6A98B 60%, transparent 100%);
    }
    .headline {
      font-family: 'Gilda Display', Georgia, serif;
      font-size: 30px;
      font-weight: 400;
      line-height: 1.24;
      color: #F5ECDF;
      max-width: 625px;
    }
    .pillars {
      margin-top: 14px;
      font-size: 15px;
      font-weight: 500;
      letter-spacing: 0.03em;
      color: rgba(231, 208, 188, 0.85);
    }
    .meta-card {
      margin-top: 26px;
      display: inline-flex;
      align-items: center;
      gap: 22px;
      padding: 14px 24px;
      border-radius: 18px;
      background: rgba(34, 11, 18, 0.62);
      border: 1px solid rgba(231, 208, 188, 0.34);
      width: fit-content;
    }
    .meta-item .lbl {
      font-family: 'Josefin Sans', sans-serif;
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #C6A98B;
    }
    .meta-item .val {
      margin-top: 3px;
      font-size: 15px;
      font-weight: 600;
      color: #FCF9F4;
    }
    .v-sep {
      width: 1px;
      height: 32px;
      background: rgba(231, 208, 188, 0.32);
    }

    .right {
      position: relative;
      z-index: 2;
      width: 382px;
      height: 504px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .arch-outline {
      position: absolute;
      inset: -10px -10px 10px 10px;
      border: 1.5px solid rgba(231, 208, 188, 0.52);
      border-radius: 196px 196px 26px 26px;
    }
    .arch-photo {
      position: relative;
      width: 100%;
      height: 100%;
      border-radius: 192px 192px 22px 22px;
      overflow: hidden;
      border: 2.5px solid rgba(231, 208, 188, 0.65);
      box-shadow: 0 28px 60px -18px rgba(15, 3, 7, 0.68);
    }
    .arch-photo img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
    }
    .arch-photo::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(49, 18, 28, 0.06) 0%, rgba(49, 18, 28, 0.34) 100%);
    }
    .bottom-bar {
      position: absolute;
      left: 56px;
      right: 56px;
      bottom: 18px;
      height: 3px;
      border-radius: 999px;
      background: linear-gradient(90deg, #E7D0BC 0%, #C6A98B 48%, transparent 100%);
    }
  </style>
</head>
<body>
  <div class="canvas">
    <div class="bg-wash"></div>
    <div class="glow-1"></div>
    <div class="glow-2"></div>
    <div class="frame-outer"></div>
    <div class="frame-inner"></div>

    <div class="left">
      <div class="pill">
        <span class="pill-dot"></span>
        <span>Vitória da Conquista · Bahia</span>
      </div>

      <div class="brand-row">
        <div class="logo-box">
          <img src="${logoUri}" alt="Logotipo oficial MH Clinic" />
        </div>
        <div class="titles">
          <h1>Dra. Mariana<br />Harkbart</h1>
          <div class="sub">MH Clinic · Estética Avançada</div>
        </div>
      </div>

      <div class="divider"></div>

      <p class="headline">Harmonização Facial, Rejuvenescimento e Saúde Integrativa.</p>
      <p class="pillars">Centro Médico Otávio Santos · Sala 501 · Recreio</p>

      <div class="meta-card">
        <div class="meta-item">
          <div class="lbl">Registro Profissional</div>
          <div class="val">CRBM 20177 — CRBM-BA</div>
        </div>
        <div class="v-sep"></div>
        <div class="meta-item">
          <div class="lbl">WhatsApp</div>
          <div class="val">+55 77 9989-2025</div>
        </div>
      </div>
    </div>

    <div class="right">
      <div class="arch-outline"></div>
      <div class="arch-photo">
        <img src="${editorialUri}" alt="Identidade editorial MH Clinic" />
      </div>
    </div>

    <div class="bottom-bar"></div>
  </div>
</body>
</html>`;

  fs.writeFileSync(TMP_HTML, html, 'utf-8');

  const fileUrl = `file:///${TMP_HTML.replace(/\\/g, '/')}`;
  execFileSync(
    browser,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      '--window-size=1200,630',
      '--virtual-time-budget=5000',
      `--screenshot=${TMP_PNG}`,
      fileUrl,
    ],
    { stdio: 'inherit' },
  );

  const rendered = await Jimp.read(TMP_PNG);
  if (rendered.width !== 1200 || rendered.height !== 630) {
    rendered.cover({ w: 1200, h: 630 });
  }
  await rendered.write(OUT_OG_JPG, { quality: 90 });

  fs.rmSync(TMP_HTML, { force: true });
  fs.rmSync(TMP_PNG, { force: true });

  const stats = fs.statSync(OUT_OG_JPG);
  console.log(
    `✅ Open Graph exclusivo MH Clinic gerado: public/og-image.jpg (${rendered.width}x${rendered.height}, ${Math.round(stats.size / 1024)} KB)`,
  );
}

main().catch((err) => {
  console.error('❌ Falha ao gerar Open Graph MH Clinic:', err);
  process.exit(1);
});
