import React from "react";
import { createQuestion } from "../state/defaultCampaign";

export default function ContentTab({ content, setContent, activeQIndex, setActiveQIndex }) {
  const handleCountChange = (nextCount) => {
    const count = Math.max(1, Math.min(20, Number(nextCount) || 1));
    const current = [...content.questions];

    if (count > current.length) {
      for (let i = current.length; i < count; i += 1) {
        current.push(createQuestion(i));
      }
    } else if (count < current.length) {
      current.length = count;
    }

    setContent({
      ...content,
      questionCount: count,
      questions: current,
    });

    if (activeQIndex >= count) {
      setActiveQIndex(count - 1);
    }
  };

  const updateQuestion = (index, updater) => {
    const next = content.questions.map((q, i) => (i === index ? updater(q) : q));
    setContent({ ...content, questions: next });
  };

  const currentQ = content.questions[activeQIndex] || content.questions[0];

  const handleMediaUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const isJson = file.name.toLowerCase().endsWith(".json");
    const reader = new FileReader();
    reader.onload = () => {
      setContent({
        ...content,
        thankYou: {
          ...content.thankYou,
          mediaUrl: String(reader.result || ""),
          mediaType: isJson ? "lottie" : "image",
          mediaName: file.name,
        },
      });
    };
    if (isJson) {
      reader.readAsText(file);
    } else {
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="panel-stack">
      <section className="card">
        <h3>A. Introduction Page</h3>
        <label className="field">
          <span>Number of Survey Pages / Questions</span>
          <input
            type="number"
            min={1}
            max={20}
            value={content.questionCount}
            onChange={(e) => handleCountChange(e.target.value)}
          />
        </label>
        <div className="chip-row">
          {content.questions.map((q, idx) => (
            <button
              key={q.id}
              type="button"
              className={idx === activeQIndex ? "chip active" : "chip"}
              onClick={() => setActiveQIndex(idx)}
            >
              Question {idx + 1}
            </button>
          ))}
        </div>
      </section>

      {currentQ && (
        <section className="card">
          <h3>B. Question {activeQIndex + 1} Page</h3>
          <label className="field">
            <span>Question Title</span>
            <input
              value={currentQ.title}
              onChange={(e) =>
                updateQuestion(activeQIndex, (q) => ({ ...q, title: e.target.value }))
              }
            />
          </label>
          <label className="field">
            <span>Subtitle / Description</span>
            <textarea
              rows={2}
              value={currentQ.subtitle}
              onChange={(e) =>
                updateQuestion(activeQIndex, (q) => ({ ...q, subtitle: e.target.value }))
              }
            />
          </label>

          <div className="field">
            <span>Options (min 2, unlimited)</span>
            {currentQ.options.map((opt, oIdx) => (
              <div key={oIdx} className="inline-row">
                <input
                  value={opt}
                  onChange={(e) =>
                    updateQuestion(activeQIndex, (q) => {
                      const options = [...q.options];
                      options[oIdx] = e.target.value;
                      return { ...q, options };
                    })
                  }
                />
                {currentQ.options.length > 2 && (
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() =>
                      updateQuestion(activeQIndex, (q) => ({
                        ...q,
                        options: q.options.filter((_, i) => i !== oIdx),
                      }))
                    }
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              className="btn-secondary"
              onClick={() =>
                updateQuestion(activeQIndex, (q) => ({
                  ...q,
                  options: [...q.options, `Option ${q.options.length + 1}`],
                }))
              }
            >
              + Add Option
            </button>
          </div>

          <label className="toggle-row">
            <input
              type="checkbox"
              checked={currentQ.allowAdditionalComment}
              onChange={(e) =>
                updateQuestion(activeQIndex, (q) => ({
                  ...q,
                  allowAdditionalComment: e.target.checked,
                }))
              }
            />
            <span>Enable Additional Comments</span>
          </label>

          <div className="sub-box">
            <strong>Conditional Logic (Mock)</strong>
            <label className="toggle-row">
              <input
                type="checkbox"
                checked={currentQ.logic.enabled}
                onChange={(e) =>
                  updateQuestion(activeQIndex, (q) => ({
                    ...q,
                    logic: { ...q.logic, enabled: e.target.checked },
                  }))
                }
              />
              <span>Enable Redirect Rule</span>
            </label>
            {currentQ.logic.enabled && (
              <div className="grid-2">
                <label className="field">
                  <span>If Option Selected</span>
                  <select
                    value={currentQ.logic.triggerOptionIndex}
                    onChange={(e) =>
                      updateQuestion(activeQIndex, (q) => ({
                        ...q,
                        logic: { ...q.logic, triggerOptionIndex: Number(e.target.value) },
                      }))
                    }
                  >
                    {currentQ.options.map((opt, i) => (
                      <option key={i} value={i}>
                        Option {i + 1}: {opt}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>Action</span>
                  <select
                    value={currentQ.logic.action}
                    onChange={(e) =>
                      updateQuestion(activeQIndex, (q) => ({
                        ...q,
                        logic: { ...q.logic, action: e.target.value },
                      }))
                    }
                  >
                    <option value="next">Next Question</option>
                    <option value="thank_you">Jump to Thank You</option>
                    <option value="url">Redirect to URL</option>
                  </select>
                </label>
              </div>
            )}
          </div>

          <label className="field">
            <span>CTA / Submit Button Text</span>
            <input
              value={currentQ.ctaText}
              onChange={(e) =>
                updateQuestion(activeQIndex, (q) => ({ ...q, ctaText: e.target.value }))
              }
            />
          </label>
        </section>
      )}

      <section className="card">
        <h3>C. Thank You Page</h3>
        <label className="toggle-row">
          <input
            type="checkbox"
            checked={content.thankYou.enabled}
            onChange={(e) =>
              setContent({
                ...content,
                thankYou: { ...content.thankYou, enabled: e.target.checked },
              })
            }
          />
          <span>Enable Thank You Page</span>
        </label>

        {content.thankYou.enabled && (
          <>
            <label className="field">
              <span>Upload Media (PNG, JPG, JPEG, GIF, Lottie JSON)</span>
              <input
                type="file"
                accept=".png,.jpg,.jpeg,.gif,.json,image/*,application/json"
                onChange={handleMediaUpload}
              />
              {content.thankYou.mediaName && (
                <small className="muted">Selected: {content.thankYou.mediaName}</small>
              )}
            </label>
            <label className="field">
              <span>Title</span>
              <input
                value={content.thankYou.title}
                onChange={(e) =>
                  setContent({
                    ...content,
                    thankYou: { ...content.thankYou, title: e.target.value },
                  })
                }
              />
            </label>
            <label className="field">
              <span>Subtitle</span>
              <input
                value={content.thankYou.subtitle}
                onChange={(e) =>
                  setContent({
                    ...content,
                    thankYou: { ...content.thankYou, subtitle: e.target.value },
                  })
                }
              />
            </label>
            <div className="grid-2">
              <label className="field">
                <span>CTA Button Text</span>
                <input
                  value={content.thankYou.ctaText}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      thankYou: { ...content.thankYou, ctaText: e.target.value },
                    })
                  }
                />
              </label>
              <label className="field">
                <span>Redirect URL</span>
                <input
                  value={content.thankYou.redirectUrl}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      thankYou: { ...content.thankYou, redirectUrl: e.target.value },
                    })
                  }
                />
              </label>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
