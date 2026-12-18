# Landing Copy

## Hero Headline (8 words)
Stop overpaying for frontier LLMs on simple tasks.

## Subheadline (22 words)
Describe your AI workload in plain English and get an instant, source-backed savings report across models, caching, batching, and smart routing.

## Primary CTA Copy
Calculate My Savings

*(Secondary CTA after results for >$1,000/mo savings: **Capture Extra 20% with Meterline** | For <$50/mo savings: **Alert Me on Price Drops**)*

## Social Proof Block *(Mocked for Prototype — Clearly Labeled)*
> **[Mocked Social Proof]**
> - *"We cut our support bot and nightly tagging bill from $4,820/mo to $1,190/mo in one afternoon without touching quality."* — **Arjun M., Head of AI at Series A Fintech (Mocked)**
> - *"Seeing the exact cache-hit math convinced our CTO to turn on Anthropic prompt caching the same week."* — **Elena R., Staff ML Engineer at DevTools SaaS (Mocked)**
> - *"Finally a calculator that doesn't hallucinate fake 90% savings when our setup is already lean."* — **Marcus T., Solo Founder (Mocked)**

## Frequently Asked Questions (5 Questions)

### 1. Is my data stored?
No prompts from your production app are ever sent or stored. Your workload numbers stay in your browser (`localStorage`) until you explicitly click **Save & Email Report**, which stores only your workload configuration (models, token counts, and savings) and your email address—and public share links automatically strip your email and company name.

### 2. How accurate is this?
Every token price, cache read/write multiplier, and batch discount comes directly from official provider pricing pages (verified in `PRICING_SOURCES.md`), and levers are applied in a strict sequential waterfall so caching, batching, and downgrades are never double-counted. Your actual bill may still vary slightly based on real-world cache hit rates (TTL expirations) and prompt length spikes.

### 3. Why don't you just tell everyone to switch to the cheapest model?
Downgrading a complex multi-step coding agent to a 3B model saves money on paper but breaks your product in production. Credex filters recommendations by your task type and quality tolerance (`must stay frontier`, `good enough is fine`, or `cheapest that works`) using public benchmark tiers documented in `MODEL_TIERS.md`.

### 4. Does the plain-English intake use AI to calculate my costs?
No. We only use a fast, tightly capped LLM to parse your plain-English description into structured workload fields, which you review and edit first. All cost calculations, lever interactions, and model rankings run in 100% deterministic TypeScript code—and the calculator works completely even with AI turned off.

### 5. What does Meterline's 20% committed capacity add on top?
After you capture self-serve optimizations (right-sizing models, enabling prompt caching, batching async jobs, and routing easy queries), Meterline offers committed-use API capacity at a flat 20% off list price plus a managed routing gateway—meaning high-volume teams can stack another 20% savings without vendor lock-in.
