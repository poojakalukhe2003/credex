export type ProviderId =
  | "openai"
  | "anthropic"
  | "google"
  | "mistral"
  | "deepseek"
  | "together"
  | "groq";

export type ModelTier = 1 | 2 | 3;

export type TaskType =
  | "chat"
  | "classification/extraction"
  | "summarisation"
  | "code generation"
  | "RAG/Q&A"
  | "agentic/multi-step";

export type QualityRequirement =
  | "must stay frontier"
  | "good enough is fine"
  | "cheapest that works";

export interface PromptCachePricing {
  supported: boolean;
  /** Price per 1M tokens for cache write (or standard input if implicit). */
  writePer1M: number;
  /** Price per 1M tokens for cache read / hit. */
  readPer1M: number;
  /** True when provider uses automatic implicit caching with no write premium. */
  implicit: boolean;
  /** Whether batch API discount stacks on top of cached input prices. */
  stacksWithBatch: boolean;
}

export interface BatchPricing {
  supported: boolean;
  /** Fractional discount off standard token price (e.g., 0.5 means 50% off). */
  discountRate: number;
}

export interface ModelDefinition {
  id: string;
  provider: ProviderId;
  providerName: string;
  displayName: string;
  lineupRole: "flagship" | "mid-tier" | "smallest";
  inputPer1M: number;
  outputPer1M: number;
  caching: PromptCachePricing;
  batch: BatchPricing;
  /** Quality tier (1=Frontier, 2=Mid, 3=Smallest) per task type, or null if excluded. */
  taskTiers: Record<TaskType, ModelTier | null>;
}

export interface WorkloadLineInput {
  id: string;
  label: string;
  provider: ProviderId;
  modelId: string;
  requestsPerMonth: number;
  avgInputTokens: number;
  avgOutputTokens: number;
  taskType: TaskType;
  qualityRequirement: QualityRequirement;
  /** Share of input tokens that form a repeated prefix (0 to 1). */
  repeatedPrefixShare: number;
  /** Share of requests that can wait up to 24 hours (0 to 1). */
  batchShare: number;
  /** Optional field names inferred by AI intake for UI badging. */
  inferredFields?: string[];
}
