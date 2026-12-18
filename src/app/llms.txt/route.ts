import { llmsText } from "@/data/site";

// /llms.txt — a plain-text profile for AI assistants (generated from profile.ts, so it never drifts)
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsText(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
