"use client";

import { useState } from "react";
import { GitCommit, Copy, Check, Info } from "lucide-react";
import { Button } from "../ui/button";

const CommitMessageGenerator = () => {
  const [type, setType] = useState("feat");
  const [scope, setScope] = useState("");
  const [subject, setSubject] = useState("");
  const [copied, setCopied] = useState(false);

  const types = [
    { id: "feat", label: "feat", desc: "A new feature" },
    { id: "fix", label: "fix", desc: "A bug fix" },
    { id: "docs", label: "docs", desc: "Documentation changes" },
    { id: "style", label: "style", desc: "Changes that do not affect the meaning of the code" },
    { id: "refactor", label: "refactor", desc: "A code change that neither fixes a bug nor adds a feature" },
    { id: "perf", label: "perf", desc: "A code change that improves performance" },
    { id: "test", label: "test", desc: "Adding missing tests or correcting existing tests" },
    { id: "chore", label: "chore", desc: "Changes to the build process or auxiliary tools" },
  ];

  const fullMessage = `${type}${scope ? `(${scope})` : ""}: ${subject}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-6">
        <div className="space-y-2">
            <label className="text-sm font-bold text-muted-foreground ml-1">Type</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {types.map((t) => (
                    <button
                        key={t.id}
                        onClick={() => setType(t.id)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                            type === t.id 
                            ? "bg-primary/10 border-primary text-primary" 
                            : "bg-background border-border text-muted-foreground hover:border-primary/40"
                        }`}
                    >
                        {t.label}
                    </button>
                ))}
            </div>
            <p className="text-[10px] text-muted-foreground italic px-1 mt-1">
                {types.find(t => t.id === type)?.desc}
            </p>
        </div>

        <div className="grid sm:grid-cols-[200px_1fr] gap-4">
            <div className="space-y-2">
                <label className="text-sm font-bold text-muted-foreground ml-1">Scope</label>
                <input 
                    type="text" 
                    value={scope} 
                    onChange={(e) => setScope(e.target.value)}
                    placeholder="ui, auth, api..."
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors text-sm font-mono"
                />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-bold text-muted-foreground ml-1">Description</label>
                <input 
                    type="text" 
                    value={subject} 
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="What did you change?"
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors text-sm"
                />
            </div>
        </div>
      </div>

      <div className="bg-muted/50 p-6 md:p-8 rounded-3xl border border-border space-y-6">
        <div className="flex items-center gap-2 mb-4">
            <GitCommit className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Git Commit Preview</span>
        </div>
        
        {subject ? (
            <div className="bg-background border border-border p-4 md:p-6 rounded-2xl font-mono text-base md:text-lg font-bold text-foreground break-all">
                {fullMessage}
            </div>
        ) : (
            <div className="text-muted-foreground italic py-4">Enter a description to see the preview...</div>
        )}

        <Button 
            onClick={handleCopy} 
            disabled={!subject}
            className="w-full h-12 md:h-14 rounded-2xl text-base md:text-lg font-bold gap-3 shadow-lg hover:shadow-primary/20 transition-all"
        >
            {copied ? <Check className="w-5 h-5 md:w-6 md:h-6" /> : <Copy className="w-5 h-5 md:w-6 md:h-6" />}
            {copied ? "Copied!" : "Copy Commit Message"}
        </Button>
      </div>

      <div className="flex items-start gap-3 bg-primary/5 p-4 rounded-2xl">
        <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
        <p className="text-xs text-muted-foreground leading-relaxed">
            Following <strong>Conventional Commits</strong> makes your git history readable and automated tools run smoother.
        </p>
      </div>
    </div>
  );
};

export default CommitMessageGenerator;
