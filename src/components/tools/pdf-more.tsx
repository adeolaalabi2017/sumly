"use client";

import * as React from "react";
import { Download, Eraser, PenTool, RotateCcw, RotateCw } from "lucide-react";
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
import { FileDropZone, FileList, MAX_TOTAL_BYTES, nextFileKey } from "./file-drop";
import { bytesToBlob, fmtBytes } from "@/lib/archive";
import { openWithPdfjs, pdfError, readBytes } from "./pdf";
import { cn } from "@/lib/utils";

const loadPdfLib = () => import("pdf-lib");

/* ================================================================== */
/* 1. Compress PDF                                                     */
/* ================================================================== */

export function CompressPdf() {
  const [file, setFile] = React.useState<{ key: string; file: File } | null>(null);
  const [quality, setQuality] = React.useState("0.72");
  const [dpiScale, setDpiScale] = React.useState("1.25");
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [result, setResult] = React.useState<{
    bytes: Uint8Array;
    originalSize: number;
    compressedSize: number;
  } | null>(null);

  const onFiles = (files: File[]) => {
    const f = files[0];
    if (!f) return;
    if (f.size > MAX_TOTAL_BYTES) {
      setError(`File exceeds the ${fmtBytes(MAX_TOTAL_BYTES)} browser limit.`);
      return;
    }
    setError(null);
    setResult(null);
    setFile({ key: nextFileKey(), file: f });
  };

  const compress = async () => {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const srcBytes = await readBytes(file.file);
      const { doc: pdfjsDoc, close } = await openWithPdfjs(srcBytes);
      const { PDFDocument } = await loadPdfLib();
      const outDoc = await PDFDocument.create();
      const q = Math.min(0.95, Math.max(0.3, Number(quality) || 0.72));
      const scale = Math.min(2, Math.max(0.75, Number(dpiScale) || 1.25));

      try {
        for (let i = 1; i <= pdfjsDoc.numPages; i++) {
          const page = await pdfjsDoc.getPage(i);
          const origViewport = page.getViewport({ scale: 1 });
          const renderViewport = page.getViewport({ scale });
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.floor(renderViewport.width));
          canvas.height = Math.max(1, Math.floor(renderViewport.height));
          const ctx = canvas.getContext("2d");
          if (!ctx) throw new Error("Canvas unavailable");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          await page.render({ canvasContext: ctx, viewport: renderViewport, intent: "print" } as never).promise;

          const jpgBlob = await new Promise<Blob>((resolve, reject) =>
            canvas.toBlob(
              (b) => (b ? resolve(b) : reject(new Error("JPEG encoding failed"))),
              "image/jpeg",
              q
            )
          );
          const jpgBytes = new Uint8Array(await jpgBlob.arrayBuffer());
          const jpgImg = await outDoc.embedJpg(jpgBytes);
          const outPage = outDoc.addPage([origViewport.width, origViewport.height]);
          outPage.drawImage(jpgImg, {
            x: 0,
            y: 0,
            width: origViewport.width,
            height: origViewport.height,
          });
        }
      } finally {
        await close();
      }

      const outBytes = await outDoc.save({ useObjectStreams: true });
      setResult({
        bytes: outBytes,
        originalSize: file.file.size,
        compressedSize: outBytes.byteLength,
      });
    } catch (e) {
      setError(pdfError(e));
    } finally {
      setBusy(false);
    }
  };

  const savedPct =
    result && result.originalSize > 0
      ? Math.round(((result.originalSize - result.compressedSize) / result.originalSize) * 100)
      : 0;

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FileDropZone
            accept=".pdf"
            multiple={false}
            onFiles={onFiles}
            title="Drop a PDF to compress"
            hint="Runs 100% in your browser — nothing is uploaded"
          />
          {file && (
            <FileList items={[{ key: file.key, name: file.file.name, size: file.file.size }]} onChange={() => {
                setFile(null);
                setResult(null);
              }} />
          )}
          <FieldGrid>
            <SelectField
              label="Compression level"
              value={quality}
              onChange={setQuality}
              options={[
                { value: "0.5", label: "Strong (smallest file)" },
                { value: "0.72", label: "Balanced (recommended)" },
                { value: "0.88", label: "Light (high quality)" },
              ]}
            />
            <SelectField
              label="Render resolution"
              value={dpiScale}
              onChange={setDpiScale}
              options={[
                { value: "1", label: "Standard (72 DPI)" },
                { value: "1.25", label: "Crisp (90 DPI)" },
                { value: "1.5", label: "High (108 DPI)" },
              ]}
            />
          </FieldGrid>
          {error && <Verdict tone="bad"><strong>"Could not compress PDF"</strong> — {error}</Verdict>}
          <Button onClick={compress} disabled={!file || busy} className="w-full">
            {busy ? "Compressing..." : "Compress PDF"}
          </Button>
        </div>
      }
      results={
        result ? (
          <div className="space-y-4">
            <ResultHero
              label="Compressed size"
              value={fmtBytes(result.compressedSize)}
              sub={
                savedPct > 0
                  ? `${savedPct}% smaller than ${fmtBytes(result.originalSize)}`
                  : `Original was ${fmtBytes(result.originalSize)}`
              }
            />
            <Button
              onClick={() =>
                downloadBlob(file ? file.file.name.replace(/\.pdf$/i, "-compressed.pdf") : "compressed.pdf", bytesToBlob(result.bytes, "application/pdf"))
              }
              className="w-full"
            >
              <Download className="mr-2 h-4 w-4" />
              Download compressed PDF
            </Button>
          </div>
        ) : (
          <Verdict tone="neutral"><strong>"Ready to compress"</strong> — "Drop a PDF and choose a compression level. Pages are re-encoded locally in your browser."</Verdict>
        )
      }
    />
  );
}

/* ================================================================== */
/* 2. Rotate PDF                                                       */
/* ================================================================== */

export function RotatePdf() {
  const [file, setFile] = React.useState<{ key: string; file: File } | null>(null);
  const [angle, setAngle] = React.useState<"90" | "180" | "270">("90");
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const rotateAndDownload = async () => {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const { PDFDocument, degrees } = await loadPdfLib();
      const doc = await PDFDocument.load(await readBytes(file.file));
      const deg = Number(angle);
      for (const page of doc.getPages()) {
        const current = page.getRotation().angle;
        page.setRotation(degrees((current + deg) % 360));
      }
      const out = await doc.save();
      downloadBlob(file.file.name.replace(/\.pdf$/i, `-rotated-${angle}.pdf`), bytesToBlob(out, "application/pdf"));
    } catch (e) {
      setError(pdfError(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FileDropZone
            accept=".pdf"
            multiple={false}
            onFiles={(files) => {
              const f = files[0];
              if (!f) return;
              setError(null);
              setFile({ key: nextFileKey(), file: f });
            }}
            title="Drop a PDF to rotate"
          />
          {file && (
            <FileList items={[{ key: file.key, name: file.file.name, size: file.file.size }]} onChange={() => setFile(null)} />
          )}
          <div className="grid grid-cols-3 gap-2">
            {(["90", "180", "270"] as const).map((deg) => (
              <Button
                key={deg}
                type="button"
                variant={angle === deg ? "default" : "outline"}
                onClick={() => setAngle(deg)}
                className="flex items-center justify-center gap-1.5"
              >
                {deg === "270" ? <RotateCcw className="h-4 w-4" /> : <RotateCw className="h-4 w-4" />}
                {deg}°
              </Button>
            ))}
          </div>
          {error && <Verdict tone="bad"><strong>"Could not rotate PDF"</strong> — {error}</Verdict>}
          <Button onClick={rotateAndDownload} disabled={!file || busy} className="w-full">
            <Download className="mr-2 h-4 w-4" />
            {busy ? "Rotating..." : `Rotate ${angle}° & Download`}
          </Button>
        </div>
      }
      results={
        <Verdict tone="neutral"><strong>"Lossless page rotation"</strong> — "Rotates every page by 90°, 180°, or 270° clockwise without re-encoding text or images."</Verdict>
      }
    />
  );
}

/* ================================================================== */
/* 3. Watermark PDF                                                    */
/* ================================================================== */

export function WatermarkPdf() {
  const [file, setFile] = React.useState<{ key: string; file: File } | null>(null);
  const [text, setText] = React.useState("CONFIDENTIAL");
  const [opacity, setOpacity] = React.useState("0.22");
  const [fontSize, setFontSize] = React.useState("48");
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const applyWatermark = async () => {
    if (!file || !text.trim()) return;
    setBusy(true);
    setError(null);
    try {
      const { PDFDocument, StandardFonts, rgb, degrees } = await loadPdfLib();
      const doc = await PDFDocument.load(await readBytes(file.file));
      const font = await doc.embedFont(StandardFonts.HelveticaBold);
      const size = Math.max(12, Math.min(120, Number(fontSize) || 48));
      const alpha = Math.max(0.05, Math.min(0.9, Number(opacity) || 0.22));
      const label = text.trim();

      for (const page of doc.getPages()) {
        const { width, height } = page.getSize();
        const textWidth = font.widthOfTextAtSize(label, size);
        page.drawText(label, {
          x: Math.max(20, (width - textWidth * 0.7) / 2),
          y: height / 2 - size / 2,
          size,
          font,
          color: rgb(0.45, 0.45, 0.45),
          opacity: alpha,
          rotate: degrees(35),
        });
      }

      const out = await doc.save();
      downloadBlob(file.file.name.replace(/\.pdf$/i, "-watermarked.pdf"), bytesToBlob(out, "application/pdf"));
    } catch (e) {
      setError(pdfError(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FileDropZone
            accept=".pdf"
            multiple={false}
            onFiles={(files) => {
              const f = files[0];
              if (!f) return;
              setError(null);
              setFile({ key: nextFileKey(), file: f });
            }}
            title="Drop a PDF to watermark"
          />
          {file && (
            <FileList items={[{ key: file.key, name: file.file.name, size: file.file.size }]} onChange={() => setFile(null)} />
          )}
          <TextField
            label="Watermark text"
            value={text}
            onChange={setText}
            placeholder="CONFIDENTIAL"
          />
          <FieldGrid>
            <NumberField
              label="Font size (pt)"
              value={fontSize}
              onChange={setFontSize}
              min={12}
            />
            <NumberField
              label="Opacity (0.05–0.9)"
              value={opacity}
              onChange={setOpacity}
              min={0.05}
              step={0.05}
            />
          </FieldGrid>
          {error && <Verdict tone="bad"><strong>"Could not watermark PDF"</strong> — {error}</Verdict>}
          <Button onClick={applyWatermark} disabled={!file || !text.trim() || busy} className="w-full">
            <Download className="mr-2 h-4 w-4" />
            {busy ? "Applying..." : "Add Watermark & Download"}
          </Button>
        </div>
      }
      results={
        <Verdict tone="neutral"><strong>"Diagonal text watermark"</strong> — "Stamps your text diagonally across the center of every page in the PDF."</Verdict>
      }
    />
  );
}

/* ================================================================== */
/* 4. Add Page Numbers to PDF                                          */
/* ================================================================== */

export function PdfPageNumbers() {
  const [file, setFile] = React.useState<{ key: string; file: File } | null>(null);
  const [position, setPosition] = React.useState("bottom-center");
  const [format, setFormat] = React.useState("page-of-total");
  const [startAt, setStartAt] = React.useState("1");
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const addNumbers = async () => {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const { PDFDocument, StandardFonts, rgb } = await loadPdfLib();
      const doc = await PDFDocument.load(await readBytes(file.file));
      const font = await doc.embedFont(StandardFonts.Helvetica);
      const pages = doc.getPages();
      const total = pages.length;
      const offset = Math.max(1, Math.floor(Number(startAt) || 1)) - 1;
      const size = 10;

      pages.forEach((page, idx) => {
        const num = idx + 1 + offset;
        const label = format === "page-of-total" ? `Page ${num} of ${total + offset}` : `${num}`;
        const { width, height } = page.getSize();
        const textWidth = font.widthOfTextAtSize(label, size);
        const margin = 28;
        const x = position.endsWith("left")
          ? margin
          : position.endsWith("right")
            ? width - textWidth - margin
            : (width - textWidth) / 2;
        const y = position.startsWith("top") ? height - margin : margin;

        page.drawText(label, { x, y, size, font, color: rgb(0.25, 0.25, 0.25) });
      });

      const out = await doc.save();
      downloadBlob(file.file.name.replace(/\.pdf$/i, "-numbered.pdf"), bytesToBlob(out, "application/pdf"));
    } catch (e) {
      setError(pdfError(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FileDropZone
            accept=".pdf"
            multiple={false}
            onFiles={(files) => {
              const f = files[0];
              if (!f) return;
              setError(null);
              setFile({ key: nextFileKey(), file: f });
            }}
            title="Drop a PDF to number"
          />
          {file && (
            <FileList items={[{ key: file.key, name: file.file.name, size: file.file.size }]} onChange={() => setFile(null)} />
          )}
          <FieldGrid>
            <SelectField
              label="Position"
              value={position}
              onChange={setPosition}
              options={[
                { value: "bottom-center", label: "Bottom center" },
                { value: "bottom-right", label: "Bottom right" },
                { value: "bottom-left", label: "Bottom left" },
                { value: "top-right", label: "Top right" },
                { value: "top-center", label: "Top center" },
              ]}
            />
            <SelectField
              label="Format"
              value={format}
              onChange={setFormat}
              options={[
                { value: "page-of-total", label: "Page 1 of N" },
                { value: "number-only", label: "1, 2, 3..." },
              ]}
            />
          </FieldGrid>
          <NumberField
            label="Starting number"
            value={startAt}
            onChange={setStartAt}
            min={1}
          />
          {error && <Verdict tone="bad"><strong>"Could not add page numbers"</strong> — {error}</Verdict>}
          <Button onClick={addNumbers} disabled={!file || busy} className="w-full">
            <Download className="mr-2 h-4 w-4" />
            {busy ? "Numbering..." : "Add Page Numbers & Download"}
          </Button>
        </div>
      }
      results={
        <Verdict tone="neutral"><strong>"Clean page numbering"</strong> — "Adds crisp vector page numbers to every page without altering your existing layout."</Verdict>
      }
    />
  );
}

/* ================================================================== */
/* 5. Sign PDF                                                         */
/* ================================================================== */

export function SignPdf() {
  const [file, setFile] = React.useState<{ key: string; file: File } | null>(null);
  const [pageNum, setPageNum] = React.useState("1");
  const [xPct, setXPct] = React.useState("65");
  const [yPct, setYPct] = React.useState("14");
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [hasStroke, setHasStroke] = React.useState(false);
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const drawingRef = React.useRef(false);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * e.currentTarget.width,
      y: ((e.clientY - rect.top) / rect.height) * e.currentTarget.height,
    };
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    drawingRef.current = true;
    const { x, y } = getPoint(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#111827";
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const { x, y } = getPoint(e);
    ctx.lineTo(x, y);
    ctx.stroke();
    setHasStroke(true);
  };

  const clearPad = () => {
    const c = canvasRef.current;
    if (!c) return;
    c.getContext("2d")?.clearRect(0, 0, c.width, c.height);
    setHasStroke(false);
  };

  const signAndDownload = async () => {
    if (!file || !canvasRef.current || !hasStroke) return;
    setBusy(true);
    setError(null);
    try {
      const pngBlob = await new Promise<Blob>((resolve, reject) =>
        canvasRef.current!.toBlob(
          (b) => (b ? resolve(b) : reject(new Error("Signature export failed"))),
          "image/png"
        )
      );
      const { PDFDocument } = await loadPdfLib();
      const doc = await PDFDocument.load(await readBytes(file.file));
      const pages = doc.getPages();
      const idx = Math.max(0, Math.min(pages.length - 1, (Number(pageNum) || 1) - 1));
      const target = pages[idx];
      const sigImg = await doc.embedPng(new Uint8Array(await pngBlob.arrayBuffer()));
      const { width, height } = target.getSize();
      const sigW = Math.min(180, width * 0.28);
      const sigH = sigW * (canvasRef.current.height / canvasRef.current.width);
      const x = Math.max(12, Math.min(width - sigW - 12, (Number(xPct) / 100) * width));
      const y = Math.max(12, Math.min(height - sigH - 12, (Number(yPct) / 100) * height));

      target.drawImage(sigImg, { x, y, width: sigW, height: sigH });
      const out = await doc.save();
      downloadBlob(file.file.name.replace(/\.pdf$/i, "-signed.pdf"), bytesToBlob(out, "application/pdf"));
    } catch (e) {
      setError(pdfError(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FileDropZone
            accept=".pdf"
            multiple={false}
            onFiles={(files) => {
              const f = files[0];
              if (!f) return;
              setError(null);
              setFile({ key: nextFileKey(), file: f });
            }}
            title="Drop a PDF to sign"
          />
          {file && (
            <FileList items={[{ key: file.key, name: file.file.name, size: file.file.size }]} onChange={() => setFile(null)} />
          )}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-sm font-medium">
              <span className="flex items-center gap-1.5">
                <PenTool className="h-4 w-4" /> Draw your signature
              </span>
              <Button type="button" variant="ghost" size="sm" onClick={clearPad}>
                <Eraser className="mr-1 h-3.5 w-3.5" /> Clear
              </Button>
            </div>
            <canvas
              ref={canvasRef}
              width={520}
              height={160}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={() => {
                drawingRef.current = false;
              }}
              onPointerLeave={() => {
                drawingRef.current = false;
              }}
              className={cn(
                "w-full h-36 rounded-md border bg-white touch-none cursor-crosshair",
                "border-border"
              )}
            />
          </div>
          <FieldGrid>
            <NumberField label="Page #" value={pageNum} onChange={setPageNum} min={1} />
            <NumberField label="Horizontal (%)" value={xPct} onChange={setXPct} min={0} />
            <NumberField label="From bottom (%)" value={yPct} onChange={setYPct} min={0} />
          </FieldGrid>
          {error && <Verdict tone="bad"><strong>"Could not sign PDF"</strong> — {error}</Verdict>}
          <Button onClick={signAndDownload} disabled={!file || !hasStroke || busy} className="w-full">
            <Download className="mr-2 h-4 w-4" />
            {busy ? "Signing..." : "Sign PDF & Download"}
          </Button>
        </div>
      }
      results={
        <Verdict tone="neutral"><strong>"Private in-browser signing"</strong> — "Your PDF and signature never leave your device. Draw your signature, pick the page and position, and download."</Verdict>
      }
    />
  );
}

/* ================================================================== */
/* 6. Redact PDF                                                       */
/* ================================================================== */

export function RedactPdf() {
  const [file, setFile] = React.useState<{ key: string; file: File } | null>(null);
  const [pageNum, setPageNum] = React.useState("1");
  const [xPct, setXPct] = React.useState("10");
  const [yPct, setYPct] = React.useState("70");
  const [wPct, setWPct] = React.useState("40");
  const [hPct, setHPct] = React.useState("6");
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const redactAndDownload = async () => {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const srcBytes = await readBytes(file.file);
      const { doc: pdfjsDoc, close } = await openWithPdfjs(srcBytes);
      const { PDFDocument } = await loadPdfLib();
      const outDoc = await PDFDocument.create();
      const targetPage = Math.max(1, Math.min(pdfjsDoc.numPages, Number(pageNum) || 1));

      try {
        for (let i = 1; i <= pdfjsDoc.numPages; i++) {
          const page = await pdfjsDoc.getPage(i);
          const origViewport = page.getViewport({ scale: 1 });
          const renderViewport = page.getViewport({ scale: 1.5 });
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.floor(renderViewport.width));
          canvas.height = Math.max(1, Math.floor(renderViewport.height));
          const ctx = canvas.getContext("2d");
          if (!ctx) throw new Error("Canvas unavailable");
          await page.render({ canvasContext: ctx, viewport: renderViewport, intent: "print" } as never).promise;

          if (i === targetPage) {
            ctx.fillStyle = "#000000";
            const rx = (Number(xPct) / 100) * canvas.width;
            const ry = ((100 - Number(yPct) - Number(hPct)) / 100) * canvas.height;
            const rw = (Number(wPct) / 100) * canvas.width;
            const rh = (Number(hPct) / 100) * canvas.height;
            ctx.fillRect(rx, ry, rw, rh);
          }

          const pngBlob = await new Promise<Blob>((resolve, reject) =>
            canvas.toBlob(
              (b) => (b ? resolve(b) : reject(new Error("PNG encoding failed"))),
              "image/png"
            )
          );
          const img = await outDoc.embedPng(new Uint8Array(await pngBlob.arrayBuffer()));
          const outPage = outDoc.addPage([origViewport.width, origViewport.height]);
          outPage.drawImage(img, {
            x: 0,
            y: 0,
            width: origViewport.width,
            height: origViewport.height,
          });
        }
      } finally {
        await close();
      }

      const out = await outDoc.save();
      downloadBlob(file.file.name.replace(/\.pdf$/i, "-redacted.pdf"), bytesToBlob(out, "application/pdf"));
    } catch (e) {
      setError(pdfError(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FileDropZone
            accept=".pdf"
            multiple={false}
            onFiles={(files) => {
              const f = files[0];
              if (!f) return;
              setError(null);
              setFile({ key: nextFileKey(), file: f });
            }}
            title="Drop a PDF to redact"
          />
          {file && (
            <FileList items={[{ key: file.key, name: file.file.name, size: file.file.size }]} onChange={() => setFile(null)} />
          )}
          <FieldGrid>
            <NumberField label="Page #" value={pageNum} onChange={setPageNum} min={1} />
            <NumberField label="Left (%)" value={xPct} onChange={setXPct} min={0} />
            <NumberField label="From bottom (%)" value={yPct} onChange={setYPct} min={0} />
            <NumberField label="Width (%)" value={wPct} onChange={setWPct} min={1} />
            <NumberField label="Height (%)" value={hPct} onChange={setHPct} min={1} />
          </FieldGrid>
          {error && <Verdict tone="bad"><strong>"Could not redact PDF"</strong> — {error}</Verdict>}
          <Button onClick={redactAndDownload} disabled={!file || busy} className="w-full">
            <Download className="mr-2 h-4 w-4" />
            {busy ? "Redacting..." : "Redact & Flatten PDF"}
          </Button>
        </div>
      }
      results={
        <Verdict tone="neutral"><strong>"True flattened redaction"</strong> — "Rasters the page and burns a solid black box over the selected region so underlying text cannot be copied."</Verdict>
      }
    />
  );
}
