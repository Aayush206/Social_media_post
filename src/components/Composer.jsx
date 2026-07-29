import React, { useState } from "react";
import { useComposer } from "../context/ComposerContext";
import { usePostValidator } from "../hooks/usePostValidator";
import PlatformToggle from "./PlatformToggle";
import MediaPicker from "./MediaPicker";
import FeedbackList from "./FeedbackList";
import PreviewCard from "./PreviewCard";
import "./composer.css";

export default function Composer() {
  const { state, setBody, activePlatforms, reset } = useComposer();
  const { report, canPublish } = usePostValidator(state.body, state.attachments, activePlatforms);
  const [published, setPublished] = useState(false);
  const [previewKey, setPreviewKey] = useState(null);

  function handlePublish(e) {
    e.preventDefault();
    if (!canPublish) return;
    setPublished(true);
  }

  const previewPlatform =
    activePlatforms.find((p) => p.key === previewKey) || activePlatforms[0];

  return (
    <form className="pc-root" onSubmit={handlePublish}>
      <h2 className="pc-title">Compose</h2>

      <PlatformToggle />

      <textarea
        className="pc-textarea"
        rows={6}
        placeholder="Write your post..."
        value={state.body}
        onChange={(e) => {
          setBody(e.target.value);
          setPublished(false);
        }}
      />

      <MediaPicker />

      <FeedbackList platforms={activePlatforms} report={report} />

      {activePlatforms.length > 0 && (
        <div className="pc-preview-section">
          <div className="pc-preview-tabs">
            {activePlatforms.map((p) => (
              <button
                key={p.key}
                type="button"
                className={`pc-preview-tab ${previewPlatform?.key === p.key ? "pc-preview-tab--on" : ""}`}
                onClick={() => setPreviewKey(p.key)}
              >
                {p.name}
              </button>
            ))}
          </div>
          {previewPlatform && (
            <PreviewCard platform={previewPlatform} body={state.body} attachments={state.attachments} />
          )}
        </div>
      )}

      <div className="pc-actions">
        <button type="submit" className="pc-publish" disabled={!canPublish}>
          Publish
        </button>
        <button type="button" className="pc-clear" onClick={() => { reset(); setPublished(false); }}>
          Clear
        </button>
        {published && <span className="pc-published">Published ✓</span>}
      </div>
    </form>
  );
}
