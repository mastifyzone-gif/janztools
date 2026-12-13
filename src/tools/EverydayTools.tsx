import { useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Download, Plus, Trash2, Upload } from 'lucide-react';
import { CopyButton, ResetButton, StatTile } from '../components/ToolControls';

export function BmiCalculator() {
  const [unitSystem, setUnitSystem] = useState<'us' | 'metric'>('us');
  const [feet, setFeet] = useState(5);
  const [inches, setInches] = useState(9);
  const [pounds, setPounds] = useState(165);

  const [cm, setCm] = useState(175);
  const [kg, setKg] = useState(75);

  const result = useMemo(() => {
    let bmi = 0;
    let heightMeters = 0;
    if (unitSystem === 'us') {
      const totalInches = Math.max(1, feet * 12 + inches);
      heightMeters = totalInches * 0.0254;
      bmi = (703 * Math.max(1, pounds)) / (totalInches * totalInches);
    } else {
      heightMeters = Math.max(0.5, cm / 100);
      bmi = Math.max(1, kg) / (heightMeters * heightMeters);
    }

    let category = 'Healthy Weight';
    let tone = 'text-emerald-700';
    if (bmi < 18.5) {
      category = 'Underweight';
      tone = 'text-amber-700';
    } else if (bmi >= 25 && bmi < 30) {
      category = 'Overweight';
      tone = 'text-amber-700';
    } else if (bmi >= 30) {
      category = 'Obesity';
      tone = 'text-rose-700';
    }

    const minKg = 18.5 * heightMeters * heightMeters;
    const maxKg = 24.9 * heightMeters * heightMeters;
    const minLbs = minKg * 2.20462;
    const maxLbs = maxKg * 2.20462;

    const healthyRange =
      unitSystem === 'us'
        ? `${Math.round(minLbs)} – ${Math.round(maxLbs)} lbs`
        : `${minKg.toFixed(1)} – ${maxKg.toFixed(1)} kg`;

    const gaugePct = Math.min(100, Math.max(0, ((bmi - 12) / (40 - 12)) * 100));

    return { bmi, category, tone, healthyRange, gaugePct };
  }, [unitSystem, feet, inches, pounds, cm, kg]);

  return (
    <div className="space-y-6">
      <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200">
        <button
          type="button"
          onClick={() => setUnitSystem('us')}
          className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors ${
            unitSystem === 'us' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          US Units (ft / in / lbs)
        </button>
        <button
          type="button"
          onClick={() => setUnitSystem('metric')}
          className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors ${
            unitSystem === 'metric' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Metric (cm / kg)
        </button>
      </div>

      {unitSystem === 'us' ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="bmi-ft" className="block text-xs font-medium text-slate-700 mb-1.5">
              Height (Feet)
            </label>
            <input
              id="bmi-ft"
              type="number"
              min={2}
              max={8}
              value={feet}
              onChange={(e) => setFeet(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
          <div>
            <label htmlFor="bmi-in" className="block text-xs font-medium text-slate-700 mb-1.5">
              Height (Inches)
            </label>
            <input
              id="bmi-in"
              type="number"
              min={0}
              max={11}
              value={inches}
              onChange={(e) => setInches(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
          <div>
            <label htmlFor="bmi-lbs" className="block text-xs font-medium text-slate-700 mb-1.5">
              Weight (Pounds)
            </label>
            <input
              id="bmi-lbs"
              type="number"
              min={40}
              max={700}
              value={pounds}
              onChange={(e) => setPounds(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="bmi-cm" className="block text-xs font-medium text-slate-700 mb-1.5">
              Height (cm)
            </label>
            <input
              id="bmi-cm"
              type="number"
              min={80}
              max={250}
              value={cm}
              onChange={(e) => setCm(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
          <div>
            <label htmlFor="bmi-kg" className="block text-xs font-medium text-slate-700 mb-1.5">
              Weight (kg)
            </label>
            <input
              id="bmi-kg"
              type="number"
              min={20}
              max={300}
              value={kg}
              onChange={(e) => setKg(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatTile label="Your BMI Score" value={result.bmi.toFixed(1)} emphasis />
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70">
          <div className="text-xs font-medium text-slate-500">CDC Adult Category</div>
          <div className={`mt-1 text-xl sm:text-2xl font-bold tracking-tight ${result.tone}`}>
            {result.category}
          </div>
        </div>
        <StatTile label="Healthy Weight Range" value={result.healthyRange} subtext="BMI 18.5 – 24.9" />
      </div>

      <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
        <div className="flex justify-between text-xs font-medium text-slate-600">
          <span>Underweight (&lt;18.5)</span>
          <span>Healthy (18.5–24.9)</span>
          <span>Overweight (25–29.9)</span>
          <span>30+</span>
        </div>
        <div className="relative h-3 rounded-full overflow-hidden flex">
          <div className="w-[23%] bg-amber-300" />
          <div className="w-[23%] bg-emerald-500" />
          <div className="w-[18%] bg-amber-400" />
          <div className="w-[36%] bg-rose-400" />
          <div
            className="absolute top-0 bottom-0 w-1 bg-slate-950"
            style={{ left: `${result.gaugePct}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export function QrCodeGenerator() {
  const [mode, setMode] = useState<'url' | 'wifi' | 'text'>('url');
  const [urlVal, setUrlVal] = useState('https://clearkit.janztales.online');
  const [wifiSsid, setWifiSsid] = useState('HomeNetwork');
  const [wifiPass, setWifiPass] = useState('SecurePass2026');
  const [wifiEnc, setWifiEnc] = useState<'WPA' | 'WEP' | 'nopass'>('WPA');
  const [textVal, setTextVal] = useState('Hello from ClearKit QR Generator');
  const [fgColor, setFgColor] = useState('#0F172A');
  const [bgColor, setBgColor] = useState('#FFFFFF');
  const [errorLevel, setErrorLevel] = useState<'L' | 'M' | 'Q' | 'H'>('M');
  const [pngUrl, setPngUrl] = useState('');
  const [svgMarkup, setSvgMarkup] = useState('');

  const payload = useMemo(() => {
    if (mode === 'url') return urlVal.trim() || 'https://clearkit.janztales.online';
    if (mode === 'wifi') return `WIFI:T:${wifiEnc};S:${wifiSsid};P:${wifiPass};;`;
    return textVal || 'ClearKit';
  }, [mode, urlVal, wifiSsid, wifiPass, wifiEnc, textVal]);

  useEffect(() => {
    let active = true;
    const opts = {
      width: 320,
      margin: 2,
      errorCorrectionLevel: errorLevel,
      color: { dark: fgColor, light: bgColor },
    };

    QRCode.toDataURL(payload, opts)
      .then((dataUrl) => {
        if (active) setPngUrl(dataUrl);
      })
      .catch(() => {});

    QRCode.toString(payload, { ...opts, type: 'svg' })
      .then((svg) => {
        if (active) setSvgMarkup(svg);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [payload, fgColor, bgColor, errorLevel]);

  const downloadPng = () => {
    if (!pngUrl) return;
    const a = document.createElement('a');
    a.href = pngUrl;
    a.download = 'qr-code.png';
    a.click();
  };

  const downloadSvg = () => {
    if (!svgMarkup) return;
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'qr-code.svg';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 space-y-4">
        <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200">
          {[
            { id: 'url', label: 'Website URL' },
            { id: 'wifi', label: 'Wi-Fi Network' },
            { id: 'text', label: 'Plain Text' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id as 'url' | 'wifi' | 'text')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors ${
                mode === tab.id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {mode === 'url' && (
          <div>
            <label htmlFor="qr-url" className="block text-xs font-medium text-slate-700 mb-1.5">
              Destination URL
            </label>
            <input
              id="qr-url"
              type="url"
              value={urlVal}
              onChange={(e) => setUrlVal(e.target.value)}
              placeholder="https://example.com"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        )}

        {mode === 'wifi' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label htmlFor="qr-ssid" className="block text-xs font-medium text-slate-700 mb-1.5">
                Network Name (SSID)
              </label>
              <input
                id="qr-ssid"
                type="text"
                value={wifiSsid}
                onChange={(e) => setWifiSsid(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
              />
            </div>
            <div>
              <label htmlFor="qr-pass" className="block text-xs font-medium text-slate-700 mb-1.5">
                Wi-Fi Password
              </label>
              <input
                id="qr-pass"
                type="text"
                value={wifiPass}
                onChange={(e) => setWifiPass(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
              />
            </div>
            <div>
              <label htmlFor="qr-enc" className="block text-xs font-medium text-slate-700 mb-1.5">
                Security
              </label>
              <select
                id="qr-enc"
                value={wifiEnc}
                onChange={(e) => setWifiEnc(e.target.value as 'WPA' | 'WEP' | 'nopass')}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
              >
                <option value="WPA">WPA / WPA2</option>
                <option value="WEP">WEP</option>
                <option value="nopass">None (Open)</option>
              </select>
            </div>
          </div>
        )}

        {mode === 'text' && (
          <div>
            <label htmlFor="qr-txt" className="block text-xs font-medium text-slate-700 mb-1.5">
              Text Content
            </label>
            <textarea
              id="qr-txt"
              rows={4}
              value={textVal}
              onChange={(e) => setTextVal(e.target.value)}
              className="w-full p-3.5 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div>
            <label htmlFor="qr-fg" className="block text-xs font-medium text-slate-700 mb-1.5">
              Foreground Color
            </label>
            <input
              id="qr-fg"
              type="color"
              value={fgColor}
              onChange={(e) => setFgColor(e.target.value)}
              className="w-full h-10 p-1 rounded-lg border border-slate-300 bg-white cursor-pointer"
            />
          </div>
          <div>
            <label htmlFor="qr-bg" className="block text-xs font-medium text-slate-700 mb-1.5">
              Background Color
            </label>
            <input
              id="qr-bg"
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="w-full h-10 p-1 rounded-lg border border-slate-300 bg-white cursor-pointer"
            />
          </div>
          <div>
            <label htmlFor="qr-ecc" className="block text-xs font-medium text-slate-700 mb-1.5">
              Error Correction
            </label>
            <select
              id="qr-ecc"
              value={errorLevel}
              onChange={(e) => setErrorLevel(e.target.value as 'L' | 'M' | 'Q' | 'H')}
              className="w-full h-10 px-3 text-sm rounded-lg border border-slate-300 bg-white"
            >
              <option value="L">Low (7%)</option>
              <option value="M">Medium (15%)</option>
              <option value="Q">Quartile (25%)</option>
              <option value="H">High (30%)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 p-6 rounded-xl border border-slate-200 bg-white flex flex-col items-center gap-4">
        {pngUrl ? (
          <img
            src={pngUrl}
            alt="Generated QR code"
            width={224}
            height={224}
            referrerPolicy="no-referrer"
            className="w-56 h-56 rounded-lg border border-slate-100 object-contain"
          />
        ) : (
          <div className="w-56 h-56 rounded-lg bg-slate-100 animate-pulse" />
        )}

        <div className="flex flex-wrap items-center justify-center gap-2 w-full">
          <button
            type="button"
            onClick={downloadPng}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors min-h-[42px]"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Download PNG
          </button>
          <button
            type="button"
            onClick={downloadSvg}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 transition-colors min-h-[42px]"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Download SVG
          </button>
          <CopyButton text={payload} label="Copy Data" />
        </div>
      </div>
    </div>
  );
}

export function ImageCompressor() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string>('');
  const [origDims, setOrigDims] = useState<{ w: number; h: number } | null>(null);
  const [compressedUrl, setCompressedUrl] = useState<string>('');
  const [compressedSize, setCompressedSize] = useState<number>(0);
  const [outDims, setOutDims] = useState<{ w: number; h: number } | null>(null);
  const [quality, setQuality] = useState(0.78);
  const [format, setFormat] = useState<'image/webp' | 'image/jpeg' | 'image/png'>('image/webp');
  const [maxWidth, setMaxWidth] = useState(1600);

  const handleFile = (file: File | undefined) => {
    if (!file || !file.type.startsWith('image/')) return;
    if (originalUrl) URL.revokeObjectURL(originalUrl);
    const url = URL.createObjectURL(file);
    setOriginalFile(file);
    setOriginalUrl(url);
  };

  useEffect(() => {
    if (!originalUrl) return;
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      setOrigDims({ w: img.naturalWidth, h: img.naturalHeight });
      const scale = img.naturalWidth > maxWidth ? maxWidth / img.naturalWidth : 1;
      const targetW = Math.max(1, Math.round(img.naturalWidth * scale));
      const targetH = Math.max(1, Math.round(img.naturalHeight * scale));
      setOutDims({ w: targetW, h: targetH });

      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, targetW, targetH);

      canvas.toBlob(
        (blob) => {
          if (!blob || cancelled) return;
          setCompressedSize(blob.size);
          setCompressedUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return URL.createObjectURL(blob);
          });
        },
        format,
        quality
      );
    };
    img.src = originalUrl;
    return () => {
      cancelled = true;
    };
  }, [originalUrl, quality, format, maxWidth]);

  const formatBytes = (b: number) => {
    if (b < 1024) return `${b} B`;
    if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
    return `${(b / (1024 * 1024)).toFixed(2)} MB`;
  };

  const savedPct =
    originalFile && compressedSize > 0
      ? Math.round(((originalFile.size - compressedSize) / originalFile.size) * 100)
      : 0;

  return (
    <div className="space-y-5">
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFile(e.dataTransfer.files[0]);
        }}
        className="p-6 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 text-center space-y-3"
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        <Upload className="w-7 h-7 mx-auto text-slate-500" aria-hidden="true" />
        <div className="text-sm font-medium text-slate-800">
          {originalFile ? originalFile.name : 'Drop a JPG, PNG, or WebP image here'}
        </div>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors min-h-[40px]"
        >
          {originalFile ? 'Choose Another Image' : 'Select Image from Device'}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="ic-fmt" className="block text-xs font-medium text-slate-700 mb-1.5">
            Output Format
          </label>
          <select
            id="ic-fmt"
            value={format}
            onChange={(e) => setFormat(e.target.value as 'image/webp' | 'image/jpeg' | 'image/png')}
            className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white"
          >
            <option value="image/webp">WebP (Smallest)</option>
            <option value="image/jpeg">JPEG</option>
            <option value="image/png">PNG (Lossless)</option>
          </select>
        </div>

        <div>
          <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
            <label htmlFor="ic-qual">Quality</label>
            <span className="font-mono tabular-nums">{Math.round(quality * 100)}%</span>
          </div>
          <input
            id="ic-qual"
            type="range"
            min={0.1}
            max={1}
            step={0.05}
            value={quality}
            onChange={(e) => setQuality(Number(e.target.value))}
            className="w-full accent-blue-700 mt-2"
          />
        </div>

        <div>
          <label htmlFor="ic-w" className="block text-xs font-medium text-slate-700 mb-1.5">
            Max Width (px)
          </label>
          <input
            id="ic-w"
            type="number"
            min={200}
            max={6000}
            step={100}
            value={maxWidth}
            onChange={(e) => setMaxWidth(Math.max(100, Number(e.target.value) || 1600))}
            className="w-full px-3 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white"
          />
        </div>
      </div>

      {originalFile && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <StatTile
              label="Original Size"
              value={formatBytes(originalFile.size)}
              subtext={origDims ? `${origDims.w} × ${origDims.h} px` : undefined}
            />
            <StatTile
              label="Compressed Size"
              value={formatBytes(compressedSize)}
              subtext={outDims ? `${outDims.w} × ${outDims.h} px` : undefined}
              emphasis
            />
            <StatTile
              label="Space Saved"
              value={`${savedPct > 0 ? savedPct : 0}%`}
              subtext={savedPct <= 0 ? 'Try WebP or lower quality' : 'Smaller & faster to load'}
            />
          </div>

          {compressedUrl && (
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl border border-slate-200 bg-white">
              <img
                src={compressedUrl}
                alt="Compressed preview"
                width={outDims?.w || 96}
                height={outDims?.h || 96}
                referrerPolicy="no-referrer"
                className="h-24 w-auto rounded-lg border border-slate-200 object-contain"
              />
              <a
                href={compressedUrl}
                download={`compressed-${originalFile.name.replace(/\.[^.]+$/, '')}.${format.split('/')[1]}`}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors min-h-[42px]"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Download Compressed Image
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const US_GPA_SCALE: { grade: string; points: number }[] = [
  { grade: 'A+', points: 4.0 },
  { grade: 'A', points: 4.0 },
  { grade: 'A-', points: 3.7 },
  { grade: 'B+', points: 3.3 },
  { grade: 'B', points: 3.0 },
  { grade: 'B-', points: 2.7 },
  { grade: 'C+', points: 2.3 },
  { grade: 'C', points: 2.0 },
  { grade: 'C-', points: 1.7 },
  { grade: 'D+', points: 1.3 },
  { grade: 'D', points: 1.0 },
  { grade: 'F', points: 0.0 },
];

interface CourseRow {
  id: number;
  name: string;
  credits: number;
  grade: string;
}

export function GpaCalculator() {
  const [courses, setCourses] = useState<CourseRow[]>([
    { id: 1, name: 'English Composition', credits: 3, grade: 'A' },
    { id: 2, name: 'Calculus I', credits: 4, grade: 'B+' },
    { id: 3, name: 'US History', credits: 3, grade: 'A-' },
    { id: 4, name: 'Computer Science', credits: 4, grade: 'A' },
  ]);
  const [priorGpa, setPriorGpa] = useState('');
  const [priorCredits, setPriorCredits] = useState('');

  const summary = useMemo(() => {
    let semCredits = 0;
    let semPoints = 0;
    for (const c of courses) {
      const cr = Math.max(0, c.credits);
      const pts = US_GPA_SCALE.find((g) => g.grade === c.grade)?.points ?? 0;
      semCredits += cr;
      semPoints += cr * pts;
    }
    const semGpa = semCredits > 0 ? semPoints / semCredits : 0;

    const pGpa = Number(priorGpa);
    const pCred = Number(priorCredits);
    const hasPrior = priorGpa.trim() !== '' && priorCredits.trim() !== '' && pCred > 0 && pGpa >= 0;

    const totalCredits = hasPrior ? semCredits + pCred : semCredits;
    const totalPoints = hasPrior ? semPoints + pGpa * pCred : semPoints;
    const cumGpa = totalCredits > 0 ? totalPoints / totalCredits : 0;

    return { semCredits, semGpa, totalCredits, cumGpa, hasPrior };
  }, [courses, priorGpa, priorCredits]);

  const addCourse = () => {
    setCourses((prev) => [
      ...prev,
      { id: Date.now(), name: `Course ${prev.length + 1}`, credits: 3, grade: 'B' },
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatTile
          label="Semester GPA (4.0 Scale)"
          value={summary.semGpa.toFixed(2)}
          subtext={`${summary.semCredits} semester credits`}
          emphasis
        />
        <StatTile
          label="Cumulative GPA"
          value={summary.cumGpa.toFixed(2)}
          subtext={`${summary.totalCredits} total credits`}
        />
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col justify-between">
          <div className="text-xs font-medium text-slate-500">Progress on 4.0 Scale</div>
          <div className="mt-2 h-2.5 rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full bg-blue-700 transition-all"
              style={{ width: `${Math.min(100, (summary.cumGpa / 4) * 100)}%` }}
            />
          </div>
          <div className="mt-1.5 text-xs text-slate-600 font-mono tabular-nums">
            {((summary.cumGpa / 4) * 100).toFixed(0)}% of 4.00 max
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-slate-700">Current Semester Courses</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={addCourse}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Add Course
            </button>
            <ResetButton
              onClick={() => {
                setCourses([
                  { id: 1, name: 'English Composition', credits: 3, grade: 'A' },
                  { id: 2, name: 'Calculus I', credits: 4, grade: 'B+' },
                  { id: 3, name: 'US History', credits: 3, grade: 'A-' },
                  { id: 4, name: 'Computer Science', credits: 4, grade: 'A' },
                ]);
                setPriorGpa('');
                setPriorCredits('');
              }}
            />
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {courses.map((course) => (
            <div key={course.id} className="p-3 sm:px-4 grid grid-cols-12 gap-2.5 items-center">
              <div className="col-span-12 sm:col-span-5">
                <input
                  aria-label="Course name"
                  type="text"
                  value={course.name}
                  onChange={(e) =>
                    setCourses((prev) =>
                      prev.map((c) => (c.id === course.id ? { ...c, name: e.target.value } : c))
                    )
                  }
                  placeholder="Course Name"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div className="col-span-5 sm:col-span-3">
                <select
                  aria-label="Letter grade"
                  value={course.grade}
                  onChange={(e) =>
                    setCourses((prev) =>
                      prev.map((c) => (c.id === course.id ? { ...c, grade: e.target.value } : c))
                    )
                  }
                  className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-200 bg-white"
                >
                  {US_GPA_SCALE.map((g) => (
                    <option key={g.grade} value={g.grade}>
                      {g.grade} ({g.points.toFixed(1)})
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-span-5 sm:col-span-3">
                <input
                  aria-label="Credit hours"
                  type="number"
                  min={0.5}
                  max={12}
                  step={0.5}
                  value={course.credits}
                  onChange={(e) =>
                    setCourses((prev) =>
                      prev.map((c) =>
                        c.id === course.id ? { ...c, credits: Math.max(0, Number(e.target.value) || 0) } : c
                      )
                    )
                  }
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-200"
                />
              </div>
              <div className="col-span-2 sm:col-span-1 flex justify-end">
                <button
                  type="button"
                  aria-label={`Remove ${course.name}`}
                  disabled={courses.length <= 1}
                  onClick={() => setCourses((prev) => prev.filter((c) => c.id !== course.id))}
                  className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 disabled:opacity-30"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="gpa-prior" className="block text-xs font-medium text-slate-700 mb-1.5">
            Prior Cumulative GPA (Optional)
          </label>
          <input
            id="gpa-prior"
            type="number"
            min={0}
            max={4}
            step={0.01}
            placeholder="e.g., 3.45"
            value={priorGpa}
            onChange={(e) => setPriorGpa(e.target.value)}
            className="w-full px-3.5 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white"
          />
        </div>
        <div>
          <label htmlFor="gpa-pcred" className="block text-xs font-medium text-slate-700 mb-1.5">
            Prior Completed Credits (Optional)
          </label>
          <input
            id="gpa-pcred"
            type="number"
            min={0}
            max={300}
            placeholder="e.g., 45"
            value={priorCredits}
            onChange={(e) => setPriorCredits(e.target.value)}
            className="w-full px-3.5 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <CopyButton
          text={`Semester GPA: ${summary.semGpa.toFixed(2)} (${summary.semCredits} credits) | Cumulative GPA: ${summary.cumGpa.toFixed(2)} (${summary.totalCredits} total credits)`}
          label="Copy GPA Summary"
        />
      </div>
    </div>
  );
}

