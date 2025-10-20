import OpenAI from 'openai';
import { OpenAIClient } from '../api/openai.js';
import { ConversationHistory } from './history.js';
import { logger } from '../utils/logger.js';

export class ChatBot {
  private client: OpenAIClient;
  private history: ConversationHistory;
  private systemPrompt: string;

  constructor(systemPrompt?: string) {
    this.client = new OpenAIClient();
    this.history = new ConversationHistory();
    this.systemPrompt =
      systemPrompt ||
      'You are a helpful, friendly, and knowledgeable assistant. Provide clear and concise answers.';
  }

  /**
   * Send a message and get a response
   */
  async chat(userMessage: string): Promise<string> {
    try {
      // Add user message to history
      this.history.addMessage({ role: 'user', content: userMessage });

      // Prepare messages with system prompt
      const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
        { role: 'system', content: this.systemPrompt },
        ...this.history.getMessages(),
      ];

      // Get response
      const response = await this.client.sendMessage(messages);

      // Add assistant response to history
      this.history.addMessage({ role: 'assistant', content: response });

      return response;
    } catch (error) {
      logger.error('Chat failed');
      throw error;
    }
  }

  /**
   * Stream a chat response
   */
  async *streamChat(userMessage: string): AsyncGenerator<string> {
    try {
      // Add user message to history
      this.history.addMessage({ role: 'user', content: userMessage });

      // Prepare messages with system prompt
      const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
        { role: 'system', content: this.systemPrompt },
        ...this.history.getMessages(),
      ];

      // Stream response
      let fullResponse = '';
      for await (const chunk of this.client.streamMessage(messages)) {
        fullResponse += chunk;
        yield chunk;
      }

      // Add complete assistant response to history
      this.history.addMessage({ role: 'assistant', content: fullResponse });
    } catch (error) {
      logger.error('Stream chat failed');
      throw error;
    }
  }

  /**
   * Clear conversation history
   */
  clearHistory(): void {
    this.history.clear();
    logger.info('Conversation history cleared');
  }

  /**
   * Get conversation history
   */
  getHistory(): OpenAI.Chat.ChatCompletionMessageParam[] {
    return this.history.getMessages();
  }

  /**
   * Get history count
   */
  getHistoryCount(): number {
    return this.history.getMessageCount();
  }

  /**
   * Set system prompt
   */
  setSystemPrompt(prompt: string): void {
    this.systemPrompt = prompt;
    logger.info('System prompt updated');
  }
}
