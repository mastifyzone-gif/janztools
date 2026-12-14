import { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { Download, Pause, Play, RotateCcw } from 'lucide-react';
import { StatTile, formatUSD } from '../components/ToolControls';
import { NumericInput } from '../components/NumericInput';

export function PomodoroTimerTool() {
  const [minutes, setMinutes] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const setPreset = (mins: number) => {
    setRunning(false);
    setMinutes(mins);
    setSecondsLeft(mins * 60);
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="space-y-6 text-center">
      <div className="flex flex-wrap justify-center gap-2">
        {[
          { label: 'Focus (25m)', m: 25 },
          { label: 'Short Break (5m)', m: 5 },
          { label: 'Long Break (15m)', m: 15 },
          { label: 'Deep Work (50m)', m: 50 },
        ].map((p) => (
          <button key={p.m} type="button" onClick={() => setPreset(p.m)} className={`px-3.5 py-2 text-xs font-semibold rounded-lg border ${minutes === p.m ? 'bg-blue-700 text-white border-blue-700' : 'bg-white border-slate-200 text-slate-700'}`}>
            {p.label}
          </button>
        ))}
      </div>

      <div className="py-8 rounded-2xl bg-slate-900 text-white font-mono text-6xl sm:text-7xl font-bold tabular-nums tracking-tight">
        {mm}:{ss}
      </div>

      <div className="flex justify-center gap-3">
        <button type="button" onClick={() => setRunning((r) => !r)} className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl bg-blue-700 text-white hover:bg-blue-800">
          {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          <span>{running ? 'Pause' : 'Start Timer'}</span>
        </button>
        <button type="button" onClick={() => setPreset(minutes)} className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold rounded-xl border border-slate-200 hover:bg-slate-50">
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
      </div>
    </div>
  );
}

export function CountdownTimerTool() {
  const nextYear = new Date().getFullYear() + 1;
  const [targetDate, setTargetDate] = useState(`${nextYear}-01-01`);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const diffMs = Math.max(0, new Date(`${targetDate}T00:00:00`).getTime() - now);
  const days = Math.floor(diffMs / 86400000);
  const hours = Math.floor((diffMs % 86400000) / 3600000);
  const mins = Math.floor((diffMs % 3600000) / 60000);
  const secs = Math.floor((diffMs % 60000) / 1000);

  return (
    <div className="space-y-6">
      <div className="max-w-xs">
        <label htmlFor="cd-dt" className="block text-xs font-medium text-slate-600 mb-1.5">Target Event Date</label>
        <input id="cd-dt" type="date" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatTile label="Days" value={String(days)} emphasis />
        <StatTile label="Hours" value={String(hours)} />
        <StatTile label="Minutes" value={String(mins)} />
        <StatTile label="Seconds" value={String(secs)} />
      </div>
    </div>
  );
}

export function UnitPriceComparator() {
  const [priceA, setPriceA] = useState(4.99);
  const [sizeA, setSizeA] = useState(16);
  const [priceB, setPriceB] = useState(7.49);
  const [sizeB, setSizeB] = useState(32);

  const unitA = sizeA > 0 ? priceA / sizeA : 0;
  const unitB = sizeB > 0 ? priceB / sizeB : 0;
  const winner = unitA < unitB ? 'Option A is Cheaper' : unitB < unitA ? 'Option B is Cheaper' : 'Exact Same Unit Price';
  const savingsPct = Math.max(unitA, unitB) > 0 ? (Math.abs(unitA - unitB) / Math.max(unitA, unitB)) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-3">
          <div className="text-xs font-semibold text-slate-800">Option A (Smaller Pack)</div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] text-slate-500 mb-1">Price ($)</label>
              <NumericInput min={0} step={0.1} value={priceA} onChange={(e) => setPriceA(Number(e.target.value) || 0)} className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300" />
            </div>
            <div>
              <label className="block text-[11px] text-slate-500 mb-1">Units (oz/g/count)</label>
              <NumericInput min={0.1} value={sizeA} onChange={(e) => setSizeA(Number(e.target.value) || 1)} className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300" />
            </div>
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-3">
          <div className="text-xs font-semibold text-slate-800">Option B (Bulk Pack)</div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] text-slate-500 mb-1">Price ($)</label>
              <NumericInput min={0} step={0.1} value={priceB} onChange={(e) => setPriceB(Number(e.target.value) || 0)} className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300" />
            </div>
            <div>
              <label className="block text-[11px] text-slate-500 mb-1">Units (oz/g/count)</label>
              <NumericInput min={0.1} value={sizeB} onChange={(e) => setSizeB(Number(e.target.value) || 1)} className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatTile label="Best Deal" value={winner} subtext={`Saves ${savingsPct.toFixed(1)}% per unit`} emphasis />
        <StatTile label="Option A Cost / Unit" value={`$${unitA.toFixed(3)}`} />
        <StatTile label="Option B Cost / Unit" value={`$${unitB.toFixed(3)}`} />
      </div>
    </div>
  );
}

export function RandomPickerWheel() {
  const [entriesText, setEntriesText] = useState('Pizza\nTacos\nBurgers\nSushi\nPasta\nSalad');
  const [picked, setPicked] = useState<string>('Click Spin / Pick!');
  const [coin, setCoin] = useState('Heads');
  const [dice, setDice] = useState(6);

  const items = useMemo(
    () => entriesText.split(/\r?\n/).map((s) => s.trim()).filter(Boolean),
    [entriesText]
  );

  const spinPick = () => {
    if (items.length === 0) return;
    const idx = Math.floor(Math.random() * items.length);
    setPicked(items[idx]);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="rpw-list" className="block text-xs font-medium text-slate-600 mb-1.5">Names or Choices (one per line)</label>
          <textarea id="rpw-list" rows={6} value={entriesText} onChange={(e) => setEntriesText(e.target.value)} className="w-full p-3 text-sm rounded-xl border border-slate-300" />
        </div>
        <div className="flex flex-col justify-between p-5 rounded-xl border border-blue-200 bg-blue-50/60 text-center">
          <div className="text-xs font-semibold text-blue-700 uppercase tracking-wide">Selected Winner</div>
          <div className="py-4 font-display text-3xl font-bold text-slate-900">{picked}</div>
          <button type="button" onClick={spinPick} className="w-full py-2.5 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800">
            Pick Random Winner ({items.length} entries)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="p-4 rounded-xl border border-slate-200 bg-white flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500">Coin Flip</div>
            <div className="text-xl font-bold text-slate-900">{coin}</div>
          </div>
          <button type="button" onClick={() => setCoin(Math.random() < 0.5 ? 'Heads' : 'Tails')} className="px-4 py-2 text-xs font-semibold rounded-lg border border-slate-200 hover:bg-slate-50">
            Flip Coin
          </button>
        </div>
        <div className="p-4 rounded-xl border border-slate-200 bg-white flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500">6-Sided Die</div>
            <div className="text-xl font-bold font-mono text-slate-900">Rolled: {dice}</div>
          </div>
          <button type="button" onClick={() => setDice(Math.floor(Math.random() * 6) + 1)} className="px-4 py-2 text-xs font-semibold rounded-lg border border-slate-200 hover:bg-slate-50">
            Roll Die
          </button>
        </div>
      </div>
    </div>
  );
}

export function ElectricityCostCalculator() {
  const [watts, setWatts] = useState(1200);
  const [hoursPerDay, setHoursPerDay] = useState(6);
  const [centsPerKwh, setCentsPerKwh] = useState(16.5);

  const kwhPerDay = (watts * hoursPerDay) / 1000;
  const dailyCost = (kwhPerDay * centsPerKwh) / 100;
  const monthlyCost = dailyCost * 30;
  const yearlyCost = dailyCost * 365;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="ec-w" className="block text-xs font-medium text-slate-600 mb-1.5">Appliance Power (Watts)</label>
          <NumericInput id="ec-w" min={1} value={watts} onChange={(e) => setWatts(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="ec-h" className="block text-xs font-medium text-slate-600 mb-1.5">Usage Hours / Day</label>
          <NumericInput id="ec-h" min={0} max={24} step={0.5} value={hoursPerDay} onChange={(e) => setHoursPerDay(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="ec-c" className="block text-xs font-medium text-slate-600 mb-1.5">Utility Rate (¢ / kWh)</label>
          <NumericInput id="ec-c" min={1} step={0.5} value={centsPerKwh} onChange={(e) => setCentsPerKwh(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatTile label="Monthly Cost (30 days)" value={formatUSD(monthlyCost)} emphasis />
        <StatTile label="Daily Cost" value={formatUSD(dailyCost)} subtext={`${kwhPerDay.toFixed(2)} kWh/day`} />
        <StatTile label="Annual Cost" value={formatUSD(yearlyCost)} />
      </div>
    </div>
  );
}

export function WifiQrGenerator() {
  const [ssid, setSsid] = useState('HomeGuestWiFi');
  const [password, setPassword] = useState('Welcome2026!');
  const [security, setSecurity] = useState<'WPA' | 'WEP' | 'nopass'>('WPA');
  const [qrUrl, setQrUrl] = useState('');

  useEffect(() => {
    const payload =
      security === 'nopass'
        ? `WIFI:T:nopass;S:${ssid};;`
        : `WIFI:T:${security};S:${ssid};P:${password};;`;
    QRCode.toDataURL(payload, { width: 260, margin: 2 })
      .then(setQrUrl)
      .catch(() => setQrUrl(''));
  }, [ssid, password, security]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
      <div className="space-y-4">
        <div>
          <label htmlFor="wq-s" className="block text-xs font-medium text-slate-600 mb-1">Network Name (SSID)</label>
          <input id="wq-s" type="text" value={ssid} onChange={(e) => setSsid(e.target.value)} className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="wq-t" className="block text-xs font-medium text-slate-600 mb-1">Security Type</label>
          <select id="wq-t" value={security} onChange={(e) => setSecurity(e.target.value as 'WPA' | 'WEP' | 'nopass')} className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white">
            <option value="WPA">WPA / WPA2 / WPA3</option>
            <option value="WEP">WEP</option>
            <option value="nopass">Open (No Password)</option>
          </select>
        </div>
        {security !== 'nopass' && (
          <div>
            <label htmlFor="wq-p" className="block text-xs font-medium text-slate-600 mb-1">Wi-Fi Password</label>
            <input id="wq-p" type="text" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3.5 py-2 text-sm font-mono rounded-lg border border-slate-300" />
          </div>
        )}
      </div>

      <div className="flex flex-col items-center p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
        {qrUrl && <img src={qrUrl} alt="Wi-Fi QR Code" width={192} height={192} className="w-48 h-48 rounded-lg bg-white p-2 border border-slate-200" />}
        {qrUrl && (
          <a href={qrUrl} download={`wifi-${ssid || 'qr'}.png`} className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800">
            <Download className="w-3.5 h-3.5" /> Download Wi-Fi QR PNG
          </a>
        )}
      </div>
    </div>
  );
}
