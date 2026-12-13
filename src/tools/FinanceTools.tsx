import { useMemo, useState } from 'react';
import { CopyButton, ResetButton, StatTile, formatUSD } from '../components/ToolControls';

export function MortgageCalculator() {
  const [homePrice, setHomePrice] = useState(425000);
  const [downPercent, setDownPercent] = useState(20);
  const [termYears, setTermYears] = useState(30);
  const [interestRate, setInterestRate] = useState(6.65);
  const [propertyTaxAnnual, setPropertyTaxAnnual] = useState(4800);
  const [insuranceAnnual, setInsuranceAnnual] = useState(1650);
  const [hoaMonthly, setHoaMonthly] = useState(0);
  const [includePmi, setIncludePmi] = useState(true);

  const result = useMemo(() => {
    const price = Math.max(0, homePrice);
    const pct = Math.min(95, Math.max(0, downPercent));
    const downAmount = price * (pct / 100);
    const loanAmount = Math.max(0, price - downAmount);
    const monthlyRate = Math.max(0, interestRate) / 100 / 12;
    const n = termYears * 12;

    let pi = 0;
    if (loanAmount > 0) {
      if (monthlyRate === 0) {
        pi = loanAmount / n;
      } else {
        const factor = Math.pow(1 + monthlyRate, n);
        pi = (loanAmount * (monthlyRate * factor)) / (factor - 1);
      }
    }

    const monthlyTax = Math.max(0, propertyTaxAnnual) / 12;
    const monthlyIns = Math.max(0, insuranceAnnual) / 12;
    const pmi = includePmi && pct < 20 && loanAmount > 0 ? (loanAmount * 0.0055) / 12 : 0;
    const hoa = Math.max(0, hoaMonthly);
    const totalMonthly = pi + monthlyTax + monthlyIns + pmi + hoa;
    const totalInterest = Math.max(0, pi * n - loanAmount);
    const totalLoanPaid = pi * n;

    // First 5 years + milestone amortization preview
    const schedule: { year: number; principalPaid: number; interestPaid: number; balance: number }[] = [];
    let balance = loanAmount;
    for (let yr = 1; yr <= termYears; yr++) {
      let yrPrincipal = 0;
      let yrInterest = 0;
      for (let m = 0; m < 12; m++) {
        if (balance <= 0) break;
        const intPart = balance * monthlyRate;
        const prinPart = Math.min(balance, Math.max(0, pi - intPart));
        yrInterest += intPart;
        yrPrincipal += prinPart;
        balance = Math.max(0, balance - prinPart);
      }
      if (yr <= 5 || yr === 10 || yr === 15 || yr === 20 || yr === termYears) {
        schedule.push({ year: yr, principalPaid: yrPrincipal, interestPaid: yrInterest, balance });
      }
    }

    return {
      downAmount,
      loanAmount,
      pi,
      monthlyTax,
      monthlyIns,
      pmi,
      hoa,
      totalMonthly,
      totalInterest,
      totalLoanPaid,
      schedule,
    };
  }, [homePrice, downPercent, termYears, interestRate, propertyTaxAnnual, insuranceAnnual, hoaMonthly, includePmi]);

  const handleReset = () => {
    setHomePrice(425000);
    setDownPercent(20);
    setTermYears(30);
    setInterestRate(6.65);
    setPropertyTaxAnnual(4800);
    setInsuranceAnnual(1650);
    setHoaMonthly(0);
    setIncludePmi(true);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-4">
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
              <label htmlFor="mc-price">Home Price (USD)</label>
              <span className="font-mono tabular-nums text-slate-500">{formatUSD(homePrice, 0)}</span>
            </div>
            <input
              id="mc-price"
              type="number"
              min={10000}
              step={5000}
              value={homePrice}
              onChange={(e) => setHomePrice(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="mc-down" className="block text-xs font-medium text-slate-700 mb-1.5">
                Down Payment (%)
              </label>
              <input
                id="mc-down"
                type="number"
                min={0}
                max={95}
                step={1}
                value={downPercent}
                onChange={(e) => setDownPercent(Number(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <div className="mt-1 text-xs text-slate-500 font-mono tabular-nums">
                {formatUSD(result.downAmount, 0)} down
              </div>
            </div>
            <div>
              <label htmlFor="mc-rate" className="block text-xs font-medium text-slate-700 mb-1.5">
                Interest Rate (%)
              </label>
              <input
                id="mc-rate"
                type="number"
                min={0}
                max={20}
                step={0.05}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-slate-700 mb-1.5">Loan Term</span>
            <div className="grid grid-cols-3 gap-2">
              {[30, 20, 15].map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setTermYears(yr)}
                  className={`py-2.5 text-xs font-semibold rounded-lg border transition-colors min-h-[42px] ${
                    termYears === yr
                      ? 'bg-blue-700 border-blue-700 text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {yr}-Year Fixed
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label htmlFor="mc-tax" className="block text-xs font-medium text-slate-700 mb-1.5">
                Property Tax / yr
              </label>
              <input
                id="mc-tax"
                type="number"
                min={0}
                step={100}
                value={propertyTaxAnnual}
                onChange={(e) => setPropertyTaxAnnual(Number(e.target.value) || 0)}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label htmlFor="mc-ins" className="block text-xs font-medium text-slate-700 mb-1.5">
                Insurance / yr
              </label>
              <input
                id="mc-ins"
                type="number"
                min={0}
                step={50}
                value={insuranceAnnual}
                onChange={(e) => setInsuranceAnnual(Number(e.target.value) || 0)}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label htmlFor="mc-hoa" className="block text-xs font-medium text-slate-700 mb-1.5">
                HOA / month
              </label>
              <input
                id="mc-hoa"
                type="number"
                min={0}
                step={25}
                value={hoaMonthly}
                onChange={(e) => setHoaMonthly(Number(e.target.value) || 0)}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={includePmi}
              onChange={(e) => setIncludePmi(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
            />
            <span>Include estimated PMI when down payment is under 20%</span>
          </label>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <StatTile
              label="Estimated Monthly Payment"
              value={formatUSD(result.totalMonthly)}
              subtext={`Loan amount: ${formatUSD(result.loanAmount, 0)}`}
              emphasis
            />
            <StatTile
              label="Total Interest Over Loan"
              value={formatUSD(result.totalInterest, 0)}
              subtext={`Total P&I paid: ${formatUSD(result.totalLoanPaid, 0)}`}
            />
          </div>

          <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">Monthly Payment Breakdown</h3>
              <div className="flex items-center gap-2">
                <CopyButton
                  text={`Estimated US Mortgage Payment: ${formatUSD(result.totalMonthly)}/mo (P&I: ${formatUSD(result.pi)}, Tax: ${formatUSD(result.monthlyTax)}, Insurance: ${formatUSD(result.monthlyIns)}, PMI: ${formatUSD(result.pmi)}, HOA: ${formatUSD(result.hoa)})`}
                  label="Copy Summary"
                />
                <ResetButton onClick={handleReset} />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-slate-100">
                {result.totalMonthly > 0 && (
                  <>
                    <div
                      className="bg-blue-700"
                      style={{ width: `${(result.pi / result.totalMonthly) * 100}%` }}
                      title="Principal & Interest"
                    />
                    <div
                      className="bg-sky-400"
                      style={{ width: `${(result.monthlyTax / result.totalMonthly) * 100}%` }}
                      title="Property Taxes"
                    />
                    <div
                      className="bg-emerald-500"
                      style={{ width: `${(result.monthlyIns / result.totalMonthly) * 100}%` }}
                      title="Insurance"
                    />
                    <div
                      className="bg-amber-400"
                      style={{ width: `${((result.pmi + result.hoa) / result.totalMonthly) * 100}%` }}
                      title="PMI & HOA"
                    />
                  </>
                )}
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-xs bg-blue-700" /> P&amp;I
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-xs bg-sky-400" /> Taxes
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-xs bg-emerald-500" /> Insurance
                </span>
                {(result.pmi > 0 || result.hoa > 0) && (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-xs bg-amber-400" /> PMI / HOA
                  </span>
                )}
              </div>
            </div>

            <div className="divide-y divide-slate-100 text-sm">
              {[
                { label: 'Principal & Interest (P&I)', val: result.pi },
                { label: 'Property Taxes', val: result.monthlyTax },
                { label: 'Homeowners Insurance', val: result.monthlyIns },
                { label: 'Private Mortgage Insurance (PMI)', val: result.pmi },
                { label: 'HOA Dues', val: result.hoa },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between py-2.5">
                  <span className="text-slate-600">{row.label}</span>
                  <span className="font-mono tabular-nums font-medium text-slate-900">
                    {formatUSD(row.val)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
              Amortization Milestones
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2.5 px-4 font-medium">Year</th>
                    <th className="py-2.5 px-4 font-medium text-right">Principal (Yr)</th>
                    <th className="py-2.5 px-4 font-medium text-right">Interest (Yr)</th>
                    <th className="py-2.5 px-4 font-medium text-right">Remaining Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                  {result.schedule.map((row) => (
                    <tr key={row.year} className="hover:bg-slate-50/80">
                      <td className="py-2 px-4 text-slate-900 font-medium">Year {row.year}</td>
                      <td className="py-2 px-4 text-right text-slate-700">{formatUSD(row.principalPaid, 0)}</td>
                      <td className="py-2 px-4 text-right text-slate-700">{formatUSD(row.interestPaid, 0)}</td>
                      <td className="py-2 px-4 text-right text-slate-900 font-semibold">{formatUSD(row.balance, 0)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SalaryHourlyCalculator() {
  const [mode, setMode] = useState<'salary' | 'hourly'>('salary');
  const [amount, setAmount] = useState(75000);
  const [hoursPerWeek, setHoursPerWeek] = useState(40);
  const [weeksPerYear, setWeeksPerYear] = useState(52);
  const [taxRate, setTaxRate] = useState(22);

  const calc = useMemo(() => {
    const totalHours = Math.max(1, hoursPerWeek) * Math.max(1, weeksPerYear);
    const annualGross = mode === 'salary' ? Math.max(0, amount) : Math.max(0, amount) * totalHours;
    const hourlyGross = annualGross / totalHours;
    const taxMult = 1 - Math.min(80, Math.max(0, taxRate)) / 100;

    const weeklyGross = annualGross / Math.max(1, weeksPerYear);
    const semiMonthlyGross = annualGross / 24;
    return {
      annualGross,
      hourlyGross,
      weeklyGross,
      weeklyNet: weeklyGross * taxMult,
      biweeklyGross: annualGross / 26,
      semiMonthlyGross,
      semiMonthlyNet: semiMonthlyGross * taxMult,
      monthlyGross: annualGross / 12,
      annualNet: annualGross * taxMult,
      biweeklyNet: (annualGross * taxMult) / 26,
      monthlyNet: (annualGross * taxMult) / 12,
      hourlyNet: hourlyGross * taxMult,
      totalHours,
    };
  }, [mode, amount, hoursPerWeek, weeksPerYear, taxRate]);

  const switchMode = (next: 'salary' | 'hourly') => {
    if (next === mode) return;
    setMode(next);
    setAmount(next === 'salary' ? Math.round(calc.annualGross) : Number(calc.hourlyGross.toFixed(2)));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200">
          <button
            type="button"
            onClick={() => switchMode('salary')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              mode === 'salary' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Annual Salary → Hourly
          </button>
          <button
            type="button"
            onClick={() => switchMode('hourly')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              mode === 'hourly' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Hourly Wage → Salary
          </button>
        </div>

        <div className="flex items-center gap-2">
          <CopyButton
            text={`Annual: ${formatUSD(calc.annualGross)} | Hourly: ${formatUSD(calc.hourlyGross)} | Bi-Weekly: ${formatUSD(calc.biweeklyGross)} | Monthly: ${formatUSD(calc.monthlyGross)}`}
            label="Copy Pay Breakdown"
          />
          <ResetButton
            onClick={() => {
              setMode('salary');
              setAmount(75000);
              setHoursPerWeek(40);
              setWeeksPerYear(52);
              setTaxRate(22);
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="sal-amt" className="block text-xs font-medium text-slate-700 mb-1.5">
            {mode === 'salary' ? 'Annual Salary (USD)' : 'Hourly Rate (USD)'}
          </label>
          <input
            id="sal-amt"
            type="number"
            min={0}
            step={mode === 'salary' ? 1000 : 0.5}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value) || 0)}
            className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label htmlFor="sal-hrs" className="block text-xs font-medium text-slate-700 mb-1.5">
            Hours per Week
          </label>
          <input
            id="sal-hrs"
            type="number"
            min={1}
            max={120}
            value={hoursPerWeek}
            onChange={(e) => setHoursPerWeek(Number(e.target.value) || 1)}
            className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label htmlFor="sal-wks" className="block text-xs font-medium text-slate-700 mb-1.5">
            Paid Weeks per Year
          </label>
          <input
            id="sal-wks"
            type="number"
            min={1}
            max={52}
            value={weeksPerYear}
            onChange={(e) => setWeeksPerYear(Number(e.target.value) || 1)}
            className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label htmlFor="sal-tax" className="block text-xs font-medium text-slate-700 mb-1.5">
            Est. Tax Withholding (%)
          </label>
          <input
            id="sal-tax"
            type="number"
            min={0}
            max={65}
            value={taxRate}
            onChange={(e) => setTaxRate(Number(e.target.value) || 0)}
            className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-500">Quick Benchmarks:</span>
        {(mode === 'salary'
          ? [50000, 65000, 75000, 100000, 125000, 150000]
          : [20, 25, 35, 45, 60, 75]
        ).map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => setAmount(preset)}
            className={`px-3 py-1.5 text-xs font-mono tabular-nums rounded-lg border transition-colors ${
              amount === preset
                ? 'bg-blue-50 border-blue-300 text-blue-800 font-semibold'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {mode === 'salary' ? `$${(preset / 1000).toFixed(0)}k/yr` : `$${preset}/hr`}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatTile
          label={mode === 'salary' ? 'Hourly Rate (Gross)' : 'Annual Salary (Gross)'}
          value={mode === 'salary' ? formatUSD(calc.hourlyGross) : formatUSD(calc.annualGross)}
          subtext={`Based on ${calc.totalHours.toLocaleString('en-US')} hrs/year`}
          emphasis
        />
        <StatTile
          label="Bi-Weekly Paycheck (26/yr)"
          value={formatUSD(calc.biweeklyGross)}
          subtext={`Est. take-home: ${formatUSD(calc.biweeklyNet)}`}
        />
        <StatTile
          label="Monthly Income (Gross)"
          value={formatUSD(calc.monthlyGross)}
          subtext={`Est. take-home: ${formatUSD(calc.monthlyNet)}`}
        />
      </div>

      <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
              <th className="py-2.5 px-4 font-semibold">Pay Period</th>
              <th className="py-2.5 px-4 font-semibold text-right">Gross (Pre-Tax)</th>
              <th className="py-2.5 px-4 font-semibold text-right">Est. Net ({taxRate}% Tax)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
            {[
              { name: 'Hourly', gross: calc.hourlyGross, net: calc.hourlyNet },
              { name: 'Weekly', gross: calc.weeklyGross, net: calc.weeklyNet },
              { name: 'Bi-Weekly (26 paychecks)', gross: calc.biweeklyGross, net: calc.biweeklyNet },
              { name: 'Semi-Monthly (24 paychecks)', gross: calc.semiMonthlyGross, net: calc.semiMonthlyNet },
              { name: 'Monthly', gross: calc.monthlyGross, net: calc.monthlyNet },
              { name: 'Annual', gross: calc.annualGross, net: calc.annualNet },
            ].map((row) => (
              <tr key={row.name} className="hover:bg-slate-50/80">
                <td className="py-2.5 px-4 font-sans text-slate-700 font-medium">{row.name}</td>
                <td className="py-2.5 px-4 text-right text-slate-900">{formatUSD(row.gross)}</td>
                <td className="py-2.5 px-4 text-right text-blue-700 font-semibold">{formatUSD(row.net)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function TipCalculator() {
  const [bill, setBill] = useState(86.5);
  const [tipPct, setTipPct] = useState(20);
  const [taxPct, setTaxPct] = useState(0);
  const [people, setPeople] = useState(2);

  const res = useMemo(() => {
    const subtotal = Math.max(0, bill);
    const taxAmt = subtotal * (Math.max(0, taxPct) / 100);
    const tipAmt = subtotal * (Math.max(0, tipPct) / 100);
    const grandTotal = subtotal + taxAmt + tipAmt;
    const count = Math.max(1, Math.round(people || 1));
    return {
      taxAmt,
      tipAmt,
      grandTotal,
      perPersonTotal: grandTotal / count,
      perPersonTip: tipAmt / count,
    };
  }, [bill, tipPct, taxPct, people]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label htmlFor="tip-bill" className="block text-xs font-medium text-slate-700 mb-1.5">
              Bill Subtotal (USD)
            </label>
            <input
              id="tip-bill"
              type="number"
              min={0}
              step={0.5}
              value={bill}
              onChange={(e) => setBill(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 text-base font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1.5">
              <span>Tip Percentage</span>
              <span className="font-mono tabular-nums text-blue-700">{tipPct}%</span>
            </div>
            <div className="grid grid-cols-5 gap-2 mb-2">
              {[15, 18, 20, 22, 25].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => setTipPct(pct)}
                  className={`py-2.5 text-xs font-semibold rounded-lg border transition-colors min-h-[42px] font-mono tabular-nums ${
                    tipPct === pct
                      ? 'bg-blue-700 border-blue-700 text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>
            <input
              aria-label="Custom tip percentage"
              type="range"
              min={0}
              max={40}
              value={tipPct}
              onChange={(e) => setTipPct(Number(e.target.value))}
              className="w-full accent-blue-700"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="tip-people" className="block text-xs font-medium text-slate-700 mb-1.5">
                Split Between (People)
              </label>
              <input
                id="tip-people"
                type="number"
                min={1}
                max={50}
                value={people}
                onChange={(e) => setPeople(Math.max(1, Number(e.target.value) || 1))}
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label htmlFor="tip-tax" className="block text-xs font-medium text-slate-700 mb-1.5">
                Sales Tax (%) Optional
              </label>
              <input
                id="tip-tax"
                type="number"
                min={0}
                max={20}
                step={0.25}
                value={taxPct}
                onChange={(e) => setTaxPct(Number(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <StatTile
              label={people > 1 ? 'Total Per Person' : 'Total Bill With Tip'}
              value={formatUSD(res.perPersonTotal)}
              subtext={people > 1 ? `Total bill: ${formatUSD(res.grandTotal)}` : `Tip included: ${formatUSD(res.tipAmt)}`}
              emphasis
            />
            <StatTile
              label={people > 1 ? 'Tip Per Person' : 'Total Tip Amount'}
              value={formatUSD(people > 1 ? res.perPersonTip : res.tipAmt)}
              subtext={`Total tip (${tipPct}%): ${formatUSD(res.tipAmt)}`}
            />
          </div>

          <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2.5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Subtotal</span>
              <span className="font-mono tabular-nums text-slate-900">{formatUSD(bill)}</span>
            </div>
            {taxPct > 0 && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Sales Tax ({taxPct}%)</span>
                <span className="font-mono tabular-nums text-slate-900">{formatUSD(res.taxAmt)}</span>
              </div>
            )}
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Tip ({tipPct}%)</span>
              <span className="font-mono tabular-nums text-slate-900">{formatUSD(res.tipAmt)}</span>
            </div>
            <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-base font-semibold">
              <span className="text-slate-900">Grand Total</span>
              <span className="font-mono tabular-nums text-blue-700">{formatUSD(res.grandTotal)}</span>
            </div>
            <div className="pt-2 flex items-center gap-2">
              <CopyButton
                text={`Bill: ${formatUSD(bill)} | Tip (${tipPct}%): ${formatUSD(res.tipAmt)} | Total: ${formatUSD(res.grandTotal)}${people > 1 ? ` (${formatUSD(res.perPersonTotal)} each for ${people} people)` : ''}`}
                label="Copy Split"
              />
              <ResetButton
                onClick={() => {
                  setBill(86.5);
                  setTipPct(20);
                  setTaxPct(0);
                  setPeople(2);
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState(10000);
  const [monthlyContrib, setMonthlyContrib] = useState(500);
  const [annualRate, setAnnualRate] = useState(8);
  const [years, setYears] = useState(15);
  const [compoundsPerYear, setCompoundsPerYear] = useState(12);

  const data = useMemo(() => {
    const P = Math.max(0, principal);
    const PMT = Math.max(0, monthlyContrib);
    const r = Math.max(0, annualRate) / 100;
    const t = Math.min(60, Math.max(1, years));
    const n = compoundsPerYear;

    const rows: { year: number; totalDeposited: number; balance: number; interestEarned: number }[] = [];
    let balance = P;
    let totalDeposited = P;

    for (let yr = 1; yr <= t; yr++) {
      // Simulate month by month with compound frequency
      for (let m = 1; m <= 12; m++) {
        if (n === 12) {
          balance = balance * (1 + r / 12) + PMT;
        } else if (n === 365) {
          const dailyFactor = Math.pow(1 + r / 365, 365 / 12);
          balance = balance * dailyFactor + PMT;
        } else if (n === 4) {
          balance += PMT;
          if (m % 3 === 0) {
            balance *= 1 + r / 4;
          }
        } else {
          balance += PMT;
          if (m === 12) {
            balance *= 1 + r;
          }
        }
        totalDeposited += PMT;
      }
      rows.push({
        year: yr,
        totalDeposited,
        balance,
        interestEarned: Math.max(0, balance - totalDeposited),
      });
    }

    const finalRow = rows[rows.length - 1] || {
      totalDeposited: P,
      balance: P,
      interestEarned: 0,
    };

    return {
      finalBalance: finalRow.balance,
      totalDeposited: finalRow.totalDeposited,
      totalInterest: finalRow.interestEarned,
      rows,
    };
  }, [principal, monthlyContrib, annualRate, years, compoundsPerYear]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <label htmlFor="ci-prin" className="block text-xs font-medium text-slate-700 mb-1.5">
            Initial Deposit ($)
          </label>
          <input
            id="ci-prin"
            type="number"
            min={0}
            step={500}
            value={principal}
            onChange={(e) => setPrincipal(Number(e.target.value) || 0)}
            className="w-full px-3 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label htmlFor="ci-pmt" className="block text-xs font-medium text-slate-700 mb-1.5">
            Monthly Addition ($)
          </label>
          <input
            id="ci-pmt"
            type="number"
            min={0}
            step={50}
            value={monthlyContrib}
            onChange={(e) => setMonthlyContrib(Number(e.target.value) || 0)}
            className="w-full px-3 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label htmlFor="ci-rate" className="block text-xs font-medium text-slate-700 mb-1.5">
            Annual Return (%)
          </label>
          <input
            id="ci-rate"
            type="number"
            min={0}
            max={40}
            step={0.25}
            value={annualRate}
            onChange={(e) => setAnnualRate(Number(e.target.value) || 0)}
            className="w-full px-3 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label htmlFor="ci-yrs" className="block text-xs font-medium text-slate-700 mb-1.5">
            Years to Grow
          </label>
          <input
            id="ci-yrs"
            type="number"
            min={1}
            max={60}
            value={years}
            onChange={(e) => setYears(Math.min(60, Math.max(1, Number(e.target.value) || 1)))}
            className="w-full px-3 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label htmlFor="ci-freq" className="block text-xs font-medium text-slate-700 mb-1.5">
            Compounding
          </label>
          <select
            id="ci-freq"
            value={compoundsPerYear}
            onChange={(e) => setCompoundsPerYear(Number(e.target.value))}
            className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value={365}>Daily</option>
            <option value={12}>Monthly</option>
            <option value={4}>Quarterly</option>
            <option value={1}>Annually</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatTile
          label={`Future Value (Year ${years})`}
          value={formatUSD(data.finalBalance, 0)}
          subtext={`Principal + contributions + interest`}
          emphasis
        />
        <StatTile
          label="Total Contributions"
          value={formatUSD(data.totalDeposited, 0)}
          subtext={`${((data.totalDeposited / Math.max(1, data.finalBalance)) * 100).toFixed(1)}% of ending balance`}
        />
        <StatTile
          label="Total Interest Earned"
          value={formatUSD(data.totalInterest, 0)}
          subtext={`${((data.totalInterest / Math.max(1, data.finalBalance)) * 100).toFixed(1)}% compound growth`}
        />
      </div>

      <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
        <div className="flex justify-between text-xs text-slate-600">
          <span>Your Contributions ({((data.totalDeposited / Math.max(1, data.finalBalance)) * 100).toFixed(0)}%)</span>
          <span>Compound Interest ({((data.totalInterest / Math.max(1, data.finalBalance)) * 100).toFixed(0)}%)</span>
        </div>
        <div className="h-3 w-full rounded-full overflow-hidden flex bg-slate-100">
          <div
            className="bg-slate-800"
            style={{ width: `${(data.totalDeposited / Math.max(1, data.finalBalance)) * 100}%` }}
          />
          <div
            className="bg-emerald-500"
            style={{ width: `${(data.totalInterest / Math.max(1, data.finalBalance)) * 100}%` }}
          />
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-700">Year-by-Year Growth Schedule</span>
          <CopyButton
            text={`After ${years} years at ${annualRate}%: Total Balance ${formatUSD(data.finalBalance, 0)} (Deposited: ${formatUSD(data.totalDeposited, 0)}, Interest: ${formatUSD(data.totalInterest, 0)})`}
            label="Copy Projection"
          />
        </div>
        <div className="max-h-72 overflow-y-auto">
          <table className="w-full text-xs text-left">
            <thead className="sticky top-0 bg-white border-b border-slate-200 text-slate-500">
              <tr>
                <th className="py-2.5 px-4 font-medium">Year</th>
                <th className="py-2.5 px-4 font-medium text-right">Total Deposited</th>
                <th className="py-2.5 px-4 font-medium text-right">Total Interest</th>
                <th className="py-2.5 px-4 font-medium text-right">Ending Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
              {data.rows.map((row) => (
                <tr key={row.year} className="hover:bg-slate-50/80">
                  <td className="py-2 px-4 text-slate-900 font-medium">Year {row.year}</td>
                  <td className="py-2 px-4 text-right text-slate-600">{formatUSD(row.totalDeposited, 0)}</td>
                  <td className="py-2 px-4 text-right text-emerald-700">{formatUSD(row.interestEarned, 0)}</td>
                  <td className="py-2 px-4 text-right text-slate-900 font-semibold">{formatUSD(row.balance, 0)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function PercentageCalculator() {
  const [p1, setP1] = useState(20);
  const [v1, setV1] = useState(250);

  const [x2, setX2] = useState(45);
  const [y2, setY2] = useState(180);

  const [from3, setFrom3] = useState(120);
  const [to3, setTo3] = useState(150);

  const res1 = (p1 / 100) * v1;
  const res2 = y2 !== 0 ? (x2 / y2) * 100 : 0;
  const res3 = from3 !== 0 ? ((to3 - from3) / Math.abs(from3)) * 100 : 0;

  return (
    <div className="space-y-4">
      <div className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-700">
          <span>What is</span>
          <input
            aria-label="Percentage value"
            type="number"
            value={p1}
            onChange={(e) => setP1(Number(e.target.value) || 0)}
            className="w-24 px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <span>% of</span>
          <input
            aria-label="Base number"
            type="number"
            value={v1}
            onChange={(e) => setV1(Number(e.target.value) || 0)}
            className="w-28 px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <span>?</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-xl font-bold font-mono tabular-nums text-blue-700">
            {Number(res1.toFixed(4)).toLocaleString('en-US')}
          </div>
          <CopyButton text={String(Number(res1.toFixed(4)))} />
        </div>
      </div>

      <div className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-700">
          <input
            aria-label="Part value"
            type="number"
            value={x2}
            onChange={(e) => setX2(Number(e.target.value) || 0)}
            className="w-24 px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <span>is what % of</span>
          <input
            aria-label="Whole value"
            type="number"
            value={y2}
            onChange={(e) => setY2(Number(e.target.value) || 0)}
            className="w-28 px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <span>?</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-xl font-bold font-mono tabular-nums text-blue-700">
            {Number(res2.toFixed(2))}%
          </div>
          <CopyButton text={`${Number(res2.toFixed(2))}%`} />
        </div>
      </div>

      <div className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-700">
          <span>% change from</span>
          <input
            aria-label="Initial value"
            type="number"
            value={from3}
            onChange={(e) => setFrom3(Number(e.target.value) || 0)}
            className="w-24 px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <span>to</span>
          <input
            aria-label="Final value"
            type="number"
            value={to3}
            onChange={(e) => setTo3(Number(e.target.value) || 0)}
            className="w-28 px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div className="flex items-center gap-3">
          <div
            className={`text-xl font-bold font-mono tabular-nums ${
              res3 > 0 ? 'text-emerald-700' : res3 < 0 ? 'text-rose-700' : 'text-slate-900'
            }`}
          >
            {res3 > 0 ? `+${Number(res3.toFixed(2))}%` : `${Number(res3.toFixed(2))}%`}
          </div>
          <CopyButton text={`${Number(res3.toFixed(2))}%`} />
        </div>
      </div>
    </div>
  );
}

export function AutoLoanCalculator() {
  const [vehiclePrice, setVehiclePrice] = useState(36000);
  const [downPayment, setDownPayment] = useState(4000);
  const [tradeIn, setTradeIn] = useState(3000);
  const [salesTaxRate, setSalesTaxRate] = useState(6.25);
  const [fees, setFees] = useState(450);
  const [termMonths, setTermMonths] = useState(60);
  const [apr, setApr] = useState(6.49);
  const [tradeInReducesTax, setTradeInReducesTax] = useState(true);

  const calc = useMemo(() => {
    const price = Math.max(0, vehiclePrice);
    const down = Math.max(0, downPayment);
    const trade = Math.max(0, tradeIn);
    const feeAmt = Math.max(0, fees);
    const taxable = tradeInReducesTax ? Math.max(0, price - trade) : price;
    const salesTaxAmt = taxable * (Math.max(0, salesTaxRate) / 100);
    const loanPrincipal = Math.max(0, price - down - trade + salesTaxAmt + feeAmt);
    const r = Math.max(0, apr) / 100 / 12;
    const n = Math.max(1, termMonths);

    let monthlyPayment = 0;
    if (loanPrincipal > 0) {
      if (r === 0) {
        monthlyPayment = loanPrincipal / n;
      } else {
        const f = Math.pow(1 + r, n);
        monthlyPayment = (loanPrincipal * (r * f)) / (f - 1);
      }
    }

    const totalPayments = monthlyPayment * n;
    const totalInterest = Math.max(0, totalPayments - loanPrincipal);
    const totalOutOfPocket = totalPayments + down + trade;

    return {
      salesTaxAmt,
      loanPrincipal,
      monthlyPayment,
      totalInterest,
      totalPayments,
      totalOutOfPocket,
    };
  }, [vehiclePrice, downPayment, tradeIn, salesTaxRate, fees, termMonths, apr, tradeInReducesTax]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="al-price" className="block text-xs font-medium text-slate-700 mb-1.5">
                Vehicle Price ($)
              </label>
              <input
                id="al-price"
                type="number"
                min={0}
                step={500}
                value={vehiclePrice}
                onChange={(e) => setVehiclePrice(Number(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label htmlFor="al-apr" className="block text-xs font-medium text-slate-700 mb-1.5">
                Interest Rate (APR %)
              </label>
              <input
                id="al-apr"
                type="number"
                min={0}
                max={35}
                step={0.1}
                value={apr}
                onChange={(e) => setApr(Number(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="al-down" className="block text-xs font-medium text-slate-700 mb-1.5">
                Down Payment ($)
              </label>
              <input
                id="al-down"
                type="number"
                min={0}
                step={500}
                value={downPayment}
                onChange={(e) => setDownPayment(Number(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label htmlFor="al-trade" className="block text-xs font-medium text-slate-700 mb-1.5">
                Trade-In Value ($)
              </label>
              <input
                id="al-trade"
                type="number"
                min={0}
                step={500}
                value={tradeIn}
                onChange={(e) => setTradeIn(Number(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="al-tax" className="block text-xs font-medium text-slate-700 mb-1.5">
                Sales Tax (%)
              </label>
              <input
                id="al-tax"
                type="number"
                min={0}
                max={15}
                step={0.25}
                value={salesTaxRate}
                onChange={(e) => setSalesTaxRate(Number(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label htmlFor="al-fees" className="block text-xs font-medium text-slate-700 mb-1.5">
                Title &amp; Reg Fees ($)
              </label>
              <input
                id="al-fees"
                type="number"
                min={0}
                step={50}
                value={fees}
                onChange={(e) => setFees(Number(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-slate-700 mb-1.5">Loan Term (Months)</span>
            <div className="grid grid-cols-5 gap-2">
              {[36, 48, 60, 72, 84].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setTermMonths(m)}
                  className={`py-2.5 text-xs font-semibold rounded-lg border font-mono tabular-nums min-h-[42px] transition-colors ${
                    termMonths === m
                      ? 'bg-blue-700 border-blue-700 text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {m}m
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={tradeInReducesTax}
              onChange={(e) => setTradeInReducesTax(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
            />
            <span>Deduct trade-in from taxable price (uncheck in CA, MI, VA, HI, etc.)</span>
          </label>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <StatTile
              label="Estimated Monthly Payment"
              value={formatUSD(calc.monthlyPayment)}
              subtext={`${termMonths} months at ${apr}% APR`}
              emphasis
            />
            <StatTile
              label="Total Interest Paid"
              value={formatUSD(calc.totalInterest, 0)}
              subtext={`Financed loan: ${formatUSD(calc.loanPrincipal, 0)}`}
            />
          </div>

          <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600">Total Loan Principal</span>
              <span className="font-mono tabular-nums font-medium text-slate-900">{formatUSD(calc.loanPrincipal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Estimated Sales Tax ({salesTaxRate}%)</span>
              <span className="font-mono tabular-nums text-slate-900">{formatUSD(calc.salesTaxAmt)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Total of {termMonths} Payments</span>
              <span className="font-mono tabular-nums text-slate-900">{formatUSD(calc.totalPayments)}</span>
            </div>
            <div className="pt-2.5 border-t border-slate-200 flex justify-between font-semibold">
              <span className="text-slate-900">Total Cost (Vehicle + Tax + Interest)</span>
              <span className="font-mono tabular-nums text-blue-700">{formatUSD(calc.totalOutOfPocket)}</span>
            </div>

            <div className="pt-2 flex items-center gap-2">
              <CopyButton
                text={`Auto Loan Estimate: ${formatUSD(calc.monthlyPayment)}/mo for ${termMonths} months (${apr}% APR, Loan: ${formatUSD(calc.loanPrincipal, 0)}, Total Interest: ${formatUSD(calc.totalInterest, 0)})`}
                label="Copy Quote"
              />
              <ResetButton
                onClick={() => {
                  setVehiclePrice(36000);
                  setDownPayment(4000);
                  setTradeIn(3000);
                  setSalesTaxRate(6.25);
                  setFees(450);
                  setTermMonths(60);
                  setApr(6.49);
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const US_STATE_TAX_PRESETS = [
  { label: 'CA (7.25%)', rate: 7.25 },
  { label: 'TX (6.25%)', rate: 6.25 },
  { label: 'FL (6.00%)', rate: 6.0 },
  { label: 'WA (6.50%)', rate: 6.5 },
  { label: 'NY (4.00%)', rate: 4.0 },
  { label: 'NYC (8.875%)', rate: 8.875 },
  { label: 'OR / DE / NH (0%)', rate: 0 },
];

export function SalesTaxCalculator() {
  const [mode, setMode] = useState<'forward' | 'reverse'>('forward');
  const [amount, setAmount] = useState(199.99);
  const [rate, setRate] = useState(7.25);

  const calc = useMemo(() => {
    const val = Math.max(0, amount);
    const r = Math.max(0, rate) / 100;
    if (mode === 'forward') {
      const tax = val * r;
      const total = val + tax;
      return { preTax: val, tax, total };
    } else {
      const preTax = r >= 0 ? val / (1 + r) : val;
      const tax = val - preTax;
      return { preTax, tax, total: val };
    }
  }, [mode, amount, rate]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200">
          <button
            type="button"
            onClick={() => setMode('forward')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors ${
              mode === 'forward' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Add Sales Tax (Pre-Tax → Total)
          </button>
          <button
            type="button"
            onClick={() => setMode('reverse')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors ${
              mode === 'reverse' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Reverse Tax (Total → Pre-Tax)
          </button>
        </div>

        <CopyButton
          text={`Pre-Tax: ${formatUSD(calc.preTax)} | Sales Tax (${rate}%): ${formatUSD(calc.tax)} | Total: ${formatUSD(calc.total)}`}
          label="Copy Receipt"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="st-amt" className="block text-xs font-medium text-slate-700 mb-1.5">
            {mode === 'forward' ? 'Pre-Tax Item Price (USD)' : 'Final Receipt Total (USD)'}
          </label>
          <input
            id="st-amt"
            type="number"
            min={0}
            step={1}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value) || 0)}
            className="w-full px-3.5 py-2.5 text-base font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div>
          <label htmlFor="st-rate" className="block text-xs font-medium text-slate-700 mb-1.5">
            Combined State + Local Tax Rate (%)
          </label>
          <input
            id="st-rate"
            type="number"
            min={0}
            max={25}
            step={0.125}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value) || 0)}
            className="w-full px-3.5 py-2.5 text-base font-mono tabular-nums rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-500">US State Base Presets:</span>
        {US_STATE_TAX_PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setRate(p.rate)}
            className={`px-3 py-1.5 text-xs font-mono rounded-lg border transition-colors ${
              rate === p.rate
                ? 'bg-blue-50 border-blue-300 text-blue-800 font-semibold'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatTile label="Pre-Tax Subtotal" value={formatUSD(calc.preTax)} />
        <StatTile label={`Sales Tax (${rate}%)`} value={formatUSD(calc.tax)} />
        <StatTile label="Final Total Price" value={formatUSD(calc.total)} emphasis />
      </div>
    </div>
  );
}

