import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { chromium } from '@playwright/test';
import { createLogger } from '@/lib/logger';

const logger = createLogger('export-pdfs');
const PORT = 4323;
const BASE_URL = `http://127.0.0.1:${PORT}`;

const PAGES_TO_EXPORT = [
  { route: '/he/freelance', filename: 'tomer-mayost-freelance-he.pdf' },
  { route: '/en/freelance', filename: 'tomer-mayost-freelance-en.pdf' },
  { route: '/he/employers', filename: 'tomer-mayost-employers-he.pdf' },
  { route: '/en/employers', filename: 'tomer-mayost-employers-en.pdf' },
];

async function waitForServer(url: string, timeoutMs = 20_000): Promise<void> {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry until ready
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Preview server did not start within ${timeoutMs}ms at ${url}`);
}

async function main(): Promise<void> {
  const outDir = path.join(process.cwd(), 'tmp', 'pdf');
  fs.mkdirSync(outDir, { recursive: true });

  const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  logger.info('Starting Astro preview server for PDF export', { port: PORT });
  const server = spawn(npmCmd, ['run', 'preview', '--', '--host', '127.0.0.1', '--port', String(PORT)], {
    stdio: 'ignore',
    shell: process.platform === 'win32',
  });

  try {
    await waitForServer(BASE_URL);
    const browser = await chromium.launch();
    try {
      const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
      for (const item of PAGES_TO_EXPORT) {
        const targetUrl = `${BASE_URL}${item.route}`;
        const outPath = path.join(outDir, item.filename);
        logger.info('Exporting PDF', { route: item.route, outPath });
        await page.goto(targetUrl, { waitUntil: 'networkidle' });
        await page.pdf({
          path: outPath,
          format: 'A4',
          printBackground: true,
          margin: { top: '12mm', right: '12mm', bottom: '12mm', left: '12mm' },
        });
        const size = fs.statSync(outPath).size;
        logger.info('Exported PDF successfully', { filename: item.filename, bytes: size });
      }
    } finally {
      await browser.close();
    }
  } finally {
    server.kill();
    logger.info('Stopped preview server');
  }
}

main().catch((err) => {
  logger.error('PDF export failed', { error: err instanceof Error ? err.message : String(err) });
  process.exit(1);
});
