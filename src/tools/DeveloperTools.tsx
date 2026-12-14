import { useEffect, useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { CopyButton, StatTile } from '../components/ToolControls';
import { NumericInput } from '../components/NumericInput';

const WORDS = [
  'amber', 'anchor', 'atlas', 'beacon', 'bison', 'canyon', 'cedar', 'cinder', 'cobalt', 'compass',
  'copper', 'crest', 'dakota', 'delta', 'eagle', 'ember', 'falcon', 'flint', 'forest', 'glacier',
  'granite', 'harbor', 'horizon', 'jasper', 'juniper', 'kodiak', 'lantern', 'lumen', 'maple', 'mesa',
  'meadow', 'nebula', 'north', 'oakland', 'olympic', 'orbit', 'pacific', 'pioneer', 'prairie', 'quartz',
  'redwood', 'ridge', 'river', 'sequoia', 'sierra', 'silver', 'summit', 'timber', 'valley', 'voyager',
];

function secureRandomInt(max: number): number {
  if (max <= 1) return 0;
  const arr = new Uint32Array(1);
  const limit = Math.floor(0x100000000 / max) * max;
  let val = 0;
  do {
    crypto.getRandomValues(arr);
    val = arr[0];
  } while (val >= limit);
  return val % max;
}

export function PasswordGenerator() {
  const [mode, setMode] = useState<'chars' | 'passphrase'>('chars');
  const [length, setLength] = useState(16);
  const [wordCount, setWordCount] = useState(4);
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(false);
  const [seed, setSeed] = useState(0);

  const { password, entropyBits, strength } = useMemo(() => {
    void seed;
    if (mode === 'passphrase') {
      const chosen: string[] = [];
      for (let i = 0; i < wordCount; i++) {
        const w = WORDS[secureRandomInt(WORDS.length)];
        chosen.push(w.charAt(0).toUpperCase() + w.slice(1));
      }
      const num = secureRandomInt(90) + 10;
      const out = `${chosen.join('-')}-${num}`;
      const bits = Math.round(wordCount * Math.log2(WORDS.length) + Math.log2(90));
      return {
        password: out,
        entropyBits: bits,
        strength: bits >= 50 ? 'Strong' : 'Moderate',
      };
    }

    let pool = '';
    const u = excludeAmbiguous ? 'ABCDEFGHJKLMNPQRSTUVWXYZ' : 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const l = excludeAmbiguous ? 'abcdefghijkmnopqrstuvwxyz' : 'abcdefghijklmnopqrstuvwxyz';
    const n = excludeAmbiguous ? '23456789' : '0123456789';
    const s = '!@#$%^&*()-_=+[]{};:,.?';

    if (upper) pool += u;
    if (lower) pool += l;
    if (numbers) pool += n;
    if (symbols) pool += s;
    if (!pool) pool = l + n;

    let out = '';
    for (let i = 0; i < length; i++) {
      out += pool[secureRandomInt(pool.length)];
    }

    const bits = Math.round(length * Math.log2(pool.length));
    const label = bits >= 80 ? 'Very Strong' : bits >= 60 ? 'Strong' : bits >= 40 ? 'Fair' : 'Weak';
    return { password: out, entropyBits: bits, strength: label };
  }, [mode, length, wordCount, upper, lower, numbers, symbols, excludeAmbiguous, seed]);

  return (
    <div className="space-y-5">
      <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200">
        <button
          type="button"
          onClick={() => setMode('chars')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors ${
            mode === 'chars' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Random Password
        </button>
        <button
          type="button"
          onClick={() => setMode('passphrase')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors ${
            mode === 'passphrase' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Memorable Passphrase
        </button>
      </div>

      <div className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="font-mono text-lg sm:text-xl font-semibold text-slate-900 break-all select-all">
          {password}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSeed((s) => s + 1)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors min-h-[40px]"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            Regenerate
          </button>
          <CopyButton text={password} label="Copy" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <StatTile label="Strength Rating" value={strength} emphasis />
        <StatTile label="Estimated Entropy" value={`${entropyBits} bits`} subtext="Generated locally via CSPRNG" />
      </div>

      {mode === 'chars' ? (
        <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-4">
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
              <label htmlFor="pw-len">Password Length</label>
              <span className="font-mono tabular-nums text-blue-700 font-semibold">{length} characters</span>
            </div>
            <input
              id="pw-len"
              type="range"
              min={8}
              max={64}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full accent-blue-700"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-slate-700">
            {[
              { label: 'Uppercase (A–Z)', checked: upper, set: setUpper },
              { label: 'Lowercase (a–z)', checked: lower, set: setLower },
              { label: 'Numbers (0–9)', checked: numbers, set: setNumbers },
              { label: 'Symbols (!@#$)', checked: symbols, set: setSymbols },
              { label: 'Avoid Ambiguous (0/O, 1/l)', checked: excludeAmbiguous, set: setExcludeAmbiguous },
            ].map((opt) => (
              <label key={opt.label} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={opt.checked}
                  onChange={(e) => opt.set(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-blue-700"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-xl border border-slate-200 bg-white">
          <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
            <label htmlFor="pw-words">Number of Words</label>
            <span className="font-mono tabular-nums text-blue-700 font-semibold">{wordCount} words</span>
          </div>
          <input
            id="pw-words"
            type="range"
            min={3}
            max={8}
            value={wordCount}
            onChange={(e) => setWordCount(Number(e.target.value))}
            className="w-full accent-blue-700"
          />
        </div>
      )}
    </div>
  );
}

function sortJsonKeys(obj: unknown): unknown {
  if (Array.isArray(obj)) return obj.map(sortJsonKeys);
  if (obj && typeof obj === 'object') {
    return Object.keys(obj as Record<string, unknown>)
      .sort()
      .reduce<Record<string, unknown>>((acc, key) => {
        acc[key] = sortJsonKeys((obj as Record<string, unknown>)[key]);
        return acc;
      }, {});
  }
  return obj;
}

export function JsonFormatter() {
  const [input, setInput] = useState(
    '{"service":"ClearKit","region":"en-US","tools":["mortgage","word-counter","json-formatter"],"fast":true,"priceUSD":0}'
  );
  const [indent, setIndent] = useState<2 | 4>(2);

  const parsed = useMemo(() => {
    if (!input.trim()) return { valid: true, value: null, error: '' };
    try {
      const value = JSON.parse(input);
      return { valid: true, value, error: '' };
    } catch (err) {
      return { valid: false, value: null, error: (err as Error).message };
    }
  }, [input]);

  const formatJson = () => {
    if (parsed.valid && parsed.value !== null) {
      setInput(JSON.stringify(parsed.value, null, indent));
    }
  };

  const minifyJson = () => {
    if (parsed.valid && parsed.value !== null) {
      setInput(JSON.stringify(parsed.value));
    }
  };

  const sortKeys = () => {
    if (parsed.valid && parsed.value !== null) {
      setInput(JSON.stringify(sortJsonKeys(parsed.value), null, indent));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={formatJson}
            disabled={!parsed.valid || !input.trim()}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-40 min-h-[40px]"
          >
            Format ({indent} spaces)
          </button>
          <button
            type="button"
            onClick={minifyJson}
            disabled={!parsed.valid || !input.trim()}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 disabled:opacity-40 min-h-[40px]"
          >
            Minify
          </button>
          <button
            type="button"
            onClick={sortKeys}
            disabled={!parsed.valid || !input.trim()}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 disabled:opacity-40 min-h-[40px]"
          >
            Sort Keys
          </button>
          <select
            aria-label="Indentation spaces"
            value={indent}
            onChange={(e) => setIndent(Number(e.target.value) as 2 | 4)}
            className="px-2.5 py-2 text-xs rounded-lg border border-slate-200 bg-white min-h-[40px]"
          >
            <option value={2}>2 Spaces</option>
            <option value={4}>4 Spaces</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <CopyButton text={input} label="Copy JSON" />
          <button
            type="button"
            onClick={() => setInput('')}
            className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-slate-900 min-h-[40px]"
          >
            Clear
          </button>
        </div>
      </div>

      <div
        className={`px-3.5 py-2.5 rounded-lg border text-xs font-medium ${
          !input.trim()
            ? 'border-slate-200 bg-slate-50 text-slate-600'
            : parsed.valid
            ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
            : 'border-rose-200 bg-rose-50 text-rose-800'
        }`}
      >
        {!input.trim()
          ? 'Paste JSON below to validate and format.'
          : parsed.valid
          ? 'Valid JSON (RFC 8259)'
          : `Invalid JSON: ${parsed.error}`}
      </div>

      <textarea
        aria-label="JSON Editor"
        rows={12}
        spellCheck={false}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder='{"key": "value"}'
        className="w-full p-4 text-xs sm:text-sm font-mono leading-relaxed rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
      />
    </div>
  );
}

export function Base64Tool() {
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [urlSafe, setUrlSafe] = useState(false);
  const [input, setInput] = useState('ClearKit UTF-8 Base64 Encoder');

  const { output, error } = useMemo(() => {
    try {
      if (mode === 'encode') {
        const bytes = new TextEncoder().encode(input);
        let bin = '';
        bytes.forEach((b) => {
          bin += String.fromCharCode(b);
        });
        let b64 = btoa(bin);
        if (urlSafe) {
          b64 = b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
        }
        return { output: b64, error: '' };
      } else {
        let cleaned = input.trim().replace(/-/g, '+').replace(/_/g, '/');
        while (cleaned.length % 4 !== 0) cleaned += '=';
        const bin = atob(cleaned);
        const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
        return { output: new TextDecoder().decode(bytes), error: '' };
      }
    } catch {
      return { output: '', error: 'Invalid Base64 input string.' };
    }
  }, [mode, urlSafe, input]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200">
          <button
            type="button"
            onClick={() => {
              setMode('encode');
              if (output && !error) setInput(output);
            }}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors ${
              mode === 'encode' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Encode (Text → Base64)
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('decode');
              if (output && !error) setInput(output);
            }}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors ${
              mode === 'decode' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Decode (Base64 → Text)
          </button>
        </div>

        <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={urlSafe}
            onChange={(e) => setUrlSafe(e.target.checked)}
            className="w-4 h-4 rounded border-slate-300 text-blue-700"
          />
          <span>URL-Safe (- / _)</span>
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="b64-in" className="block text-xs font-medium text-slate-700 mb-1.5">
            {mode === 'encode' ? 'Plain Text Input' : 'Base64 Input'}
          </label>
          <textarea
            id="b64-in"
            rows={7}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full p-3.5 text-xs sm:text-sm font-mono rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="b64-out" className="text-xs font-medium text-slate-700">
              {mode === 'encode' ? 'Base64 Output' : 'Decoded UTF-8 Text'}
            </label>
            <CopyButton text={output} label="Copy Output" />
          </div>
          <textarea
            id="b64-out"
            rows={7}
            readOnly
            value={error || output}
            className={`w-full p-3.5 text-xs sm:text-sm font-mono rounded-xl border bg-slate-50 ${
              error ? 'border-rose-300 text-rose-700' : 'border-slate-200 text-slate-900'
            }`}
          />
        </div>
      </div>
    </div>
  );
}

export function UuidHashGenerator() {
  const [tab, setTab] = useState<'uuid' | 'hash'>('uuid');
  const [count, setCount] = useState(5);
  const [uppercase, setUppercase] = useState(false);
  const [uuids, setUuids] = useState<string[]>(() =>
    Array.from({ length: 5 }, () => crypto.randomUUID())
  );

  const [hashInput, setHashInput] = useState('ClearKit');
  const [hashes, setHashes] = useState<{ algo: string; digest: string }[]>([]);

  const regenerateUuids = (n = count, upper = uppercase) => {
    const clamped = Math.min(100, Math.max(1, n));
    const list = Array.from({ length: clamped }, () => {
      const id = crypto.randomUUID();
      return upper ? id.toUpperCase() : id;
    });
    setUuids(list);
  };

  useEffect(() => {
    let active = true;
    const bytes = new TextEncoder().encode(hashInput);
    const algos = ['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'];
    Promise.all(
      algos.map(async (algo) => {
        const buf = await crypto.subtle.digest(algo, bytes);
        const hex = Array.from(new Uint8Array(buf))
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('');
        return { algo, digest: hex };
      })
    ).then((res) => {
      if (active) setHashes(res);
    });
    return () => {
      active = false;
    };
  }, [hashInput]);

  return (
    <div className="space-y-5">
      <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200">
        <button
          type="button"
          onClick={() => setTab('uuid')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors ${
            tab === 'uuid' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          UUID v4 Generator
        </button>
        <button
          type="button"
          onClick={() => setTab('hash')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors ${
            tab === 'hash' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          SHA-256 / SHA-512 Hash
        </button>
      </div>

      {tab === 'uuid' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <label htmlFor="uuid-cnt" className="text-xs font-medium text-slate-700">
                  Quantity
                </label>
                <NumericInput
                  id="uuid-cnt"
                  min={1}
                  max={100}
                  value={count}
                  onChange={(e) => {
                    const next = Math.min(100, Math.max(1, Number(e.target.value) || 1));
                    setCount(next);
                    regenerateUuids(next, uppercase);
                  }}
                  className="w-20 px-3 py-2 text-xs font-mono tabular-nums rounded-lg border border-slate-300 bg-white"
                />
              </div>

              <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={uppercase}
                  onChange={(e) => {
                    setUppercase(e.target.checked);
                    regenerateUuids(count, e.target.checked);
                  }}
                  className="w-4 h-4 rounded border-slate-300 text-blue-700"
                />
                <span>Uppercase</span>
              </label>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => regenerateUuids(count, uppercase)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 min-h-[40px]"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                Generate New
              </button>
              <CopyButton text={uuids.join('\n')} label="Copy All" />
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-100">
            {uuids.map((id, i) => (
              <div key={`${id}-${i}`} className="px-4 py-2.5 flex items-center justify-between gap-3">
                <span className="font-mono text-xs sm:text-sm text-slate-900 break-all">{id}</span>
                <CopyButton text={id} label="Copy" className="!py-1.5 !min-h-[34px]" />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <label htmlFor="hash-in" className="block text-xs font-medium text-slate-700 mb-1.5">
              Input Text to Hash
            </label>
            <textarea
              id="hash-in"
              rows={4}
              value={hashInput}
              onChange={(e) => setHashInput(e.target.value)}
              className="w-full p-3.5 text-sm font-mono rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-100">
            {hashes.map((h) => (
              <div key={h.algo} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-500">{h.algo}</div>
                  <div className="mt-1 font-mono text-xs text-slate-900 break-all">{h.digest}</div>
                </div>
                <CopyButton text={h.digest} label="Copy" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function UrlEncoderTool() {
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [componentMode, setComponentMode] = useState(true);
  const [input, setInput] = useState('https://clearkit.janztales.online/tools/mortgage-calculator?price=425000&note=US 30-Yr Fixed');

  const { output, error } = useMemo(() => {
    try {
      if (mode === 'encode') {
        return {
          output: componentMode ? encodeURIComponent(input) : encodeURI(input),
          error: '',
        };
      }
      return {
        output: componentMode ? decodeURIComponent(input) : decodeURI(input),
        error: '',
      };
    } catch {
      return { output: '', error: 'Malformed percent-encoding sequence in input.' };
    }
  }, [mode, componentMode, input]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200">
          <button
            type="button"
            onClick={() => {
              setMode('encode');
              if (output && !error) setInput(output);
            }}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors ${
              mode === 'encode' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Encode URL
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('decode');
              if (output && !error) setInput(output);
            }}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors ${
              mode === 'decode' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Decode URL
          </button>
        </div>

        <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={componentMode}
            onChange={(e) => setComponentMode(e.target.checked)}
            className="w-4 h-4 rounded border-slate-300 text-blue-700"
          />
          <span>Component Mode (encodeURIComponent)</span>
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="url-in" className="block text-xs font-medium text-slate-700 mb-1.5">
            Input
          </label>
          <textarea
            id="url-in"
            rows={6}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full p-3.5 text-xs sm:text-sm font-mono rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="url-out" className="text-xs font-medium text-slate-700">
              Output
            </label>
            <CopyButton text={output} label="Copy Output" />
          </div>
          <textarea
            id="url-out"
            rows={6}
            readOnly
            value={error || output}
            className={`w-full p-3.5 text-xs sm:text-sm font-mono rounded-xl border bg-slate-50 ${
              error ? 'border-rose-300 text-rose-700' : 'border-slate-200 text-slate-900'
            }`}
          />
        </div>
      </div>
    </div>
  );
}

