import React from "react";
import { PLATFORM_LIMITS } from "../constants/platforms";
import { useComposer } from "../context/ComposerContext";

export default function PlatformToggle() {
  const { state, togglePlatform } = useComposer();

  return (
    <div className="pc-toggle-row">
      {PLATFORM_LIMITS.map((platform) => {
        const active = state.activePlatformKeys.includes(platform.key);
        return (
          <button
            key={platform.key}
            type="button"
            className={`pc-toggle ${active ? "pc-toggle--on" : ""}`}
            style={{ "--accent": platform.accent }}
            onClick={() => togglePlatform(platform.key)}
          >
            {platform.name}
          </button>
        );
      })}
    </div>
  );
}
