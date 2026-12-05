// Attaches the site's domains to the Vercel project and prints the DNS records Vercel wants for them.
// Runs in the Deploy workflow with VERCEL_TOKEN; a domain that is already attached is left as it is.
//   VERCEL_DOMAINS="mirage-browser.app www.mirage-browser.app" node scripts/vercel-domains.mjs
// The first domain is the primary one; the others redirect to it with 308.
import { fileURLToPath } from "node:url";

const API = "https://api.vercel.com";

/** Body for adding `name` to a project whose primary domain is `primary`. */
export function domainBody(name, primary) {
  return name === primary ? { name } : { name, redirect: primary, redirectStatusCode: 308 };
}

/** Parses the space-separated domain list; the first entry is the primary domain. */
export function parseDomains(value) {
  const list = (value ?? "").split(/\s+/).filter(Boolean);
  for (const d of list) {
    if (!/^(?=.{1,253}$)([a-z0-9-]{1,63}\.)+[a-z]{2,63}$/.test(d)) throw new Error(`Not a domain name: ${d}`);
  }
  return list;
}

async function call(method, path, token, body) {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
}

async function main() {
  const token = process.env.VERCEL_TOKEN;
  const team = process.env.VERCEL_SCOPE;
  const project = process.env.VERCEL_PROJECT;
  const domains = parseDomains(process.env.VERCEL_DOMAINS);
  if (!token || !team || !project)
    throw new Error("VERCEL_TOKEN, VERCEL_SCOPE and VERCEL_PROJECT are required");
  if (domains.length === 0) {
    console.warn("VERCEL_DOMAINS is empty: no domains to attach");
    return;
  }
  const scope = `slug=${encodeURIComponent(team)}`;
  const p = encodeURIComponent(project);
  const [primary] = domains;
  for (const name of domains) {
    const d = encodeURIComponent(name);
    const existing = await call("GET", `/v9/projects/${p}/domains/${d}?${scope}`, token);
    if (existing.status === 404) {
      const added = await call(
        "POST",
        `/v10/projects/${p}/domains?${scope}`,
        token,
        domainBody(name, primary),
      );
      if (added.status >= 300)
        throw new Error(`Adding ${name} failed (${added.status}): ${JSON.stringify(added.data)}`);
      console.log(`${name}: attached`);
    } else if (existing.status >= 300) {
      throw new Error(`Reading ${name} failed (${existing.status}): ${JSON.stringify(existing.data)}`);
    } else {
      console.log(`${name}: already attached`);
    }
    const domain = await call("GET", `/v9/projects/${p}/domains/${d}?${scope}`, token);
    for (const v of domain.data.verification ?? []) {
      console.log(`${name}: verification record ${v.type} ${v.domain} ${v.value}`);
    }
    const config = await call("GET", `/v6/domains/${d}/config?${scope}`, token);
    const c = config.data;
    console.log(
      `${name}: misconfigured=${c.misconfigured} ` +
        `recommended A=${JSON.stringify(c.recommendedIPv4 ?? [])} CNAME=${JSON.stringify(c.recommendedCNAME ?? [])}`,
    );
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch((error) => {
    console.error(error.message);
    process.exit(1);
  });
}
