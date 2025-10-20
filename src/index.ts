#!/usr/bin/env node

import * as readline from 'readline';
import { ChatBot } from './chatbot/bot.js';
import { logger } from './utils/logger.js';
import chalk from 'chalk';

const bot = new ChatBot();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: chalk.cyan('You: '),
});

console.log(chalk.bold.green('\n🤖 ChatBot with OpenAI GPT'));
console.log(chalk.gray('Type your message and press Enter to chat'));
console.log(chalk.gray('Commands: /clear (clear history), /exit (quit)\n'));

rl.prompt();

rl.on('line', async (line: string) => {
  const input = line.trim();

  if (!input) {
    rl.prompt();
    return;
  }

  // Handle commands
  if (input === '/exit' || input === '/quit') {
    console.log(chalk.yellow('\nGoodbye! 👋\n'));
    process.exit(0);
  }

  if (input === '/clear') {
    bot.clearHistory();
    logger.success('Conversation history cleared!');
    rl.prompt();
    return;
  }

  if (input === '/help') {
    console.log(chalk.cyan('\nAvailable commands:'));
    console.log(chalk.gray('  /clear  - Clear conversation history'));
    console.log(chalk.gray('  /exit   - Exit the chatbot'));
    console.log(chalk.gray('  /help   - Show this help message\n'));
    rl.prompt();
    return;
  }

  try {
    // Stream response
    process.stdout.write(chalk.magenta('\nBot: '));

    for await (const chunk of bot.streamChat(input)) {
      process.stdout.write(chunk);
    }

    console.log('\n');
  } catch (error) {
    if (error instanceof Error) {
      logger.error(`Failed to get response: ${error.message}`);
    } else {
      logger.error('An unknown error occurred');
    }
  }

  rl.prompt();
});

rl.on('close', () => {
  console.log(chalk.yellow('\nGoodbye! 👋\n'));
  process.exit(0);
});

// Handle errors
process.on('unhandledRejection', (error) => {
  logger.error(`Unhandled error: ${error}`);
  process.exit(1);
});
