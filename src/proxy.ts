import { NextResponse, type NextRequest } from "next/server";
import { FLAT_NAV_ITEMS } from "./lib/navigation";
import { agentRepresentation, makeBotPattern, TRACKING_PARAM_RE } from "./lib/agent/negotiation";

const pages = new Set(FLAT_NAV_ITEMS.map(item => item.href));
const readers = makeBotPattern([
  "apifywebsitecontentcrawler",
  "atlassian-bot",
  "chatgpt-user",
  "claude-searchbot",
  "claude-user",
  "duckassistbot",
  "enivei-user",
  "haiku-searchbot",
  "karlacrawler",
  "keenable-user",
  "linkup-user",
  "meta-externalfetcher",
  "mistralai-index",
  "mistralai-user",
  "oai-searchbot",
  "perplexity-user",
  "perplexitybot",
]);

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  if (pathname.startsWith("/read/")) return new NextResponse(null, { status: 404 });
  if (
    process.env.NODE_ENV !== "production" ||
    !pages.has(pathname) ||
    !["GET", "HEAD"].includes(request.method) ||
    request.headers.has("rsc") ||
    [...searchParams.keys()].some(key => !TRACKING_PARAM_RE.test(key))
  ) return NextResponse.next();

  const format = agentRepresentation(request.headers, readers);
  if (!format) return NextResponse.next();
  const target = new URL(request.url);
  target.pathname = "/read" + (pathname === "/" ? "/index" : pathname) + (format === "markdown" ? ".md" : ".html");
  return NextResponse.rewrite(target, { headers: {
    "Cache-Control": "private, max-age=0, must-revalidate",
    "Vary": "Accept, User-Agent",
  } });
}

export const config = { matcher: ["/", "/docs/:path*", "/read/:path*"] };
