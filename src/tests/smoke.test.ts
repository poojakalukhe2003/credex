import { describe, expect, it } from "vitest";
import type { QualityRequirement, TaskType } from "@/lib/engine/types";

describe("Day 1 domain types sanity", () => {
  it("supports all 6 required task types and 3 quality requirements", () => {
    const taskTypes: TaskType[] = [
      "chat",
      "classification/extraction",
      "summarisation",
      "code generation",
      "RAG/Q&A",
      "agentic/multi-step",
    ];
    const qualityLevels: QualityRequirement[] = [
      "must stay frontier",
      "good enough is fine",
      "cheapest that works",
    ];

    expect(taskTypes).toHaveLength(6);
    expect(qualityLevels).toHaveLength(3);
  });
});
