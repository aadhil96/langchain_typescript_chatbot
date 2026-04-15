# 🤖 LangChain Typescript Chatbot

A simple interactive CLI chatbot built with **LangChain.js** and **OpenAI GPT-4o-mini**, written in TypeScript.

## Features

- **Streaming responses** — tokens appear in real-time as the AI generates them
- **Conversation memory** — maintains chat history with a sliding window (last 20 messages)
- **Configurable persona** — set a custom system prompt via CLI argument


## Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- An [OpenAI API key](https://platform.openai.com/api-keys)

## Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables:**

   Create a `.env` file in the project root:

   ```env
   OPENAI_API_KEY=your-openai-api-key
   LANGSMITH_API_KEY=your-langsmith-api-key  # optional
   ```

## Usage

### Interactive Chat

```bash
npm run chat
```

With a custom persona:

```bash
npx ts-node chat.ts "You are a pirate who speaks only in pirate slang."
```

Type `exit` or press `Ctrl+C` to quit.

### Translation Demo

```bash
npm run translate
```

Translates a hardcoded English sentence into Italian using the same OpenAI model.

## Project Structure

```
├── chat.ts          # Interactive CLI chatbot (main)
├── index.ts         # One-shot translation demo
├── package.json     # Dependencies & scripts
├── tsconfig.json    # TypeScript configuration
└── .env             # API keys (not committed)
```

## Tech Stack

- [LangChain.js](https://js.langchain.com/) — LLM orchestration framework
- [OpenAI GPT-4o-mini](https://platform.openai.com/docs/models) — language model
- [TypeScript](https://www.typescriptlang.org/) — type-safe JavaScript
- [ts-node](https://typestrong.org/ts-node/) — run TypeScript directly

## License

MIT
