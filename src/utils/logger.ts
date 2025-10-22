// src/utils/Logger.ts
import chalk from 'chalk';

export type LogLevel = 'info' | 'warn' | 'error' | 'debug';

interface LoggerOptions {
  context?: string;
  enableDebug?: boolean;
}

export class Logger {
  private context?: string;
  private enableDebug: boolean;

  constructor(options?: LoggerOptions) {
    this.context = options?.context || '';
    this.enableDebug = options?.enableDebug ?? true;
  }

  private formatMessage(level: LogLevel, message: string): string {
    const time = chalk.gray(new Date().toISOString());
    const ctx = this.context ? chalk.cyan(`[${this.context}]`) : '';
    const lvl = this.colorizeLevel(level);

    return `${time} ${ctx} ${lvl}: ${message}`;
  }

  private colorizeLevel(level: LogLevel): string {
    switch (level) {
      case 'info':
        return chalk.blueBright('[INFO]');
      case 'warn':
        return chalk.yellowBright('[WARN]');
      case 'error':
        return chalk.redBright('[ERROR]');
      case 'debug':
        return chalk.magenta('[DEBUG]');
      default:
        return `[${level}]`;
    }
  }

  info(message: string) {
    console.info(this.formatMessage('info', message));
  }

  warn(message: string) {
    console.warn(this.formatMessage('warn', message));
  }

  error(message: string) {
    console.error(this.formatMessage('error', message));
  }

  debug(message: string) {
    if (this.enableDebug) {
      console.debug(this.formatMessage('debug', message));
    }
  }
}
