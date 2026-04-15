import dotenv from "dotenv";
import { ChatOpenAI } from "@langchain/openai";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";

dotenv.config();

const model = new ChatOpenAI({ model: "gpt-4o-mini" });

const messages = [
  new SystemMessage("Translate the following from English into Italian"),
  new HumanMessage("What rooms are available in the hotel?"),
];

async function translate(): Promise<void> {
  try {
    const response = await model.invoke(messages);
    console.log(response.content);
  } catch (err) {
    console.error("Translation failed:", err);
    process.exit(1);
  }
}

translate();