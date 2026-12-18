# Model Quality Tiers

Credex maps every model in its catalog into three quality tiers (`Tier 1: Frontier`, `Tier 2: Capable / Mid-Tier`, `Tier 3: Fast / Lightweight`) **per task type**. Recommendations never rely on subjective "Model X is better" claims; every tier placement traces to public leaderboards, benchmarks, or provider capabilities documentation.

## Tier Definitions & User Quality Requirement Mapping
- **"must stay frontier"** $\rightarrow$ Eligible: **Tier 1 only**
- **"good enough is fine"** $\rightarrow$ Eligible: **Tier 1 or Tier 2**
- **"cheapest that works"** $\rightarrow$ Eligible: **Tier 1, Tier 2, or Tier 3** (if the model meets the baseline capability threshold for that task)

---

## Primary Benchmark & Leaderboard Sources
1. **LMArena (Human Preference Elo):** https://lmarena.ai/leaderboard
2. **Artificial Analysis (Intelligence, Speed & Price Index):** https://artificialanalysis.ai/
3. **LiveBench (Contamination-Free Reasoning, Coding & Data Analysis):** https://livebench.ai/
4. **SWE-bench / SWE-bench Pro (Real-World Software Engineering):** https://www.swebench.com/
5. **Provider Model Cards & Capability Docs:**
   - OpenAI: https://platform.openai.com/docs/models
   - Anthropic: https://platform.claude.com/docs/en/about-claude/models/overview
   - Google Gemini: https://ai.google.dev/gemini-api/docs/models
   - Mistral: https://docs.mistral.ai/getting-started/models/
   - DeepSeek: https://api-docs.deepseek.com/
   - Together AI / Groq: https://docs.together.ai/docs/serverless-models and https://console.groq.com/docs/models

---

## Placements by Task Type

### 1. `chat` (Conversational Assistants, Support Bots)
- **Tier 1 (Frontier):** `gpt-5.4`, `claude-opus-5-5`, `gemini-4-carbon`, `claude-sonnet-5-5`, `gemini-4-hydrogen`, `deepseek-v4-pro`
  - *Basis:* Top-band human preference Elo on LMArena General/Hard Prompts (`lmarena.ai/leaderboard`) and high instruction adherence scores on Artificial Analysis.
- **Tier 2 (Mid-Tier):** `gpt-5-mini`, `mistral-large-4`, `deepseek-flash`, `qwen/qwen3.8-27b`, `meta-llama/Llama-3.3-70B-Instruct-Turbo`, `openai/gpt-oss-120b`
  - *Basis:* Strong conversational fluency and multi-turn coherence in LMArena & Artificial Analysis at mid-market cost/latency.
- **Tier 3 (Smallest / High-Volume):** `gpt-5-nano`, `claude-haiku-5-5`, `gemini-3.5-flash-lite`, `mistral-small-4`, `ministral-3-3b`, `meta-llama/Meta-Llama-3.1-8B-Instruct-Turbo`, `meta-llama/Llama-3.2-3B-Instruct-Turbo`, `openai/gpt-oss-20b`
  - *Basis:* Provider-documented suitability for high-throughput FAQ/support chat and low-latency dialogue.

### 2. `classification/extraction` (Tagging, JSON Parsing, Moderation, Routing)
- **Tier 1 (Frontier):** `gpt-5.4`, `claude-opus-5-5`, `gemini-4-carbon`
- **Tier 2 (Mid-Tier):** `claude-sonnet-5-5`, `gemini-4-hydrogen`, `gpt-5-mini`, `mistral-large-4`, `deepseek-v4-pro`, `deepseek-flash`, `qwen/qwen3.8-27b`, `meta-llama/Llama-3.3-70B-Instruct-Turbo`, `openai/gpt-oss-120b`
- **Tier 3 (Smallest / High-Volume):** `gpt-5-nano`, `claude-haiku-5-5`, `gemini-3.5-flash-lite`, `mistral-small-4`, `ministral-3-3b`, `meta-llama/Meta-Llama-3.1-8B-Instruct-Turbo`, `meta-llama/Llama-3.2-3B-Instruct-Turbo`, `openai/gpt-oss-20b`
  - *Basis:* Structured JSON output benchmarks and LiveBench Data Analysis / Instruction Following evaluations show small/mini models achieve production-grade accuracy on bounded schemas.

### 3. `summarisation` (Digests, Meeting Notes, Ticket Rollups)
- **Tier 1 (Frontier):** `gpt-5.4`, `claude-opus-5-5`, `gemini-4-carbon`, `claude-sonnet-5-5`, `gemini-4-hydrogen`
- **Tier 2 (Mid-Tier):** `gpt-5-mini`, `mistral-large-4`, `deepseek-v4-pro`, `deepseek-flash`, `qwen/qwen3.8-27b`, `meta-llama/Llama-3.3-70B-Instruct-Turbo`, `openai/gpt-oss-120b`, `claude-haiku-5-5`, `gemini-3.5-flash-lite`, `mistral-small-4`
- **Tier 3 (Smallest / High-Volume):** `gpt-5-nano`, `ministral-3-3b`, `meta-llama/Meta-Llama-3.1-8B-Instruct-Turbo`, `meta-llama/Llama-3.2-3B-Instruct-Turbo`, `openai/gpt-oss-20b`
  - *Basis:* Long-context needle/summarisation evaluations on Artificial Analysis and provider long-context model docs (`128k–1M` context windows).

### 4. `code generation` (IDE Autocomplete, PR Generation, Refactoring)
- **Tier 1 (Frontier):** `claude-opus-5-5`, `gpt-5.4`, `gemini-4-carbon`, `claude-sonnet-5-5`
  - *Basis:* Top-ranked on SWE-bench Verified/Pro (`swebench.com`) and LMArena Coding Arena.
- **Tier 2 (Mid-Tier):** `deepseek-v4-pro`, `gemini-4-hydrogen`, `gpt-5-mini`, `mistral-large-4`, `deepseek-flash`, `qwen/qwen3.8-27b`, `openai/gpt-oss-120b`
  - *Basis:* LiveBench 2.0 Coding sub-scores and Artificial Analysis coding index show strong single-file/module generation at 5x–15x lower cost.
- **Tier 3 (Smallest / High-Volume):** `claude-haiku-5-5`, `gpt-5-nano`, `gemini-3.5-flash-lite`, `mistral-small-4`, `meta-llama/Llama-3.3-70B-Instruct-Turbo`, `openai/gpt-oss-20b`
  - *Note:* Ultra-tiny 3B–8B models (`ministral-3-3b`, `Llama-3.1-8B`, `Llama-3.2-3B`) are excluded from `code generation` recommendations to avoid recommending models prone to syntax/API hallucinations.

### 5. `RAG/Q&A` (Grounded Enterprise Search & Document Q&A)
- **Tier 1 (Frontier):** `gpt-5.4`, `claude-opus-5-5`, `gemini-4-carbon`, `claude-sonnet-5-5`, `gemini-4-hydrogen`
- **Tier 2 (Mid-Tier):** `gpt-5-mini`, `deepseek-v4-pro`, `mistral-large-4`, `deepseek-flash`, `claude-haiku-5-5`, `gemini-3.5-flash-lite`, `qwen/qwen3.8-27b`, `meta-llama/Llama-3.3-70B-Instruct-Turbo`, `openai/gpt-oss-120b`
- **Tier 3 (Smallest / High-Volume):** `gpt-5-nano`, `mistral-small-4`, `meta-llama/Meta-Llama-3.1-8B-Instruct-Turbo`, `openai/gpt-oss-20b`
  - *Basis:* Grounded Q&A primarily stresses instruction faithfulness over open-ended reasoning; 3B edge models (`ministral-3-3b`, `Llama-3.2-3B`) are excluded from RAG recommendations due to higher citation-drift risk.

### 6. `agentic/multi-step` (Tool Calling, Autonomous Loops, Planning)
- **Tier 1 (Frontier):** `gpt-5.4`, `claude-opus-5-5`, `gemini-4-carbon`
  - *Basis:* LiveBench 2.0 Agentic/Reasoning scores and SWE-bench Pro multi-step tool-use evaluations.
- **Tier 2 (Mid-Tier):** `claude-sonnet-5-5`, `gemini-4-hydrogen`, `deepseek-v4-pro`, `gpt-5-mini`, `mistral-large-4`, `deepseek-flash`
  - *Basis:* Reliable parallel tool calling documented in OpenAI, Anthropic, Google, Mistral, and DeepSeek API specs.
- **Tier 3 (Smallest / High-Volume):** `claude-haiku-5-5`, `gemini-3.5-flash-lite`, `gpt-5-nano`, `openai/gpt-oss-120b`
  - *Note:* Small 3B–20B models without proven multi-step tool-use reliability are intentionally excluded from `agentic/multi-step` downgrades.

---

## Where Engineering Judgment Was Applied
1. **Task-Gated Floors:** Ultra-small models (`3B–8B`) are eligible for `classification/extraction` and `summarisation`, but intentionally barred from `code generation`, `RAG/Q&A` (3B), and `agentic/multi-step`. Saving 95% on tokens is counterproductive if tool-call failure rates double retry volume.
2. **Routing Split Assumption:** When a user selects `"must stay frontier"` on `chat`, `RAG/Q&A`, `classification/extraction`, or `summarisation`, Credex models a conservative **40% easy-query / 60% hard-query split** (routing 40% to a Tier 3 model from the same provider or lowest-latency open model, keeping 60% on the frontier model). For `code generation` and `agentic/multi-step` with `"must stay frontier"`, Credex uses a stricter **20% easy / 80% hard split** because fewer sub-tasks are safely delegable without context loss.
3. **DeepSeek Peak Baseline:** Because DeepSeek's API bills Peak vs. Off-Peak (50% lower), Credex defaults to Peak rates for interactive traffic and treats the 50% off-peak rate as the equivalent of batch/deferrable savings so savings are never overstated for daytime traffic.
