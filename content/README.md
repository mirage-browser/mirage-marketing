# Site content

Pages of the site as plain data, independent of how the site is rendered. The loader and
the schemas are in `src/lib/content/`, the tests in `test/content.test.ts`.

| Path | What |
|---|---|
| `competitors.json` | Facts about competitors, each with its source and check date |
| `compare/_shared.<locale>.json` | Labels and the Mirage column of every comparison page |
| `compare/<slug>.<locale>.json` | A comparison (`kind: vs`), an alternatives page or the hub (`index`) |
| `<collection>/<slug>.<locale>.md` | A Markdown page with front matter: `compare`, `use-cases`, `blog`, `check`, `features`, `tools` |
| `check/signals.<locale>.json` | Explanations for the values the browser check shows: `id`, `name`, `what`, `why`, `learnMore` |

Rules:

- A page exists in a language when its file exists. English and Russian are required; Ukrainian,
  Portuguese and Spanish are extra files.
- A feature page has `order` (its place on the /features/ hub) and `demo` (the interactive block the
  site shows), the same H2 questions in every language, and at least one example: steps or code.
- The title is the query the page answers. The `answer` is the first paragraph and has at most 60 words.
- Every H2 in Markdown is a question a reader would ask.
- Standard Markdown with GFM tables, no HTML and no MDX. Internal links are absolute paths without a
  language prefix, for example `/compare/mirage-vs-adspower/`.
- Front matter is one `key: value` per line and the value is JSON: quote strings with double quotes.
- A statement about a competitor comes from its own public pages and says so. Prices live only in
  `competitors.json`, with `checkedOn`. Re-check them monthly.
- Copy follows the banned-phrase list in `test/compliance-copy.test.ts`. No competitor logos.
- `{product}` and `{date}` in labels are filled by the renderer.
