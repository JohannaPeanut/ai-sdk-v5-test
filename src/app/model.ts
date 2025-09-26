import { openai } from "@ai-sdk/openai";
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

const provider = createOpenAICompatible({
  name: "scaleway",
  apiKey: process.env.SCW_SECRET_KEY,
  baseURL: "https://api.scaleway.ai/v1/",
});

export const llama = provider("llama-3.1-8b-instruct");
export const gptOss = provider("gpt-oss-120b");

// OpenAI Model
export const gpt41Mini = openai("gpt-4.1-mini");
// GPT-4.1 - Smartest non-reasoning model
// tool calling
// no reasoning

// Default model export for easy usage
export const model = gpt41Mini;
