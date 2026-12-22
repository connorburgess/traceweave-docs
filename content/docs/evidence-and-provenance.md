---
title: Evidence and provenance
description: What a Traceweave comparison report is, private catalogue commitments, signing interoperability status, and C2PA 2.5 mapping status.
section: Specification
status: Experimental draft
---

Use a [comparison report](/docs/how-it-works#worked-comparison-example-go-function-in-host) to locate shared passages. Use a [signed registration](/docs/embedding-and-shelf#what-you-can-do-with-shelf) to check which key signed a statement about an exact file.

The [core specification](https://github.com/connorburgess/traceweave-spec/blob/main/spec/core.md) keeps the two checks separate. A valid [signature](https://github.com/connorburgess/traceweave-spec/blob/main/spec/attestations.md) cannot establish that one file was copied from another.

## What a comparison report is (and is not)

A report (`traceweave-report-draft-2`) is an inspectable record of a catalogue-only comparison ([spec/catalogue-report.md](https://github.com/connorburgess/traceweave-spec/blob/main/spec/catalogue-report.md)):

- **Deterministic body:** binds the SHA-256 digests of the reference catalogue, candidate catalogue, comparison configuration, and optional suppression catalogue (`inputs`), plus per-pair outcomes, matched regions with UTF-8 byte spans, distinct-hash counts, and unreduced containment and Jaccard fractions.
- **Separate provenance block:** records `bodySha256`, `comparisonConfigSha256`, `implementation` (`name`, `version`, `commit`), `specCommit`, and optional `generatedAt` (explicitly a claimed time, not a trusted timestamp).
- **Schema scope:** comparison reports carry matching observations only (`additionalProperties: false`). Fields for attribution, ranking, scores, signatures, or context notes are rejected by schema validation ([test-vectors/matching/README.md](https://github.com/connorburgess/traceweave-spec/blob/main/test-vectors/matching/README.md)).

### Independent verification checks

An implementation handling signed evidence reports six checks independently rather than collapsing them into a single status badge ([docs/implementation-patterns.md](https://github.com/connorburgess/traceweave-spec/blob/main/docs/implementation-patterns.md)):

1. **Exact subject digest** (does the candidate match the exact SHA-256 subject?)
2. **Signature validity** (does the cryptographic signature verify over the exact PAE bytes?)
3. **Signer trust** (is that key accepted by the verifier's local trust policy?)
4. **Timestamp verification** (if an RFC 3161 token is present, does it verify independently?)
5. **Fingerprint or mark comparison** (what candidate spans or bit agreements were observed?)
6. **Origin and context review** (handled outside the detector in a separate review packet)

A soft fingerprint match does not satisfy a failed exact subject digest, a valid signature from an untrusted key does not satisfy trust, and signing bytes authenticates the signer rather than establishing original authorship ([spec/attestations.md](https://github.com/connorburgess/traceweave-spec/blob/main/spec/attestations.md)).

## Private catalogue commitment

To preserve a record of a reference catalogue without publishing its contents, [spec/core.md](https://github.com/connorburgess/traceweave-spec/blob/main/spec/core.md) defines a salted exact-byte commitment (`sha256-salted-catalogue-v1`):

```text
D = UTF8("Traceweave-Catalogue-v0.1") || 0x00
R = 32-byte OS cryptographic random nonce (kept private with the opening)
L = uint64_be(len(C))
C = exact private catalogue byte sequence

commitment = SHA256(D || R || L || C)   (64 lowercase hex characters)
```

- **Opening is all-or-nothing:** opening discloses the entire catalogue `C` and nonce `R`. Selective disclosure is not specified in this draft.
- **Exact bytes matter:** re-serializing a catalogue changes its bytes and normally breaks the commitment.
- **Commitment/disclosure review (`M4.6`, met):** commitment and disclosure design reviewed in [docs/reviews/commitment-disclosure-review.md](https://github.com/connorburgess/traceweave-spec/blob/main/docs/reviews/commitment-disclosure-review.md); `CD-B2` (catalogue opening-nonce validation) and `CD-B1`/`CD-A1`–`CD-A5` were addressed across normative `spec/` and `test-vectors/` and confirmed in [promotion-m4-py-review.md](https://github.com/connorburgess/traceweave-spec/blob/main/research/reviews/promotion-m4-py-review.md).
- **What is verified today:** independent Go (`crypto/sha256`), Rust (`sha2 0.10.9`), and Python implementations all reproduce the synthetic commitment vector `f4df04ab00454b3a4b1bc25d80009a8a3e82f9d5d4f4eeed08c6cbbd9891c4a9` in [test-vectors/commitment.json](https://github.com/connorburgess/traceweave-spec/blob/main/test-vectors/commitment.json) and reject altered openings or invalid nonce lengths across 50 native outcomes (gate [M4.2](https://github.com/connorburgess/traceweave-spec/blob/main/ROADMAP.md), **met**; [research/lanes/signing-policy-results.md](https://github.com/connorburgess/traceweave-spec/blob/main/research/lanes/signing-policy-results.md)).

## Signing and DSSE / in-toto status

Traceweave specifies a restricted in-toto Statement v1 adapter (`_type: https://in-toto.io/Statement/v1`, single SHA-256 subject) wrapped in a DSSE envelope (`payloadType: application/vnd.in-toto+json`) signed over upstream Pre-Authentication Encoding (PAE) bytes ([spec/attestations.md](https://github.com/connorburgess/traceweave-spec/blob/main/spec/attestations.md)):

```text
PAE(type, body) = "DSSEv1" + SP + LEN(type) + SP + type + SP + LEN(body) + SP + body
```

**Current status: all 6/6 M4 gates (`M4.1`–`M4.6`) are met — normative specifications (`spec/registration-record.md`, `spec/trust-policy.md`, `docs/decisions/timestamp-adapter-decision.md`, `test-vectors/registration/`, `test-vectors/intoto-adapter/`) are promoted and verified in both independent Rust and Go CLIs (`traceweave` `main` @ `5b9a881`, pinned to published spec `9cf78ee`, `356/356` vendored files, 0 divergences, 0 external dependencies; no public release or hosted service yet).**

| Gate | Status | Evidence / remaining work |
| --- | --- | --- |
| **M4.1** Go/Rust DSSE interop | **Met** | [66/66 outcomes](https://github.com/connorburgess/traceweave-spec/blob/main/research/lanes/signing-interop-results.md) passed on the synthetic 762-byte statement with network access denied. The test covered 16 checks per Go and Rust producer/consumer pair across four pairings, plus two unpaired checks. The test pinned `go-securesystemslib v0.11.1`, `wsc-dsse 0.12.1` and `ed25519-compact 2.3.0`. |
| **M4.2** Go/Rust commitments | **Met** | The [follow-up study](https://github.com/connorburgess/traceweave-spec/blob/main/research/lanes/signing-policy-results.md) passed all 126 checks, including 50 native commitment checks, 72 shared-policy checks and four reference framing checks. |
| **M4.3** Negative crypto vectors | **Met** | Promoted to [test-vectors/registration/](https://github.com/connorburgess/traceweave-spec/blob/main/test-vectors/registration/README.md) (when promoted: 86 positive, 147 negative covering 57/57 codes, 46 wrong-implementation self-tests; the set has grown since) and [test-vectors/intoto-adapter/](https://github.com/connorburgess/traceweave-spec/blob/main/test-vectors/intoto-adapter/README.md) (4 accept, 26 reject covering 17/17 codes), wired into `tools/validate.py`, confirmed in [promotion-m4-py-review.md](https://github.com/connorburgess/traceweave-spec/blob/main/research/reviews/promotion-m4-py-review.md) |
| **M4.4** Two strict parsers | **Met** | `traceweave` `main` @ `5b9a881` pinned to published spec `9cf78ee` (`356/356` vendored files verified by `scripts/check-spec-pin --strict`), independent Rust + Go offline-first `traceweave-registration-draft-5` + §4.7 `claims.aiUse` + §9.1 `tw1-`, passing 86/86 positive and 147/147 negative promoted `test-vectors/registration/` fixtures + cross-CLI interop + `tw1-` + fuzz + WASM parity with 0 divergences and 0 new external dependencies; confirmed by non-author spot-check |
| **M4.5** in-toto adapter & trust policy | **Met** | [spec/trust-policy.md](https://github.com/connorburgess/traceweave-spec/blob/main/spec/trust-policy.md), 4 accept / 26 reject in-toto adapter fixtures wired into `tools/validate.py` ([test-vectors/intoto-adapter/README.md](https://github.com/connorburgess/traceweave-spec/blob/main/test-vectors/intoto-adapter/README.md)), [docs/decisions/timestamp-adapter-decision.md](https://github.com/connorburgess/traceweave-spec/blob/main/docs/decisions/timestamp-adapter-decision.md), non-author review [m4-5-intoto-review.md](https://github.com/connorburgess/traceweave-spec/blob/main/research/reviews/m4-5-intoto-review.md) @ `51033c9` |
| **M4.6** Commitment design review | **Met** | [docs/reviews/commitment-disclosure-review.md](https://github.com/connorburgess/traceweave-spec/blob/main/docs/reviews/commitment-disclosure-review.md) (`CD-B2` resolved; `CD-B1` and `CD-A1`–`CD-A5` addressed across normative `spec/` and `test-vectors/`, confirmed in [promotion-m4-py-review.md](https://github.com/connorburgess/traceweave-spec/blob/main/research/reviews/promotion-m4-py-review.md)) |

The [roadmap](https://github.com/connorburgess/traceweave-spec/blob/main/ROADMAP.md) records all six signing and verification checks as met. This does not make the draft a public software release. A registration can be verified offline without a public log. [Time evidence](https://github.com/connorburgess/traceweave-spec/blob/main/spec/registration-record.md) is optional and checked separately from the signature.

## Registration record specification (`draft-5`) and time evidence

Following the `e-img-m-2` finding that image watermarks act as a finding aid rather than evidence of origin, [spec/registration-record.md](https://github.com/connorburgess/traceweave-spec/blob/main/spec/registration-record.md) (`draft-5`, promoted from `research/drafts/`, with **§4.7** self-declared AI-use claim and **§9.1** frozen `tw1-` text reference; confirmed by non-author reviews in [registration-record-draft-2-review.md](https://github.com/connorburgess/traceweave-spec/blob/main/research/reviews/registration-record-draft-2-review.md) and [promotion-m4-py-review.md](https://github.com/connorburgess/traceweave-spec/blob/main/research/reviews/promotion-m4-py-review.md) after earlier [registration-record-review.md](https://github.com/connorburgess/traceweave-spec/blob/main/research/reviews/registration-record-review.md)) and [research/lanes/13-timestamp-evidence-review.md](https://github.com/connorburgess/traceweave-spec/blob/main/research/lanes/13-timestamp-evidence-review.md) specify how a signed, timestamped registration record establishes an upper time bound without disclosing private content.

- **Structure:** a signed in-toto Statement v1 (`traceweave-registration-draft-5`) wrapped in a DSSE envelope with a fresh 32-byte OS random nonce, exact subject digests (1–64 subjects), a salted possession digest (`sha256-salted-possession-v1`), an optional salted catalogue commitment (`sha256-salted-catalogue-v1`), and separate time evidences countersigning **one** DSSE signature under **one** trust anchor.
- **Recommended first time sources (timestamp evidence review):** **two unrelated RFC 3161 time-stamping authorities plus OpenTimestamps (Bitcoin)** — three independent trust anchors with quorum `q = 2`, so retroactive loss of one TSA still leaves quorum. `draft-5` specifies RFC 5280 path validation at `genTime` (cross-checked against `openssl ts -verify`), pinned OpenTimestamps checkpoint headers with `minConfirmations`, and a terminating two-pass key-event procedure (retire, rotate, or compromise) verified, when promoted, against 86 positive, 147 negative, and 46 wrong-implementation fixtures in [test-vectors/registration/](https://github.com/connorburgess/traceweave-spec/blob/main/test-vectors/registration/README.md).
- **Optional self-declared AI-use claim (§4.7, owner decision 2026-11-24):** optional `claims.aiUse` (`generated`, `modified`, or `no-generative-ai`, plus an optional constrained tool token with anti-origin-claim checks and quoted rendering frame), signed at registration, mapped to the EU Code of Practice Annex 1 and IPTC Digital Source Type (with no IPTC term for `no-generative-ai`), never checked by Traceweave, and never affecting trust, time, key-event, digest, or possession outcomes. When absent, verification results explicitly report `declaredAiUse: {"status": "not-declared"}`.
- **Frozen text reference (§9.1, normative 2026-11-24):** `tw1-` followed by 26 upper-case Crockford base32 characters encoding the first 130 bits of `statementSha256` plus 1 Luhn mod 32 check character, for pasted text that cannot carry metadata; carries no content and no identity.
- **Separate verification outputs & agent skills (`SK.3` design only; `SK.4` met for local loopback with one client; `SK.5` open):** a verifier reports digest/possession checks, per-signature validity and signer trust, key events, each time evidence, and per-signature earliest and quorum `notAfter` bounds (no single combined verdict), and the [reviewed local-first supplement](https://github.com/connorburgess/traceweave-spec/blob/main/research/drafts/agent-registration-local-first.md) proposes creation-time registration and verification semantics. The [SK.3 closure](https://github.com/connorburgess/traceweave-spec/blob/main/research/reviews/sk3-design-gate-closure-4fa00c7.md) accepts design only: initial outbound contact is held, with content-derived outbound requests limited to signature digests and metadata exposure explicit. [I2/I3 are fixed only for the bounded offline fixture checker](https://github.com/connorburgess/traceweave-spec/blob/main/research/reviews/agent-registration-checker-i2-i3-dispositions.md), and C1 is clarified; I1 (notice-count wording) was corrected on 2026-11-30 and I4 (witness-version alignment) on 2026-12-22. This does not establish native/client/hosting or full privacy conformance. [Local loopback interoperability with one client](https://github.com/connorburgess/traceweave-spec/blob/main/research/reviews/sk4-interop-gate-closure-20261222.md) is accepted (`SK.4`); no hosting is accepted. `SK.5`, key/identity/policy defaults and namespace publication remain undecided.
- **Status and scope:** promoted to normative [spec/registration-record.md](https://github.com/connorburgess/traceweave-spec/blob/main/spec/registration-record.md) with **all 6/6 M4 gates (`M4.1`–`M4.6`) met** and implemented offline-first in both independent Rust and Go CLIs (`a6066d3`, re-vendored against `9cf78ee` at `5b9a881`, `356/356` files, 0 divergences, 0 new external dependencies); **no external time-stamping service, calendar, log, or witness has been contacted** (contacting external TSAs awaits an owner decision). A registration shows exact bytes existed under a signing key no later than time `T` — first to register is not first to create. See [Embedding & Shelf compatibility checklist](/docs/embedding-and-shelf) for where Shelf cards and `tw1-` references can be embedded across platforms and content types.

## C2PA 2.5 mapping status

> [!NOTE]
> **Status:** `C2PA.3` (no-compatibility-claim check) is **met** (2026-11-25). The C2PA 2.5 mapping in [research/drafts/c2pa-mapping.md](https://github.com/connorburgess/traceweave-spec/blob/main/research/drafts/c2pa-mapping.md) (`org.traceweave.*` namespace, including §1.8 `org.traceweave.registration-link` linking a sidecar manifest to an M4 `tw1-` + `statementSha256` registration) is audited and reviewed ([media-c2pa-av-review.md](https://github.com/connorburgess/traceweave-spec/blob/main/research/reviews/media-c2pa-av-review.md)), and the owner chose C2PA 2.5 on 2026-12-12 (`C2PA.1` stays open until the chosen tool's support for 2.5 is confirmed). No C2PA compatibility is claimed, the chosen tool's source (`c2pa-rs` 0.92.2) has been downloaded but not built or run, and no fixture has been serialized to CBOR or JUMBF or signed (`C2PA.2` open).

The draft maps Traceweave records against C2PA Technical Specification 2.5 and the Soft Binding API 2.5, with **7 positive JSON fixtures** (`f1`–`f7`, including `f7` sidecar `org.traceweave.registration-link`) and **22 negative fixtures** checked by `tools/validate.py` via `check_fixtures.py` ([research/drafts/c2pa-fixtures/README.md](https://github.com/connorburgess/traceweave-spec/blob/main/research/drafts/c2pa-fixtures/README.md)). Key findings:

- **Fundamental semantic gap:** C2PA soft bindings ask *"which manifest belongs to this single asset?"* and return a manifest ID (optionally with an uncalibrated 0–100 `similarityScore`). Traceweave asks *"how much of catalogue B overlaps catalogue A under a fixed configuration?"* and returns closed outcomes, minimum-evidence regions, and raw-count fractions without a score field.
- **Soft-binding registry limits:** Traceweave cannot reuse the third-party PDQ entry (`com.originalpictures.pdq.1`, id 74) because it encodes a different implementation and threshold. Its current 64-bit ISCC Image-Code output does not satisfy draft IEP-0020's requirements for `io.iscc.v0` (256-bit units plus Data-Code and Instance-Code). No registered soft-binding algorithm exists for Traceweave's token-winnowing profiles. TrustMark variants `Q/C/P/F` are registered (`com.adobe.trustmark.*`), though registration is not evaluation.
- **Hard-binding mismatch:** Traceweave's `sha256` hashes exact compared bytes. A C2PA hard binding matches it only for a sidecar or remote manifest using `c2pa.hash.data` with no exclusions; embedded manifests, box hashes (`c2pa.hash.boxes`), structured text comment blocks, and NFC-normalized unstructured text differ in byte set or offsets.
- **Recommended report transport:** keep Traceweave comparison reports in a **separate in-toto/DSSE statement** (option B), optionally referenced from a C2PA manifest via `c2pa.external-reference` (option C), rather than embedding private multi-file comparison reports inside a public single-asset C2PA manifest (option A).
- **Round-trip lossiness:** round-tripping an image catalogue entry through C2PA (`f5`) retains only 2 of 20 leaf fields (the PDQ hash and, in the sidecar case only, the artifact digest); profile metadata, quality scores, thresholds, and abstentions are lossy or unmapped.
