import React, { createContext, useContext, useReducer } from "react";
import { PLATFORM_LIMITS } from "../constants/platforms";

const ComposerContext = createContext(null);

const initialState = {
  body: "",
  attachments: [],
  activePlatformKeys: ["x"],
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_BODY":
      return { ...state, body: action.payload };
    case "TOGGLE_PLATFORM": {
      const has = state.activePlatformKeys.includes(action.payload);
      return {
        ...state,
        activePlatformKeys: has
          ? state.activePlatformKeys.filter((k) => k !== action.payload)
          : [...state.activePlatformKeys, action.payload],
      };
    }
    case "ADD_ATTACHMENTS":
      return { ...state, attachments: [...state.attachments, ...action.payload] };
    case "REMOVE_ATTACHMENT":
      return {
        ...state,
        attachments: state.attachments.filter((a) => a.uid !== action.payload),
      };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

export function ComposerProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const activePlatforms = PLATFORM_LIMITS.filter((p) =>
    state.activePlatformKeys.includes(p.key)
  );

  const value = {
    state,
    dispatch,
    activePlatforms,
    setBody: (text) => dispatch({ type: "SET_BODY", payload: text }),
    togglePlatform: (key) => dispatch({ type: "TOGGLE_PLATFORM", payload: key }),
    addAttachments: (items) => dispatch({ type: "ADD_ATTACHMENTS", payload: items }),
    removeAttachment: (uid) => dispatch({ type: "REMOVE_ATTACHMENT", payload: uid }),
    reset: () => dispatch({ type: "RESET" }),
  };

  return <ComposerContext.Provider value={value}>{children}</ComposerContext.Provider>;
}

export function useComposer() {
  const ctx = useContext(ComposerContext);
  if (!ctx) throw new Error("useComposer must be used inside a ComposerProvider");
  return ctx;
}
