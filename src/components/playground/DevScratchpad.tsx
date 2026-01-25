"use client";

import { useState, useEffect } from "react";
import { StickyNote, Trash2, Save, Download } from "lucide-react";
import { Button } from "../ui/button";

const DevScratchpad = () => {
  const [content, setContent] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("dev-playground-scratchpad");
    if (saved) setContent(saved);
  }, []);

  const handleSave = () => {
    localStorage.setItem("dev-playground-scratchpad", content);
    alert("Saved to local storage!");
  };

  const handleClear = () => {
    if (confirm("Clear scratchpad?")) {
        setContent("");
        localStorage.removeItem("dev-playground-scratchpad");
    }
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `scratchpad-${new Date().toISOString().slice(0, 10)}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="relative group">
        <StickyNote className="absolute left-4 md:left-6 top-4 md:top-6 w-5 h-5 text-primary/30 group-focus-within:text-primary transition-colors" />
        <textarea 
            value={content} 
            onChange={(e) => setContent(e.target.value)}
            placeholder="Type your ideas, temporary code snippets, or to-do's here... Saves in your browser!"
            className="w-full min-h-[300px] md:min-h-[400px] bg-background border border-border rounded-3xl p-6 md:p-8 pl-12 md:pl-14 font-mono text-sm outline-none focus:border-primary transition-all focus:shadow-[0_0_20px_rgba(45,212,191,0.05)] resize-none"
        />
      </div>

      <div className="flex flex-wrap gap-3 items-center justify-between">
        <div className="flex gap-2">
            <Button onClick={handleSave} className="rounded-xl gap-2 px-6">
                <Save className="w-4 h-4" />
                Save
            </Button>
            <Button variant="outline" onClick={handleDownload} className="rounded-xl gap-2">
                <Download className="w-4 h-4" />
                Export .txt
            </Button>
        </div>
        <Button variant="ghost" onClick={handleClear} className="rounded-xl gap-2 text-red-500 hover:bg-red-500/10 hover:text-red-600 transition-colors">
            <Trash2 className="w-4 h-4" />
            Clear
        </Button>
      </div>

      <div className="bg-primary/5 p-4 rounded-2xl flex items-center gap-3">
        <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
        <p className="text-xs text-muted-foreground">This content is stored in your <strong>localStorage</strong> and will persist even if you close the tab.</p>
      </div>
    </div>
  );
};

export default DevScratchpad;
