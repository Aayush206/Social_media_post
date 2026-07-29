import React, { useRef } from "react";
import { useComposer } from "../context/ComposerContext";

function guessKind(file) {
  if (file.type.startsWith("image/")) return file.type === "image/gif" ? "gif" : "image";
  if (file.type.startsWith("video/")) return "video";
  return "document";
}

export default function MediaPicker() {
  const { state, addAttachments, removeAttachment } = useComposer();
  const fileRef = useRef(null);

  function onPick(e) {
    const picked = Array.from(e.target.files || []).map((file) => ({
      uid: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      label: file.name,
      kind: guessKind(file),
      kb: Math.round(file.size / 1024),
    }));
    addAttachments(picked);
    e.target.value = "";
  }

  return (
    <div className="pc-media">
      <button type="button" className="pc-media__add" onClick={() => fileRef.current?.click()}>
        + Add media
      </button>
      <input ref={fileRef} type="file" multiple hidden onChange={onPick}
        accept="image/*,video/*,.pdf,.doc,.docx" />

      {state.attachments.length > 0 && (
        <ul className="pc-media__list">
          {state.attachments.map((a) => (
            <li key={a.uid} className="pc-media__item">
              <span className="pc-media__kind">{a.kind}</span>
              <span className="pc-media__label">{a.label}</span>
              <span className="pc-media__kb">{a.kb} KB</span>
              <button type="button" onClick={() => removeAttachment(a.uid)} aria-label={`remove ${a.label}`}>
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
