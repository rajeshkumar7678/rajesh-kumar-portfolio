"use client";

import { useState } from "react";
import { Cpu, Code2, Sparkles, AlertCircle } from "lucide-react";
import { Button } from "../ui/button";

const CodeExplainer = () => {
  const [code, setCode] = useState("async function fetchUser(id) {\n  const res = await fetch(`/api/user/${id}`);\n  return res.json();\n}");
  const [explanation, setExplanation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const explainCode = () => {
    setLoading(true);
    setExplanation(null);
    
    // Simulate AI "thinking"
    setTimeout(() => {
        let result = "";
        const lowerCode = code.toLowerCase();

        if (lowerCode.includes("fetch") || lowerCode.includes("axios")) {
            result += "Network Request: This code is performing an asynchronous request to an external resource. ";
        }
        if (lowerCode.includes("map(")) {
            result += "Iteration: It uses the .map() method to transform an array into a new one. ";
        }
        if (lowerCode.includes("useeffect")) {
            result += "React Lifecycle: This is a Hook that handles side effects (like data fetching or subscriptions). ";
        }
        if (lowerCode.includes("usestate")) {
            result += "React State: This Hook allows you to add state variables to functional components. ";
        }
        if (lowerCode.includes("async") || lowerCode.includes("await")) {
            result += "Asynchronous Logic: The code uses async/await to handle operations without blocking the main thread. ";
        }
        if (lowerCode.includes("if (") || lowerCode.includes("switch")) {
            result += "Conditional Logic: It branches execution based on specific criteria. ";
        }

        if (!result) {
            result = "Generic Code Block: This looks like standard application logic. It likely defines variables or functions to perform a specific task.";
        }

        setExplanation(result + "\n\n(Note: This is an AI-Lite pattern-based explanation.)");
        setLoading(false);
    }, 800);
  };

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-primary" />
                    <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Source Code</span>
                </div>
            </div>
            <textarea 
                value={code} 
                onChange={(e) => setCode(e.target.value)}
                placeholder="Paste your JS/React code here..."
                className="w-full min-h-[300px] bg-background border border-border rounded-2xl p-6 font-mono text-xs outline-none focus:border-primary transition-colors resize-none"
            />
            <Button onClick={explainCode} className="w-full h-12 rounded-xl gap-2 font-bold shadow-lg hover:shadow-primary/20">
                <Sparkles className="w-4 h-4" />
                Explain with AI-Lite
            </Button>
        </div>

        <div className="space-y-4">
            <div className="flex items-center gap-2 px-1">
                <Cpu className="w-4 h-4 text-primary" />
                <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">AI Analysis</span>
            </div>
            <div className="min-h-[300px] bg-muted/30 border border-border border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center">
                {loading ? (
                    <div className="flex flex-col items-center gap-4 text-primary animate-pulse">
                        <Sparkles className="w-12 h-12" />
                        <p className="font-bold">Analyzing patterns...</p>
                    </div>
                ) : explanation ? (
                    <div className="text-left animate-in fade-in slide-in-from-bottom-2 duration-500">
                        <p className="text-foreground leading-relaxed text-lg font-medium">
                            {explanation}
                        </p>
                    </div>
                ) : (
                    <div className="opacity-30">
                        <Cpu className="w-16 h-16 mx-auto mb-4" />
                        <p className="text-sm font-bold">Paste code and click explain</p>
                    </div>
                )}
            </div>
            <div className="bg-orange-500/5 border border-orange-500/10 p-3 rounded-xl flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                <p className="text-[10px] text-orange-500/80 leading-tight italic">
                    This uses pattern recognition for demonstration. In a production app, this would connect to an LLM API.
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CodeExplainer;
