// Project settings in one place. To change a model, change it here, not in every experiment.
export const MODELS = {
  haiku: "claude-haiku-5-5", // cheapest and fastest current model
  sonnet: "claude-sonnet-5-5", // stronger, more expensive
} as const;

export const DEFAULT_MAX_TOKENS = 1000;
