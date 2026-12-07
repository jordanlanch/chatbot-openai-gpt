# Simple Chatbot with OpenAI

> **Canonical remote**: `http://100.109.222.14:3005/jordan/chatbot-openai-gpt.git` — self-hosted Gitea on the `homelab-dell` node (tailnet only). Historical origin: `github.com/jordanlanch/chatbot-openai-gpt`.

An interactive command-line chatbot powered by OpenAI's GPT models with streaming support and conversation history management.

## Features

- **Interactive Chat**: Real-time conversation with GPT models
- **Streaming Responses**: See responses appear in real-time
- **Conversation History**: Maintains context across messages
- **Multiple Models**: Support for GPT-4, GPT-4 Turbo, and GPT-3.5
- **Commands**: Built-in commands for history management
- **Error Handling**: Robust error handling with retry logic

## Prerequisites

- Node.js 20 or higher
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd chatbot-openai
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
# Edit .env and add your OPENAI_API_KEY
```

## Usage

### Start Interactive Chat
```bash
npm run chat
```

### Example Conversation
```
🤖 ChatBot with OpenAI GPT
Type your message and press Enter to chat
Commands: /clear (clear history), /exit (quit)

You: Hello! What can you help me with?

Bot: Hello! I'm an AI assistant powered by OpenAI's GPT. I can help you with:
- Answering questions on various topics
- Writing and debugging code
- Explaining concepts
- Creative writing and brainstorming
- Problem-solving and analysis
And much more! What would you like to explore today?

You: /clear
✓ Conversation history cleared!

You: /exit
Goodbye! 👋
```

## Available Commands

- `/clear` - Clear conversation history
- `/exit` or `/quit` - Exit the chatbot
- `/help` - Show available commands

## Configuration

Edit `.env` file to customize:

- `OPENAI_API_KEY`: Your OpenAI API key (required)
- `OPENAI_ORG_ID`: Your organization ID (optional)
- `MODEL`: GPT model to use (default: gpt-4-turbo-preview)
- `MAX_TOKENS`: Maximum tokens per response (default: 2000)
- `TEMPERATURE`: Response creativity 0.0-2.0 (default: 0.7)
- `MAX_HISTORY`: Maximum messages to keep in history (default: 10)
- `DEBUG`: Enable debug logging (default: false)

## Available Models

### GPT-4 Models
- `gpt-4-turbo-preview`: Latest GPT-4 Turbo (recommended)
- `gpt-4`: Standard GPT-4 model
- `gpt-4o`: Multimodal GPT-4 with vision

### GPT-3.5 Models
- `gpt-3.5-turbo`: Fast and cost-effective

## Development

```bash
# Run in development mode with auto-reload
npm run dev

# Build TypeScript
npm run build

# Run production build
npm start

# Run tests
npm test

# Lint code
npm run lint

# Format code
npm run format
```

## Project Structure

```
chatbot-openai/
├── src/
│   ├── index.ts           # Main entry point
│   ├── chatbot/
│   │   ├── bot.ts         # ChatBot class
│   │   └── history.ts     # Conversation history manager
│   ├── api/
│   │   └── openai.ts      # OpenAI client wrapper
│   └── utils/
│       ├── config.ts      # Configuration management
│       └── logger.ts      # Logging utilities
├── .claude/               # Claude Code configuration
│   ├── CLAUDE.md         # Project context
│   ├── skills/           # Custom skills
│   └── commands/         # Slash commands
└── tests/                # Test files
```

## How It Works

### ChatBot Class
The `ChatBot` class manages the conversation flow:
- Maintains conversation history
- Handles message formatting
- Supports streaming responses
- Manages context window

### Conversation History
The `ConversationHistory` class:
- Stores messages with role (user/assistant)
- Automatically trims old messages
- Maintains configurable max history
- Preserves system prompts

### OpenAI Client
The `OpenAIClient` class:
- Wraps OpenAI SDK
- Handles API calls and errors
- Supports streaming
- Logs token usage

## Advanced Usage

### Programmatic Usage

```typescript
import { ChatBot } from './chatbot/bot.js';

const bot = new ChatBot('You are a helpful coding assistant.');

// Regular chat
const response = await bot.chat('Explain async/await in JavaScript');
console.log(response);

// Streaming chat
for await (const chunk of bot.streamChat('Tell me a story')) {
  process.stdout.write(chunk);
}

// Clear history
bot.clearHistory();
```

### Custom System Prompt

```typescript
const bot = new ChatBot('You are an expert in Python programming.');
```

## Best Practices

- **Token Management**: Monitor token usage to control costs
- **History Limits**: Adjust MAX_HISTORY based on your needs
- **Temperature**: Lower for factual, higher for creative responses
- **Error Handling**: Always wrap API calls in try-catch
- **Rate Limits**: Be aware of OpenAI rate limits

## Troubleshooting

### API Key Issues
```
Error: OPENAI_API_KEY environment variable is required
```
Solution: Make sure `.env` file exists with valid `OPENAI_API_KEY`

### Rate Limit Errors
```
OpenAI API Error: 429 - Rate limit exceeded
```
Solution: Wait a moment and try again, or upgrade your API plan

### Model Not Found
```
OpenAI API Error: 404 - Model not found
```
Solution: Check that MODEL in `.env` is a valid model name

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit changes: `git commit -m 'feat: add new feature'`
4. Push to branch: `git push origin feature/my-feature`
5. Open a Pull Request

## License

MIT

## Support

For issues and questions:
- Open an issue on GitHub
- Check [OpenAI Documentation](https://platform.openai.com/docs)
- Visit [OpenAI Help Center](https://help.openai.com/)

## Costs

OpenAI API usage is billed based on tokens:
- GPT-4 Turbo: ~$0.01-0.03 per 1K tokens
- GPT-3.5 Turbo: ~$0.0005-0.0015 per 1K tokens

Monitor your usage at [OpenAI Dashboard](https://platform.openai.com/usage)
