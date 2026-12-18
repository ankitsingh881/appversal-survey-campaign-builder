import React from "react";

export default function StylingTab({ styling, setStyling }) {
  const setPath = (section, key, value) => {
    setStyling({
      ...styling,
      [section]: {
        ...styling[section],
        [key]: value,
      },
    });
  };

  return (
    <div className="panel-stack">
      <section className="card">
        <h3>Appearance & Backdrop</h3>
        <div className="grid-2">
          <label className="field">
            <span>Card Background</span>
            <input
              type="color"
              value={styling.appearance.bgColor}
              onChange={(e) => setPath("appearance", "bgColor", e.target.value)}
            />
          </label>
          <label className="field">
            <span>Backdrop Color</span>
            <input
              type="color"
              value={styling.appearance.backdropColor}
              onChange={(e) => setPath("appearance", "backdropColor", e.target.value)}
            />
          </label>
          <label className="field">
            <span>Backdrop Opacity (0–1)</span>
            <input
              type="number"
              step="0.05"
              min="0"
              max="1"
              value={styling.appearance.backdropOpacity}
              onChange={(e) =>
                setPath("appearance", "backdropOpacity", Number(e.target.value))
              }
            />
          </label>
          <label className="field">
            <span>Delay (sec)</span>
            <input
              type="number"
              min="0"
              value={styling.appearance.delaySec}
              onChange={(e) => setPath("appearance", "delaySec", Number(e.target.value))}
            />
          </label>
        </div>
        <div className="grid-4">
          {["tl", "tr", "bl", "br"].map((corner) => (
            <label key={corner} className="field">
              <span>Radius {corner.toUpperCase()}</span>
              <input
                type="number"
                value={styling.appearance.radius[corner]}
                onChange={(e) =>
                  setStyling({
                    ...styling,
                    appearance: {
                      ...styling.appearance,
                      radius: {
                        ...styling.appearance.radius,
                        [corner]: Number(e.target.value),
                      },
                    },
                  })
                }
              />
            </label>
          ))}
        </div>
      </section>

      <section className="card">
        <h3>Question Title & Subtitle</h3>
        <div className="grid-2">
          <label className="field">
            <span>Title Color</span>
            <input
              type="color"
              value={styling.questionTitle.color}
              onChange={(e) => setPath("questionTitle", "color", e.target.value)}
            />
          </label>
          <label className="field">
            <span>Title Size (px)</span>
            <input
              type="number"
              value={styling.questionTitle.fontSize}
              onChange={(e) => setPath("questionTitle", "fontSize", Number(e.target.value))}
            />
          </label>
          <label className="field">
            <span>Title Align</span>
            <select
              value={styling.questionTitle.align}
              onChange={(e) => setPath("questionTitle", "align", e.target.value)}
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>
          </label>
          <label className="field">
            <span>Subtitle Color</span>
            <input
              type="color"
              value={styling.subtitle.color}
              onChange={(e) => setPath("subtitle", "color", e.target.value)}
            />
          </label>
        </div>
        <div className="inline-row">
          <label className="toggle-row">
            <input
              type="checkbox"
              checked={styling.questionTitle.italic}
              onChange={(e) => setPath("questionTitle", "italic", e.target.checked)}
            />
            <span>Italic</span>
          </label>
          <label className="toggle-row">
            <input
              type="checkbox"
              checked={styling.questionTitle.underline}
              onChange={(e) => setPath("questionTitle", "underline", e.target.checked)}
            />
            <span>Underline</span>
          </label>
        </div>
      </section>

      <section className="card">
        <h3>Option List & Selected State</h3>
        <div className="grid-2">
          <label className="field">
            <span>Layout Style</span>
            <select
              value={styling.optionList.layout}
              onChange={(e) => setPath("optionList", "layout", e.target.value)}
            >
              <option value="radio">Radio Style</option>
              <option value="checkbox">Checkbox Style</option>
              <option value="filled">Filled Option</option>
              <option value="cards">Alternative Cards</option>
            </select>
          </label>
          <label className="field">
            <span>Option Radius (px)</span>
            <input
              type="number"
              value={styling.optionList.radius}
              onChange={(e) => setPath("optionList", "radius", Number(e.target.value))}
            />
          </label>
          <label className="field">
            <span>Selected Bg</span>
            <input
              type="color"
              value={styling.optionList.selected.bgColor}
              onChange={(e) =>
                setStyling({
                  ...styling,
                  optionList: {
                    ...styling.optionList,
                    selected: { ...styling.optionList.selected, bgColor: e.target.value },
                  },
                })
              }
            />
          </label>
          <label className="field">
            <span>Selected Border</span>
            <input
              type="color"
              value={styling.optionList.selected.borderColor}
              onChange={(e) =>
                setStyling({
                  ...styling,
                  optionList: {
                    ...styling.optionList,
                    selected: { ...styling.optionList.selected, borderColor: e.target.value },
                  },
                })
              }
            />
          </label>
        </div>
      </section>

      <section className="card">
        <h3>CTA & Cross Button</h3>
        <div className="grid-2">
          <label className="field">
            <span>CTA Background</span>
            <input
              type="color"
              value={styling.cta.bgColor}
              onChange={(e) => setPath("cta", "bgColor", e.target.value)}
            />
          </label>
          <label className="field">
            <span>CTA Text Color</span>
            <input
              type="color"
              value={styling.cta.textColor}
              onChange={(e) => setPath("cta", "textColor", e.target.value)}
            />
          </label>
          <label className="toggle-row">
            <input
              type="checkbox"
              checked={styling.cta.fullWidth}
              onChange={(e) => setPath("cta", "fullWidth", e.target.checked)}
            />
            <span>CTA Full Width</span>
          </label>
          <label className="toggle-row">
            <input
              type="checkbox"
              checked={styling.crossButton.enabled}
              onChange={(e) =>
                setStyling({
                  ...styling,
                  crossButton: { ...styling.crossButton, enabled: e.target.checked },
                })
              }
            />
            <span>Show Cross Button</span>
          </label>
        </div>
      </section>
    </div>
  );
}
