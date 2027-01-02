#!/usr/bin/env node
// Vulnerability gate for `pnpm check` (same as the app repository). It runs locally on every check, so the
// dependency review does not depend on CI.
//
// High and critical advisories fail the check unless audit-allowlist.json accepts them with a reason and
// an expiry date. Moderate and low ones are listed but do not fail. Without network access the gate is
// skipped with a warning (AUDIT_STRICT=1 makes that a failure, for release builds).
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const BLOCKING = new Set(["high", "critical"]);

/** Loads the allowlist: [{ package, via?, advisories?, reason, until }]. */
export function loadAllowlist(file = new URL("audit-allowlist.json", import.meta.url)) {
  return JSON.parse(readFileSync(file, "utf8")).accepted ?? [];
}

/**
 * An entry covers an advisory when the package matches, the advisory id is listed (or the entry lists
 * none), and every path to the vulnerable package goes through `via` (when given). So an accepted
 * build-time path does not hide the same package reaching the shipped app another way.
 */
export function entryCovers(entry, advisory) {
  if (entry.package !== advisory.module_name) return false;
  if (entry.advisories && !entry.advisories.includes(advisory.github_advisory_id)) return false;
  if (!entry.via) return true;
  const paths = (advisory.findings ?? []).flatMap((f) => f.paths ?? []);
  return paths.length > 0 && paths.every((p) => p.split(">").includes(entry.via));
}

/**
 * @param {Record<string, any>} advisories pnpm audit --json `advisories`
 * @param {Array<any>} allowlist
 * @param {Date} now
 */
export function evaluate(advisories, allowlist, now = new Date()) {
  const failures = [];
  const accepted = [];
  const warnings = [];
  const used = new Set();
  for (const entry of allowlist) {
    if (!(Date.parse(entry.until) > now.getTime())) {
      failures.push(`allowlist entry for ${entry.package} expired on ${entry.until}: fix or re-justify it`);
    }
  }
  for (const a of Object.values(advisories)) {
    const line = `${a.severity} ${a.module_name} ${a.vulnerable_versions} ${a.github_advisory_id ?? a.id}: ${a.title}`;
    if (!BLOCKING.has(a.severity)) {
      warnings.push(line);
      continue;
    }
    const entry = allowlist.find((e) => entryCovers(e, a));
    if (entry) {
      used.add(entry);
      accepted.push(line);
    } else {
      const path = a.findings?.[0]?.paths?.[0];
      failures.push(path ? `${line}\n      via ${path}` : line);
    }
  }
  const unused = allowlist.filter((e) => !used.has(e)).map((e) => e.package);
  return { failures, accepted, warnings, unused };
}

function runAudit() {
  try {
    return execFileSync("pnpm", ["audit", "--json"], {
      encoding: "utf8",
      maxBuffer: 64 * 1024 * 1024,
      stdio: ["ignore", "pipe", "pipe"],
    });
  } catch (err) {
    // pnpm audit exits non-zero when it finds anything; the JSON is still on stdout.
    if (typeof err.stdout === "string" && err.stdout.trim().startsWith("{")) return err.stdout;
    throw err;
  }
}

/**
 * The gate's verdict on one `pnpm audit --json` run: exit code and the lines to print. `failure` is why there is
 * no report (registry unreachable, or an error in the report); strict mode, for release builds, fails on it
 * instead of skipping.
 * @param {{ report?: any, failure?: string, strict: boolean, allowlist: Array<any>, now?: Date }} input
 * @returns {{ code: 0 | 1, out: string[], err: string[] }}
 */
export function gate({ report, failure, strict, allowlist, now = new Date() }) {
  const why = failure ?? (report?.error ? (report.error.summary ?? report.error.code) : undefined);
  if (why !== undefined) {
    const msg = `Vulnerability audit skipped: ${why}.`;
    return { code: strict ? 1 : 0, out: [], err: [msg] };
  }
  const { failures, accepted, warnings, unused } = evaluate(report?.advisories ?? {}, allowlist, now);
  const out = [];
  if (warnings.length > 0) out.push(`Moderate/low advisories (not blocking):\n  ${warnings.join("\n  ")}`);
  if (accepted.length > 0) out.push(`Accepted by audit-allowlist.json: ${accepted.length} advisories.`);
  if (unused.length > 0) out.push(`Allowlist entries no longer needed: ${unused.join(", ")} (remove them).`);
  if (failures.length > 0) {
    return {
      code: 1,
      out,
      err: [
        `Vulnerability audit failed (${failures.length}):\n  ${failures.join("\n  ")}`,
        "Update the dependency, or accept it in scripts/audit-allowlist.json with a reason and expiry.",
      ],
    };
  }
  out.push(`Vulnerability audit passed: ${report?.metadata?.totalDependencies ?? "?"} packages.`);
  return { code: 0, out, err: [] };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  let report;
  let failure;
  try {
    report = JSON.parse(runAudit());
  } catch (err) {
    failure = `the registry could not be reached (${err.message.split("\n")[0]})`;
  }
  const strict = process.env.AUDIT_STRICT === "1";
  const { code, out, err } = gate({ report, failure, strict, allowlist: loadAllowlist() });
  for (const line of out) console.log(line);
  for (const line of err) console.error(line);
  process.exit(code);
}
