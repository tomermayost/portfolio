import { describe, expect, it, vi, afterEach } from 'vitest';
import { createLogger, formatLogEntry, resolveLogLevel, type LogEntry } from '@/lib/logger';

describe('logger', () => {
  const originalLevel = process.env.LOG_LEVEL;

  afterEach(() => {
    if (originalLevel === undefined) {
      delete process.env.LOG_LEVEL;
    } else {
      process.env.LOG_LEVEL = originalLevel;
    }
  });

  it('resolves valid log levels and falls back to info', () => {
    expect(resolveLogLevel('debug')).toBe('debug');
    expect(resolveLogLevel('WARN')).toBe('warn');
    expect(resolveLogLevel('error')).toBe('error');
    expect(resolveLogLevel('invalid-level')).toBe('info');
    process.env.LOG_LEVEL = 'debug';
    expect(resolveLogLevel()).toBe('debug');
  });

  it('filters messages below the configured threshold', () => {
    const captured: LogEntry[] = [];
    const logger = createLogger('test-scope', {
      level: 'warn',
      writer: (entry) => captured.push(entry),
    });

    logger.debug('hidden debug');
    logger.info('hidden info');
    logger.warn('visible warn', { count: 2 });
    logger.error('visible error', { code: 'E_FAIL' });

    expect(captured).toHaveLength(2);
    expect(captured[0].level).toBe('warn');
    expect(captured[0].context).toEqual({ count: 2 });
    expect(captured[1].level).toBe('error');
    expect(captured[1].scope).toBe('test-scope');
  });

  it('formats both human-readable and JSON log entries', () => {
    const entry: LogEntry = {
      timestamp: '2026-12-11T10:00:00.000Z',
      level: 'info',
      scope: 'validator',
      message: 'Checked projects',
      context: { total: 7 },
    };

    const text = formatLogEntry(entry, false);
    expect(text).toContain('[INFO] [validator] Checked projects');
    expect(text).toContain('{"total":7}');

    const json = formatLogEntry(entry, true);
    expect(JSON.parse(json)).toEqual(entry);
  });

  it('routes default writer to console methods by level', () => {
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const logger = createLogger('console-check', { level: 'debug' });
    logger.debug('d');
    logger.info('i');
    logger.warn('w');
    logger.error('e');

    expect(logSpy).toHaveBeenCalledTimes(2);
    expect(warnSpy).toHaveBeenCalledTimes(1);
    expect(errSpy).toHaveBeenCalledTimes(1);

    logSpy.mockRestore();
    warnSpy.mockRestore();
    errSpy.mockRestore();
  });
});
