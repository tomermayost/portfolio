import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { createLogger, resolveLogLevel } from '@/lib/logger';
import {
  buildImpeccableReport,
  formatImpeccableMarkdown,
  normalizeTargetLocation,
  parseDetectJsonOutput,
  resolveImpeccableCli,
} from '@/lib/impeccable-report';

const REDIRECT_SEGMENTS = new Set(['employers', 'freelance']);

function parseCliFlagValue(args: string[], flag: string): string | undefined {
  const index = args.indexOf(flag);
  if (index !== -1 && index + 1 < args.length) {
    return args[index + 1];
  }
  const inline = args.find((arg) => arg.startsWith(`${flag}=`));
  return inline ? inline.slice(flag.length + 1) : undefined;
}

function collectBuiltHtmlFiles(distDir: string): string[] {
  if (!fs.existsSync(distDir)) {
    return [];
  }
  const results: string[] = [];
  const walk = (dir: string): void => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === '_astro') continue;
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (REDIRECT_SEGMENTS.has(entry.name)) continue;
        walk(fullPath);
      } else if (entry.isFile() && entry.name.endsWith('.html')) {
        if (path.resolve(dir) === path.resolve(distDir) && entry.name === 'index.html') {
          continue;
        }
        results.push(fullPath);
      }
    }
  };
  walk(distDir);
  return results.sort();
}

function main(): void {
  const args = process.argv.slice(2);
  const rawLogLevel = parseCliFlagValue(args, '--log-level');
  const logger = createLogger('verify-design', { level: resolveLogLevel(rawLogLevel) });

  const rootDir = process.cwd();
  const reportOnly = args.includes('--report-only');
  const includeDist = args.includes('--dist');
  const strict = !reportOnly;
  const viewport = parseCliFlagValue(args, '--viewport');
  const outPrefix = parseCliFlagValue(args, '--out-name') ?? 'design-report';

  const valueFlags = new Set(['--log-level', '--viewport', '--out-name']);
  const explicitTargets: string[] = [];
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (valueFlags.has(arg)) {
      i += 1;
      continue;
    }
    if (arg.startsWith('--')) {
      continue;
    }
    explicitTargets.push(arg);
  }

  const targets: string[] = [...explicitTargets];
  if (targets.length === 0) {
    targets.push('src');
    if (includeDist) {
      const htmlFiles = collectBuiltHtmlFiles(path.join(rootDir, 'dist'));
      if (htmlFiles.length === 0) {
        logger.error('Requested --dist scan, but no built HTML pages were found in dist/. Run npm run build first.');
        process.exit(1);
      }
      targets.push(...htmlFiles.map((f) => normalizeTargetLocation(f, rootDir)));
    }
  }

  const cli = resolveImpeccableCli(rootDir);
  const detectArgs = [...cli.prefixArgs, 'detect', '--json'];
  if (viewport) {
    detectArgs.push('--viewport', viewport);
  }
  detectArgs.push(...targets);

  logger.info('Starting Impeccable design verification', {
    logLevel: logger.level,
    strict,
    viewport: viewport ?? 'default',
    targetCount: targets.length,
  });
  logger.debug('Resolved Impeccable CLI invocation', {
    command: cli.command,
    shell: cli.shell,
    args: detectArgs,
  });

  const result = spawnSync(cli.command, detectArgs, {
    cwd: rootDir,
    encoding: 'utf-8',
    maxBuffer: 32 * 1024 * 1024,
    shell: cli.shell,
  });

  if (result.error) {
    logger.error('Failed to execute Impeccable detector process', {
      error: result.error.message,
    });
    process.exit(1);
  }

  const exitCode = result.status ?? 1;
  if (result.stderr && result.stderr.trim().length > 0) {
    logger.debug('Detector stderr stream', { stderr: result.stderr.trim() });
  }

  let findings;
  try {
    findings = parseDetectJsonOutput(result.stdout ?? '', rootDir);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    logger.error('Could not parse detector output', {
      exitCode,
      error: message,
      stderr: (result.stderr ?? '').trim(),
    });
    process.exit(1);
  }

  const report = buildImpeccableReport({
    findings,
    targets,
    exitCode,
    strict,
  });

  const outDir = path.join(rootDir, 'tmp', 'impeccable');
  fs.mkdirSync(outDir, { recursive: true });
  const jsonPath = path.join(outDir, `${outPrefix}.json`);
  const mdPath = path.join(outDir, `${outPrefix}.md`);

  fs.writeFileSync(jsonPath, JSON.stringify(report, null, 2), 'utf-8');
  fs.writeFileSync(mdPath, formatImpeccableMarkdown(report), 'utf-8');

  logger.info('Wrote Impeccable verification artifacts', {
    jsonPath: normalizeTargetLocation(jsonPath, rootDir),
    mdPath: normalizeTargetLocation(mdPath, rootDir),
    exitCode: report.exitCode,
    statusReason: report.statusReason,
    totalFindings: report.totalFindings,
    primaryFindings: report.primaryFindings,
    advisoryFindings: report.advisoryFindings,
  });

  for (const rule of report.byRule) {
    logger.warn('Design rule triggered', {
      ruleId: rule.ruleId,
      category: rule.category,
      severity: rule.severity,
      count: rule.count,
    });
  }

  if (!report.passed) {
    logger.error('Impeccable design verification failed', {
      reason: report.statusReason,
      primaryFindings: report.primaryFindings,
    });
    process.exit(1);
  }

  logger.info('Impeccable design verification completed', {
    passed: report.passed,
    strict: report.strict,
  });
}

main();
