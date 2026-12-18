---
title: Roadmap
description: What Traceweave offers today, what it has not yet established, and where the full roadmap lives.
section: Project
---

Try [Compare in Shelf](https://shelf.traceweave.org#compare) or [read a sample report](/docs/how-it-works#worked-comparison-example-go-function-in-host). The [full roadmap in ROADMAP.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/ROADMAP.md) tracks the evidence for each item. Traceweave is an experimental draft. Formats can change and there are no promised release dates.

## Available today

- The [open specification](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/README.md) defines fingerprints, private catalogues, reports, signed records and local trust policies.
- [Five profiles](/docs/profiles) cover Go, Rust, TypeScript, Python and plain text.
- The [free validator](/docs/contributing) checks schemas, examples, fixture digests and test vectors offline after setup.
- Independent Go and Rust implementations reproduce the published vectors byte for byte. The command-line tools are not yet public.
- [Traceweave Shelf](https://shelf.traceweave.org) runs in the browser. The [Shelf guide](/docs/embedding-and-shelf) covers comparison, replay and signed records.

## Not established yet

- The [Go and Rust evaluation](/docs/research/evaluation-protocol) used separate projects for tuning and testing. Its results do not establish a general detection or false-alarm rate.
- The [JavaScript, JSX and TSX rules](/docs/profiles) are frozen. The tools are unreleased. Matching accuracy for TypeScript, JavaScript and Python remains unmeasured.
