"use client";

import { useState } from "react";
import type { Epa609Question } from "@/data/epa-609-questions";

export function Epa609Quiz({ questions }: { questions: Epa609Question[] }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [onlyMissed, setOnlyMissed] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter((q) => answers[q.id] === q.answerIndex).length;
  const pct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  const visible = onlyMissed
    ? questions.filter((q) => answers[q.id] !== undefined && answers[q.id] !== q.answerIndex)
    : questions;

  function resetAll() {
    setAnswers({});
    setOnlyMissed(false);
  }

  return (
    <section aria-label="Interactive EPA 609 practice test" style={{ marginTop: "1.5rem", marginBottom: "2.5rem" }}>
      <div
        className="article-callout"
        style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px" }}
      >
        <div>
          <strong>Progress:</strong> {answeredCount}/{questions.length} answered ·{" "}
          <strong>Score:</strong> {correctCount}/{answeredCount || 0} ({pct}% — target 84%+)
        </div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <button
            type="button"
            className="button"
            onClick={() => setOnlyMissed((v) => !v)}
            disabled={answeredCount === 0 || correctCount === answeredCount}
          >
            {onlyMissed ? "Show all 15 questions" : "Retry missed only"}
          </button>
          <button type="button" className="button" onClick={resetAll} disabled={answeredCount === 0}>
            Reset quiz
          </button>
        </div>
      </div>

      <div style={{ display: "grid", gap: "1.25rem", marginTop: "1.25rem" }}>
        {visible.map((q, idx) => {
          const picked = answers[q.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === q.answerIndex;
          return (
            <article
              key={q.id}
              style={{
                border: "1px solid var(--border, #d8e0ea)",
                borderRadius: "10px",
                padding: "1.25rem",
                background: "var(--surface, #fff)",
              }}
            >
              <p className="section-label" style={{ marginBottom: "0.35rem" }}>
                Question {idx + 1} · {q.topic}
              </p>
              <h3 style={{ marginTop: 0, marginBottom: "0.9rem", fontSize: "1.05rem", lineHeight: 1.45 }}>
                {q.prompt}
              </h3>
              <div style={{ display: "grid", gap: "0.5rem" }}>
                {q.choices.map((choice, cIdx) => {
                  const chosen = picked === cIdx;
                  const rightChoice = cIdx === q.answerIndex;
                  let borderColor = "var(--border, #d8e0ea)";
                  let background = "transparent";
                  if (isAnswered && rightChoice) {
                    borderColor = "#16a34a";
                    background = "rgba(22, 163, 74, 0.08)";
                  } else if (isAnswered && chosen && !rightChoice) {
                    borderColor = "#dc2626";
                    background = "rgba(220, 38, 38, 0.08)";
                  }
                  return (
                    <button
                      key={choice}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: cIdx }))}
                      style={{
                        textAlign: "left",
                        padding: "0.7rem 0.9rem",
                        borderRadius: "8px",
                        border: `1.5px solid ${borderColor}`,
                        background,
                        cursor: "pointer",
                        font: "inherit",
                        lineHeight: 1.45,
                      }}
                    >
                      <strong>{String.fromCharCode(65 + cIdx)}.</strong> {choice}
                    </button>
                  );
                })}
              </div>
              {isAnswered && (
                <div
                  style={{
                    marginTop: "0.9rem",
                    padding: "0.75rem 0.9rem",
                    borderRadius: "8px",
                    background: isCorrect ? "rgba(22, 163, 74, 0.08)" : "rgba(220, 38, 38, 0.07)",
                    fontSize: "0.94rem",
                  }}
                >
                  <strong>{isCorrect ? "Correct." : `Not quite — Answer is ${String.fromCharCode(65 + q.answerIndex)}.`}</strong>{" "}
                  {q.explanation}{" "}
                  <span style={{ opacity: 0.8 }}>({q.reference})</span>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
