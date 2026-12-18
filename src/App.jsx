import React, { useState } from "react";
import { defaultCampaign } from "./state/defaultCampaign";
import ContentTab from "./components/ContentTab";
import StylingTab from "./components/StylingTab";
import MobilePreview from "./components/MobilePreview";

export default function App() {
  const [activeTab, setActiveTab] = useState("content");
  const [content, setContent] = useState(defaultCampaign.content);
  const [styling, setStyling] = useState(defaultCampaign.styling);
  const [activeQIndex, setActiveQIndex] = useState(0);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <h1>Survey Campaign Builder</h1>
          <p>Appversal Frontend Assignment — Live React State Preview</p>
        </div>
        <div className="tab-switch">
          <button
            type="button"
            className={activeTab === "content" ? "active" : ""}
            onClick={() => setActiveTab("content")}
          >
            Content
          </button>
          <button
            type="button"
            className={activeTab === "styling" ? "active" : ""}
            onClick={() => setActiveTab("styling")}
          >
            Styling
          </button>
        </div>
      </header>

      <main className="workspace">
        <section className="builder-pane">
          {activeTab === "content" ? (
            <ContentTab
              content={content}
              setContent={setContent}
              activeQIndex={activeQIndex}
              setActiveQIndex={setActiveQIndex}
            />
          ) : (
            <StylingTab styling={styling} setStyling={setStyling} />
          )}
        </section>

        <aside className="preview-pane">
          <MobilePreview
            content={content}
            styling={styling}
            activeQIndex={activeQIndex}
            setActiveQIndex={setActiveQIndex}
          />
        </aside>
      </main>
    </div>
  );
}
