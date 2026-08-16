"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { 
  Volume2, 
  Play, 
  Pause, 
  Square, 
  Mic, 
  Download,
  Loader2,
  Check,
  Globe,
  ExternalLink,
  Info
} from "lucide-react";
import { m, AnimatePresence } from "framer-motion";

const SAMPLE_TEXTS = [
  "Welcome to my developer portfolio! I specialize in full-stack web applications, modern UI design, and cloud architecture.",
  "Artificial Intelligence and Machine Learning are transforming software engineering with intelligent automation.",
  "React and Next.js empower developers to build blazingly fast, server-rendered applications with seamless UX.",
];

const VOICE_LANGUAGES = [
  { code: "en-US", label: "English (US Accent)" },
  { code: "en-GB", label: "English (UK Accent)" },
  { code: "en-IN", label: "English (Indian Accent)" },
  { code: "es-ES", label: "Spanish (Español)" },
  { code: "fr-FR", label: "French (Français)" },
  { code: "de-DE", label: "German (Deutsch)" },
  { code: "hi-IN", label: "Hindi (हिंदी)" },
  { code: "ja-JP", label: "Japanese (日本語)" },
];

const TextToSpeechGenerator = () => {
  const [text, setText] = useState(SAMPLE_TEXTS[0]);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<string>("");
  const [voiceLang, setVoiceLang] = useState<string>("en-US");
  const [pitch, setPitch] = useState<number>(1);
  const [rate, setRate] = useState<number>(1);
  const [volume, setVolume] = useState<number>(1);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  
  // MP3 Download State
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [downloadSuccess, setDownloadSuccess] = useState<boolean>(false);
  const [generatedMp3Url, setGeneratedMp3Url] = useState<string>("");
  const [downloadError, setDownloadError] = useState<string>("");

  const synthRef = useRef<SpeechSynthesis | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      synthRef.current = window.speechSynthesis;

      const updateVoices = () => {
        if (!synthRef.current) return;
        const availableVoices = synthRef.current.getVoices();
        setVoices(availableVoices);
        if (availableVoices.length > 0 && !selectedVoice) {
          const defaultVoice = availableVoices.find(v => v.lang.includes("en")) || availableVoices[0];
          setSelectedVoice(defaultVoice.name);
        }
      };

      updateVoices();
      if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = updateVoices;
      }
    }
  }, [selectedVoice]);

  const handleSpeak = () => {
    if (!synthRef.current || !text.trim()) return;

    if (isPaused) {
      synthRef.current.resume();
      setIsSpeaking(true);
      setIsPaused(false);
      return;
    }

    synthRef.current.cancel(); // Stop any current speech

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.pitch = pitch;
    utterance.rate = rate;
    utterance.volume = volume;

    const voiceObj = voices.find(v => v.name === selectedVoice);
    if (voiceObj) {
      utterance.voice = voiceObj;
    }

    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    synthRef.current.speak(utterance);
    setIsSpeaking(true);
    setIsPaused(false);
  };

  const handlePause = () => {
    if (!synthRef.current) return;
    synthRef.current.pause();
    setIsSpeaking(false);
    setIsPaused(true);
  };

  const handleStop = () => {
    if (!synthRef.current) return;
    synthRef.current.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
  };

  const handleDownloadMp3 = async () => {
    if (!text.trim()) return;
    setIsDownloading(true);
    setDownloadError("");
    setDownloadSuccess(false);

    try {
      const cleanText = text.trim().slice(0, 300);

      // Call SoundOfText API to render keyless MP3
      const createRes = await fetch("https://api.soundoftext.com/sounds", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          engine: "Google",
          data: { text: cleanText, voice: voiceLang },
        }),
      });

      if (!createRes.ok) throw new Error("Failed to initialize MP3 generation");
      const createData = await createRes.json();

      if (!createData.success || !createData.id) {
        throw new Error("Invalid response from audio engine");
      }

      const id = createData.id;

      // Poll status until DONE
      let attempts = 0;
      let mp3Url = "";

      while (attempts < 12) {
        await new Promise((resolve) => setTimeout(resolve, 600));
        const statusRes = await fetch(`https://api.soundoftext.com/sounds/${id}`);
        const statusData = await statusRes.json();

        if (statusData.status && statusData.status.toLowerCase() === "done" && statusData.location) {
          mp3Url = statusData.location;
          break;
        }
        attempts++;
      }

      if (!mp3Url) throw new Error("Audio rendering timed out. Please try again.");

      setGeneratedMp3Url(mp3Url);

      // Trigger Browser File Download
      const response = await fetch(mp3Url);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = `speech-${cleanText.slice(0, 15).replace(/[^a-zA-Z0-9]/g, "_")}.mp3`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(blobUrl);

      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3000);
    } catch (err: any) {
      console.error("Audio download error:", err);
      setDownloadError(err.message || "Failed to download MP3 file.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Input Area */}
      <div className="bg-muted/30 p-4 md:p-6 rounded-[1.5rem] md:rounded-[2rem] border border-border space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
            <Mic className="w-4 h-4 text-primary" />
            Text to Synthesize & Download MP3
          </label>
          <span className="text-[10px] font-mono text-muted-foreground">100% Free • Keyless MP3 Generator</span>
        </div>

        <textarea
          rows={4}
          placeholder="Type or paste any text here to listen live or render into an MP3 file..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full p-4 rounded-xl md:rounded-2xl bg-card border border-border text-foreground text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
        />

        {/* Quick Sample Prompts */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Quick Samples:</span>
          {SAMPLE_TEXTS.map((sample, idx) => (
            <button
              key={idx}
              onClick={() => {
                setText(sample);
                handleStop();
              }}
              className="px-2.5 py-1 rounded-lg bg-card border border-border hover:border-primary/40 text-[11px] font-medium text-foreground transition-all truncate max-w-[200px]"
            >
              Sample {idx + 1}
            </button>
          ))}
        </div>

        {/* Voice & Language Accent Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-border/50">
          <div>
            <label className="text-[10px] md:text-xs font-bold text-muted-foreground uppercase tracking-wider block mb-1.5">
              Live Browser Voice ({voices.length} Available)
            </label>
            <select
              value={selectedVoice}
              onChange={(e) => setSelectedVoice(e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-card border border-border text-foreground text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 font-medium cursor-pointer"
            >
              {voices.map((v) => (
                <option key={v.name} value={v.name}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[10px] md:text-xs font-bold text-muted-foreground uppercase tracking-wider block mb-1.5 flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-primary" />
              Download MP3 Accent & Language
            </label>
            <select
              value={voiceLang}
              onChange={(e) => setVoiceLang(e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-card border border-border text-foreground text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 font-medium cursor-pointer"
            >
              {VOICE_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border/40">
          <div className="flex items-center gap-2">
            {!isSpeaking ? (
              <Button
                onClick={handleSpeak}
                disabled={!text.trim()}
                className="h-10 px-5 rounded-xl gap-2 font-bold text-xs md:text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md"
              >
                <Play className="w-4 h-4 fill-current" />
                {isPaused ? "Resume Speech" : "Listen Live"}
              </Button>
            ) : (
              <Button
                onClick={handlePause}
                variant="outline"
                className="h-10 px-5 rounded-xl gap-2 font-bold text-xs md:text-sm text-foreground"
              >
                <Pause className="w-4 h-4 fill-current" />
                Pause
              </Button>
            )}

            <Button
              onClick={handleStop}
              variant="secondary"
              disabled={!isSpeaking && !isPaused}
              className="h-10 px-4 rounded-xl gap-1.5 font-bold text-xs md:text-sm"
            >
              <Square className="w-4 h-4 fill-current" />
              Stop
            </Button>
          </div>

          <Button
            onClick={handleDownloadMp3}
            disabled={isDownloading || !text.trim()}
            variant="outline"
            className="h-10 px-5 rounded-xl gap-2 font-bold text-xs md:text-sm border-primary/40 hover:border-primary text-foreground transition-all shadow-sm bg-primary/5 hover:bg-primary/10"
          >
            {isDownloading ? (
              <Loader2 className="w-4 h-4 animate-spin text-primary" />
            ) : downloadSuccess ? (
              <Check className="w-4 h-4 text-green-500" />
            ) : (
              <Download className="w-4 h-4 text-primary" />
            )}
            {isDownloading ? "Rendering MP3 File..." : downloadSuccess ? "Downloaded MP3!" : "Download MP3 Audio"}
          </Button>
        </div>

        {/* Error notice */}
        {downloadError && (
          <p className="text-xs font-bold text-destructive pt-1">
            {downloadError}
          </p>
        )}

        {/* Audio Tuning Sliders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-border/40">
          <div>
            <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block mb-1">
              Live Pitch ({pitch}x)
            </label>
            <input
              type="range"
              min="0.5"
              max="1.5"
              step="0.1"
              value={pitch}
              onChange={(e) => setPitch(parseFloat(e.target.value))}
              className="w-full accent-primary cursor-pointer h-2 bg-muted rounded-lg"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block mb-1">
              Live Speed ({rate}x)
            </label>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(parseFloat(e.target.value))}
              className="w-full accent-primary cursor-pointer h-2 bg-muted rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* Generated Audio Player & Visualizer */}
      <div className="bg-muted/10 border border-border rounded-2xl md:rounded-3xl p-6 md:p-8 flex flex-col items-center justify-center min-h-[220px] relative overflow-hidden">
        <div className="flex items-center gap-2 mb-4">
          <div className={`w-3 h-3 rounded-full ${isSpeaking ? "bg-green-500 animate-ping" : "bg-muted-foreground/40"}`} />
          <span className="text-xs font-bold text-foreground">
            {isSpeaking ? "Speaking Live Audio..." : isPaused ? "Paused" : "Speech Synthesizer & MP3 Engine"}
          </span>
        </div>

        {/* Wave Animation */}
        <div className="flex items-center gap-1.5 h-14 my-2">
          {[40, 75, 30, 90, 50, 85, 35, 100, 60, 40, 80, 25, 95, 65, 45].map((height, i) => (
            <m.div
              key={i}
              animate={isSpeaking ? { height: [`${height * 0.3}%`, `${height}%`, `${height * 0.3}%`] } : { height: "15%" }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                repeatType: "reverse",
                delay: i * 0.05,
              }}
              className={`w-1.5 rounded-full transition-colors ${
                isSpeaking ? "bg-primary" : "bg-muted-foreground/30"
              }`}
            />
          ))}
        </div>

        {/* Rendered MP3 Audio Player if available */}
        {generatedMp3Url && (
          <div className="w-full max-w-md mt-4 p-4 rounded-xl bg-card border border-border shadow-lg space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5 text-primary" /> Generated MP3 Audio Player
              </span>
              <a
                href={generatedMp3Url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] text-primary hover:underline font-bold flex items-center gap-1"
              >
                Direct Link <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <audio src={generatedMp3Url} controls className="w-full h-9 rounded-lg" />
          </div>
        )}

        <p className="text-xs text-muted-foreground mt-4 text-center">
          100% Free & Keyless Speech Audio Synthesizer • MP3 File Download Supported
        </p>
      </div>
    </div>
  );
};

export default TextToSpeechGenerator;
