import { useEffect, useMemo, useState } from 'react';
import { CopyButton, StatTile } from '../components/ToolControls';

export function CalorieTdeeCalculator() {
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState(29);
  const [weightLbs, setWeightLbs] = useState(170);
  const [heightIn, setHeightIn] = useState(70);
  const [activity, setActivity] = useState(1.55);

  const calc = useMemo(() => {
    const kg = weightLbs * 0.453592;
    const cm = heightIn * 2.54;
    const bmr = 10 * kg + 6.25 * cm - 5 * age + (sex === 'male' ? 5 : -161);
    const tdee = bmr * activity;
    return {
      bmr: Math.round(bmr),
      maintain: Math.round(tdee),
      loss: Math.round(tdee - 500),
      gain: Math.round(tdee + 350),
    };
  }, [sex, age, weightLbs, heightIn, activity]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
        <div>
          <label htmlFor="ct-s" className="block text-xs font-medium text-slate-600 mb-1">Sex</label>
          <select id="ct-s" value={sex} onChange={(e) => setSex(e.target.value as 'male' | 'female')} className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white">
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
        <div>
          <label htmlFor="ct-a" className="block text-xs font-medium text-slate-600 mb-1">Age</label>
          <input id="ct-a" type="number" min={12} max={100} value={age} onChange={(e) => setAge(Number(e.target.value) || 25)} className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="ct-w" className="block text-xs font-medium text-slate-600 mb-1">Weight (lbs)</label>
          <input id="ct-w" type="number" min={40} value={weightLbs} onChange={(e) => setWeightLbs(Number(e.target.value) || 150)} className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="ct-h" className="block text-xs font-medium text-slate-600 mb-1">Height (inches)</label>
          <input id="ct-h" type="number" min={36} value={heightIn} onChange={(e) => setHeightIn(Number(e.target.value) || 65)} className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="ct-act" className="block text-xs font-medium text-slate-600 mb-1">Activity</label>
          <select id="ct-act" value={activity} onChange={(e) => setActivity(Number(e.target.value))} className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white">
            <option value={1.2}>Sedentary</option>
            <option value={1.375}>Light (1–3d/wk)</option>
            <option value={1.55}>Moderate (3–5d/wk)</option>
            <option value={1.725}>Active (6–7d/wk)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <StatTile label="Maintenance (TDEE)" value={`${calc.maintain.toLocaleString()} kcal`} emphasis />
        <StatTile label="Weight Loss (-1 lb/wk)" value={`${calc.loss.toLocaleString()} kcal`} />
        <StatTile label="Lean Gain (+0.7 lb/wk)" value={`${calc.gain.toLocaleString()} kcal`} />
        <StatTile label="Resting BMR" value={`${calc.bmr.toLocaleString()} kcal`} />
      </div>
    </div>
  );
}

export function MacroCalculator() {
  const [calories, setCalories] = useState(2200);
  const [preset, setPreset] = useState<'balanced' | 'high-protein' | 'low-carb'>('balanced');

  const ratios =
    preset === 'high-protein'
      ? { p: 0.4, c: 0.35, f: 0.25 }
      : preset === 'low-carb'
      ? { p: 0.35, c: 0.2, f: 0.45 }
      : { p: 0.3, c: 0.4, f: 0.3 };

  const proteinG = Math.round((calories * ratios.p) / 4);
  const carbsG = Math.round((calories * ratios.c) / 4);
  const fatG = Math.round((calories * ratios.f) / 9);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="mc-cal" className="block text-xs font-medium text-slate-600 mb-1.5">Daily Calorie Target</label>
          <input id="mc-cal" type="number" min={800} step={50} value={calories} onChange={(e) => setCalories(Number(e.target.value) || 1800)} className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="mc-pr" className="block text-xs font-medium text-slate-600 mb-1.5">Macro Split Preset</label>
          <select id="mc-pr" value={preset} onChange={(e) => setPreset(e.target.value as 'balanced' | 'high-protein' | 'low-carb')} className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white">
            <option value="balanced">Balanced (30% P / 40% C / 30% F)</option>
            <option value="high-protein">High Protein (40% P / 35% C / 25% F)</option>
            <option value="low-carb">Low Carb (35% P / 20% C / 45% F)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatTile label="Protein / Day" value={`${proteinG} g`} subtext={`${Math.round(ratios.p * 100)}% (${proteinG * 4} kcal)`} emphasis />
        <StatTile label="Carbohydrates / Day" value={`${carbsG} g`} subtext={`${Math.round(ratios.c * 100)}% (${carbsG * 4} kcal)`} />
        <StatTile label="Healthy Fats / Day" value={`${fatG} g`} subtext={`${Math.round(ratios.f * 100)}% (${fatG * 9} kcal)`} />
      </div>
    </div>
  );
}

export function BodyFatCalculator() {
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [heightIn, setHeightIn] = useState(70);
  const [waistIn, setWaistIn] = useState(34);
  const [neckIn, setNeckIn] = useState(15);
  const [hipIn, setHipIn] = useState(38);
  const [weightLbs, setWeightLbs] = useState(175);

  const bfPct = useMemo(() => {
    if (sex === 'male') {
      const diff = Math.max(1, waistIn - neckIn);
      return Math.max(2, Math.min(60, 86.01 * Math.log10(diff) - 70.041 * Math.log10(heightIn) + 36.76));
    }
    const sum = Math.max(1, waistIn + hipIn - neckIn);
    return Math.max(5, Math.min(65, 163.205 * Math.log10(sum) - 97.684 * Math.log10(heightIn) - 78.387));
  }, [sex, heightIn, waistIn, neckIn, hipIn]);

  const fatMass = (weightLbs * bfPct) / 100;
  const leanMass = weightLbs - fatMass;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="bf-s" className="block text-xs font-medium text-slate-600 mb-1">Sex</label>
          <select id="bf-s" value={sex} onChange={(e) => setSex(e.target.value as 'male' | 'female')} className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white">
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
        <div>
          <label htmlFor="bf-w" className="block text-xs font-medium text-slate-600 mb-1">Weight (lbs)</label>
          <input id="bf-w" type="number" min={50} value={weightLbs} onChange={(e) => setWeightLbs(Number(e.target.value) || 150)} className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="bf-h" className="block text-xs font-medium text-slate-600 mb-1">Height (in)</label>
          <input id="bf-h" type="number" min={36} value={heightIn} onChange={(e) => setHeightIn(Number(e.target.value) || 68)} className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="bf-wa" className="block text-xs font-medium text-slate-600 mb-1">Waist (in)</label>
          <input id="bf-wa" type="number" min={15} step={0.5} value={waistIn} onChange={(e) => setWaistIn(Number(e.target.value) || 32)} className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="bf-ne" className="block text-xs font-medium text-slate-600 mb-1">Neck (in)</label>
          <input id="bf-ne" type="number" min={8} step={0.5} value={neckIn} onChange={(e) => setNeckIn(Number(e.target.value) || 15)} className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
        {sex === 'female' && (
          <div>
            <label htmlFor="bf-hi" className="block text-xs font-medium text-slate-600 mb-1">Hips (in)</label>
            <input id="bf-hi" type="number" min={20} step={0.5} value={hipIn} onChange={(e) => setHipIn(Number(e.target.value) || 38)} className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-300" />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatTile label="US Navy Body Fat %" value={`${bfPct.toFixed(1)}%`} emphasis />
        <StatTile label="Lean Body Mass" value={`${leanMass.toFixed(1)} lbs`} />
        <StatTile label="Fat Mass" value={`${fatMass.toFixed(1)} lbs`} />
      </div>
    </div>
  );
}

export function PregnancyDueDateCalculator() {
  const defaultLmp = new Date(Date.now() - 60 * 86400000).toISOString().split('T')[0];
  const [lmp, setLmp] = useState(defaultLmp);
  const [cycleDays, setCycleDays] = useState(28);

  const calc = useMemo(() => {
    const start = new Date(`${lmp}T00:00:00`);
    const offsetDays = 280 + (cycleDays - 28);
    const due = new Date(start.getTime() + offsetDays * 86400000);
    const weeks = Math.max(0, Math.floor((Date.now() - start.getTime()) / (7 * 86400000)));
    const trimester = weeks < 13 ? 'First Trimester' : weeks < 27 ? 'Second Trimester' : 'Third Trimester';
    return {
      dueStr: due.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      weeks,
      trimester,
    };
  }, [lmp, cycleDays]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="pd-lmp" className="block text-xs font-medium text-slate-600 mb-1.5">First Day of Last Period (LMP)</label>
          <input id="pd-lmp" type="date" value={lmp} onChange={(e) => setLmp(e.target.value)} className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="pd-cyc" className="block text-xs font-medium text-slate-600 mb-1.5">Average Cycle Length (Days)</label>
          <input id="pd-cyc" type="number" min={20} max={45} value={cycleDays} onChange={(e) => setCycleDays(Number(e.target.value) || 28)} className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatTile label="Estimated Due Date" value={calc.dueStr} emphasis />
        <StatTile label="Current Progress" value={`Week ${calc.weeks}`} />
        <StatTile label="Stage" value={calc.trimester} />
      </div>
    </div>
  );
}

export function SleepCycleCalculator() {
  const [wakeTime, setWakeTime] = useState('07:00');

  const bedtimes = useMemo(() => {
    const [hh, mm] = wakeTime.split(':').map(Number);
    const wakeMins = (hh || 0) * 60 + (mm || 0);
    return [6, 5, 4].map((cycles) => {
      const fallAsleepBuffer = 15;
      let bed = wakeMins - cycles * 90 - fallAsleepBuffer;
      while (bed < 0) bed += 1440;
      const h = Math.floor(bed / 60) % 24;
      const m = bed % 60;
      const ampm = h >= 12 ? 'PM' : 'AM';
      const h12 = h % 12 === 0 ? 12 : h % 12;
      return {
        cycles,
        hours: (cycles * 1.5).toFixed(1),
        time: `${h12}:${String(m).padStart(2, '0')} ${ampm}`,
      };
    });
  }, [wakeTime]);

  return (
    <div className="space-y-6">
      <div className="max-w-xs">
        <label htmlFor="sc-w" className="block text-xs font-medium text-slate-600 mb-1.5">Desired Wake-Up Time</label>
        <input id="sc-w" type="time" value={wakeTime} onChange={(e) => setWakeTime(e.target.value)} className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {bedtimes.map((b, idx) => (
          <StatTile key={b.cycles} label={`${b.cycles} Sleep Cycles (${b.hours} hrs)`} value={b.time} subtext="Includes 15 min to fall asleep" emphasis={idx === 1} />
        ))}
      </div>
    </div>
  );
}

export function WaterIntakeCalculator() {
  const [weightLbs, setWeightLbs] = useState(165);
  const [exerciseMins, setExerciseMins] = useState(30);

  const ozPerDay = Math.round(weightLbs * 0.5 + (exerciseMins / 30) * 12);
  const liters = (ozPerDay * 0.0295735).toFixed(1);
  const cups = (ozPerDay / 8).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="wi-w" className="block text-xs font-medium text-slate-600 mb-1.5">Body Weight (lbs)</label>
          <input id="wi-w" type="number" min={40} value={weightLbs} onChange={(e) => setWeightLbs(Number(e.target.value) || 140)} className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="wi-ex" className="block text-xs font-medium text-slate-600 mb-1.5">Daily Workout (Minutes)</label>
          <input id="wi-ex" type="number" min={0} step={15} value={exerciseMins} onChange={(e) => setExerciseMins(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatTile label="Daily Fluid Ounces" value={`${ozPerDay} fl oz`} emphasis />
        <StatTile label="Liters per Day" value={`${liters} L`} />
        <StatTile label="8-oz Glasses" value={`${cups} cups`} />
      </div>
    </div>
  );
}

export function CitationGeneratorTool() {
  const [style, setStyle] = useState<'APA' | 'MLA' | 'Chicago'>('APA');
  const [author, setAuthor] = useState('Smith, John');
  const [title, setTitle] = useState('How US Mortgage Escrow Accounts Work');
  const [site, setSite] = useState('ClearKit Financial Guides');
  const [year, setYear] = useState('2026');
  const [url, setUrl] = useState('https://clearkit.tools/guides/how-much-house-can-i-afford-usa');

  const citation = useMemo(() => {
    if (style === 'MLA') return `${author}. "${title}." ${site}, ${year}, ${url}.`;
    if (style === 'Chicago') return `${author}. "${title}." ${site}, ${year}. ${url}.`;
    return `${author} (${year}). ${title}. ${site}. ${url}`;
  }, [style, author, title, site, year, url]);

  return (
    <div className="space-y-5">
      <div className="flex gap-2">
        {(['APA', 'MLA', 'Chicago'] as const).map((s) => (
          <button key={s} type="button" onClick={() => setStyle(s)} className={`px-3.5 py-2 text-xs font-semibold rounded-lg border ${style === s ? 'bg-blue-700 text-white border-blue-700' : 'bg-white border-slate-200'}`}>
            {s} Format
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Author (Last, First)" className="px-3.5 py-2 text-sm rounded-lg border border-slate-300" />
        <input type="text" value={year} onChange={(e) => setYear(e.target.value)} placeholder="Year" className="px-3.5 py-2 text-sm rounded-lg border border-slate-300" />
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Article / Book Title" className="px-3.5 py-2 text-sm rounded-lg border border-slate-300" />
        <input type="text" value={site} onChange={(e) => setSite(e.target.value)} placeholder="Publisher / Website Name" className="px-3.5 py-2 text-sm rounded-lg border border-slate-300" />
        <input type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="URL" className="sm:col-span-2 px-3.5 py-2 text-sm font-mono rounded-lg border border-slate-300" />
      </div>

      <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
        <p className="text-sm text-slate-900">{citation}</p>
        <CopyButton text={citation} />
      </div>
    </div>
  );
}

export function FinalGradeCalculator() {
  const [current, setCurrent] = useState(86);
  const [target, setTarget] = useState(90);
  const [finalWeight, setFinalWeight] = useState(25);

  const w = Math.max(1, Math.min(99, finalWeight)) / 100;
  const needed = (target - current * (1 - w)) / w;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="fg-c" className="block text-xs font-medium text-slate-600 mb-1.5">Current Course Grade (%)</label>
          <input id="fg-c" type="number" min={0} max={120} value={current} onChange={(e) => setCurrent(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="fg-t" className="block text-xs font-medium text-slate-600 mb-1.5">Desired Course Grade (%)</label>
          <input id="fg-t" type="number" min={0} max={120} value={target} onChange={(e) => setTarget(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="fg-w" className="block text-xs font-medium text-slate-600 mb-1.5">Final Exam Weight (%)</label>
          <input id="fg-w" type="number" min={1} max={99} value={finalWeight} onChange={(e) => setFinalWeight(Number(e.target.value) || 20)} className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <StatTile label="Score Needed on Final Exam" value={`${needed.toFixed(1)}%`} subtext={needed > 100 ? 'Requires extra credit' : needed <= 0 ? 'Already secured!' : 'Achievable target'} emphasis />
        <StatTile label="Current Contribution" value={`${(current * (1 - w)).toFixed(1)} pts`} subtext={`Out of ${(100 - finalWeight)} non-final pts`} />
      </div>
    </div>
  );
}

const TYPING_PROMPTS = [
  'Fast typing helps students, writers, and software engineers finish daily work with higher accuracy and fewer edits.',
  'Comparing bi-weekly paychecks against monthly expenses makes budgeting simple when utility costs fluctuate across seasons.',
];

export function TypingSpeedTest() {
  const [promptIdx, setPromptIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const target = TYPING_PROMPTS[promptIdx];

  useEffect(() => {
    if (!startTime || typed.length >= target.length) return;
    const id = window.setInterval(() => {
      setElapsedSec(Math.max(1, Math.floor((Date.now() - startTime) / 1000)));
    }, 250);
    return () => window.clearInterval(id);
  }, [startTime, typed.length, target.length]);

  const onType = (val: string) => {
    if (!startTime && val.length > 0) setStartTime(Date.now());
    setTyped(val);
    if (val.length >= target.length && startTime) {
      setElapsedSec(Math.max(1, Math.round((Date.now() - startTime) / 1000)));
    }
  };

  let correct = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === target[i]) correct++;
  }
  const accuracy = typed.length > 0 ? Math.round((correct / typed.length) * 100) : 100;
  const wpm = elapsedSec > 0 ? Math.round((correct / 5) / (elapsedSec / 60)) : 0;

  return (
    <div className="space-y-5">
      <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 font-mono text-sm leading-relaxed select-none">
        {Array.from(target).map((ch, idx) => {
          let cls = 'text-slate-400';
          if (idx < typed.length) cls = typed[idx] === ch ? 'text-emerald-700 bg-emerald-100/70' : 'text-rose-700 bg-rose-100';
          return <span key={idx} className={cls}>{ch}</span>;
        })}
      </div>

      <textarea
        rows={3}
        value={typed}
        onChange={(e) => onType(e.target.value)}
        placeholder="Start typing the sentence above..."
        className="w-full p-3.5 text-sm font-mono rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-600 focus:outline-none"
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatTile label="Speed (WPM)" value={`${wpm} WPM`} emphasis />
        <StatTile label="Accuracy" value={`${accuracy}%`} />
        <StatTile label="Time Elapsed" value={`${elapsedSec}s`} />
      </div>

      <button type="button" onClick={() => { setPromptIdx((i) => (i + 1) % TYPING_PROMPTS.length); setTyped(''); setStartTime(null); setElapsedSec(0); }} className="px-4 py-2 text-xs font-semibold rounded-lg border border-slate-200 hover:bg-slate-50">
        New Sentence &amp; Restart
      </button>
    </div>
  );
}

export function ScientificStatisticsCalculator() {
  const [rawNums, setRawNums] = useState('12, 18, 22, 22, 27, 34, 41');

  const stats = useMemo(() => {
    const nums = rawNums
      .split(/[\s,]+/)
      .map(Number)
      .filter((n) => Number.isFinite(n));
    if (nums.length === 0) return null;
    const sorted = [...nums].sort((a, b) => a - b);
    const sum = nums.reduce((a, b) => a + b, 0);
    const mean = sum / nums.length;
    const mid = Math.floor(sorted.length / 2);
    const median = sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
    const freq: Record<number, number> = {};
    nums.forEach((n) => { freq[n] = (freq[n] || 0) + 1; });
    const maxFreq = Math.max(...Object.values(freq));
    const modes = Object.entries(freq).filter(([, c]) => c === maxFreq).map(([v]) => v);
    const variance = nums.reduce((s, n) => s + Math.pow(n - mean, 2), 0) / nums.length;
    const stdDev = Math.sqrt(variance);
    return { count: nums.length, sum, mean, median, mode: modes.join(', '), stdDev, min: sorted[0], max: sorted[sorted.length - 1] };
  }, [rawNums]);

  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="ss-in" className="block text-xs font-medium text-slate-600 mb-1.5">Enter Numbers (comma or space separated)</label>
        <input id="ss-in" type="text" value={rawNums} onChange={(e) => setRawNums(e.target.value)} className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300" />
      </div>
      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <StatTile label="Mean (Average)" value={stats.mean.toFixed(2)} emphasis />
          <StatTile label="Median" value={stats.median.toFixed(2)} />
          <StatTile label="Std. Deviation" value={stats.stdDev.toFixed(2)} />
          <StatTile label="Mode" value={stats.mode} subtext={`Min ${stats.min} · Max ${stats.max}`} />
        </div>
      )}
    </div>
  );
}
