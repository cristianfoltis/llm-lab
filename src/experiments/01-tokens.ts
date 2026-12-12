// Experiment 1: how many tokens does the same content cost in English, Romanian, JSON and code?
// Token counting is free, so this experiment costs nothing.
// Run: npm run tokens
import type Anthropic from "@anthropic-ai/sdk";
import { MODELS } from "../config.ts";
import { countInputTokens } from "../lib/claude.ts";
import { saveResult } from "../lib/results.ts";
import { TOKEN_SAMPLES } from "./samples/token-samples.ts";

const models: Anthropic.Model[] = [MODELS.haiku, MODELS.sonnet];

// Every message adds a few tokens of framing. We measure it with a one-character message (".", 1 token)
// and subtract it, so the numbers below are the tokens of the text itself.
async function messageOverhead(model: Anthropic.Model): Promise<number> {
  return (await countInputTokens(model, ".")) - 1;
}

function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

// All counts are independent, so we send them in parallel (Promise.all) instead of one by one.
const overheads = await Promise.all(models.map(messageOverhead));

const rows = await Promise.all(
  TOKEN_SAMPLES.map(async (sample) => {
    const counts = await Promise.all(models.map((model) => countInputTokens(model, sample.text)));
    const tokens = counts.map((count, i) => count - overheads[i]);
    const words = wordCount(sample.text);
    return {
      sample: sample.name,
      characters: sample.text.length,
      words: sample.kind === "prose" ? words : null,
      [`tokens ${models[0]}`]: tokens[0],
      [`tokens ${models[1]}`]: tokens[1],
      "characters per token": Number((sample.text.length / tokens[0]).toFixed(2)),
      "tokens per word": sample.kind === "prose" ? Number((tokens[0] / words).toFixed(2)) : null,
    };
  }),
);

console.table(rows);
console.log("Message overhead (tokens):", Object.fromEntries(models.map((model, i) => [model, overheads[i]])));

const file = saveResult("01-tokens", {
  date: new Date().toISOString(),
  models,
  overheads,
  rows,
  samples: TOKEN_SAMPLES,
});
console.log(`Saved: ${file}`);
