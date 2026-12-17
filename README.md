# Traceweave documentation site

Source for [docs.traceweave.org](https://docs.traceweave.org), the documentation website for [Traceweave](https://github.com/connorburgess/traceweave-spec).

Check whether your work was reused, and get evidence anyone can verify. Traceweave is an open, non-commercial specification with free verification tools. It works on source code and plain-text writing. By default everything runs on your own machine, so your work is not uploaded.

## What Traceweave is for

- [Compare two samples in Shelf](https://shelf.traceweave.org#compare) or [read a worked example](https://docs.traceweave.org/docs/how-it-works#worked-comparison-example-go-function-in-host). The report shows matching byte ranges and separates containment from whole-file similarity. The same catalogues and settings reproduce the report body.
- [Check a signed record](https://docs.traceweave.org/docs/evidence-and-provenance) to see which key signed a statement about a file. Registration is optional. A match cannot establish ownership, authorship, copying or permission. A comparison can miss reuse.
- [Review what sharing reveals](https://docs.traceweave.org/docs/limits-and-threat-model#privacy-limits-of-catalogues-and-reports). People with a catalogue can test guesses about the text. Reports reveal file digests and match locations. Requesting external time evidence contacts outside services.

Traceweave is an experimental draft. The [profiles](https://docs.traceweave.org/docs/profiles) cover Go, Rust, TypeScript, Python and plain text. JavaScript, JSX and TSX have separate published rules and unreleased tools. The [roadmap](https://docs.traceweave.org/docs/roadmap) distinguishes the published [Go and Rust evaluation](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/README.md#what-has-been-measured) from general accuracy claims. See [ROADMAP.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/ROADMAP.md) for the full plan.

## Local development

Requires Node.js 22 or newer.

```sh
npm ci
npm run dev
```

## Checks and production build

```sh
npm run lint
npm run typecheck
npm run check:content
npm run build
```

To verify every cited specification path directly against a local read-only checkout of the published `roadmap-v2` branch of `traceweave-spec`:

```sh
SPEC_CHECKOUT_DIR=/path/to/traceweave-spec npm run check:content
```

## Architecture

- Static Next.js App Router site with TypeScript and build-time Markdown rendering.
- Fonts are self-hosted; documentation pages are generated as static files.
- Client-side search over a build-time static index.
- Light and dark themes (light default, with a two-state toggle saved in `localStorage`).
- The documentation site uses standard analytics; see the [privacy policy](https://seatbeltlabs.com/privacy).

## Dependencies

- `next` (16.4.6), `react` / `react-dom` (19.3.1), `gray-matter` (4.0.3), `marked` (18.2.1): MIT
- `highlight.js` (11.12.0): BSD-3-Clause
- `@fontsource/ibm-plex-sans` (5.3.0): OFL-1.1 (IBM Plex Sans weights 400, 500, 600, 700, self-hosted from this site's static assets)
- `@fontsource/ibm-plex-mono` (5.3.0): OFL-1.1 (IBM Plex Mono weights 400, 500, self-hosted from this site's static assets)
- `@fontsource/archivo` (5.3.0): OFL-1.1 (Archivo weight 800 only, self-hosted from this site's static assets for the footer wordmark)

## Licensing

Documentation prose is licensed under CC BY 4.0 ([LICENSES/CC-BY-4.0.txt](LICENSES/CC-BY-4.0.txt)). Site source code, scripts, configuration, and code blocks are licensed under Apache-2.0 ([LICENSES/Apache-2.0.txt](LICENSES/Apache-2.0.txt)). See [LICENSE.md](LICENSE.md).

## Reading formats

`/llms.txt` indexes the published documentation. The production build makes `/llms-full.txt` from the same Markdown served for the individual pages. The homepage comes from the prerendered page. Articles use the published Markdown, including the title, description and status. Reading formats omit email addresses and interactive controls.

The proxy only rewrites a public page for a Markdown preference or a reviewed reader accepting simplified HTML. Original HTML and search traffic continue through Next.js. Reader identifiers are presentation hints only.

Reader identifiers were reviewed on 2026-12-15 against the Cloudflare Radar Bots Directory, Mistral Crawlers documentation and Perplexity Crawlers documentation.

After `npm run build`, run `npm start` and `npm run check:readers` in separate terminals. This checks the guide against the sitemap, compares headings with both alternate formats and verifies the combined text.
