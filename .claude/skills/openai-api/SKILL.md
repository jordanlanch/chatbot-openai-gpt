# OpenAI API Integration Skill

**Description:** Expert skill for building applications with OpenAI API, including GPT models, chat completions, streaming, function calling, and best practices.

## When to Use This Skill

Use this skill when:
- Implementing OpenAI chat completions
- Setting up streaming responses
- Working with GPT-4, GPT-4 Turbo, or GPT-3.5
- Implementing function calling
- Building conversational AI interfaces
- Optimizing token usage and costs
- Managing conversation history

## Core Capabilities

### 1. API Setup
```typescript
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});
```

### 2. Chat Completion
```typescript
const completion = await openai.chat.completions.create({
  model: 'gpt-4-turbo-preview',
  messages: [
    { role: 'system', content: 'You are a helpful assistant.' },
    { role: 'user', content: 'Hello!' }
  ],
  temperature: 0.7,
  max_tokens: 1000,
});

console.log(completion.choices[0].message.content);
```

### 3. Streaming Responses
```typescript
const stream = await openai.chat.completions.create({
  model: 'gpt-4-turbo-preview',
  messages: [{ role: 'user', content: 'Tell me a story' }],
  stream: true,
});

for await (const chunk of stream) {
  const content = chunk.choices[0]?.delta?.content || '';
  process.stdout.write(content);
}
```

### 4. Conversation History Management
```typescript
const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
  { role: 'system', content: 'You are a helpful assistant.' },
  { role: 'user', content: 'What is TypeScript?' },
  { role: 'assistant', content: 'TypeScript is...' },
  { role: 'user', content: 'Give me an example' },
];

const completion = await openai.chat.completions.create({
  model: 'gpt-4-turbo-preview',
  messages,
});
```

### 5. Function Calling
```typescript
const tools: OpenAI.Chat.ChatCompletionTool[] = [
  {
    type: 'function',
    function: {
      name: 'get_weather',
      description: 'Get the current weather in a location',
      parameters: {
        type: 'object',
        properties: {
          location: {
            type: 'string',
            description: 'The city and state, e.g. San Francisco, CA',
          },
        },
        required: ['location'],
      },
    },
  },
];

const completion = await openai.chat.completions.create({
  model: 'gpt-4-turbo-preview',
  messages: [{ role: 'user', content: 'What is the weather in NYC?' }],
  tools,
  tool_choice: 'auto',
});
```

## Best Practices

### Model Selection
- **GPT-4 Turbo**: Best for complex tasks, reasoning, and following instructions
- **GPT-4**: High capability, more expensive
- **GPT-3.5 Turbo**: Fast and cost-effective for simple tasks
- **GPT-4o**: Multimodal capabilities, vision support

### Token Optimization
```typescript
// Count tokens before sending
import { encoding_for_model } from 'tiktoken';

const enc = encoding_for_model('gpt-4-turbo-preview');
const tokens = enc.encode(text);
console.log(`Token count: ${tokens.length}`);
enc.free();
```

### Error Handling
```typescript
try {
  const completion = await openai.chat.completions.create({...});
} catch (error) {
  if (error instanceof OpenAI.APIError) {
    console.error('Status:', error.status);
    console.error('Message:', error.message);
    console.error('Type:', error.type);
  }
  throw error;
}
```

### Rate Limiting
- Implement exponential backoff for rate limits
- Monitor rate limit headers
- Use batching for multiple requests
- Consider using Azure OpenAI for higher limits

### Context Management
- Trim conversation history to stay within token limits
- Keep system message consistent
- Summarize old messages for long conversations
- Use sliding window for memory management

### Temperature Settings
- `0.0-0.3`: Deterministic, factual responses
- `0.4-0.7`: Balanced creativity and consistency
- `0.8-1.0`: Creative, varied responses
- `>1.0`: Very creative, potentially incoherent

## Environment Variables Required

```env
OPENAI_API_KEY=your_api_key_here
OPENAI_ORG_ID=your_org_id (optional)
```

## Recommended Models (2025)

- **gpt-4-turbo-preview**: Best overall performance
- **gpt-4o**: Multimodal with vision
- **gpt-3.5-turbo**: Cost-effective for simple tasks
- **gpt-4**: High capability, stable

## Security Notes

- Never expose API keys in client-side code
- Use environment variables
- Implement rate limiting
- Validate and sanitize user inputs
- Monitor usage and set spending limits
- Consider using Azure OpenAI for enterprise
- Implement content filtering for production

## Common Patterns

### Chatbot with Memory
```typescript
class ChatBot {
  private messages: OpenAI.Chat.ChatCompletionMessageParam[] = [];

  async chat(userMessage: string): Promise<string> {
    this.messages.push({ role: 'user', content: userMessage });

    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: this.messages,
    });

    const response = completion.choices[0].message;
    this.messages.push(response);

    return response.content || '';
  }
}
```

### Retry Logic
```typescript
async function withRetry<T>(
  fn: () => Promise<T>,
  maxRetries = 3
): Promise<T> {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await new Promise(resolve =>
        setTimeout(resolve, Math.pow(2, i) * 1000)
      );
    }
  }
  throw new Error('Max retries exceeded');
}
```
