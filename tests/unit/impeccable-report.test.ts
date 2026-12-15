import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  buildImpeccableReport,
  evaluateDetectExitCode,
  formatImpeccableMarkdown,
  isAdvisoryFinding,
  normalizeTargetLocation,
  parseDetectJsonOutput,
  resolveImpeccableCli,
  type ImpeccableFinding,
} from '@/lib/impeccable-report';

describe('impeccable-report', () => {
  const rootDir = path.resolve('/workspace/portfolio');

  describe('resolveImpeccableCli', () => {
    it('resolves the installed local impeccable CLI entry via node when available', () => {
      const cli = resolveImpeccableCli(process.cwd(), 'win32', '/usr/bin/node');
      expect(cli.command).toBe('/usr/bin/node');
      expect(cli.shell).toBe(false);
      expect(cli.prefixArgs[0]).toContain('cli.js');
    });

    it('falls back to platform-appropriate npx when node_modules/impeccable is absent', () => {
      const winCli = resolveImpeccableCli(rootDir, 'win32');
      expect(winCli).toEqual({ command: 'npx.cmd', prefixArgs: ['impeccable'], shell: true });

      const linuxCli = resolveImpeccableCli(rootDir, 'linux');
      expect(linuxCli).toEqual({ command: 'npx', prefixArgs: ['impeccable'], shell: false });
    });
  });

  describe('normalizeTargetLocation', () => {
    it('preserves HTTP(S) and file URLs unchanged', () => {
      expect(normalizeTargetLocation('http://localhost:4321/en/', rootDir)).toBe('http://localhost:4321/en/');
      expect(normalizeTargetLocation('https://example.com/he/', rootDir)).toBe('https://example.com/he/');
      expect(normalizeTargetLocation('file:///tmp/index.html', rootDir)).toBe('file:///tmp/index.html');
    });

    it('converts paths inside rootDir to POSIX-style relative paths', () => {
      const inside = path.join(rootDir, 'src', 'styles', 'global.css');
      expect(normalizeTargetLocation(inside, rootDir)).toBe('src/styles/global.css');
    });

    it('keeps external paths normalized with forward slashes when outside rootDir', () => {
      const outside = path.resolve('/other/folder/page.html');
      expect(normalizeTargetLocation(outside, rootDir)).toContain('/other/folder/page.html');
    });
  });

  describe('parseDetectJsonOutput', () => {
    it('returns an empty array for blank stdout', () => {
      expect(parseDetectJsonOutput('   \n  ', rootDir)).toEqual([]);
    });

    it('parses valid detector findings and normalizes file paths', () => {
      const sampleFile = path.join(rootDir, 'src', 'styles', 'global.css');
      const raw = JSON.stringify([
        {
          antipattern: 'gradient-text',
          name: 'Gradient text',
          description: 'Avoid decorative gradient text.',
          severity: 'warning',
          category: 'slop',
          file: sampleFile,
          line: 326,
          snippet: 'background-clip: text',
        },
      ]);

      const findings = parseDetectJsonOutput(raw, rootDir);
      expect(findings).toHaveLength(1);
      expect(findings[0]?.file).toBe('src/styles/global.css');
      expect(findings[0]?.antipattern).toBe('gradient-text');
      expect(findings[0]?.line).toBe(326);
    });

    it('throws a descriptive error on malformed JSON', () => {
      expect(() => parseDetectJsonOutput('{not-json', rootDir)).toThrow(
        /Failed to parse impeccable detect JSON output/,
      );
    });

    it('throws a schema validation error when required fields are missing', () => {
      const invalid = JSON.stringify([{ antipattern: 'dark-glow' }]);
      expect(() => parseDetectJsonOutput(invalid, rootDir)).toThrow(
        /Invalid impeccable detect JSON schema/,
      );
    });
  });

  describe('isAdvisoryFinding & evaluateDetectExitCode', () => {
    it('detects advisory findings via flag or severity', () => {
      const base: ImpeccableFinding = {
        antipattern: 'em-dash',
        name: 'Em dash overuse',
        description: 'Advisory check',
        severity: 'warning',
        category: 'copy',
        file: 'src/index.astro',
      };
      expect(isAdvisoryFinding(base)).toBe(false);
      expect(isAdvisoryFinding({ ...base, advisory: true })).toBe(true);
      expect(isAdvisoryFinding({ ...base, severity: 'advisory' })).toBe(true);
    });

    it('evaluates detector exit codes accurately in strict and report-only modes', () => {
      expect(evaluateDetectExitCode(0, true)).toEqual({ passed: true, reason: 'clean' });
      expect(evaluateDetectExitCode(0, false)).toEqual({ passed: true, reason: 'clean' });
      expect(evaluateDetectExitCode(2, true)).toEqual({ passed: false, reason: 'primary_findings' });
      expect(evaluateDetectExitCode(2, false)).toEqual({ passed: true, reason: 'primary_findings' });
      expect(evaluateDetectExitCode(1, true)).toEqual({ passed: false, reason: 'operational_error' });
      expect(evaluateDetectExitCode(1, false)).toEqual({ passed: false, reason: 'operational_error' });
      expect(evaluateDetectExitCode(99, false)).toEqual({ passed: false, reason: 'unexpected_exit_code' });
    });
  });

  describe('buildImpeccableReport & formatImpeccableMarkdown', () => {
    it('aggregates counts by rule, category, severity, and target and formats markdown', () => {
      const findings: ImpeccableFinding[] = [
        {
          antipattern: 'cramped-padding',
          name: 'Cramped padding',
          description: 'Add inset spacing.',
          severity: 'warning',
          category: 'quality',
          file: 'dist/en/index.html',
          line: 1,
        },
        {
          antipattern: 'cramped-padding',
          name: 'Cramped padding',
          description: 'Add inset spacing.',
          severity: 'warning',
          category: 'quality',
          file: 'dist/he/index.html',
          line: 1,
        },
        {
          antipattern: 'em-dash',
          name: 'Em dash',
          description: 'Advisory copy note.',
          severity: 'advisory',
          category: 'copy',
          file: 'dist/en/index.html',
        },
      ];

      const report = buildImpeccableReport({
        findings,
        targets: ['dist/en/index.html', 'dist/he/index.html'],
        exitCode: 2,
        strict: true,
        timestamp: '2026-12-15T12:30:00.000Z',
      });

      expect(report.passed).toBe(false);
      expect(report.statusReason).toBe('primary_findings');
      expect(report.totalFindings).toBe(3);
      expect(report.primaryFindings).toBe(2);
      expect(report.advisoryFindings).toBe(1);
      expect(report.byCategory).toEqual({ quality: 2, copy: 1 });
      expect(report.bySeverity).toEqual({ warning: 2, advisory: 1 });
      expect(report.byTarget).toEqual({
        'dist/en/index.html': 2,
        'dist/he/index.html': 1,
      });
      expect(report.byRule[0]?.ruleId).toBe('cramped-padding');
      expect(report.byRule[0]?.count).toBe(2);

      const md = formatImpeccableMarkdown(report);
      expect(md).toContain('# Impeccable Design Verification Report');
      expect(md).toContain('FAILED (primary_findings, exit=2, strict=true)');
      expect(md).toContain('| `cramped-padding` | Cramped padding | quality | warning | 2 |');
      expect(md).toContain('| `dist/en/index.html` | 2 |');
    });

    it('renders a clean summary markdown when zero findings exist', () => {
      const cleanReport = buildImpeccableReport({
        findings: [],
        targets: ['src'],
        exitCode: 0,
        strict: true,
        timestamp: '2026-12-15T12:30:00.000Z',
      });
      const md = formatImpeccableMarkdown(cleanReport);
      expect(cleanReport.passed).toBe(true);
      expect(md).toContain('PASSED (clean, exit=0, strict=true)');
      expect(md).toContain('No design anti-patterns or quality findings detected.');
    });
  });
});
