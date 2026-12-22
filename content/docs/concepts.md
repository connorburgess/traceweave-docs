---
title: Start here & concepts
description: Compare two samples, read a report and decide what to share. Includes a glossary of the terms used in the specification.
section: Overview
---

Check whether your work was reused, and get evidence anyone can verify. Try two samples in your browser or [follow a published example](/docs/how-it-works#worked-comparison-example-go-function-in-host).

Traceweave is an open specification with free tools. It works on source code and plain-text writing. By default everything runs on your own machine, so your work is not uploaded.

> [!NOTE]
> For TypeScript, JavaScript and Python, Traceweave is experimental: a draft, not a standard or production software, and no detection or false-alarm rate has been measured yet. A match is not a verdict on ownership, authorship, copying or permission. The [Go and Rust study](/docs/research/evaluation-protocol) applies only to the projects and settings tested. See the [roadmap](/docs/roadmap) for current work.

## What you can do first

1. **Compare two samples.** Open [Compare in Shelf](https://shelf.traceweave.org#compare) and paste two passages of plain text or code in the same [supported language](/docs/profiles). You supply both samples. Shelf needs no account and does not search the web.
2. **Inspect the matches.** Read the highlighted passages in context. Check how much of the shorter file matches even if the files differ overall.
3. **Replay a report.** Use the same catalogues and settings to reproduce the report body. To read the passages, you need the original files. [Review what a report reveals](/docs/limits-and-threat-model#privacy-limits-of-catalogues-and-reports) before sharing it.
4. **Register a file if you need a signed record.** A [registration](/docs/evidence-and-provenance) names exact bytes. You can compare files without signing anything.

The [Shelf guide](/docs/embedding-and-shelf) explains how to verify a record and share a card.

## The ideas in plain words

See [Shelf terms](#shelf-terms) for signing keys, `keyid`, bundles and UTC.

- **Fingerprint:** a set of short codes worked out from small runs of words or code in a file. Passages that match give the same codes, so they can be compared without sharing the text.
- **Catalogue:** the private file that stores your fingerprints and where they came from. It holds none of your text, but keep it private: anyone who has it can test guesses against it.
- **Report:** the result of comparing two catalogues. It lists where they match and gives a plain outcome, such as `match` or `no-match`.
- **Registration record:** a signed statement that names the exact bytes of a file. It shows which key signed. On its own, it does not show who made the work or when.
- **Profile:** the rules for one kind of work, such as Python code or plain text. See [Profiles](/docs/profiles).

Traceweave keeps three questions apart, and answers each one on its own ([README.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/README.md)):

1. **Exact identity:** which exact file does a record describe?
2. **Observed similarity:** does another file contain runs of words or code that match your work?
3. **Verification and review:** what signatures, timestamps or other records support a person's review?

Keeping these questions separate is the central rule of [spec/core.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/core.md). A valid signature shows that a key signed some exact bytes. It does not show how two works relate or who made them.

Technical details follow.

## Fingerprints versus embedded marks

An embedded mark is a hidden signal added to a work before it is shared, such as a watermark. Traceweave does not use them as evidence. It treats extracted fingerprints, embedded marks, and provenance records (signed records about a file) as three separate mechanisms ([docs/use-cases.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/docs/use-cases.md)):

| Mechanism | Modifies original content? | What it produces | Status today |
| --- | --- | --- | --- |
| **Extracted fingerprint** | No | Winnowed token k-gram hashes with byte spans, stored in a private catalogue | Compare Go, Rust, TypeScript, Python or plain text in [Shelf](https://shelf.traceweave.org). See [Profiles](/docs/profiles) for file extensions and release status. |
| **Embedded mark** | Yes (before distribution) | Deliberately inserted state or payload recovered later from a candidate artifact | Not used. Marks tested in source code and Unicode marks in prose did not survive cheap normalization, and image watermarks could be copied onto other images without the key ([Research & experiments](/docs/research)) |
| **Provenance record** | No (separate envelope or metadata) | Salted commitment to exact catalogue bytes, optional in-toto/DSSE signature, registration record with optional time evidence, and separate trust/time checks | Specified ([spec/registration-record.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/registration-record.md)) and implemented offline-first in both implementations; register and verify records in [Traceweave Shelf](https://shelf.traceweave.org) |

An embedded mark and an extracted fingerprint are never interchangeable, and their outputs are never multiplied together as if they were independent statistical evidence ([research/lanes/08-evidence-review.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/research/lanes/08-evidence-review.md)).

## Catalogues

A catalogue is the private store of your fingerprints. In technical terms, a **catalogue** (`traceweave-catalogue-draft-2`) stores the extracted fingerprints of one or more reference or candidate artifacts, bound to one exact extraction configuration ([spec/catalogue-report.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/catalogue-report.md)).

- **No source text is stored:** a catalogue omits source code, token text, token lists, normalized values, non-selected k-grams, window selections, timestamps, identities, licence data, and signatures.
- **Every examined artifact gets an entry:** including `ok`, `insufficient-tokens`, and `error` entries.
- **Private by default:** even without source text, the hashes are unkeyed 64-bit truncations of SHA-256. Anyone holding a catalogue can test guessed code snippets against it, confirm an exact file via its SHA-256 digest, or infer file structure from spans ([spec/catalogue-report.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/catalogue-report.md)). Catalogues must be handled like source code and kept outside source trees by default.

## Reports and outcomes

The comparison step reads catalogues and settings. It produces a report (`traceweave-report-draft-2`) with two parts defined in the [report specification](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/catalogue-report.md).

- **`body`:** canonical JSON (RFC 8785 / JCS with sorted keys, no whitespace, no trailing newline). Two runs or two conforming implementations must produce identical bytes and an identical `bodySha256`.
- **`provenance`:** non-deterministic run metadata (implementation name, version, commit, `specCommit`, `bodySha256`, `comparisonConfigSha256`, optional claimed `generatedAt`), excluded from body-byte equality.

Every report, pair, and channel mode resolves to a closed outcome vocabulary:

| Level | Outcome class | Codes | Meaning |
| --- | --- | --- | --- |
| Report | `rejected` | `unsupported-comparison-config`, `suppression-catalogue-mismatch`, `malformed-catalogue`, `unsupported-catalogue`, `unsupported-profile`, `profile-mismatch`, `config-mismatch`, `mode-mismatch` | Input or configuration failed validation; no comparison ran |
| Pair | `not-compared` | `reference-extraction-error`, `candidate-extraction-error`, `insufficient-tokens` | At least one artifact could not be fingerprinted or had fewer than `k` tokens |
| Mode | `match` | `match` | At least one non-ambiguous reportable region reached `minRegionDistinctHashes` distinct non-common hashes |
| Mode | `abstain` | `seed-limit-exceeded`, `ambiguous` | Either total seeds exceeded `maxSeedsPerMode`, or every reportable region overlapped another reportable region on a reference or candidate position |
| Mode | `no-match` | `no-shared-fingerprints`, `below-minimum-evidence`, `common-only` | Insufficient matching evidence under the active parameters — never evidence that reuse did not happen |

### Containment versus whole-file similarity

Traceweave reports two different numbers: how much of one file appears in the other, and how alike the two files are overall. Technically, it always reports directional fragment containment and whole-file Jaccard similarity as **separate unreduced integer fractions** ([spec/catalogue-report.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/catalogue-report.md)):

- `containment.referenceInCandidate`: shared distinct hashes divided by reference distinct hashes (`|H_R ∩ H_C| / |H_R|`).
- `containment.candidateInReference`: shared distinct hashes divided by candidate distinct hashes (`|H_R ∩ H_C| / |H_C|`).
- `similarity.jaccard`: shared distinct hashes divided by the union (`|H_R ∩ H_C| / |H_R ∪ H_C|`).

Separating these prevents a copied function embedded inside a much larger host file from disappearing behind a large whole-file denominator. For example, in `go-function-in-host`, `referenceInCandidate` is `14/14` while `jaccard` is `14/39` ([test-vectors/matching/example-report.json](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/test-vectors/matching/example-report.json)). Fractions are raw counts and are never reduced or converted into probabilities.

## Provenance and review packets

A report says only what matched. Anything about who made a work, signatures or licences lives in separate records. Technically, comparison reports record matching observations only; fields for ownership, signatures, trust, ranking, or context notes stay out of the report schema ([spec/catalogue-report.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/catalogue-report.md)). Instead:

- **Exact-byte commitments** (`sha256-salted-catalogue-v1`) bind a public record to private catalogue bytes using a 32-byte random nonce without disclosing the catalogue until opened ([spec/core.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/core.md)).
- **Attestations** use a restricted in-toto Statement v1 / DSSE envelope adapter to authenticate exact payload bytes; signature validity, signer trust, subject digest, and timestamp verification are reported independently ([spec/attestations.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/attestations.md)).
- **Origin review packets** live in a separate record referencing a report's `bodySha256` and a region key `(reference id, candidate id, mode, first seed p, first seed q)`.
- **Shelf cards & `tw1-` references**: [Traceweave Shelf](https://shelf.traceweave.org), a browser tool, registers files as signed records, checks a supplied registration record's signature and local key trust, and exports cards and text references to display a record on static sites, Markdown, CMSes, frameworks, and print. A card displays a claim; it is not a verification — see [Embedding & Shelf compatibility checklist](/docs/embedding-and-shelf).

## Glossary

For keys, bundles, UTC and draft 5, see [Shelf terms](#shelf-terms).

| Term | Definition |
| --- | --- |
| **Artifact** | An exact byte sequence identified by its SHA-256 digest and byte length ([spec/core.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/core.md)). |
| **Channel** | A profile-declared token view over an artifact. Go, Rust, TypeScript and Python declare `["exact", "normalized"]`; plain text declares `["exact", "folded", "skeleton"]` ([spec/catalogue-report.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/catalogue-report.md)). |
| **Profile** | A versioned extraction specification (`id`, `version`, `configSha256`) that fixes exact lexing, character tables, channels, and error rules ([spec/extraction.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/extraction.md)). |
| **k-gram** | A contiguous sequence of `k` tokens in one channel stream, hashed with length-prefixed framing via SHA-256 truncated to its first 8 bytes as an unsigned 64-bit big-endian integer ([spec/extraction.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/extraction.md)). |
| **Winnowing** | Local fingerprint selection over sliding windows of `w` consecutive k-gram hashes, choosing the minimum hash and taking the rightmost position on ties ([spec/extraction.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/extraction.md)). |
| **Span** | A half-open UTF-8 byte interval `[start, end)` into the original input bytes. Spans never split a UTF-8 sequence and are never widened beyond matched k-grams ([spec/extraction.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/extraction.md)). |
| **Seed** | A pair of fingerprint positions `(p, q)` where reference position `p` and candidate position `q` share the same hash. Its diagonal is `q − p` ([spec/catalogue-report.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/catalogue-report.md)). |
| **Region** | A maximal run of seeds on one diagonal whose consecutive reference positions satisfy `p_next − p ≤ mergeGap` ([spec/catalogue-report.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/catalogue-report.md)). |
| **Suppression catalogue** | An explicit boilerplate catalogue bound by its SHA-256 in the comparison configuration. Any hash appearing in an `ok` entry of that catalogue is marked common and excluded from minimum-evidence counts ([spec/catalogue-report.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/catalogue-report.md)). |
| **Commitment** | `SHA256(D || R || L || C)` over domain tag `D`, 32-byte private nonce `R`, 64-bit big-endian length `L`, and exact catalogue bytes `C` ([spec/core.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/core.md)). |

### Shelf terms

- **Signing key.** Shelf signs the record in your browser with a private key. Anyone with the matching public key can check the signature. Shelf trusts your own signing keys automatically. You choose which other keys to trust.
- **Key ID and SHA-256.** When Shelf creates a key, it calculates a 64-character code (SHA-256) from the public key. The first 16 characters form a short label called `keyid`. Different keys can share a label. Shelf uses the full code for trust settings.
- **Registration bundle.** This file contains the signed statement, its signature and the public key. To check the work against the record, you also need the exact bytes of the file or text. Keep your Shelf backup private. It can contain unencrypted private keys and saved text.
- **UTC.** Shelf uses Coordinated Universal Time (UTC) for the optional “When you made it” field. A date alone means midnight UTC at the start of that day. Add a time and Shelf converts it from your device’s time zone to UTC. Leave both fields blank to make no claim. Shelf cannot verify this date.
- **Draft 5.** This is the version of the [registration format](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/registration-record.md) Shelf writes.
