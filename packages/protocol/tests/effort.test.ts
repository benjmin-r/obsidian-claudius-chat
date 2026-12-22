import { clampEffort, isEffortLevel, supportedEffortLevels } from "../src/effort";

describe("supportedEffortLevels", () => {
	it("gives Opus every level", () => {
		expect(supportedEffortLevels("claude-opus-5-5")).toEqual(["low", "medium", "high", "xhigh", "max"]);
		expect(supportedEffortLevels("claude-opus-5")).toEqual(["low", "medium", "high", "xhigh", "max"]);
	});

	it("gives Opus 4.6 everything but xhigh", () => {
		expect(supportedEffortLevels("claude-opus-4-6")).toEqual(["low", "medium", "high", "max"]);
	});

	it("gives Sonnet every level", () => {
		expect(supportedEffortLevels("claude-sonnet-5-5")).toEqual(["low", "medium", "high", "xhigh", "max"]);
		expect(supportedEffortLevels("claude-sonnet-5-6")).toEqual(["low", "medium", "high", "xhigh", "max"]);
	});

	it("gives Fable 5.1, Fable 5.2 and Haiku 5.5 every level", () => {
		expect(supportedEffortLevels("claude-fable-5-2")).toEqual(["low", "medium", "high", "xhigh", "max"]);
		expect(supportedEffortLevels("claude-fable-5-1")).toEqual(["low", "medium", "high", "xhigh", "max"]);
		expect(supportedEffortLevels("claude-haiku-5-5")).toEqual(["low", "medium", "high", "xhigh", "max"]);
	});

	it("gives Haiku 4.5 and unknown models none", () => {
		expect(supportedEffortLevels("claude-haiku-4-5-20251001")).toEqual([]);
		expect(supportedEffortLevels("something-else")).toEqual([]);
	});

	it("returns a fresh array each call", () => {
		const a = supportedEffortLevels("claude-opus-5-5");
		a.pop();
		expect(supportedEffortLevels("claude-opus-5-5")).toHaveLength(5);
	});
});

describe("clampEffort", () => {
	it("passes supported levels through", () => {
		expect(clampEffort("claude-opus-5-5", "xhigh")).toBe("xhigh");
		expect(clampEffort("claude-sonnet-5-5", "max")).toBe("max");
	});

	it("drops an unsupported level to the highest supported one below it", () => {
		expect(clampEffort("claude-opus-4-6", "xhigh")).toBe("high");
	});

	it("passes xhigh through on Sonnet", () => {
		expect(clampEffort("claude-sonnet-5-6", "xhigh")).toBe("xhigh");
	});

	it("keeps 'model default' (undefined) as undefined", () => {
		expect(clampEffort("claude-opus-5-5", undefined)).toBeUndefined();
	});

	it("yields undefined for models without effort control", () => {
		expect(clampEffort("claude-haiku-4-5-20251001", "high")).toBeUndefined();
	});
});

describe("isEffortLevel", () => {
	it("accepts the five levels and rejects anything else", () => {
		for (const l of ["low", "medium", "high", "xhigh", "max"]) expect(isEffortLevel(l)).toBe(true);
		for (const v of ["ultra", "", null, undefined, 3, {}]) expect(isEffortLevel(v)).toBe(false);
	});
});
