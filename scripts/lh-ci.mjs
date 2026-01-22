#!/usr/bin/env node
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import http from 'node:http';
import lighthouse from 'lighthouse';
import { launch as launchChrome } from 'chrome-launcher';

const PREVIEW_PORT = process.env.PORT ? Number(process.env.PORT) : 4173;
const BASE_URL = `http://localhost:${PREVIEW_PORT}`;
const ROUTES = ['/', '/services', '/pricing', '/contact', '/aboutme'];
const REPORT_DIR = path.resolve(process.cwd(), 'lighthouse-reports');

async function waitForServer(url, timeoutMs = 30000) {
    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
        try {
            await new Promise((resolve, reject) => {
                const req = http.get(url, (res) => {
                    res.resume();
                    if (res.statusCode && res.statusCode < 500) resolve();
                    else reject(new Error(`HTTP ${res.statusCode}`));
                });
                req.on('error', reject);
                req.setTimeout(3000, () => {
                    req.destroy(new Error('timeout'));
                });
            });
            return true;
        } catch {
            await new Promise((r) => setTimeout(r, 500));
        }
    }
    throw new Error(`Server nicht erreichbar unter ${url}`);
}

async function startPreview() {
    const child = spawn('npm', ['run', 'preview', '--', '--port', String(PREVIEW_PORT), '--strictPort'], {
        stdio: 'inherit',
        env: process.env,
    });
    await waitForServer(BASE_URL);
    return child;
}

async function runLighthouseFor(url, chrome) {
    const result = await lighthouse(url, {
        port: chrome.port,
        logLevel: 'error',
        output: ['html', 'json'],
        preset: 'desktop',
        onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
        chromeFlags: ['--headless=new'],
    });
    return result;
}

function formatRouteName(route) {
    if (route === '/' || route === '') return 'home';
    return route.replace(/^\//, '').replace(/\W+/g, '-');
}

function toSeconds(ms) { return Math.round(ms) / 1000; }

async function main() {
    await fs.mkdir(REPORT_DIR, { recursive: true });

    const preview = await startPreview();
    const chrome = await launchChrome({ chromeFlags: ['--headless=new'] });
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');

    try {
        console.log(`\nLighthouse – Starte Audits für: ${ROUTES.join(', ')}\n`);

        for (const route of ROUTES) {
            const url = new URL(route, BASE_URL).toString();
            const { lhr, report } = await runLighthouseFor(url, chrome);

            const name = `${formatRouteName(route)}-${timestamp}`;
            const htmlPath = path.join(REPORT_DIR, `${name}.html`);
            const jsonPath = path.join(REPORT_DIR, `${name}.json`);

            // report is [html, json]
            await fs.writeFile(htmlPath, report[0], 'utf8');
            await fs.writeFile(jsonPath, JSON.stringify(lhr, null, 2), 'utf8');

            const lcp = lhr.audits['largest-contentful-paint']?.numericValue ?? NaN;
            const inp = lhr.audits['interaction-to-next-paint']?.numericValue ?? NaN;
            const cls = lhr.audits['cumulative-layout-shift']?.numericValue ?? NaN;
            const perf = Math.round((lhr.categories.performance?.score ?? 0) * 100);

            console.log(`• ${route.padEnd(10)} | Perf: ${perf}\tLCP: ${toSeconds(lcp)}s\tINP: ${Math.round(inp)}ms\tCLS: ${cls}`);
            console.log(`  Reports: ${path.relative(process.cwd(), htmlPath)} , ${path.relative(process.cwd(), jsonPath)}`);
        }

        console.log(`\nFertig. Berichte in: ${path.relative(process.cwd(), REPORT_DIR)}\n`);
    } finally {
        try { await chrome.kill(); } catch { }
        try { preview.kill('SIGINT'); } catch { }
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
