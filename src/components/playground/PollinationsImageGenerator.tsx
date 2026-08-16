"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { 
  Sparkles, 
  RefreshCw, 
  Download, 
  Copy, 
  Loader2, 
  Check, 
  ExternalLink,
  Image as ImageIcon,
  Zap,
  Maximize2,
  X,
  Info,
  Wand2,
  Palette
} from "lucide-react";
import { m, AnimatePresence } from "framer-motion";

interface HistoryItem {
  prompt: string;
  url: string;
  model: string;
  aspect: string;
  style: string;
  createdAt: number;
}

const MODEL_OPTIONS = [
  { value: "flux", label: "FLUX (Highest Detail & Realism)" },
  { value: "flux-realism", label: "FLUX Realism (Photorealistic)" },
  { value: "flux-anime", label: "FLUX Anime (Illustration)" },
  { value: "flux-3d", label: "FLUX 3D (Clean Render)" },
  { value: "turbo", label: "Turbo (Fast Generation)" },
];

const ASPECT_OPTIONS = [
  { value: "16:9", label: "Landscape (16:9 - 1280x720 Native HD)", width: 1280, height: 720 },
  { value: "1:1", label: "Square (1:1 - 1024x1024 Native HD)", width: 1024, height: 1024 },
  { value: "9:16", label: "Portrait (9:16 - 720x1280 Native HD)", width: 720, height: 1280 },
];

const STYLE_OPTIONS = [
  { id: "none", label: "Default / Original", suffix: "" },
  { id: "photorealistic", label: "📸 Photorealistic", suffix: ", 8k resolution, ultra realistic, hyperdetailed, 35mm photograph, professional lighting" },
  { id: "anime", label: "🎨 Anime & Manga", suffix: ", anime style, studio ghibli, makoto shinkai aesthetic, vibrant colors, detailed line art" },
  { id: "cyberpunk", label: "🌆 Cyberpunk Neon", suffix: ", cyberpunk aesthetic, neon lights, futuristic city lights, cinematic volumetric lighting" },
  { id: "3d-render", label: "🧸 3D Render", suffix: ", 3d render, pixar disney animation style, octane render, smooth lighting" },
  { id: "isometric", label: "📐 Isometric 3D", suffix: ", isometric 3d view, low poly, miniature world, clean vector render, tilt-shift" },
  { id: "pixel-art", label: "👾 16-Bit Pixel Art", suffix: ", 16-bit pixel art, retro video game style, pixelated, arcade aesthetic" },
  { id: "oil-painting", label: "🖼️ Oil Painting", suffix: ", impasto oil painting, textured brush strokes, classic masterpiece canvas art" },
  { id: "vector-art", label: "✏️ Minimalist Vector", suffix: ", flat vector illustration, minimalist design, clean geometry, graphic design art" },
];

const PollinationsImageGenerator = () => {
  const [prompt, setPrompt] = useState("");
  const [model, setModel] = useState(MODEL_OPTIONS[0].value);
  const [aspect, setAspect] = useState(ASPECT_OPTIONS[0].value);
  const [style, setStyle] = useState(STYLE_OPTIONS[0].id);
  const [autoEnhance, setAutoEnhance] = useState(true);
  const [seed, setSeed] = useState<number>(() => Math.floor(Math.random() * 1000000));
  const [imageUrl, setImageUrl] = useState<string>("");
  const [currentResolution, setCurrentResolution] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [imageError, setImageError] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Load history from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("pollinations_history");
      if (stored) {
        setHistory(JSON.parse(stored));
      }
    } catch (err) {
      console.error("Failed to load prompt history", err);
    }
  }, []);

  const buildImageUrl = (p: string, m: string, a: string, stId: string, enh: boolean, s: number) => {
    const aspectObj = ASPECT_OPTIONS.find((opt) => opt.value === a) || ASPECT_OPTIONS[0];
    const selectedStyleObj = STYLE_OPTIONS.find((opt) => opt.id === stId) || STYLE_OPTIONS[0];
    
    setCurrentResolution(`${aspectObj.width}x${aspectObj.height}`);

    let expandedPrompt = p.trim() + selectedStyleObj.suffix;
    if (enh) {
      const lower = expandedPrompt.toLowerCase();
      if (!lower.includes("8k") && !lower.includes("hyperrealistic") && !lower.includes("detailed")) {
        expandedPrompt += ", 8k resolution, ultra detailed, sharp focus, master stroke";
      }
    }

    const encodedPrompt = encodeURIComponent(expandedPrompt);
    return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${aspectObj.width}&height=${aspectObj.height}&seed=${s}&model=${m}&nologo=true&enhance=${enh ? "true" : "false"}&quality=100`;
  };

  const handleGenerate = (newSeed?: number) => {
    if (!prompt.trim()) return;
    setImageError(false);
    const activeSeed = newSeed ?? Math.floor(Math.random() * 1000000);
    setSeed(activeSeed);
    
    const url = buildImageUrl(prompt, model, aspect, style, autoEnhance, activeSeed);
    setLoading(true);
    setImageUrl(url);

    // Save to prompt history
    const newItem: HistoryItem = {
      prompt: prompt.trim(),
      url,
      model,
      aspect,
      style,
      createdAt: Date.now(),
    };

    setHistory((prev) => {
      const filtered = prev.filter((item) => item.prompt !== newItem.prompt || item.url !== newItem.url);
      const updated = [newItem, ...filtered].slice(0, 10);
      try {
        localStorage.setItem("pollinations_history", JSON.stringify(updated));
      } catch (err) {
        console.error("Failed to save history", err);
      }
      return updated;
    });
  };

  const handleDownload = async () => {
    if (!imageUrl) return;
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = `pollinations-${prompt.slice(0, 20).replace(/[^a-zA-Z0-9]/g, "_")}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(blobUrl);
    } catch {
      window.open(imageUrl, "_blank");
    }
  };

  const handleCopyUrl = () => {
    if (!imageUrl) return;
    navigator.clipboard.writeText(imageUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleHistoryClick = (item: HistoryItem) => {
    setPrompt(item.prompt);
    setModel(item.model || MODEL_OPTIONS[0].value);
    setAspect(item.aspect || ASPECT_OPTIONS[0].value);
    setStyle(item.style || STYLE_OPTIONS[0].id);
    setImageUrl(item.url);
    setImageError(false);
  };

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Controls Form */}
      <div className="bg-muted/30 p-4 md:p-6 rounded-[1.5rem] md:rounded-[2rem] border border-border space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Describe the image in detail (e.g. A futuristic neon city street in rain)..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
              className="w-full h-12 px-4 rounded-xl md:rounded-2xl bg-card border border-border text-foreground text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>

          <Button
            onClick={() => handleGenerate()}
            disabled={loading || !prompt.trim()}
            className="h-12 px-6 rounded-xl md:rounded-2xl gap-2 font-bold text-sm shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            {loading ? "Generating..." : "Generate HD"}
          </Button>
        </div>

        {/* Style Presets Chips */}
        <div>
          <label className="text-[10px] md:text-xs font-bold text-muted-foreground uppercase tracking-wider block mb-2 flex items-center gap-1.5">
            <Wand2 className="w-3.5 h-3.5 text-primary" />
            Art Style Preset
          </label>
          <div className="flex flex-wrap gap-1.5">
            {STYLE_OPTIONS.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStyle(st.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  style === st.id
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        {/* Model & Aspect Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-border/50">
          <div>
            <label className="text-[10px] md:text-xs font-bold text-muted-foreground uppercase tracking-wider block mb-1.5">
              AI Model
            </label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-card border border-border text-foreground text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 font-medium cursor-pointer"
            >
              {MODEL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[10px] md:text-xs font-bold text-muted-foreground uppercase tracking-wider block mb-1.5">
              Aspect Ratio & Max Native Resolution
            </label>
            <select
              value={aspect}
              onChange={(e) => setAspect(e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-card border border-border text-foreground text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 font-medium cursor-pointer"
            >
              {ASPECT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* AI Detail Enhancer Toggle */}
        <div className="flex items-center justify-between pt-2 border-t border-border/40 px-1">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-bold text-foreground">AI Detail Enhancer (Auto 8K Modifiers)</span>
          </div>
          <button
            type="button"
            onClick={() => setAutoEnhance(!autoEnhance)}
            className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
              autoEnhance ? "bg-primary" : "bg-muted"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white transition-transform ${
                autoEnhance ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Image Display Area */}
      <div className="bg-muted/10 border border-border rounded-2xl md:rounded-3xl p-4 md:p-8 flex flex-col items-center justify-center min-h-[380px] relative overflow-hidden">
        {loading && (
          <div className="absolute inset-0 z-20 bg-background/85 backdrop-blur-md flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
            <p className="text-sm font-bold text-foreground animate-pulse">
              Generating High Resolution Image...
            </p>
            <p className="text-xs text-muted-foreground">Powered by Pollinations AI & FLUX</p>
          </div>
        )}

        <AnimatePresence mode="wait">
          {imageUrl ? (
            <m.div
              key={imageUrl}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center gap-4 w-full"
            >
              <div 
                onClick={() => !loading && !imageError && setLightboxOpen(true)}
                className="relative group max-w-full rounded-2xl overflow-hidden shadow-2xl border border-border bg-card cursor-pointer"
              >
                {/* Resolution Badge */}
                {currentResolution && (
                  <div className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-white text-[10px] font-mono font-bold tracking-wider border border-white/20 flex items-center gap-1.5">
                    <span>{currentResolution}</span>
                    <Maximize2 className="w-3 h-3 text-primary" />
                  </div>
                )}

                {/* Click to expand overlay hint */}
                <div className="absolute inset-0 z-10 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs font-bold pointer-events-none">
                  <Maximize2 className="w-4 h-4" />
                  Click to Expand Full Screen
                </div>

                {/* eslint-disable-next-html-element-suppress */}
                <img
                  src={imageUrl}
                  alt={prompt}
                  onLoad={() => setLoading(false)}
                  onError={() => {
                    setLoading(false);
                    setImageError(true);
                  }}
                  className={`max-h-[500px] w-auto object-contain rounded-2xl transition-all duration-300 ${
                    loading ? "opacity-50 blur-sm" : "opacity-100"
                  }`}
                />

                {imageError && (
                  <div className="p-8 text-center space-y-2">
                    <p className="text-sm font-bold text-destructive">Failed to load high-res image</p>
                    <p className="text-xs text-muted-foreground">
                      The server timed out or prompt needs adjustment. Click Regenerate to retry.
                    </p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDownload}
                  disabled={loading || imageError}
                  className="rounded-xl gap-2 text-xs md:text-sm font-semibold"
                >
                  <Download className="w-4 h-4" />
                  Download HD Image
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopyUrl}
                  disabled={loading || imageError}
                  className="rounded-xl gap-2 text-xs md:text-sm font-semibold"
                >
                  {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  {copied ? "Copied!" : "Copy URL"}
                </Button>

                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleGenerate()}
                  disabled={loading}
                  className="rounded-xl gap-2 text-xs md:text-sm font-semibold"
                >
                  <RefreshCw className="w-4 h-4" />
                  Regenerate
                </Button>

                <a
                  href={imageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs text-muted-foreground hover:text-primary transition-colors font-medium"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open Direct Link
                </a>
              </div>
            </m.div>
          ) : (
            <div className="text-center space-y-3 py-12">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto text-primary">
                <ImageIcon className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground">AI Image Generator</h3>
                <p className="text-xs text-muted-foreground max-w-sm mx-auto mt-1">
                  Enter a detailed prompt above to render crisp 1280x720 & 1024x1024 native HD images powered by FLUX & Pollinations AI.
                </p>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Resolution Limit Note */}
      <div className="flex items-start gap-2.5 p-3 rounded-xl bg-muted/20 border border-border/50 text-xs text-muted-foreground">
        <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
        <p>
          <span className="font-bold text-foreground">100% Free & Keyless:</span> Powered by Pollinations AI free tier up to <span className="font-mono text-foreground font-bold">1280x720</span> (Landscape) and <span className="font-mono text-foreground font-bold">1024x1024</span> (Square).
        </p>
      </div>

      {/* Prompt History */}
      {history.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest px-1">
            Prompt History
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {history.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleHistoryClick(item)}
                className="flex items-center gap-3 p-2.5 rounded-xl bg-card border border-border/60 hover:border-primary/40 text-left transition-all group"
              >
                <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-muted border border-border">
                  {/* eslint-disable-next-html-element-suppress */}
                  <img
                    src={item.url}
                    alt={item.prompt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-foreground truncate group-hover:text-primary transition-colors">
                    {item.prompt}
                  </p>
                  <p className="text-[10px] font-mono text-muted-foreground uppercase">
                    {item.model} • {item.aspect}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && imageUrl && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center p-4 md:p-8"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative max-w-5xl max-h-[85vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
              {/* eslint-disable-next-html-element-suppress */}
              <img
                src={imageUrl}
                alt={prompt}
                className="max-h-[80vh] w-auto object-contain rounded-2xl shadow-2xl border border-white/10"
              />
              <div className="mt-4 text-center space-y-1">
                <p className="text-sm font-bold text-white max-w-xl truncate">{prompt}</p>
                <p className="text-xs font-mono text-white/60">{currentResolution} Native Resolution</p>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Footer attribution */}
      <div className="text-center pt-4 border-t border-border/40">
        <p className="text-xs text-muted-foreground">
          Powered by{" "}
          <a
            href="https://pollinations.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-foreground hover:text-primary underline underline-offset-4 transition-colors"
          >
            Pollinations AI
          </a>{" "}
          (100% Free • Native HD • Zero API Keys)
        </p>
      </div>
    </div>
  );
};

export default PollinationsImageGenerator;
