import { useMemo, useState } from 'react';
import { CopyButton, StatTile } from '../components/ToolControls';
import { NumericInput } from '../components/NumericInput';

export function RegexTesterTool() {
  const [pattern, setPattern] = useState('\\b\\d{3}-\\d{3}-\\d{4}\\b');
  const [flags, setFlags] = useState('g');
  const [sample, setSample] = useState('Call support at 415-555-0192 or billing at 212-555-0148.');

  const { matches, error } = useMemo(() => {
    try {
      const re = new RegExp(pattern, flags);
      const found = Array.from(sample.matchAll(re.global ? re : new RegExp(pattern, `${flags}g`))).map((m) => m[0]);
      return { matches: found, error: '' };
    } catch (e) {
      return { matches: [] as string[], error: (e as Error).message };
    }
  }, [pattern, flags, sample]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <div className="sm:col-span-3">
          <label htmlFor="rx-p" className="block text-xs font-medium text-slate-600 mb-1">Regular Expression Pattern</label>
          <input id="rx-p" type="text" value={pattern} onChange={(e) => setPattern(e.target.value)} className="w-full px-3.5 py-2 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="rx-f" className="block text-xs font-medium text-slate-600 mb-1">Flags</label>
          <input id="rx-f" type="text" value={flags} onChange={(e) => setFlags(e.target.value)} className="w-full px-3.5 py-2 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        {[
          { label: 'US Phone', p: '\\b\\d{3}-\\d{3}-\\d{4}\\b' },
          { label: 'Email', p: '[\\w.-]+@[\\w.-]+\\.[a-zA-Z]{2,}' },
          { label: 'US ZIP', p: '\\b\\d{5}(?:-\\d{4})?\\b' },
        ].map((pre) => (
          <button key={pre.label} type="button" onClick={() => setPattern(pre.p)} className="px-2.5 py-1 rounded-md border border-slate-200 hover:border-blue-400">
            {pre.label}
          </button>
        ))}
      </div>

      <textarea rows={4} value={sample} onChange={(e) => setSample(e.target.value)} className="w-full p-3 text-sm font-mono rounded-xl border border-slate-300" />

      {error ? (
        <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700 font-mono">{error}</div>
      ) : (
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
          <div className="text-xs font-semibold text-slate-700">Matches Found: {matches.length}</div>
          <div className="flex flex-wrap gap-1.5">
            {matches.map((m, i) => (
              <span key={i} className="px-2 py-1 text-xs font-mono rounded bg-blue-100 text-blue-900">{m}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function decodeBase64Url(str: string): string {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(str.length / 4) * 4, '=');
  return decodeURIComponent(escape(atob(padded)));
}

export function JwtDecoderTool() {
  const [token, setToken] = useState(
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyXzEyMyIsIm5hbWUiOiJBbGV4IE1vcmdhbiIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTczMzgwMDAwMH0.signature'
  );

  const decoded = useMemo(() => {
    try {
      const parts = token.trim().split('.');
      if (parts.length < 2) return { err: 'JWT must have header.payload.signature parts.' };
      const header = JSON.stringify(JSON.parse(decodeBase64Url(parts[0])), null, 2);
      const payload = JSON.stringify(JSON.parse(decodeBase64Url(parts[1])), null, 2);
      return { header, payload, err: '' };
    } catch {
      return { header: '', payload: '', err: 'Unable to decode JWT payload.' };
    }
  }, [token]);

  return (
    <div className="space-y-4">
      <textarea rows={3} value={token} onChange={(e) => setToken(e.target.value)} placeholder="Paste JWT token..." className="w-full p-3 text-xs font-mono rounded-xl border border-slate-300 break-all" />
      {decoded.err ? (
        <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">{decoded.err}</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50">
            <div className="text-xs font-semibold text-slate-600 mb-2">Header</div>
            <pre className="text-xs font-mono text-slate-900 overflow-x-auto">{decoded.header}</pre>
          </div>
          <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50">
            <div className="text-xs font-semibold text-slate-600 mb-2">Payload Claims</div>
            <pre className="text-xs font-mono text-slate-900 overflow-x-auto">{decoded.payload}</pre>
          </div>
        </div>
      )}
    </div>
  );
}

export function UnixTimestampConverter() {
  const [epoch, setEpoch] = useState(Math.floor(Date.now() / 1000));
  const dateObj = useMemo(() => new Date(epoch > 99999999999 ? epoch : epoch * 1000), [epoch]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end gap-3">
        <div className="flex-1 min-w-[200px]">
          <label htmlFor="ut-e" className="block text-xs font-medium text-slate-600 mb-1.5">Unix Timestamp (Seconds or Milliseconds)</label>
          <NumericInput id="ut-e" value={epoch} onChange={(e) => setEpoch(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
        <button type="button" onClick={() => setEpoch(Math.floor(Date.now() / 1000))} className="px-4 py-2.5 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800">
          Use Current Time
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <StatTile label="US Local Date & Time" value={Number.isNaN(dateObj.getTime()) ? 'Invalid' : dateObj.toLocaleString('en-US')} emphasis />
        <StatTile label="UTC / ISO-8601" value={Number.isNaN(dateObj.getTime()) ? 'Invalid' : dateObj.toISOString()} />
      </div>
    </div>
  );
}

export function CodeFormatterMinifier() {
  const [mode, setMode] = useState<'minify' | 'pretty'>('pretty');
  const [code, setCode] = useState('<div class="card"><h2>ClearKit</h2><p>Fast daily tools</p></div>');

  const output = useMemo(() => {
    if (mode === 'minify') {
      return code.replace(/\s+/g, ' ').replace(/>\s+</g, '><').trim();
    }
    return code
      .replace(/>\s*</g, '>\n<')
      .replace(/;\s*/g, ';\n')
      .replace(/\{\s*/g, ' {\n  ')
      .replace(/\}\s*/g, '\n}\n')
      .trim();
  }, [code, mode]);

  return (
    <div className="space-y-4">
      <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200">
        <button type="button" onClick={() => setMode('pretty')} className={`px-3.5 py-2 text-xs font-semibold rounded-lg ${mode === 'pretty' ? 'bg-white shadow-xs' : 'text-slate-600'}`}>Format / Beautify</button>
        <button type="button" onClick={() => setMode('minify')} className={`px-3.5 py-2 text-xs font-semibold rounded-lg ${mode === 'minify' ? 'bg-white shadow-xs' : 'text-slate-600'}`}>Minify HTML / CSS</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <textarea rows={7} value={code} onChange={(e) => setCode(e.target.value)} className="w-full p-3 text-xs font-mono rounded-xl border border-slate-300" />
        <textarea rows={7} readOnly value={output} className="w-full p-3 text-xs font-mono rounded-xl border border-slate-200 bg-slate-50" />
      </div>
      <div className="flex justify-end"><CopyButton text={output} label="Copy Code" /></div>
    </div>
  );
}

export function CronExpressionExplainer() {
  const [expr, setExpr] = useState('0 9 * * 1-5');

  const explanation = useMemo(() => {
    const parts = expr.trim().split(/\s+/);
    if (parts.length !== 5) return 'Standard cron requires 5 space-separated fields: minute hour day month weekday.';
    const [min, hr, dom, mon, dow] = parts;
    const minStr = min === '*' ? 'every minute' : `at minute ${min}`;
    const hrStr = hr === '*' ? 'of every hour' : `at hour ${hr}`;
    const domStr = dom === '*' ? 'every day' : `on day ${dom} of the month`;
    const monStr = mon === '*' ? 'every month' : `in month ${mon}`;
    const dowStr = dow === '*' ? '' : dow === '1-5' ? ' (Monday through Friday)' : ` (weekday ${dow})`;
    return `Runs ${minStr} ${hrStr}, ${domStr}, ${monStr}${dowStr}.`;
  }, [expr]);

  return (
    <div className="space-y-4">
      <input type="text" value={expr} onChange={(e) => setExpr(e.target.value)} className="w-full px-3.5 py-2.5 text-base font-mono rounded-xl border border-slate-300" />
      <div className="flex flex-wrap gap-2 text-xs">
        {[
          { label: 'Every 15 Mins', v: '*/15 * * * *' },
          { label: 'Weekdays 9 AM', v: '0 9 * * 1-5' },
          { label: 'Daily Midnight', v: '0 0 * * *' },
        ].map((p) => (
          <button key={p.v} type="button" onClick={() => setExpr(p.v)} className="px-3 py-1.5 rounded-lg border border-slate-200 hover:border-blue-400">
            {p.label}
          </button>
        ))}
      </div>
      <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/50 text-sm font-medium text-slate-900">
        {explanation}
      </div>
    </div>
  );
}

function intToIp(num: number): string {
  return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join('.');
}

export function SubnetCidrCalculator() {
  const [ip, setIp] = useState('192.168.1.10');
  const [cidr, setCidr] = useState(24);

  const info = useMemo(() => {
    const octets = ip.trim().split('.').map(Number);
    if (octets.length !== 4 || octets.some((o) => Number.isNaN(o) || o < 0 || o > 255)) return null;
    const ipInt = ((octets[0] << 24) | (octets[1] << 16) | (octets[2] << 8) | octets[3]) >>> 0;
    const mask = cidr === 0 ? 0 : (0xffffffff << (32 - cidr)) >>> 0;
    const network = (ipInt & mask) >>> 0;
    const broadcast = (network | (~mask >>> 0)) >>> 0;
    const total = Math.pow(2, 32 - cidr);
    const usable = cidr >= 31 ? total : Math.max(0, total - 2);
    return {
      network: intToIp(network),
      broadcast: intToIp(broadcast),
      mask: intToIp(mask),
      usable,
      range: cidr >= 31 ? `${intToIp(network)} – ${intToIp(broadcast)}` : `${intToIp(network + 1)} – ${intToIp(broadcast - 1)}`,
    };
  }, [ip, cidr]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="sc-ip" className="block text-xs font-medium text-slate-600 mb-1.5">IPv4 Address</label>
          <input id="sc-ip" type="text" value={ip} onChange={(e) => setIp(e.target.value)} className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="sc-c" className="block text-xs font-medium text-slate-600 mb-1.5">CIDR Prefix (/0 to /32)</label>
          <NumericInput id="sc-c" min={0} max={32} value={cidr} onChange={(e) => setCidr(Math.min(32, Math.max(0, Number(e.target.value) || 0)))} className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
      </div>

      {info && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <StatTile label="Network Address" value={info.network} emphasis />
          <StatTile label="Subnet Mask" value={info.mask} />
          <StatTile label="Broadcast Address" value={info.broadcast} />
          <StatTile label="Usable Hosts" value={info.usable.toLocaleString()} subtext={info.range} />
        </div>
      )}
    </div>
  );
}
