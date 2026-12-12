// The two Claude calls the experiments need. The experiments call these functions, never the SDK directly.
import type Anthropic from "@anthropic-ai/sdk";
import { DEFAULT_MAX_TOKENS } from "../config.ts";
import { client } from "./client.ts";

export type Effort = NonNullable<Anthropic.OutputConfig["effort"]>; // "low" | "medium" | "high" | "xhigh" | "max"

export interface AskOptions {
  model: Anthropic.Model;
  prompt: string;
  effort: Effort;
  maxTokens?: number;
}

export interface AskResult {
  answer: string;
  stopReason: Anthropic.StopReason | null;
  usage: Anthropic.Usage;
  seconds: number;
}

// Counts the input tokens of a prompt without sending it to the model (free).
export async function countInputTokens(model: Anthropic.Model, prompt: string): Promise<number> {
  const count = await client.messages.countTokens({
    model,
    messages: [{ role: "user", content: prompt }],
  });
  return count.input_tokens;
}

// Sends one message and returns the answer text plus what we want to measure: stop reason, usage, time.
export async function ask({ model, prompt, effort, maxTokens = DEFAULT_MAX_TOKENS }: AskOptions): Promise<AskResult> {
  const start = performance.now();
  const response = await client.messages.create({
    model,
    max_tokens: maxTokens,
    output_config: { effort },
    messages: [{ role: "user", content: prompt }],
  });
  const seconds = (performance.now() - start) / 1000;

  // The answer is a list of content blocks; we keep only the text blocks.
  const answer = response.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("\n");

  return {
    answer,
    stopReason: response.stop_reason,
    usage: response.usage,
    seconds: Number(seconds.toFixed(2)),
  };
}
