import { useEffect, useMemo, useRef, useState } from 'react';
import { PDFDocument, StandardFonts, degrees, rgb } from 'pdf-lib';
import { ArrowDown, ArrowUp, Download, Plus, RotateCw, Trash2, Upload } from 'lucide-react';
import { CopyButton, StatTile, formatUSD } from '../components/ToolControls';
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

export function MergePdfTool() {
  const [files, setFiles] = useState<{ name: string; bytes: ArrayBuffer; pages: number }[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleFiles = async (list: FileList | null) => {
    if (!list) return;
    setError('');
    const next: { name: string; bytes: ArrayBuffer; pages: number }[] = [];
    for (const file of Array.from(list)) {
      try {
        const buf = await file.arrayBuffer();
        const doc = await PDFDocument.load(buf);
        next.push({ name: file.name, bytes: buf, pages: doc.getPageCount() });
      } catch {
        setError(`Could not read "${file.name}". Please ensure it is an unencrypted PDF.`);
      }
    }
    setFiles((prev) => [...prev, ...next]);
  };

  const move = (idx: number, dir: -1 | 1) => {
    setFiles((prev) => {
      const target = idx + dir;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      [copy[idx], copy[target]] = [copy[target], copy[idx]];
      return copy;
    });
  };

  const mergeAll = async () => {
    if (files.length < 2) return;
    setBusy(true);
    setError('');
    try {
      const merged = await PDFDocument.create();
      for (const f of files) {
        const src = await PDFDocument.load(f.bytes);
        const copied = await merged.copyPages(src, src.getPageIndices());
        copied.forEach((p) => merged.addPage(p));
      }
      const out = await merged.save();
      downloadBytes(out, 'clearkit-merged.pdf');
    } catch {
      setError('Failed to merge one of the PDFs. Check for password protection.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <label className="flex flex-col items-center justify-center p-8 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 hover:border-blue-500 cursor-pointer transition-colors text-center">
        <Upload className="w-6 h-6 text-blue-700 mb-2" aria-hidden="true" />
        <span className="text-sm font-semibold text-slate-800">Select 2 or more PDF files</span>
        <span className="text-xs text-slate-500 mt-1">100% browser-side — files never leave your device</span>
        <input type="file" accept="application/pdf" multiple onChange={(e) => handleFiles(e.target.files)} className="hidden" />
      </label>

      {error && <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">{error}</div>}

      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((f, idx) => (
            <div key={`${f.name}-${idx}`} className="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 bg-white">
              <div className="min-w-0">
                <div className="text-sm font-medium text-slate-800 truncate">{idx + 1}. {f.name}</div>
                <div className="text-xs text-slate-500">{f.pages} page{f.pages === 1 ? '' : 's'}</div>
              </div>
              <div className="flex items-center gap-1">
                <button type="button" onClick={() => move(idx, -1)} disabled={idx === 0} className="p-2 rounded-lg border border-slate-200 text-slate-600 disabled:opacity-30" aria-label="Move up"><ArrowUp className="w-3.5 h-3.5" /></button>
                <button type="button" onClick={() => move(idx, 1)} disabled={idx === files.length - 1} className="p-2 rounded-lg border border-slate-200 text-slate-600 disabled:opacity-30" aria-label="Move down"><ArrowDown className="w-3.5 h-3.5" /></button>
                <button type="button" onClick={() => setFiles((p) => p.filter((_, i) => i !== idx))} className="p-2 rounded-lg border border-slate-200 text-rose-600" aria-label="Remove"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          ))}

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-slate-500">Total pages: {files.reduce((s, f) => s + f.pages, 0)}</span>
            <button type="button" onClick={mergeAll} disabled={files.length < 2 || busy} className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-50">
              <Download className="w-4 h-4" />
              <span>{busy ? 'Merging...' : 'Merge & Download PDF'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function SplitPdfTool() {
  const [pdfData, setPdfData] = useState<{ name: string; bytes: ArrayBuffer; count: number } | null>(null);
  const [rangeText, setRangeText] = useState('1-2');
  const [error, setError] = useState('');

  const onUpload = async (file: File | undefined) => {
    if (!file) return;
    setError('');
    try {
      const buf = await file.arrayBuffer();
      const doc = await PDFDocument.load(buf);
      const count = doc.getPageCount();
      setPdfData({ name: file.name, bytes: buf, count });
      setRangeText(count > 1 ? `1-${Math.min(2, count)}` : '1');
    } catch {
      setError('Unable to open PDF. Ensure it is not password-locked.');
    }
  };

  const extractPages = async () => {
    if (!pdfData) return;
    setError('');
    const indices = new Set<number>();
    for (const part of rangeText.split(',')) {
      const clean = part.trim();
      if (!clean) continue;
      if (clean.includes('-')) {
        const [a, b] = clean.split('-').map((n) => parseInt(n.trim(), 10));
        if (!Number.isNaN(a) && !Number.isNaN(b)) {
          for (let p = Math.min(a, b); p <= Math.max(a, b); p++) {
            if (p >= 1 && p <= pdfData.count) indices.add(p - 1);
          }
        }
      } else {
        const p = parseInt(clean, 10);
        if (!Number.isNaN(p) && p >= 1 && p <= pdfData.count) indices.add(p - 1);
      }
    }
    if (indices.size === 0) {
      setError(`Enter valid page numbers between 1 and ${pdfData.count} (e.g. 1-3, 5).`);
      return;
    }
    const src = await PDFDocument.load(pdfData.bytes);
    const outDoc = await PDFDocument.create();
    const sorted = Array.from(indices).sort((a, b) => a - b);
    const pages = await outDoc.copyPages(src, sorted);
    pages.forEach((p) => outDoc.addPage(p));
    const bytes = await outDoc.save();
    downloadBytes(bytes, `extracted-${pdfData.name}`);
  };

  return (
    <div className="space-y-5">
      <label className="flex flex-col items-center justify-center p-8 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 hover:border-blue-500 cursor-pointer text-center">
        <Upload className="w-6 h-6 text-blue-700 mb-2" aria-hidden="true" />
        <span className="text-sm font-semibold text-slate-800">{pdfData ? `${pdfData.name} (${pdfData.count} pages)` : 'Choose a PDF to split or extract pages'}</span>
        <input type="file" accept="application/pdf" onChange={(e) => onUpload(e.target.files?.[0])} className="hidden" />
      </label>

      {error && <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">{error}</div>}

      {pdfData && (
        <div className="flex flex-col sm:flex-row gap-3 items-end">
          <div className="flex-1 w-full">
            <label htmlFor="sp-range" className="block text-xs font-medium text-slate-600 mb-1.5">
              Pages to Extract (Total: {pdfData.count} · Example: 1-3, 5)
            </label>
            <input id="sp-range" type="text" value={rangeText} onChange={(e) => setRangeText(e.target.value)} className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300" />
          </div>
          <button type="button" onClick={extractPages} className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 min-h-[42px]">
            <Download className="w-4 h-4" />
            <span>Download Extracted PDF</span>
          </button>
        </div>
      )}
    </div>
  );
}

export function ImagesToPdfTool() {
  const [images, setImages] = useState<{ name: string; url: string; file: File }[]>([]);
  const [pageSize, setPageSize] = useState<'letter' | 'a4'>('letter');
  const [busy, setBusy] = useState(false);

  const onFiles = (list: FileList | null) => {
    if (!list) return;
    const added = Array.from(list)
      .filter((f) => f.type.startsWith('image/'))
      .map((f) => ({ name: f.name, url: URL.createObjectURL(f), file: f }));
    setImages((p) => [...p, ...added]);
  };

  const buildPdf = async () => {
    if (images.length === 0) return;
    setBusy(true);
    try {
      const pdfDoc = await PDFDocument.create();
      const [pageW, pageH] = pageSize === 'letter' ? [612, 792] : [595.28, 841.89];
      const margin = 36;

      for (const item of images) {
        // Normalize any image (WebP/PNG/JPG) via canvas to crisp PNG/JPEG bytes
        const imgEl = await new Promise<HTMLImageElement>((res, rej) => {
          const im = new Image();
          im.onload = () => res(im);
          im.onerror = rej;
          im.src = item.url;
        });
        const canvas = document.createElement('canvas');
        canvas.width = imgEl.naturalWidth;
        canvas.height = imgEl.naturalHeight;
        const ctx = canvas.getContext('2d')!;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(imgEl, 0, 0);
        const jpegUrl = canvas.toDataURL('image/jpeg', 0.92);
        const jpgBytes = await fetch(jpegUrl).then((r) => r.arrayBuffer());
        const embedded = await pdfDoc.embedJpg(jpgBytes);

        const maxW = pageW - margin * 2;
        const maxH = pageH - margin * 2;
        const scale = Math.min(maxW / embedded.width, maxH / embedded.height, 1);
        const drawW = embedded.width * scale;
        const drawH = embedded.height * scale;

        const page = pdfDoc.addPage([pageW, pageH]);
        page.drawImage(embedded, {
          x: (pageW - drawW) / 2,
          y: (pageH - drawH) / 2,
          width: drawW,
          height: drawH,
        });
      }
      const bytes = await pdfDoc.save();
      downloadBytes(bytes, 'clearkit-images.pdf');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 cursor-pointer">
          <Plus className="w-4 h-4" />
          <span>Add JPG / PNG / WebP Images</span>
          <input type="file" accept="image/*" multiple onChange={(e) => onFiles(e.target.files)} className="hidden" />
        </label>
        <select value={pageSize} onChange={(e) => setPageSize(e.target.value as 'letter' | 'a4')} className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white">
          <option value="letter">US Letter (8.5 × 11 in)</option>
          <option value="a4">A4 Standard</option>
        </select>
      </div>

      {images.length > 0 && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {images.map((img, i) => (
              <div key={`${img.name}-${i}`} className="relative rounded-xl border border-slate-200 overflow-hidden bg-white p-2">
                <img src={img.url} alt={img.name} width={160} height={112} className="w-full h-28 object-cover rounded-lg" />
                <div className="mt-1.5 flex items-center justify-between gap-1">
                  <span className="text-[11px] text-slate-600 truncate">{i + 1}. {img.name}</span>
                  <button type="button" onClick={() => setImages((p) => p.filter((_, idx) => idx !== i))} className="text-rose-600 p-1" aria-label="Remove image"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              </div>
            ))}
          </div>
          <button type="button" onClick={buildPdf} disabled={busy} className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800">
            <Download className="w-4 h-4" />
            <span>{busy ? 'Creating PDF...' : `Convert ${images.length} Image${images.length > 1 ? 's' : ''} to PDF`}</span>
          </button>
        </div>
      )}
    </div>
  );
}

export function RotateDeletePdfTool() {
  const [pdfData, setPdfData] = useState<{ name: string; bytes: ArrayBuffer } | null>(null);
  const [pages, setPages] = useState<{ index: number; rot: number; keep: boolean }[]>([]);
  const [error, setError] = useState('');

  const loadPdf = async (file: File | undefined) => {
    if (!file) return;
    setError('');
    try {
      const buf = await file.arrayBuffer();
      const doc = await PDFDocument.load(buf);
      setPdfData({ name: file.name, bytes: buf });
      setPages(Array.from({ length: doc.getPageCount() }, (_, i) => ({ index: i, rot: 0, keep: true })));
    } catch {
      setError('Could not load PDF file.');
    }
  };

  const savePdf = async () => {
    if (!pdfData) return;
    const kept = pages.filter((p) => p.keep);
    if (kept.length === 0) {
      setError('Keep at least 1 page before saving.');
      return;
    }
    const src = await PDFDocument.load(pdfData.bytes);
    const out = await PDFDocument.create();
    const copied = await out.copyPages(src, kept.map((k) => k.index));
    copied.forEach((p, i) => {
      if (kept[i].rot !== 0) {
        const current = p.getRotation().angle;
        p.setRotation(degrees((current + kept[i].rot) % 360));
      }
      out.addPage(p);
    });
    const bytes = await out.save();
    downloadBytes(bytes, `edited-${pdfData.name}`);
  };

  return (
    <div className="space-y-5">
      <label className="flex flex-col items-center justify-center p-7 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 hover:border-blue-500 cursor-pointer text-center">
        <Upload className="w-6 h-6 text-blue-700 mb-2" aria-hidden="true" />
        <span className="text-sm font-semibold text-slate-800">{pdfData ? pdfData.name : 'Upload PDF to Rotate or Delete Pages'}</span>
        <input type="file" accept="application/pdf" onChange={(e) => loadPdf(e.target.files?.[0])} className="hidden" />
      </label>

      {error && <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">{error}</div>}

      {pages.length > 0 && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {pages.map((p, idx) => (
              <div key={p.index} className={`p-3 rounded-xl border ${p.keep ? 'bg-white border-slate-200' : 'bg-rose-50/60 border-rose-200 opacity-60'}`}>
                <div className="text-sm font-semibold text-slate-800">Page {p.index + 1}</div>
                <div className="text-xs text-slate-500 mb-2">+{p.rot}°</div>
                <div className="flex items-center gap-1.5">
                  <button type="button" onClick={() => setPages((arr) => arr.map((x, i) => i === idx ? { ...x, rot: (x.rot + 90) % 360 } : x))} className="px-2 py-1 text-xs rounded border border-slate-200 hover:bg-slate-50 inline-flex items-center gap-1">
                    <RotateCw className="w-3 h-3" /> 90°
                  </button>
                  <button type="button" onClick={() => setPages((arr) => arr.map((x, i) => i === idx ? { ...x, keep: !x.keep } : x))} className={`px-2 py-1 text-xs rounded border ${p.keep ? 'border-rose-200 text-rose-700' : 'border-emerald-300 text-emerald-700 bg-white'}`}>
                    {p.keep ? 'Delete' : 'Restore'}
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button type="button" onClick={savePdf} className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800">
            <Download className="w-4 h-4" />
            <span>Save Updated PDF ({pages.filter((p) => p.keep).length} pages)</span>
          </button>
        </div>
      )}
    </div>
  );
}

export function InvoiceGeneratorTool() {
  const [fromName, setFromName] = useState('ClearKit Studio LLC');
  const [toName, setToName] = useState('Acme Client Inc.');
  const [invNum, setInvNum] = useState('INV-1042');
  const [taxRate, setTaxRate] = useState(7.5);
  const [items, setItems] = useState([
    { desc: 'Web Design & Consulting', qty: 10, price: 85 },
    { desc: 'SEO Audit & Setup', qty: 1, price: 350 },
  ]);

  const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);
  const tax = (subtotal * taxRate) / 100;
  const total = subtotal + tax;

  const downloadInvoicePdf = async () => {
    const doc = await PDFDocument.create();
    const page = doc.addPage([612, 792]);
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const bold = await doc.embedFont(StandardFonts.HelveticaBold);

    page.drawText('INVOICE', { x: 50, y: 730, size: 24, font: bold, color: rgb(0.05, 0.23, 0.65) });
    page.drawText(`Invoice #: ${invNum}`, { x: 420, y: 736, size: 11, font: bold });
    page.drawText(`Date: ${new Date().toLocaleDateString('en-US')}`, { x: 420, y: 720, size: 10, font });

    page.drawText(`From: ${fromName}`, { x: 50, y: 690, size: 11, font: bold });
    page.drawText(`Bill To: ${toName}`, { x: 50, y: 672, size: 11, font });

    let y = 625;
    page.drawText('Description', { x: 50, y, size: 10, font: bold });
    page.drawText('Qty', { x: 350, y, size: 10, font: bold });
    page.drawText('Rate', { x: 410, y, size: 10, font: bold });
    page.drawText('Amount', { x: 495, y, size: 10, font: bold });
    y -= 20;

    items.forEach((it) => {
      page.drawText(it.desc.slice(0, 45), { x: 50, y, size: 10, font });
      page.drawText(String(it.qty), { x: 350, y, size: 10, font });
      page.drawText(formatUSD(it.price), { x: 410, y, size: 10, font });
      page.drawText(formatUSD(it.qty * it.price), { x: 495, y, size: 10, font });
      y -= 20;
    });

    y -= 20;
    page.drawText(`Subtotal: ${formatUSD(subtotal)}`, { x: 410, y, size: 11, font });
    page.drawText(`Tax (${taxRate}%): ${formatUSD(tax)}`, { x: 410, y: y - 18, size: 11, font });
    page.drawText(`Total Due: ${formatUSD(total)}`, { x: 410, y: y - 40, size: 13, font: bold, color: rgb(0.05, 0.23, 0.65) });

    const bytes = await doc.save();
    downloadBytes(bytes, `${invNum}.pdf`);
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <div>
          <label htmlFor="inv-from" className="block text-xs font-medium text-slate-600 mb-1">Your Business</label>
          <input id="inv-from" type="text" value={fromName} onChange={(e) => setFromName(e.target.value)} className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="inv-to" className="block text-xs font-medium text-slate-600 mb-1">Bill To Client</label>
          <input id="inv-to" type="text" value={toName} onChange={(e) => setToName(e.target.value)} className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="inv-num" className="block text-xs font-medium text-slate-600 mb-1">Invoice #</label>
          <input id="inv-num" type="text" value={invNum} onChange={(e) => setInvNum(e.target.value)} className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="inv-tax" className="block text-xs font-medium text-slate-600 mb-1">Tax (%)</label>
          <NumericInput id="inv-tax" min={0} step={0.25} value={taxRate} onChange={(e) => setTaxRate(Number(e.target.value) || 0)} className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
      </div>

      <div className="space-y-2">
        {items.map((it, idx) => (
          <div key={idx} className="grid grid-cols-12 gap-2 items-center">
            <input type="text" value={it.desc} onChange={(e) => setItems((p) => p.map((x, i) => i === idx ? { ...x, desc: e.target.value } : x))} placeholder="Item description" className="col-span-6 px-3 py-2 text-sm rounded-lg border border-slate-300" />
            <NumericInput min={1} value={it.qty} onChange={(e) => setItems((p) => p.map((x, i) => i === idx ? { ...x, qty: Number(e.target.value) || 0 } : x))} className="col-span-2 px-3 py-2 text-sm font-mono rounded-lg border border-slate-300" />
            <NumericInput min={0} value={it.price} onChange={(e) => setItems((p) => p.map((x, i) => i === idx ? { ...x, price: Number(e.target.value) || 0 } : x))} className="col-span-3 px-3 py-2 text-sm font-mono rounded-lg border border-slate-300" />
            <button type="button" onClick={() => setItems((p) => p.filter((_, i) => i !== idx))} className="col-span-1 p-2 text-rose-600 flex justify-center" aria-label="Remove line"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
        <button type="button" onClick={() => setItems((p) => [...p, { desc: 'Additional Service', qty: 1, price: 100 }])} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 hover:bg-slate-50">
          <Plus className="w-3.5 h-3.5" /> Add Line Item
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatTile label="Subtotal" value={formatUSD(subtotal)} />
        <StatTile label={`Tax (${taxRate}%)`} value={formatUSD(tax)} />
        <StatTile label="Invoice Total" value={formatUSD(total)} emphasis />
      </div>

      <button type="button" onClick={downloadInvoicePdf} className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800">
        <Download className="w-4 h-4" />
        <span>Download PDF Invoice</span>
      </button>
    </div>
  );
}

export function ImageFormatConverter() {
  const [srcUrl, setSrcUrl] = useState('');
  const [fileName, setFileName] = useState('converted');
  const [targetFmt, setTargetFmt] = useState<'image/png' | 'image/jpeg' | 'image/webp'>('image/webp');
  const [quality, setQuality] = useState(90);

  const onSelect = (file: File | undefined) => {
    if (!file) return;
    setFileName(file.name.replace(/\.[^.]+$/, ''));
    setSrcUrl(URL.createObjectURL(file));
  };

  const convertDownload = async () => {
    if (!srcUrl) return;
    const img = await new Promise<HTMLImageElement>((res) => {
      const i = new Image();
      i.onload = () => res(i);
      i.src = srcUrl;
    });
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d')!;
    if (targetFmt === 'image/jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(img, 0, 0);
    const ext = targetFmt.split('/')[1].replace('jpeg', 'jpg');
    canvas.toBlob((blob) => {
      if (!blob) return;
      const u = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = u;
      a.download = `${fileName}.${ext}`;
      a.click();
    }, targetFmt, quality / 100);
  };

  return (
    <div className="space-y-5">
      <label className="flex flex-col items-center justify-center p-7 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 hover:border-blue-500 cursor-pointer text-center">
        <Upload className="w-6 h-6 text-blue-700 mb-2" />
        <span className="text-sm font-semibold text-slate-800">{srcUrl ? `Loaded: ${fileName}` : 'Upload PNG, JPG, or WebP Image'}</span>
        <input type="file" accept="image/*" onChange={(e) => onSelect(e.target.files?.[0])} className="hidden" />
      </label>

      {srcUrl && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="ifc-fmt" className="block text-xs font-medium text-slate-600 mb-1.5">Convert To</label>
              <select id="ifc-fmt" value={targetFmt} onChange={(e) => setTargetFmt(e.target.value as 'image/png' | 'image/jpeg' | 'image/webp')} className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white">
                <option value="image/webp">WebP (Smallest Web Format)</option>
                <option value="image/jpeg">JPG / JPEG</option>
                <option value="image/png">PNG (Lossless)</option>
              </select>
            </div>
            <div>
              <label htmlFor="ifc-q" className="block text-xs font-medium text-slate-600 mb-1.5">Quality ({quality}%)</label>
              <input id="ifc-q" type="range" min={30} max={100} value={quality} onChange={(e) => setQuality(Number(e.target.value))} className="w-full accent-blue-700 mt-2" />
            </div>
          </div>
          <button type="button" onClick={convertDownload} className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800">
            <Download className="w-4 h-4" /> Convert &amp; Download
          </button>
        </div>
      )}
    </div>
  );
}

export function ImageCropResizer() {
  const [srcUrl, setSrcUrl] = useState('');
  const [width, setWidth] = useState(1280);
  const [height, setHeight] = useState(720);

  const presets = [
    { label: 'YouTube 16:9', w: 1280, h: 720 },
    { label: 'Instagram 1:1', w: 1080, h: 1080 },
    { label: 'Portrait 4:5', w: 1080, h: 1350 },
    { label: 'US Passport 2×2"', w: 600, h: 600 },
  ];

  const downloadCropped = async () => {
    if (!srcUrl) return;
    const img = await new Promise<HTMLImageElement>((res) => {
      const i = new Image();
      i.onload = () => res(i);
      i.src = srcUrl;
    });
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d')!;
    const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
    const drawW = img.naturalWidth * scale;
    const drawH = img.naturalHeight * scale;
    ctx.drawImage(img, (width - drawW) / 2, (height - drawH) / 2, drawW, drawH);
    canvas.toBlob((blob) => {
      if (!blob) return;
      const u = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = u;
      a.download = `resized-${width}x${height}.png`;
      a.click();
    }, 'image/png');
  };

  return (
    <div className="space-y-5">
      <label className="flex flex-col items-center justify-center p-7 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 hover:border-blue-500 cursor-pointer text-center">
        <Upload className="w-6 h-6 text-blue-700 mb-2" />
        <span className="text-sm font-semibold text-slate-800">{srcUrl ? 'Change Image' : 'Upload Image to Center-Crop & Resize'}</span>
        <input type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) setSrcUrl(URL.createObjectURL(f)); }} className="hidden" />
      </label>

      <div className="flex flex-wrap gap-2">
        {presets.map((p) => (
          <button key={p.label} type="button" onClick={() => { setWidth(p.w); setHeight(p.h); }} className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white hover:border-blue-400">
            {p.label} ({p.w}×{p.h})
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="icr-w" className="block text-xs font-medium text-slate-600 mb-1">Width (px)</label>
          <NumericInput id="icr-w" min={16} max={6000} value={width} onChange={(e) => setWidth(Number(e.target.value) || 100)} className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="icr-h" className="block text-xs font-medium text-slate-600 mb-1">Height (px)</label>
          <NumericInput id="icr-h" min={16} max={6000} value={height} onChange={(e) => setHeight(Number(e.target.value) || 100)} className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
      </div>

      {srcUrl && (
        <button type="button" onClick={downloadCropped} className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800">
          <Download className="w-4 h-4" /> Download {width}×{height} PNG
        </button>
      )}
    </div>
  );
}

function hexToRgb(hex: string) {
  const clean = hex.replace('#', '');
  const num = parseInt(clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

export function ColorPickerGradient() {
  const [colorA, setColorA] = useState('#0B3AA8');
  const [colorB, setColorB] = useState('#00AEEF');
  const [angle, setAngle] = useState(135);

  const rgbA = useMemo(() => hexToRgb(colorA), [colorA]);
  const cssGradient = `linear-gradient(${angle}deg, ${colorA}, ${colorB})`;

  return (
    <div className="space-y-5">
      <div className="h-32 rounded-xl border border-slate-200 shadow-xs" style={{ background: cssGradient }} />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="cp-a" className="block text-xs font-medium text-slate-600 mb-1.5">Start Color</label>
          <div className="flex items-center gap-2">
            <input id="cp-a" type="color" value={colorA} onChange={(e) => setColorA(e.target.value)} className="w-11 h-10 rounded border border-slate-300 cursor-pointer" />
            <input type="text" value={colorA} onChange={(e) => setColorA(e.target.value)} className="flex-1 px-3 py-2 text-sm font-mono rounded-lg border border-slate-300" />
          </div>
        </div>
        <div>
          <label htmlFor="cp-b" className="block text-xs font-medium text-slate-600 mb-1.5">End Color</label>
          <div className="flex items-center gap-2">
            <input id="cp-b" type="color" value={colorB} onChange={(e) => setColorB(e.target.value)} className="w-11 h-10 rounded border border-slate-300 cursor-pointer" />
            <input type="text" value={colorB} onChange={(e) => setColorB(e.target.value)} className="flex-1 px-3 py-2 text-sm font-mono rounded-lg border border-slate-300" />
          </div>
        </div>
        <div>
          <label htmlFor="cp-ang" className="block text-xs font-medium text-slate-600 mb-1.5">Angle ({angle}°)</label>
          <input id="cp-ang" type="range" min={0} max={360} value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="w-full accent-blue-700 mt-2.5" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <StatTile label="Start RGB" value={`rgb(${rgbA.r}, ${rgbA.g}, ${rgbA.b})`} />
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-xs font-medium text-slate-500">CSS Gradient</div>
            <div className="mt-1 text-xs font-mono text-slate-900 truncate">{cssGradient}</div>
          </div>
          <CopyButton text={`background: ${cssGradient};`} label="Copy CSS" />
        </div>
      </div>
    </div>
  );
}

function luminance(hex: string) {
  const { r, g, b } = hexToRgb(hex);
  const a = [r, g, b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

export function ContrastCheckerTool() {
  const [fg, setFg] = useState('#0F172A');
  const [bg, setBg] = useState('#F8FAFC');

  const ratio = useMemo(() => {
    const l1 = luminance(fg);
    const l2 = luminance(bg);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }, [fg, bg]);

  return (
    <div className="space-y-5">
      <div className="p-6 rounded-xl border border-slate-200 text-center" style={{ backgroundColor: bg, color: fg }}>
        <div className="text-xl font-bold">Accessible Typography Preview</div>
        <div className="text-sm mt-1">Body copy at 14px should pass WCAG AA (4.5:1) or AAA (7.0:1).</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex items-center gap-2">
          <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="w-11 h-10 rounded border border-slate-300" aria-label="Text Color" />
          <input type="text" value={fg} onChange={(e) => setFg(e.target.value)} className="flex-1 px-3 py-2 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
        <div className="flex items-center gap-2">
          <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="w-11 h-10 rounded border border-slate-300" aria-label="Background Color" />
          <input type="text" value={bg} onChange={(e) => setBg(e.target.value)} className="flex-1 px-3 py-2 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatTile label="Contrast Ratio" value={`${ratio.toFixed(2)} : 1`} emphasis />
        <StatTile label="WCAG AA (Normal Text)" value={ratio >= 4.5 ? 'PASS (≥ 4.5)' : 'FAIL (< 4.5)'} />
        <StatTile label="WCAG AAA (Enhanced)" value={ratio >= 7 ? 'PASS (≥ 7.0)' : ratio >= 3 ? 'AA Large Only' : 'FAIL'} />
      </div>
    </div>
  );
}

export function FaviconGeneratorTool() {
  const [srcUrl, setSrcUrl] = useState('');
  const sizes = [16, 32, 180, 512];

  const downloadSize = async (sz: number) => {
    if (!srcUrl) return;
    const img = await new Promise<HTMLImageElement>((res) => {
      const i = new Image();
      i.onload = () => res(i);
      i.src = srcUrl;
    });
    const canvas = document.createElement('canvas');
    canvas.width = sz;
    canvas.height = sz;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(img, 0, 0, sz, sz);
    canvas.toBlob((blob) => {
      if (!blob) return;
      const u = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = u;
      a.download = `favicon-${sz}x${sz}.png`;
      a.click();
    }, 'image/png');
  };

  return (
    <div className="space-y-5">
      <label className="flex flex-col items-center justify-center p-7 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 hover:border-blue-500 cursor-pointer text-center">
        <Upload className="w-6 h-6 text-blue-700 mb-2" />
        <span className="text-sm font-semibold text-slate-800">{srcUrl ? 'Logo Loaded — Click to Replace' : 'Upload Square Logo Image (PNG/JPG/SVG)'}</span>
        <input type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) setSrcUrl(URL.createObjectURL(f)); }} className="hidden" />
      </label>

      {srcUrl && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {sizes.map((sz) => (
            <div key={sz} className="p-4 rounded-xl border border-slate-200 bg-white text-center space-y-2">
              <div className="text-xs font-semibold text-slate-700">{sz} × {sz} px</div>
              <div className="text-[11px] text-slate-500">{sz === 180 ? 'Apple Touch' : sz === 512 ? 'PWA Icon' : 'Browser Tab'}</div>
              <button type="button" onClick={() => downloadSize(sz)} className="w-full py-1.5 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800">
                Download PNG
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ImageWatermarkBlur() {
  const [srcUrl, setSrcUrl] = useState('');
  const [watermark, setWatermark] = useState('ClearKit');
  const [blurPx, setBlurPx] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!srcUrl || !canvasRef.current) return;
    const img = new Image();
    img.onload = () => {
      const c = canvasRef.current!;
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      const ctx = c.getContext('2d')!;
      ctx.filter = blurPx > 0 ? `blur(${blurPx}px)` : 'none';
      ctx.drawImage(img, 0, 0);
      ctx.filter = 'none';
      if (watermark.trim()) {
        const fontSize = Math.max(20, Math.round(c.width * 0.045));
        ctx.font = `bold ${fontSize}px sans-serif`;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.textAlign = 'right';
        ctx.fillText(watermark, c.width - 24, c.height - 24);
      }
    };
    img.src = srcUrl;
  }, [srcUrl, watermark, blurPx]);

  const downloadOut = () => {
    if (!canvasRef.current) return;
    const a = document.createElement('a');
    a.href = canvasRef.current.toDataURL('image/png');
    a.download = 'clearkit-watermarked.png';
    a.click();
  };

  return (
    <div className="space-y-5">
      <label className="flex flex-col items-center justify-center p-7 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 hover:border-blue-500 cursor-pointer text-center">
        <Upload className="w-6 h-6 text-blue-700 mb-2" />
        <span className="text-sm font-semibold text-slate-800">{srcUrl ? 'Change Image' : 'Upload Image to Watermark or Blur'}</span>
        <input type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) setSrcUrl(URL.createObjectURL(f)); }} className="hidden" />
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="iwb-wm" className="block text-xs font-medium text-slate-600 mb-1">Watermark Text (optional)</label>
          <input id="iwb-wm" type="text" value={watermark} onChange={(e) => setWatermark(e.target.value)} className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="iwb-bl" className="block text-xs font-medium text-slate-600 mb-1">Blur Intensity ({blurPx}px)</label>
          <input id="iwb-bl" type="range" min={0} max={24} value={blurPx} onChange={(e) => setBlurPx(Number(e.target.value))} className="w-full accent-blue-700 mt-2" />
        </div>
      </div>

      {srcUrl && (
        <div className="space-y-3">
          <canvas ref={canvasRef} className="max-h-72 w-auto rounded-xl border border-slate-200 mx-auto" />
          <button type="button" onClick={downloadOut} className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800">
            <Download className="w-4 h-4" /> Download Edited PNG
          </button>
        </div>
      )}
    </div>
  );
}
