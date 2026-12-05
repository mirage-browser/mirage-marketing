import { getCollection } from "astro:content";
import { llmsTxt } from "../lib/llms.mjs";

export async function GET({ site }: { site: URL | undefined }): Promise<Response> {
  const pages = (await getCollection("docs")).map((e) => ({
    id: e.id,
    title: e.data.title,
    description: e.data.description,
  }));
  return new Response(llmsTxt(site?.href ?? "https://example.com/", pages), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
