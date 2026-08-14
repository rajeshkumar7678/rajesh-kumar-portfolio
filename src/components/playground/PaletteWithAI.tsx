"use client";

import { useState } from "react";

import ColorPaletteGenerator from "./ColorPaletteGenerator";
import PollinationsImageGenerator from "./PollinationsImageGenerator";

const PaletteWithAI = () => {
  const [active, setActive] = useState("palette");

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Simple tab switcher */}
      <div className="flex gap-4">
        <button
          onClick={() => setActive("palette")}
          className={`px-4 py-2 rounded-xl ${active === "palette" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
        >
          Palette
        </button>
        <button
          onClick={() => setActive("ai")}
          className={`px-4 py-2 rounded-xl ${active === "ai" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
        >
          AI Image Generator
        </button>
      </div>

      <div>{active === "palette" ? <ColorPaletteGenerator /> : <PollinationsImageGenerator />}</div>
    </div>
  );
};

export default PaletteWithAI;
