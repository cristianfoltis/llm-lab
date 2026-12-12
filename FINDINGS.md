# Findings

What I measured with the Claude API, and what it means in practice. Raw data for every number is in `results/`.

Setup: Claude Haiku 5.5 and Claude Sonnet 5.5, Anthropic TypeScript SDK, December 2026.

## 1. Tokens

Data: [`results/01-tokens/2026-12-12T14-17-56-166Z.json`](results/01-tokens/2026-12-12T14-17-56-166Z.json).
Method: the free token-counting endpoint; the fixed message overhead (8 tokens) is subtracted.

| Text | Characters | Tokens | Characters per token |
|---|---|---|---|
| English paragraph | 371 | 117 | 3.17 |
| Same paragraph in Romanian | 425 | 186 | 2.28 |
| Romanian, no diacritics | 425 | 183 | 2.32 |
| JSON invoice, pretty-printed | 544 | 269 | 2.02 |
| Same JSON, minified | 383 | 193 | 1.98 |
| TypeScript code | 239 | 99 | 2.41 |

What I learned:
- **Romanian costs about 60% more tokens than English** for the same content. About 15% comes from the text
  being longer (425 vs 371 characters). The bigger part, about 40%, comes from the tokenizer: each token covers
  less Romanian text (2.28 vs 3.17 characters). Per word, it is 2.70 tokens in Romanian vs 1.86 in English.
- **Diacritics barely matter** (+1.6%). Removing them saves almost nothing and makes the text worse.
- **Pretty-printed JSON costs 39% more than minified JSON**: a third of its tokens were spaces and new lines.
  Send compact JSON to the model.
- **JSON is the least dense text** (about 2 characters per token): quotes, brackets and repeated keys.
- **Haiku 5.5 and Sonnet 5.5 give identical counts**: same tokenizer. Other model generations count differently,
  so always count with the model you will use.
- **The "4 characters per token" rule is out of date**: English came out at 3.17 with the current tokenizer.

Limits: one paragraph and one translation per language. A different text or translation would change the exact
numbers; the direction (Romanian and JSON cost more) is the reliable part.
