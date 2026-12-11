import fs from 'fs';
import path from 'path';
import net from 'net';
import { spawn } from 'child_process';
import puppeteer from 'puppeteer';

// /startseite bleibt in der Liste, damit alte Links nicht ins Leere laufen:
// Die App leitet dort auf "/" um, die Datei enthält also die Startseite samt Canonical auf "/".
const routes = ['/', '/preise', '/uebermich', '/impressum', '/startseite',
  '/kontakt', '/policy', '/leistungen', '/systemische-therapie-luebeck',
  '/paartherapie-luebeck', '/hypnose-luebeck', '/angst-innere-unruhe-luebeck', '/sexualtherapie-luebeck',
  '/persoenlichkeitsentwicklung-luebeck', '/familientherapie-luebeck', '/mutterschaft-luebeck', '/elternschaft-luebeck',
  '/coaching-luebeck', '/business-coaching-luebeck', '/stress-burnout-coaching-luebeck', '/online-coaching', '/online-therapie',
  '/workshops-fuer-unternehmen'];

(async () => {
  const distDir = path.resolve('dist');
  const host = '127.0.0.1';
  const port = 4173;
  const base = `http://${host}:${port}`;

  // start vite preview serving the dist directory
  // Vite direkt mit node starten: Über npx läuft der eigentliche Server in einem Enkelprozess,
  // den das Beenden am Ende nicht erreicht. Er blieb dann stehen und belegte den Port.
  const viteBin = path.resolve('node_modules', 'vite', 'bin', 'vite.js');
  const preview = spawn(process.execPath, [viteBin, 'preview', '--strictPort', '--port', String(port), '--host', host], {
    stdio: 'inherit',
    env: process.env,
  });

  // Startet der Server nicht (etwa weil der Port belegt ist), abbrechen,
  // statt Seiten von einem fremden Prozess auf demselben Port zu rendern.
  let shuttingDown = false;
  preview.once('exit', (code) => {
    if (shuttingDown) return;
    console.error(`Preview server exited early (code ${code}). Is port ${port} in use?`);
    process.exit(1);
  });

  const waitForPort = (p, h, timeoutMs = 15000) => new Promise((resolve, reject) => {
    const start = Date.now();
    const tryOnce = () => {
      const socket = new net.Socket();
      socket.setTimeout(2000);
      socket.once('connect', () => { socket.destroy(); resolve(true); });
      socket.once('timeout', () => { socket.destroy(); retry(); });
      socket.once('error', () => { socket.destroy(); retry(); });
      socket.connect(p, h);
    };
    const retry = () => {
      if (Date.now() - start > timeoutMs) return reject(new Error('Timed out waiting for preview server'));
      setTimeout(tryOnce, 200);
    };
    tryOnce();
  });

  await waitForPort(port, host);

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();

  for (const route of routes) {
    const url = `${base}${route}`;
    await page.goto(url, { waitUntil: 'networkidle2' });
    await page.waitForSelector('#root');
    const html = await page.content();
    const fileName = route === '/' ? 'index.html' : `${route.replace(/^\//, '')}.html`;
    fs.writeFileSync(path.join(distDir, fileName), html);
    console.log('Prerendered:', fileName);
  }

  await browser.close();

  // Gracefully shut down the preview server and wait for exit
  const killProcess = (child, timeoutMs = 5000) => new Promise((resolve) => {
    let resolved = false;
    const done = () => { if (!resolved) { resolved = true; resolve(); } };
    child.once('exit', done);
    child.once('close', done);
    try { child.kill('SIGTERM'); } catch { }
    setTimeout(() => { try { child.kill('SIGKILL'); } catch { } }, timeoutMs);
    setTimeout(done, timeoutMs + 500);
  });

  shuttingDown = true;
  await killProcess(preview);
})();