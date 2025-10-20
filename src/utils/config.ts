import dotenv from 'dotenv';

dotenv.config();

export interface Config {
  apiKey: string;
  orgId?: string;
  model: string;
  maxTokens: number;
  temperature: number;
  maxHistory: number;
}

function getConfig(): Config {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error('OPENAI_API_KEY environment variable is required');
  }

  return {
    apiKey,
    orgId: process.env.OPENAI_ORG_ID,
    model: process.env.MODEL || 'gpt-4-turbo-preview',
    maxTokens: parseInt(process.env.MAX_TOKENS || '2000', 10),
    temperature: parseFloat(process.env.TEMPERATURE || '0.7'),
    maxHistory: parseInt(process.env.MAX_HISTORY || '10', 10),
  };
}

export const config = getConfig();
