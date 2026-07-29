import React from "react";

export default function FeedbackList({ platforms, report }) {
  if (platforms.length === 0) {
    return <p className="pc-feedback__empty">Pick a platform above to check limits.</p>;
  }

  return (
    <div className="pc-feedback-grid">
      {platforms.map((platform) => {
        const r = report[platform.key];
        if (!r) return null;
        const pct = Math.min(100, (r.length / r.limit) * 100);
        const state = r.problems.length ? "bad" : r.ready ? "good" : "neutral";

        return (
          <div key={platform.key} className={`pc-card pc-card--${state}`} style={{ "--accent": platform.accent }}>
            <div className="pc-card__top">
              <strong>{platform.name}</strong>
              <div className="pc-ring">
                <svg width="26" height="26" viewBox="0 0 26 26">
                  <circle cx="13" cy="13" r="11" className="pc-ring__bg" />
                  <circle cx="13" cy="13" r="11" className="pc-ring__fg"
                    style={{
                      strokeDasharray: 2 * Math.PI * 11,
                      strokeDashoffset: 2 * Math.PI * 11 * (1 - pct / 100),
                    }} />
                </svg>
                <span>{r.length}/{r.limit}</span>
              </div>
            </div>
            <div className="pc-card__stats">
              <span>Tags {r.tagCount}/{r.tagLimit}</span>
              <span>Media {r.attachmentCount}/{r.attachmentLimit}</span>
            </div>
            {r.problems.map((p, i) => <p key={`p${i}`} className="pc-msg pc-msg--bad">⚠ {p}</p>)}
            {r.notices.map((n, i) => <p key={`n${i}`} className="pc-msg pc-msg--neutral">ⓘ {n}</p>)}
            {r.ready && <p className="pc-msg pc-msg--good">✓ Meets all requirements</p>}
          </div>
        );
      })}
    </div>
  );
}
