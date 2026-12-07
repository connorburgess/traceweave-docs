import type { Metadata } from "next";
import Link from "next/link";
import { DocsShell } from "@/components/DocsShell";
import { FlowDiagram } from "@/components/FlowDiagram";
import { getSearchIndex } from "@/lib/docs";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const SPEC_BASE =
  "https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2";

export default function HomePage() {
  const searchIndex = getSearchIndex();

  return (
    <DocsShell searchIndex={searchIndex} isHome>
      <section className="home-hero home-hero--with-backdrop">
        <div className="home-hero-backdrop" aria-hidden="true">
          <picture className="hero-backdrop-picture hero-backdrop-picture--light">
            <source
              type="image/webp"
              srcSet="/imagery/docs-header-light-800.webp 800w, /imagery/docs-header-light-1600.webp 1600w"
              sizes="(max-width: 1120px) 760px, 980px"
            />
            <img
              src="/imagery/docs-header-light-1600.jpg"
              srcSet="/imagery/docs-header-light-800.jpg 800w, /imagery/docs-header-light-1600.jpg 1600w"
              sizes="(max-width: 1120px) 760px, 980px"
              width={1600}
              height={894}
              alt=""
              decoding="async"
              fetchPriority="high"
            />
          </picture>
          <picture className="hero-backdrop-picture hero-backdrop-picture--dark">
            <source
              type="image/webp"
              srcSet="/imagery/docs-header-dark-800.webp 800w, /imagery/docs-header-dark-1600.webp 1600w"
              sizes="(max-width: 1120px) 760px, 980px"
            />
            <img
              src="/imagery/docs-header-dark-1600.jpg"
              srcSet="/imagery/docs-header-dark-800.jpg 800w, /imagery/docs-header-dark-1600.jpg 1600w"
              sizes="(max-width: 1120px) 760px, 980px"
              width={1600}
              height={894}
              alt=""
              decoding="async"
              fetchPriority="high"
            />
          </picture>
        </div>
        <div className="home-hero-content">
          <h1>Traceweave</h1>
          <p className="home-lead">
            Traceweave is an open specification for recognising your own work
            when it turns up somewhere else, and for producing evidence of the
            match that anyone can re-run and check.
          </p>
          <p className="home-lead-follow">
            It works on source code and plain-text writing, with one shared
            evidence format underneath and a profile for each kind of work.
            By default everything runs on your own machine: your content and
            your fingerprints stay with you, and nothing has to be uploaded or
            published.
          </p>
          <div className="home-actions">
            <Link href="/docs/concepts" className="btn btn-primary">
              Start here: concepts
            </Link>
            <Link href="/docs/how-it-works" className="btn btn-secondary">
              How it works (worked example)
            </Link>
            <Link
              href="/docs/limits-and-threat-model"
              className="btn btn-secondary"
            >
              Limits &amp; threat model
            </Link>
          </div>
        </div>
      </section>

      <section className="home-section" aria-labelledby="goal-heading">
        <h2 id="goal-heading">The goal</h2>
        <p>
          When something you made shows up somewhere else, you should be able
          to check it yourself, show exactly which parts match, and hand that
          result to someone else who can re-run it and get the same answer,
          without giving your work to a third-party service. Traceweave is an
          open, non-commercial specification for doing that, with free tools
          to verify the results. It keeps three questions apart: which exact
          file a record describes, whether another file contains similar
          material, and what evidence supports that relationship (
          <a
            href={`${SPEC_BASE}/README.md`}
            target="_blank"
            rel="noopener noreferrer"
          >
            README.md
          </a>
          ,{" "}
          <a
            href={`${SPEC_BASE}/spec/core.md`}
            target="_blank"
            rel="noopener noreferrer"
          >
            spec/core.md
          </a>
          ).
        </p>
      </section>

      <section className="home-section" aria-labelledby="flow-heading">
        <h2 id="flow-heading">How the token-fingerprint flow works</h2>
        <FlowDiagram />
      </section>

      <section className="home-section" aria-labelledby="can-cannot-heading">
        <h2 id="can-cannot-heading">What you get, and what it does not claim</h2>
        <div className="two-col-grid">
          <div className="panel-card">
            <h3>What you get</h3>
            <ul>
              <li>
                <strong>Local fingerprints, no source text kept:</strong> a
                profile turns your files into token fingerprints with exact
                byte positions. The private catalogue it builds stores hashes
                and positions, not your code or prose (
                <a
                  href={`${SPEC_BASE}/spec/catalogue-report.md`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  spec/catalogue-report.md
                </a>
                ).
              </li>
              <li>
                <strong>Exactly where the overlap is:</strong> a report lists
                each shared run with its byte span in both files, and reports
                how much of your file appears in the other separately from how
                similar the two files are overall. Common boilerplate can be
                suppressed.
              </li>
              <li>
                <strong>Results anyone can re-run:</strong> the same catalogues
                and settings always produce an identical report body, byte for
                byte,
                with a plain outcome: <code>match</code>,{" "}
                <code>no-match</code>, <code>abstain</code> or{" "}
                <code>rejected</code>. Independent Go and Rust implementations
                agree on the published test vectors.
              </li>
              <li>
                <strong>Optional signed records:</strong> you can commit to a
                catalogue without revealing it, and sign a registration record
                for any file offline. Signature checks are kept apart from
                similarity results (
                <a
                  href={`${SPEC_BASE}/spec/core.md`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  spec/core.md
                </a>
                ).
              </li>
              <li>
                <strong>A browser tool:</strong>{" "}
                <a
                  href="https://shelf.traceweave.org"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Traceweave Shelf
                </a>{" "}
                fingerprints, compares and replays reports in your browser using
                a WebAssembly build of the engine, and can register files as
                signed records and check registration records (
                <Link href="/docs/embedding-and-shelf">Shelf guide</Link>).
              </li>
            </ul>
          </div>

          <div className="panel-card">
            <h3>What it does not claim</h3>
            <ul>
              <li>
                <strong>A match is not a verdict:</strong> Traceweave reports
                checkable facts. It does not decide ownership, authorship, who
                copied whom, or whether use was permitted. Common idioms, shared
                dependencies and earlier copies can also match.
              </li>
              <li>
                <strong>No match is not proof of no reuse:</strong>{" "}
                <code>no-match</code> means there was not enough matching
                evidence under the settings used. Deliberate edits can break
                the overlap.
              </li>
              <li>
                <strong>A signature is not a similarity claim:</strong> a valid
                signature shows that exact bytes were signed under a given key,
                not how two works relate or who created them.
              </li>
              <li>
                <strong>Experimental:</strong> Traceweave is a draft, not a
                standard or production software, and no detection or
                false-alarm rate has been measured yet.
              </li>
              <li>
                <strong>Treat catalogues like source code:</strong> they hold no
                source text, but anyone who has one can test guessed snippets
                against it. Keep them private.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="home-section" aria-labelledby="findings-heading">
        <h2 id="findings-heading">Grounded in research</h2>
        <div className="panel-card">
          <ul>
            <li>
              <strong>Built on established methods:</strong> matching uses
              winnowing over token k-grams, as in MOSS (Schleimer, Wilkerson,
              Aiken, 2003). What Traceweave adds is an open, offline,
              byte-for-byte reproducible specification (
              <Link href="/docs/prior-art">Prior art</Link>).
            </li>
            <li>
              <strong>Fingerprints, not hidden marks:</strong> experiments found
              that marks hidden in source code, or Unicode marks hidden in
              prose, are wiped out by cheap normalization, and that image watermarks can be
              copied onto unrelated images without the key. Embedded marks are
              therefore treated as a finding aid at most, never as evidence of
              origin (
              <Link href="/docs/research">Research &amp; experiments</Link>).
            </li>
          </ul>
        </div>
        <p>
          What is being worked on next, and how progress is checked, is on the{" "}
          <Link href="/docs/roadmap">roadmap</Link>.
        </p>
      </section>

      <section className="home-section" aria-labelledby="explore-heading">
        <h2 id="explore-heading">Explore the documentation</h2>
        <div className="card-grid">
          <Link href="/docs/concepts" className="nav-card">
            <span className="nav-card-title">Start here &amp; concepts</span>
            <span className="nav-card-desc">
              Fingerprints vs embedded marks, catalogues, outcomes, provenance,
              and glossary.
            </span>
          </Link>
          <Link href="/docs/how-it-works" className="nav-card">
            <span className="nav-card-title">How it works</span>
            <span className="nav-card-desc">
              Extraction, catalogues, comparison, and a worked example from
              published test vectors.
            </span>
          </Link>
          <Link href="/docs/profiles" className="nav-card">
            <span className="nav-card-title">Profiles</span>
            <span className="nav-card-desc">
              Go, Rust, TypeScript and JavaScript, Python, and plain text, plus
              image and audio research.
            </span>
          </Link>
          <Link href="/docs/research" className="nav-card">
            <span className="nav-card-title">Research &amp; experiments</span>
            <span className="nav-card-desc">
              Code and text carriers, image studies, and the evaluation
              protocol.
            </span>
          </Link>
          <Link href="/docs/roadmap" className="nav-card">
            <span className="nav-card-title">Roadmap &amp; status</span>
            <span className="nav-card-desc">
              What is being worked on and how progress is checked.
            </span>
          </Link>
          <Link href="/docs/faq" className="nav-card">
            <span className="nav-card-title">FAQ</span>
            <span className="nav-card-desc">
              Plain answers about scope, privacy, and related tools.
            </span>
          </Link>
        </div>
      </section>
    </DocsShell>
  );
}
