import Link from "next/link";
import { Epa609Quiz } from "@/app/_components/epa-609-quiz";
import { serializeJsonLd } from "@/app/_lib/json-ld";
import { createPageMetadata } from "@/app/_lib/metadata";
import { epa609Questions } from "@/data/epa-609-questions";

export const metadata = createPageMetadata({
  title: "Free EPA 609 Practice Test (2026 MVAC)",
  absoluteTitle: "Free EPA 609 Practice Test (2026 MVAC) | Soocly Prep",
  openGraphTitle: "Free EPA 609 Practice Test (2026 MVAC)",
  description: "Take a free 15-question EPA Section 609 (MVAC) practice test for 2026. Covers R-134a, R-1234yf, SAE J2788/J2843/J3030, hybrid/EV oil safety, and 40 CFR Part 82 Subpart B.",
  path: "/epa-609-practice-test",
});

const faqs = [
  {
    question: "What score do I need to pass the EPA Section 609 exam?",
    answer: "Most EPA-approved Section 609 certifying organizations (such as MACS and ASE) require an 84% passing score, which equals 21 correct answers on a 25-question test.",
  },
  {
    question: "Does EPA 609 certification cover R-1234yf?",
    answer: "Yes. Section 609 certification covers servicing MVAC systems using R-134a, R-1234yf, and other EPA SNAP-approved automotive refrigerants, provided you use compliant SAE J2843 or J3030 equipment.",
  },
  {
    question: "Does EPA Section 608 replace EPA Section 609?",
    answer: "No. EPA 608 covers stationary refrigeration and air-conditioning systems, while EPA 609 specifically covers motor vehicle air conditioning (MVAC) serviced for compensation.",
  },
];

export default function Epa609PracticeTestPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "Free EPA 609 Practice Test (2026 MVAC)",
        description: metadata.description,
        url: "https://soocly.com/epa-609-practice-test",
        mainEntityOfPage: "https://soocly.com/epa-609-practice-test",
        datePublished: "2026-12-22",
        dateModified: "2026-12-22",
        author: { "@id": "https://soocly.com/#organization" },
        publisher: { "@id": "https://soocly.com/#organization" },
        inLanguage: "en-US",
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://soocly.com" },
          { "@type": "ListItem", position: 2, name: "EPA 609 Practice Test", item: "https://soocly.com/epa-609-practice-test" },
        ],
      },
    ],
  };

  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <div className="page-strip">
        <div className="container breadcrumbs">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>EPA 609 Practice Test</span>
        </div>
      </div>

      <article className="container article-layout">
        <header className="article-header">
          <p className="section-label">Free MVAC exam prep · 2026</p>
          <h1>Free EPA 609 Practice Test (MVAC)</h1>
          <p>
            Practice 15 source-checked EPA Section 609 motor vehicle air-conditioning (MVAC) questions with instant explanations—covering 40 CFR Part 82 Subpart B, R-134a, R-1234yf, SAE J2788 / J2843 / J3030 equipment standards, and hybrid/EV compressor safety. No account required.
          </p>
          <div className="source-review-line">
            <strong>Published by:</strong> Soocly Prep · <strong>Updated:</strong> December 22, 2026 · Based on 40 CFR Part 82, Subpart B &amp; U.S. EPA MVAC guidance
          </div>
        </header>

        <div className="article-body">
          <Epa609Quiz questions={epa609Questions} />

          <section>
            <h2>What the official EPA Section 609 test covers</h2>
            <p>
              Anyone who repairs or services a motor vehicle air-conditioning (MVAC) system for consideration in the United States must hold Section 609 certification from an EPA-approved program (such as MACS, ASE, or ESCO). Most exams are 25 questions, open-book or online, and require an <strong>84% passing score</strong>.
            </p>
            <ul>
              <li><strong>SAE Equipment Standards</strong>: SAE J2788 (R-134a, 95% recovery), SAE J2843 (R-1234yf with identifier), and SAE J3030 (dual-refrigerant).</li>
              <li><strong>R-1234yf &amp; A2L Safety</strong>: Mildly flammable (A2L), unique SNAP fittings, left-hand cylinder threads, and ignition control.</li>
              <li><strong>Hybrid &amp; EV Systems</strong>: Non-conductive POE oil requirements to avoid high-voltage isolation faults.</li>
              <li><strong>Venting, Small Cans &amp; Records</strong>: Venting prohibition for R-134a/R-1234yf, self-sealing valves on ≤ 2 lb DIY cans, and 3-year shop recordkeeping.</li>
            </ul>
          </section>

          <section>
            <h2>Frequently asked questions</h2>
            {faqs.map((f) => (
              <div key={f.question} style={{ marginBottom: "1rem" }}>
                <h3>{f.question}</h3>
                <p>{f.answer}</p>
              </div>
            ))}
          </section>

          <section>
            <h2>Related trade certification guides</h2>
            <ul>
              <li><Link href="/epa-608-vs-609">EPA 608 vs. EPA 609: Which certification do you need?</Link></li>
              <li><Link href="/">Free EPA 608 Practice Test (Stationary HVAC)</Link></li>
              <li><Link href="/epa-608-a2l-refrigerants">A2L Refrigerants Guide (R-32 &amp; R-454B)</Link></li>
              <li><Link href="/osha-10-practice-guide">OSHA 10-Hour Study Guide &amp; Focus Four Review</Link></li>
            </ul>
          </section>

          <section>
            <h2>Official EPA sources</h2>
            <ul>
              <li><a href="https://www.epa.gov/mvac/section-609-technician-training-and-certification-programs" target="_blank" rel="noreferrer">EPA Section 609 Technician Training &amp; Certification Programs</a></li>
              <li><a href="https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-82/subpart-B" target="_blank" rel="noreferrer">40 CFR Part 82, Subpart B — Servicing of Motor Vehicle Air Conditioners</a></li>
            </ul>
          </section>
        </div>
      </article>
    </main>
  );
}
