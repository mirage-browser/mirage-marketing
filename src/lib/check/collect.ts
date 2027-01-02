// Reads in the browser the values any website can read. Nothing here is sent anywhere: the page shows the
// result and forgets it. Runs only in a browser; `consistency.ts` holds the part that tests can reach.

export async function sha256Hex(text: string): Promise<string> {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

const short = (hash: string): string => hash.slice(0, 16);

interface UaData {
  brands?: { brand: string; version: string }[];
  platform?: string;
  mobile?: boolean;
}

export function userAgent(): string[] {
  const lines = [navigator.userAgent];
  const data = (navigator as Navigator & { userAgentData?: UaData }).userAgentData;
  if (data?.brands?.length) {
    const brands = data.brands
      .filter((b) => !/not.?a.?brand/i.test(b.brand))
      .map((b) => `${b.brand} ${b.version}`)
      .join(", ");
    lines.push([brands, data.platform, data.mobile ? "mobile" : ""].filter(Boolean).join(" · "));
  }
  return lines;
}

export function languages(): string[] {
  return [(navigator.languages.length ? navigator.languages : [navigator.language]).join(", ")];
}

/** IANA zone of the system clock and its offset now, like "Europe/Kyiv (UTC+02:00)". */
export function timeZone(): { zone: string; label: string } {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const minutes = -new Date().getTimezoneOffset();
  const sign = minutes < 0 ? "-" : "+";
  const abs = Math.abs(minutes);
  const offset = `${sign}${String(Math.floor(abs / 60)).padStart(2, "0")}:${String(abs % 60).padStart(2, "0")}`;
  return { zone, label: `${zone} (UTC${offset})` };
}

export function screenInfo(): string[] {
  return [
    `${screen.width} × ${screen.height}`,
    `${screen.availWidth} × ${screen.availHeight} · ${screen.colorDepth}-bit · ×${window.devicePixelRatio}`,
  ];
}

// A short list that tells the common systems apart: enough to explain the idea, not a full probe.
const FONT_LIST = [
  "Arial",
  "Calibri",
  "Cambria",
  "Consolas",
  "Courier New",
  "Georgia",
  "Segoe UI",
  "Tahoma",
  "Times New Roman",
  "Verdana",
  "Helvetica Neue",
  "Menlo",
  "Monaco",
  "San Francisco",
  "Lucida Grande",
  "DejaVu Sans",
  "Liberation Sans",
  "Noto Sans",
  "Ubuntu",
  "Cantarell",
  "Roboto",
];

/** Installed fonts from the list: a font is there when text set in it measures differently from the fallback. */
export function fonts(): string[] {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return [];
  const sample = "mmmmmmmmmmlli10WQ@";
  const width = (family: string): number => {
    ctx.font = `72px ${family}`;
    return ctx.measureText(sample).width;
  };
  const bases = ["monospace", "serif", "sans-serif"];
  const baseWidths = bases.map(width);
  return FONT_LIST.filter((font) => bases.some((base, i) => width(`"${font}", ${base}`) !== baseWidths[i]));
}

export async function canvasHash(): Promise<string | null> {
  const canvas = document.createElement("canvas");
  canvas.width = 280;
  canvas.height = 60;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.textBaseline = "top";
  ctx.font = "16px Arial";
  ctx.fillStyle = "#f60";
  ctx.fillRect(100, 5, 80, 30);
  ctx.fillStyle = "#069";
  ctx.fillText("Mirage check, 0123 <canvas>", 4, 12);
  ctx.fillStyle = "rgba(102, 204, 0, 0.7)";
  ctx.fillText("Mirage check, 0123 <canvas>", 6, 14);
  ctx.beginPath();
  ctx.arc(230, 30, 22, 0, Math.PI * 2);
  ctx.stroke();
  return short(await sha256Hex(canvas.toDataURL()));
}

export async function webgl(): Promise<{ renderer: string; hash: string } | null> {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const gl = canvas.getContext("webgl", { preserveDrawingBuffer: true });
  if (!gl) return null;
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const vendor = String(gl.getParameter(info ? info.UNMASKED_VENDOR_WEBGL : gl.VENDOR));
  const model = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));

  const shader = (type: number, source: string): WebGLShader | null => {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    return s;
  };
  const vs = shader(
    gl.VERTEX_SHADER,
    "attribute vec2 p; varying vec2 v; void main(){ v = p; gl_Position = vec4(p, 0.0, 1.0); }",
  );
  const fs = shader(
    gl.FRAGMENT_SHADER,
    "precision mediump float; varying vec2 v; void main(){ gl_FragColor = vec4(sin(v.x * 9.0) * 0.5 + 0.5, cos(v.y * 7.0) * 0.5 + 0.5, v.x * v.y, 1.0); }",
  );
  const program = gl.createProgram();
  let pixels = "";
  if (vs && fs && program) {
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, 0, 1]), gl.STATIC_DRAW);
    const at = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const out = new Uint8Array(64 * 64 * 4);
    gl.readPixels(0, 0, 64, 64, gl.RGBA, gl.UNSIGNED_BYTE, out);
    pixels = out.join(",");
  }
  return { renderer: `${vendor} · ${model}`, hash: short(await sha256Hex(`${vendor}|${model}|${pixels}`)) };
}

export function hardware(): { cores: number | null; memoryGb: number | null } {
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  return { cores: navigator.hardwareConcurrency || null, memoryGb: memory ?? null };
}

export interface RtcAddress {
  address: string;
  /** "host" is the device itself, "srflx" the public address a STUN server saw. */
  kind: string;
}

/**
 * Addresses WebRTC reveals. The public one only appears after asking a STUN server, as any page that looks
 * for this leak does; the page text says which server.
 */
export function webrtcAddresses(stunUrl: string, waitMs = 3000): Promise<RtcAddress[] | null> {
  if (typeof RTCPeerConnection === "undefined") return Promise.resolve(null);
  return new Promise((resolve) => {
    const found = new Map<string, RtcAddress>();
    let pc: RTCPeerConnection;
    try {
      pc = new RTCPeerConnection({ iceServers: [{ urls: stunUrl }] });
    } catch {
      resolve(null);
      return;
    }
    const finish = (): void => {
      pc.onicecandidate = null;
      pc.close();
      resolve([...found.values()]);
    };
    const timer = setTimeout(finish, waitMs);
    pc.onicecandidate = (event) => {
      if (!event.candidate) {
        clearTimeout(timer);
        finish();
        return;
      }
      const { address, type } = event.candidate;
      if (address) found.set(address, { address, kind: type ?? "host" });
    };
    pc.createDataChannel("check");
    pc.createOffer()
      .then((offer) => pc.setLocalDescription(offer))
      .catch(() => {
        clearTimeout(timer);
        finish();
      });
  });
}

/** A probe token: 24 characters of [a-z0-9], as the name server and the Cloud API expect. */
export function probeToken(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(24));
  return Array.from(bytes, (b) => "abcdefghijklmnopqrstuvwxyz0123456789"[b % 36]).join("");
}

/**
 * DNS resolvers that look up names for this browser: three names under `zone` that only our
 * name server knows, then the addresses it saw asking. The lookups fail on purpose (NXDOMAIN); only the
 * question matters. Null when the answer could not be read.
 */
export async function dnsResolvers(zone: string, waitMs = 1500): Promise<string[] | null> {
  const token = probeToken();
  await Promise.all(
    [1, 2, 3].map((n) =>
      fetch(`https://${token}-${n}.${zone}/`, { mode: "no-cors", cache: "no-store" }).catch(() => undefined),
    ),
  );
  // A resolver writes its question a moment after it asks; the name server needs that moment too.
  await new Promise((resolve) => setTimeout(resolve, waitMs));
  try {
    const res = await fetch(`/api/check/dns/${token}`, { cache: "no-store" });
    if (!res.ok) return null;
    const body = (await res.json()) as { resolvers?: unknown };
    return Array.isArray(body.resolvers)
      ? body.resolvers.filter((r): r is string => typeof r === "string")
      : null;
  } catch {
    return null;
  }
}
