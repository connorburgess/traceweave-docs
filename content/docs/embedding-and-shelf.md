---
title: Embedding & Shelf compatibility checklist
description: How to share released Shelf cards and text citations, verify a registration bundle separately, and distinguish signing from external time evidence.
section: Specification
status: Interactive prototype (shelf.traceweave.org live · traceweave-registration-draft-5)
---

This checklist summarizes where a **Traceweave Shelf** card or `tw1-` text reference can be embedded today, how each platform behaves with and without JavaScript, and which content types work for signed registration, reuse fingerprinting, and finding-aid marks.

> [!NOTE]
> **Prototype status:** [**Traceweave Shelf**](https://shelf.traceweave.org) is live as an interactive prototype. The underlying registration specification (`traceweave-registration-draft-5`, with §4.7 optional self-declared AI use and §9.1 frozen `tw1-` text reference) is promoted to normative [spec/registration-record.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/registration-record.md) with **all 6/6 M4 gates (`M4.1`–`M4.6`) met** (`traceweave` `main` @ `5b9a881`, pinned to published spec `9cf78ee`, `356/356` vendored files, 0 divergences, 0 external dependencies across Rust and Go CLIs), and the pure-Rust WebAssembly engine (`crates/tw-wasm`, `WEB.0`–`WEB.2` met at `51f29d7`, 0 WASM imports, 0 network calls) runs byte-identical verification offline in the browser. The live Shelf site does not imply a hosted signing, witness, or external time-stamping service; those remain subject to separate owner decisions.

## Browser comparison and testing tabs

[Open Shelf](https://shelf.traceweave.org) and select Fingerprint, Catalogue comparison, Replay report or Testing page (published source `65a42206a69f69f66966da8b10ed2456aeae5baa`). Replay report recomputes comparison bodies; it does not authenticate original content or replace registration verification. The [bounded WEB.3 closure](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/research/reviews/web3-bounded-gate-closure-99a1a8b.md) covers accepted fixed fixtures, with physical-device, privacy and WEB.6 limits retained.

The [Testing page source notes](https://github.com/connorburgess/traceweave-shelf/blob/c0c34cc407e39b80b293ccec6e255db0207acd4a/docs/testing-page.md) describe six scoped Go lexical operations, six synthetic demonstrations with three both-mode misses, and two distinct controls. These are bounded examples, not general Go transformations or preserved-behavior promises. [WEB.4 is bounded met](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/research/reviews/web4-bounded-gate-closure-c0c34cc.md) at published spec `84e30dc`; its finite/shared-ancestry and synthetic DOM/CDP checks do not establish physical-device, privacy, accessibility or performance acceptance; [WEB.5 source mapping](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/research/reviews/web5-retention-a2a7c9f-review.md) is accepted only for the browser-tool page at Shelf `4e092c8`; WEB.6 remains planned. This does not certify every sentence on the documentation/marketing domains or runtime privacy, accessibility or performance. This does not announce public native signing tooling or hosted signing/time services. Shelf now qualifies its local-registration notice: “Registration processes your selected files locally; downloads and backups are separate copies.” This describes selected-file processing and separate exports, not every browser circumstance.

## Registration labels and verification guidance

The [published registration guide at `65a42206a69f69f66966da8b10ed2456aeae5baa`](https://github.com/connorburgess/traceweave-shelf/blob/65a42206a69f69f66966da8b10ed2456aeae5baa/docs/registration-clarity.md) distinguishes the original filename, editable local display title and exact signed subject label. The label accepts 1–64 lowercase ASCII letters, digits, dots, underscores or hyphens, beginning with a letter or digit. Shelf offers an editable valid suggestion when a filename does not fit; the suggestion does not change the original bytes or filename and is not an identity claim. Manually edited labels are checked exactly as entered, with recoverable inline errors rather than silent submission-time normalization. Pending signing holds the reviewed selection and fields stable, including late picker/drop callbacks; after success or failure, replacement and a fresh explicit submission are available.

Verification explanations separate accepted format, signature validity, local key trust, optional original-byte checking and external time evidence. A valid signature is not authenticated author identity or proof of creation time. Required limitation notices remain unchanged, with structured outcomes under Technical details and raw outcomes. A wrong optional original can be refused as `subject-mismatch`, with guidance to choose the exact original or clear the optional file; no partial success is invented. The current signed schema has no author field, and neither the display title nor subject/key label supplies one.

These are bounded reviewed UI changes with provider/static publication evidence, not broad runtime, privacy, accessibility or performance certification or renewed historical WEB.5 mapping acceptance. Batch B Stop/receipt behavior remains separate and unimplemented; WEB.6 remains open and M3 held.

## Published Batch A update

Shelf published source `5a9d1688468dfa24a10045aa09f611694f813b20` includes the reviewed Batch A update for Fingerprint, Catalogue comparison and Replay report (F/C/V). Production READY/source/alias association and static asset retrieval were verified on 2026-11-27. Those observations do not re-test runtime behavior or independently reproduce the build. The [pinned release note](https://github.com/connorburgess/traceweave-shelf/blob/5a9d1688468dfa24a10045aa09f611694f813b20/docs/web6-batch-a.md) records these implementation changes:

- Generated Fingerprint catalogues and loaded replay bodies/reports tighten from 8 MiB to 4 MiB. Derived Compare catalogues are bounded at 4 MiB; no prior 8 MiB derived-Compare limit is implied. Combined input/request admission remains 8 MiB, separate from the 8 MiB generated Compare/Replay body export cap. Exact configuration bytes, UTF-8 source identifiers once each, and numeric source framing count toward combined admission: `4+sum(8+UTF8(ID)+sourceBytes)`. Passing individual caps does not imply the combined request fits. Output caps apply after construction and do not bound peak memory.
- Current completed results remain downloadable until a changed selection, new Start, navigation or unmount invalidates their download authority. Already downloaded copies remain unchanged. This concerns F/C/V result lifetime, not a whole-Shelf or cross-tab lock, and does not establish that Cancel stopped an active synchronous engine call.
- Optional bounded local observation has a null default. It adds no telemetry, persistence or observation-download interface; incomplete samples remain incomplete. Observation and implementation caps do not establish privacy, offline reload, accessibility, performance, memory capacity or WEB.6 certification.

The recorded WEB.3/WEB.4/WEB.5 acceptance remains tied to its historical source and evidence pins; the WEB.5 mapping at `4e092c8` does not automatically certify this release's new UI. Gate counts are unchanged. WEB.6 remains open and M3 held. Registration Batch B is separate and remains unapproved; this update adds no registration, signing, consent, trust or storage behavior.

## Where you can embed Traceweave Shelf cards

Every Traceweave registration is a static, self-contained bundle (`traceweave-registration-bundle-draft-5`) plus a short deterministic text reference (`tw1-` + 27 Crockford base32 characters, [spec/registration-record.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/registration-record.md) §9.1). Embedding needs no central database and no server-side API.

The [released exporter at Shelf `65a4220`](https://github.com/connorburgess/traceweave-shelf/blob/65a42206a69f69f66966da8b10ed2456aeae5baa/src/lib/embed.ts) produces a static HTML card or a plain-text citation. Both display a record claim and `tw1-` reference; neither performs verification. The HTML export has no verifier script, automatic bundle link or QR code. Share the registration bundle separately if readers need to verify it.

| Platform / medium | Released export to use | What the reader can check |
| --- | --- | --- |
| **Plain HTML & static sites** | Static HTML card where the page accepts HTML | Read the displayed claim and reference without JavaScript; verify the separately supplied bundle in Shelf or a compatible local verifier |
| **Markdown, GitHub READMEs & docs** | Plain-text citation pasted into the document | Read the reference and digest; supply a separate bundle link if you choose to publish the bundle |
| **Blogs & CMSes** (Galley, Ghost, WordPress, Substack, Beehiiv) | Static HTML where custom HTML is retained; plain-text citation otherwise | Check the platform's rendered output before publishing; support depends on its HTML sanitization and editor settings |
| **Web frameworks** (Next.js, Astro, static exports) | Static HTML card adapted to the framework's markup rules, or plain text | Read the claim; the export adds no live verification behavior |
| **Physical, gallery & print** | Plain-text citation and `tw1-` reference | Obtain the bundle separately for verification; the released exporter does not generate a print QR tag |

### Static display and separate verification

The exported card says **“Not a verification”**. A reader can open a supplied registration bundle in Shelf's Verify tab to check its signature and local key-trust policy, and optionally supply the original file to check its exact bytes. A reference or printed card alone does not supply the bundle or establish a verification result.

The optional “Check provenance” widget, live “Checked just now” state and QR/platform templates belonged to an earlier local embedder prototype. Their release and integration are not confirmed by the published Shelf evidence cited here; they are not installation steps for the released exporter.

## Content types checklist

Traceweave separates **signed registration** (which operates on raw file bytes of any kind; an external time bound requires separately verified time evidence), **reuse fingerprinting** (which uses a medium-specific profile), and **embedded marks** (finding aid only). See [Profiles](/docs/profiles) and [Evidence & provenance](/docs/evidence-and-provenance) for full technical details.

| Content type | Signed registration (M4; time proof conditional) | Reuse fingerprinting profile | Embedded marks (finding aid only) |
| --- | --- | --- | --- |
| **Source code — Go & Rust** | **Yes** (any file bytes) | **Implemented in Rust & Go** (`go-tokens`, `rust2024-tokens`; all M1/M2 core gates met; M3 eval not yet run) | **Not supported** — syntax carriers reset 55/55 under cheap normalization ([SYN.1–SYN.5](/docs/research/synthetic-carriers), [Code watermarking review](/docs/research/lane-06-code-carriers)) |
| **Source code — TypeScript / JS** | **Yes** (any file bytes) | **Implemented in Rust & Go** (`ts-tokens`, `TS.3` met at `8011b6d`; `tsx-tokens` deferred) | **Not supported** (erased by normalization) |
| **Source code — Python** | **Yes** (any file bytes) | **Implemented in Rust & Go** (`py-tokens`, `PY.1`–`PY.3` met: promoted to [profiles/python.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/profiles/python.md), 0 divergences at `b5d981c`; `PY.4` open) | **Not supported** (erased by normalization) |
| **Essays & plain text** | **Yes** (any file bytes) | **Implemented in Rust & Go** (`text-plain`, `TXT.3` & `TXT.7` met; Stage-1 prose eval `TXT.4`/`e-txt-1` closed as `negative-result` on repeated-structure prose; `text-markdown` draft) | **Not supported** (`TXT.8` `negative-result` for Unicode carriers) — Unicode homoglyph & zero-width marks are erased by canonical folding ([Text profile evidence](/docs/research/lane-09-text-profile), [txt8-unicode-mark-review.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/research/reviews/txt8-unicode-mark-review.md)) |
| **Still images** | **Yes** (any file bytes) | **Synthetic contract checked** (PDQ + ISCC in `e-img-f-2`, `IMGF.2`–`IMGF.4` met; C++ & real-image checks open; [Image fingerprint run](/docs/research/image-fingerprint-study)) | **Finding aid only** — PixelSeal & TrustMark-Q measured in [e-img-m-2](/docs/research/image-mark-study) (`IMG.0`–`IMG.4` met; `IMG.5` met through reviewed draft schema accommodation only, without normative promotion; finding-aid schema & fixtures with `provesOrigin: false` + optional `tw1-` link); marks transfer 100/100 without the key, so pair with M4 registration + optional C2PA link |
| **Audio & video** | **Yes** (any file bytes + optional C2PA `org.traceweave.registration-link`) | **Scoped; profile upcoming** ([audio & video scoping note](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/research/lanes/15-audio-video-scoping.md): Chromaprint, Audfprint, vPDQ, TMK+PDQF, ISCC Video-Code v0 evaluated; proposed `AUD.1–3`/`VID.1–3` unstarted) | **Finding aid only (not implemented)** — audio/video watermark candidates surveyed in [Cross-media architecture review](/docs/research/lane-08-cross-media) and [audio & video scoping note](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/research/lanes/15-audio-video-scoping.md); any future record follows the `IMG.5` finding-aid boundary |
| **PDFs, documents, datasets & archives** | **Yes** (any file bytes) | **Planned / unprofiled** (extract text for `text-plain` where applicable; binary profile `BIN.1`–`BIN.2` deferred after `M3.4`) | **Not supported** |

### Quick summary by mechanism

1. **Signed registration (`M4` — works on any file bytes):** binds exact SHA-256 subject digests and a salted possession digest (`sha256-salted-possession-v1`) inside a DSSE-signed in-toto statement (`traceweave-registration-draft-5`). Shelf creates signed-only records without external time evidence. A time bound requires separately supplied evidence that verifies under the reader's policy; the specification recommends two unrelated RFC 3161 TSAs + OpenTimestamps, quorum 2. Signing alone does not establish that bound. The byte-based registration format applies to source code, essays, still images, audio, video, PDFs, datasets, and archives.
2. **Reuse fingerprinting profiles:** find shared fragments locally without uploading your work. Go (`go-tokens`), Rust (`rust2024-tokens`), TypeScript/JS (`ts-tokens`), Python (`py-tokens`), and plain text (`text-plain`, with Stage 1 prose eval `TXT.4` recorded as `negative-result` on repeated-structure prose) are implemented in both independent Rust and Go CLIs; still images (PDQ/ISCC) have completed synthetic contract checks; audio and video profiles are upcoming.
3. **Embedded marks (finding aid only):** only still-image marks (PixelSeal, TrustMark-Q) have been measured positively as a finding aid (`e-img-m-2`), and because reviewed encoders/decoders are public and unkeyed, a mark is never evidence of origin and should be paired with an M4 registration record (and optional C2PA manifest). Embedded marks in source code and plain text are not supported because cheap normalization erases them.

## What a signed Shelf card shows — and what it does not show

Every Traceweave registration view follows the mandatory interpretation rules in [spec/registration-record.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/registration-record.md) §1 and §11 ([spec/core.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/core.md)):

### What verification can establish

A static card displays a claim. Verification reports signature validity, local key trust, optional original-byte checks and external time evidence separately. Shelf's signed-only records have no proved external time bound; a valid signature alone does not establish author identity or creation time.

- **With verified time evidence and the required policy result, existence and signing before a bound:** the exact registered bytes existed, and that signing key signed a statement naming them, **no later than `<UTC>`** according to the verified time evidences and policy.
- **Independent technical checks:** subject digest match, DSSE signature validity, signer trust under the viewer's policy, key-event status (retire, rotate, compromise), and per-signature earliest and quorum `notAfter` bounds — reported separately rather than collapsed into one label.
- **Optional self-declared AI use (§4.7):** if the registrant included `claims.aiUse` (`generated`, `modified`, or `no-generative-ai`), the card displays what the registrant declared at registration time and explicitly notes that **Traceweave did not check it**. When absent, nothing is implied (`not-declared`).

### What a signed card does NOT show

- **Authorship or originality:** signing bytes authenticates the key that signed the statement, not who created the work.
- **First creation:** **first to register is not first to create.** Time evidence establishes an upper bound (`notAfter`), never a creation date or lower bound.
- **Ownership or permission:** Traceweave produces checkable facts about bytes, signatures, timestamps, and shared fragments. It does not lock content and does not make the call on ownership, authorship, or permission. What you do with the evidence is up to you.

## Related pages

- [Evidence & provenance](/docs/evidence-and-provenance) — registration record `draft-5` structure, `tw1-` references, commitments, and C2PA 2.5 mapping
- [Profiles](/docs/profiles) — detailed status, parameters, and vectors for every content profile
- [Limits & threat model](/docs/limits-and-threat-model) — why embedded marks fail in code/text and act only as a finding aid in images
- [Roadmap & status](/docs/roadmap) — exact gate counts (`34/47` core, all `6/6` M4 met; `31/55` later met, `2` negative-result, `22` open) and implementation status
