// Prints a short summary of one run in the terminal. The full data is in the JSON file in results/.
import type { AskResult, Effort } from "./claude.ts";

export interface RunSummary extends AskResult {
  model: string;
  effort: Effort;
}

// `extra` = rows that only one experiment needs (e.g. the token count made before sending).
export function printRunSummary(run: RunSummary, savedTo: string, extra: Record<string, unknown> = {}): void {
  console.log(`\nAnswer:\n${run.answer}\n`);
  console.table({
    model: run.model,
    effort: run.effort,
    "input tokens": run.usage.input_tokens,
    "output tokens": run.usage.output_tokens,
    "thinking tokens": run.usage.output_tokens_details?.thinking_tokens ?? 0,
    "stop reason": run.stopReason,
    seconds: run.seconds,
    ...extra,
  });
  console.log(`Saved: ${savedTo}`);
}
