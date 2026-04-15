import dotenv from "dotenv";
import readline from "readline";
import { ChatOpenAI } from "@langchain/openai";
import {
  BaseMessage,
  HumanMessage,
  AIMessage,
  SystemMessage,
} from "@langchain/core/messages";

dotenv.config();

// --- Configuration ---
const MAX_HISTORY = 20; // Keep last N messages (excluding system prompt)
const persona =
  process.argv[2] || "You are a helpful AI assistant.";

const model = new ChatOpenAI({
  model: "gpt-4o-mini",
  temperature: 0.7,
});

const messages: BaseMessage[] = [new SystemMessage(persona)];

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(prompt: string): Promise<string> {
  return new Promise((resolve) => rl.question(prompt, resolve));
}

function getWindowedHistory(): BaseMessage[] {
  const systemMsg = messages[0];
  if (messages.length - 1 <= MAX_HISTORY) {
    return messages;
  }
  return [systemMsg, ...messages.slice(-(MAX_HISTORY))];
}

async function chat(): Promise<void> {
  console.log(`\n🤖 Chat started! (persona: "${persona}")`);
  console.log(`   Type "exit" to quit.\n`);

  while (true) {
    const input = await ask("You: ");

    if (input.toLowerCase() === "exit") {
      console.log("Goodbye 👋");
      rl.close();
      return;
    }

    // Skip empty input
    if (!input.trim()) {
      continue;
    }

    try {
      messages.push(new HumanMessage(input));

      const history = getWindowedHistory();

      const stream = await model.stream(history);
      process.stdout.write("AI: ");
      let fullResponse = "";

      for await (const chunk of stream) {
        const text =
          typeof chunk.content === "string" ? chunk.content : "";
        process.stdout.write(text);
        fullResponse += text;
      }

      console.log("\n");
      messages.push(new AIMessage(fullResponse));
    } catch (err) {
      console.error("\n❌ Error:", err);
    }
  }
}

// --- Graceful shutdown ---

rl.on("close", () => {
  console.log("\nSession ended.");
  process.exit(0);
});

process.on("SIGINT", () => {
  rl.close();
});

// --- Start ---
chat();