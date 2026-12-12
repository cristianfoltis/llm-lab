// Experiment 0: one request to Claude, to check that the setup works.
// Run: npm run hello
import { MODELS } from "../config.ts";
import { ask, countInputTokens, type Effort } from "../lib/claude.ts";
import { printRunSummary } from "../lib/report.ts";
import { saveResult } from "../lib/results.ts";

const model = MODELS.haiku;
const effort: Effort = "low"; // the model thinks as little as possible: fast and cheap
const prompt = "In two sentences: what is a token in a large language model?";

const countedInputTokens = await countInputTokens(model, prompt);
const result = await ask({ model, prompt, effort });

const run = { date: new Date().toISOString(), model, effort, prompt, countedInputTokens, ...result };
const file = saveResult("00-hello", run);
printRunSummary(run, file, { "counted before sending": countedInputTokens });
