import fs from 'node:fs';
import path from 'node:path';
import { createLogger } from '@/lib/logger';
import { ProjectSchema } from '@/lib/schema';
import { projects } from '@/data/projects';
import { he } from '@/data/i18n/he';
import { en } from '@/data/i18n/en';

const logger = createLogger('validate-content');

function collectKeys(obj: unknown, prefix = ''): string[] {
  if (Array.isArray(obj)) {
    return [prefix];
  }
  if (obj && typeof obj === 'object') {
    return Object.entries(obj as Record<string, unknown>).flatMap(([k, v]) =>
      collectKeys(v, prefix ? `${prefix}.${k}` : k),
    );
  }
  return [prefix];
}

function main(): void {
  const rootDir = process.cwd();
  const publicDir = path.join(rootDir, 'public');
  const requireAssets = process.argv.includes('--check-assets');

  logger.info('Starting portfolio content validation', {
    projectCount: projects.length,
    requireAssets,
  });

  const errors: string[] = [];
  const warnings: string[] = [];

  // 1. Validate all projects against strict Zod schema
  for (const project of projects) {
    const parsed = ProjectSchema.safeParse(project);
    if (!parsed.success) {
      errors.push(`Schema validation failed for ${project.slug}: ${parsed.error.message}`);
    } else {
      logger.debug('Validated project schema', { slug: project.slug, visibility: project.visibility });
    }
  }

  // 2. Check translation key parity
  const heKeys = new Set(collectKeys(he));
  const enKeys = new Set(collectKeys(en));
  for (const key of heKeys) {
    if (!enKeys.has(key)) errors.push(`Missing English translation key: ${key}`);
  }
  for (const key of enKeys) {
    if (!heKeys.has(key)) errors.push(`Missing Hebrew translation key: ${key}`);
  }

  // 3. Check asset existence on disk
  let checkedAssets = 0;
  for (const project of projects) {
    const assetPaths = [project.diagramSrc, ...project.media.map((m) => m.src)];
    for (const relSrc of assetPaths) {
      checkedAssets += 1;
      const absPath = path.join(publicDir, relSrc.replace(/^\//, ''));
      if (!fs.existsSync(absPath)) {
        const msg = `Missing asset for "${project.slug}": ${relSrc}`;
        if (requireAssets) {
          errors.push(msg);
        } else {
          warnings.push(msg);
        }
      } else {
        const size = fs.statSync(absPath).size;
        if (size === 0) {
          errors.push(`Empty asset file for "${project.slug}": ${relSrc}`);
        }
      }
    }
  }

  const tmpDir = path.join(rootDir, 'tmp');
  fs.mkdirSync(tmpDir, { recursive: true });
  const reportPath = path.join(tmpDir, 'content-validation.json');
  const report = {
    timestamp: new Date().toISOString(),
    projectCount: projects.length,
    checkedAssets,
    translationKeyCount: heKeys.size,
    warnings,
    errors,
    passed: errors.length === 0,
  };
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2), 'utf-8');
  logger.info('Wrote validation report', { reportPath, passed: report.passed, warnings: warnings.length, errors: errors.length });

  if (warnings.length > 0) {
    for (const w of warnings) logger.warn(w);
  }
  if (errors.length > 0) {
    for (const e of errors) logger.error(e);
    process.exit(1);
  }
}

main();
