"use client";

import * as React from "react";
import { Download, Play, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CalcLayout,
  FieldGrid,
  NumberField,
  ResultHero,
  SelectField,
  StatRow,
  Verdict,
  downloadBlob,
} from "./ui";
import { FileDropZone, FileList, nextFileKey } from "./file-drop";
import { fmtNum, num } from "@/lib/format";

/* ================================================================== */
/* 1. BPM Tapper & Metronome                                           */
/* ================================================================== */

export function BpmTapper() {
  const [taps, setTaps] = React.useState<number[]>([]);
  const [bpm, setBpm] = React.useState(120);
  const [playing, setPlaying] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);
  const ctxRef = React.useRef<AudioContext | null>(null);

  const tap = () => {
    const now = performance.now();
    setTaps((prev) => {
      const recent = prev.length > 0 && now - prev[prev.length - 1] > 2500 ? [] : prev.slice(-7);
      const next = [...recent, now];
      if (next.length >= 2) {
        const diffs = next.slice(1).map((t, i) => t - next[i]);
        const avg = diffs.reduce((a, b) => a + b, 0) / diffs.length;
        setBpm(Math.max(30, Math.min(300, Math.round(60000 / avg))));
      }
      return next;
    });
  };

  const stopMetronome = React.useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setPlaying(false);
  }, []);

  React.useEffect(() => () => stopMetronome(), [stopMetronome]);

  const toggleMetronome = () => {
    if (playing) {
      stopMetronome();
      return;
    }
    const ctx = (ctxRef.current ??= new AudioContext());
    const click = () => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    };
    click();
    timerRef.current = window.setInterval(click, Math.round(60000 / bpm));
    setPlaying(true);
  };

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <Button type="button" onClick={tap} className="w-full h-16 text-lg font-semibold">
            Tap Tempo
          </Button>
          <NumberField
            label="Manual BPM (30–300)"
            value={String(bpm)}
            onChange={(v) => setBpm(Math.max(30, Math.min(300, Math.round(num(v) || 120))))}
            min={30}
          />
          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={toggleMetronome} className="flex-1">
              {playing ? <Square className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
              {playing ? "Stop Metronome" : "Start Metronome"}
            </Button>
            <Button type="button" variant="ghost" onClick={() => setTaps([])}>
              Reset taps
            </Button>
          </div>
        </div>
      }
      results={
        <div className="space-y-4">
          <ResultHero label="Tempo" value={`${bpm} BPM`} sub={`${taps.length} taps recorded`} />
          <div className="divide-y divide-border rounded-lg border border-border px-4">
            <StatRow label="Beat interval" value={`${fmtNum(60000 / bpm, 1)} ms`} />
            <StatRow label="Beats per second" value={`${fmtNum(bpm / 60, 2)} Hz`} />
          </div>
        </div>
      }
    />
  );
}

/* ================================================================== */
/* 2. Tone Generator                                                   */
/* ================================================================== */

export function ToneGenerator() {
  const [freq, setFreq] = React.useState("440");
  const [wave, setWave] = React.useState("sine");
  const [playing, setPlaying] = React.useState(false);
  const ctxRef = React.useRef<AudioContext | null>(null);
  const oscRef = React.useRef<OscillatorNode | null>(null);

  const stop = React.useCallback(() => {
    oscRef.current?.stop();
    oscRef.current?.disconnect();
    oscRef.current = null;
    setPlaying(false);
  }, []);

  React.useEffect(() => () => stop(), [stop]);

  const toggle = () => {
    if (playing) {
      stop();
      return;
    }
    const ctx = (ctxRef.current ??= new AudioContext());
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave as OscillatorType;
    osc.frequency.value = Math.max(20, Math.min(20000, num(freq) || 440));
    gain.gain.value = 0.15;
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    oscRef.current = osc;
    setPlaying(true);
  };

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FieldGrid>
            <NumberField label="Frequency (Hz)" value={freq} onChange={setFreq} min={20} />
            <SelectField
              label="Waveform"
              value={wave}
              onChange={setWave}
              options={[
                { value: "sine", label: "Sine (pure)" },
                { value: "square", label: "Square" },
                { value: "triangle", label: "Triangle" },
                { value: "sawtooth", label: "Sawtooth" },
              ]}
            />
          </FieldGrid>
          <Button type="button" onClick={toggle} className="w-full">
            {playing ? <Square className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
            {playing ? "Stop Tone" : "Play Tone"}
          </Button>
        </div>
      }
      results={
        <div className="space-y-4">
          <ResultHero label="Frequency" value={`${num(freq) || 440} Hz`} sub={`Waveform: ${wave}`} />
          <Verdict tone="neutral">
            <strong>Web Audio synthesizer</strong> — Generates clean audio tones locally in your browser.
          </Verdict>
        </div>
      }
    />
  );
}

/* ================================================================== */
/* 3. Video Frame Extractor                                            */
/* ================================================================== */

export function VideoFrameExtractor() {
  const [file, setFile] = React.useState<{ key: string; file: File; url: string } | null>(null);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  React.useEffect(() => {
    return () => {
      if (file) URL.revokeObjectURL(file.url);
    };
  }, [file]);

  const captureFrame = async () => {
    const v = videoRef.current;
    if (!v || !v.videoWidth) return;
    const canvas = document.createElement("canvas");
    canvas.width = v.videoWidth;
    canvas.height = v.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(v, 0, 0);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
    if (blob) {
      downloadBlob(`frame-${Math.round(v.currentTime * 100) / 100}s.png`, blob);
    }
  };

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FileDropZone
            accept="video/*"
            multiple={false}
            onFiles={(files) => {
              const f = files[0];
              if (!f) return;
              setFile({ key: nextFileKey(), file: f, url: URL.createObjectURL(f) });
            }}
            title="Drop a video to extract a frame"
          />
          {file && (
            <>
              <FileList
                items={[{ key: file.key, name: file.file.name, size: file.file.size }]}
                onChange={() => setFile(null)}
              />
              <video ref={videoRef} src={file.url} controls className="w-full rounded-lg border border-border" />
              <Button type="button" onClick={captureFrame} className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Capture Current Frame (PNG)
              </Button>
            </>
          )}
        </div>
      }
      results={
        <Verdict tone="neutral">
          <strong>Local frame capture</strong> — Scrub to any moment in the video and export a full-resolution PNG.
        </Verdict>
      }
    />
  );
}

/* ================================================================== */
/* 4. Audio Trimmer (WAV export)                                       */
/* ================================================================== */

function encodeWav(buffer: AudioBuffer, startSec: number, endSec: number): Blob {
  const sr = buffer.sampleRate;
  const start = Math.max(0, Math.floor(startSec * sr));
  const end = Math.min(buffer.length, Math.floor(endSec * sr));
  const len = Math.max(1, end - start);
  const channels = buffer.numberOfChannels;
  const dataBytes = len * channels * 2;
  const ab = new ArrayBuffer(44 + dataBytes);
  const view = new DataView(ab);

  const writeStr = (off: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i));
  };
  writeStr(0, "RIFF");
  view.setUint32(4, 36 + dataBytes, true);
  writeStr(8, "WAVEfmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, channels, true);
  view.setUint32(24, sr, true);
  view.setUint32(28, sr * channels * 2, true);
  view.setUint16(32, channels * 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, dataBytes, true);

  let offset = 44;
  for (let i = 0; i < len; i++) {
    for (let ch = 0; ch < channels; ch++) {
      const sample = Math.max(-1, Math.min(1, buffer.getChannelData(ch)[start + i] ?? 0));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
  }
  return new Blob([ab], { type: "audio/wav" });
}

export function AudioTrimmer() {
  const [file, setFile] = React.useState<{ key: string; file: File } | null>(null);
  const [startSec, setStartSec] = React.useState("0");
  const [endSec, setEndSec] = React.useState("10");
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const trimAndDownload = async () => {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const ctx = new AudioContext();
      const decoded = await ctx.decodeAudioData(await file.file.arrayBuffer());
      const s = Math.max(0, num(startSec));
      const e = Math.min(decoded.duration, Math.max(s + 0.1, num(endSec)));
      const wav = encodeWav(decoded, s, e);
      downloadBlob(file.file.name.replace(/\.[^.]+$/, "-trimmed.wav"), wav);
      await ctx.close();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not decode audio file.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FileDropZone
            accept="audio/*"
            multiple={false}
            onFiles={(files) => {
              const f = files[0];
              if (f) {
                setError(null);
                setFile({ key: nextFileKey(), file: f });
              }
            }}
            title="Drop an audio file to trim"
          />
          {file && (
            <FileList
              items={[{ key: file.key, name: file.file.name, size: file.file.size }]}
              onChange={() => setFile(null)}
            />
          )}
          <FieldGrid>
            <NumberField label="Start (seconds)" value={startSec} onChange={setStartSec} min={0} step={0.5} />
            <NumberField label="End (seconds)" value={endSec} onChange={setEndSec} min={0.1} step={0.5} />
          </FieldGrid>
          {error && <Verdict tone="bad"><strong>Trim failed</strong> — {error}</Verdict>}
          <Button type="button" onClick={trimAndDownload} disabled={!file || busy} className="w-full">
            <Download className="mr-2 h-4 w-4" />
            {busy ? "Trimming..." : "Trim & Download WAV"}
          </Button>
        </div>
      }
      results={
        <Verdict tone="neutral">
          <strong>Lossless WAV export</strong> — Decodes and trims MP3, WAV, M4A, or OGG files locally in your browser.
        </Verdict>
      }
    />
  );
}
