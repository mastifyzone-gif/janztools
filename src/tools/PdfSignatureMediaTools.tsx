import { useEffect, useRef, useState } from 'react';
import { PDFDocument, StandardFonts, degrees, rgb } from 'pdf-lib';
import {
  Camera,
  Download,
  Eraser,
  Mic,
  PenTool,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Upload,
  Volume2,
} from 'lucide-react';
import { StatTile } from '../components/ToolControls';
import { NumericInput } from '../components/NumericInput';

function downloadBytes(bytes: Uint8Array, filename: string, mime = 'application/pdf') {
  const copy = new Uint8Array(bytes.length);
  copy.set(bytes);
  const blob = new Blob([copy.buffer], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* -------------------------------------------------------------------------- */
/* 1. PDF Page Numbers & Watermark Tool                                       */
/* -------------------------------------------------------------------------- */
export function PdfPageNumbersWatermarkTool() {
  const [pdfData, setPdfData] = useState<{ name: string; bytes: ArrayBuffer; count: number } | null>(null);
  const [addPageNumbers, setAddPageNumbers] = useState(true);
  const [numberPosition, setNumberPosition] = useState<'bottom-center' | 'bottom-right' | 'top-right'>('bottom-center');
  const [numberFormat, setNumberFormat] = useState<'page-of' | 'number-only'>('page-of');
  const [startNum, setStartNum] = useState(1);

  const [addWatermark, setAddWatermark] = useState(true);
  const [watermarkText, setWatermarkText] = useState('CONFIDENTIAL');
  const [watermarkStyle, setWatermarkStyle] = useState<'diagonal' | 'header'>('diagonal');
  const [watermarkOpacity, setWatermarkOpacity] = useState(0.2);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const onUpload = async (file: File | undefined) => {
    if (!file) return;
    setError('');
    try {
      const buf = await file.arrayBuffer();
      const doc = await PDFDocument.load(buf);
      setPdfData({ name: file.name, bytes: buf, count: doc.getPageCount() });
    } catch {
      setError('Could not read PDF. Please make sure the file is not password-protected.');
    }
  };

  const applyAndDownload = async () => {
    if (!pdfData) return;
    if (!addPageNumbers && (!addWatermark || !watermarkText.trim())) {
      setError('Enable at least page numbers or enter watermark text.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const doc = await PDFDocument.load(pdfData.bytes);
      const font = await doc.embedFont(StandardFonts.HelveticaBold);
      const regularFont = await doc.embedFont(StandardFonts.Helvetica);
      const pages = doc.getPages();
      const total = pages.length;

      pages.forEach((page, idx) => {
        const { width, height } = page.getSize();

        if (addWatermark && watermarkText.trim()) {
          const text = watermarkText.trim();
          if (watermarkStyle === 'diagonal') {
            const fontSize = Math.max(24, Math.min(62, width / Math.max(6, text.length * 0.72)));
            const textWidth = font.widthOfTextAtSize(text, fontSize);
            page.drawText(text, {
              x: width / 2 - textWidth * 0.35,
              y: height / 2 - textWidth * 0.25,
              size: fontSize,
              font,
              color: rgb(0.35, 0.42, 0.55),
              opacity: watermarkOpacity,
              rotate: degrees(38),
            });
          } else {
            const fontSize = 11;
            const textWidth = font.widthOfTextAtSize(text, fontSize);
            page.drawText(text, {
              x: (width - textWidth) / 2,
              y: height - 26,
              size: fontSize,
              font,
              color: rgb(0.35, 0.42, 0.55),
              opacity: Math.min(0.85, watermarkOpacity + 0.2),
            });
          }
        }

        if (addPageNumbers) {
          const num = startNum + idx;
          const label = numberFormat === 'page-of' ? `Page ${num} of ${startNum + total - 1}` : `${num}`;
          const fontSize = 10;
          const tw = regularFont.widthOfTextAtSize(label, fontSize);
          let x = (width - tw) / 2;
          let y = 20;
          if (numberPosition === 'bottom-right') {
            x = width - tw - 28;
            y = 20;
          } else if (numberPosition === 'top-right') {
            x = width - tw - 28;
            y = height - 26;
          }
          page.drawText(label, {
            x,
            y,
            size: fontSize,
            font: regularFont,
            color: rgb(0.2, 0.25, 0.33),
          });
        }
      });

      const out = await doc.save();
      downloadBytes(out, `stamped-${pdfData.name}`);
    } catch {
      setError('Failed to update PDF pages. Try another unencrypted PDF file.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <label className="flex flex-col items-center justify-center p-7 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 hover:border-blue-500 cursor-pointer text-center transition-colors">
        <Upload className="w-6 h-6 text-blue-700 mb-2" aria-hidden="true" />
        <span className="text-sm font-semibold text-slate-800">
          {pdfData ? `${pdfData.name} (${pdfData.count} pages)` : 'Choose a PDF to stamp'}
        </span>
        <span className="text-xs text-slate-500 mt-1">Processed locally in your browser — never uploaded</span>
        <input type="file" accept="application/pdf" onChange={(e) => onUpload(e.target.files?.[0])} className="hidden" />
      </label>

      {error && <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">{error}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <input type="checkbox" checked={addPageNumbers} onChange={(e) => setAddPageNumbers(e.target.checked)} className="accent-blue-700" />
            <span>Add Page Numbers</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="pn-pos" className="block text-xs text-slate-600 mb-1">Position</label>
              <select id="pn-pos" value={numberPosition} onChange={(e) => setNumberPosition(e.target.value as 'bottom-center' | 'bottom-right' | 'top-right')} className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white">
                <option value="bottom-center">Bottom Center</option>
                <option value="bottom-right">Bottom Right</option>
                <option value="top-right">Top Right</option>
              </select>
            </div>
            <div>
              <label htmlFor="pn-fmt" className="block text-xs text-slate-600 mb-1">Format</label>
              <select id="pn-fmt" value={numberFormat} onChange={(e) => setNumberFormat(e.target.value as 'page-of' | 'number-only')} className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white">
                <option value="page-of">Page 1 of N</option>
                <option value="number-only">Number Only (1, 2...)</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="pn-start" className="block text-xs text-slate-600 mb-1">Starting Number</label>
            <NumericInput id="pn-start" min={1} value={startNum} onChange={(e) => setStartNum(Math.max(1, Number(e.target.value) || 1))} className="w-28 px-3 py-2 text-xs font-mono rounded-lg border border-slate-300 bg-white" />
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <input type="checkbox" checked={addWatermark} onChange={(e) => setAddWatermark(e.target.checked)} className="accent-blue-700" />
            <span>Add Text Watermark</span>
          </label>
          <div>
            <label htmlFor="wm-txt" className="block text-xs text-slate-600 mb-1">Watermark Text</label>
            <input id="wm-txt" type="text" value={watermarkText} onChange={(e) => setWatermarkText(e.target.value)} placeholder="CONFIDENTIAL" className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="wm-sty" className="block text-xs text-slate-600 mb-1">Placement</label>
              <select id="wm-sty" value={watermarkStyle} onChange={(e) => setWatermarkStyle(e.target.value as 'diagonal' | 'header')} className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white">
                <option value="diagonal">Diagonal Center</option>
                <option value="header">Top Header Stamp</option>
              </select>
            </div>
            <div>
              <label htmlFor="wm-op" className="block text-xs text-slate-600 mb-1">Opacity ({Math.round(watermarkOpacity * 100)}%)</label>
              <input id="wm-op" type="range" min={0.08} max={0.65} step={0.02} value={watermarkOpacity} onChange={(e) => setWatermarkOpacity(Number(e.target.value))} className="w-full accent-blue-700 mt-1.5" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button type="button" onClick={applyAndDownload} disabled={!pdfData || busy} className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-40">
          <Download className="w-4 h-4" />
          <span>{busy ? 'Applying...' : 'Stamp & Download PDF'}</span>
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Digital Signature Pad (Transparent PNG)                                 */
/* -------------------------------------------------------------------------- */
export function DigitalSignaturePadTool() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mode, setMode] = useState<'draw' | 'type'>('draw');
  const [penColor, setPenColor] = useState('#0f172a');
  const [penSize, setPenSize] = useState(3);
  const [typedName, setTypedName] = useState('Jordan Taylor');
  const [typedStyle, setTypedStyle] = useState<'script' | 'serif'>('script');
  const [hasInk, setHasInk] = useState(false);

  const drawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const historyRef = useRef<ImageData[]>([]);

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (mode !== 'draw') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.setPointerCapture(e.pointerId);
    historyRef.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
    if (historyRef.current.length > 25) historyRef.current.shift();

    const pt = getCoords(e);
    drawingRef.current = true;
    lastPointRef.current = pt;

    ctx.fillStyle = penColor;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, penSize / 2, 0, Math.PI * 2);
    ctx.fill();
    setHasInk(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || mode !== 'draw') return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const last = lastPointRef.current;
    if (!canvas || !ctx || !last) return;

    const pt = getCoords(e);
    ctx.strokeStyle = penColor;
    ctx.lineWidth = penSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(last.x, last.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    lastPointRef.current = pt;
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
    lastPointRef.current = null;
  };

  const undo = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const prev = historyRef.current.pop();
    if (canvas && ctx && prev) {
      ctx.putImageData(prev, 0, 0);
    }
  };

  const clearPad = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      historyRef.current = [];
      setHasInk(false);
    }
  };

  const exportSignature = (transparent: boolean) => {
    const outCanvas = document.createElement('canvas');
    outCanvas.width = 900;
    outCanvas.height = 320;
    const outCtx = outCanvas.getContext('2d');
    if (!outCtx) return;

    if (!transparent) {
      outCtx.fillStyle = '#ffffff';
      outCtx.fillRect(0, 0, outCanvas.width, outCanvas.height);
    }

    if (mode === 'draw' && canvasRef.current) {
      outCtx.drawImage(canvasRef.current, 0, 0, outCanvas.width, outCanvas.height);
    } else {
      outCtx.fillStyle = penColor;
      outCtx.font =
        typedStyle === 'script'
          ? 'italic 84px "Brush Script MT", "Segoe Script", "Apple Chancery", Georgia, cursive'
          : 'italic 72px Georgia, "Times New Roman", serif';
      outCtx.textAlign = 'center';
      outCtx.textBaseline = 'middle';
      outCtx.fillText(typedName.trim() || 'Signature', outCanvas.width / 2, outCanvas.height / 2);
    }

    outCanvas.toBlob((blob) => {
      if (blob) downloadBlob(blob, transparent ? 'clearkit-signature-transparent.png' : 'clearkit-signature-white.png');
    }, 'image/png');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200">
          <button type="button" onClick={() => setMode('draw')} className={`px-3.5 py-2 text-xs font-semibold rounded-lg ${mode === 'draw' ? 'bg-white shadow-xs text-slate-900' : 'text-slate-600'}`}>
            <PenTool className="w-3.5 h-3.5 inline mr-1.5" />Draw Signature
          </button>
          <button type="button" onClick={() => setMode('type')} className={`px-3.5 py-2 text-xs font-semibold rounded-lg ${mode === 'type' ? 'bg-white shadow-xs text-slate-900' : 'text-slate-600'}`}>
            Type Signature
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            {[
              { color: '#0f172a', label: 'Ink Black' },
              { color: '#1d4ed8', label: 'Blue Ink' },
              { color: '#0f4c81', label: 'Navy' },
            ].map((c) => (
              <button
                key={c.color}
                type="button"
                aria-label={c.label}
                onClick={() => setPenColor(c.color)}
                className={`w-6 h-6 rounded-full border-2 ${penColor === c.color ? 'border-slate-900 scale-110' : 'border-slate-200'}`}
                style={{ backgroundColor: c.color }}
              />
            ))}
          </div>
          {mode === 'draw' && (
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <span>Thickness</span>
              <input type="range" min={1.5} max={7} step={0.5} value={penSize} onChange={(e) => setPenSize(Number(e.target.value))} className="w-20 accent-blue-700" />
            </div>
          )}
        </div>
      </div>

      {mode === 'draw' ? (
        <div className="space-y-2">
          <div className="rounded-xl border border-slate-300 bg-[linear-gradient(45deg,#f8fafc_25%,transparent_25%),linear-gradient(-45deg,#f8fafc_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f8fafc_75%),linear-gradient(-45deg,transparent_75%,#f8fafc_75%)] bg-[length:20px_20px] bg-[position:0_0,0_10px,10px_-10px,-10px_0] overflow-hidden relative">
            <canvas
              ref={canvasRef}
              width={900}
              height={320}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="w-full h-56 sm:h-64 touch-none cursor-crosshair block"
            />
            {!hasInk && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs text-slate-400">
                Sign above with your mouse, trackpad, finger, or stylus
              </div>
            )}
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button type="button" onClick={undo} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white hover:bg-slate-50">
                <RotateCcw className="w-3.5 h-3.5" /> Undo
              </button>
              <button type="button" onClick={clearPad} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-rose-600">
                <Eraser className="w-3.5 h-3.5" /> Clear
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label htmlFor="sig-name" className="block text-xs font-medium text-slate-600 mb-1">Full Name</label>
              <input id="sig-name" type="text" value={typedName} onChange={(e) => setTypedName(e.target.value)} className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300" />
            </div>
            <div>
              <label htmlFor="sig-style" className="block text-xs font-medium text-slate-600 mb-1">Font Style</label>
              <select id="sig-style" value={typedStyle} onChange={(e) => setTypedStyle(e.target.value as 'script' | 'serif')} className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white">
                <option value="script">Handwritten Script</option>
                <option value="serif">Executive Italic Serif</option>
              </select>
            </div>
          </div>
          <div
            className="h-44 rounded-xl border border-slate-200 bg-white flex items-center justify-center px-6 text-4xl sm:text-5xl italic select-none"
            style={{
              color: penColor,
              fontFamily: typedStyle === 'script' ? '"Brush Script MT", "Segoe Script", Georgia, cursive' : 'Georgia, serif',
            }}
          >
            {typedName || 'Signature'}
          </div>
        </div>
      )}

      <div className="flex flex-wrap justify-end gap-2.5">
        <button type="button" onClick={() => exportSignature(false)} className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800">
          <Download className="w-4 h-4" /> Download White PNG
        </button>
        <button type="button" onClick={() => exportSignature(true)} className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800">
          <Download className="w-4 h-4" /> Download Transparent PNG
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Photo EXIF Metadata Viewer & Stripper                                   */
/* -------------------------------------------------------------------------- */
interface ExifSummary {
  make?: string;
  model?: string;
  software?: string;
  dateTime?: string;
  iso?: number;
  gpsLat?: number;
  gpsLon?: number;
  segmentCount: number;
}

function readAscii(view: DataView, start: number, len: number): string {
  let out = '';
  for (let i = 0; i < len && start + i < view.byteLength; i++) {
    const ch = view.getUint8(start + i);
    if (ch === 0) break;
    if (ch >= 32 && ch <= 126) out += String.fromCharCode(ch);
  }
  return out.trim();
}

function readRational(view: DataView, offset: number, little: boolean): number {
  if (offset + 8 > view.byteLength) return 0;
  const num = view.getUint32(offset, little);
  const den = view.getUint32(offset + 4, little);
  return den === 0 ? 0 : num / den;
}

function parseJpegExif(buf: ArrayBuffer): ExifSummary {
  const view = new DataView(buf);
  const summary: ExifSummary = { segmentCount: 0 };
  if (view.byteLength < 4 || view.getUint16(0, false) !== 0xffd8) return summary;

  let pos = 2;
  while (pos + 4 < view.byteLength) {
    const marker = view.getUint16(pos, false);
    if (marker === 0xffda || marker === 0xffd9) break;
    const len = view.getUint16(pos + 2, false);
    if (len < 2) break;
    if (marker >= 0xffe1 && marker <= 0xffef) summary.segmentCount++;

    if (marker === 0xffe1 && pos + 10 < view.byteLength) {
      const header = readAscii(view, pos + 4, 4);
      if (header === 'Exif') {
        const tiffStart = pos + 10;
        if (tiffStart + 8 < view.byteLength) {
          const byteOrder = view.getUint16(tiffStart, false);
          const little = byteOrder === 0x4949;
          const ifdOffset = view.getUint32(tiffStart + 4, little);
          const parseIfd = (dirStart: number, isGps = false) => {
            if (dirStart + 2 >= view.byteLength) return;
            const entries = view.getUint16(dirStart, little);
            let gpsLatRef = 'N';
            let gpsLonRef = 'E';
            for (let i = 0; i < entries; i++) {
              const entry = dirStart + 2 + i * 12;
              if (entry + 12 > view.byteLength) break;
              const tag = view.getUint16(entry, little);
              const type = view.getUint16(entry + 2, little);
              const count = view.getUint32(entry + 4, little);
              const valOff = view.getUint32(entry + 8, little);

              const getString = () => {
                if (count <= 4) return readAscii(view, entry + 8, count);
                return readAscii(view, tiffStart + valOff, Math.min(count, 64));
              };

              if (!isGps) {
                if (tag === 0x010f) summary.make = getString();
                else if (tag === 0x0110) summary.model = getString();
                else if (tag === 0x0131) summary.software = getString();
                else if (tag === 0x0132 || tag === 0x9003) summary.dateTime = summary.dateTime || getString();
                else if (tag === 0x8769) parseIfd(tiffStart + valOff, false);
                else if (tag === 0x8825) parseIfd(tiffStart + valOff, true);
                else if (tag === 0x8827 && type === 3) summary.iso = view.getUint16(entry + 8, little);
              } else {
                if (tag === 1) gpsLatRef = getString() || 'N';
                else if (tag === 3) gpsLonRef = getString() || 'E';
                else if (tag === 2 && count === 3 && tiffStart + valOff + 24 <= view.byteLength) {
                  const d = readRational(view, tiffStart + valOff, little);
                  const m = readRational(view, tiffStart + valOff + 8, little);
                  const s = readRational(view, tiffStart + valOff + 16, little);
                  const dec = d + m / 60 + s / 3600;
                  summary.gpsLat = gpsLatRef === 'S' ? -dec : dec;
                } else if (tag === 4 && count === 3 && tiffStart + valOff + 24 <= view.byteLength) {
                  const d = readRational(view, tiffStart + valOff, little);
                  const m = readRational(view, tiffStart + valOff + 8, little);
                  const s = readRational(view, tiffStart + valOff + 16, little);
                  const dec = d + m / 60 + s / 3600;
                  summary.gpsLon = gpsLonRef === 'W' ? -dec : dec;
                }
              }
            }
          };
          parseIfd(tiffStart + ifdOffset);
        }
      }
    }
    pos += 2 + len;
  }
  return summary;
}

export function PhotoExifMetadataTool() {
  const [fileInfo, setFileInfo] = useState<{
    name: string;
    size: number;
    type: string;
    width: number;
    height: number;
    previewUrl: string;
    exif: ExifSummary;
  } | null>(null);
  const [cleaned, setCleaned] = useState<{ url: string; size: number; blob: Blob } | null>(null);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setCleaned(null);
    const buf = await file.arrayBuffer();
    const exif = file.type.includes('jpeg') || /\.jpe?g$/i.test(file.name) ? parseJpegExif(buf) : { segmentCount: 0 };
    const previewUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setFileInfo({
        name: file.name,
        size: file.size,
        type: file.type || 'image/jpeg',
        width: img.naturalWidth,
        height: img.naturalHeight,
        previewUrl,
        exif,
      });
    };
    img.src = previewUrl;
  };

  const stripMetadata = () => {
    if (!fileInfo) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0);
      const outMime = fileInfo.type === 'image/png' ? 'image/png' : 'image/jpeg';
      canvas.toBlob(
        (blob) => {
          if (!blob) return;
          const url = URL.createObjectURL(blob);
          setCleaned({ url, size: blob.size, blob });
        },
        outMime,
        0.95
      );
    };
    img.src = fileInfo.previewUrl;
  };

  const hasExif =
    fileInfo &&
    (fileInfo.exif.make ||
      fileInfo.exif.model ||
      fileInfo.exif.dateTime ||
      fileInfo.exif.gpsLat !== undefined ||
      fileInfo.exif.segmentCount > 0);

  return (
    <div className="space-y-6">
      <label className="flex flex-col items-center justify-center p-7 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 hover:border-blue-500 cursor-pointer text-center transition-colors">
        <Upload className="w-6 h-6 text-blue-700 mb-2" aria-hidden="true" />
        <span className="text-sm font-semibold text-slate-800">Select JPG, PNG, or WebP photo</span>
        <span className="text-xs text-slate-500 mt-1">Inspect hidden camera, date &amp; GPS location tags and strip them locally</span>
        <input type="file" accept="image/*" onChange={(e) => handleFile(e.target.files?.[0])} className="hidden" />
      </label>

      {fileInfo && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <StatTile label="Dimensions" value={`${fileInfo.width} × ${fileInfo.height}`} subtext={fileInfo.type} />
            <StatTile label="Original Size" value={`${(fileInfo.size / 1024).toFixed(1)} KB`} />
            <StatTile
              label="Metadata Status"
              value={hasExif ? 'Metadata Found' : 'No EXIF Found'}
              subtext={fileInfo.exif.gpsLat !== undefined ? 'Contains GPS coordinates' : `${fileInfo.exif.segmentCount} APP header(s)`}
              emphasis={Boolean(hasExif)}
            />
          </div>

          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
              Extracted Photo Details
            </div>
            <div className="divide-y divide-slate-100 text-xs">
              {[
                { k: 'Camera Make', v: fileInfo.exif.make || 'Not present' },
                { k: 'Camera Model', v: fileInfo.exif.model || 'Not present' },
                { k: 'Date / Time Taken', v: fileInfo.exif.dateTime || 'Not present' },
                { k: 'Software', v: fileInfo.exif.software || 'Not present' },
                { k: 'ISO Speed', v: fileInfo.exif.iso ? String(fileInfo.exif.iso) : 'Not present' },
                {
                  k: 'GPS Coordinates',
                  v:
                    fileInfo.exif.gpsLat !== undefined && fileInfo.exif.gpsLon !== undefined
                      ? `${fileInfo.exif.gpsLat.toFixed(5)}, ${fileInfo.exif.gpsLon.toFixed(5)}`
                      : 'None detected',
                },
              ].map((row) => (
                <div key={row.k} className="px-4 py-2.5 flex items-center justify-between gap-4">
                  <span className="text-slate-500">{row.k}</span>
                  <span className="font-mono text-slate-900">{row.v}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button type="button" onClick={stripMetadata} className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800">
              <ShieldCheck className="w-4 h-4" /> Remove All EXIF &amp; GPS Data
            </button>

            {cleaned && (
              <button
                type="button"
                onClick={() => downloadBlob(cleaned.blob, `clean-${fileInfo.name}`)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
              >
                <Download className="w-4 h-4" /> Download Clean Photo ({(cleaned.size / 1024).toFixed(1)} KB)
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Webcam, Mic & Speaker Tester                                            */
/* -------------------------------------------------------------------------- */
export function WebcamMicSpeakerTester() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const camStreamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const [camActive, setCamActive] = useState(false);
  const [camInfo, setCamInfo] = useState('');
  const [camError, setCamError] = useState('');

  const [micActive, setMicActive] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [micPeak, setMicPeak] = useState(0);
  const [micError, setMicError] = useState('');

  const stopCamera = () => {
    camStreamRef.current?.getTracks().forEach((t) => t.stop());
    camStreamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setCamActive(false);
  };

  const stopMic = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    micStreamRef.current?.getTracks().forEach((t) => t.stop());
    micStreamRef.current = null;
    setMicActive(false);
    setMicLevel(0);
  };

  useEffect(() => {
    return () => {
      stopCamera();
      stopMic();
      audioCtxRef.current?.close().catch(() => {});
    };
  }, []);

  const startCamera = async () => {
    setCamError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 720 } } });
      camStreamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      const track = stream.getVideoTracks()[0];
      const settings = track.getSettings();
      setCamInfo(`${track.label || 'Webcam'} (${settings.width || '?'}×${settings.height || '?'})`);
      setCamActive(true);
    } catch {
      setCamError('Camera access was blocked or no webcam was found. Check browser site permissions.');
    }
  };

  const takeSnapshot = () => {
    const vid = videoRef.current;
    if (!vid || !vid.videoWidth) return;
    const canvas = document.createElement('canvas');
    canvas.width = vid.videoWidth;
    canvas.height = vid.videoHeight;
    canvas.getContext('2d')?.drawImage(vid, 0, 0);
    canvas.toBlob((blob) => {
      if (blob) downloadBlob(blob, 'clearkit-webcam-snapshot.png');
    }, 'image/png');
  };

  const startMic = async () => {
    setMicError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      src.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      setMicActive(true);

      const tick = () => {
        analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) {
          const val = (data[i] - 128) / 128;
          sum += val * val;
        }
        const rms = Math.min(100, Math.round(Math.sqrt(sum / data.length) * 260));
        setMicLevel(rms);
        setMicPeak((p) => Math.max(p, rms));
        rafRef.current = requestAnimationFrame(tick);
      };
      tick();
    } catch {
      setMicError('Microphone access was blocked or no mic was detected.');
    }
  };

  const playChannelTest = (pan: -1 | 0 | 1) => {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = audioCtxRef.current || new AudioCtx();
    audioCtxRef.current = ctx;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const panner = ctx.createStereoPanner();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pan === -1 ? 440 : pan === 1 ? 587.33 : 523.25, ctx.currentTime);
    panner.pan.setValueAtTime(pan, ctx.currentTime);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.55);

    osc.connect(gain).connect(panner).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.6);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
              <Camera className="w-4 h-4 text-blue-700" /> Webcam Preview
            </h3>
            {camActive ? (
              <div className="flex gap-2">
                <button type="button" onClick={takeSnapshot} className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 hover:bg-slate-50">
                  Save Snapshot
                </button>
                <button type="button" onClick={stopCamera} className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-rose-600 text-white hover:bg-rose-700">
                  Stop Cam
                </button>
              </div>
            ) : (
              <button type="button" onClick={startCamera} className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800">
                Test Webcam
              </button>
            )}
          </div>
          <div className="aspect-video rounded-lg bg-slate-900 overflow-hidden flex items-center justify-center text-xs text-slate-400">
            <video ref={videoRef} autoPlay playsInline muted className={`w-full h-full object-cover ${camActive ? 'block' : 'hidden'}`} />
            {!camActive && <span>Click &ldquo;Test Webcam&rdquo; to preview your camera locally</span>}
          </div>
          {camInfo && <div className="text-xs text-slate-600 font-mono">{camInfo}</div>}
          {camError && <div className="text-xs text-rose-600">{camError}</div>}
        </div>

        <div className="space-y-4">
          <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                <Mic className="w-4 h-4 text-blue-700" /> Microphone Input Meter
              </h3>
              {micActive ? (
                <button type="button" onClick={stopMic} className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-rose-600 text-white hover:bg-rose-700">
                  Stop Mic
                </button>
              ) : (
                <button type="button" onClick={startMic} className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800">
                  Test Microphone
                </button>
              )}
            </div>
            <div className="h-5 w-full rounded-full bg-slate-100 overflow-hidden border border-slate-200">
              <div
                className={`h-full transition-all duration-75 ${micLevel > 70 ? 'bg-amber-500' : 'bg-blue-600'}`}
                style={{ width: `${micLevel}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-slate-600 font-mono">
              <span>Live Level: {micLevel}%</span>
              <span>Peak: {micPeak}%</span>
            </div>
            {micError && <div className="text-xs text-rose-600">{micError}</div>}
          </div>

          <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-3">
            <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-blue-700" /> Left / Right Speaker Test
            </h3>
            <div className="grid grid-cols-3 gap-2">
              <button type="button" onClick={() => playChannelTest(-1)} className="px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 hover:bg-blue-50 hover:border-blue-300">
                Left Ear
              </button>
              <button type="button" onClick={() => playChannelTest(0)} className="px-3 py-2 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800">
                Both Stereo
              </button>
              <button type="button" onClick={() => playChannelTest(1)} className="px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 hover:bg-blue-50 hover:border-blue-300">
                Right Ear
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
