"use client";

import { useState } from "react";
import { Zap, Clock, Maximize, TrendingUp, Info } from "lucide-react";
import { m } from "framer-motion";

const ComplexityVisualizer = () => {
  const [selectedAlgo, setSelectedAlgo] = useState("binary");

  const algorithms = [
    { 
        id: "array", 
        name: "Array Access", 
        time: "O(1)", 
        space: "O(1)", 
        desc: "Accessing an element in an array by index is constant time.",
        color: "text-green-500",
        bg: "bg-green-500/10"
    },
    { 
        id: "binary", 
        name: "Binary Search", 
        time: "O(log n)", 
        space: "O(1)", 
        desc: "Efficient for sorted arrays. Divides search range in half each step.",
        color: "text-emerald-500",
        bg: "bg-emerald-500/10"
    },
    { 
        id: "linear", 
        name: "Linear Search", 
        time: "O(n)", 
        space: "O(1)", 
        desc: "Checking every item in a list from start to finish.",
        color: "text-blue-500",
        bg: "bg-blue-500/10"
    },
    { 
        id: "quicksort", 
        name: "Quicksort", 
        time: "O(n log n)", 
        space: "O(log n)", 
        desc: "Efficient divide and conquer sorting algorithm.",
        color: "text-purple-500",
        bg: "bg-purple-500/10"
    },
    { 
        id: "bubble", 
        name: "Bubble Sort", 
        time: "O(n²)", 
        space: "O(1)", 
        desc: "Comparison-based sort. Moves larger elements to the end repeatedly.",
        color: "text-orange-500",
        bg: "bg-orange-500/10"
    },
    { 
        id: "fib", 
        name: "Recursive Fib", 
        time: "O(2ⁿ)", 
        space: "O(n)", 
        desc: "Computing Fibonacci numbers recursively without memoization.",
        color: "text-red-500",
        bg: "bg-red-500/10"
    },
  ];

  const current = algorithms.find(a => a.id === selectedAlgo) || algorithms[0];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {algorithms.map((algo) => (
            <button
                key={algo.id}
                onClick={() => setSelectedAlgo(algo.id)}
                className={`p-4 rounded-2xl border text-left transition-all ${
                    selectedAlgo === algo.id 
                    ? `bg-muted border-primary shadow-sm` 
                    : "bg-card border-border hover:border-primary/40"
                }`}
            >
                <h5 className={`text-xs font-bold uppercase tracking-widest mb-1 ${selectedAlgo === algo.id ? "text-primary" : "text-muted-foreground"}`}>{algo.id}</h5>
                <p className="text-sm font-bold truncate">{algo.name}</p>
            </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_300px] gap-8">
        <div className="bg-muted/30 p-6 md:p-8 rounded-3xl lg:rounded-[2.5rem] border border-border flex flex-col justify-center">
            <div className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-2xl font-black">{current.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${current.bg} ${current.color}`}>
                        {current.time}
                    </span>
                </div>
                <p className="text-muted-foreground text-sm md:text-lg italic leading-relaxed">
                    &quot;{current.desc}&quot;
                </p>
            </div>

            <div className="grid grid-cols-2 gap-3 md:gap-4">
                <div className="bg-background border border-border p-3 md:p-4 rounded-xl md:rounded-2xl">
                    <div className="flex items-center gap-2 mb-2 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Time Complexity</span>
                    </div>
                    <div className={`text-xl md:text-2xl font-black ${current.color}`}>{current.time}</div>
                </div>
                <div className="bg-background border border-border p-3 md:p-4 rounded-xl md:rounded-2xl">
                    <div className="flex items-center gap-2 mb-2 text-muted-foreground">
                        <Maximize className="w-4 h-4" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Space Complexity</span>
                    </div>
                    <div className="text-xl md:text-2xl font-black text-foreground">{current.space}</div>
                </div>
            </div>
        </div>

        <div className="space-y-4">
            <div className="bg-card border border-border rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-6">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    <span className="text-xs font-bold uppercase tracking-widest">Growth Comparison</span>
                </div>
                
                <div className="space-y-4">
                    {[
                        { label: "Constant", val: "O(1)", scale: 10, color: "bg-green-500" },
                        { label: "Logarithmic", val: "O(log n)", scale: 20, color: "bg-emerald-500" },
                        { label: "Linear", val: "O(n)", scale: 40, color: "bg-blue-500" },
                        { label: "Log-linear", val: "O(n log n)", scale: 60, color: "bg-purple-500" },
                        { label: "Quadratic", val: "O(n²)", scale: 80, color: "bg-orange-500" },
                        { label: "Exponential", val: "O(2ⁿ)", scale: 100, color: "bg-red-500" },
                    ].map((row) => (
                        <div key={row.val} className="space-y-1">
                            <div className="flex justify-between text-[10px] font-bold opacity-60">
                                <span>{row.label}</span>
                                <span>{row.val}</span>
                            </div>
                            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                                <m.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: `${row.scale}%` }}
                                    className={`h-full ${row.color} ${current.time === row.val ? 'brightness-125 ring-2 ring-white/20' : 'opacity-40'}`}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex items-start gap-3 bg-primary/5 p-4 rounded-2xl">
                <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <p className="text-[10px] text-muted-foreground leading-relaxed">
                    Big-O notation describes the limiting behavior of a function when the argument tends towards a particular value or infinity.
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ComplexityVisualizer;
