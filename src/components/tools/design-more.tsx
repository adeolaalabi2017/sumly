"use client";

import * as React from "react";
import { Copy, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CalcLayout,
  FieldGrid,
  NumberField,
  ResultHero,
  SelectField,
  TextField,
  Verdict,
  downloadBlob,
} from "./ui";
import { FileDropZone, FileList, nextFileKey } from "./file-drop";
import { fmtBytes } from "@/lib/archive";

/* ================================================================== */
/* 1. EXIF Metadata Remover                                            */
/* ================================================================== */

export function ExifRemover() {
  const [file, setFile] = React.useState<{ key: string; file: File } | null>(null);
  const [busy, setBusy] = React.useState(false);
  const [result, setResult] = React.useState<{ blob: Blob; size: number } | null>(null);

  const stripExif = async () => {
    if (!file) return;
    setBusy(true);
    try {
      const url = URL.createObjectURL(file.file);
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = reject;
        el.src = url;
      });
      URL.revokeObjectURL(url);

      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable");
      ctx.drawImage(img, 0, 0);

      const mime = file.file.type === "image/png" ? "image/png" : "image/jpeg";
      const blob = await new Promise<Blob>((resolve, reject) =>
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Export failed"))), mime, 0.94)
      );
      setResult({ blob, size: blob.size });
    } finally {
      setBusy(false);
    }
  };

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FileDropZone
            accept="image/*"
            multiple={false}
            onFiles={(files) => {
              const f = files[0];
              if (!f) return;
              setResult(null);
              setFile({ key: nextFileKey(), file: f });
            }}
            title="Drop an image to strip EXIF & GPS data"
          />
          {file && (
            <FileList items={[{ key: file.key, name: file.file.name, size: file.file.size }]} onChange={() => {
                setFile(null);
                setResult(null);
              }} />
          )}
          <Button onClick={stripExif} disabled={!file || busy} className="w-full">
            {busy ? "Stripping metadata..." : "Remove EXIF Metadata"}
          </Button>
        </div>
      }
      results={
        result ? (
          <div className="space-y-4">
            <ResultHero
              label="Clean image ready"
              value={fmtBytes(result.size)}
              sub="All EXIF, GPS coordinates, and camera tags removed"
            />
            <Button
              onClick={() =>
                downloadBlob(
                  file ? file.file.name.replace(/(\.[^.]+)$/, "-clean$1") : "clean-image.jpg",
                  result.blob
                )
              }
              className="w-full"
            >
              <Download className="mr-2 h-4 w-4" />
              Download Clean Image
            </Button>
          </div>
        ) : (
          <Verdict tone="neutral"><strong>"Privacy-first metadata removal"</strong> — "Re-encodes the image pixels onto a fresh canvas in your browser, stripping GPS, device model, and timestamps."</Verdict>
        )
      }
    />
  );
}

/* ================================================================== */
/* 2. Passport / Visa Photo Maker                                      */
/* ================================================================== */

const PASSPORT_PRESETS: Record<string, { label: string; w: number; h: number }> = {
  us: { label: "US Passport / Visa (2×2 in — 600×600 px)", w: 600, h: 600 },
  eu: { label: "UK / EU / Schengen (35×45 mm — 413×531 px)", w: 413, h: 531 },
  ca: { label: "Canada (50×70 mm — 591×827 px)", w: 591, h: 827 },
};

export function PassportPhotoMaker() {
  const [file, setFile] = React.useState<{ key: string; file: File } | null>(null);
  const [preset, setPreset] = React.useState("us");
  const [busy, setBusy] = React.useState(false);

  const generate = async () => {
    if (!file) return;
    setBusy(true);
    try {
      const spec = PASSPORT_PRESETS[preset] ?? PASSPORT_PRESETS.us;
      const url = URL.createObjectURL(file.file);
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = reject;
        el.src = url;
      });
      URL.revokeObjectURL(url);

      const canvas = document.createElement("canvas");
      canvas.width = spec.w;
      canvas.height = spec.h;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable");

      const scale = Math.max(spec.w / img.naturalWidth, spec.h / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx.drawImage(img, (spec.w - dw) / 2, (spec.h - dh) / 2, dw, dh);

      const blob = await new Promise<Blob>((resolve, reject) =>
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Export failed"))), "image/jpeg", 0.95)
      );
      downloadBlob(`passport-photo-${preset}.jpg`, blob);
    } finally {
      setBusy(false);
    }
  };

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FileDropZone
            accept="image/*"
            multiple={false}
            onFiles={(files) => {
              const f = files[0];
              if (f) setFile({ key: nextFileKey(), file: f });
            }}
            title="Drop a portrait photo"
          />
          {file && (
            <FileList items={[{ key: file.key, name: file.file.name, size: file.file.size }]} onChange={() => setFile(null)} />
          )}
          <SelectField
            label="Country / Size preset"
            value={preset}
            onChange={setPreset}
            options={Object.entries(PASSPORT_PRESETS).map(([value, p]) => ({
              value,
              label: p.label,
            }))}
          />
          <Button onClick={generate} disabled={!file || busy} className="w-full">
            <Download className="mr-2 h-4 w-4" />
            {busy ? "Generating..." : "Crop & Download Photo"}
          </Button>
        </div>
      }
      results={
        <Verdict tone="neutral"><strong>"Center-cropped to 300 DPI"</strong> — "Automatically scales and center-crops your portrait to official passport/visa pixel dimensions."</Verdict>
      }
    />
  );
}

/* ================================================================== */
/* 3. Blur / Redact Image                                              */
/* ================================================================== */

export function BlurImage() {
  const [file, setFile] = React.useState<{ key: string; file: File } | null>(null);
  const [radius, setRadius] = React.useState("14");
  const [busy, setBusy] = React.useState(false);

  const applyBlur = async () => {
    if (!file) return;
    setBusy(true);
    try {
      const url = URL.createObjectURL(file.file);
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = reject;
        el.src = url;
      });
      URL.revokeObjectURL(url);

      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable");
      ctx.filter = `blur(${Math.max(1, Number(radius) || 12)}px)`;
      ctx.drawImage(img, 0, 0);

      const blob = await new Promise<Blob>((resolve, reject) =>
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Export failed"))), "image/png")
      );
      downloadBlob(file.file.name.replace(/(\.[^.]+)$/, "-blurred.png"), blob);
    } finally {
      setBusy(false);
    }
  };

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FileDropZone
            accept="image/*"
            multiple={false}
            onFiles={(files) => {
              const f = files[0];
              if (f) setFile({ key: nextFileKey(), file: f });
            }}
            title="Drop an image to blur"
          />
          {file && (
            <FileList items={[{ key: file.key, name: file.file.name, size: file.file.size }]} onChange={() => setFile(null)} />
          )}
          <NumberField
            label="Blur radius (px)"
            value={radius}
            onChange={setRadius}
            min={1}
          />
          <Button onClick={applyBlur} disabled={!file || busy} className="w-full">
            <Download className="mr-2 h-4 w-4" />
            {busy ? "Blurring..." : "Blur & Download PNG"}
          </Button>
        </div>
      }
      results={
        <Verdict tone="neutral"><strong>"Instant Gaussian blur"</strong> — "Applies a smooth blur in your browser — great for backgrounds, thumbnails, or sensitive screenshots."</Verdict>
      }
    />
  );
}

/* ================================================================== */
/* 4. CSS Gradient Generator                                           */
/* ================================================================== */

export function CssGradientGenerator() {
  const [c1, setC1] = React.useState("#6366f1");
  const [c2, setC2] = React.useState("#ec4899");
  const [angle, setAngle] = React.useState("135");
  const [type, setType] = React.useState("linear");

  const cssValue =
    type === "linear"
      ? `linear-gradient(${angle}deg, ${c1}, ${c2})`
      : `radial-gradient(circle, ${c1}, ${c2})`;
  const cssCode = `background: ${cssValue};`;

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FieldGrid>
            <SelectField
              label="Gradient type"
              value={type}
              onChange={setType}
              options={[
                { value: "linear", label: "Linear" },
                { value: "radial", label: "Radial" },
              ]}
            />
            <NumberField
              label="Angle (deg)"
              value={angle}
              onChange={setAngle}
              min={0}
            />
            <TextField label="Start color (hex)" value={c1} onChange={setC1} />
            <TextField label="End color (hex)" value={c2} onChange={setC2} />
          </FieldGrid>
          <Button
            type="button"
            variant="outline"
            onClick={() => navigator.clipboard.writeText(cssCode)}
            className="w-full"
          >
            <Copy className="mr-2 h-4 w-4" /> Copy CSS
          </Button>
        </div>
      }
      results={
        <div className="space-y-4">
          <div className="h-44 w-full rounded-lg border border-border" style={{ background: cssValue }} />
          <pre className="rounded-lg border border-border bg-muted/50 p-3 text-xs font-mono overflow-x-auto">
            {cssCode}
          </pre>
        </div>
      }
    />
  );
}

/* ================================================================== */
/* 5. Glassmorphism Generator                                          */
/* ================================================================== */

export function GlassmorphismGenerator() {
  const [blur, setBlur] = React.useState("12");
  const [opacity, setOpacity] = React.useState("0.22");
  const [borderOpacity, setBorderOpacity] = React.useState("0.3");

  const cssCode = [
    `background: rgba(255, 255, 255, ${opacity});`,
    `backdrop-filter: blur(${blur}px);`,
    `-webkit-backdrop-filter: blur(${blur}px);`,
    `border: 1px solid rgba(255, 255, 255, ${borderOpacity});`,
    `border-radius: 16px;`,
  ].join("\n");

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FieldGrid>
            <NumberField label="Blur (px)" value={blur} onChange={setBlur} min={0} />
            <NumberField
              label="Fill opacity (0–1)"
              value={opacity}
              onChange={setOpacity}
              min={0}
              step={0.05}
            />
            <NumberField
              label="Border opacity (0–1)"
              value={borderOpacity}
              onChange={setBorderOpacity}
              min={0}
              step={0.05}
            />
          </FieldGrid>
          <Button
            type="button"
            variant="outline"
            onClick={() => navigator.clipboard.writeText(cssCode)}
            className="w-full"
          >
            <Copy className="mr-2 h-4 w-4" /> Copy CSS
          </Button>
        </div>
      }
      results={
        <div className="space-y-4">
          <div
            className="h-44 w-full rounded-lg p-6 flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #6366f1, #ec4899)" }}
          >
            <div
              className="px-6 py-4 text-sm font-medium text-white"
              style={{
                background: `rgba(255, 255, 255, ${opacity})`,
                backdropFilter: `blur(${blur}px)`,
                WebkitBackdropFilter: `blur(${blur}px)`,
                border: `1px solid rgba(255, 255, 255, ${borderOpacity})`,
                borderRadius: "16px",
              }}
            >
              Frosted Glass Card
            </div>
          </div>
          <pre className="rounded-lg border border-border bg-muted/50 p-3 text-xs font-mono overflow-x-auto">
            {cssCode}
          </pre>
        </div>
      }
    />
  );
}
