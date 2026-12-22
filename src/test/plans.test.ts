import { describe, expect, it } from "vitest";

import { getPlan, nextPlanDay, planProgress } from "@/lib/plans";

describe("Reading plans", () => {
  it("maps John day one and day twenty-one to the correct chapters", () => {
    const plan = getPlan("joao-21-dias");
    expect(plan?.readings).toHaveLength(21);
    expect(plan?.readings[0]).toMatchObject({ slug: "joao", chapter: 1 });
    expect(plan?.readings[20]).toMatchObject({ slug: "joao", chapter: 21 });
  });

  it("calculates progress only from valid unique days", () => {
    const plan = getPlan("joao-21-dias")!;
    expect(planProgress(plan, [1, 2, 2, 99])).toBe(10);
  });

  it("finds the next unfinished day and reports completion", () => {
    const plan = getPlan("joao-21-dias")!;
    expect(nextPlanDay(plan, [1, 2, 4])).toBe(3);
    expect(
      nextPlanDay(
        plan,
        plan.readings.map((reading) => reading.day),
      ),
    ).toBeNull();
  });
});
