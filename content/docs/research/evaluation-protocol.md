---
title: "Evaluation protocol: Go and Rust fingerprint baseline"
description: Frozen-before-data design for measuring Traceweave's Go and Rust token-fingerprint baseline on 48 public repositories.
section: Research & experiments
status: Results published for Go and Rust only
---

The Go and Rust study used 48 public repositories. Half served to choose settings. The other 24 were held back for testing. Short copies and renamed code were harder to find. The [evaluation summary and results report](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/README.md#what-has-been-measured) explain why these results cannot predict how often a match in your project will be a false alarm.

The [protocol](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/research/drafts/evaluation-protocol.md) (`m3-eval-draft-10`) fixed the test design for Go (`go-tokens`) and Rust (`rust2024-tokens`) before tuning.

The [roadmap](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/ROADMAP.md#m3--measure-usefulness) still lists M3.1 through M3.6 as open. The [extraction](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/extraction.md) and [comparison](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/catalogue-report.md) settings remain experimental.

## M3.0 false-alarm budget (met, 2026-11-23)

- **Unit:** one **unordered repository pair** `{R, C}` of the same language in different owner groups, compared exhaustively across all eligible files in both `exact` and `normalized` modes.
- **Alarm definition:** *anything* other than `compared` + `no-match` in both modes on every pair counts as an alarm — including `match`, `ambiguous`, `seed-limit-exceeded`, `not-compared`, or a `rejected` body — so a configuration cannot pass by abstaining.
- **Budget (`M3.0`, decided 2026-11-23):** **1 in 20 (5%)** per unordered repository search. On the 48-repository corpus (24 per language, split into tuning and held-out sets yielding **132 held-out negative searches**), gate `M3.6` is **met** when alarms are **≤ 6 of 132** and recorded as **negative-result** above 6 ([ROADMAP.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/ROADMAP.md)).
- **Statistical modesty:** 0 alarms in 132 searches gives an exact one-sided 95% binomial upper bound of `0.0224`, and 6 alarms (`0.0455`) gives `0.0877` (assuming independent searches; repositories share searches, and the disjoint 12-search bound at 0 alarms is `0.221`). A stricter `1 in 100` budget will only be tested on a larger corpus if the 1-in-20 run passes ([research/lanes/11-report-audit.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/research/lanes/11-report-audit.md)).
- **No recall pass line:** recall by transformation and fragment-size bucket is reported with denominators and covered fractions, never converted into an invented pass/fail cutoff.

## Mechanical corpus selection and exclusions

From [research/drafts/evaluation-protocol.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/research/drafts/evaluation-protocol.md) §3–§4:

- **Pool & walk:** first 100 GitHub repositories per language (`Go`, `Rust`) matching `stars:>=2000 fork:false archived:false size:<=50000 created:<2023-11-22 pushed:>=2025-11-22`, ordered by `SHA-256("traceweave-m3-select-v1\n" || lowercase(full_name))` and walked deterministically until 24 per language are accepted (one repo per owner; permissive licences only, verified by a fail-closed licence classifier at acquisition; no corpus source code redistributed).
- **Committed blob bytes only (`m3-eval-draft-6`):** all measured bytes are committed git blob contents read with `git cat-file` under an isolated git environment — never checked-out working-tree bytes (preventing `.gitattributes` or `core.autocrlf` drift across machines).
- **Exclusions:** the four census owners (`davecgh`, `rakyll`, `dtolnay`, `sharkdp`), development-exposed owners (`golang`, `rust-lang`), forks, dependency-linked repositories (`go.mod` / `Cargo.toml`), duplicate-content repositories, generated files, vendored/test directories, unsafe or case-colliding paths, files > 1 MiB, lex-error files, and files with < 16 tokens (with a fail-closed error bound if `lex-error` + `under-16-tokens` exceeds 5% of held-out files).

## Anti-leakage, freeze discipline, and `draft-6`–`draft-10` rulings

1. **Before freeze (`M3.3`):** no held-out file is fingerprinted, catalogued, or compared. Eligibility lexing passes through `extract` with fingerprints discarded unread (ruling A1).
2. **Tuning grid & suppression fallback:** 192 configurations across 12 `(k, window)` settings up to `k = 16`, with fold-S outcome counts run first before the protocol digest is filled in and a pre-declared rule adding `minRegionDistinctHashes` 8 and 12 if needed; frequent hashes whose snippets cannot be extracted fall back to the whole fold-S file in which they first appear (ruling A26).
3. **Batch verification (`m3-eval-draft-8`–`draft-10`):** the 1-in-50 seed-sharing direct check compares exact selected pairs (one `compare` per checked reference file and configuration), held-out caching checks stay unbatched, and pair completeness is required for every batched comparison (negative searches and positive cases alike) with an exact SHA-256 byte form over bytewise-sorted `<reference id> TAB <candidate id> LF` lines.
4. **Git ancestry verification (`M3.3`):** the commits freezing the protocol digest, split file, and chosen configuration (`freeze.json`) must be verifiable git ancestors (`git merge-base --is-ancestor`) of the first held-out result commit.
5. **Nine lexical positive transformations:** `verbatim`, `ws`, `comments-strip`, `comments-add`, `fmt` (Rust only; Go `fmt` dropped), `rename`, `reorder`, `split-mix`, and `compound` (lexical only, not compilable copies, and explicitly **not** an adversarial or LLM-rewrite benchmark).
6. **Reproduction (`M3.5`).** The automated rerun used the same machine and prebuilt programs and reproduced the result files byte for byte. The [roadmap](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/ROADMAP.md#m3--measure-usefulness) requires a second person to reproduce the counts.
