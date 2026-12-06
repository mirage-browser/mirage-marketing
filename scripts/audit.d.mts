export interface AllowEntry {
  package: string;
  via?: string;
  advisories?: string[];
  reason: string;
  until: string;
}
export interface Advisory {
  module_name: string;
  severity: string;
  vulnerable_versions?: string;
  github_advisory_id?: string;
  id?: number;
  title?: string;
  findings?: { version?: string; paths?: string[] }[];
}
export function loadAllowlist(file?: URL | string): AllowEntry[];
export function entryCovers(entry: AllowEntry, advisory: Advisory): boolean;
export function evaluate(
  advisories: Record<string, Advisory>,
  allowlist: AllowEntry[],
  now?: Date,
): { failures: string[]; accepted: string[]; warnings: string[]; unused: string[] };
