import { useMemo, useState } from 'react';
import { CopyButton, StatTile, formatUSD } from '../components/ToolControls';

/* -------------------------------------------------------------------------- */
/* 1. US Weekly Timesheet & Overtime Calculator                               */
/* -------------------------------------------------------------------------- */
interface ShiftDay {
  day: string;
  enabled: boolean;
  start: string;
  end: string;
  breakMin: number;
}

const DEFAULT_WEEK: ShiftDay[] = [
  { day: 'Monday', enabled: true, start: '09:00', end: '17:30', breakMin: 30 },
  { day: 'Tuesday', enabled: true, start: '09:00', end: '17:30', breakMin: 30 },
  { day: 'Wednesday', enabled: true, start: '09:00', end: '18:30', breakMin: 30 },
  { day: 'Thursday', enabled: true, start: '09:00', end: '17:30', breakMin: 30 },
  { day: 'Friday', enabled: true, start: '09:00', end: '18:00', breakMin: 30 },
  { day: 'Saturday', enabled: false, start: '10:00', end: '14:00', breakMin: 0 },
  { day: 'Sunday', enabled: false, start: '10:00', end: '14:00', breakMin: 0 },
];

function computeHours(start: string, end: string, breakMin: number): number {
  const [sh, sm] = start.split(':').map(Number);
  const [eh, em] = end.split(':').map(Number);
  if (Number.isNaN(sh) || Number.isNaN(eh)) return 0;
  let diff = (eh * 60 + em) - (sh * 60 + sm);
  if (diff < 0) diff += 24 * 60;
  return Math.max(0, (diff - breakMin) / 60);
}

export function UsTimesheetOvertimeCalculator() {
  const [days, setDays] = useState<ShiftDay[]>(DEFAULT_WEEK);
  const [hourlyRate, setHourlyRate] = useState(24);
  const [otMultiplier, setOtMultiplier] = useState(1.5);
  const [caDailyRule, setCaDailyRule] = useState(false);

  const summary = useMemo(() => {
    let totalHours = 0;
    let regularHours = 0;
    let otHours = 0;

    const perDay = days.map((d) => {
      const hrs = d.enabled ? computeHours(d.start, d.end, d.breakMin) : 0;
      totalHours += hrs;
      if (caDailyRule) {
        const reg = Math.min(8, hrs);
        const ot = Math.max(0, hrs - 8);
        regularHours += reg;
        otHours += ot;
      }
      return hrs;
    });

    if (!caDailyRule) {
      regularHours = Math.min(40, totalHours);
      otHours = Math.max(0, totalHours - 40);
    }

    const regularPay = regularHours * hourlyRate;
    const overtimePay = otHours * hourlyRate * otMultiplier;
    const totalPay = regularPay + overtimePay;

    return { perDay, totalHours, regularHours, otHours, regularPay, overtimePay, totalPay };
  }, [days, hourlyRate, otMultiplier, caDailyRule]);

  const updateDay = (idx: number, patch: Partial<ShiftDay>) => {
    setDays((prev) => prev.map((d, i) => (i === idx ? { ...d, ...patch } : d)));
  };

  const summaryText = `Weekly Timesheet: ${summary.totalHours.toFixed(2)} hrs (Regular: ${summary.regularHours.toFixed(2)}h, OT: ${summary.otHours.toFixed(2)}h) | Gross Pay: ${formatUSD(summary.totalPay)}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="ts-rate" className="block text-xs font-medium text-slate-600 mb-1.5">Hourly Rate ($/hr)</label>
          <input id="ts-rate" type="number" min={0} step={0.5} value={hourlyRate} onChange={(e) => setHourlyRate(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="ts-ot" className="block text-xs font-medium text-slate-600 mb-1.5">Overtime Multiplier</label>
          <select id="ts-ot" value={otMultiplier} onChange={(e) => setOtMultiplier(Number(e.target.value))} className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white">
            <option value={1.5}>1.5× (Standard US FLSA)</option>
            <option value={2}>2.0× (Double Time)</option>
          </select>
        </div>
        <div className="flex items-end pb-2">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700">
            <input type="checkbox" checked={caDailyRule} onChange={(e) => setCaDailyRule(e.target.checked)} className="accent-blue-700" />
            <span>Apply Daily &gt;8 hr Overtime Rule (CA)</span>
          </label>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-xs text-left">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
            <tr>
              <th className="py-2.5 px-3">Day</th>
              <th className="py-2.5 px-3">Start</th>
              <th className="py-2.5 px-3">End</th>
              <th className="py-2.5 px-3">Break (min)</th>
              <th className="py-2.5 px-3 text-right">Hours</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {days.map((d, idx) => (
              <tr key={d.day} className={d.enabled ? '' : 'opacity-50'}>
                <td className="py-2 px-3">
                  <label className="inline-flex items-center gap-2 font-medium text-slate-800">
                    <input type="checkbox" checked={d.enabled} onChange={(e) => updateDay(idx, { enabled: e.target.checked })} className="accent-blue-700" />
                    <span>{d.day}</span>
                  </label>
                </td>
                <td className="py-2 px-3">
                  <input type="time" value={d.start} disabled={!d.enabled} onChange={(e) => updateDay(idx, { start: e.target.value })} className="px-2 py-1 rounded border border-slate-300 font-mono" />
                </td>
                <td className="py-2 px-3">
                  <input type="time" value={d.end} disabled={!d.enabled} onChange={(e) => updateDay(idx, { end: e.target.value })} className="px-2 py-1 rounded border border-slate-300 font-mono" />
                </td>
                <td className="py-2 px-3">
                  <input type="number" min={0} step={5} value={d.breakMin} disabled={!d.enabled} onChange={(e) => updateDay(idx, { breakMin: Math.max(0, Number(e.target.value) || 0) })} className="w-20 px-2 py-1 rounded border border-slate-300 font-mono tabular-nums" />
                </td>
                <td className="py-2 px-3 text-right font-mono font-semibold text-slate-900 tabular-nums">
                  {summary.perDay[idx].toFixed(2)}h
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <StatTile label="Total Gross Pay" value={formatUSD(summary.totalPay)} emphasis />
        <StatTile label="Total Weekly Hours" value={`${summary.totalHours.toFixed(2)} hrs`} />
        <StatTile label="Regular Pay" value={formatUSD(summary.regularPay)} subtext={`${summary.regularHours.toFixed(2)}h @ ${formatUSD(hourlyRate)}`} />
        <StatTile label="Overtime Pay" value={formatUSD(summary.overtimePay)} subtext={`${summary.otHours.toFixed(2)}h @ ${otMultiplier}×`} />
      </div>

      <div className="flex justify-end">
        <CopyButton text={summaryText} label="Copy Weekly Total" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Etsy / Amazon / eBay Profit Calculator                                  */
/* -------------------------------------------------------------------------- */
type PlatformPreset = 'amazon' | 'etsy' | 'ebay' | 'shopify';

export function EcommerceProfitCalculator() {
  const [platform, setPlatform] = useState<PlatformPreset>('etsy');
  const [salePrice, setSalePrice] = useState(45);
  const [shippingCharged, setShippingCharged] = useState(5);
  const [itemCost, setItemCost] = useState(14);
  const [shippingCost, setShippingCost] = useState(4.85);
  const [feePct, setFeePct] = useState(9.5);
  const [fixedFee, setFixedFee] = useState(0.45);
  const [adPct, setAdPct] = useState(0);

  const applyPreset = (p: PlatformPreset) => {
    setPlatform(p);
    if (p === 'etsy') { setFeePct(9.5); setFixedFee(0.45); }
    else if (p === 'amazon') { setFeePct(15.0); setFixedFee(0); }
    else if (p === 'ebay') { setFeePct(13.25); setFixedFee(0.30); }
    else { setFeePct(2.9); setFixedFee(0.30); }
  };

  const grossRevenue = salePrice + shippingCharged;
  const platformFee = (grossRevenue * feePct) / 100 + fixedFee;
  const adSpend = (grossRevenue * adPct) / 100;
  const totalCosts = itemCost + shippingCost + platformFee + adSpend;
  const netProfit = grossRevenue - totalCosts;
  const marginPct = grossRevenue > 0 ? (netProfit / grossRevenue) * 100 : 0;
  const roiPct = itemCost + shippingCost > 0 ? (netProfit / (itemCost + shippingCost)) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200 w-fit">
        {[
          { id: 'etsy', label: 'Etsy (9.5% + $0.45)' },
          { id: 'amazon', label: 'Amazon (15% Referral)' },
          { id: 'ebay', label: 'eBay (13.25% + $0.30)' },
          { id: 'shopify', label: 'Shopify (2.9% + $0.30)' },
        ].map((p) => (
          <button key={p.id} type="button" onClick={() => applyPreset(p.id as PlatformPreset)} className={`px-3 py-1.5 text-xs font-semibold rounded-lg ${platform === p.id ? 'bg-white shadow-xs text-slate-900' : 'text-slate-600'}`}>
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="ec-sp" className="block text-xs font-medium text-slate-600 mb-1.5">Item Sale Price ($)</label>
          <input id="ec-sp" type="number" min={0} step={0.5} value={salePrice} onChange={(e) => setSalePrice(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="ec-sc" className="block text-xs font-medium text-slate-600 mb-1.5">Shipping Charged to Buyer ($)</label>
          <input id="ec-sc" type="number" min={0} step={0.5} value={shippingCharged} onChange={(e) => setShippingCharged(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="ec-ic" className="block text-xs font-medium text-slate-600 mb-1.5">Product / FBA Unit Cost ($)</label>
          <input id="ec-ic" type="number" min={0} step={0.5} value={itemCost} onChange={(e) => setItemCost(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="ec-sh" className="block text-xs font-medium text-slate-600 mb-1.5">Actual Label / Ship Cost ($)</label>
          <input id="ec-sh" type="number" min={0} step={0.25} value={shippingCost} onChange={(e) => setShippingCost(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="ec-fp" className="block text-xs font-medium text-slate-600 mb-1.5">Marketplace + Card Fee (%)</label>
          <input id="ec-fp" type="number" min={0} max={50} step={0.25} value={feePct} onChange={(e) => setFeePct(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="ec-ad" className="block text-xs font-medium text-slate-600 mb-1.5">Ads / Promo (%)</label>
          <input id="ec-ad" type="number" min={0} max={50} step={1} value={adPct} onChange={(e) => setAdPct(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <StatTile label="Net Profit per Order" value={formatUSD(netProfit)} emphasis />
        <StatTile label="Net Profit Margin" value={`${marginPct.toFixed(1)}%`} />
        <StatTile label="Platform Fees" value={formatUSD(platformFee)} subtext={`Fixed $${fixedFee.toFixed(2)} included`} />
        <StatTile label="Return on Cost (ROI)" value={`${roiPct.toFixed(0)}%`} subtext={`Revenue ${formatUSD(grossRevenue)}`} />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Salary Raise & Bonus Calculator                                         */
/* -------------------------------------------------------------------------- */
export function SalaryRaiseBonusCalculator() {
  const [currentSalary, setCurrentSalary] = useState(72000);
  const [raisePct, setRaisePct] = useState(6);
  const [bonusPct, setBonusPct] = useState(5);
  const [inflationPct, setInflationPct] = useState(3);

  const raiseDollar = (currentSalary * raisePct) / 100;
  const newSalary = currentSalary + raiseDollar;
  const bonusDollar = (newSalary * bonusPct) / 100;
  const biweeklyDiff = raiseDollar / 26;
  const realRaisePct = ((1 + raisePct / 100) / (1 + inflationPct / 100) - 1) * 100;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div>
          <label htmlFor="sr-cur" className="block text-xs font-medium text-slate-600 mb-1.5">Current Annual Salary ($)</label>
          <input id="sr-cur" type="number" min={0} step={1000} value={currentSalary} onChange={(e) => setCurrentSalary(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="sr-pct" className="block text-xs font-medium text-slate-600 mb-1.5">Raise (%)</label>
          <input id="sr-pct" type="number" min={0} max={200} step={0.5} value={raisePct} onChange={(e) => setRaisePct(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="sr-bon" className="block text-xs font-medium text-slate-600 mb-1.5">Annual Bonus (%)</label>
          <input id="sr-bon" type="number" min={0} max={100} step={0.5} value={bonusPct} onChange={(e) => setBonusPct(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="sr-inf" className="block text-xs font-medium text-slate-600 mb-1.5">US Inflation (%)</label>
          <input id="sr-inf" type="number" min={0} max={20} step={0.2} value={inflationPct} onChange={(e) => setInflationPct(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <StatTile label="New Base Salary" value={formatUSD(newSalary, 0)} subtext={`+${formatUSD(raiseDollar, 0)}/yr`} emphasis />
        <StatTile label="Bi-Weekly Pay Increase" value={`+${formatUSD(biweeklyDiff)}`} subtext="Every 2 weeks" />
        <StatTile label="Total Comp w/ Bonus" value={formatUSD(newSalary + bonusDollar, 0)} subtext={`Bonus: ${formatUSD(bonusDollar, 0)}`} />
        <StatTile label="Real Purchasing Raise" value={`${realRaisePct >= 0 ? '+' : ''}${realRaisePct.toFixed(1)}%`} subtext={`After ${inflationPct}% inflation`} />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Home Paint & Flooring Calculator                                        */
/* -------------------------------------------------------------------------- */
export function HomePaintFlooringCalculator() {
  const [mode, setMode] = useState<'paint' | 'flooring'>('paint');
  const [lengthFt, setLengthFt] = useState(14);
  const [widthFt, setWidthFt] = useState(12);
  const [heightFt, setHeightFt] = useState(9);
  const [doors, setDoors] = useState(1);
  const [windows, setWindows] = useState(2);
  const [coats, setCoats] = useState(2);
  const [wastePct, setWastePct] = useState(10);
  const [sqFtPerBox, setSqFtPerBox] = useState(20);

  const wallArea = Math.max(0, 2 * (lengthFt + widthFt) * heightFt - doors * 21 - windows * 15);
  const totalPaintSqFt = wallArea * coats;
  const gallonsNeeded = Math.ceil((totalPaintSqFt / 350) * 10) / 10;
  const cansToBuy = Math.max(1, Math.ceil(totalPaintSqFt / 350));

  const floorArea = lengthFt * widthFt;
  const floorWithWaste = floorArea * (1 + wastePct / 100);
  const boxesNeeded = sqFtPerBox > 0 ? Math.ceil(floorWithWaste / sqFtPerBox) : 0;

  return (
    <div className="space-y-6">
      <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200">
        <button type="button" onClick={() => setMode('paint')} className={`px-3.5 py-2 text-xs font-semibold rounded-lg ${mode === 'paint' ? 'bg-white shadow-xs text-slate-900' : 'text-slate-600'}`}>
          Interior Wall Paint
        </button>
        <button type="button" onClick={() => setMode('flooring')} className={`px-3.5 py-2 text-xs font-semibold rounded-lg ${mode === 'flooring' ? 'bg-white shadow-xs text-slate-900' : 'text-slate-600'}`}>
          Tile / Hardwood Flooring
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div>
          <label htmlFor="hf-l" className="block text-xs font-medium text-slate-600 mb-1.5">Room Length (ft)</label>
          <input id="hf-l" type="number" min={1} value={lengthFt} onChange={(e) => setLengthFt(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="hf-w" className="block text-xs font-medium text-slate-600 mb-1.5">Room Width (ft)</label>
          <input id="hf-w" type="number" min={1} value={widthFt} onChange={(e) => setWidthFt(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>

        {mode === 'paint' ? (
          <>
            <div>
              <label htmlFor="hf-h" className="block text-xs font-medium text-slate-600 mb-1.5">Ceiling Height (ft)</label>
              <input id="hf-h" type="number" min={5} value={heightFt} onChange={(e) => setHeightFt(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
            </div>
            <div>
              <label htmlFor="hf-c" className="block text-xs font-medium text-slate-600 mb-1.5">Coats of Paint</label>
              <select id="hf-c" value={coats} onChange={(e) => setCoats(Number(e.target.value))} className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white">
                <option value={1}>1 Coat</option>
                <option value={2}>2 Coats (Recommended)</option>
                <option value={3}>3 Coats</option>
              </select>
            </div>
            <div>
              <label htmlFor="hf-d" className="block text-xs font-medium text-slate-600 mb-1.5">Standard Doors</label>
              <input id="hf-d" type="number" min={0} value={doors} onChange={(e) => setDoors(Math.max(0, Number(e.target.value) || 0))} className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300" />
            </div>
            <div>
              <label htmlFor="hf-win" className="block text-xs font-medium text-slate-600 mb-1.5">Standard Windows</label>
              <input id="hf-win" type="number" min={0} value={windows} onChange={(e) => setWindows(Math.max(0, Number(e.target.value) || 0))} className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300" />
            </div>
          </>
        ) : (
          <>
            <div>
              <label htmlFor="hf-ws" className="block text-xs font-medium text-slate-600 mb-1.5">Waste Factor (%)</label>
              <input id="hf-ws" type="number" min={0} max={35} value={wastePct} onChange={(e) => setWastePct(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
            </div>
            <div>
              <label htmlFor="hf-bx" className="block text-xs font-medium text-slate-600 mb-1.5">Sq Ft per Box</label>
              <input id="hf-bx" type="number" min={1} value={sqFtPerBox} onChange={(e) => setSqFtPerBox(Number(e.target.value) || 1)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
            </div>
          </>
        )}
      </div>

      {mode === 'paint' ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <StatTile label="Paint Cans to Buy" value={`${cansToBuy} Gallon${cansToBuy > 1 ? 's' : ''}`} subtext={`Exact usage: ${gallonsNeeded} gal`} emphasis />
          <StatTile label="Net Wall Area" value={`${wallArea.toFixed(0)} sq ft`} subtext="Minus doors & windows" />
          <StatTile label="Total Coverage Needed" value={`${totalPaintSqFt.toFixed(0)} sq ft`} subtext={`${coats} coat(s) @ 350 sq ft/gal`} />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <StatTile label="Boxes to Order" value={`${boxesNeeded} Box${boxesNeeded > 1 ? 'es' : ''}`} subtext={`${boxesNeeded * sqFtPerBox} sq ft supplied`} emphasis />
          <StatTile label="Net Floor Area" value={`${floorArea.toFixed(0)} sq ft`} />
          <StatTile label="With Cut Waste" value={`${floorWithWaste.toFixed(1)} sq ft`} subtext={`Includes +${wastePct}% allowance`} />
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. US Cooking Converter & Recipe Scaler                                    */
/* -------------------------------------------------------------------------- */
const INGREDIENT_GRAMS_PER_CUP: { id: string; label: string; gramsPerCup: number }[] = [
  { id: 'water', label: 'Water / Milk (240g/cup)', gramsPerCup: 240 },
  { id: 'flour', label: 'All-Purpose Flour (120g/cup)', gramsPerCup: 120 },
  { id: 'sugar', label: 'Granulated Sugar (200g/cup)', gramsPerCup: 200 },
  { id: 'brown-sugar', label: 'Packed Brown Sugar (213g/cup)', gramsPerCup: 213 },
  { id: 'butter', label: 'Butter (227g/cup)', gramsPerCup: 227 },
  { id: 'oats', label: 'Rolled Oats (90g/cup)', gramsPerCup: 90 },
  { id: 'honey', label: 'Honey / Maple Syrup (340g/cup)', gramsPerCup: 340 },
];

function parseQtyToken(token: string): number | null {
  if (/^\d+\/\d+$/.test(token)) {
    const [a, b] = token.split('/').map(Number);
    return b ? a / b : null;
  }
  const n = Number(token);
  return Number.isFinite(n) ? n : null;
}

function scaleIngredientLine(line: string, factor: number): string {
  const mixedMatch = line.match(/^\s*(\d+)\s+(\d+\/\d+)(.*)$/);
  if (mixedMatch) {
    const whole = Number(mixedMatch[1]);
    const frac = parseQtyToken(mixedMatch[2]) || 0;
    const scaled = (whole + frac) * factor;
    return `${Number(scaled.toFixed(2))}${mixedMatch[3]}`;
  }
  const singleMatch = line.match(/^\s*(\d+\/\d+|\d+(?:\.\d+)?)(.*)$/);
  if (singleMatch) {
    const val = parseQtyToken(singleMatch[1]);
    if (val !== null) {
      return `${Number((val * factor).toFixed(2))}${singleMatch[2]}`;
    }
  }
  return line;
}

export function CookingRecipeScalerTool() {
  const [amount, setAmount] = useState(1);
  const [unit, setUnit] = useState<'cup' | 'tbsp' | 'tsp' | 'floz'>('cup');
  const [ingredient, setIngredient] = useState('flour');

  const [origServings, setOrigServings] = useState(4);
  const [targetServings, setTargetServings] = useState(8);
  const [recipeText, setRecipeText] = useState('1 1/2 cups all-purpose flour\n2 tbsp melted butter\n3/4 cup warm milk\n1 tsp baking powder\n0.5 tsp kosher salt');

  const cupsEquivalent = unit === 'cup' ? amount : unit === 'tbsp' ? amount / 16 : unit === 'tsp' ? amount / 48 : amount / 8;
  const ing = INGREDIENT_GRAMS_PER_CUP.find((i) => i.id === ingredient) || INGREDIENT_GRAMS_PER_CUP[0];
  const grams = cupsEquivalent * ing.gramsPerCup;
  const ml = cupsEquivalent * 236.588;

  const scaleFactor = origServings > 0 ? targetServings / origServings : 1;
  const scaledRecipe = useMemo(
    () => recipeText.split(/\r?\n/).map((line) => scaleIngredientLine(line, scaleFactor)).join('\n'),
    [recipeText, scaleFactor]
  );

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-slate-900">Ingredient Volume to Grams Converter</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label htmlFor="ck-amt" className="block text-xs font-medium text-slate-600 mb-1">Amount</label>
            <input id="ck-amt" type="number" min={0} step={0.25} value={amount} onChange={(e) => setAmount(Number(e.target.value) || 0)} className="w-full px-3.5 py-2 text-sm font-mono rounded-lg border border-slate-300" />
          </div>
          <div>
            <label htmlFor="ck-un" className="block text-xs font-medium text-slate-600 mb-1">US Unit</label>
            <select id="ck-un" value={unit} onChange={(e) => setUnit(e.target.value as 'cup' | 'tbsp' | 'tsp' | 'floz')} className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white">
              <option value="cup">US Cups</option>
              <option value="tbsp">Tablespoons (tbsp)</option>
              <option value="tsp">Teaspoons (tsp)</option>
              <option value="floz">Fluid Ounces (fl oz)</option>
            </select>
          </div>
          <div>
            <label htmlFor="ck-ing" className="block text-xs font-medium text-slate-600 mb-1">Ingredient</label>
            <select id="ck-ing" value={ingredient} onChange={(e) => setIngredient(e.target.value)} className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white">
              {INGREDIENT_GRAMS_PER_CUP.map((i) => (
                <option key={i.id} value={i.id}>{i.label}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <StatTile label="Weight in Grams" value={`${grams.toFixed(1)} g`} emphasis />
          <StatTile label="Weight in Ounces" value={`${(grams / 28.3495).toFixed(2)} oz`} />
          <StatTile label="Volume in Milliliters" value={`${ml.toFixed(0)} mL`} />
        </div>
      </div>

      <div className="pt-6 border-t border-slate-200 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-slate-900">Recipe Servings Scaler ({scaleFactor.toFixed(2)}×)</h3>
          <div className="flex items-center gap-2 text-xs">
            <label htmlFor="rc-o" className="text-slate-600">From</label>
            <input id="rc-o" type="number" min={1} value={origServings} onChange={(e) => setOrigServings(Math.max(1, Number(e.target.value) || 1))} className="w-16 px-2 py-1.5 font-mono rounded border border-slate-300" />
            <span className="text-slate-600">to</span>
            <input type="number" min={1} value={targetServings} onChange={(e) => setTargetServings(Math.max(1, Number(e.target.value) || 1))} className="w-16 px-2 py-1.5 font-mono rounded border border-slate-300" />
            <span className="text-slate-600">servings</span>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <textarea rows={6} value={recipeText} onChange={(e) => setRecipeText(e.target.value)} className="w-full p-3 text-xs font-mono rounded-xl border border-slate-300" />
          <textarea rows={6} readOnly value={scaledRecipe} className="w-full p-3 text-xs font-mono rounded-xl border border-slate-200 bg-slate-50" />
        </div>
        <div className="flex justify-end"><CopyButton text={scaledRecipe} label="Copy Scaled Recipe" /></div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. US, UK, EU & India Shoe & Clothing Size Converter                       */
/* -------------------------------------------------------------------------- */
const MENS_SHOE_ROWS = [
  { us: '7', uk: '6', eu: '40', ind: '6', cm: '25.0' },
  { us: '8', uk: '7', eu: '41', ind: '7', cm: '26.0' },
  { us: '8.5', uk: '7.5', eu: '42', ind: '7.5', cm: '26.5' },
  { us: '9', uk: '8', eu: '42.5', ind: '8', cm: '27.0' },
  { us: '9.5', uk: '8.5', eu: '43', ind: '8.5', cm: '27.5' },
  { us: '10', uk: '9', eu: '44', ind: '9', cm: '28.0' },
  { us: '10.5', uk: '9.5', eu: '44.5', ind: '9.5', cm: '28.5' },
  { us: '11', uk: '10', eu: '45', ind: '10', cm: '29.0' },
  { us: '12', uk: '11', eu: '46', ind: '11', cm: '30.0' },
  { us: '13', uk: '12', eu: '47.5', ind: '12', cm: '31.0' },
];

const WOMENS_SHOE_ROWS = [
  { us: '5.5', uk: '3', eu: '36', ind: '3', cm: '22.5' },
  { us: '6', uk: '3.5', eu: '36.5', ind: '3.5', cm: '23.0' },
  { us: '6.5', uk: '4', eu: '37', ind: '4', cm: '23.5' },
  { us: '7', uk: '4.5', eu: '37.5', ind: '4.5', cm: '24.0' },
  { us: '7.5', uk: '5', eu: '38', ind: '5', cm: '24.5' },
  { us: '8', uk: '5.5', eu: '38.5', ind: '5.5', cm: '25.0' },
  { us: '8.5', uk: '6', eu: '39', ind: '6', cm: '25.5' },
  { us: '9', uk: '6.5', eu: '40', ind: '6.5', cm: '26.0' },
  { us: '10', uk: '7.5', eu: '41', ind: '7.5', cm: '27.0' },
];

const APPAREL_ROWS = [
  { us: 'XS (0–2)', uk: '4–6', eu: '32–34', ind: 'XS (34)', chest: '32–34 in' },
  { us: 'S (4–6)', uk: '8–10', eu: '36–38', ind: 'S (36)', chest: '35–37 in' },
  { us: 'M (8–10)', uk: '12–14', eu: '40–42', ind: 'M (38–40)', chest: '38–40 in' },
  { us: 'L (12–14)', uk: '16–18', eu: '44–46', ind: 'L (42)', chest: '41–43 in' },
  { us: 'XL (16)', uk: '20', eu: '48', ind: 'XL (44)', chest: '44–46 in' },
  { us: 'XXL (18)', uk: '22', eu: '50', ind: 'XXL (46)', chest: '47–49 in' },
];

export function ShoeClothingSizeConverter() {
  const [chart, setChart] = useState<'mens-shoes' | 'womens-shoes' | 'apparel'>('mens-shoes');
  const [selectedIdx, setSelectedIdx] = useState(4);

  const activeRows = chart === 'mens-shoes' ? MENS_SHOE_ROWS : chart === 'womens-shoes' ? WOMENS_SHOE_ROWS : APPAREL_ROWS;
  const safeIdx = Math.min(selectedIdx, activeRows.length - 1);
  const current = activeRows[safeIdx];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200 w-fit">
        {[
          { id: 'mens-shoes', label: "Men's Shoes" },
          { id: 'womens-shoes', label: "Women's Shoes" },
          { id: 'apparel', label: 'Tops & Clothing' },
        ].map((t) => (
          <button key={t.id} type="button" onClick={() => { setChart(t.id as 'mens-shoes' | 'womens-shoes' | 'apparel'); setSelectedIdx(2); }} className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg ${chart === t.id ? 'bg-white shadow-xs text-slate-900' : 'text-slate-600'}`}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="max-w-xs">
        <label htmlFor="sz-pick" className="block text-xs font-medium text-slate-600 mb-1.5">Pick US Size</label>
        <select id="sz-pick" value={safeIdx} onChange={(e) => setSelectedIdx(Number(e.target.value))} className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300 bg-white">
          {activeRows.map((r, i) => (
            <option key={r.us} value={i}>US {r.us}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatTile label="US Size" value={current.us} emphasis />
        <StatTile label="UK / India" value={`${current.uk} / ${current.ind}`} />
        <StatTile label="EU Size" value={current.eu} />
        <StatTile label={'cm' in current ? 'Foot Length' : 'Chest Fit'} value={'cm' in current ? `${current.cm} cm` : current.chest} />
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-xs text-left">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
            <tr>
              <th className="py-2.5 px-3">US</th>
              <th className="py-2.5 px-3">UK</th>
              <th className="py-2.5 px-3">EU</th>
              <th className="py-2.5 px-3">India</th>
              <th className="py-2.5 px-3">{chart === 'apparel' ? 'Chest' : 'Foot (cm)'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
            {activeRows.map((r, i) => (
              <tr key={r.us} onClick={() => setSelectedIdx(i)} className={`cursor-pointer hover:bg-blue-50/40 ${i === safeIdx ? 'bg-blue-50/70 font-semibold text-blue-900' : ''}`}>
                <td className="py-2 px-3">{r.us}</td>
                <td className="py-2 px-3">{r.uk}</td>
                <td className="py-2 px-3">{r.eu}</td>
                <td className="py-2 px-3">{r.ind}</td>
                <td className="py-2 px-3">{'cm' in r ? `${r.cm} cm` : r.chest}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. World Meeting Time Planner                                              */
/* -------------------------------------------------------------------------- */
const PLANNER_ZONES = [
  { id: 'America/Los_Angeles', label: 'San Francisco / LA (PT)' },
  { id: 'America/Chicago', label: 'Chicago / Austin (CT)' },
  { id: 'America/New_York', label: 'New York / Miami (ET)' },
  { id: 'Europe/London', label: 'London (GMT/BST)' },
  { id: 'Asia/Kolkata', label: 'India (IST)' },
  { id: 'Asia/Tokyo', label: 'Tokyo (JST)' },
];

export function WorldMeetingPlannerTool() {
  const [dateStr, setDateStr] = useState(() => new Date().toISOString().slice(0, 10));
  const [baseHour, setBaseHour] = useState(9);

  const slots = useMemo(() => {
    const [y, m, d] = dateStr.split('-').map(Number);
    const utcMidnight = Date.UTC(y || 2026, (m || 1) - 1, d || 1, 12, 0, 0);
    // Align relative to selected NY hour (approx EST/EDT offset handled by Intl)
    return PLANNER_ZONES.map((z) => {
      const refDate = new Date(utcMidnight + (baseHour - 7) * 3600 * 1000);
      const timeStr = new Intl.DateTimeFormat('en-US', {
        timeZone: z.id,
        weekday: 'short',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }).format(refDate);
      const hr24 = Number(
        new Intl.DateTimeFormat('en-US', {
          timeZone: z.id,
          hour: 'numeric',
          hour12: false,
        }).format(refDate)
      );
      const status = hr24 >= 9 && hr24 <= 17 ? 'Work Hours' : hr24 >= 7 && hr24 <= 21 ? 'Extended' : 'Night';
      return { ...z, timeStr, status };
    });
  }, [dateStr, baseHour]);

  const inviteSummary = `Meeting Time Comparison (${dateStr}):\n` + slots.map((s) => `- ${s.label}: ${s.timeStr}`).join('\n');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
        <div>
          <label htmlFor="wm-date" className="block text-xs font-medium text-slate-600 mb-1.5">Meeting Date</label>
          <input id="wm-date" type="date" value={dateStr} onChange={(e) => setDateStr(e.target.value)} className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="wm-hr" className="block text-xs font-medium text-slate-600 mb-1.5">Slide Meeting Hour (UTC Reference: {String(baseHour).padStart(2, '0')}:00)</label>
          <input id="wm-hr" type="range" min={0} max={23} step={1} value={baseHour} onChange={(e) => setBaseHour(Number(e.target.value))} className="w-full accent-blue-700 my-2" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {slots.map((s) => (
          <div key={s.id} className="p-4 rounded-xl border border-slate-200 bg-white space-y-1">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="text-slate-500">{s.label}</span>
              <span className={`font-semibold ${s.status === 'Work Hours' ? 'text-emerald-700' : s.status === 'Extended' ? 'text-amber-700' : 'text-slate-500'}`}>
                {s.status}
              </span>
            </div>
            <div className="text-lg font-bold font-mono tabular-nums text-slate-900">{s.timeStr}</div>
          </div>
        ))}
      </div>

      <div className="flex justify-end">
        <CopyButton text={inviteSummary} label="Copy Multi-Zone Invite" />
      </div>
    </div>
  );
}
