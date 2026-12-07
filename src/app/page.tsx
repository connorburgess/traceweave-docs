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
            Check whether your work was reused, and get evidence anyone can
            verify.
          </p>
          <p className="home-lead-follow">
            Traceweave is an open set of rules for doing this, with free tools.
            It works on source code and plain-text writing. By default
            everything runs on your own machine, so your work is not uploaded.
          </p>
          <div className="home-actions">
            <a
              href="https://shelf.traceweave.org"
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Shelf
            </a>
            <Link href="/docs/concepts" className="btn btn-secondary">
              Start here
            </Link>
            <Link
              href="/docs/limits-and-threat-model"
              className="btn btn-secondary"
            >
              Limits
            </Link>
          </div>
        </div>
      </section>

      <section className="home-section" aria-labelledby="do-heading">
        <h2 id="do-heading">What you can do today</h2>
        <div className="panel-card">
          <ol>
            <li>
              <strong>Open Shelf in your browser.</strong>{" "}
              <a
                href="https://shelf.traceweave.org"
                target="_blank"
                rel="noopener noreferrer"
              >
                Traceweave Shelf
              </a>{" "}
              is free and needs no account. Your files stay on your device.
            </li>
            <li>
              <strong>Register a work.</strong> Shelf makes a signed record that
              names your exact file. Later, anyone with the record can check that
              a file is the one you signed.
            </li>
            <li>
              <strong>Compare it with a file you think reused it.</strong> You
              see the passages the two share, and exactly where they sit in each
              file. Traceweave does not search the web for copies; you bring the
              file you want to check.
            </li>
            <li>
              <strong>Share the result.</strong> Anyone with the same inputs can
              re-run the comparison and get the same report.
            </li>
          </ol>
        </div>
        <p>
          A match is a lead for a person to review. It is not a verdict on who
          owns or wrote the work. The{" "}
          <Link href="/docs/embedding-and-shelf">Shelf guide</Link> explains
          each step, and{" "}
          <Link href="/docs/concepts">Start here</Link> explains the ideas
          behind it.
        </p>
      </section>

      <section className="home-section" aria-labelledby="goal-heading">
        <h2 id="goal-heading">The goal</h2>
        <p>
          When something you made shows up somewhere else, you should be able
          to check it yourself. You should be able to show exactly which parts
          match. And you should be able to hand that result to someone else,
          who can re-run it and get the same answer. None of this should need
          a third-party service. Traceweave is an open, non-commercial
          specification (a public, written set of rules) for doing that.
        </p>
        <p>
          It keeps three questions apart: which exact file a record describes,
          whether another file contains similar material, and what evidence
          supports that link. Details are in the specification on GitHub (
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
        <h2 id="flow-heading">How matching works</h2>
        <p>
          Traceweave turns your files into fingerprints: short codes worked
          out from small runs of words or code. It keeps them in a private
          catalogue that holds none of your actual content. Comparing two
          catalogues gives a report of where they match. The diagram shows the
          technical steps; the{" "}
          <Link href="/docs/how-it-works">worked example</Link> walks through
          them.
        </p>
        <FlowDiagram />
      </section>

      <section className="home-section" aria-labelledby="can-cannot-heading">
        <h2 id="can-cannot-heading">What you get, and what it does not claim</h2>
        <div className="two-col-grid">
          <div className="panel-card">
            <h3>What you get</h3>
            <ul>
              <li>
                <strong>Fingerprints that stay with you:</strong> your files
                are turned into fingerprints on your own machine. The private
                catalogue stores those fingerprints and their positions, not
                your code or writing (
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
                <strong>Exactly where the overlap is:</strong> a report shows
                the position of each shared passage in both files. It shows how
                much of your file appears in the other separately from how alike
                the two files are overall, so a small copied part is not lost
                inside a large file. Common boilerplate (standard text that
                appears everywhere) can be left out.
              </li>
              <li>
                <strong>Results anyone can re-run:</strong> the same inputs
                and settings always give an identical report, with a plain
                outcome: <code>match</code>, <code>no-match</code>,{" "}
                <code>abstain</code> or <code>rejected</code>. Two separately
                written implementations, in Go and Rust, give exactly the same
                results on the published tests; they are not yet public.
              </li>
              <li>
                <strong>Optional signed records:</strong> you can sign a
                record that names any file, offline. You can also commit to a
                catalogue (publish a short code that pins it) without revealing
                it. Signature checks are kept apart from matching results (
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
                lets you register a file, verify a record, fingerprint and
                compare files, and replay a report. It all runs in your browser
                (
                <Link href="/docs/embedding-and-shelf">Shelf guide</Link>).
              </li>
            </ul>
          </div>

          <div className="panel-card">
            <h3>What it does not claim</h3>
            <ul>
              <li>
                <strong>A match is not a verdict:</strong> Traceweave reports
                facts you can check. It does not decide ownership, authorship,
                who copied whom, or whether use was permitted. Common phrases,
                shared libraries and earlier copies can also match.
              </li>
              <li>
                <strong>No match is not proof of no reuse:</strong>{" "}
                <code>no-match</code> means there was not enough matching
                evidence under the settings used. Rewording or deliberate edits
                can hide a copy.
              </li>
              <li>
                <strong>A signature is not a similarity claim:</strong> a valid
                signature shows which key signed an exact file. It does not show
                how two works relate, who made them, or when.
              </li>
              <li>
                <strong>Experimental:</strong> Traceweave is a draft, not a
                standard or production software, and no detection or
                false-alarm rate has been measured yet.
              </li>
              <li>
                <strong>Keep catalogues private:</strong> they hold none of
                your text, but anyone who has one can test guesses against it.
                Keep them as private as the work itself.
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
              winnowing, the method behind the MOSS code-similarity tool
              (Schleimer, Wilkerson, Aiken, 2003). What Traceweave adds is an
              open, offline specification whose results can be reproduced
              exactly (
              <Link href="/docs/prior-art">Prior art</Link>).
            </li>
            <li>
              <strong>Fingerprints, not hidden marks:</strong> experiments found
              that marks hidden in code or text are wiped out by simple
              clean-up, such as reformatting. Image watermarks could be copied
              onto unrelated images without the key. So Traceweave never changes
              your files, and never treats a hidden mark as evidence of origin
              (
              <Link href="/docs/research">Research &amp; experiments</Link>).
            </li>
          </ul>
        </div>
        <p>
          What is planned is on the <Link href="/docs/roadmap">roadmap</Link>.
        </p>
      </section>

      <section className="home-section" aria-labelledby="explore-heading">
        <h2 id="explore-heading">Explore the documentation</h2>
        <div className="card-grid">
          <Link href="/docs/concepts" className="nav-card">
            <span className="nav-card-title">Start here &amp; concepts</span>
            <span className="nav-card-desc">
              What you can do first, the key ideas in plain words, and a
              glossary.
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
              Go, Rust, TypeScript and JavaScript, Python, and plain text.
            </span>
          </Link>
          <Link href="/docs/research" className="nav-card">
            <span className="nav-card-title">Research &amp; experiments</span>
            <span className="nav-card-desc">
              Evidence reviews and measured experiments, positive and negative
              results together.
            </span>
          </Link>
          <Link href="/docs/roadmap" className="nav-card">
            <span className="nav-card-title">Roadmap</span>
            <span className="nav-card-desc">
              What is available today, and a link to the full roadmap.
            </span>
          </Link>
          <Link href="/docs/faq" className="nav-card">
            <span className="nav-card-title">FAQ</span>
            <span className="nav-card-desc">
              Short answers about what it does, privacy, and related tools.
            </span>
          </Link>
        </div>
      </section>
    </DocsShell>
  );
}
