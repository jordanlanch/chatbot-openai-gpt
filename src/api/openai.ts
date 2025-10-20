import OpenAI from 'openai';
import { config } from '../utils/config.js';
import { logger } from '../utils/logger.js';

export class OpenAIClient {
  private client: OpenAI;
  private model: string;
  private maxTokens: number;
  private temperature: number;

  constructor() {
    this.client = new OpenAI({
      apiKey: config.apiKey,
      organization: config.orgId,
    });
    this.model = config.model;
    this.maxTokens = config.maxTokens;
    this.temperature = config.temperature;
  }

  /**
   * Send a message and get a completion
   */
  async sendMessage(
    messages: OpenAI.Chat.ChatCompletionMessageParam[]
  ): Promise<string> {
    try {
      logger.debug(`Sending ${messages.length} messages to OpenAI`);

      const completion = await this.client.chat.completions.create({
        model: this.model,
        messages,
        max_tokens: this.maxTokens,
        temperature: this.temperature,
      });

      const usage = completion.usage;
      if (usage) {
        logger.debug(
          `Token usage: ${usage.prompt_tokens} prompt, ${usage.completion_tokens} completion, ${usage.total_tokens} total`
        );
      }

      return completion.choices[0].message.content || '';
    } catch (error) {
      if (error instanceof OpenAI.APIError) {
        logger.error(`OpenAI API Error: ${error.status} - ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Stream a message with real-time updates
   */
  async *streamMessage(
    messages: OpenAI.Chat.ChatCompletionMessageParam[]
  ): AsyncGenerator<string> {
    try {
      logger.debug(`Streaming ${messages.length} messages to OpenAI`);

      const stream = await this.client.chat.completions.create({
        model: this.model,
        messages,
        max_tokens: this.maxTokens,
        temperature: this.temperature,
        stream: true,
      });

      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || '';
        if (content) {
          yield content;
        }
      }
    } catch (error) {
      if (error instanceof OpenAI.APIError) {
        logger.error(`OpenAI API Error: ${error.status} - ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get available models
   */
  async listModels(): Promise<string[]> {
    try {
      const models = await this.client.models.list();
      return models.data.map((model) => model.id);
    } catch (error) {
      logger.error('Failed to list models');
      throw error;
    }
  }
}
