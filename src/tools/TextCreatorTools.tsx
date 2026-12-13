import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, Square, Volume2 } from 'lucide-react';
import { CopyButton, StatTile } from '../components/ToolControls';

function extractYoutubeId(input: string): string {
  const clean = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(clean)) return clean;
  try {
    const u = new URL(clean);
    if (u.hostname.includes('youtu.be')) return u.pathname.replace('/', '').slice(0, 11);
    const v = u.searchParams.get('v');
    if (v) return v.slice(0, 11);
    const parts = u.pathname.split('/');
    const idx = parts.findIndex((p) => p === 'shorts' || p === 'embed');
    if (idx !== -1 && parts[idx + 1]) return parts[idx + 1].slice(0, 11);
  } catch {
    // ignore
  }
  return '';
}

export function YouTubeThumbnailTitleTool() {
  const [url, setUrl] = useState('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  const [title, setTitle] = useState('How to Save $500/Month Using This Simple US Budget Rule');
  const videoId = useMemo(() => extractYoutubeId(url), [url]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="yt-u" className="block text-xs font-medium text-slate-600 mb-1.5">YouTube Video URL or ID</label>
          <input id="yt-u" type="text" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://www.youtube.com/watch?v=..." className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="yt-t" className="block text-xs font-medium text-slate-600 mb-1.5">Title Length Checker ({title.length}/60 recommended)</label>
          <input id="yt-t" type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300" />
        </div>
      </div>

      <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 text-xs text-slate-700">
        {title.length <= 60 ? 'Great length — displays without desktop/mobile truncation.' : `Warning: ${title.length - 60} characters over 60 may get truncated with "..." on mobile feeds.`}
      </div>

      {videoId && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: 'HD Max Resolution (1280×720)', img: `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg` },
            { label: 'High Quality (480×360)', img: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` },
          ].map((item) => (
            <div key={item.label} className="rounded-xl border border-slate-200 bg-white p-3 space-y-2">
              <img src={item.img} alt={item.label} width={480} height={270} loading="lazy" className="w-full h-auto rounded-lg border border-slate-100" />
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-slate-700">{item.label}</span>
                <a href={item.img} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 hover:underline">Open Full Image</a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function SerpMetaPreviewTool() {
  const [title, setTitle] = useState('Free US Mortgage Calculator – Monthly Payment & PMI | ClearKit');
  const [url, setUrl] = useState('https://clearkit.janztales.online/tools/mortgage-calculator');
  const [desc, setDesc] = useState('Calculate your estimated monthly US mortgage payment including principal, interest, property tax, insurance, and PMI in seconds.');

  const metaSnippet = `<title>${title}</title>\n<meta name="description" content="${desc}" />`;

  return (
    <div className="space-y-5">
      <div className="p-5 rounded-xl border border-slate-200 bg-white space-y-1">
        <div className="text-xs text-slate-600 truncate">{url}</div>
        <div className="text-lg font-medium text-[#1a0dab] leading-snug">{title.slice(0, 62)}{title.length > 62 ? '...' : ''}</div>
        <div className="text-sm text-[#4d5156] leading-snug">{desc.slice(0, 158)}{desc.length > 158 ? '...' : ''}</div>
      </div>

      <div className="space-y-3">
        <div>
          <label htmlFor="sp-t" className="block text-xs font-medium text-slate-600 mb-1">SEO Title ({title.length}/60 chars)</label>
          <input id="sp-t" type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="sp-u" className="block text-xs font-medium text-slate-600 mb-1">Canonical URL</label>
          <input id="sp-u" type="text" value={url} onChange={(e) => setUrl(e.target.value)} className="w-full px-3.5 py-2 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="sp-d" className="block text-xs font-medium text-slate-600 mb-1">Meta Description ({desc.length}/160 chars)</label>
          <textarea id="sp-d" rows={3} value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300" />
        </div>
      </div>

      <div className="flex justify-end">
        <CopyButton text={metaSnippet} label="Copy HTML Meta Tags" />
      </div>
    </div>
  );
}

export function ReadabilityKeywordChecker() {
  const [text, setText] = useState('Clear, short sentences help US readers scan articles quickly. Keep paragraphs focused and use plain language so visitors finish reading your guide.');

  const stats = useMemo(() => {
    const words = text.trim().toLowerCase().match(/[a-z0-9']+/g) || [];
    const sentences = Math.max(1, (text.match(/[.!?]+/g) || []).length);
    const syllables = words.reduce((s, w) => s + Math.max(1, (w.match(/[aeiouy]{1,2}/g) || []).length), 0);
    const flesch = words.length > 0
      ? Math.max(0, Math.min(100, 206.835 - 1.015 * (words.length / sentences) - 84.6 * (syllables / words.length)))
      : 0;

    const stop = new Set(['the', 'and', 'for', 'with', 'that', 'this', 'your', 'are', 'can', 'you', 'from', 'how', 'use']);
    const counts: Record<string, number> = {};
    words.forEach((w) => {
      if (w.length >= 3 && !stop.has(w)) counts[w] = (counts[w] || 0) + 1;
    });
    const top = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([word, count]) => ({ word, count, pct: words.length > 0 ? ((count / words.length) * 100).toFixed(1) : '0' }));

    return { wordCount: words.length, flesch, top };
  }, [text]);

  return (
    <div className="space-y-5">
      <textarea rows={6} value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste article text..." className="w-full p-3.5 text-sm rounded-xl border border-slate-300" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatTile label="Flesch Reading Ease" value={stats.flesch.toFixed(0)} subtext={stats.flesch >= 60 ? 'Easy to Read' : 'College / Technical'} emphasis />
        <StatTile label="Total Words" value={String(stats.wordCount)} />
        <StatTile label="Top Keyword" value={stats.top[0]?.word || '—'} subtext={stats.top[0] ? `${stats.top[0].pct}% density` : ''} />
      </div>
      {stats.top.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {stats.top.map((k) => (
            <span key={k.word} className="px-3 py-1.5 text-xs rounded-lg bg-slate-100 text-slate-800 font-mono">
              {k.word}: {k.count} ({k.pct}%)
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export function UtmLinkBuilder() {
  const [base, setBase] = useState('https://clearkit.tools/tools/mortgage-calculator');
  const [source, setSource] = useState('newsletter');
  const [medium, setMedium] = useState('email');
  const [campaign, setCampaign] = useState('december_launch');
  const [content, setContent] = useState('');

  const builtUrl = useMemo(() => {
    try {
      const u = new URL(base.trim() || 'https://example.com');
      if (source.trim()) u.searchParams.set('utm_source', source.trim());
      if (medium.trim()) u.searchParams.set('utm_medium', medium.trim());
      if (campaign.trim()) u.searchParams.set('utm_campaign', campaign.trim());
      if (content.trim()) u.searchParams.set('utm_content', content.trim());
      return u.toString();
    } catch {
      return 'Enter a valid https:// URL';
    }
  }, [base, source, medium, campaign, content]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="sm:col-span-2">
          <label htmlFor="utm-b" className="block text-xs font-medium text-slate-600 mb-1">Website URL</label>
          <input id="utm-b" type="url" value={base} onChange={(e) => setBase(e.target.value)} className="w-full px-3.5 py-2 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="utm-s" className="block text-xs font-medium text-slate-600 mb-1">Source (utm_source)</label>
          <input id="utm-s" type="text" value={source} onChange={(e) => setSource(e.target.value)} className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="utm-m" className="block text-xs font-medium text-slate-600 mb-1">Medium (utm_medium)</label>
          <input id="utm-m" type="text" value={medium} onChange={(e) => setMedium(e.target.value)} className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="utm-c" className="block text-xs font-medium text-slate-600 mb-1">Campaign (utm_campaign)</label>
          <input id="utm-c" type="text" value={campaign} onChange={(e) => setCampaign(e.target.value)} className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="utm-co" className="block text-xs font-medium text-slate-600 mb-1">Content (optional)</label>
          <input id="utm-co" type="text" value={content} onChange={(e) => setContent(e.target.value)} className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300" />
        </div>
      </div>

      <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/60 flex items-center justify-between gap-3">
        <div className="text-xs font-mono text-slate-900 break-all">{builtUrl}</div>
        <CopyButton text={builtUrl} label="Copy UTM URL" />
      </div>
    </div>
  );
}

const FONT_OFFSETS: { label: string; map: (ch: string) => string }[] = [
  {
    label: 'Bold Sans',
    map: (c) => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(0x1d5d4 + code - 65);
      if (code >= 97 && code <= 122) return String.fromCodePoint(0x1d5ee + code - 97);
      return c;
    },
  },
  {
    label: 'Italic Serif',
    map: (c) => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(0x1d434 + code - 65);
      if (code >= 97 && code <= 122) return code === 104 ? 'ℎ' : String.fromCodePoint(0x1d44e + code - 97);
      return c;
    },
  },
  {
    label: 'Script / Cursive',
    map: (c) => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(0x1d4d0 + code - 65);
      if (code >= 97 && code <= 122) return String.fromCodePoint(0x1d4ea + code - 97);
      return c;
    },
  },
  {
    label: 'Monospace',
    map: (c) => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(0x1d670 + code - 65);
      if (code >= 97 && code <= 122) return String.fromCodePoint(0x1d68a + code - 97);
      return c;
    },
  },
];

export function FancyTextGenerator() {
  const [input, setInput] = useState('ClearKit Daily Tools');

  return (
    <div className="space-y-4">
      <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your bio or heading..." className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300" />
      <div className="space-y-2.5">
        {FONT_OFFSETS.map((f) => {
          const transformed = Array.from(input).map(f.map).join('');
          return (
            <div key={f.label} className="p-3.5 rounded-xl border border-slate-200 bg-white flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-slate-500">{f.label}</div>
                <div className="text-base text-slate-900 truncate mt-0.5">{transformed || '—'}</div>
              </div>
              <CopyButton text={transformed} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function RemoveDuplicatesSortTool() {
  const [text, setText] = useState('Banana\nApple\nBanana\nOrange\nApple\nMango');
  const [sortOrder, setSortOrder] = useState<'az' | 'za' | 'keep'>('az');

  const output = useMemo(() => {
    const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const unique = Array.from(new Set(lines));
    if (sortOrder === 'az') unique.sort((a, b) => a.localeCompare(b));
    if (sortOrder === 'za') unique.sort((a, b) => b.localeCompare(a));
    return unique.join('\n');
  }, [text, sortOrder]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'az', label: 'Unique + Sort A–Z' },
          { id: 'za', label: 'Unique + Sort Z–A' },
          { id: 'keep', label: 'Unique (Original Order)' },
        ].map((o) => (
          <button key={o.id} type="button" onClick={() => setSortOrder(o.id as 'az' | 'za' | 'keep')} className={`px-3 py-1.5 text-xs font-semibold rounded-lg border ${sortOrder === o.id ? 'bg-blue-700 text-white border-blue-700' : 'bg-white border-slate-200 text-slate-700'}`}>
            {o.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <textarea rows={8} value={text} onChange={(e) => setText(e.target.value)} className="w-full p-3 text-sm font-mono rounded-xl border border-slate-300" />
        <textarea rows={8} readOnly value={output} className="w-full p-3 text-sm font-mono rounded-xl border border-slate-200 bg-slate-50" />
      </div>
      <div className="flex justify-end">
        <CopyButton text={output} label="Copy Clean List" />
      </div>
    </div>
  );
}

export function BulkFindReplaceTool() {
  const [text, setText] = useState('Order #101 shipped via USPS. Order #102 shipped via USPS.');
  const [find, setFind] = useState('USPS');
  const [replaceWith, setReplaceWith] = useState('UPS Ground');
  const [caseSensitive, setCaseSensitive] = useState(false);

  const { result, count } = useMemo(() => {
    if (!find) return { result: text, count: 0 };
    const escaped = find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escaped, caseSensitive ? 'g' : 'gi');
    const matches = text.match(regex);
    return { result: text.replace(regex, replaceWith), count: matches ? matches.length : 0 };
  }, [text, find, replaceWith, caseSensitive]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input type="text" value={find} onChange={(e) => setFind(e.target.value)} placeholder="Find text..." className="px-3.5 py-2 text-sm rounded-lg border border-slate-300" />
        <input type="text" value={replaceWith} onChange={(e) => setReplaceWith(e.target.value)} placeholder="Replace with..." className="px-3.5 py-2 text-sm rounded-lg border border-slate-300" />
      </div>
      <label className="inline-flex items-center gap-2 text-xs text-slate-600">
        <input type="checkbox" checked={caseSensitive} onChange={(e) => setCaseSensitive(e.target.checked)} className="accent-blue-700" />
        <span>Case Sensitive ({count} matches)</span>
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <textarea rows={6} value={text} onChange={(e) => setText(e.target.value)} className="w-full p-3 text-sm rounded-xl border border-slate-300" />
        <textarea rows={6} readOnly value={result} className="w-full p-3 text-sm rounded-xl border border-slate-200 bg-slate-50" />
      </div>
      <div className="flex justify-end">
        <CopyButton text={result} label="Copy Replaced Text" />
      </div>
    </div>
  );
}

export function CsvJsonConverter() {
  const [mode, setMode] = useState<'csv2json' | 'json2csv'>('csv2json');
  const [input, setInput] = useState('name,state,rate\nTexas,TX,6.25\nCalifornia,CA,7.25');

  const output = useMemo(() => {
    try {
      if (mode === 'csv2json') {
        const lines = input.trim().split(/\r?\n/);
        if (lines.length < 2) return '[]';
        const headers = lines[0].split(',').map((h) => h.trim());
        const rows = lines.slice(1).map((line) => {
          const vals = line.split(',');
          const obj: Record<string, string> = {};
          headers.forEach((h, i) => { obj[h] = (vals[i] || '').trim(); });
          return obj;
        });
        return JSON.stringify(rows, null, 2);
      } else {
        const arr = JSON.parse(input);
        if (!Array.isArray(arr) || arr.length === 0) return '';
        const keys = Object.keys(arr[0]);
        const rows = arr.map((r) => keys.map((k) => String(r[k] ?? '')).join(','));
        return [keys.join(','), ...rows].join('\n');
      }
    } catch {
      return 'Invalid input format for selected conversion mode.';
    }
  }, [input, mode]);

  return (
    <div className="space-y-4">
      <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200">
        <button type="button" onClick={() => setMode('csv2json')} className={`px-3.5 py-2 text-xs font-semibold rounded-lg ${mode === 'csv2json' ? 'bg-white shadow-xs' : 'text-slate-600'}`}>CSV → JSON</button>
        <button type="button" onClick={() => { setMode('json2csv'); setInput('[{"name":"Texas","rate":6.25},{"name":"Oregon","rate":0}]'); }} className={`px-3.5 py-2 text-xs font-semibold rounded-lg ${mode === 'json2csv' ? 'bg-white shadow-xs' : 'text-slate-600'}`}>JSON → CSV</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <textarea rows={8} value={input} onChange={(e) => setInput(e.target.value)} className="w-full p-3 text-xs font-mono rounded-xl border border-slate-300" />
        <textarea rows={8} readOnly value={output} className="w-full p-3 text-xs font-mono rounded-xl border border-slate-200 bg-slate-50" />
      </div>
      <div className="flex justify-end"><CopyButton text={output} label="Copy Output" /></div>
    </div>
  );
}

export function MarkdownHtmlEditor() {
  const [md, setMd] = useState('# ClearKit Markdown Guide\n\nWrite **bold**, *italic*, or `inline code` instantly.\n\n- Fast live preview\n- Clean HTML export');

  const html = useMemo(() => {
    const escaped = md.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return escaped
      .replace(/^### (.+)$/gm, '<h3>$1</h3>')
      .replace(/^## (.+)$/gm, '<h2>$1</h2>')
      .replace(/^# (.+)$/gm, '<h1>$1</h1>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`(.+?)`/g, '<code>$1</code>')
      .replace(/^- (.+)$/gm, '<li>$1</li>')
      .replace(/\n\n/g, '<br/><br/>');
  }, [md]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <textarea rows={9} value={md} onChange={(e) => setMd(e.target.value)} className="w-full p-3.5 text-sm font-mono rounded-xl border border-slate-300" />
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 prose prose-sm max-w-none text-slate-800 space-y-2" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
      <div className="flex justify-end"><CopyButton text={html} label="Copy HTML" /></div>
    </div>
  );
}

export function TextToSpeechTool() {
  const [text, setText] = useState(
    'Welcome to ClearKit. Paste any English or Hindi paragraph here, pick a voice, and click Listen to hear it spoken aloud.'
  );
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState('');
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      const sorted = [...list].sort((a, b) => {
        const aScore = a.lang.startsWith('en-US') ? 0 : a.lang.startsWith('en') ? 1 : a.lang.startsWith('hi') ? 2 : 3;
        const bScore = b.lang.startsWith('en-US') ? 0 : b.lang.startsWith('en') ? 1 : b.lang.startsWith('hi') ? 2 : 3;
        return aScore - bScore || a.name.localeCompare(b.name);
      });
      setVoices(sorted);
      if (sorted.length > 0 && !selectedVoice) {
        const def = sorted.find((v) => v.lang.startsWith('en-US')) || sorted[0];
        setSelectedVoice(def.name);
      }
    };
    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      window.speechSynthesis.cancel();
    };
  }, [selectedVoice]);

  const speak = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text.trim()) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const chosen = voices.find((v) => v.name === selectedVoice);
    if (chosen) {
      utter.voice = chosen;
      utter.lang = chosen.lang;
    } else {
      utter.lang = 'en-US';
    }
    utter.rate = rate;
    utter.pitch = pitch;
    utter.onend = () => {
      setSpeaking(false);
      setPaused(false);
    };
    utter.onerror = () => {
      setSpeaking(false);
      setPaused(false);
    };
    setSpeaking(true);
    setPaused(false);
    window.speechSynthesis.speak(utter);
  };

  const togglePause = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setPaused(false);
    } else if (window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
      setPaused(true);
    }
  };

  const stop = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
    setPaused(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setText('Welcome to ClearKit. Fast, free calculators and daily tools built for everyday speed.')}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white hover:bg-slate-50"
          >
            English Sample
          </button>
          <button
            type="button"
            onClick={() => setText('ClearKit में आपका स्वागत है। यहाँ सभी टूल्स तेज़, मुफ्त और पूरी तरह सुरक्षित हैं।')}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white hover:bg-slate-50"
          >
            Hindi Sample
          </button>
        </div>

        <div className="min-w-[220px]">
          <select
            aria-label="Select Voice"
            value={selectedVoice}
            onChange={(e) => setSelectedVoice(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
          >
            {voices.length === 0 ? (
              <option value="">Default Browser Voice (en-US)</option>
            ) : (
              voices.map((v) => (
                <option key={`${v.name}-${v.lang}`} value={v.name}>
                  {v.name} ({v.lang})
                </option>
              ))
            )}
          </select>
        </div>
      </div>

      <textarea rows={5} value={text} onChange={(e) => setText(e.target.value)} className="w-full p-3.5 text-sm rounded-xl border border-slate-300" />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-5 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <span>Speed: <strong className="font-mono">{rate}×</strong></span>
            <input type="range" min={0.5} max={1.75} step={0.25} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-24 accent-blue-700" />
          </div>
          <div className="flex items-center gap-2">
            <span>Pitch: <strong className="font-mono">{pitch}</strong></span>
            <input type="range" min={0.6} max={1.5} step={0.1} value={pitch} onChange={(e) => setPitch(Number(e.target.value))} className="w-24 accent-blue-700" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button type="button" onClick={speak} className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800">
            <Volume2 className="w-4 h-4" /> Listen
          </button>
          {speaking && (
            <button type="button" onClick={togglePause} className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold rounded-lg border border-slate-200 bg-white hover:bg-slate-50">
              {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span>{paused ? 'Resume' : 'Pause'}</span>
            </button>
          )}
          <button type="button" onClick={stop} className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg border border-slate-200 hover:bg-slate-50">
            <Square className="w-3.5 h-3.5" /> Stop
          </button>
        </div>
      </div>
    </div>
  );
}
