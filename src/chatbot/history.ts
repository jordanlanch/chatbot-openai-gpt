import OpenAI from 'openai';
import { config } from '../utils/config.js';

export class ConversationHistory {
  private messages: OpenAI.Chat.ChatCompletionMessageParam[] = [];
  private maxHistory: number;

  constructor(maxHistory?: number) {
    this.maxHistory = maxHistory || config.maxHistory;
  }

  /**
   * Add a message to history
   */
  addMessage(message: OpenAI.Chat.ChatCompletionMessageParam): void {
    this.messages.push(message);

    // Trim history if it exceeds max (keep most recent)
    if (this.messages.length > this.maxHistory) {
      // Remove oldest messages (excluding system messages)
      const systemMessages = this.messages.filter((m) => m.role === 'system');
      const otherMessages = this.messages
        .filter((m) => m.role !== 'system')
        .slice(-this.maxHistory);

      this.messages = [...systemMessages, ...otherMessages];
    }
  }

  /**
   * Get all messages
   */
  getMessages(): OpenAI.Chat.ChatCompletionMessageParam[] {
    return [...this.messages];
  }

  /**
   * Get message count
   */
  getMessageCount(): number {
    return this.messages.length;
  }

  /**
   * Clear all messages
   */
  clear(): void {
    this.messages = [];
  }

  /**
   * Get last N messages
   */
  getLastMessages(n: number): OpenAI.Chat.ChatCompletionMessageParam[] {
    return this.messages.slice(-n);
  }

  /**
   * Remove oldest message (non-system)
   */
  removeOldest(): void {
    const index = this.messages.findIndex((m) => m.role !== 'system');
    if (index !== -1) {
      this.messages.splice(index, 1);
    }
  }
}
