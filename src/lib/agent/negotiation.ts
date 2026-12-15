const MARKDOWN_TYPES = new Set(["text/markdown", "text/x-markdown"]);
const HTML_TYPES = new Set(["text/html", "application/xhtml+xml"]);
export const TRACKING_PARAM_RE = /^(utm_[a-z_]+|gclid|fbclid|msclkid)$/i;

export interface AcceptEntry {
  type: string;
  q: number;
}

export function parseAccept(header: string | null): AcceptEntry[] {
  if (!header || typeof header !== "string") return [];
  return header
    .split(",")
    .map((part) => {
      const [type, ...params] = part.trim().split(";");
      let q = 1;
      for (const param of params) {
        const [key, value] = param.trim().split("=");
        if (key === "q") {
          const parsed = Number.parseFloat(value);
          if (Number.isFinite(parsed)) q = Math.min(Math.max(parsed, 0), 1);
        }
      }
      return { type: type.trim().toLowerCase(), q };
    })
    .filter((entry) => entry.type.length > 0);
}

function bestQuality(entries: AcceptEntry[], matchTypes: Set<string>): number {
  let best = 0;
  for (const { type, q } of entries) {
    if (matchTypes.has(type) && q > best) best = q;
  }
  return best;
}

export function prefersMarkdown(header: string | null): boolean {
  const entries = parseAccept(header);
  const markdownQ = bestQuality(entries, MARKDOWN_TYPES);
  if (markdownQ === 0) return false;
  return markdownQ >= bestQuality(entries, HTML_TYPES);
}

const escapeRegex = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function makeBotPattern(tokens: readonly string[]): RegExp {
  return new RegExp(
    `(?:^|[^a-z0-9_-])(?:${tokens.map(escapeRegex).join("|")})(?=$|[^a-z0-9_-])`,
    "i"
  );
}

export type AgentFormat = "html" | "markdown";

export function agentRepresentation(
  headers: Headers,
  pattern: RegExp
): AgentFormat | null {
  const acceptHeader = headers.get("accept");
  if (prefersMarkdown(acceptHeader)) return "markdown";
  const ua = headers.get("user-agent") || "";
  const supported = pattern.test(ua);
  const accept = parseAccept(acceptHeader);
  const html = accept.find(({ type }) => type === "text/html");
  const allowsHtml = html
    ? html.q > 0
    : !accept.length ||
      accept.some(({ type, q }) => q > 0 && ["*/*", "text/*"].includes(type));
  return supported && allowsHtml ? "html" : null;
}
