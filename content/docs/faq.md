---
title: Frequently asked questions
description: Short answers about what Traceweave does, what a result shows, what stays on your machine, and how to try it.
section: Project
---

## What is Traceweave for?

It helps you check whether your work was reused, and gives you evidence anyone can verify ([README.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/README.md)). It answers two separate questions:

- **Does another file contain material from my work?** You turn your work into fingerprints (short codes worked out from small runs of words or code). You keep them in a private catalogue on your own machine. Then you compare other files against it. The report points to the exact places that match.
- **Which exact file does a record describe, and who signed it?** A registration record is a signed statement that names the exact bytes of your work. You can add independent time evidence. Anyone you give it to can check it offline, and decide for themselves which keys to trust.

Each check is reported on its own: whether the file is the exact one named, whether the signature is valid, whether you trust the signer, any time evidence, and the fingerprint comparison. They are never folded into a single verdict ([spec/core.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/core.md)).

## Does this show something is mine?

No. A match is a lead for human review, not a verdict on ownership, authorship, copying or permission ([README.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/README.md)). What you do with the evidence is up to you.

- **A fingerprint match** shows that two files share runs of words or code under specific settings. Common phrases, shared libraries, separate implementations of the same specification, or older copies can also match. A match does not show which copy came first.
- **A signature on a registration** identifies the key that signed a statement about an exact file. Anyone who gets a copy can register it, so first to register is not first to create. Only valid time evidence, which you choose to accept, shows that the file existed before a certain time.

## What kinds of work does it cover?

Compare Go, Rust, TypeScript (`.ts`, `.mts`, `.cts`), Python or plain text. JavaScript, JSX and TSX have [separate rules](/docs/profiles) and [unreleased implementations](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/README.md#what-works-today). You can register the exact bytes of any file.

## Is it ready to rely on?

Not yet. Traceweave is experimental: a draft, not a standard or production software, and its formats may still change ([README.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/README.md)). What is finished and what is planned is on the [roadmap](/docs/roadmap).

## What is the accuracy or false-alarm rate?

Traceweave claims no general rate. A [held-out evaluation](/docs/research/evaluation-protocol) tested Go and Rust projects kept separate from tuning. Short fragments and renamed code were harder to detect. The [published summary](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/README.md#what-has-been-measured) explains the limits for other languages and plain text.

The example settings of `k = 5, w = 4` for code and `k = 8, w = 8` for prose are experimental starting values ([spec/extraction.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/extraction.md), [profiles/text.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/profiles/text.md)).

## Does Traceweave hide a watermark in my work?

No. Traceweave compares fingerprints taken from your files and never changes the files. Hidden marks tested in code and text were wiped out by simple clean-up, such as reformatting. Image watermarks could be copied onto unrelated images without the key. So hidden marks are not used as evidence of origin ([Research & experiments](/docs/research)).

## Does Traceweave upload my work or catalogues?

Fingerprinting and comparison run locally without an account. You choose whether to share a catalogue, report or registration. [Reports reveal file digests and match locations](/docs/limits-and-threat-model#privacy-limits-of-catalogues-and-reports). Requesting [external time evidence](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/README.md#your-data-stays-with-you) contacts outside services.

Keep catalogues as private as the work itself. A catalogue holds none of your text. But anyone who has it can test guesses against it and confirm whole files, because its codes are not secret-keyed ([spec/catalogue-report.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/catalogue-report.md)). So tools that follow the specification will not save catalogues or reports inside a code repository folder unless you name that folder yourself.

## What does a `no-match` result mean?

It means there was not enough matching evidence under the settings used. It does not mean nothing was reused ([spec/core.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/spec/core.md)). Many things can give `no-match` on a real copy: small changes spread through the text, heavy rewriting of code, porting to another language, paraphrasing, translation, or a copied passage that is very short.

## How does Traceweave differ from MOSS, JPlag, Dolos, SCANOSS, or C2PA?

The matching method is winnowing, the same one used by MOSS. JPlag, Dolos and SCANOSS are related code-similarity tools. C2PA and in-toto are formats for signed records about files, not matchers. What Traceweave adds is an open specification that works offline and gives exactly the same results in separate implementations. It also keeps matches, signatures and notes about origin apart. See [Prior art](/docs/prior-art) for primary-source details.

## Can I try it in the browser?

Open [Compare in Shelf](https://shelf.traceweave.org#compare) to try two samples. Shelf is free and needs no account.

- **Register** a file or text: Shelf signs a record of its exact bytes, on your device.
- **Verify registration:** check a record's signature, and whether you trust the key that signed it.
- **Compare** two samples of code or plain text without registering them.
- **Fingerprint** files into a catalogue you can compare later.
- See **How matching works**, a page that shows misses as plainly as matches.
- Under **Advanced**, run a **Catalogue comparison** or **Replay report**, which re-runs a comparison from catalogues and settings. To check the matched passages themselves, you still need the original files.

Fingerprinting and comparison run in your browser. The engine is the Rust implementation, built to run in the browser (WebAssembly). It is tested to give the same results as the command-line tool, and to make no network requests while fingerprinting and comparing ([ROADMAP.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/ROADMAP.md)). See the [Shelf guide](/docs/embedding-and-shelf) for details and limits.
