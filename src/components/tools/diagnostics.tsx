"use client";

import * as React from "react";
import { Camera, Maximize2, Mic, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CalcLayout, ResultHero, StatRow, Verdict } from "./ui";
import { cn } from "@/lib/utils";

/* ================================================================== */
/* 1. Webcam Test                                                      */
/* ================================================================== */

export function WebcamTest() {
  const videoRef = React.useRef<HTMLVideoElement | null>(null);
  const streamRef = React.useRef<MediaStream | null>(null);
  const [active, setActive] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [info, setInfo] = React.useState<{ label: string; width: number; height: number } | null>(null);

  const stop = React.useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setActive(false);
  }, []);

  React.useEffect(() => () => stop(), [stop]);

  const start = async () => {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      const track = stream.getVideoTracks()[0];
      const settings = track?.getSettings();
      setInfo({
        label: track?.label || "Camera",
        width: settings?.width ?? 0,
        height: settings?.height ?? 0,
      });
      setActive(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Camera permission denied or unavailable.");
    }
  };

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <div className="aspect-video w-full overflow-hidden rounded-lg border border-border bg-muted flex items-center justify-center">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className={cn("h-full w-full object-cover", !active && "hidden")}
            />
            {!active && (
              <div className="text-center text-sm text-muted-foreground p-4">
                <Camera className="mx-auto mb-2 h-8 w-8 opacity-60" />
                Click Start Camera Test to preview your webcam locally.
              </div>
            )}
          </div>
          {error && <Verdict tone="bad"><strong>"Camera unavailable"</strong> — {error}</Verdict>}
          <Button onClick={active ? stop : start} className="w-full">
            {active ? "Stop Camera" : "Start Camera Test"}
          </Button>
        </div>
      }
      results={
        info && active ? (
          <div className="space-y-4">
            <ResultHero label="Camera status" value="Working" sub={info.label} />
            <div className="divide-y divide-border rounded-lg border border-border px-4">
              <StatRow label="Resolution" value={info.width && info.height ? `${info.width} × ${info.height}` : "Auto"} />
              <StatRow label="Privacy" value="100% local preview" />
            </div>
          </div>
        ) : (
          <Verdict tone="neutral"><strong>"Ready to test"</strong> — "Your video feed stays in your browser and is never recorded or uploaded."</Verdict>
        )
      }
    />
  );
}

/* ================================================================== */
/* 2. Microphone Test                                                  */
/* ================================================================== */

export function MicrophoneTest() {
  const [active, setActive] = React.useState(false);
  const [level, setLevel] = React.useState(0);
  const [peak, setPeak] = React.useState(0);
  const [label, setLabel] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const rafRef = React.useRef<number>(0);
  const streamRef = React.useRef<MediaStream | null>(null);
  const ctxRef = React.useRef<AudioContext | null>(null);

  const stop = React.useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    ctxRef.current?.close().catch(() => {});
    ctxRef.current = null;
    setActive(false);
    setLevel(0);
  }, []);

  React.useEffect(() => () => stop(), [stop]);

  const start = async () => {
    setError(null);
    setPeak(0);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const track = stream.getAudioTracks()[0];
      setLabel(track?.label || "Microphone");
      const audioCtx = new AudioContext();
      ctxRef.current = audioCtx;
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);

      const tick = () => {
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        const pct = Math.min(100, Math.round((avg / 128) * 100));
        setLevel(pct);
        setPeak((p) => Math.max(p, pct));
        rafRef.current = requestAnimationFrame(tick);
      };
      setActive(true);
      tick();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Microphone permission denied or unavailable.");
    }
  };

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <div className="rounded-lg border border-border p-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 font-medium">
                <Mic className="h-4 w-4" /> Input level
              </span>
              <span>{level}%</span>
            </div>
            <div className="h-4 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full bg-primary transition-all duration-75"
                style={{ width: `${level}%` }}
              />
            </div>
          </div>
          {error && <Verdict tone="bad"><strong>"Microphone unavailable"</strong> — {error}</Verdict>}
          <Button onClick={active ? stop : start} className="w-full">
            {active ? "Stop Microphone" : "Start Microphone Test"}
          </Button>
        </div>
      }
      results={
        active ? (
          <div className="space-y-4">
            <ResultHero label="Microphone status" value={peak > 3 ? "Signal detected" : "Listening..."} sub={label} />
            <div className="divide-y divide-border rounded-lg border border-border px-4">
              <StatRow label="Current level" value={`${level}%`} />
              <StatRow label="Peak level" value={`${peak}%`} />
            </div>
          </div>
        ) : (
          <Verdict tone="neutral"><strong>"Ready to test"</strong> — "Click Start Microphone Test and speak to verify your input level in real time."</Verdict>
        )
      }
    />
  );
}

/* ================================================================== */
/* 3. Keyboard Tester                                                  */
/* ================================================================== */

const SAMPLE_KEYS = [
  "Esc", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "Backspace",
  "Tab", "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P",
  "A", "S", "D", "F", "G", "H", "J", "K", "L", "Enter",
  "Shift", "Z", "X", "C", "V", "B", "N", "M", "Space",
];

export function KeyboardTester() {
  const [pressed, setPressed] = React.useState<Set<string>>(new Set());
  const [tested, setTested] = React.useState<Set<string>>(new Set());
  const [lastKey, setLastKey] = React.useState<string>("—");

  React.useEffect(() => {
    const norm = (k: string) => (k === " " ? "Space" : k.length === 1 ? k.toUpperCase() : k);
    const down = (e: KeyboardEvent) => {
      const k = norm(e.key);
      setLastKey(`${k} (${e.code})`);
      setPressed((prev) => new Set(prev).add(k));
      setTested((prev) => new Set(prev).add(k));
    };
    const up = (e: KeyboardEvent) => {
      const k = norm(e.key);
      setPressed((prev) => {
        const next = new Set(prev);
        next.delete(k);
        return next;
      });
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5 rounded-lg border border-border p-3">
            {SAMPLE_KEYS.map((k) => {
              const isDown = pressed.has(k);
              const isDone = tested.has(k);
              return (
                <span
                  key={k}
                  className={cn(
                    "rounded border px-2.5 py-1.5 text-xs font-mono transition-colors",
                    isDown
                      ? "bg-primary text-primary-foreground border-primary"
                      : isDone
                        ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40"
                        : "bg-muted text-muted-foreground border-border"
                  )}
                >
                  {k}
                </span>
              );
            })}
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setTested(new Set());
              setLastKey("—");
            }}
            className="w-full"
          >
            <RotateCcw className="mr-2 h-4 w-4" /> Reset tested keys
          </Button>
        </div>
      }
      results={
        <div className="space-y-4">
          <ResultHero label="Last key pressed" value={lastKey} sub={`${tested.size} unique keys tested`} />
          <Verdict tone="neutral"><strong>"Press any key"</strong> — "Keys light up while held and turn green once verified."</Verdict>
        </div>
      }
    />
  );
}

/* ================================================================== */
/* 4. Dead Pixel / Screen Test                                         */
/* ================================================================== */

const SCREEN_COLORS = [
  { name: "Black", hex: "#000000" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Red", hex: "#FF0000" },
  { name: "Green", hex: "#00FF00" },
  { name: "Blue", hex: "#0000FF" },
];

export function DeadPixelTest() {
  const [idx, setIdx] = React.useState(0);
  const [fullscreen, setFullscreen] = React.useState(false);
  const current = SCREEN_COLORS[idx];

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <div className="grid grid-cols-5 gap-2">
            {SCREEN_COLORS.map((c, i) => (
              <button
                key={c.name}
                type="button"
                onClick={() => setIdx(i)}
                className={cn(
                  "h-12 rounded-md border text-xs font-medium",
                  i === idx ? "ring-2 ring-primary" : "border-border"
                )}
                style={{ backgroundColor: c.hex, color: c.name === "White" ? "#111" : "#fff" }}
              >
                {c.name}
              </button>
            ))}
          </div>
          <Button type="button" onClick={() => setFullscreen(true)} className="w-full">
            <Maximize2 className="mr-2 h-4 w-4" />
            Launch Fullscreen Test
          </Button>
          {fullscreen && (
            <div
              onClick={() => setIdx((i) => (i + 1) % SCREEN_COLORS.length)}
              className="fixed inset-0 z-50 flex items-end justify-center p-6 cursor-pointer"
              style={{ backgroundColor: current.hex }}
            >
              <div className="rounded-full bg-black/70 px-4 py-2 text-xs text-white flex items-center gap-3">
                <span>{current.name} — Click anywhere for next color</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFullscreen(false);
                  }}
                  className="underline font-semibold"
                >
                  Exit
                </button>
              </div>
            </div>
          )}
        </div>
      }
      results={
        <Verdict tone="neutral"><strong>Selected: {current.name}</strong> — Launch fullscreen and inspect your display for stuck or dead pixels across solid RGB, black, and white.</Verdict>
      }
    />
  );
}

/* ================================================================== */
/* 5. Typing Speed Test                                                */
/* ================================================================== */

const PROMPTS = [
  "The quick brown fox jumps over the lazy dog while five boxing wizards jump quickly.",
  "Clean static tools load fast in any browser and keep user files private on the device.",
  "Consistent daily practice builds accuracy first and natural typing speed follows soon after.",
];

export function TypingSpeedTest() {
  const [promptIdx, setPromptIdx] = React.useState(0);
  const [typed, setTyped] = React.useState("");
  const [startedAt, setStartedAt] = React.useState<number | null>(null);
  const [finishedAt, setFinishedAt] = React.useState<number | null>(null);

  const target = PROMPTS[promptIdx];

  const onChange = (val: string) => {
    if (!startedAt && val.length > 0) setStartedAt(Date.now());
    setTyped(val);
    if (val.length >= target.length && !finishedAt) {
      setFinishedAt(Date.now());
    }
  };

  const reset = (nextIdx = promptIdx) => {
    setPromptIdx(nextIdx);
    setTyped("");
    setStartedAt(null);
    setFinishedAt(null);
  };

  const elapsedMin = startedAt ? Math.max(0.01, ((finishedAt ?? Date.now()) - startedAt) / 60000) : 0;
  const wpm = startedAt ? Math.round((typed.length / 5) / elapsedMin) : 0;
  let correct = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === target[i]) correct++;
  }
  const accuracy = typed.length > 0 ? Math.round((correct / typed.length) * 100) : 100;

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-muted/40 p-4 font-mono text-sm leading-relaxed">
            {target}
          </div>
          <textarea
            value={typed}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Start typing the text above..."
            rows={3}
            className="w-full rounded-md border border-border bg-background p-3 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={() => reset(promptIdx)} className="flex-1">
              Restart
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => reset((promptIdx + 1) % PROMPTS.length)}
              className="flex-1"
            >
              New prompt
            </Button>
          </div>
        </div>
      }
      results={
        <div className="space-y-4">
          <ResultHero label="Typing speed" value={`${wpm} WPM`} sub={`Accuracy: ${accuracy}%`} />
          <div className="divide-y divide-border rounded-lg border border-border px-4">
            <StatRow label="Characters typed" value={`${typed.length} / ${target.length}`} />
            <StatRow label="Accuracy" value={`${accuracy}%`} />
          </div>
        </div>
      }
    />
  );
}
