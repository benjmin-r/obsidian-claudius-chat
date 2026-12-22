/**
 * Plugin settings. Mobile-safe: every field is shown on ALL platforms (the
 * stock relay plugin hid the server-URL field on desktop-only, which was a
 * gotcha). No Node APIs here.
 */

import { isEffortLevel, type EffortLevel, type PermissionMode } from "@occ/protocol";

/** A reasoning level, or "default" to leave it to the model. */
export type EffortSetting = EffortLevel | "default";

export interface ClaudiusChatSettings {
	/** ws:// URL of the Claudius server on the tailnet, including port. */
	serverUrl: string;
	/** App-level bearer token presented on hello. */
	token: string;
	/** Default model for new sessions. */
	defaultModel: string;
	/** Reasoning level for new sessions; clamped to what the chosen model supports. */
	defaultEffort: EffortSetting;
	/** Permission mode applied to new sessions (the toolbar mode picker's starting value). */
	defaultPermissionMode: PermissionMode;
	/** Reconnect automatically after a dropped connection. */
	autoReconnect: boolean;
	/** Base backoff in ms between reconnect attempts. */
	reconnectDelayMs: number;
	/**
	 * Show the on-screen-keyboard debug panel (a "Copy KB" button that copies a layout
	 * report to the clipboard). Off by default; enable to diagnose mobile keyboard/layout
	 * issues — see docs/MOBILE_KEYBOARD_DEBUG.md.
	 */
	debugKeyboardPanel: boolean;
	/**
	 * Show the connection-debug panel: a small on-screen log that records connection
	 * lifecycle events (foreground/reconnect/attach/server errors), copies to the
	 * clipboard on tap, and has a "Mark" button to insert section markers. Off by
	 * default; enable to diagnose connection issues (e.g. "No such session" on
	 * foregrounding). Reopen the chat view after changing.
	 */
	debugConnectionPanel: boolean;
	/** Vault folder conversation exports are written to, relative to the vault root. */
	exportFolder: string;
	/** Group exported files into `YYYY-MM/` subfolders under exportFolder. */
	exportGroupByMonth: boolean;
}

export const DEFAULT_SETTINGS: ClaudiusChatSettings = {
	serverUrl: "ws://your-host.your-tailnet.ts.net:8765",
	token: "",
	defaultModel: "claude-sonnet-5-6",
	defaultEffort: "default",
	defaultPermissionMode: "default",
	autoReconnect: true,
	reconnectDelayMs: 1500,
	debugKeyboardPanel: false,
	debugConnectionPanel: false,
	exportFolder: "Claudius Conversations",
	exportGroupByMonth: false,
};

/** Models offered in the new-session dropdown. */
export const MODEL_OPTIONS: Record<string, string> = {
	"claude-fable-5-2": "Fable 5.2",
	"claude-fable-5-1": "Fable 5.1",
	"claude-opus-5-6": "Opus 5.6",
	"claude-opus-5-5": "Opus 5.5",
	"claude-sonnet-5-6": "Sonnet 5.6",
	"claude-sonnet-5-5": "Sonnet 5.5",
	"claude-haiku-5-5": "Haiku 5.5",
};

/** Display names for reasoning levels (sentence case). */
export const EFFORT_LABELS: Record<EffortLevel, string> = {
	low: "Low",
	medium: "Medium",
	high: "High",
	xhigh: "Extra high",
	max: "Max",
};

/** Label for "no explicit level" — the model picks its own. */
export const EFFORT_DEFAULT_LABEL = "Model default";

/** Resolve a stored setting to a level; anything unrecognized (incl. "default") means the model's own. */
export function effortFromSetting(value: unknown): EffortLevel | undefined {
	return isEffortLevel(value) ? value : undefined;
}

/** Permission modes offered in the settings dropdown (labels mirror the toolbar picker). */
export const PERMISSION_MODE_OPTIONS: Record<PermissionMode, string> = {
	default: "Confirm destructive actions",
	acceptEdits: "Auto-accept edits",
	auto: "Auto — model decides",
};
