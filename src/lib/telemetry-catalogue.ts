// The public list of analytics events the app is able to send. src/data/telemetry-events.json is a
// snapshot of the schema the app validates against; the names below must match it (test/legal.test.ts).
import events from "../data/telemetry-events.json" with { type: "json" };

export const TELEMETRY_EVENT_NAMES = [
  "app.first_run",
  "app.started",
  "profile.created",
  "profile.launched",
  "core.launch_failed",
  "account.signed_in",
  "cloud.enabled",
  "plan.changed",
  "automation.used",
  "app.recovered",
  "onboarding.source",
  "onboarding.step",
  "update.installed",
] as const;
export type TelemetryEventName = (typeof TELEMETRY_EVENT_NAMES)[number];

export interface CatalogueEntry {
  name: TelemetryEventName;
  props: { name: string; values: string[] }[];
}

export function telemetryCatalogue(): CatalogueEntry[] {
  return events as CatalogueEntry[];
}
