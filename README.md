# llm-lab

Small experiments with the Claude API, to measure how LLMs behave: tokens, output variability, latency, cost and
embeddings. Every run is saved as JSON in `results/`; the conclusions go in `FINDINGS.md`.

## Structure

```
src/
  config.ts          settings in one place (models, defaults)
  lib/               reusable code, no experiment logic
    client.ts        the shared Anthropic client
    claude.ts        countInputTokens() and ask(): the only place that calls the SDK
    results.ts       saveResult(): writes one JSON file per run
    report.ts        printRunSummary(): a short summary in the terminal
  experiments/       one script per experiment; each reads like a short story
    00-hello.ts      first call: checks the setup
    01-tokens.ts     tokens for the same content in English, Romanian, JSON and code
    samples/         input texts for the experiments (data kept apart from logic)
results/<experiment>/ raw data of every run, one JSON file per run (evidence for FINDINGS.md)
```

Rule: `experiments/` → `lib/` → SDK. Experiments never call the SDK directly, and `lib/` never imports from
`experiments/`.

## Run

Requires Node 24 (it runs TypeScript files directly).

```
npm install
cp .env.example .env    # then add your API key, or use `ant auth login`
npm run hello
npm run tokens
npm run typecheck
```
