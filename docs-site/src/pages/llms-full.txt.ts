import { getCollection } from "astro:content";
import { llmsFullTxt } from "../lib/llms.mjs";

export async function GET({ site }: { site: URL | undefined }): Promise<Response> {
  const pages = (await getCollection("docs")).map((e) => ({
    id: e.id,
    title: e.data.title,
    description: e.data.description,
    body: e.body,
  }));
  return new Response(llmsFullTxt(site?.href ?? "https://example.com/", pages), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
