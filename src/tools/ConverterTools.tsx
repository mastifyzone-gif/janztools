import { useEffect, useMemo, useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { CopyButton, StatTile } from '../components/ToolControls';

type CategoryKey = 'length' | 'weight' | 'temperature' | 'volume' | 'speed' | 'area';

interface UnitDef {
  id: string;
  label: string;
  toBase: (v: number) => number;
  fromBase: (v: number) => number;
}

const UNIT_GROUPS: Record<CategoryKey, { title: string; units: UnitDef[] }> = {
  length: {
    title: 'Length',
    units: [
      { id: 'in', label: 'Inches (in)', toBase: (v) => v * 0.0254, fromBase: (v) => v / 0.0254 },
      { id: 'ft', label: 'Feet (ft)', toBase: (v) => v * 0.3048, fromBase: (v) => v / 0.3048 },
      { id: 'yd', label: 'Yards (yd)', toBase: (v) => v * 0.9144, fromBase: (v) => v / 0.9144 },
      { id: 'mi', label: 'Miles (mi)', toBase: (v) => v * 1609.344, fromBase: (v) => v / 1609.344 },
      { id: 'mm', label: 'Millimeters (mm)', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
      { id: 'cm', label: 'Centimeters (cm)', toBase: (v) => v / 100, fromBase: (v) => v * 100 },
      { id: 'm', label: 'Meters (m)', toBase: (v) => v, fromBase: (v) => v },
      { id: 'km', label: 'Kilometers (km)', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
    ],
  },
  weight: {
    title: 'Weight / Mass',
    units: [
      { id: 'oz', label: 'Ounces (oz)', toBase: (v) => v * 0.028349523125, fromBase: (v) => v / 0.028349523125 },
      { id: 'lb', label: 'Pounds (lb)', toBase: (v) => v * 0.45359237, fromBase: (v) => v / 0.45359237 },
      { id: 'st', label: 'Stone (st)', toBase: (v) => v * 6.35029318, fromBase: (v) => v / 6.35029318 },
      { id: 'g', label: 'Grams (g)', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
      { id: 'kg', label: 'Kilograms (kg)', toBase: (v) => v, fromBase: (v) => v },
      { id: 'ton', label: 'US Short Tons', toBase: (v) => v * 907.18474, fromBase: (v) => v / 907.18474 },
    ],
  },
  temperature: {
    title: 'Temperature',
    units: [
      { id: 'F', label: 'Fahrenheit (°F)', toBase: (v) => ((v - 32) * 5) / 9, fromBase: (v) => (v * 9) / 5 + 32 },
      { id: 'C', label: 'Celsius (°C)', toBase: (v) => v, fromBase: (v) => v },
      { id: 'K', label: 'Kelvin (K)', toBase: (v) => v - 273.15, fromBase: (v) => v + 273.15 },
    ],
  },
  volume: {
    title: 'US Liquid Volume',
    units: [
      { id: 'floz', label: 'US Fluid Ounces (fl oz)', toBase: (v) => v * 0.0295735295625, fromBase: (v) => v / 0.0295735295625 },
      { id: 'cup', label: 'US Cups', toBase: (v) => v * 0.2365882365, fromBase: (v) => v / 0.2365882365 },
      { id: 'pt', label: 'US Pints (pt)', toBase: (v) => v * 0.473176473, fromBase: (v) => v / 0.473176473 },
      { id: 'qt', label: 'US Quarts (qt)', toBase: (v) => v * 0.946352946, fromBase: (v) => v / 0.946352946 },
      { id: 'gal', label: 'US Gallons (gal)', toBase: (v) => v * 3.785411784, fromBase: (v) => v / 3.785411784 },
      { id: 'ml', label: 'Milliliters (mL)', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
      { id: 'l', label: 'Liters (L)', toBase: (v) => v, fromBase: (v) => v },
    ],
  },
  speed: {
    title: 'Speed',
    units: [
      { id: 'mph', label: 'Miles per hour (mph)', toBase: (v) => v * 0.44704, fromBase: (v) => v / 0.44704 },
      { id: 'kmh', label: 'Kilometers/hr (km/h)', toBase: (v) => v / 3.6, fromBase: (v) => v * 3.6 },
      { id: 'ms', label: 'Meters/sec (m/s)', toBase: (v) => v, fromBase: (v) => v },
      { id: 'kn', label: 'Knots (kn)', toBase: (v) => v * 0.514444, fromBase: (v) => v / 0.514444 },
    ],
  },
  area: {
    title: 'Area',
    units: [
      { id: 'sqft', label: 'Square Feet (sq ft)', toBase: (v) => v * 0.09290304, fromBase: (v) => v / 0.09290304 },
      { id: 'acre', label: 'Acres', toBase: (v) => v * 4046.8564224, fromBase: (v) => v / 4046.8564224 },
      { id: 'sqmi', label: 'Square Miles (sq mi)', toBase: (v) => v * 2589988.110336, fromBase: (v) => v / 2589988.110336 },
      { id: 'sqm', label: 'Square Meters (m²)', toBase: (v) => v, fromBase: (v) => v },
      { id: 'ha', label: 'Hectares (ha)', toBase: (v) => v * 10000, fromBase: (v) => v / 10000 },
    ],
  },
};

export function UnitConverter() {
  const [group, setGroup] = useState<CategoryKey>('length');
  const [value, setValue] = useState(10);
  const [fromId, setFromId] = useState('mi');
  const [toId, setToId] = useState('km');

  const handleGroupChange = (next: CategoryKey) => {
    setGroup(next);
    const units = UNIT_GROUPS[next].units;
    setFromId(units[0].id);
    setToId(units[units.length - 1].id);
  };

  const units = UNIT_GROUPS[group].units;
  const fromUnit = units.find((u) => u.id === fromId) || units[0];
  const toUnit = units.find((u) => u.id === toId) || units[1] || units[0];

  const baseVal = fromUnit.toBase(value);
  const converted = toUnit.fromBase(baseVal);
  const formatNum = (n: number) => {
    if (!Number.isFinite(n)) return '0';
    return Number(n.toPrecision(7)).toLocaleString('en-US', { maximumFractionDigits: 6 });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200">
        {(Object.keys(UNIT_GROUPS) as CategoryKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => handleGroupChange(key)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap min-h-[38px] ${
              group === key ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {UNIT_GROUPS[key].title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-end">
        <div className="space-y-2">
          <label htmlFor="uc-from-val" className="block text-xs font-medium text-slate-700">
            From
          </label>
          <input
            id="uc-from-val"
            type="number"
            value={value}
            onChange={(e) => setValue(Number(e.target.value) || 0)}
            className="w-full px-3.5 py-2.5 text-base font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <select
            aria-label="From unit"
            value={fromUnit.id}
            onChange={(e) => setFromId(e.target.value)}
            className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            {units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          aria-label="Swap units"
          onClick={() => {
            setFromId(toUnit.id);
            setToId(fromUnit.id);
          }}
          className="self-center md:mb-1 p-3 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
        >
          <ArrowLeftRight className="w-4 h-4" />
        </button>

        <div className="space-y-2">
          <span className="block text-xs font-medium text-slate-700">To Result</span>
          <div className="w-full px-3.5 py-2.5 text-base font-bold font-mono tabular-nums rounded-lg border border-blue-200 bg-blue-50/50 text-blue-800">
            {formatNum(converted)}
          </div>
          <select
            aria-label="To unit"
            value={toUnit.id}
            onChange={(e) => setToId(e.target.value)}
            className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            {units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 bg-white">
        <div className="text-sm font-mono tabular-nums text-slate-800">
          {formatNum(value)} {fromUnit.id} = <strong className="text-blue-700">{formatNum(converted)} {toUnit.id}</strong>
        </div>
        <CopyButton text={`${formatNum(value)} ${fromUnit.id} = ${formatNum(converted)} ${toUnit.id}`} label="Copy Conversion" />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
          All {UNIT_GROUPS[group].title} Equivalents for {formatNum(value)} {fromUnit.id}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:gap-px bg-slate-100">
          {units.map((u) => (
            <div key={u.id} className="bg-white px-4 py-2.5 flex items-center justify-between text-xs">
              <span className="text-slate-600">{u.label}</span>
              <span className="font-mono tabular-nums font-semibold text-slate-900">{formatNum(u.fromBase(baseVal))}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AgeCalculator() {
  const todayStr = new Date().toISOString().split('T')[0];
  const [birthDate, setBirthDate] = useState('1995-07-04');
  const [targetDate, setTargetDate] = useState(todayStr);

  const age = useMemo(() => {
    const b = new Date(`${birthDate}T00:00:00Z`);
    const t = new Date(`${targetDate}T00:00:00Z`);
    if (Number.isNaN(b.getTime()) || Number.isNaN(t.getTime()) || b > t) {
      return null;
    }

    let years = t.getUTCFullYear() - b.getUTCFullYear();
    let months = t.getUTCMonth() - b.getUTCMonth();
    let days = t.getUTCDate() - b.getUTCDate();

    if (days < 0) {
      const prevMonthDays = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), 0)).getUTCDate();
      days += prevMonthDays;
      months -= 1;
    }
    if (months < 0) {
      months += 12;
      years -= 1;
    }

    const totalDays = Math.floor((t.getTime() - b.getTime()) / 86400000);
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;

    // Next birthday from target date
    let nextBday = new Date(Date.UTC(t.getUTCFullYear(), b.getUTCMonth(), b.getUTCDate()));
    if (nextBday <= t) {
      nextBday = new Date(Date.UTC(t.getUTCFullYear() + 1, b.getUTCMonth(), b.getUTCDate()));
    }
    const daysToNext = Math.ceil((nextBday.getTime() - t.getTime()) / 86400000);
    const bornDay = b.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' });

    return { years, months, days, totalDays, totalWeeks, totalMonths, daysToNext, bornDay };
  }, [birthDate, targetDate]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="age-dob" className="block text-xs font-medium text-slate-700 mb-1.5">
            Date of Birth
          </label>
          <input
            id="age-dob"
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label htmlFor="age-asof" className="block text-xs font-medium text-slate-700 mb-1.5">
            Calculate Age As Of
          </label>
          <input
            id="age-asof"
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
      </div>

      {!age ? (
        <div className="p-4 rounded-xl border border-amber-200 bg-amber-50 text-xs text-amber-800">
          Please ensure your Date of Birth is earlier than the target date.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <StatTile
              label="Exact Chronological Age"
              value={`${age.years} yrs, ${age.months} mo, ${age.days} d`}
              subtext={`Born on a ${age.bornDay}`}
              emphasis
            />
            <StatTile
              label="Total Days Lived"
              value={age.totalDays.toLocaleString('en-US')}
              subtext={`${age.totalWeeks.toLocaleString('en-US')} weeks`}
            />
            <StatTile
              label="Next Birthday Countdown"
              value={`${age.daysToNext} days`}
              subtext={`Total months lived: ${age.totalMonths.toLocaleString('en-US')}`}
            />
          </div>
          <div className="flex justify-end">
            <CopyButton
              text={`Age: ${age.years} years, ${age.months} months, ${age.days} days (${age.totalDays.toLocaleString('en-US')} total days)`}
              label="Copy Age Breakdown"
            />
          </div>
        </>
      )}
    </div>
  );
}

const US_ZONES = [
  { id: 'America/New_York', label: 'Eastern Time (ET)', city: 'New York / Miami / Atlanta' },
  { id: 'America/Chicago', label: 'Central Time (CT)', city: 'Chicago / Dallas / Austin' },
  { id: 'America/Denver', label: 'Mountain Time (MT)', city: 'Denver / Salt Lake City' },
  { id: 'America/Phoenix', label: 'Arizona (MST · No DST)', city: 'Phoenix / Tucson' },
  { id: 'America/Los_Angeles', label: 'Pacific Time (PT)', city: 'Los Angeles / Seattle / SF' },
  { id: 'America/Anchorage', label: 'Alaska Time (AKT)', city: 'Anchorage' },
  { id: 'Pacific/Honolulu', label: 'Hawaii Time (HST)', city: 'Honolulu' },
  { id: 'UTC', label: 'UTC / GMT', city: 'Coordinated Universal Time' },
];

export function TimeZoneConverter() {
  const [liveMode, setLiveMode] = useState(true);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [customHour, setCustomHour] = useState(12);
  const [customMinute, setCustomMinute] = useState(0);
  const [sourceZone, setSourceZone] = useState('America/New_York');

  useEffect(() => {
    if (!liveMode) return;
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [liveMode]);

  const referenceDate = useMemo(() => {
    if (liveMode) return new Date(nowMs);
    // Compute date corresponding to customHour:customMinute in sourceZone today
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: sourceZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(now);
    const get = (type: string) => parts.find((p) => p.type === type)?.value || '01';
    const targetUtcGuess = new Date(
      Date.UTC(Number(get('year')), Number(get('month')) - 1, Number(get('day')), customHour, customMinute)
    );
    // Find offset of sourceZone at that timestamp
    const inSource = new Date(targetUtcGuess.toLocaleString('en-US', { timeZone: sourceZone }));
    const inUtc = new Date(targetUtcGuess.toLocaleString('en-US', { timeZone: 'UTC' }));
    const diff = inUtc.getTime() - inSource.getTime();
    return new Date(targetUtcGuess.getTime() + diff);
  }, [liveMode, nowMs, customHour, customMinute, sourceZone]);

  const rows = US_ZONES.map((z) => {
    const timeStr = new Intl.DateTimeFormat('en-US', {
      timeZone: z.id,
      hour: 'numeric',
      minute: '2-digit',
      second: liveMode ? '2-digit' : undefined,
      hour12: true,
    }).format(referenceDate);
    const dateStr = new Intl.DateTimeFormat('en-US', {
      timeZone: z.id,
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      timeZoneName: 'short',
    }).format(referenceDate);
    return { ...z, timeStr, dateStr };
  });

  const summaryText = rows.slice(0, 5).map((r) => `${r.label.split(' ')[0]}: ${r.timeStr}`).join(' | ');

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200">
          <button
            type="button"
            onClick={() => setLiveMode(true)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors ${
              liveMode ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Live US Clocks
          </button>
          <button
            type="button"
            onClick={() => setLiveMode(false)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors ${
              !liveMode ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Pick Meeting Time
          </button>
        </div>
        <CopyButton text={summaryText} label="Copy US Times" />
      </div>

      {!liveMode && (
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label htmlFor="tz-src" className="block text-xs font-medium text-slate-700 mb-1">
              Reference Zone
            </label>
            <select
              id="tz-src"
              value={sourceZone}
              onChange={(e) => setSourceZone(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            >
              {US_ZONES.map((z) => (
                <option key={z.id} value={z.id}>
                  {z.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="tz-hr" className="block text-xs font-medium text-slate-700 mb-1">
              Hour (24h)
            </label>
            <input
              id="tz-hr"
              type="number"
              min={0}
              max={23}
              value={customHour}
              onChange={(e) => setCustomHour(Math.min(23, Math.max(0, Number(e.target.value) || 0)))}
              className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white"
            />
          </div>
          <div>
            <label htmlFor="tz-min" className="block text-xs font-medium text-slate-700 mb-1">
              Minute
            </label>
            <input
              id="tz-min"
              type="number"
              min={0}
              max={59}
              step={15}
              value={customMinute}
              onChange={(e) => setCustomMinute(Math.min(59, Math.max(0, Number(e.target.value) || 0)))}
              className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white"
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {rows.map((r) => (
          <div
            key={r.id}
            className="p-4 rounded-xl border border-slate-200 bg-white flex items-center justify-between gap-4"
          >
            <div className="min-w-0">
              <div className="text-sm font-semibold text-slate-900 truncate">{r.label}</div>
              <div className="text-xs text-slate-500 truncate">{r.city}</div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-lg font-bold font-mono tabular-nums text-blue-700">{r.timeStr}</div>
              <div className="text-xs text-slate-500 tabular-nums">{r.dateStr}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DateDifferenceCalculator() {
  const todayIso = new Date().toISOString().split('T')[0];
  const plus30Iso = new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0];
  const [mode, setMode] = useState<'between' | 'offset'>('between');
  const [startDate, setStartDate] = useState(todayIso);
  const [endDate, setEndDate] = useState(plus30Iso);
  const [includeEnd, setIncludeEnd] = useState(false);

  const [baseDate, setBaseDate] = useState(todayIso);
  const [offsetDays, setOffsetDays] = useState(45);
  const [direction, setDirection] = useState<'add' | 'sub'>('add');

  const diffResult = useMemo(() => {
    const s = new Date(`${startDate}T00:00:00Z`);
    const e = new Date(`${endDate}T00:00:00Z`);
    if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) return null;

    const min = s <= e ? s : e;
    const max = s <= e ? e : s;
    const rawDays = Math.round((max.getTime() - min.getTime()) / 86400000);
    const totalDays = rawDays + (includeEnd ? 1 : 0);

    let businessDays = 0;
    let weekendDays = 0;
    const loopEnd = includeEnd ? rawDays : Math.max(0, rawDays - 1);
    for (let i = 0; i <= loopEnd && rawDays + (includeEnd ? 1 : 0) > 0; i++) {
      const cur = new Date(min.getTime() + i * 86400000);
      const day = cur.getUTCDay();
      if (day === 0 || day === 6) weekendDays++;
      else businessDays++;
    }

    const weeks = Math.floor(totalDays / 7);
    const remDays = totalDays % 7;

    return { totalDays, businessDays, weekendDays, weeks, remDays };
  }, [startDate, endDate, includeEnd]);

  const offsetResult = useMemo(() => {
    const b = new Date(`${baseDate}T00:00:00Z`);
    if (Number.isNaN(b.getTime())) return null;
    const delta = (direction === 'add' ? 1 : -1) * Math.max(0, offsetDays);
    const res = new Date(b.getTime() + delta * 86400000);
    return res.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC',
    });
  }, [baseDate, offsetDays, direction]);

  return (
    <div className="space-y-5">
      <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200">
        <button
          type="button"
          onClick={() => setMode('between')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors ${
            mode === 'between' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Days Between Two Dates
        </button>
        <button
          type="button"
          onClick={() => setMode('offset')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors ${
            mode === 'offset' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Add / Subtract Days
        </button>
      </div>

      {mode === 'between' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="dd-start" className="block text-xs font-medium text-slate-700 mb-1.5">
                Start Date
              </label>
              <input
                id="dd-start"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300 bg-white"
              />
            </div>
            <div>
              <label htmlFor="dd-end" className="block text-xs font-medium text-slate-700 mb-1.5">
                End Date
              </label>
              <input
                id="dd-end"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300 bg-white"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={includeEnd}
              onChange={(e) => setIncludeEnd(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-blue-700"
            />
            <span>Include end date (+1 day)</span>
          </label>

          {diffResult && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <StatTile
                label="Total Calendar Days"
                value={diffResult.totalDays.toLocaleString('en-US')}
                subtext={`${diffResult.weeks} weeks, ${diffResult.remDays} days`}
                emphasis
              />
              <StatTile
                label="US Business Days (Mon–Fri)"
                value={diffResult.businessDays.toLocaleString('en-US')}
                subtext={`${diffResult.weekendDays} weekend days`}
              />
              <StatTile
                label="Total Hours"
                value={(diffResult.totalDays * 24).toLocaleString('en-US')}
                subtext={`${(diffResult.totalDays * 1440).toLocaleString('en-US')} minutes`}
              />
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="dd-base" className="block text-xs font-medium text-slate-700 mb-1.5">
                Starting Date
              </label>
              <input
                id="dd-base"
                type="date"
                value={baseDate}
                onChange={(e) => setBaseDate(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300 bg-white"
              />
            </div>
            <div>
              <label htmlFor="dd-dir" className="block text-xs font-medium text-slate-700 mb-1.5">
                Operation
              </label>
              <select
                id="dd-dir"
                value={direction}
                onChange={(e) => setDirection(e.target.value as 'add' | 'sub')}
                className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white"
              >
                <option value="add">Add (+)</option>
                <option value="sub">Subtract (−)</option>
              </select>
            </div>
            <div>
              <label htmlFor="dd-off" className="block text-xs font-medium text-slate-700 mb-1.5">
                Number of Days
              </label>
              <input
                id="dd-off"
                type="number"
                min={0}
                max={36500}
                value={offsetDays}
                onChange={(e) => setOffsetDays(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white"
              />
            </div>
          </div>

          {offsetResult && (
            <div className="p-5 rounded-xl border border-blue-200 bg-blue-50/50 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-medium text-slate-600">Resulting Calendar Date</div>
                <div className="mt-1 text-xl sm:text-2xl font-bold text-blue-800">{offsetResult}</div>
              </div>
              <CopyButton text={offsetResult} label="Copy Date" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

