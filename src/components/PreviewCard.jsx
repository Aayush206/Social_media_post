import React from "react";

/**
 * Renders a rough mock-up of how the post will appear on the given
 * platform. Purely cosmetic, but demonstrates composing state into
 * a different kind of view than the validation cards.
 */
export default function PreviewCard({ platform, body, attachments }) {
  const truncated =
    body.length > platform.maxChars ? body.slice(0, platform.maxChars) + "…" : body;

  return (
    <div className="pc-preview" style={{ "--accent": platform.accent }}>
      <div className="pc-preview__header">
        <div className="pc-preview__avatar" />
        <div>
          <div className="pc-preview__name">Your Name</div>
          <div className="pc-preview__platform">{platform.name}</div>
        </div>
      </div>
      <p className="pc-preview__body">{truncated || <em>Nothing to preview yet.</em>}</p>
      {attachments.length > 0 && (
        <div className="pc-preview__media">
          {attachments.slice(0, platform.maxAttachments).map((a) => (
            <div key={a.uid} className="pc-preview__thumb">
              {a.kind}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
