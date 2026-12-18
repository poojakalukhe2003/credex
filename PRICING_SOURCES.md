# Pricing Sources

Every model price, prompt-caching rate, and batch discount used by Credex's deterministic cost engine is listed below with its official documentation URL and verification date.

## OpenAI
- gpt-5.4 (flagship): input $2.50 / output $15.00 per 1M tokens — https://openai.com/api/pricing/ — checked 2026-12-18
- gpt-5-mini (mid-tier): input $0.25 / output $2.00 per 1M tokens — https://openai.com/api/pricing/ — checked 2026-12-18
- gpt-5-nano (smallest): input $0.05 / output $0.40 per 1M tokens — https://openai.com/api/pricing/ — checked 2026-12-18
- Prompt caching (gpt-5.4): write $2.50 (standard input rate, 0x extra) / read $0.25 per 1M tokens — https://openai.com/api/pricing/ — checked 2026-12-18
- Prompt caching (gpt-5-mini): write $0.25 / read $0.03 per 1M tokens — https://openai.com/api/pricing/ — checked 2026-12-18
- Prompt caching (gpt-5-nano): write $0.05 / read $0.01 per 1M tokens — https://openai.com/api/pricing/ — checked 2026-12-18
- Batch API: 50% discount on standard input, cached input, and output tokens (24h async SLA) — https://platform.openai.com/docs/guides/batch — checked 2026-12-18

## Anthropic
- claude-opus-5-5 (flagship): input $4.00 / output $20.00 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18
- claude-sonnet-5-5 (mid-tier): input $2.00 / output $10.00 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18
- claude-haiku-5-5 (smallest): input $0.10 / output $0.50 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18
- Prompt caching (claude-opus-5-5, 5-min TTL): write $5.00 (1.25x) / read $0.20 (0.05x) per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18
- Prompt caching (claude-sonnet-5-5, 5-min TTL): write $2.50 (1.25x) / read $0.10 (0.05x) per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18
- Prompt caching (claude-haiku-5-5, 5-min TTL): write $0.125 (1.25x) / read $0.01 (0.10x) per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18
- Message Batches API: 50% discount on input, output, cache write, and cache read rates (stacks with caching) — https://platform.claude.com/docs/en/build-with-claude/batch-processing — checked 2026-12-18

## Google (Gemini)
- gemini-4-carbon (flagship): input $4.00 / output $20.00 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-18
- gemini-4-hydrogen (mid-tier): input $1.50 / output $7.50 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-18
- gemini-3.5-flash-lite (smallest): input $0.30 / output $2.50 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-18
- Prompt caching (gemini-4-carbon, implicit): write $4.00 (0x extra, no storage fee) / read $0.20 (0.05x) per 1M tokens — https://ai.google.dev/gemini-api/docs/caching — checked 2026-12-18
- Prompt caching (gemini-4-hydrogen, implicit): write $1.50 / read $0.075 (0.05x) per 1M tokens — https://ai.google.dev/gemini-api/docs/caching — checked 2026-12-18
- Prompt caching (gemini-3.5-flash-lite, implicit): write $0.30 / read $0.03 (0.10x) per 1M tokens — https://ai.google.dev/gemini-api/docs/caching — checked 2026-12-18
- Batch API: 50% discount on standard processing token rates (24h turnaround SLO) — https://ai.google.dev/gemini-api/docs/batch-api — checked 2026-12-18

## Mistral
- mistral-large-4 (flagship): input $0.70 / output $2.10 per 1M tokens — https://docs.mistral.ai/inference/pricing/ — checked 2026-12-18
- mistral-small-4 (mid-tier): input $0.15 / output $0.60 per 1M tokens — https://docs.mistral.ai/inference/pricing/ — checked 2026-12-18
- ministral-3-3b (smallest): input $0.10 / output $0.10 per 1M tokens — https://docs.mistral.ai/inference/pricing/ — checked 2026-12-18
- Prompt caching (mistral-large-4): write $0.70 / read $0.07 (0.10x) per 1M tokens — https://docs.mistral.ai/inference/pricing/ — checked 2026-12-18
- Prompt caching (mistral-small-4): write $0.15 / read $0.015 (0.10x) per 1M tokens — https://docs.mistral.ai/inference/pricing/ — checked 2026-12-18
- Prompt caching (ministral-3-3b): write $0.10 / read $0.01 (0.10x) per 1M tokens — https://docs.mistral.ai/inference/pricing/ — checked 2026-12-18
- Batch API: 50% discount on standard input and output rates — https://docs.mistral.ai/capabilities/batch/ — checked 2026-12-18

## DeepSeek
- deepseek-v4-pro (flagship, peak rate baseline): input $1.32 / output $3.96 per 1M tokens (off-peak: $0.66 / $1.98) — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-18
- deepseek-flash (mid-tier/fast, peak rate baseline): input $0.30 / output $1.20 per 1M tokens (off-peak: $0.15 / $0.60) — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-18
- Prompt caching (deepseek-v4-pro, peak): write $1.32 / read $0.044 per 1M tokens (off-peak read: $0.022) — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-18
- Prompt caching (deepseek-flash, peak): write $0.30 / read $0.006 per 1M tokens (off-peak read: $0.003) — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-18
- Batch / Off-Peak pricing: DeepSeek does not expose a separate 24h Batch API endpoint; instead, asynchronous workloads scheduled during off-peak UTC hours receive a flat 50% discount (modeled as DeepSeek's 24h-deferrable discount) — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-18

## Together AI (Hosted Open-Weight — Meta Llama)
- meta-llama/Llama-3.3-70B-Instruct-Turbo (flagship open Llama): input $0.88 / output $0.88 per 1M tokens — https://www.together.ai/pricing — checked 2026-12-18
- meta-llama/Meta-Llama-3.1-8B-Instruct-Turbo (mid-tier): input $0.18 / output $0.18 per 1M tokens — https://www.together.ai/pricing — checked 2026-12-18
- meta-llama/Llama-3.2-3B-Instruct-Turbo (smallest): input $0.06 / output $0.06 per 1M tokens — https://www.together.ai/pricing — checked 2026-12-18
- Prompt caching: Not supported on Together AI serverless Llama endpoints ($0 savings assumed) — https://www.together.ai/pricing — checked 2026-12-18
- Batch API: 50% discount on serverless rates for asynchronous batch jobs — https://docs.together.ai/docs/batch-inference — checked 2026-12-18

## Groq (Hosted Open-Weight LPU)
- qwen/qwen3.8-27b (flagship open LPU): input $0.80 / output $4.00 per 1M tokens — https://groq.com/pricing/ — checked 2026-12-18
- openai/gpt-oss-120b (mid-tier): input $0.15 / output $0.60 per 1M tokens — https://groq.com/pricing/ — checked 2026-12-18
- openai/gpt-oss-20b (smallest): input $0.075 / output $0.30 per 1M tokens — https://groq.com/pricing/ — checked 2026-12-18
- Prompt caching (gpt-oss-120b): write $0.15 / read $0.075 (50% discount) per 1M tokens — https://groq.com/pricing/ — checked 2026-12-18
- Prompt caching (gpt-oss-20b): write $0.075 / read $0.0375 (50% discount) per 1M tokens — https://groq.com/pricing/ — checked 2026-12-18
- Prompt caching (qwen3.8-27b): Not offered on preview endpoint ($0 savings assumed) — https://groq.com/pricing/ — checked 2026-12-18
- Batch API: 50% discount on standard token rates (does not stack with prompt caching on Groq; engine applies the better single discount when both apply) — https://console.groq.com/docs/batch — checked 2026-12-18
