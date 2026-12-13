import { useMemo, useState } from 'react';
import { ResetButton, StatTile, formatUSD } from '../components/ToolControls';

export function Retirement401kCalculator() {
  const [age, setAge] = useState(30);
  const [retireAge, setRetireAge] = useState(65);
  const [salary, setSalary] = useState(85000);
  const [contribPct, setContribPct] = useState(8);
  const [matchPct, setMatchPct] = useState(4);
  const [currentBalance, setCurrentBalance] = useState(25000);
  const [annualReturn, setAnnualReturn] = useState(7);

  const calc = useMemo(() => {
    const years = Math.max(1, retireAge - age);
    const months = years * 12;
    const safeSalary = Math.max(0, salary);
    const safeSelfPct = Math.max(0, contribPct);
    const safeMatchPct = Math.max(0, matchPct);
    const safeCurrent = Math.max(0, currentBalance);
    const r = Math.max(0, annualReturn) / 100 / 12;
    const annualSelf = safeSalary * (safeSelfPct / 100);
    const monthlySelf = annualSelf / 12;
    const monthlyMatch = (safeSalary * (safeMatchPct / 100)) / 12;
    const monthlyTotal = monthlySelf + monthlyMatch;

    let balance = safeCurrent;
    let totalSelf = safeCurrent;
    let totalMatch = 0;

    for (let i = 0; i < months; i++) {
      balance = balance * (1 + r) + monthlyTotal;
      totalSelf += monthlySelf;
      totalMatch += monthlyMatch;
    }

    const totalGrowth = Math.max(0, balance - totalSelf - totalMatch);
    const monthly4Pct = (balance * 0.04) / 12;

    return { balance, totalSelf, totalMatch, totalGrowth, years, monthly4Pct, annualSelf };
  }, [age, retireAge, salary, contribPct, matchPct, currentBalance, annualReturn]);

  const selfWidth = calc.balance > 0 ? (calc.totalSelf / calc.balance) * 100 : 34;
  const matchWidth = calc.balance > 0 ? (calc.totalMatch / calc.balance) * 100 : 16;
  const growthPct = Math.max(0, Math.round(100 - Math.round(selfWidth) - Math.round(matchWidth)));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="r-age" className="block text-xs font-medium text-slate-600 mb-1.5">Current Age</label>
          <input id="r-age" type="number" min={18} max={75} value={age} onChange={(e) => setAge(Number(e.target.value) || 18)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="r-ret" className="block text-xs font-medium text-slate-600 mb-1.5">Retirement Age</label>
          <input id="r-ret" type="number" min={40} max={85} value={retireAge} onChange={(e) => setRetireAge(Number(e.target.value) || 65)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="r-sal" className="block text-xs font-medium text-slate-600 mb-1.5">Annual Salary ($)</label>
          <input id="r-sal" type="number" min={0} step={2500} value={salary} onChange={(e) => setSalary(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="r-con" className="block text-xs font-medium text-slate-600 mb-1.5">Your Contribution (%)</label>
          <input id="r-con" type="number" min={0} max={50} step={0.5} value={contribPct} onChange={(e) => setContribPct(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="r-mat" className="block text-xs font-medium text-slate-600 mb-1.5">Employer Match (%)</label>
          <input id="r-mat" type="number" min={0} max={25} step={0.5} value={matchPct} onChange={(e) => setMatchPct(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="r-bal" className="block text-xs font-medium text-slate-600 mb-1.5">Current 401(k) Balance ($)</label>
          <input id="r-bal" type="number" min={0} step={1000} value={currentBalance} onChange={(e) => setCurrentBalance(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
      </div>

      {calc.annualSelf > 23500 && (
        <div className="p-3.5 rounded-xl border border-amber-200 bg-amber-50 text-xs text-amber-900">
          Note: Your employee contribution ({formatUSD(calc.annualSelf, 0)}/yr) exceeds the standard IRS 2025 401(k) elective deferral cap of $23,500 (excluding age 50+ catch-up contributions or after-tax Mega Backdoor Roth plans).
        </div>
      )}

      <div>
        <div className="flex justify-between text-xs text-slate-600 mb-1.5">
          <span>Expected Annual Return: <strong className="font-mono">{annualReturn}%</strong></span>
          <span>Horizon: <strong className="font-mono">{calc.years} yrs</strong></span>
        </div>
        <input type="range" min={2} max={12} step={0.5} value={annualReturn} onChange={(e) => setAnnualReturn(Number(e.target.value))} className="w-full accent-blue-700" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <StatTile label={`Projected Balance (${calc.years} yrs)`} value={formatUSD(calc.balance, 0)} emphasis />
        <StatTile label="4% Safe Monthly Draw" value={formatUSD(calc.monthly4Pct, 0)} subtext="Annual 4% rule" />
        <StatTile label="Employer Match Added" value={formatUSD(calc.totalMatch, 0)} />
        <StatTile label="Investment Growth" value={formatUSD(calc.totalGrowth, 0)} />
      </div>

      <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
        <div className="flex justify-between text-xs text-slate-600">
          <span>Your Contributions ({Math.round(selfWidth)}%)</span>
          <span>Employer Match ({Math.round(matchWidth)}%)</span>
          <span>Compound Growth ({growthPct}%)</span>
        </div>
        <div className="h-3 rounded-full overflow-hidden bg-emerald-500 flex">
          <div className="bg-blue-700 h-full" style={{ width: `${selfWidth}%` }} />
          <div className="bg-sky-400 h-full" style={{ width: `${matchWidth}%` }} />
        </div>
      </div>

      <div className="flex justify-end">
        <ResetButton onClick={() => { setAge(30); setRetireAge(65); setSalary(85000); setContribPct(8); setMatchPct(4); setCurrentBalance(25000); setAnnualReturn(7); }} />
      </div>
    </div>
  );
}

export function CreditCardPayoffCalculator() {
  const [balance, setBalance] = useState(6500);
  const [apr, setApr] = useState(21.99);
  const [monthlyPay, setMonthlyPay] = useState(250);

  const calc = useMemo(() => {
    const r = apr / 100 / 12;
    if (balance <= 0 || monthlyPay <= 0) {
      return { months: 0, totalInterest: 0, totalPaid: 0, tooLow: false };
    }
    if (monthlyPay <= balance * r) {
      return { months: Infinity, totalInterest: Infinity, totalPaid: Infinity, tooLow: true };
    }
    let bal = balance;
    let months = 0;
    let totalInterest = 0;
    while (bal > 0.01 && months < 600) {
      const interest = bal * r;
      totalInterest += interest;
      bal = bal + interest - monthlyPay;
      months++;
    }
    return {
      months,
      totalInterest,
      totalPaid: balance + totalInterest,
      tooLow: false,
    };
  }, [balance, apr, monthlyPay]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="cc-bal" className="block text-xs font-medium text-slate-600 mb-1.5">Card Balance ($)</label>
          <input id="cc-bal" type="number" min={0} step={100} value={balance} onChange={(e) => setBalance(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="cc-apr" className="block text-xs font-medium text-slate-600 mb-1.5">Interest Rate (APR %)</label>
          <input id="cc-apr" type="number" min={0} max={50} step={0.25} value={apr} onChange={(e) => setApr(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="cc-pay" className="block text-xs font-medium text-slate-600 mb-1.5">Monthly Payment ($)</label>
          <input id="cc-pay" type="number" min={1} step={25} value={monthlyPay} onChange={(e) => setMonthlyPay(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
      </div>

      {calc.tooLow ? (
        <div className="p-4 rounded-xl border border-rose-200 bg-rose-50 text-sm text-rose-800">
          Monthly payment must exceed monthly interest ({formatUSD((balance * (apr / 100)) / 12)}) to pay down the balance.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <StatTile
            label="Time to Debt-Free"
            value={`${calc.months} months`}
            subtext={`${(calc.months / 12).toFixed(1)} years`}
            emphasis
          />
          <StatTile label="Total Interest Paid" value={formatUSD(calc.totalInterest)} />
          <StatTile label="Total Amount Paid" value={formatUSD(calc.totalPaid)} />
        </div>
      )}

      <div className="flex justify-end">
        <ResetButton onClick={() => { setBalance(6500); setApr(21.99); setMonthlyPay(250); }} />
      </div>
    </div>
  );
}

export function StudentLoanCalculator() {
  const [principal, setPrincipal] = useState(32000);
  const [rate, setRate] = useState(5.5);
  const [years, setYears] = useState(10);
  const [extraMonthly, setExtraMonthly] = useState(50);

  const calc = useMemo(() => {
    const r = rate / 100 / 12;
    const n = Math.max(1, years * 12);
    const stdPayment =
      r === 0 ? principal / n : (principal * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);

    let bal = principal;
    let monthsWithExtra = 0;
    let interestWithExtra = 0;
    const actualPay = stdPayment + extraMonthly;

    while (bal > 0.01 && monthsWithExtra < 600 && actualPay > 0) {
      const interest = bal * r;
      interestWithExtra += interest;
      bal = bal + interest - actualPay;
      monthsWithExtra++;
    }

    const stdTotalInterest = stdPayment * n - principal;
    const interestSaved = Math.max(0, stdTotalInterest - interestWithExtra);

    return { stdPayment, actualPay, monthsWithExtra, interestWithExtra, interestSaved };
  }, [principal, rate, years, extraMonthly]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div>
          <label htmlFor="sl-p" className="block text-xs font-medium text-slate-600 mb-1.5">Loan Balance ($)</label>
          <input id="sl-p" type="number" min={0} step={1000} value={principal} onChange={(e) => setPrincipal(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="sl-r" className="block text-xs font-medium text-slate-600 mb-1.5">Interest Rate (%)</label>
          <input id="sl-r" type="number" min={0} max={20} step={0.1} value={rate} onChange={(e) => setRate(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="sl-y" className="block text-xs font-medium text-slate-600 mb-1.5">Term (Years)</label>
          <select id="sl-y" value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white">
            {[5, 10, 15, 20, 25].map((y) => <option key={y} value={y}>{y} Years</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="sl-e" className="block text-xs font-medium text-slate-600 mb-1.5">Extra Monthly ($)</label>
          <input id="sl-e" type="number" min={0} step={25} value={extraMonthly} onChange={(e) => setExtraMonthly(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatTile label="Standard Monthly Payment" value={formatUSD(calc.stdPayment)} emphasis />
        <StatTile label="Payoff With Extra" value={`${(calc.monthsWithExtra / 12).toFixed(1)} yrs`} subtext={`${calc.monthsWithExtra} total payments`} />
        <StatTile label="Interest Saved" value={formatUSD(calc.interestSaved)} subtext={`Total interest: ${formatUSD(calc.interestWithExtra)}`} />
      </div>

      <div className="flex justify-end">
        <ResetButton onClick={() => { setPrincipal(32000); setRate(5.5); setYears(10); setExtraMonthly(50); }} />
      </div>
    </div>
  );
}

export function RentVsBuyCalculator() {
  const [monthlyRent, setMonthlyRent] = useState(2100);
  const [rentIncrease, setRentIncrease] = useState(3.5);
  const [homePrice, setHomePrice] = useState(400000);
  const [downPct, setDownPct] = useState(15);
  const [mortgageRate, setMortgageRate] = useState(6.5);
  const [years, setYears] = useState(7);

  const calc = useMemo(() => {
    const down = (homePrice * downPct) / 100;
    const loan = homePrice - down;
    const r = mortgageRate / 100 / 12;
    const n = 360;
    const pi = r === 0 ? loan / n : (loan * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
    const annualMaintTaxIns = homePrice * 0.022;

    let totalRentPaid = 0;
    let curRent = monthlyRent;
    let remainingLoan = loan;
    let totalBuyOutflow = down;
    let homeValue = homePrice;

    for (let y = 0; y < years; y++) {
      totalRentPaid += curRent * 12;
      curRent *= 1 + rentIncrease / 100;
      totalBuyOutflow += pi * 12 + annualMaintTaxIns;
      homeValue *= 1.035;
      for (let m = 0; m < 12; m++) {
        const interest = remainingLoan * r;
        const principalPaid = Math.max(0, pi - interest);
        remainingLoan = Math.max(0, remainingLoan - principalPaid);
      }
    }

    const netEquity = homeValue - remainingLoan;
    const netBuyCost = totalBuyOutflow - netEquity;
    const winner = netBuyCost < totalRentPaid ? 'Buying Wins' : 'Renting Wins';
    const diff = Math.abs(totalRentPaid - netBuyCost);

    return { totalRentPaid, netBuyCost, netEquity, pi, winner, diff };
  }, [monthlyRent, rentIncrease, homePrice, downPct, mortgageRate, years]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="rb-rent" className="block text-xs font-medium text-slate-600 mb-1.5">Current Monthly Rent ($)</label>
          <input id="rb-rent" type="number" min={0} step={50} value={monthlyRent} onChange={(e) => setMonthlyRent(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="rb-ri" className="block text-xs font-medium text-slate-600 mb-1.5">Annual Rent Growth (%)</label>
          <input id="rb-ri" type="number" min={0} max={15} step={0.5} value={rentIncrease} onChange={(e) => setRentIncrease(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="rb-yrs" className="block text-xs font-medium text-slate-600 mb-1.5">Stay Duration (Years)</label>
          <input id="rb-yrs" type="number" min={1} max={30} value={years} onChange={(e) => setYears(Number(e.target.value) || 1)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="rb-hp" className="block text-xs font-medium text-slate-600 mb-1.5">Home Purchase Price ($)</label>
          <input id="rb-hp" type="number" min={0} step={10000} value={homePrice} onChange={(e) => setHomePrice(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="rb-dp" className="block text-xs font-medium text-slate-600 mb-1.5">Down Payment (%)</label>
          <input id="rb-dp" type="number" min={0} max={80} value={downPct} onChange={(e) => setDownPct(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="rb-mr" className="block text-xs font-medium text-slate-600 mb-1.5">Mortgage Rate (%)</label>
          <input id="rb-mr" type="number" min={0} max={15} step={0.125} value={mortgageRate} onChange={(e) => setMortgageRate(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatTile label={`${years}-Year Outcome`} value={calc.winner} subtext={`Saves ~${formatUSD(calc.diff, 0)}`} emphasis />
        <StatTile label={`${years}-Year Total Rent`} value={formatUSD(calc.totalRentPaid, 0)} />
        <StatTile label="Net Buy Cost (After Equity)" value={formatUSD(calc.netBuyCost, 0)} subtext={`Est. Equity: ${formatUSD(calc.netEquity, 0)}`} />
      </div>
    </div>
  );
}

export function FreelanceTaxCalculator() {
  const [gross1099, setGross1099] = useState(95000);
  const [expenses, setExpenses] = useState(12000);
  const [filing, setFiling] = useState<'single' | 'married'>('single');
  const [stateRate, setStateRate] = useState(5);

  const calc = useMemo(() => {
    const netProfit = Math.max(0, gross1099 - expenses);
    const seTaxable = netProfit * 0.9235;
    const seTax = seTaxable * 0.153;
    const halfSeDeduction = seTax / 2;
    const stdDeduction = filing === 'single' ? 14600 : 29200;
    const qbiDeduction = Math.max(0, (netProfit - halfSeDeduction) * 0.2);
    const federalTaxable = Math.max(0, netProfit - halfSeDeduction - stdDeduction - qbiDeduction);

    // Simplified progressive US federal brackets estimate
    const effFedRate = federalTaxable > 100000 ? 0.19 : federalTaxable > 47000 ? 0.15 : 0.11;
    const fedTax = federalTaxable * effFedRate;
    const stateTax = netProfit * (stateRate / 100);
    const totalTax = seTax + fedTax + stateTax;
    const quarterlyPayment = totalTax / 4;
    const takeHome = netProfit - totalTax;

    return { netProfit, seTax, fedTax, stateTax, totalTax, quarterlyPayment, takeHome };
  }, [gross1099, expenses, filing, stateRate]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div>
          <label htmlFor="ft-g" className="block text-xs font-medium text-slate-600 mb-1.5">1099 Gross Income ($)</label>
          <input id="ft-g" type="number" min={0} step={2500} value={gross1099} onChange={(e) => setGross1099(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="ft-e" className="block text-xs font-medium text-slate-600 mb-1.5">Business Expenses ($)</label>
          <input id="ft-e" type="number" min={0} step={500} value={expenses} onChange={(e) => setExpenses(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="ft-f" className="block text-xs font-medium text-slate-600 mb-1.5">Filing Status</label>
          <select id="ft-f" value={filing} onChange={(e) => setFiling(e.target.value as 'single' | 'married')} className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white">
            <option value="single">Single</option>
            <option value="married">Married Jointly</option>
          </select>
        </div>
        <div>
          <label htmlFor="ft-s" className="block text-xs font-medium text-slate-600 mb-1.5">State Tax (%)</label>
          <input id="ft-s" type="number" min={0} max={14} step={0.5} value={stateRate} onChange={(e) => setStateRate(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <StatTile label="Quarterly IRS Estimate" value={formatUSD(calc.quarterlyPayment, 0)} subtext="Every 3 months" emphasis />
        <StatTile label="Self-Employment Tax" value={formatUSD(calc.seTax, 0)} subtext="15.3% Social Sec + Medicare" />
        <StatTile label="Total Est. Tax" value={formatUSD(calc.totalTax, 0)} subtext={`Fed ${formatUSD(calc.fedTax, 0)} + State ${formatUSD(calc.stateTax, 0)}`} />
        <StatTile label="Net Take-Home" value={formatUSD(calc.takeHome, 0)} />
      </div>
    </div>
  );
}

export function DiscountMarginCalculator() {
  const [mode, setMode] = useState<'discount' | 'margin'>('discount');
  const [origPrice, setOrigPrice] = useState(120);
  const [discPct, setDiscPct] = useState(25);
  const [cost, setCost] = useState(40);
  const [sellPrice, setSellPrice] = useState(75);

  const profit = sellPrice - cost;
  const marginPct = sellPrice > 0 ? (profit / sellPrice) * 100 : 0;
  const markupPct = cost > 0 ? (profit / cost) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200">
        <button type="button" onClick={() => setMode('discount')} className={`px-3.5 py-2 text-xs font-semibold rounded-lg ${mode === 'discount' ? 'bg-white shadow-xs text-slate-900' : 'text-slate-600'}`}>
          Shopping Discount
        </button>
        <button type="button" onClick={() => setMode('margin')} className={`px-3.5 py-2 text-xs font-semibold rounded-lg ${mode === 'margin' ? 'bg-white shadow-xs text-slate-900' : 'text-slate-600'}`}>
          Business Profit Margin
        </button>
      </div>

      {mode === 'discount' ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="dm-op" className="block text-xs font-medium text-slate-600 mb-1.5">Original Price ($)</label>
              <input id="dm-op" type="number" min={0} value={origPrice} onChange={(e) => setOrigPrice(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
            </div>
            <div>
              <label htmlFor="dm-dp" className="block text-xs font-medium text-slate-600 mb-1.5">Discount (%)</label>
              <input id="dm-dp" type="number" min={0} max={100} value={discPct} onChange={(e) => setDiscPct(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <StatTile label="Final Sale Price" value={formatUSD(origPrice * (1 - discPct / 100))} emphasis />
            <StatTile label="You Save" value={formatUSD((origPrice * discPct) / 100)} />
          </div>
        </>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="dm-c" className="block text-xs font-medium text-slate-600 mb-1.5">Product Cost ($)</label>
              <input id="dm-c" type="number" min={0} value={cost} onChange={(e) => setCost(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
            </div>
            <div>
              <label htmlFor="dm-sp" className="block text-xs font-medium text-slate-600 mb-1.5">Selling Price ($)</label>
              <input id="dm-sp" type="number" min={0} value={sellPrice} onChange={(e) => setSellPrice(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <StatTile label="Profit Margin" value={`${marginPct.toFixed(1)}%`} emphasis />
            <StatTile label="Markup Percentage" value={`${markupPct.toFixed(1)}%`} />
            <StatTile label="Net Profit per Unit" value={formatUSD(profit)} />
          </div>
        </>
      )}
    </div>
  );
}

export function InflationRoiCalculator() {
  const [amount, setAmount] = useState(10000);
  const [finalAmount, setFinalAmount] = useState(16500);
  const [inflationRate, setInflationRate] = useState(3.1);
  const [years, setYears] = useState(10);

  const purchasingPower = amount / Math.pow(1 + inflationRate / 100, years);
  const futureEquivalent = amount * Math.pow(1 + inflationRate / 100, years);
  const roiPct = amount > 0 ? ((finalAmount - amount) / amount) * 100 : 0;
  const cagrPct = amount > 0 && years > 0 ? (Math.pow(finalAmount / amount, 1 / years) - 1) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div>
          <label htmlFor="ir-a" className="block text-xs font-medium text-slate-600 mb-1.5">Initial Amount ($)</label>
          <input id="ir-a" type="number" min={1} value={amount} onChange={(e) => setAmount(Number(e.target.value) || 1)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="ir-f" className="block text-xs font-medium text-slate-600 mb-1.5">Ending Value (for ROI $)</label>
          <input id="ir-f" type="number" min={0} value={finalAmount} onChange={(e) => setFinalAmount(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="ir-inf" className="block text-xs font-medium text-slate-600 mb-1.5">Inflation Rate (%/yr)</label>
          <input id="ir-inf" type="number" min={0} max={25} step={0.1} value={inflationRate} onChange={(e) => setInflationRate(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="ir-y" className="block text-xs font-medium text-slate-600 mb-1.5">Years</label>
          <input id="ir-y" type="number" min={1} max={60} value={years} onChange={(e) => setYears(Number(e.target.value) || 1)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <StatTile label="Total ROI" value={`${roiPct.toFixed(1)}%`} subtext={`Gain: ${formatUSD(finalAmount - amount, 0)}`} emphasis />
        <StatTile label="Annualized (CAGR)" value={`${cagrPct.toFixed(2)}%`} />
        <StatTile label={`Value in ${years} Yrs (Today's $)`} value={formatUSD(purchasingPower, 0)} subtext="Real buying power" />
        <StatTile label="Cost Equivalent Later" value={formatUSD(futureEquivalent, 0)} subtext={`At ${inflationRate}% inflation`} />
      </div>
    </div>
  );
}

export function CdSavingsCalculator() {
  const [deposit, setDeposit] = useState(15000);
  const [monthlyAdd, setMonthlyAdd] = useState(250);
  const [apy, setApy] = useState(4.65);
  const [months, setMonths] = useState(24);

  const calc = useMemo(() => {
    const monthlyRate = Math.pow(1 + apy / 100, 1 / 12) - 1;
    let bal = deposit;
    for (let i = 0; i < months; i++) {
      bal = bal * (1 + monthlyRate) + monthlyAdd;
    }
    const totalAdded = deposit + monthlyAdd * months;
    const interest = Math.max(0, bal - totalAdded);
    return { bal, totalAdded, interest };
  }, [deposit, monthlyAdd, apy, months]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div>
          <label htmlFor="cd-d" className="block text-xs font-medium text-slate-600 mb-1.5">Initial Deposit ($)</label>
          <input id="cd-d" type="number" min={0} step={500} value={deposit} onChange={(e) => setDeposit(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="cd-m" className="block text-xs font-medium text-slate-600 mb-1.5">Monthly Addition ($)</label>
          <input id="cd-m" type="number" min={0} step={50} value={monthlyAdd} onChange={(e) => setMonthlyAdd(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="cd-a" className="block text-xs font-medium text-slate-600 mb-1.5">APY (%)</label>
          <input id="cd-a" type="number" min={0} max={20} step={0.05} value={apy} onChange={(e) => setApy(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="cd-t" className="block text-xs font-medium text-slate-600 mb-1.5">Term (Months)</label>
          <input id="cd-t" type="number" min={1} max={360} value={months} onChange={(e) => setMonths(Number(e.target.value) || 1)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatTile label="Maturity Balance" value={formatUSD(calc.bal)} emphasis />
        <StatTile label="Interest Earned" value={formatUSD(calc.interest)} />
        <StatTile label="Total Principal" value={formatUSD(calc.totalAdded)} />
      </div>
    </div>
  );
}

export function FuelCostCalculator() {
  const [miles, setMiles] = useState(420);
  const [mpg, setMpg] = useState(28);
  const [gasPrice, setGasPrice] = useState(3.45);
  const [riders, setRiders] = useState(2);
  const [roundTrip, setRoundTrip] = useState(true);

  const totalMiles = roundTrip ? miles * 2 : miles;
  const gallons = mpg > 0 ? totalMiles / mpg : 0;
  const totalCost = gallons * gasPrice;
  const perPerson = riders > 0 ? totalCost / riders : totalCost;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div>
          <label htmlFor="fc-mi" className="block text-xs font-medium text-slate-600 mb-1.5">One-Way Distance (Miles)</label>
          <input id="fc-mi" type="number" min={0} value={miles} onChange={(e) => setMiles(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="fc-mpg" className="block text-xs font-medium text-slate-600 mb-1.5">Vehicle Efficiency (MPG)</label>
          <input id="fc-mpg" type="number" min={1} value={mpg} onChange={(e) => setMpg(Number(e.target.value) || 1)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="fc-gp" className="block text-xs font-medium text-slate-600 mb-1.5">Gas Price ($/gallon)</label>
          <input id="fc-gp" type="number" min={0} step={0.05} value={gasPrice} onChange={(e) => setGasPrice(Number(e.target.value) || 0)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
        <div>
          <label htmlFor="fc-rd" className="block text-xs font-medium text-slate-600 mb-1.5">Passengers Splitting</label>
          <input id="fc-rd" type="number" min={1} max={15} value={riders} onChange={(e) => setRiders(Number(e.target.value) || 1)} className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300" />
        </div>
      </div>

      <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700">
        <input type="checkbox" checked={roundTrip} onChange={(e) => setRoundTrip(e.target.checked)} className="rounded border-slate-300 accent-blue-700" />
        <span>Calculate as Round Trip ({totalMiles.toLocaleString()} miles total)</span>
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatTile label="Total Gas Cost" value={formatUSD(totalCost)} emphasis />
        <StatTile label="Cost Per Person" value={formatUSD(perPerson)} />
        <StatTile label="Fuel Needed" value={`${gallons.toFixed(1)} gal`} subtext={`${(totalCost / Math.max(1, totalMiles)).toFixed(2)} $/mile`} />
      </div>
    </div>
  );
}
