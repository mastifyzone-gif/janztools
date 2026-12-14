import { useEffect, useMemo, useRef, useState } from 'react';
import { Download, Mic, MicOff, RefreshCw } from 'lucide-react';
import { CopyButton, ResetButton, StatTile } from '../components/ToolControls';
import { NumericInput } from '../components/NumericInput';

/* -------------------------------------------------------------------------- */
/* 1. Voice-to-Text Dictation Notepad (Web SpeechRecognition API)             */
/* -------------------------------------------------------------------------- */
interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function VoiceToTextNotepadTool() {
  const [text, setText] = useState('');
  const [interim, setInterim] = useState('');
  const [lang, setLang] = useState('en-US');
  const [listening, setListening] = useState(false);
  const [error, setError] = useState('');
  const recRef = useRef<SpeechRecognitionInstance | null>(null);

  const SpeechRec =
    typeof window !== 'undefined'
      ? (window as unknown as {
          SpeechRecognition?: new () => SpeechRecognitionInstance;
          webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
        }).SpeechRecognition ||
        (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionInstance }).webkitSpeechRecognition
      : undefined;

  useEffect(() => {
    return () => {
      recRef.current?.stop();
    };
  }, []);

  const toggleMic = () => {
    if (listening) {
      recRef.current?.stop();
      setListening(false);
      setInterim('');
      return;
    }
    if (!SpeechRec) {
      setError('Live dictation requires Chrome, Edge, or Safari with Speech Recognition support.');
      return;
    }
    setError('');
    const rec = new SpeechRec();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = lang;

    rec.onresult = (event) => {
      let finalChunk = '';
      let liveChunk = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i];
        const transcript = res[0]?.transcript || '';
        if (res.isFinal) finalChunk += transcript + ' ';
        else liveChunk += transcript;
      }
      if (finalChunk) {
        setText((prev) => (prev ? `${prev.trimEnd()} ${finalChunk.trimStart()}` : finalChunk.trimStart()));
      }
      setInterim(liveChunk);
    };

    rec.onerror = (ev) => {
      setError(ev.error === 'not-allowed' ? 'Microphone permission denied. Allow mic access in your browser.' : `Speech error: ${ev.error}`);
      setListening(false);
    };

    rec.onend = () => {
      setListening(false);
      setInterim('');
    };

    recRef.current = rec;
    rec.start();
    setListening(true);
  };

  const downloadNote = () => {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'voice-note.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <label htmlFor="vtt-lang" className="text-xs font-medium text-slate-600">Language</label>
          <select id="vtt-lang" value={lang} onChange={(e) => setLang(e.target.value)} disabled={listening} className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white">
            <option value="en-US">English (US)</option>
            <option value="en-GB">English (UK)</option>
            <option value="hi-IN">Hindi (हिन्दी)</option>
            <option value="es-US">Spanish (US)</option>
            <option value="fr-FR">French</option>
          </select>
        </div>

        <button
          type="button"
          onClick={toggleMic}
          className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg text-white ${
            listening ? 'bg-rose-600 hover:bg-rose-700' : 'bg-blue-700 hover:bg-blue-800'
          }`}
        >
          {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          <span>{listening ? 'Stop Dictation' : 'Start Voice Typing'}</span>
        </button>
      </div>

      {error && <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">{error}</div>}
      {interim && <div className="p-2.5 rounded-lg bg-blue-50 border border-blue-200 text-xs text-blue-800 italic">Listening: {interim}</div>}

      <textarea
        rows={8}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Click Start Voice Typing and speak clearly—or type/edit notes directly here..."
        className="w-full p-3.5 text-sm leading-relaxed rounded-xl border border-slate-300"
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-slate-500 font-mono tabular-nums">
          {text.trim() ? text.trim().split(/\s+/).length : 0} words · {text.length} chars
        </span>
        <div className="flex items-center gap-2">
          <CopyButton text={text} label="Copy Note" />
          <button type="button" onClick={downloadNote} disabled={!text} className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40">
            <Download className="w-3.5 h-3.5" /> .TXT
          </button>
          <ResetButton onClick={() => { setText(''); setInterim(''); }} label="Clear" />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Resume ATS Keyword Matcher                                              */
/* -------------------------------------------------------------------------- */
const ATS_STOPWORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'you', 'your', 'are', 'will', 'from', 'have', 'our', 'work',
  'role', 'team', 'years', 'experience', 'using', 'able', 'about', 'all', 'into', 'more', 'other', 'who',
  'what', 'when', 'where', 'their', 'must', 'such', 'well', 'high', 'skills', 'including', 'strong', 'plus',
]);

export function ResumeAtsKeywordChecker() {
  const [resume, setResume] = useState(
    'Senior Frontend Engineer with 5 years of experience in React, TypeScript, Tailwind CSS, and REST APIs. Led dashboard redesign reducing load time by 42% and mentored 4 developers.'
  );
  const [jobDesc, setJobDesc] = useState(
    'We are hiring a Frontend Engineer skilled in React, TypeScript, Next.js, Tailwind CSS, GraphQL, accessibility (WCAG), unit testing, and performance optimization.'
  );

  const analysis = useMemo(() => {
    const extractKeywords = (txt: string) => {
      const tokens = txt.toLowerCase().match(/[a-z0-9.+#-]{2,}/g) || [];
      const counts: Record<string, number> = {};
      tokens.forEach((tok) => {
        const clean = tok.replace(/^[.-]+|[.-]+$/g, '');
        if (clean.length >= 3 && !ATS_STOPWORDS.has(clean) && !/^\d+$/.test(clean)) {
          counts[clean] = (counts[clean] || 0) + 1;
        }
      });
      return counts;
    };

    const jdCounts = extractKeywords(jobDesc);
    const resumeLower = resume.toLowerCase();
    const targetKeywords = Object.entries(jdCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 30)
      .map(([word]) => word);

    const matched = targetKeywords.filter((kw) => resumeLower.includes(kw));
    const missing = targetKeywords.filter((kw) => !resumeLower.includes(kw));
    const matchPct = targetKeywords.length > 0 ? Math.round((matched.length / targetKeywords.length) * 100) : 0;
    const metricsCount = (resume.match(/\b\d+(?:\.\d+)?[%+$kKmM]?\b/g) || []).length;

    return { matched, missing, matchPct, metricsCount, wordCount: (resume.trim().match(/\S+/g) || []).length };
  }, [resume, jobDesc]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ats-res" className="block text-xs font-medium text-slate-600 mb-1.5">Paste Your Resume Text</label>
          <textarea id="ats-res" rows={7} value={resume} onChange={(e) => setResume(e.target.value)} className="w-full p-3 text-xs rounded-xl border border-slate-300" />
        </div>
        <div>
          <label htmlFor="ats-jd" className="block text-xs font-medium text-slate-600 mb-1.5">Paste Job Description</label>
          <textarea id="ats-jd" rows={7} value={jobDesc} onChange={(e) => setJobDesc(e.target.value)} className="w-full p-3 text-xs rounded-xl border border-slate-300" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatTile label="ATS Keyword Match" value={`${analysis.matchPct}%`} subtext={`${analysis.matched.length} of ${analysis.matched.length + analysis.missing.length} JD terms`} emphasis />
        <StatTile label="Quantified Metrics Found" value={String(analysis.metricsCount)} subtext="Numbers, %, or $ figures" />
        <StatTile label="Resume Word Count" value={String(analysis.wordCount)} subtext={analysis.wordCount >= 300 && analysis.wordCount <= 800 ? 'Ideal 1-page range' : 'Target 350–750 words'} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/40 space-y-2">
          <div className="text-xs font-semibold text-emerald-900">Matched Keywords ({analysis.matched.length})</div>
          <div className="flex flex-wrap gap-1.5">
            {analysis.matched.map((w) => (
              <span key={w} className="px-2.5 py-1 text-xs rounded bg-white border border-emerald-200 text-emerald-800 font-mono">{w}</span>
            ))}
          </div>
        </div>
        <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/40 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-amber-900">Missing Keywords ({analysis.missing.length})</span>
            <CopyButton text={analysis.missing.join(', ')} label="Copy Missing" />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {analysis.missing.map((w) => (
              <span key={w} className="px-2.5 py-1 text-xs rounded bg-white border border-amber-200 text-amber-900 font-mono">{w}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Structured AI Prompt Builder                                            */
/* -------------------------------------------------------------------------- */
const PROMPT_PRESETS = [
  { id: 'blog', label: 'SEO Article', role: 'Senior US Content Strategist', task: 'Write a detailed, practical guide on [topic] with clear subheadings and examples', tone: 'Clear, authoritative, and reader-friendly', format: 'H2 sections + bullet checklist + 3-question FAQ' },
  { id: 'youtube', label: 'YouTube Script', role: 'High-Retention YouTube Scriptwriter', task: 'Write a 5-minute video script explaining [topic] with a strong 15-second hook', tone: 'Conversational, engaging, fast-paced', format: 'Hook, Intro, 3 Core Points, Actionable Outro' },
  { id: 'code', label: 'Code Review', role: 'Principal TypeScript Software Engineer', task: 'Review this code for bugs, security risks, edge cases, and cleaner performance', tone: 'Direct, precise, engineering-first', format: 'Summary of issues + corrected full code block' },
  { id: 'study', label: 'Study Tutor', role: 'Patient University Professor', task: 'Explain [concept] step-by-step from beginner fundamentals to an exam example', tone: 'Encouraging, plain English, step-by-step', format: 'Simple analogy + key formula + 2 practice questions' },
];

export function PromptTemplateBuilderTool() {
  const [role, setRole] = useState(PROMPT_PRESETS[0].role);
  const [task, setTask] = useState(PROMPT_PRESETS[0].task);
  const [audience, setAudience] = useState('Everyday US readers looking for actionable answers');
  const [tone, setTone] = useState(PROMPT_PRESETS[0].tone);
  const [format, setFormat] = useState(PROMPT_PRESETS[0].format);
  const [constraints, setConstraints] = useState('Avoid generic filler. Keep paragraphs under 3 sentences. Use US spelling and USD.');

  const builtPrompt = [
    `Role: Act as a ${role}.`,
    `Task: ${task}.`,
    `Target Audience: ${audience}.`,
    `Tone & Style: ${tone}.`,
    `Output Format: ${format}.`,
    constraints.trim() ? `Constraints: ${constraints.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n\n');

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {PROMPT_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => { setRole(p.role); setTask(p.task); setTone(p.tone); setFormat(p.format); }}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white hover:border-blue-400"
          >
            Preset: {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="pr-r" className="block text-xs font-medium text-slate-600 mb-1">AI Persona / Role</label>
          <input id="pr-r" type="text" value={role} onChange={(e) => setRole(e.target.value)} className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="pr-a" className="block text-xs font-medium text-slate-600 mb-1">Target Audience</label>
          <input id="pr-a" type="text" value={audience} onChange={(e) => setAudience(e.target.value)} className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="pr-t" className="block text-xs font-medium text-slate-600 mb-1">Core Task / Topic</label>
          <input id="pr-t" type="text" value={task} onChange={(e) => setTask(e.target.value)} className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="pr-tn" className="block text-xs font-medium text-slate-600 mb-1">Tone</label>
          <input id="pr-tn" type="text" value={tone} onChange={(e) => setTone(e.target.value)} className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="pr-fm" className="block text-xs font-medium text-slate-600 mb-1">Output Structure</label>
          <input id="pr-fm" type="text" value={format} onChange={(e) => setFormat(e.target.value)} className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="pr-c" className="block text-xs font-medium text-slate-600 mb-1">Rules &amp; Constraints</label>
          <input id="pr-c" type="text" value={constraints} onChange={(e) => setConstraints(e.target.value)} className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300" />
        </div>
      </div>

      <textarea rows={7} readOnly value={builtPrompt} className="w-full p-3.5 text-xs font-mono rounded-xl border border-slate-200 bg-slate-50" />
      <div className="flex justify-end"><CopyButton text={builtPrompt} label="Copy Complete Prompt" /></div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Fraction ↔ Decimal & Roman Numeral Converter                            */
/* -------------------------------------------------------------------------- */
function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function toRoman(num: number): string {
  if (num < 1 || num > 3999) return 'Enter 1–3999';
  const pairs: [number, string][] = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
    [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
    [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
  ];
  let n = Math.floor(num);
  let out = '';
  for (const [val, sym] of pairs) {
    while (n >= val) { out += sym; n -= val; }
  }
  return out;
}

function fromRoman(str: string): number | null {
  const clean = str.trim().toUpperCase();
  if (!/^[IVXLCDM]+$/.test(clean)) return null;
  const map: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let total = 0;
  for (let i = 0; i < clean.length; i++) {
    const cur = map[clean[i]];
    const next = map[clean[i + 1]] || 0;
    total += cur < next ? -cur : cur;
  }
  return toRoman(total) === clean ? total : null;
}

export function FractionRomanConverterTool() {
  const [decimalInput, setDecimalInput] = useState('0.375');
  const [numA, setNumA] = useState(3);
  const [denA, setDenA] = useState(4);
  const [op, setOp] = useState<'+' | '-' | '*' | '/'>('+');
  const [numB, setNumB] = useState(1);
  const [denB, setDenB] = useState(8);
  const [romanNum, setRomanNum] = useState('2026');
  const [romanText, setRomanText] = useState('MMXXVI');

  const decVal = Number(decimalInput);
  const decFrac = useMemo(() => {
    if (!Number.isFinite(decVal)) return '—';
    const whole = Math.trunc(decVal);
    const rem = Math.abs(decVal - whole);
    const den = 10000;
    const rawNum = Math.round(rem * den);
    const div = gcd(rawNum, den);
    const sNum = rawNum / div;
    const sDen = den / div;
    if (sNum === 0) return String(whole);
    return whole !== 0 ? `${whole} ${sNum}/${sDen}` : `${decVal < 0 ? '-' : ''}${sNum}/${sDen}`;
  }, [decVal]);

  const tape16th = useMemo(() => {
    if (!Number.isFinite(decVal)) return '—';
    const sixteenths = Math.round(decVal * 16);
    const div = gcd(sixteenths, 16);
    return `${sixteenths / div}/${16 / div} in`;
  }, [decVal]);

  const mathResult = useMemo(() => {
    if (!denA || !denB) return 'Zero denominator';
    let rn = 0;
    let rd = 1;
    if (op === '+') { rn = numA * denB + numB * denA; rd = denA * denB; }
    else if (op === '-') { rn = numA * denB - numB * denA; rd = denA * denB; }
    else if (op === '*') { rn = numA * numB; rd = denA * denB; }
    else { if (numB === 0) return 'Divide by zero'; rn = numA * denB; rd = denA * numB; }
    const sign = (rn < 0) !== (rd < 0) ? '-' : '';
    const d = gcd(rn, rd);
    return `${sign}${Math.abs(rn) / d}/${Math.abs(rd) / d} (${(rn / rd).toFixed(4)})`;
  }, [numA, denA, op, numB, denB]);

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-slate-900">Decimal ↔ Fraction &amp; Tape Measure (1/16&quot;)</h3>
        <div className="max-w-xs">
          <NumericInput step="any" value={decimalInput} onChange={(e) => setDecimalInput(e.target.value)} className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <StatTile label="Simplified Fraction" value={decFrac} emphasis />
          <StatTile label="Nearest 1/16 Inch" value={tape16th} />
          <StatTile label="Percentage" value={Number.isFinite(decVal) ? `${(decVal * 100).toFixed(2)}%` : '—'} />
        </div>
      </div>

      <div className="pt-6 border-t border-slate-200 space-y-3">
        <h3 className="text-sm font-semibold text-slate-900">Fraction Calculator</h3>
        <div className="flex flex-wrap items-center gap-2">
          <NumericInput value={numA} onChange={(e) => setNumA(Number(e.target.value) || 0)} className="w-16 px-2.5 py-2 text-sm font-mono text-center rounded border border-slate-300" />
          <span>/</span>
          <NumericInput value={denA} onChange={(e) => setDenA(Number(e.target.value) || 1)} className="w-16 px-2.5 py-2 text-sm font-mono text-center rounded border border-slate-300" />
          <select value={op} onChange={(e) => setOp(e.target.value as '+' | '-' | '*' | '/')} className="px-3 py-2 text-sm font-mono rounded border border-slate-300 bg-white">
            <option value="+">+</option>
            <option value="-">−</option>
            <option value="*">×</option>
            <option value="/">÷</option>
          </select>
          <NumericInput value={numB} onChange={(e) => setNumB(Number(e.target.value) || 0)} className="w-16 px-2.5 py-2 text-sm font-mono text-center rounded border border-slate-300" />
          <span>/</span>
          <NumericInput value={denB} onChange={(e) => setDenB(Number(e.target.value) || 1)} className="w-16 px-2.5 py-2 text-sm font-mono text-center rounded border border-slate-300" />
          <span className="font-semibold text-slate-700">=</span>
          <span className="px-3.5 py-2 rounded-lg bg-blue-50 border border-blue-200 font-mono text-sm font-bold text-blue-800">{mathResult}</span>
        </div>
      </div>

      <div className="pt-6 border-t border-slate-200 space-y-3">
        <h3 className="text-sm font-semibold text-slate-900">Roman Numeral Converter (1–3999)</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="rm-n" className="block text-xs text-slate-600 mb-1">Number → Roman</label>
            <NumericInput id="rm-n" min={1} max={3999} value={romanNum} onChange={(e) => setRomanNum(e.target.value)} className="w-full px-3.5 py-2 text-sm font-mono rounded-lg border border-slate-300" />
            <div className="mt-2 text-sm font-mono font-bold text-slate-900">Result: {toRoman(Number(romanNum))}</div>
          </div>
          <div>
            <label htmlFor="rm-t" className="block text-xs text-slate-600 mb-1">Roman → Number</label>
            <input id="rm-t" type="text" value={romanText} onChange={(e) => setRomanText(e.target.value)} className="w-full px-3.5 py-2 text-sm font-mono uppercase rounded-lg border border-slate-300" />
            <div className="mt-2 text-sm font-mono font-bold text-slate-900">Result: {fromRoman(romanText) ?? 'Invalid Roman numeral'}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Sample US Test Data Generator                                           */
/* -------------------------------------------------------------------------- */
const FIRST_NAMES = ['Liam', 'Olivia', 'Noah', 'Emma', 'Ethan', 'Ava', 'Lucas', 'Sophia', 'Mason', 'Mia', 'Logan', 'Harper'];
const LAST_NAMES = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Martinez', 'Taylor', 'Anderson'];
const CITIES = [
  { city: 'Austin', state: 'TX', zip: '78701' },
  { city: 'Seattle', state: 'WA', zip: '98101' },
  { city: 'Denver', state: 'CO', zip: '80202' },
  { city: 'Chicago', state: 'IL', zip: '60601' },
  { city: 'Atlanta', state: 'GA', zip: '30303' },
  { city: 'Phoenix', state: 'AZ', zip: '85004' },
  { city: 'Boston', state: 'MA', zip: '02108' },
  { city: 'Raleigh', state: 'NC', zip: '27601' },
];
const STREETS = ['Oak St', 'Maple Ave', 'Cedar Ln', 'Main St', 'Pine Rd', 'Elm Blvd', 'Washington Ave'];

export function UsMockDataGeneratorTool() {
  const [count, setCount] = useState(5);
  const [format, setFormat] = useState<'json' | 'csv' | 'sql'>('json');
  const [seed, setSeed] = useState(1);

  const output = useMemo(() => {
    void seed;
    const rows = Array.from({ length: Math.min(100, Math.max(1, count)) }, (_, idx) => {
      const fn = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
      const ln = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
      const loc = CITIES[Math.floor(Math.random() * CITIES.length)];
      const streetNum = 100 + Math.floor(Math.random() * 8900);
      const street = STREETS[Math.floor(Math.random() * STREETS.length)];
      const area = 200 + Math.floor(Math.random() * 780);
      const mid = 200 + Math.floor(Math.random() * 799);
      const end = String(1000 + Math.floor(Math.random() * 8999));
      return {
        id: idx + 1,
        full_name: `${fn} ${ln}`,
        email: `${fn.toLowerCase()}.${ln.toLowerCase()}${10 + (idx % 89)}@example.com`,
        phone: `(${area}) ${mid}-${end}`,
        address: `${streetNum} ${street}`,
        city: loc.city,
        state: loc.state,
        zip: loc.zip,
      };
    });

    if (format === 'json') return JSON.stringify(rows, null, 2);
    if (format === 'csv') {
      const keys = Object.keys(rows[0]);
      const body = rows.map((r) => keys.map((k) => `"${String(r[k as keyof typeof r])}"`).join(','));
      return [keys.join(','), ...body].join('\n');
    }
    return rows
      .map(
        (r) =>
          `INSERT INTO test_users (id, full_name, email, phone, address, city, state, zip) VALUES (${r.id}, '${r.full_name}', '${r.email}', '${r.phone}', '${r.address}', '${r.city}', '${r.state}', '${r.zip}');`
      )
      .join('\n');
  }, [count, format, seed]);

  const downloadOutput = () => {
    const ext = format;
    const mime = format === 'json' ? 'application/json' : format === 'csv' ? 'text/csv' : 'application/sql';
    const blob = new Blob([output], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `clearkit-us-mock-data.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <label htmlFor="md-cnt" className="text-xs font-medium text-slate-600 mr-2">Rows</label>
            <NumericInput id="md-cnt" min={1} max={100} value={count} onChange={(e) => setCount(Math.min(100, Math.max(1, Number(e.target.value) || 1)))} className="w-20 px-2.5 py-1.5 text-xs font-mono rounded border border-slate-300" />
          </div>
          <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200">
            {(['json', 'csv', 'sql'] as const).map((f) => (
              <button key={f} type="button" onClick={() => setFormat(f)} className={`px-3 py-1 text-xs font-semibold uppercase rounded-lg ${format === f ? 'bg-white shadow-xs text-slate-900' : 'text-slate-600'}`}>
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setSeed((s) => s + 1)} className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800">
            <RefreshCw className="w-3.5 h-3.5" /> Regenerate
          </button>
          <CopyButton text={output} label="Copy Data" />
          <button type="button" onClick={downloadOutput} className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white hover:bg-slate-50">
            <Download className="w-3.5 h-3.5" /> .{format.toUpperCase()}
          </button>
        </div>
      </div>

      <textarea rows={12} readOnly value={output} className="w-full p-3.5 text-xs font-mono rounded-xl border border-slate-200 bg-slate-50" />
    </div>
  );
}
