import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';

export const ImpeccableFindingSchema = z.looseObject({
  antipattern: z.string().min(1),
  name: z.string().min(1),
  description: z.string(),
  severity: z.string().min(1),
  category: z.string().min(1),
  file: z.string().min(1),
  line: z.number().int().nonnegative().optional(),
  snippet: z.string().optional(),
  advisory: z.boolean().optional(),
});

export type ImpeccableFinding = z.infer<typeof ImpeccableFindingSchema>;

export interface RuleSummary {
  ruleId: string;
  name: string;
  category: string;
  severity: string;
  count: number;
}

export interface ImpeccableAuditReport {
  timestamp: string;
  targets: string[];
  exitCode: number;
  strict: boolean;
  passed: boolean;
  statusReason: 'clean' | 'primary_findings' | 'operational_error' | 'unexpected_exit_code';
  totalFindings: number;
  primaryFindings: number;
  advisoryFindings: number;
  byCategory: Record<string, number>;
  bySeverity: Record<string, number>;
  byTarget: Record<string, number>;
  byRule: RuleSummary[];
  findings: ImpeccableFinding[];
}

export interface ExitEvaluation {
  passed: boolean;
  reason: ImpeccableAuditReport['statusReason'];
}

export interface ImpeccableCliInvocation {
  command: string;
  prefixArgs: string[];
  shell: boolean;
}

export function resolveImpeccableCli(
  rootDir: string,
  platform: NodeJS.Platform = process.platform,
  nodeExecPath: string = process.execPath,
): ImpeccableCliInvocation {
  const pkgPath = path.join(rootDir, 'node_modules', 'impeccable', 'package.json');
  if (fs.existsSync(pkgPath)) {
    try {
      const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8')) as {
        bin?: string | Record<string, string>;
      };
      const relBin = typeof pkg.bin === 'string' ? pkg.bin : pkg.bin?.impeccable;
      if (relBin) {
        const absBin = path.join(rootDir, 'node_modules', 'impeccable', relBin);
        if (fs.existsSync(absBin)) {
          return { command: nodeExecPath, prefixArgs: [absBin], shell: false };
        }
      }
    } catch {
      // Fall back to npx invocation below
    }
  }
  const isWin = platform === 'win32';
  return {
    command: isWin ? 'npx.cmd' : 'npx',
    prefixArgs: ['impeccable'],
    shell: isWin,
  };
}

export function normalizeTargetLocation(rawLocation: string, rootDir: string): string {
  if (/^https?:\/\//i.test(rawLocation) || /^file:\/\//i.test(rawLocation)) {
    return rawLocation;
  }
  const rel = path.relative(rootDir, rawLocation);
  if (!rel || rel.startsWith('..')) {
    return rawLocation.replace(/\\/g, '/');
  }
  return rel.replace(/\\/g, '/');
}

export function isAdvisoryFinding(finding: ImpeccableFinding): boolean {
  return finding.advisory === true || finding.severity.toLowerCase() === 'advisory';
}

export function parseDetectJsonOutput(rawStdout: string, rootDir: string): ImpeccableFinding[] {
  const trimmed = rawStdout.trim();
  if (!trimmed) {
    return [];
  }
  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(trimmed);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    throw new Error(`Failed to parse impeccable detect JSON output: ${message}`);
  }

  const parsed = z.array(ImpeccableFindingSchema).safeParse(parsedJson);
  if (!parsed.success) {
    throw new Error(`Invalid impeccable detect JSON schema: ${parsed.error.message}`);
  }

  return parsed.data.map((item) => ({
    ...item,
    file: normalizeTargetLocation(item.file, rootDir),
  }));
}

export function evaluateDetectExitCode(exitCode: number, strict: boolean): ExitEvaluation {
  if (exitCode === 0) {
    return { passed: true, reason: 'clean' };
  }
  if (exitCode === 2) {
    return { passed: !strict, reason: 'primary_findings' };
  }
  if (exitCode === 1) {
    return { passed: false, reason: 'operational_error' };
  }
  return { passed: false, reason: 'unexpected_exit_code' };
}

export function buildImpeccableReport(params: {
  findings: ImpeccableFinding[];
  targets: string[];
  exitCode: number;
  strict: boolean;
  timestamp?: string;
}): ImpeccableAuditReport {
  const { findings, targets, exitCode, strict, timestamp = new Date().toISOString() } = params;
  const evaluation = evaluateDetectExitCode(exitCode, strict);

  const byCategory: Record<string, number> = {};
  const bySeverity: Record<string, number> = {};
  const byTarget: Record<string, number> = {};
  const ruleMap = new Map<string, RuleSummary>();

  let advisoryFindings = 0;
  let primaryFindings = 0;

  for (const finding of findings) {
    if (isAdvisoryFinding(finding)) {
      advisoryFindings += 1;
    } else {
      primaryFindings += 1;
    }

    byCategory[finding.category] = (byCategory[finding.category] ?? 0) + 1;
    bySeverity[finding.severity] = (bySeverity[finding.severity] ?? 0) + 1;
    byTarget[finding.file] = (byTarget[finding.file] ?? 0) + 1;

    const existing = ruleMap.get(finding.antipattern);
    if (existing) {
      existing.count += 1;
    } else {
      ruleMap.set(finding.antipattern, {
        ruleId: finding.antipattern,
        name: finding.name,
        category: finding.category,
        severity: finding.severity,
        count: 1,
      });
    }
  }

  const byRule = Array.from(ruleMap.values()).sort(
    (a, b) => b.count - a.count || a.ruleId.localeCompare(b.ruleId),
  );

  return {
    timestamp,
    targets,
    exitCode,
    strict,
    passed: evaluation.passed,
    statusReason: evaluation.reason,
    totalFindings: findings.length,
    primaryFindings,
    advisoryFindings,
    byCategory,
    bySeverity,
    byTarget,
    byRule,
    findings,
  };
}

export function formatImpeccableMarkdown(report: ImpeccableAuditReport): string {
  const lines: string[] = [
    '# Impeccable Design Verification Report',
    '',
    `- **Timestamp:** ${report.timestamp}`,
    `- **Status:** ${report.passed ? 'PASSED' : 'FAILED'} (${report.statusReason}, exit=${report.exitCode}, strict=${report.strict})`,
    `- **Targets Scanned (${report.targets.length}):** ${report.targets.map((t) => `\`${t}\``).join(', ')}`,
    `- **Findings:** ${report.totalFindings} total (${report.primaryFindings} primary, ${report.advisoryFindings} advisory)`,
    '',
  ];

  if (report.byRule.length === 0) {
    lines.push('## Summary', '', 'No design anti-patterns or quality findings detected.', '');
    return lines.join('\n');
  }

  lines.push(
    '## Findings by Rule',
    '',
    '| Rule ID | Name | Category | Severity | Count |',
    '| :--- | :--- | :--- | :--- | ---: |',
  );
  for (const rule of report.byRule) {
    lines.push(`| \`${rule.ruleId}\` | ${rule.name} | ${rule.category} | ${rule.severity} | ${rule.count} |`);
  }
  lines.push('');

  const sortedTargets = Object.entries(report.byTarget).sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
  );
  lines.push('## Findings by Target', '', '| Target | Count |', '| :--- | ---: |');
  for (const [target, count] of sortedTargets) {
    lines.push(`| \`${target}\` | ${count} |`);
  }
  lines.push('');

  return lines.join('\n');
}
