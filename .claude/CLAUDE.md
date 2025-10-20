# Simple Chatbot with OpenAI

## Project Overview
A conversational chatbot application powered by OpenAI's GPT models with streaming support and conversation history management.

## Tech Stack
- **Runtime**: Node.js 20+
- **Language**: TypeScript
- **API**: OpenAI GPT API
- **Package Manager**: npm
- **Testing**: Jest
- **UI**: Terminal-based (chalk for colors)

## Project Structure
```
chatbot-openai/
├── src/
│   ├── index.ts           # Main entry point
│   ├── chatbot/
│   │   ├── bot.ts         # Chatbot class
│   │   └── history.ts     # Conversation manager
│   ├── api/
│   │   └── openai.ts      # OpenAI client
│   └── utils/
│       ├── config.ts      # Configuration
│       ├── logger.ts      # Logging
│       └── tokenizer.ts   # Token counting
├── .claude/               # Claude Code configuration
├── tests/                 # Test files
└── package.json
```

## Key Commands
- `npm install` - Install dependencies
- `npm run dev` - Run in development mode
- `npm run build` - Build TypeScript
- `npm start` - Run production build
- `npm test` - Run tests
- `npm run chat` - Start interactive chat

## Code Style & Conventions
- Use TypeScript strict mode
- Async/await for async operations
- Class-based architecture for chatbot
- Proper error boundaries
- Type all function parameters and returns
- Use interfaces for API responses

## Environment Variables
```env
OPENAI_API_KEY=your_api_key
OPENAI_ORG_ID=your_org_id
MODEL=gpt-4-turbo-preview
MAX_TOKENS=2000
TEMPERATURE=0.7
MAX_HISTORY=10
```

## Development Guidelines
- Handle API errors gracefully with retries
- Implement conversation history limits
- Monitor token usage
- Use streaming for better UX
- Trim history when approaching token limits
- Log all API interactions
- Validate inputs before API calls

## Conversation Management
- Keep last N messages for context
- Summarize old conversations if needed
- Clear history on user command
- Save/load conversations (optional)

## Repository Etiquette
- **Branch naming**: `feature/description`, `fix/description`
- **Commit format**: `type(scope): description`
  - Types: feat, fix, docs, refactor, test, chore
- **PR requirements**: All tests passing, no TypeScript errors
