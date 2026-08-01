import "dotenv/config";
import readline from "readline";
import { ChatMistralAI } from "@langchain/mistralai";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

const model = new ChatMistralAI({
  apiKey: process.env.MISTRAL_API_KEY,
  model: "mistral-small-latest",
});

while (true) {
  const userInput = await ask("You: ");

  if (userInput.toLowerCase() === "exit") {
    console.log("Goodbye!");
    rl.close();
    break;
  }

  const response = await model.invoke(userInput);

  console.log("AI:", response.content);
}