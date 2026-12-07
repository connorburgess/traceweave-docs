---
title: Profiles
description: Status, channels, parameters, and conformance vectors for every Traceweave content profile.
section: Specification
status: Draft profiles (experimental)
---

A profile is the set of rules Traceweave uses for one kind of work, such as Python code or plain text. It says how a file is split into words or code tokens, what gets ignored, and which settings are used. This page lists the five profiles available today and gives the technical detail for each.

Five profiles are available: Go, Rust, TypeScript and JavaScript, Python, and plain text. Each one is fixed and has published tests worked out by hand. Two separately written implementations, in Go and Rust, give exactly the same results on those tests; the implementations are not yet public ([README.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/README.md)). There is no single similarity threshold that works across profiles, and none of these profiles is a registered standard. One shared evidence format sits underneath all of them ([profiles/README.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/profiles/README.md)). To see which content types support signing and fingerprinting, see the [Shelf guide](/docs/embedding-and-shelf).

## Profile summary

| Profile | Version | Status | Channels | Shipped experimental parameters | Reference vectors |
| --- | --- | --- | --- | --- | --- |
| **Go** (`go-tokens`) | `draft-1` | Frozen; verified across two independent implementations | `exact`, `normalized` | `k = 5`, `w = 4`, `maxInputBytes = 1 MiB` | 49 vectors (16 accepted, 33 errors) + 3 limits ([test-vectors/extraction/README.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/test-vectors/extraction/README.md)) |
| **Rust** (`rust2024-tokens`) | `draft-1` | Frozen; verified across two independent implementations | `exact`, `normalized` | `k = 5`, `w = 4`, `maxInputBytes = 1 MiB` | 118 vectors (42 accepted, 76 errors) + 3 limits ([test-vectors/extraction/README.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/test-vectors/extraction/README.md)) |
| **TypeScript / JavaScript** (`ts-tokens`) | `draft-2` | Frozen; verified across two independent implementations (132/132 vendored vectors) | `exact`, `normalized` (`;` excluded from normalized) | `k = 5`, `w = 4`, `maxInputBytes = 1 MiB` | 77 vectors + 3 limits ([test-vectors/extraction-typescript/README.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/test-vectors/extraction-typescript/README.md)) |
| **Python** (`py-tokens`) | `draft-1` | Frozen; verified across two independent implementations (107/107 vectors, 0 divergences) | `exact`, `normalized` (`normalizedExclusions` empty; zero-width `newline`, `indent`, `dedent`) | `k = 5`, `w = 4`, `maxInputBytes = 1 MiB` | 107 vectors (68 accepted, 39 errors) + 3 limits + 20 negative configs ([test-vectors/extraction-python/README.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/test-vectors/extraction-python/README.md)) |
| **Plain text** (`text-plain`) | `draft-1` | Frozen; verified across two independent implementations (154/154 vendored vectors) | `exact`, `folded`, `skeleton` | `k = 8`, `w = 8`, `maxInputBytes = 1 MiB` | 55 vectors + 3 limits + 60 records ([test-vectors/extraction-text/README.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/test-vectors/extraction-text/README.md)) |

Other formats, such as images, audio and video, are research topics; see the [roadmap](/docs/roadmap).

## Go (`go-tokens` / `draft-1`)

Defined in [spec/extraction.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/extraction.md) §4 and linked from [profiles/code.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/profiles/code.md).

- **Authority:** *The Go Programming Language Specification* (`go1.27`), with identifier classes evaluated strictly from pinned **Unicode 17.0.0** tables (`go_letter` = `Lu/Ll/Lt/Lm/Lo` + `_`; `go_digit` = `Nd`).
- **Token classes (8):** `keyword` (25 Go keywords), `ident` (including predeclared identifiers like `int`, `true`, `nil`), `punct`, `int`, `float`, `imag`, `rune`, `string`.
- **Semicolon insertion:** reproduces Go's lexical semicolon insertion rule; inserted semicolons carry `inserted: true` and an empty span `[e, e)` at the end of the triggering token, and serialize identically to explicit `;`.
- **Comments and directives:** line comments (`//`) and non-nested general comments (`/* ... */`) are dropped as trivia, including `//go:` and `//line` directives.
- **Closed error list (8 + config):** `invalid-utf8`, `bom`, `nul`, `input-too-large`, `illegal-character`, `unterminated-comment`, `unterminated-literal`, `malformed-literal` (plus `unsupported-config`).
- **Implementation status:** reproduced byte-for-byte by two independent hand-written lexers, in Rust and Go, as evidence that the specification can be implemented independently (9.89 million differential cases agreed; [ROADMAP.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/ROADMAP.md)).

## Rust (`rust2024-tokens` / `draft-1`)

Defined in [spec/extraction.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/extraction.md) §5.

- **Authority:** *The Rust Reference* (edition 2024, Rust 1.97.1 docs), using pinned Unicode 17.0.0 `XID_Start`/`XID_Continue` and NFC tables.
- **Token classes (14):** `keyword`, `ident`, `lifetime`, `punct` (single-character tokens), `int`, `float`, `char`, `byte`, `string`, `rawstring`, `bytestring`, `rawbytestring`, `cstring`, `rawcstring`.
- **Deliberate strictness:** rejects NUL, BOM, isolated CR (`isolated-cr`), non-NFC identifiers (`non-nfc-identifier`), and U+200C/U+200D in identifiers (`malformed-identifier`). Handles shebang look-ahead, nested block comments, raw strings (up to 255 `#`), literal suffixes, and delimiter balance (`unbalanced-delimiter`). Doc comments are dropped as trivia.
- **Normalization:** erases `ident`, all literal classes, and `lifetime` values except `'static` and `'_`.
- **Closed error list (13 + config):** Go's 8 codes plus `isolated-cr`, `reserved-token`, `unbalanced-delimiter`, `non-nfc-identifier`, `malformed-identifier`.
- **Implementation status:** reproduced byte-for-byte by both independent implementations alongside `go-tokens` ([ROADMAP.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/ROADMAP.md)).

## TypeScript / JavaScript (`ts-tokens` / `draft-2`)

Defined in [profiles/typescript.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/profiles/typescript.md) and registered in [spec/catalogue-report.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/catalogue-report.md) §3.6 (amendment A4).

- **Coverage:** `ts-tokens` (`draft-2`) covers `.ts`, `.mts`, `.cts`, and non-JSX `.js`, `.mjs`, `.cjs`. JSX files (`.tsx`, `.jsx`) are not covered.
- **Authority:** ECMAScript 2026 (ECMA-262 17th ed.) with Unicode 17.0.0 `ID_Start`/`ID_Continue` deltas, cross-checked against TypeScript 6.0.3 (`119/119` files, 2,478,321 tokens in TypeScript's `lib/` agreed; [test-vectors/extraction-typescript/README.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/test-vectors/extraction-typescript/README.md)).
- **Key lexical design choices:**
  - **No automatic semicolon insertion (ASI):** instead, `punct` `;` is kept in `exact` and **excluded from `normalized`** (`normalizedExclusions`), raising semicolon-stripping normalized fingerprint survival from 62.5–67.3% (`draft-1`) to 100% (`draft-2`) on TypeScript's `_tsc.js` ([profiles/typescript.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/profiles/typescript.md)).
  - **Regex vs division:** handled without a parser via an `exprEnd` state flag and delimiter stack, with documented departures (such as regex immediately after a function/class declaration `}`).
  - **File selection exclusions (caller-side):** `.d.ts` declarations, `@generated`/`DO NOT EDIT` files, `.min.js` or lines longer than 4,096 bytes.
- **Implementation status:** independent Rust and Go implementations match 132/132 vendored `ts-tokens` vectors and 3,684 integrator + 768 reviewer + 102 adversarial differential cases with 0 divergences, and reject `tsx-tokens` as `unsupported-config`.

## Python (`py-tokens` / `draft-1`)

Defined in [profiles/python.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/profiles/python.md) after a clean-room review ([research/reviews/extraction-profile-python-review.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/research/reviews/extraction-profile-python-review.md)), and registered in [spec/catalogue-report.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/catalogue-report.md) §3.6.

- **Authority:** *The Python Language Reference* (CPython `v3.14.6`), with pinned Unicode 17.0.0 `xid_start`/`xid_continue` tables and no deltas.
- **Layout tokens and empty spans:** `newline`, `indent`, and `dedent` are zero-width tokens with empty text (`text == input[span]`), so layout-only k-grams can yield empty spans `[n, n)` even at `k = 5` (pinned by `py-empty-span-fingerprint`). Nesting for brackets and f/t-strings requires an explicit stack (no recursion per nesting level).
- **Channels:** `exact` and `normalized` with an empty `normalizedExclusions` list; soft keywords lex as `ident`.
- **File selection exclusions (caller-side):** `.pyi` stubs, `@generated`/`DO NOT EDIT` files, non-UTF-8 PEP 263 files containing bytes ≥ 0x80, notebooks (`.ipynb`), and Cython files.
- **Cross-check and clean-room verification:** clean-room review reproduced 98/98 pre-review vectors on the first run; promoted vector set in [test-vectors/extraction-python/README.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/test-vectors/extraction-python/README.md) holds **107 vectors** (68 accepted, 39 errors), 3 limit vectors, and 20 negative configs, rejecting 32/32 mutations and 29/29 wrong lexers. CPython 3.14.6 cross-check agreed on **1,847/1,847 lexable standard-library files** (5,909,005 tokens, 0 undocumented divergences) and 800,000 differential fuzz cases (400,000 × 2 seeds).
- **Implementation status:** the vectors are checked by `tools/validate.py`, and independent Rust and Go implementations reproduce them with 0 divergences.

## Plain text (`text-plain` / `draft-1`)

Defined in [profiles/text.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/profiles/text.md) and registered in [spec/catalogue-report.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/catalogue-report.md) §3.6 (amendment A4).

- **Coverage:** `text-plain` (`draft-1`) is frozen for plain-text input.
- **Three channels:**
  1. **`exact`:** original UTF-8 token bytes (including any internal `Default_Ignorable` characters).
  2. **`folded`:** `NFD → NFKC_CF → NFC → delete separators → NFC` using pinned Unicode 17.0.0 tables (eliminates case, ligatures like `ﬁ`, fullwidth forms, and zero-width characters; no stemming or stop words).
  3. **`skeleton`:** single-pass UTS #39 confusable skeleton over the folded token using digest-pinned `confusables.txt`, neutralizing listed homoglyphs (such as Cyrillic lookalikes) at the cost of intentional cross-script collisions.
- **Spans and input rules:** every folded and skeleton token maps back to its **original** half-open UTF-8 byte span. A leading BOM is accepted (as `Default_Ignorable`) and isolated CR is a separator; only `invalid-utf8`, `nul`, `input-too-large`, and `unsupported-config` are errors.
- **Parameters and limits:** shipped `k = 8, w = 8` (locality threshold 15 word tokens). Ideographs tokenize per character; scripts without spaces or ideographs (such as Thai) tokenize per space/punctuation run; paraphrase and translation are expected misses ([profiles/text.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/profiles/text.md)).
- **Implementation status:** independent Rust and Go implementations match 154/154 vendored `text-plain` vectors and 3,684 integrator + 768 reviewer + 102 adversarial differential cases with 0 divergences. The only test so far of how matching survives edits to prose ended in a negative result ([RESULTS.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/research/experiments/text-stage1/results/e-txt-1/RESULTS.md)); the profile's limits are listed in [profiles/text.md §13](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/profiles/text.md#13-limits-what-the-profile-cannot-detect-or-claim).
