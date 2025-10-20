import chalk from 'chalk';

type LogLevel = 'info' | 'warn' | 'error' | 'debug';

class Logger {
  private logLevel: LogLevel = 'info';

  info(message: string): void {
    console.log(chalk.blue('ℹ'), message);
  }

  warn(message: string): void {
    console.log(chalk.yellow('⚠'), message);
  }

  error(message: string): void {
    console.error(chalk.red('✖'), message);
  }

  debug(message: string): void {
    if (process.env.DEBUG === 'true') {
      console.log(chalk.gray('🔍'), message);
    }
  }

  success(message: string): void {
    console.log(chalk.green('✓'), message);
  }
}

export const logger = new Logger();
