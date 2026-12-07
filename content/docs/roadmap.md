---
title: Roadmap
description: What Traceweave offers today, what it has not yet established, and where the full roadmap lives.
section: Project
---

The full, current roadmap is kept in the specification repository: [ROADMAP.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/ROADMAP.md). It records what is finished, what is being measured and what is planned, with the evidence for each item. No release dates or detection-rate promises are made.

## Available today

- **The open specification:** record semantics, private catalogue commitments, signed registration records and verifier-local trust policy, token-fingerprint extraction, and the catalogue and report formats, with machine-readable schemas ([README.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/README.md)).
- **Five fingerprint profiles:** Go, Rust, TypeScript and JavaScript, Python, and plain text, each frozen with published, hand-derived test vectors ([Profiles](/docs/profiles)).
- **Free checks:** the specification repository's validator checks the schemas, examples, fixture digests and every published test-vector checker offline ([Contributing & licences](/docs/contributing)).
- **Two independent implementations:** one in Go and one in Rust, developed independently, reproduce the published vectors byte for byte. They are not yet public.
- **[Traceweave Shelf](https://shelf.traceweave.org):** a free browser tool with Register, Verify registration, Fingerprint, Compare, Catalogue comparison, Replay report and a Testing page ([Shelf guide](/docs/embedding-and-shelf)).

## Not established yet

- **No detection or false-alarm rate:** how well matching survives edits such as reformatting or renaming has not been measured on held-out data, so no rate is claimed.
- **Not a standard:** Traceweave is an experimental draft, and its formats may still change.
