/**
 * Reasoning-effort levels and which ones each model supports. Pure, so the
 * server (validation) and the plugin (menu rendering) share ONE table.
 *
 * The SDK only reports supported levels per model *alias* (opus / sonnet /
 * haiku), so we key on the model family. `Query.supportedModels()` on SDK
 * 0.3.355 reports all five levels (xhigh included) for Opus, Sonnet, Fable and
 * Haiku 5.5; Opus 4.6 has no xhigh; Haiku 4.5 has no effort support. Sonnet
 * lacked xhigh until then (TDL-20260930-001); see TDL-20261117-005 and TDL-20261222-001.
 */

/** Ordered lowest → highest. */
export const EFFORT_LEVELS = ["low", "medium", "high", "xhigh", "max"] as const;

export type EffortLevel = (typeof EFFORT_LEVELS)[number];

export function isEffortLevel(value: unknown): value is EffortLevel {
	return typeof value === "string" && (EFFORT_LEVELS as readonly string[]).includes(value);
}

/** The levels a model accepts, lowest first. Empty when the model has no effort control. */
export function supportedEffortLevels(model: string): EffortLevel[] {
	const id = model.toLowerCase();
	if (id.includes("opus-4-6")) return EFFORT_LEVELS.filter((l) => l !== "xhigh");
	if (id.includes("opus") || id.includes("sonnet") || id.includes("fable") || id.includes("haiku-5")) return [...EFFORT_LEVELS];
	return [];
}

/**
 * Coerce `level` to one `model` supports: itself if supported, else the highest
 * supported level below it (so `xhigh` on Sonnet becomes `high`), else the
 * lowest supported. `undefined` (= the model's own default) passes through, and
 * a model with no effort control always yields `undefined`.
 */
export function clampEffort(model: string, level: EffortLevel | undefined): EffortLevel | undefined {
	if (!level) return undefined;
	const supported = supportedEffortLevels(model);
	if (supported.length === 0) return undefined;
	if (supported.includes(level)) return level;
	const rank = EFFORT_LEVELS.indexOf(level);
	const lower = supported.filter((l) => EFFORT_LEVELS.indexOf(l) < rank);
	return lower.length > 0 ? lower[lower.length - 1] : supported[0];
}
