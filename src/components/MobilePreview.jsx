import React, { useState } from "react";

export default function MobilePreview({ content, styling, activeQIndex, setActiveQIndex }) {
  const [selectedByQ, setSelectedByQ] = useState({});
  const [commentsByQ, setCommentsByQ] = useState({});
  const [showThankYou, setShowThankYou] = useState(false);
  const [closed, setClosed] = useState(false);
  const [logicNotice, setLogicNotice] = useState("");

  const questions = content.questions;
  const currentQ = questions[activeQIndex] || questions[0];
  const selectedOpt = selectedByQ[currentQ?.id];

  const cardStyle = {
    backgroundColor: styling.appearance.bgColor,
    borderTopLeftRadius: styling.appearance.radius.tl,
    borderTopRightRadius: styling.appearance.radius.tr,
    borderBottomLeftRadius: styling.appearance.radius.bl,
    borderBottomRightRadius: styling.appearance.radius.br,
  };

  const handleSelectOption = (idx) => {
    if (!currentQ) return;
    setSelectedByQ((prev) => ({ ...prev, [currentQ.id]: idx }));
    setLogicNotice("");
  };

  const handleCtaClick = () => {
    if (!currentQ) return;
    if (currentQ.logic.enabled && selectedOpt === currentQ.logic.triggerOptionIndex) {
      if (currentQ.logic.action === "url" && currentQ.logic.redirectUrl) {
        window.open(currentQ.logic.redirectUrl, "_blank", "noopener,noreferrer");
        return;
      }
      if (currentQ.logic.action === "thank_you" && content.thankYou.enabled) {
        setShowThankYou(true);
        return;
      }
    }

    if (activeQIndex < questions.length - 1) {
      setActiveQIndex(activeQIndex + 1);
      setLogicNotice("Moved to next question.");
    } else if (content.thankYou.enabled) {
      setShowThankYou(true);
    } else {
      setLogicNotice("Survey completed (Thank You page disabled).");
    }
  };

  return (
    <div className="preview-stage">
      <div className="device-frame">
        <div className="device-notch" />
        <div
          className="backdrop-area"
          style={{
            backgroundColor: styling.appearance.backdropColor,
            opacity: closed ? 0.2 : 1,
          }}
        >
          {closed ? (
            <div className="reopen-box">
              <p>Campaign dismissed</p>
              <button type="button" className="btn-secondary" onClick={() => setClosed(false)}>
                Reopen Preview
              </button>
            </div>
          ) : (
            <div className="survey-sheet" style={cardStyle}>
              {styling.crossButton.enabled && (
                <div
                  className="cross-row"
                  style={{
                    margin: `${styling.crossButton.margin.top}px ${styling.crossButton.margin.right}px ${styling.crossButton.margin.bottom}px ${styling.crossButton.margin.left}px`,
                  }}
                >
                  <button
                    type="button"
                    aria-label="Close"
                    onClick={() => setClosed(true)}
                    style={{
                      width: styling.crossButton.size,
                      height: styling.crossButton.size,
                      color: styling.crossButton.crossColor,
                      backgroundColor: styling.crossButton.fillColor,
                      border: `1px solid ${styling.crossButton.strokeColor}`,
                      borderRadius: styling.crossButton.style === "circle" ? "999px" : "6px",
                    }}
                  >
                    ✕
                  </button>
                </div>
              )}

              {showThankYou && content.thankYou.enabled ? (
                <div className="thank-you-view">
                  {content.thankYou.mediaUrl && content.thankYou.mediaType === "image" && (
                    <img
                      src={content.thankYou.mediaUrl}
                      alt="Thank you media"
                      style={{
                        width: styling.thankYou.image.width,
                        height: styling.thankYou.image.height,
                        objectFit: "contain",
                      }}
                    />
                  )}
                  {content.thankYou.mediaUrl && content.thankYou.mediaType === "lottie" && (
                    <div className="lottie-badge">Lottie JSON Loaded ({content.thankYou.mediaName})</div>
                  )}
                  <h4
                    style={{
                      color: styling.thankYou.title.color,
                      fontSize: styling.thankYou.title.fontSize,
                      textAlign: styling.thankYou.title.align,
                    }}
                  >
                    {content.thankYou.title}
                  </h4>
                  <p
                    style={{
                      color: styling.thankYou.subtitle.color,
                      fontSize: styling.thankYou.subtitle.fontSize,
                      textAlign: styling.thankYou.subtitle.align,
                    }}
                  >
                    {content.thankYou.subtitle}
                  </p>
                  <a
                    href={content.thankYou.redirectUrl || "#"}
                    target="_blank"
                    rel="noreferrer"
                    className="cta-link"
                    style={{
                      backgroundColor: styling.thankYou.button.bgColor,
                      color: styling.thankYou.button.textColor,
                      borderRadius: styling.thankYou.button.radius,
                      width: styling.thankYou.button.fullWidth ? "100%" : "auto",
                    }}
                  >
                    {content.thankYou.ctaText}
                  </a>
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => {
                      setShowThankYou(false);
                      setActiveQIndex(0);
                    }}
                  >
                    Restart Preview
                  </button>
                </div>
              ) : (
                currentQ && (
                  <div>
                    <div className="step-pill">
                      Step {activeQIndex + 1} of {questions.length}
                    </div>
                    <h4
                      style={{
                        color: styling.questionTitle.color,
                        fontFamily: styling.questionTitle.fontFamily,
                        fontSize: styling.questionTitle.fontSize,
                        fontWeight: styling.questionTitle.fontWeight,
                        fontStyle: styling.questionTitle.italic ? "italic" : "normal",
                        textDecoration: styling.questionTitle.underline ? "underline" : "none",
                        textAlign: styling.questionTitle.align,
                        margin: `${styling.questionTitle.margin.top}px ${styling.questionTitle.margin.right}px ${styling.questionTitle.margin.bottom}px ${styling.questionTitle.margin.left}px`,
                      }}
                    >
                      {currentQ.title}
                    </h4>
                    <p
                      style={{
                        color: styling.subtitle.color,
                        fontSize: styling.subtitle.fontSize,
                        textAlign: styling.subtitle.align,
                        marginBottom: styling.subtitle.margin.bottom,
                      }}
                    >
                      {currentQ.subtitle}
                    </p>

                    <div
                      className="options-list"
                      style={{ gap: styling.optionList.optionSpacing }}
                    >
                      {currentQ.options.map((opt, idx) => {
                        const isSelected = selectedOpt === idx;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleSelectOption(idx)}
                            className="option-btn"
                            style={{
                              minHeight: styling.optionList.height,
                              borderRadius: styling.optionList.radius,
                              gap: styling.optionList.bulletSpacing,
                              backgroundColor: isSelected
                                ? styling.optionList.selected.bgColor
                                : styling.optionList.unselected.bgColor,
                              color: isSelected
                                ? styling.optionList.selected.textColor
                                : styling.optionList.unselected.textColor,
                              border: `${
                                isSelected
                                  ? styling.optionList.selected.borderWidth
                                  : styling.optionList.unselected.borderWidth
                              }px solid ${
                                isSelected
                                  ? styling.optionList.selected.borderColor
                                  : styling.optionList.unselected.borderColor
                              }`,
                              fontWeight: isSelected
                                ? styling.optionList.selected.fontWeight
                                : styling.optionList.unselected.fontWeight,
                              textAlign: styling.optionList.selected.align,
                            }}
                          >
                            <span className="bullet">
                              {styling.optionList.layout === "checkbox"
                                ? isSelected
                                  ? "☑"
                                  : "☐"
                                : isSelected
                                ? "◉"
                                : "○"}
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {currentQ.allowAdditionalComment && (
                      <textarea
                        rows={2}
                        placeholder={currentQ.commentPlaceholder}
                        value={commentsByQ[currentQ.id] || ""}
                        onChange={(e) =>
                          setCommentsByQ((prev) => ({
                            ...prev,
                            [currentQ.id]: e.target.value,
                          }))
                        }
                        style={{
                          width: "100%",
                          marginTop: 12,
                          padding: 8,
                          borderRadius: 8,
                          border: `${styling.comment.borderWidth}px solid ${styling.comment.borderColor}`,
                          backgroundColor: styling.comment.bgColor,
                          color: styling.comment.textColor,
                          fontSize: styling.comment.fontSize,
                        }}
                      />
                    )}

                    <div
                      style={{
                        display: "flex",
                        justifyContent:
                          styling.cta.align === "left"
                            ? "flex-start"
                            : styling.cta.align === "right"
                            ? "flex-end"
                            : "center",
                        marginTop: styling.cta.margin.top,
                      }}
                    >
                      <button
                        type="button"
                        onClick={handleCtaClick}
                        style={{
                          width: styling.cta.fullWidth ? "100%" : styling.cta.width,
                          height: styling.cta.height,
                          backgroundColor: styling.cta.bgColor,
                          color: styling.cta.textColor,
                          border: `${styling.cta.borderWidth}px solid ${styling.cta.borderColor}`,
                          borderRadius: `${styling.cta.radius.tl}px ${styling.cta.radius.tr}px ${styling.cta.radius.br}px ${styling.cta.radius.bl}px`,
                          fontWeight: styling.cta.fontWeight,
                          fontStyle: styling.cta.italic ? "italic" : "normal",
                          cursor: "pointer",
                        }}
                      >
                        {currentQ.ctaText}
                      </button>
                    </div>
                    {logicNotice && <p className="logic-note">{logicNotice}</p>}
                  </div>
                )
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
