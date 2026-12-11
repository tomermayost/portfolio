export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const LEVEL_PRIORITY: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
};

export interface LogEntry {
  timestamp: string;
  level: LogLevel;
  scope: string;
  message: string;
  context?: Record<string, unknown>;
}

export type LogWriter = (entry: LogEntry, formatted: string) => void;

export interface LoggerOptions {
  level?: LogLevel;
  json?: boolean;
  writer?: LogWriter;
}

export interface Logger {
  readonly scope: string;
  readonly level: LogLevel;
  debug(message: string, context?: Record<string, unknown>): void;
  info(message: string, context?: Record<string, unknown>): void;
  warn(message: string, context?: Record<string, unknown>): void;
  error(message: string, context?: Record<string, unknown>): void;
}

export function resolveLogLevel(raw?: string): LogLevel {
  const normalized = (raw ?? process.env.LOG_LEVEL ?? 'info').trim().toLowerCase();
  if (normalized === 'debug' || normalized === 'info' || normalized === 'warn' || normalized === 'error') {
    return normalized;
  }
  return 'info';
}

function defaultWriter(entry: LogEntry, formatted: string): void {
  if (entry.level === 'error') {
    console.error(formatted);
  } else if (entry.level === 'warn') {
    console.warn(formatted);
  } else {
    console.log(formatted);
  }
}

export function formatLogEntry(entry: LogEntry, json = false): string {
  if (json) {
    return JSON.stringify(entry);
  }
  const ctx =
    entry.context && Object.keys(entry.context).length > 0
      ? ` ${JSON.stringify(entry.context)}`
      : '';
  return `[${entry.timestamp}] [${entry.level.toUpperCase()}] [${entry.scope}] ${entry.message}${ctx}`;
}

export function createLogger(scope: string, options: LoggerOptions = {}): Logger {
  const minLevel = options.level ?? resolveLogLevel();
  const useJson = options.json ?? process.env.LOG_FORMAT === 'json';
  const writer = options.writer ?? defaultWriter;

  const emit = (level: LogLevel, message: string, context?: Record<string, unknown>): void => {
    if (LEVEL_PRIORITY[level] < LEVEL_PRIORITY[minLevel]) {
      return;
    }
    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level,
      scope,
      message,
      ...(context ? { context } : {}),
    };
    writer(entry, formatLogEntry(entry, useJson));
  };

  return {
    scope,
    level: minLevel,
    debug: (message, context) => emit('debug', message, context),
    info: (message, context) => emit('info', message, context),
    warn: (message, context) => emit('warn', message, context),
    error: (message, context) => emit('error', message, context),
  };
}
