import React from "react";
import { ComposerProvider } from "./context/ComposerContext";
import Composer from "./components/Composer";

export default function App() {
  return (
    <div style={{ minHeight: "100vh", background: "#eef0f4", padding: "40px 16px" }}>
      <ComposerProvider>
        <Composer />
      </ComposerProvider>
    </div>
  );
}
