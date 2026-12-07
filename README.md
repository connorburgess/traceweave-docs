# Traceweave documentation site

Source for [docs.traceweave.org](https://docs.traceweave.org), the documentation website for [Traceweave](https://github.com/connorburgess/traceweave-spec).

Traceweave is an open specification for recognising your own work when it turns up somewhere else, and for producing evidence of the match that anyone can re-run and check.

## What Traceweave is for

When something you made shows up somewhere else, you should be able to check it yourself, point to exactly which parts match, and give that result to someone else who can re-run it and get the same answer, without handing your work to a third-party service. Traceweave is an open, non-commercial specification for doing that, with free tools to verify the results.

- **Local by default:** fingerprints are extracted and compared on your own machine. Your content and your catalogues stay with you; nothing has to be uploaded or published.
- **Source code and writing:** profiles cover Go, Rust, TypeScript and JavaScript, Python, and plain text, with one shared evidence format underneath.
- **Exact, reproducible reports:** a report shows each shared run of tokens with its byte span in both files, reports containment separately from overall similarity, and ends in a plain outcome (`match`, `no-match`, `abstain` or `rejected`). The same inputs always give an identical report body, and independent Go and Rust implementations agree on the published test vectors.
- **Optional signed records:** you can commit to a catalogue without revealing it, and sign a registration record for any file offline. Signature checks stay separate from similarity results.
- **In the browser:** [Traceweave Shelf](https://shelf.traceweave.org) fingerprints, compares and replays reports in your browser using a WebAssembly build of the engine, and can register files as signed records and check registration records.

Traceweave is experimental: a draft, not a standard or production software, and no detection or false-alarm rate has been measured yet. A match is not a verdict on ownership, authorship, copying or permission, and `no-match` does not show that no reuse happened. Catalogues hold no source text, but anyone who has one can test guessed snippets against it, so keep them private.

What is being worked on next is in the specification's [ROADMAP.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/ROADMAP.md) and on the site's [roadmap page](https://docs.traceweave.org/docs/roadmap).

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
- Site analytics: the root layout configures Vercel Analytics (`@vercel/analytics/next`) and Speed Insights (`@vercel/speed-insights/next`). In production builds it also configures Google Analytics, Microsoft Clarity and the Cloudflare Web Analytics beacon. These apply to visitors of this documentation site only; they are not part of Traceweave or its tools. This describes source configuration, not verified runtime network, cookie or privacy behaviour.

## Dependencies

- `next` (16.4.6), `react` / `react-dom` (19.3.1), `gray-matter` (4.0.3), `marked` (18.2.1): MIT
- `highlight.js` (11.12.0): BSD-3-Clause
- `@fontsource/ibm-plex-sans` (5.3.0): OFL-1.1 (IBM Plex Sans weights 400, 500, 600, 700, self-hosted from this site's static assets)
- `@fontsource/ibm-plex-mono` (5.3.0): OFL-1.1 (IBM Plex Mono weights 400, 500, self-hosted from this site's static assets)
- `@fontsource/archivo` (5.3.0): OFL-1.1 (Archivo weight 800 only, self-hosted from this site's static assets for the footer wordmark)

## Licensing

Documentation prose is licensed under CC BY 4.0 ([LICENSES/CC-BY-4.0.txt](LICENSES/CC-BY-4.0.txt)). Site source code, scripts, configuration, and code blocks are licensed under Apache-2.0 ([LICENSES/Apache-2.0.txt](LICENSES/Apache-2.0.txt)). See [LICENSE.md](LICENSE.md).
