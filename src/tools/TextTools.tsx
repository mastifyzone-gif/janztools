import { useMemo, useState } from 'react';
import { CopyButton, ResetButton, StatTile } from '../components/ToolControls';
import { NumericInput } from '../components/NumericInput';

export function WordCounter() {
  const [text, setText] = useState(
    'ClearKit provides instant browser utilities designed for everyday tasks in the United States. Paste your essay, resume, or blog post here to inspect live word count, character limits, and estimated reading time.'
  );

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
    const wordCount = words.length;
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s/g, '').length;
    const sentences = trimmed
      ? trimmed.split(/[.!?]+(?=\s|$)/).filter((s) => s.trim().length > 0).length
      : 0;
    const paragraphs = trimmed
      ? trimmed.split(/\n+/).filter((p) => p.trim().length > 0).length
      : 0;
    const readMinutes = wordCount / 238;
    const speakMinutes = wordCount / 130;

    const formatDuration = (mins: number) => {
      if (wordCount === 0) return '0 sec';
      const totalSecs = Math.max(1, Math.round(mins * 60));
      if (totalSecs < 60) return `${totalSecs} sec`;
      const m = Math.floor(totalSecs / 60);
      const s = totalSecs % 60;
      return s > 0 ? `${m}m ${s}s` : `${m} min`;
    };

    const freq: Record<string, number> = {};
    const stopWords = new Set(['the', 'and', 'for', 'that', 'this', 'with', 'are', 'was', 'you', 'your', 'from', 'have', 'here']);
    for (const w of words) {
      const clean = w.toLowerCase().replace(/[^a-z0-9']/g, '');
      if (clean.length >= 3 && !stopWords.has(clean)) {
        freq[clean] = (freq[clean] || 0) + 1;
      }
    }
    const topKeywords = Object.entries(freq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    return {
      wordCount,
      chars,
      charsNoSpaces,
      sentences,
      paragraphs,
      readingTime: formatDuration(readMinutes),
      speakingTime: formatDuration(speakMinutes),
      topKeywords,
    };
  }, [text]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatTile label="Words" value={stats.wordCount.toLocaleString('en-US')} emphasis />
        <StatTile label="Characters" value={stats.chars.toLocaleString('en-US')} subtext={`${stats.charsNoSpaces.toLocaleString('en-US')} without spaces`} />
        <StatTile label="Sentences" value={stats.sentences.toLocaleString('en-US')} subtext={`${stats.paragraphs} paragraphs`} />
        <StatTile label="Reading Time" value={stats.readingTime} subtext={`Speaking: ${stats.speakingTime}`} />
      </div>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <label htmlFor="wc-input" className="text-xs font-medium text-slate-700">
            Your Text
          </label>
          <div className="flex items-center gap-2">
            <CopyButton text={text} label="Copy Text" />
            <ResetButton onClick={() => setText('')} label="Clear" />
          </div>
        </div>
        <textarea
          id="wc-input"
          rows={9}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start typing or paste your text here..."
          className="w-full p-4 text-sm leading-relaxed rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 resize-y"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2.5">
          <div className="text-xs font-semibold text-slate-800">US Platform Length Checks</div>
          {[
            { name: 'Google Meta Title (60 chars)', limit: 60 },
            { name: 'Google Meta Description (160 chars)', limit: 160 },
            { name: 'X / Twitter Post (280 chars)', limit: 280 },
          ].map((item) => {
            const pct = Math.min(100, Math.round((stats.chars / item.limit) * 100));
            const over = stats.chars > item.limit;
            return (
              <div key={item.name} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-600">{item.name}</span>
                  <span className={`font-mono tabular-nums font-medium ${over ? 'text-amber-700' : 'text-slate-800'}`}>
                    {stats.chars} / {item.limit}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full transition-all ${over ? 'bg-amber-500' : 'bg-blue-600'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-white">
          <div className="text-xs font-semibold text-slate-800 mb-2.5">Top Keywords</div>
          {stats.topKeywords.length === 0 ? (
            <p className="text-xs text-slate-500">Enter a few sentences to inspect recurring words.</p>
          ) : (
            <div className="divide-y divide-slate-100 text-xs">
              {stats.topKeywords.map(([word, count]) => (
                <div key={word} className="py-1.5 flex items-center justify-between">
                  <span className="font-mono text-slate-800">{word}</span>
                  <span className="font-mono tabular-nums text-slate-500">{count}×</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const SMALL_WORDS = new Set([
  'a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'if', 'in', 'nor', 'of', 'on', 'or', 'so', 'the', 'to', 'up', 'yet',
]);

export function CaseConverter() {
  const [text, setText] = useState('how to build fast web utilities for us search traffic');

  const toTitleCase = (input: string) => {
    const words = input.toLowerCase().split(/\s+/);
    return words
      .map((w, i) => {
        if (!w) return '';
        if (i !== 0 && i !== words.length - 1 && SMALL_WORDS.has(w)) return w;
        return w.charAt(0).toUpperCase() + w.slice(1);
      })
      .join(' ');
  };

  const toSentenceCase = (input: string) =>
    input
      .toLowerCase()
      .replace(/(^\s*[a-z])|([.!?]\s+[a-z])/g, (m) => m.toUpperCase());

  const splitWords = (input: string) =>
    input
      .trim()
      .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
      .replace(/[_-]+/g, ' ')
      .split(/\s+/)
      .filter(Boolean);

  const transform = (type: string) => {
    if (!text) return;
    switch (type) {
      case 'upper':
        setText(text.toUpperCase());
        break;
      case 'lower':
        setText(text.toLowerCase());
        break;
      case 'title':
        setText(toTitleCase(text));
        break;
      case 'sentence':
        setText(toSentenceCase(text));
        break;
      case 'camel': {
        const w = splitWords(text.toLowerCase());
        setText(w.map((word, idx) => (idx === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1))).join(''));
        break;
      }
      case 'snake':
        setText(splitWords(text.toLowerCase()).join('_'));
        break;
      case 'kebab':
        setText(splitWords(text.toLowerCase()).join('-'));
        break;
      case 'alternate':
        setText(
          text
            .split('')
            .map((ch, idx) => (idx % 2 === 0 ? ch.toLowerCase() : ch.toUpperCase()))
            .join('')
        );
        break;
    }
  };

  const downloadTxt = () => {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'converted-text.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'title', label: 'Title Case' },
          { id: 'sentence', label: 'Sentence case' },
          { id: 'upper', label: 'UPPERCASE' },
          { id: 'lower', label: 'lowercase' },
          { id: 'camel', label: 'camelCase' },
          { id: 'snake', label: 'snake_case' },
          { id: 'kebab', label: 'kebab-case' },
          { id: 'alternate', label: 'aLtErNaTiNg' },
        ].map((btn) => (
          <button
            key={btn.id}
            type="button"
            onClick={() => transform(btn.id)}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-800 transition-colors whitespace-nowrap min-h-[40px]"
          >
            {btn.label}
          </button>
        ))}
      </div>

      <textarea
        aria-label="Text to convert"
        rows={8}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste or type your text..."
        className="w-full p-4 text-sm leading-relaxed rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs text-slate-500 font-mono tabular-nums">
          {text.length} characters · {text.trim() ? text.trim().split(/\s+/).length : 0} words
        </div>
        <div className="flex items-center gap-2">
          <CopyButton text={text} label="Copy Result" />
          <button
            type="button"
            onClick={downloadTxt}
            disabled={!text}
            className="px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 min-h-[40px]"
          >
            Download .txt
          </button>
          <ResetButton onClick={() => setText('')} label="Clear" />
        </div>
      </div>
    </div>
  );
}

interface DiffLine {
  type: 'same' | 'add' | 'remove';
  text: string;
}

export function DiffChecker() {
  const [original, setOriginal] = useState(
    'Plan: Standard US Monthly\nPrice: $29.00/mo\nSupport: Email Only\nStorage: 50 GB'
  );
  const [revised, setRevised] = useState(
    'Plan: Standard US Monthly\nPrice: $24.00/mo\nSupport: 24/7 Priority Chat & Email\nStorage: 100 GB\nSSL: Included'
  );
  const [ignoreCase, setIgnoreCase] = useState(false);

  const diff = useMemo(() => {
    const a = original.split('\n');
    const b = revised.split('\n');
    const norm = (s: string) => (ignoreCase ? s.toLowerCase() : s);

    // Simple LCS matrix on lines
    const m = a.length;
    const n = b.length;
    const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        if (norm(a[i]) === norm(b[j])) {
          dp[i][j] = 1 + dp[i + 1][j + 1];
        } else {
          dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
        }
      }
    }

    const lines: DiffLine[] = [];
    let i = 0;
    let j = 0;
    let added = 0;
    let removed = 0;

    while (i < m && j < n) {
      if (norm(a[i]) === norm(b[j])) {
        lines.push({ type: 'same', text: b[j] });
        i++;
        j++;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        lines.push({ type: 'remove', text: a[i] });
        removed++;
        i++;
      } else {
        lines.push({ type: 'add', text: b[j] });
        added++;
        j++;
      }
    }
    while (i < m) {
      lines.push({ type: 'remove', text: a[i++] });
      removed++;
    }
    while (j < n) {
      lines.push({ type: 'add', text: b[j++] });
      added++;
    }

    return { lines, added, removed };
  }, [original, revised, ignoreCase]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="diff-orig" className="block text-xs font-medium text-slate-700 mb-1.5">
            Original Text
          </label>
          <textarea
            id="diff-orig"
            rows={7}
            value={original}
            onChange={(e) => setOriginal(e.target.value)}
            className="w-full p-3.5 text-xs font-mono leading-relaxed rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label htmlFor="diff-rev" className="block text-xs font-medium text-slate-700 mb-1.5">
            Changed Text
          </label>
          <textarea
            id="diff-rev"
            rows={7}
            value={revised}
            onChange={(e) => setRevised(e.target.value)}
            className="w-full p-3.5 text-xs font-mono leading-relaxed rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={ignoreCase}
            onChange={(e) => setIgnoreCase(e.target.checked)}
            className="w-4 h-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
          />
          <span>Ignore letter case</span>
        </label>
        <div className="text-xs font-mono tabular-nums flex items-center gap-4">
          <span className="text-emerald-700 font-semibold">+{diff.added} added</span>
          <span className="text-rose-700 font-semibold">−{diff.removed} removed</span>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
          Line-by-Line Comparison
        </div>
        <div className="divide-y divide-slate-100 font-mono text-xs overflow-x-auto">
          {diff.lines.map((line, idx) => (
            <div
              key={idx}
              className={`px-4 py-1.5 flex gap-3 whitespace-pre ${
                line.type === 'add'
                  ? 'bg-emerald-50 text-emerald-950'
                  : line.type === 'remove'
                  ? 'bg-rose-50 text-rose-950'
                  : 'text-slate-700'
              }`}
            >
              <span className="w-4 select-none font-bold shrink-0">
                {line.type === 'add' ? '+' : line.type === 'remove' ? '−' : ' '}
              </span>
              <span>{line.text || ' '}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const LOREM_SENTENCES = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.',
  'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos.',
  'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.',
  'Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi.',
  'Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur.',
  'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque.',
];

export function LoremIpsumGenerator() {
  const [unit, setUnit] = useState<'paragraphs' | 'sentences' | 'words'>('paragraphs');
  const [count, setCount] = useState(3);
  const [startClassic, setStartClassic] = useState(true);
  const [asHtml, setAsHtml] = useState(false);

  const output = useMemo(() => {
    const n = Math.min(50, Math.max(1, count));
    if (unit === 'words') {
      const pool = LOREM_SENTENCES.join(' ').replace(/[.,]/g, '').split(/\s+/);
      const out: string[] = [];
      for (let i = 0; i < n; i++) {
        out.push(pool[(startClassic ? i : i + 5) % pool.length]);
      }
      const joined = out.join(' ');
      return joined.charAt(0).toUpperCase() + joined.slice(1) + '.';
    }

    if (unit === 'sentences') {
      const sents: string[] = [];
      for (let i = 0; i < n; i++) {
        sents.push(LOREM_SENTENCES[(startClassic ? i : i + 2) % LOREM_SENTENCES.length]);
      }
      return sents.join(' ');
    }

    const paras: string[] = [];
    for (let p = 0; p < n; p++) {
      const sents: string[] = [];
      const baseIdx = p === 0 && startClassic ? 0 : (p * 3 + 1) % LOREM_SENTENCES.length;
      for (let k = 0; k < 4; k++) {
        sents.push(LOREM_SENTENCES[(baseIdx + k) % LOREM_SENTENCES.length]);
      }
      const text = sents.join(' ');
      paras.push(asHtml ? `<p>${text}</p>` : text);
    }
    return paras.join('\n\n');
  }, [unit, count, startClassic, asHtml]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200">
            {(['paragraphs', 'sentences', 'words'] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnit(u)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md capitalize transition-colors ${
                  unit === u ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {u}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="lorem-cnt" className="text-xs font-medium text-slate-700">
              Count
            </label>
            <NumericInput
              id="lorem-cnt"
              min={1}
              max={50}
              value={count}
              onChange={(e) => setCount(Math.min(50, Math.max(1, Number(e.target.value) || 1)))}
              className="w-20 px-3 py-2 text-xs font-mono tabular-nums rounded-lg border border-slate-300 bg-white"
            />
          </div>
        </div>

        <CopyButton text={output} label="Copy Placeholder Text" />
      </div>

      <div className="flex flex-wrap items-center gap-5 text-xs text-slate-700">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={startClassic}
            onChange={(e) => setStartClassic(e.target.checked)}
            className="w-4 h-4 rounded border-slate-300 text-blue-700"
          />
          <span>Start with &ldquo;Lorem ipsum dolor sit amet...&rdquo;</span>
        </label>
        {unit === 'paragraphs' && (
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={asHtml}
              onChange={(e) => setAsHtml(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-blue-700"
            />
            <span>Wrap in &lt;p&gt; HTML tags</span>
          </label>
        )}
      </div>

      <textarea
        aria-label="Generated Lorem Ipsum"
        rows={9}
        readOnly
        value={output}
        className="w-full p-4 text-sm leading-relaxed rounded-xl border border-slate-200 bg-slate-50 text-slate-800"
      />
    </div>
  );
}

