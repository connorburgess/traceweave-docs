---
title: Frequently asked questions
description: Plain answers about what Traceweave does, what a result shows, what stays on your machine, and what is still experimental.
section: Project
---

## What is Traceweave for?

Traceweave is an open specification for recognising your own work when it turns up somewhere else, and for producing evidence of the match that anyone can re-run and check ([README.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/README.md)). It keeps two questions apart:

- **Does another file contain material from my work?** You fingerprint your own work into a private catalogue, compare candidate files against it on your own machine, and get a report that points to the exact byte ranges that match.
- **Which exact file does a record describe, and who signed it?** A registration record is a signed statement naming the exact bytes of your work, with optional independent time evidence, which anyone you give it to can check offline under their own choice of trusted keys.

Each check (exact digest, signature, signer trust, time evidence, fingerprint comparison) is reported separately and never folded into a single verdict ([spec/core.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/core.md)).

## Does this show something is mine?

No. A match is a lead for human review, not a verdict on ownership, authorship, copying or permission ([README.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/README.md)). What you do with the evidence is up to you.

- **A fingerprint match** shows that two files share a sequence of winnowed token k-grams under a specific configuration. Common idioms, shared dependencies, independent implementations of the same specification, or historical copies can also match, and a match does not show which copy came first.
- **A signature or registration** authenticates exact bytes under a key. Anyone who obtains a copy can register it, so first to register is not first to create; only valid time evidence accepted under your trust policy bounds when the bytes existed.
- **A decoded image watermark** shows that bits matching an expected payload are present in a candidate image. Reviewed post-hoc encoders and decoders are public and unkeyed, so anyone can copy a mark onto an unrelated image ([research/drafts/image-mark-use-case.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/research/drafts/image-mark-use-case.md)).

## What kinds of work does it cover?

Source code in Go, Rust, TypeScript/JavaScript and Python, and plain-text writing. Each has a frozen profile with published, hand-derived test vectors, and two independently developed implementations, in Go and Rust, reproduce those vectors byte-for-byte ([README.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/README.md)). Those implementations are not yet public ([ROADMAP.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/ROADMAP.md)). Images, audio, video and other formats are research topics; see [Profiles](/docs/profiles).

## Is it ready to rely on?

Not yet. Traceweave is experimental: a draft, not a standard or production software, and its formats may still change ([README.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/README.md)). What is finished, what is being measured and what is planned is tracked in the [roadmap](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/ROADMAP.md) and summarised on [Roadmap & status](/docs/roadmap).

## What is the accuracy or false-alarm rate?

Not measured yet, so none is claimed. The first held-out evaluation, for the Go and Rust code profiles, uses a protocol frozen before any results; it is running now and has produced no held-out result ([research/work-queue.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/research/work-queue.md), [Go & Rust evaluation protocol](/docs/research/evaluation-protocol)). Its acceptance target is at most 1 false alarm in 20 repository searches (no more than 6 alarms in 132 held-out searches); that is a target to test against, not a demonstrated error rate ([ROADMAP.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/ROADMAP.md)).

Shipped parameters such as `k = 5, w = 4` in the code test vectors and `k = 8, w = 8` for prose are named experimental values, not calibrated thresholds ([spec/extraction.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/extraction.md), [profiles/text.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/profiles/text.md)).

## Why are embedded marks not used for source code or prose?

Every mechanism tested or reviewed so far is removed by cheap normalization ([Limits & threat model](/docs/limits-and-threat-model)):

- **Source code:** synthetic Go and Rust syntax carriers survived `gofmt` and `rustfmt` (55/55 nonzero states), but cheap canonicalization reset all 55/55, same-context transplants decoded cleanly, a 4-repository census found no established safe sites, and none of five reviewed published code-watermarking systems cleared the project's bar ([Code watermarking review](/docs/research/lane-06-code-carriers)).
- **Existing prose:** Unicode homoglyph and zero-width marks are erased by one deterministic canonical fold, and learned lexical rewriting (AWT) changes the author's wording while carrying about 4 bits per 80 words ([Text profile evidence](/docs/research/lane-09-text-profile)).

Source-code embedding is [omitted from the next release](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/docs/decisions/code-embedding-decision.md); any future candidate would have to survive cheap normalization before adoption.

## What about image watermarks?

Post-hoc still-image watermarks (TrustMark-Q and PixelSeal) were measured on 100 synthetic images per scheme ([Image mark study](/docs/research/image-mark-study)). Both matched 100/100 clean images and survived most edits, but keyless re-embedding transferred each mark onto an unrelated image 100/100 times, residual transplant succeeded 82/100 and 90/100, and the ReMark remover left 1/100 TrustMark-Q matches. An image watermark is therefore a **finding aid**, not evidence of origin. These counts are on synthetic images only.

## Does Traceweave upload my work or catalogues?

No. Fingerprinting and comparison run on your own machine without any network registration, and nothing requires you to publish an identity, a fingerprint or a signing event ([README.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/README.md)). Something leaves your machine only when you choose to share it: a catalogue, a report or a registration you hand to someone, or a request for external time evidence, which contacts outside services.

Treat catalogues like the work itself. A catalogue holds no source text, but its unkeyed hashes and byte spans let anyone holding it test guessed content and confirm whole files ([spec/catalogue-report.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/catalogue-report.md)). The specification requires implementations to refuse to write catalogues and reports inside a version-controlled working tree unless you name that directory explicitly.

## What does a `no-match` result mean?

`no-match` means insufficient matching evidence under the active profile and configuration, not that reuse did not occur ([spec/core.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/core.md)). Inserting or altering one token every `k − 1` tokens, heavy refactoring, cross-language porting, paraphrasing, translation, or fragments shorter than `k + w − 1` tokens can all produce `no-match`.

## How does Traceweave differ from MOSS, JPlag, Dolos, SCANOSS, or C2PA?

The core token-matching algorithm is the same winnowing family as MOSS and sits alongside JPlag, Dolos, and SCANOSS; C2PA and in-toto are provenance and attestation formats rather than matchers. Traceweave focuses on an open, byte-deterministic, offline specification verified across independent implementations, keeping similarity observations, commitments, signatures, and origin context separate. See [Prior art](/docs/prior-art) for primary-source details.

## Can I try it in the browser?

Yes. [Traceweave Shelf](https://shelf.traceweave.org) is free, needs no account, and offers Fingerprint, Catalogue comparison, Replay report and a Testing page. Fingerprinting and comparison run in your browser: the engine is the Rust implementation compiled to WebAssembly, tested to produce the same bytes as the command-line tool and to make no network requests while fingerprinting and comparing ([ROADMAP.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/ROADMAP.md)). Replay report recomputes a comparison from catalogues and configuration; checking matched spans against the original content still needs the original files. The Testing page shows misses as plainly as matches. See [Embedding & Shelf](/docs/embedding-and-shelf) for details and limits.
