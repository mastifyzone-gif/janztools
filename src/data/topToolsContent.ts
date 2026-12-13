import type { ToolFaq } from './seoRoutes';

export interface TopToolEditorial {
  lastUpdated: string;
  disclaimerType?: 'finance' | 'health' | 'academic';
  howItWorksTitle: string;
  howItWorksSummary: string;
  formulaEquation: string;
  formulaVariables: string[];
  workedExampleTitle: string;
  workedExampleSteps: string[];
  workedExampleResult: string;
  whoIsThisFor: string[];
  sources: { name: string; note: string }[];
  faqs: ToolFaq[];
}

export const TOP_TOOLS_CONTENT: Record<string, TopToolEditorial> = {
  'mortgage-calculator': {
    lastUpdated: 'December 13, 2026',
    disclaimerType: 'finance',
    howItWorksTitle: 'How US Fixed-Rate Mortgage Math Works',
    howItWorksSummary:
      'A standard US fixed-rate mortgage charges the same combined Principal & Interest (P&I) amount every month over 15, 20, or 30 years. In early years, most of that check pays interest on the remaining loan principal; each passing month reduces the balance slightly so progressively more of your payment goes toward principal. ClearKit then adds monthly property taxes, homeowners insurance, HOA dues, and estimated Private Mortgage Insurance (PMI) when your down payment is below 20% to show your realistic PITI payment.',
    formulaEquation: 'M = P × [ r(1 + r)^n ] / [ (1 + r)^n − 1 ]',
    formulaVariables: [
      'M = Monthly principal and interest (P&I) payment in USD',
      'P = Loan principal (Home purchase price minus down payment)',
      'r = Monthly interest rate (Annual interest rate ÷ 12 ÷ 100)',
      'n = Total monthly payments (Loan term in years × 12)',
      'Monthly Escrow & Extras = (Annual Property Tax ÷ 12) + (Annual Insurance ÷ 12) + Monthly HOA + Monthly PMI',
    ],
    workedExampleTitle: 'Worked Example: $425,000 Home With 20% Down at 6.65% APR',
    workedExampleSteps: [
      'Home Price = $425,000 and Down Payment = 20% ($85,000), leaving a Loan Principal (P) of $340,000 and zero PMI.',
      'Convert the 6.65% annual rate to monthly rate r = 0.0665 ÷ 12 = 0.00554167 over n = 30 × 12 = 360 months.',
      'Monthly P&I = $340,000 × [0.00554167 × (1.00554167)^360] ÷ [(1.00554167)^360 − 1] = $2,182.61.',
      'Add $4,800/yr property tax ($400.00/mo) + $1,650/yr homeowners insurance ($137.50/mo) + $0 HOA.',
    ],
    workedExampleResult: 'Estimated Total Monthly PITI Payment: $2,720.11/month (with $445,738 total interest over 30 full years).',
    whoIsThisFor: [
      'First-time US homebuyers comparing 15-year vs. 30-year fixed monthly affordability under the 28/36 debt-to-income rule.',
      'Move-up buyers evaluating whether putting 20% down saves enough in eliminated PMI versus keeping extra cash reserves.',
      'Homeowners reviewing refinance quotes before locking an interest rate.',
    ],
    sources: [
      {
        name: 'Consumer Financial Protection Bureau (CFPB) — Owning a Home & Loan Estimate Guide',
        note: 'Standard PITI components and Homeowners Protection Act PMI cancellation rights at 80% / 78% LTV.',
      },
      {
        name: 'Federal Housing Finance Agency (FHFA) — Conventional Loan Structure',
        note: 'Fixed-rate monthly amortization mechanics across conforming US mortgages.',
      },
    ],
    faqs: [
      {
        question: 'What does PITI stand for in a US mortgage payment?',
        answer:
          'PITI stands for Principal, Interest, Taxes, and Insurance. Lenders look at the full PITI figure—plus any HOA fees and PMI—rather than principal and interest alone when calculating your front-end debt-to-income ratio.',
      },
      {
        question: 'When is Private Mortgage Insurance (PMI) required and when does it end?',
        answer:
          'Conventional US mortgages generally require PMI when your down payment is under 20% (over 80% loan-to-value). Under the federal Homeowners Protection Act, you can request PMI removal once scheduled or appraised equity reaches 80% LTV, and lenders must automatically terminate it at 78% LTV if you are current on payments.',
      },
      {
        question: 'How much difference does a 15-year vs. 30-year term make?',
        answer:
          'A 15-year fixed mortgage requires a higher monthly payment because principal is repaid twice as fast, yet it dramatically reduces total lifetime interest—often saving well over $150,000 on a typical US loan—and usually qualifies for a slightly lower interest rate.',
      },
      {
        question: 'Does this mortgage calculator include property taxes and HOA dues?',
        answer:
          'Yes. You can enter annual county property taxes, annual homeowners insurance, and monthly HOA dues to preview your complete monthly housing outflow alongside year-by-year amortization milestones.',
      },
      {
        question: 'Why does Year 1 pay so much more interest than principal?',
        answer:
          'Monthly interest is charged on your remaining unpaid balance (balance × monthly rate). Because the balance is highest in Year 1, interest takes the largest share initially before principal reduction accelerates in later years.',
      },
      {
        question: 'Are my home price and income inputs stored anywhere?',
        answer:
          'No. Every mortgage calculation runs locally in your browser with zero server uploads or account sign-ups.',
      },
    ],
  },
  'salary-to-hourly-calculator': {
    lastUpdated: 'December 13, 2026',
    disclaimerType: 'finance',
    howItWorksTitle: 'How US Salary-to-Hourly & Paycheck Math Works',
    howItWorksSummary:
      'In the United States, a standard full-time work year equals 40 hours per week multiplied by 52 weeks, or 2,080 paid hours per year (including paid holidays and PTO covered by your salary). ClearKit divides annual gross compensation by total paid hours for your hourly equivalent, and breaks gross and estimated after-tax pay across 52 weekly, 26 bi-weekly, 24 semi-monthly, and 12 monthly pay periods.',
    formulaEquation: 'Hourly Rate = Annual Gross Salary ÷ (Hours per Week × Paid Weeks per Year)',
    formulaVariables: [
      'Total Paid Annual Hours = Hours per Week × Paid Weeks per Year (40 × 52 = 2,080 standard)',
      'Bi-Weekly Gross Check = Annual Salary ÷ 26 (paid every two weeks)',
      'Semi-Monthly Gross Check = Annual Salary ÷ 24 (paid twice per month)',
      'Estimated Net Pay = Gross Pay × (1 − Effective Tax & Withholding %)',
    ],
    workedExampleTitle: 'Worked Example: $75,000 Annual Salary on a Standard 40-Hour Week',
    workedExampleSteps: [
      'Compute annual paid hours: 40 hours/week × 52 weeks = 2,080 hours/year.',
      'Hourly Gross Rate = $75,000 ÷ 2,080 = $36.06/hour.',
      'Bi-Weekly Gross Check (26 paydays) = $75,000 ÷ 26 = $2,884.62 gross.',
      'Applying an illustrative 22% total tax withholding estimate leaves $2,250.00 estimated bi-weekly take-home.',
    ],
    workedExampleResult: '$75,000/year equals $36.06/hour gross ($2,884.62 bi-weekly or $6,250.00/month before taxes).',
    whoIsThisFor: [
      'Job seekers comparing salaried job offers with paid time off against hourly or W-2 contract rates.',
      'Hourly workers verifying what annualized budget matches a $25–$60/hour wage.',
      'US households budgeting around 26 bi-weekly checks vs. 24 semi-monthly pay dates.',
    ],
    sources: [
      {
        name: 'U.S. Office of Personnel Management (OPM) & DOL — 2,080-Hour Annual Standard',
        note: 'Standard 52-week × 40-hour baseline used to convert between annual and hourly pay.',
      },
      {
        name: 'U.S. Department of Labor (FLSA) — Fair Labor Standards Act Pay Guidance',
        note: 'Distinction between salaried exempt roles and non-exempt hourly overtime pay rules.',
      },
    ],
    faqs: [
      {
        question: 'Why do US payroll calculators divide annual salary by 2,080 hours?',
        answer:
          'Because 52 weeks × 40 hours/week = 2,080 hours. That assumes paid vacation and paid holidays are covered inside your annual salary; if you take unpaid time off as a contractor, reduce Paid Weeks per Year accordingly.',
      },
      {
        question: 'What is the difference between bi-weekly and semi-monthly paychecks?',
        answer:
          'Bi-weekly pays every two weeks (26 paychecks per year, producing two months with three paydays). Semi-monthly pays twice a month on fixed calendar dates like the 1st and 15th (24 slightly larger paychecks per year).',
      },
      {
        question: 'How do I estimate unpaid vacation or contractor time off?',
        answer:
          'If you bill hourly without paid time off and plan to work 48 weeks per year instead of 52, set Paid Weeks per Year to 48 so your annual income reflects real billable weeks.',
      },
      {
        question: 'Does the estimated tax percentage include FICA and state taxes?',
        answer:
          'You enter a single combined effective withholding percentage (combining federal income tax, Social Security 6.2%, Medicare 1.45%, and any state/local taxes) to get a quick take-home estimate. For exact W-4 brackets, consult the IRS Tax Withholding Estimator.',
      },
      {
        question: 'Can I convert an hourly rate back to an annual salary?',
        answer:
          'Yes. Switch the toggle at the top to Hourly Wage → Salary and enter your hourly rate to see annual, monthly, bi-weekly, and weekly totals instantly.',
      },
    ],
  },
  '401k-retirement-calculator': {
    lastUpdated: 'December 13, 2026',
    disclaimerType: 'finance',
    howItWorksTitle: 'How US 401(k) Compounding & Employer Match Math Works',
    howItWorksSummary:
      'Every month, your workplace 401(k) adds two new cash streams—your payroll deferral percentage and your employer’s matching contribution—to your existing balance, then compounds the total at your expected monthly investment return. Because employer match contributions vest immediately or on a schedule as tax-advantaged retirement dollars, capturing the full match acts like an instant guaranteed return on those matched dollars before market growth even begins.',
    formulaEquation: 'B_m = B_{m−1} × (1 + r/12) + (Salary × (Employee% + Match%) ÷ 12)',
    formulaVariables: [
      'B_m = Projected 401(k) balance after month m',
      'Salary = Gross annual salary in USD',
      'Employee% = Your pre-tax or Roth 401(k) payroll deferral percentage',
      'Match% = Effective employer contribution percentage of your salary',
      'r = Expected annual nominal investment return (divided by 12 for monthly compounding)',
      '4% Safe Monthly Draw = (Final Retirement Balance × 0.04) ÷ 12',
    ],
    workedExampleTitle: 'Worked Example: Age 30 to 65 on $85,000 Salary (8% Self + 4% Match at 7%)',
    workedExampleSteps: [
      'Monthly employee deferral: ($85,000 × 8%) ÷ 12 = $566.67/month ($6,800/year, well within IRS deferral limits).',
      'Monthly employer match: ($85,000 × 4%) ÷ 12 = $283.33/month ($3,400/year), making total monthly inflows $850.00.',
      'Starting with $25,000 over 35 years (420 months) at 7% annual return (0.5833%/month) compounds to $1,816,743.',
      'Applying a 4% initial annual withdrawal guideline suggests ~$6,056/month in gross retirement income.',
    ],
    workedExampleResult: 'Projected Balance at Age 65: $1,816,743 ($263,000 your deposits, $119,000 employer match, ~$1,434,743 growth).',
    whoIsThisFor: [
      'US W-2 employees checking how boosting their deferral from 5% to 8–10% changes retirement wealth.',
      'Job candidates comparing two job offers with different employer 401(k) match percentages.',
      'Mid-career savers testing retirement age targets (62 vs. 65 vs. 67) and the 4% rule.',
    ],
    sources: [
      {
        name: 'Internal Revenue Service (IRS) — 401(k) Plan Contribution Limits & Catch-Up Rules',
        note: 'IRS standard elective deferral limit ($23,500 for 2025; plus age 50+ catch-up provisions) and employer match exclusion from employee cap.',
      },
      {
        name: 'U.S. Department of Labor (EBSA) — Savings Fitness: A Guide to Your Money and Your Financial Future',
        note: 'Employer matching principles, vesting schedules, and long-term compounding guidance.',
      },
    ],
    faqs: [
      {
        question: 'Does my employer 401(k) match count toward the annual IRS employee deferral limit?',
        answer:
          'No. The IRS elective deferral cap ($23,500 in 2025 for workers under 50) applies only to your own pre-tax and Roth employee contributions. Employer matching contributions sit under the much higher total annual additions limit.',
      },
      {
        question: 'What is a typical US employer 401(k) match?',
        answer:
          'Common US formulas match 100% of the first 3% plus 50% of the next 2% (an effective 4% total match when you contribute 5%), or a dollar-for-dollar match up to 4%–6% of salary.',
      },
      {
        question: 'What does "4% Safe Monthly Draw" mean?',
        answer:
          'Based on historical US retirement research (often called the 4% rule), withdrawing 4% of your portfolio in Year 1 of retirement—and adjusting for inflation thereafter—historically funded a 30-year retirement for balanced stock/bond portfolios. Market conditions and taxes still affect real outcomes.',
      },
      {
        question: 'Should I adjust the annual return for inflation?',
        answer:
          'Using 6%–7% typically models an inflation-adjusted ("real") return in today’s purchasing power if stocks/bonds average 9%–10% nominally and inflation runs ~2.5%–3%. Using 8%–9% shows nominal future dollars.',
      },
      {
        question: 'What happens when I exceed the annual IRS contribution cap?',
        answer:
          'The calculator highlights an informational warning whenever your salary × contribution percentage exceeds $23,500/year so you can verify eligibility for age 50+ catch-up contributions.',
      },
    ],
  },
  'auto-loan-calculator': {
    lastUpdated: 'December 13, 2026',
    disclaimerType: 'finance',
    howItWorksTitle: 'How US Auto Loan Financing & Trade-In Tax Math Works',
    howItWorksSummary:
      'Dealer monthly payment pitches often hide the real out-the-door loan balance. A US auto loan calculates interest on the net financed principal: Vehicle Price minus Down Payment and Trade-In Value, plus Sales Tax and Title/Registration/Doc Fees. Because most US states (like Texas, Florida, Illinois, and New York) tax only the price difference after trade-in—while states like California, Virginia, and Michigan tax the full vehicle price—our toggle lets you match your exact state rule.',
    formulaEquation: 'Principal = Vehicle Price − Down − Trade-In + (Taxable Amount × Sales Tax %) + Fees',
    formulaVariables: [
      'Taxable Amount = (Price − Trade-In) in trade-in tax credit states, or full Vehicle Price in non-credit states',
      'Monthly Payment = Principal × [r(1 + r)^n] ÷ [(1 + r)^n − 1], where r = APR ÷ 12 ÷ 100 and n = term months',
      'Total Interest = (Monthly Payment × n) − Loan Principal',
      'Total Vehicle Cost = Total of Loan Payments + Down Payment + Trade-In Value',
    ],
    workedExampleTitle: 'Worked Example: $36,000 Car, $4,000 Down, $3,000 Trade-In, 6.25% Tax, 60 Months at 6.49% APR',
    workedExampleSteps: [
      'With trade-in sales tax credit enabled: Taxable amount = $36,000 − $3,000 = $33,000.',
      'Sales tax = $33,000 × 6.25% = $2,062.50. Add $450 title/registration fees.',
      'Loan Principal = $36,000 − $4,000 − $3,000 + $2,062.50 + $450 = $31,512.50.',
      'At 6.49% APR over 60 months (r = 0.0054083), monthly payment is $616.45 and total interest is $5,474.59.',
    ],
    workedExampleResult: 'Estimated Monthly Payment: $616.45/mo ($31,512.50 financed · $5,474.59 total interest).',
    whoIsThisFor: [
      'Car buyers comparing dealer financing vs. credit union pre-approval offers before visiting the showroom.',
      'Shoppers weighing a 48- or 60-month loan against 72- or 84-month terms to see how much extra interest long terms cost.',
      'Buyers trading in an existing vehicle who need accurate out-the-door sales tax estimates.',
    ],
    sources: [
      {
        name: 'Consumer Financial Protection Bureau (CFPB) — Shopping for an Auto Loan',
        note: 'Focus on total loan cost, APR comparison, and avoiding payment-only dealer negotiations.',
      },
      {
        name: 'Federal Trade Commission (FTC) — Buying a New or Used Car',
        note: 'Understanding out-the-door pricing, dealer documentation fees, and Truth in Lending disclosures.',
      },
    ],
    faqs: [
      {
        question: 'Why does trade-in value affect sales tax in some US states and not others?',
        answer:
          'More than 40 US states tax only the net price after subtracting your trade-in allowance. However, states including California, Michigan, Virginia, Hawaii, Kentucky, and Montana charge sales tax on the full vehicle purchase price regardless of trade-in.',
      },
      {
        question: 'Is a 72- or 84-month car loan a bad idea?',
        answer:
          'Longer 72- and 84-month auto loans lower your monthly check, yet they carry higher interest rates and sharply increase total interest paid. They also create "negative equity" risk, where you owe more than the depreciating car is worth for several years.',
      },
      {
        question: 'How does 0% APR manufacturer financing work in this calculator?',
        answer:
          'Enter 0 in the APR field. The calculator safely divides your total loan principal evenly across the chosen loan months with zero interest.',
      },
      {
        question: 'Should I put sales tax and dealer fees into the loan or pay them upfront?',
        answer:
          'Paying sales tax, title, and doc fees upfront (by increasing your down payment by that amount) avoids paying 6%–10% APR interest on taxes and government fees over five years.',
      },
      {
        question: 'What credit score details affect US auto APR?',
        answer:
          'Auto lenders tier APRs heavily by FICO Auto Score, loan term, and whether the vehicle is new or used. Always secure a pre-approved quote from your bank or credit union so the dealership has a benchmark to beat.',
      },
    ],
  },
  'tip-calculator': {
    lastUpdated: 'December 13, 2026',
    howItWorksTitle: 'How Pre-Tax US Tip & Bill Splitting Works',
    howItWorksSummary:
      'Traditional US dining etiquette calculates gratuity on your pre-tax food and beverage subtotal rather than on top of state and city sales taxes. Enter your pre-tax bill subtotal, pick a percentage (15%, 18%, 20%, 22%, or 25%), optionally enter your local sales tax percentage if it isn’t already separated, and divide the grand total cleanly across any group size.',
    formulaEquation: 'Tip = Subtotal × (Tip% ÷ 100)  |  Per Person = (Subtotal + Tax + Tip) ÷ People',
    formulaVariables: [
      'Subtotal = Pre-tax food and drink bill in USD',
      'Tip Amount = Subtotal × (Tip Percentage ÷ 100)',
      'Sales Tax = Subtotal × (Optional Sales Tax % ÷ 100)',
      'Per-Person Total = (Subtotal + Sales Tax + Tip Amount) ÷ Number of Diners',
    ],
    workedExampleTitle: 'Worked Example: $86.50 Dinner Bill With 20% Tip Split 2 Ways (0% Extra Tax)',
    workedExampleSteps: [
      'Bill Subtotal = $86.50 with standard 20% sit-down dining tip.',
      'Tip Amount = $86.50 × 0.20 = $17.30.',
      'Grand Total = $86.50 + $17.30 = $103.80.',
      'Divided evenly between 2 people = $51.90 total per person ($8.65 tip each).',
    ],
    workedExampleResult: 'Grand Total: $103.80 ($17.30 tip · $51.90 per person).',
    whoIsThisFor: [
      'Diners calculating quick, fair 18%–22% gratuities at US restaurants and bars without mental math.',
      'Groups splitting dinner checks evenly over Venmo, Zelle, or cash.',
      'Travelers verifying pre-tax vs. post-tax suggested tip lines printed on receipts.',
    ],
    sources: [
      {
        name: 'U.S. Internal Revenue Service (IRS) — Tip Recordkeeping & Gratuity vs. Service Charges',
        note: 'Distinction between voluntary customer tips and mandatory automatic group service charges.',
      },
      {
        name: 'Emily Post Institute — American Dining & Service Tipping Etiquette',
        note: 'Standard 15%–20%+ pre-tax gratuity norms for full-service sit-down dining.',
      },
    ],
    faqs: [
      {
        question: 'In the US, should you tip before or after sales tax?',
        answer:
          'Standard etiquette bases your tip on the pre-tax food and drink subtotal, especially in high-tax cities like New York (8.875%) or Chicago (10.25%). Many printed POS receipt "suggested tip" buttons calculate percentages post-tax unless you check the subtotal.',
      },
      {
        question: 'What is the standard US tip for sit-down restaurants today?',
        answer:
          'Most diners leave 18% to 20% of the pre-tax bill for attentive table service, 15% for basic service, and 22%–25% for complex group tables or exceptional hospitality.',
      },
      {
        question: 'What should I watch for with large parties of 6 or more?',
        answer:
          'Many US restaurants automatically add an 18% or 20% "service charge" or "large-party gratuity" to parties of 5–8+. Always inspect the itemized receipt before adding a second tip.',
      },
      {
        question: 'How should we handle coupons or discounted happy-hour items?',
        answer:
          'Etiquette suggests tipping on the original pre-discount menu value of the food and service your server delivered, rather than the discounted promo total.',
      },
      {
        question: 'Can I share the split breakdown quickly in a group chat?',
        answer:
          'Yes—click Copy Split to copy a formatted one-line summary with bill, tip percentage, grand total, and per-person amount.',
      },
    ],
  },
  'sales-tax-calculator': {
    lastUpdated: 'December 13, 2026',
    disclaimerType: 'finance',
    howItWorksTitle: 'How US Forward & Reverse Sales Tax Math Works',
    howItWorksSummary:
      'In the United States, sticker prices almost always exclude sales tax, which combines a statewide base rate plus county, city, or transit district add-ons. Forward mode multiplies a pre-tax tag price by your combined percentage rate to reveal the true checkout cost. Reverse mode divides an all-in receipt total by (1 + rate) to uncover the original pre-tax item price and exact tax paid—essential for expense reports and bookkeeping.',
    formulaEquation: 'Forward: Total = Price × (1 + r)  |  Reverse: Pre-Tax = Total ÷ (1 + r)',
    formulaVariables: [
      'r = Combined State + County + City tax rate expressed as a decimal (e.g., 7.25% = 0.0725)',
      'Forward Sales Tax = Pre-Tax Price × r',
      'Reverse Pre-Tax Price = Final Receipt Total ÷ (1 + r)',
      'Reverse Tax Paid = Final Receipt Total − Pre-Tax Price',
    ],
    workedExampleTitle: 'Worked Example: $199.99 Purchase at California Base 7.25% Sales Tax',
    workedExampleSteps: [
      'Pre-Tax Item Price = $199.99; Combined Rate = 7.25% (r = 0.0725).',
      'Sales Tax = $199.99 × 0.0725 = $14.50.',
      'Checkout Total = $199.99 + $14.50 = $214.49.',
      'To reverse-verify $214.49: $214.49 ÷ 1.0725 = $199.99 pre-tax.',
    ],
    workedExampleResult: 'Pre-Tax: $199.99 + Tax (7.25%): $14.50 = Final Total: $214.49.',
    whoIsThisFor: [
      'US shoppers checking the real out-of-pocket total on electronics, appliances, and furniture.',
      'Small business owners, bookkeepers, and freelancers separating sales tax out of tax-inclusive receipts.',
      'Merchants verifying tax math across states like California, Texas, Florida, Washington, New York, or tax-free NOMAD states.',
    ],
    sources: [
      {
        name: 'Federation of Tax Administrators (FTA) — State Sales Tax Rates & Structure',
        note: 'Official state base sales tax rates and local-option authority across US jurisdictions.',
      },
      {
        name: 'Streamlined Sales Tax Governing Board — Rate & Sourcing Principles',
        note: 'Destination-based vs. origin-based state and local sales tax rules.',
      },
    ],
    faqs: [
      {
        question: 'Why cannot I subtract 8% from a receipt total to find the pre-tax price?',
        answer:
          'Because 8% was multiplied onto the smaller pre-tax subtotal, not the larger total. Taking 8% off the final total subtracts too much. You must divide the total by 1 + rate (for example, Total ÷ 1.08) to recover the true pre-tax subtotal.',
      },
      {
        question: 'Which five US states have 0% statewide sales tax?',
        answer:
          'Remember NOMAD: New Hampshire, Oregon, Montana, Alaska, and Delaware levy 0% statewide sales tax. Note that Alaska allows local cities and boroughs to charge local municipal sales taxes.',
      },
      {
        question: 'Why does my city checkout rate exceed the state base preset?',
        answer:
          'Many states permit counties, cities, and public transit agencies to layer local taxes onto the state base. For example, New York State has a 4.00% base, while New York City’s combined rate is 8.875%.',
      },
      {
        question: 'Are groceries and clothing taxed differently across US states?',
        answer:
          'Yes. Most states exempt unprepared groceries from statewide sales tax or tax them at a reduced rate, while states like Pennsylvania and New Jersey generally exempt everyday clothing.',
      },
      {
        question: 'How do I copy the receipt breakdown for an expense report?',
        answer:
          'Click Copy Receipt at the top right to copy Pre-Tax Subtotal, Sales Tax rate/amount, and Final Total directly to your clipboard.',
      },
    ],
  },
  'compound-interest-calculator': {
    lastUpdated: 'December 13, 2026',
    disclaimerType: 'finance',
    howItWorksTitle: 'How Compounding Frequency & Regular Monthly Deposits Grow Wealth',
    howItWorksSummary:
      'Compound interest earns returns not only on your initial principal and ongoing monthly deposits, but also on previously earned interest. Our year-by-year engine simulates monthly additions alongside Daily (365/yr), Monthly (12/yr), Quarterly (4/yr), or Annual compounding so you can inspect the exact split between money you deposited out of pocket and true compound growth.',
    formulaEquation: 'A = P(1 + r/n)^(nt) + PMT × [((1 + r/n)^(nt) − 1) / (r/n)]  (for aligned deposit periods)',
    formulaVariables: [
      'A = Future investment or savings balance after t years',
      'P = Initial principal deposit in USD',
      'PMT = Recurring monthly contribution added each month',
      'r = Annual nominal interest rate as a decimal',
      'n = Compounding periods per year (365 Daily, 12 Monthly, 4 Quarterly, or 1 Annual)',
      't = Investment time horizon in years',
    ],
    workedExampleTitle: 'Worked Example: $10,000 Starting Deposit + $500/Month for 15 Years at 8% (Monthly)',
    workedExampleSteps: [
      'Initial Deposit = $10,000; Monthly Addition = $500 × 180 months = $90,000 contributed over 15 years.',
      'Total Cash Out-of-Pocket Deposited = $10,000 + $90,000 = $100,000.',
      'With monthly compounding at 8% nominal annual rate (0.6667%/month), year-15 balance reaches $199,619.',
      'Compound Interest Earned = $199,619 − $100,000 = $99,619 (roughly half of your ending wealth!).',
    ],
    workedExampleResult: 'Ending Balance after 15 Years: $199,619 ($100,000 deposited · $99,619 compound growth).',
    whoIsThisFor: [
      'Long-term US investors projecting index fund, brokerage, or Roth IRA growth over 10–40 years.',
      'High-yield savings account (HYSA) and CD savers comparing daily vs. monthly compounding.',
      'Parents estimating 529 college savings milestones from steady monthly contributions.',
    ],
    sources: [
      {
        name: 'U.S. Securities and Exchange Commission (Investor.gov) — Compound Interest Education',
        note: 'Official SEC compound growth principles and the long-term impact of consistent deposits.',
      },
      {
        name: 'Consumer Financial Protection Bureau (CFPB) — Truth in Savings (Regulation DD)',
        note: 'Relationship between interest rate, compounding frequency, and Annual Percentage Yield (APY).',
      },
    ],
    faqs: [
      {
        question: 'How much extra does daily vs. monthly compounding earn?',
        answer:
          'Less than many people expect—at a 5.00% annual rate on $10,000 with no extra deposits, monthly compounding yields $511.62 in Year 1 while daily compounding yields $512.67 (about $1.05 difference). Consistent monthly savings matter far more than daily vs. monthly frequency.',
      },
      {
        question: 'What is the difference between APR/interest rate and APY?',
        answer:
          'Under US Truth in Savings rules, APY (Annual Percentage Yield) already bakes in the effect of compounding frequency over a full year, whereas a nominal interest rate does not. If entering an APY directly, select Annual compounding to match that exact annual yield.',
      },
      {
        question: 'What is the Rule of 72?',
        answer:
          'Divide 72 by your annual rate of return to estimate how many years a lump sum takes to double without new contributions. For example, at 8% it takes about 72 ÷ 8 = 9 years.',
      },
      {
        question: 'Does this calculator subtract inflation or capital gains taxes?',
        answer:
          'No. The output reflects pre-tax nominal balances. To approximate inflation-adjusted purchasing power in today’s dollars, subtract ~2.5%–3% from your expected annual return input.',
      },
      {
        question: 'Can I model a savings account with zero ongoing monthly additions?',
        answer:
          'Yes—set Monthly Addition to 0 to project lump-sum CDs, Treasury bills, or single-deposit investments.',
      },
    ],
  },
  'merge-pdf': {
    lastUpdated: 'December 13, 2026',
    howItWorksTitle: 'How Zero-Upload Browser PDF Merging Works',
    howItWorksSummary:
      'Unlike cloud PDF sites that upload your tax returns, bank statements, or signed contracts to a remote server, ClearKit’s Merge PDF tool loads each selected file into local browser memory using Web File APIs and the pdf-lib engine. It copies every page sequentially into a fresh binary PDF stream inside your RAM and downloads the combined file directly to your device.',
    formulaEquation: 'Merged PDF Pages = Σ Pages(File_1, File_2, …, File_k) assembled in client memory',
    formulaVariables: [
      'Input Order = Top-to-bottom sequence controlled via Up / Down arrows',
      'Total Page Count = Exact sum of pages from every unencrypted PDF added',
      'Zero Network Transfer = Binary ArrayBuffer bytes never leave your browser tab',
    ],
    workedExampleTitle: 'Worked Example: Assembling a 3-Document US Mortgage Application Packet',
    workedExampleSteps: [
      'Select three local PDFs: W2-2025.pdf (2 pages), Paystubs-Jan.pdf (4 pages), and Bank-Statement.pdf (6 pages).',
      'Reorder using the Move Up / Move Down buttons so W2-2025 appears first, Paystubs second, and Bank Statement third.',
      'Click "Merge & Download PDF" to combine all 12 pages locally in under one second.',
    ],
    workedExampleResult: 'Output: Single 12-page clearkit-merged.pdf saved locally with zero file uploads.',
    whoIsThisFor: [
      'Homebuyers, taxpayers, and employees combining sensitive W-2s, pay stubs, or closing forms safely.',
      'College applicants and students bundling transcripts, essays, and recommendation PDFs.',
      'Small businesses assembling multi-part invoices, receipts, and client packets offline.',
    ],
    sources: [
      {
        name: 'ISO 32000-1 / PDF Association — Portable Document Format Specification',
        note: 'Standard PDF page-tree copying and cross-reference table generation used by pdf-lib.',
      },
      {
        name: 'W3C File API Standard — Local Client-Side ArrayBuffer Reading',
        note: 'Browser sandbox guarantee that selected files remain readable locally without server uploads.',
      },
    ],
    faqs: [
      {
        question: 'Are my PDF files uploaded to a server when I merge them here?',
        answer:
          'Never. Merging happens 100% inside your local browser memory. Even if you disconnect your internet connection after loading this page, the PDF merger still works.',
      },
      {
        question: 'Why did one of my PDFs show an encryption error?',
        answer:
          'Some banks and government portals protect PDFs with an owner or open password that blocks automated page copying. Remove password protection or "Print to PDF" locally before merging.',
      },
      {
        question: 'Does merging compress or blur text inside my PDFs?',
        answer:
          'No. Vector text, selectable fonts, links, and embedded page resolution are copied directly rather than rasterized into blurry images.',
      },
      {
        question: 'Can I reorder or delete files before downloading?',
        answer:
          'Yes. Use the Up and Down buttons beside each document to set page sequence or click the Trash icon to remove a file prior to merging.',
      },
      {
        question: 'How large of a PDF packet can I merge in the browser?',
        answer:
          'Because merging runs in your device’s RAM, most desktop and modern phones handle dozens of pages or 50–100+ MB smoothly; extremely large scanned packets may depend on free device memory.',
      },
    ],
  },
  'bmi-calculator': {
    lastUpdated: 'December 13, 2026',
    disclaimerType: 'health',
    howItWorksTitle: 'How the CDC Adult Body Mass Index (BMI) Formula Works',
    howItWorksSummary:
      'Body Mass Index (BMI) is a height-to-weight screening ratio standardized by the U.S. Centers for Disease Control and Prevention (CDC) and the World Health Organization (WHO) for adults aged 20 and older. In US Customary units (pounds and inches), weight is divided by squared height and multiplied by the unit conversion constant 703; in Metric units, kilograms are divided by meters squared.',
    formulaEquation: 'US Units: BMI = 703 × Weight(lb) ÷ [Height(in)]²   |   Metric: BMI = Weight(kg) ÷ [Height(m)]²',
    formulaVariables: [
      'Height(in) = (Feet × 12) + Remaining Inches',
      'Underweight: BMI below 18.5 | Healthy Weight: 18.5 to 24.9',
      'Overweight: 25.0 to 29.9 | Obesity: 30.0 or higher',
      'Healthy Weight Range = [18.5 × Height(m)²] to [24.9 × Height(m)²] converted back to pounds or kg',
    ],
    workedExampleTitle: 'Worked Example: Adult Measuring 5 ft 9 in Weighing 165 lbs',
    workedExampleSteps: [
      'Convert height into total inches: (5 × 12) + 9 = 69 inches (1.7526 meters).',
      'Square height in inches: 69 × 69 = 4,761 square inches.',
      'Calculate BMI = (703 × 165) ÷ 4,761 = 115,995 ÷ 4,761 = 24.4.',
      'At 5 ft 9 in, a CDC Healthy Weight BMI (18.5–24.9) spans roughly 125 lbs to 169 lbs.',
    ],
    workedExampleResult: 'BMI Score: 24.4 (CDC Adult Category: Healthy Weight · Range: 125 – 169 lbs).',
    whoIsThisFor: [
      'US adults aged 20+ checking standard CDC height-weight screening brackets.',
      'Fitness planners converting target weights between pounds/inches and kilograms/centimeters.',
      'Individuals pairing BMI screening alongside waist circumference or body-fat estimates.',
    ],
    sources: [
      {
        name: 'Centers for Disease Control and Prevention (CDC) — About Adult BMI',
        note: 'Official US adult 703 Imperial formula and standard weight category cutoffs (18.5, 25.0, 30.0).',
      },
      {
        name: 'National Heart, Lung, and Blood Institute (NHLBI / NIH) — Assessing Weight and Health Risk',
        note: 'Guidance on interpreting BMI alongside waist circumference, fitness level, and medical history.',
      },
    ],
    faqs: [
      {
        question: 'Where does the number 703 come from in the US BMI formula?',
        answer:
          'Metric BMI is defined as kg ÷ m². Converting 1 pound (0.45359237 kg) divided by 1 inch squared (0.0254² m²) produces 0.45359237 ÷ 0.00064516 = 703.06958, which the CDC standardizes as 703.',
      },
      {
        question: 'Does this calculator work for children or teenagers under 20?',
        answer:
          'The fixed 18.5 / 25 / 30 cutoffs shown here apply to adults aged 20 and older. For ages 2 through 19, pediatricians evaluate BMI-for-age sex-specific percentile growth charts rather than fixed adult cutoffs.',
      },
      {
        question: 'Why can athletic or muscular adults score in the Overweight range?',
        answer:
          'BMI measures total body weight relative to height and cannot distinguish dense lean muscle tissue from adipose body fat. Athletes, strength lifters, or pregnant individuals should pair BMI with waist-to-height or body-fat tools.',
      },
      {
        question: 'Is BMI a medical diagnosis?',
        answer:
          'No. Per the CDC, BMI is a quick initial screening tool, not a direct diagnostic measure of body fatness or overall metabolic health. Consult a physician for personalized clinical evaluation.',
      },
      {
        question: 'How is the Healthy Weight Range calculated?',
        answer:
          'The calculator multiplies your squared height in meters by 18.5 and 24.9, then converts those two bounds into pounds (or kilograms) so you can see the full healthy weight span for your height.',
      },
    ],
  },
  'gpa-calculator': {
    lastUpdated: 'December 13, 2026',
    howItWorksTitle: 'How the US 4.0 College & High School GPA Formula Works',
    howItWorksSummary:
      'United States colleges and unweighted high schools compute Grade Point Average (GPA) as a credit-weighted mean rather than a simple average of letter grades. Each letter grade maps to a 4.0-scale grade point value (A = 4.0, A− = 3.7, B+ = 3.3, B = 3.0, and so on), which is multiplied by that course’s credit hours to yield Quality Points. Dividing total quality points by total attempted credit hours produces your exact semester or cumulative GPA.',
    formulaEquation: 'GPA = Σ (Course Grade Points × Credit Hours) ÷ Σ Credit Hours',
    formulaVariables: [
      'Quality Points = Numeric grade point value (0.0 to 4.0) × Course credit hours',
      'Semester GPA = Semester Quality Points ÷ Semester Credit Hours',
      'Cumulative GPA = (Prior GPA × Prior Credits + Semester Quality Points) ÷ (Prior Credits + Semester Credits)',
    ],
    workedExampleTitle: 'Worked Example: 14-Credit Semester (English A, Calculus B+, History A−, CS A)',
    workedExampleSteps: [
      'English Composition (3 cr, A = 4.0) → 12.0 points | Calculus I (4 cr, B+ = 3.3) → 13.2 points.',
      'US History (3 cr, A− = 3.7) → 11.1 points | Computer Science (4 cr, A = 4.0) → 16.0 points.',
      'Sum Quality Points = 12.0 + 13.2 + 11.1 + 16.0 = 52.3 quality points across 3 + 4 + 3 + 4 = 14 credits.',
      'Semester GPA = 52.3 ÷ 14 = 3.7357 → rounds to 3.74 on a 4.00 scale.',
    ],
    workedExampleResult: 'Semester GPA: 3.74 across 14 credit hours (52.3 total quality points).',
    whoIsThisFor: [
      'US college and university students projecting semester GPA or Dean’s List standing.',
      'High school students tracking unweighted 4.0 GPAs for college admissions and scholarships.',
      'Transfer or continuing students combining prior cumulative GPA credits with current courses.',
    ],
    sources: [
      {
        name: 'National Center for Education Statistics (NCES) — Grade Point Average Standards',
        note: 'Standardized US 4.0 unweighted letter-to-point conversion conventions.',
      },
      {
        name: 'College Board — High School & College GPA Calculation Guidelines',
        note: 'Explanation of credit-hour weighting vs. Honors/AP weighted GPA scales.',
      },
    ],
    faqs: [
      {
        question: 'Why does an A+ count as 4.0 instead of 4.33 here?',
        answer:
          'Most US colleges and scholarship bodies cap unweighted GPAs at 4.00, treating both A+ and A as 4.0 quality points so GPAs remain comparable across institutions.',
      },
      {
        question: 'How do I calculate my Cumulative GPA including past semesters?',
        answer:
          'Scroll below the course table and enter your Prior Cumulative GPA and Prior Completed Credits. The calculator multiplies them cleanly into your prior quality points before adding your new semester.',
      },
      {
        question: 'Why does a 4-credit science lab move my GPA more than a 1-credit seminar?',
        answer:
          'Because GPA is credit-weighted. A 4-credit course carries four times as many quality points as a 1-credit course.',
      },
      {
        question: 'Do Pass/Fail or Withdrawn (W) classes affect a 4.0 GPA?',
        answer:
          'Typically Passing (P) and Withdrawn (W) courses carry zero quality points and are excluded from attempted GPA credits at most US colleges—so omit them from the GPA calculator unless your registrar treats NP/WF as 0.0.',
      },
      {
        question: 'Can I model Honors or AP weighted grades (+0.5 / +1.0)?',
        answer:
          'This tool reflects the standard unweighted 4.0 scale. Because US high schools differ widely on whether Honors gets +0.5 or +1.0 (and whether AP scales to 4.5 or 5.0), always verify your school district handbook.',
      },
    ],
  },
  'percentage-calculator': {
    lastUpdated: 'December 13, 2026',
    howItWorksTitle: 'How the Three Everyday Percentage Formulas Work',
    howItWorksSummary:
      'Most business, shopping, and data questions boil down to three distinct percentage operations: finding a fraction of a base value ("What is P% of V?"), finding a part-to-whole ratio ("X is what % of Y?"), and measuring directional percentage change from an earlier value to a newer value. Using all three calculators side-by-side prevents common directional mistakes like reversing percent increases and decreases.',
    formulaEquation: 'Part = (P ÷ 100) × V  |  Ratio% = (X ÷ Y) × 100  |  % Change = [(New − Old) ÷ |Old|] × 100',
    formulaVariables: [
      'P% of Base Value = (P ÷ 100) × Base',
      'Share / Ratio % = (Part ÷ Whole) × 100 (returns 0 safely when Whole is 0)',
      'Percentage Change = ((Final Value − Initial Value) ÷ |Initial Value|) × 100',
    ],
    workedExampleTitle: 'Worked Example: Price Discount, Test Share & Stock Growth',
    workedExampleSteps: [
      'Discount: 20% off $250 → (20 ÷ 100) × 250 = $50.00 discount ($200.00 final price).',
      'Share: 45 points out of 180 → (45 ÷ 180) × 100 = 25%.',
      'Growth: Revenue rising from $120 to $150 → ((150 − 120) ÷ 120) × 100 = +25% growth.',
    ],
    workedExampleResult: '20% of 250 = 50 | 45 is 25% of 180 | 120 to 150 = +25%.',
    whoIsThisFor: [
      'Shoppers quickly verifying store discount percentages and sale savings.',
      'Students, analysts, and managers calculating test scores, YoY growth, and conversion lifts.',
      'Small business owners checking markup, discount reductions, and budget variances.',
    ],
    sources: [
      {
        name: 'National Institute of Standards and Technology (NIST) — Quantitative Ratio Standards',
        note: 'Standard definitions for relative change, percentage share, and dimensionless ratios.',
      },
      {
        name: 'U.S. Bureau of Labor Statistics (BLS) — Percent Change Calculation Reference',
        note: 'Standard economic convention dividing period change by absolute starting baseline.',
      },
    ],
    faqs: [
      {
        question: 'Why does a 20% gain followed by a 20% drop NOT return to the starting value?',
        answer:
          'Starting at $100, a +20% gain reaches $120. Dropping 20% from $120 subtracts $24—leaving $96, a net −4% loss—because the second percentage applies to the larger $120 base.',
      },
      {
        question: 'How is percentage change different from percentage difference?',
        answer:
          'Percentage change measures directional movement from a specific Old baseline to a New figure: (New − Old) ÷ |Old|. Percentage difference compares two symmetric values without direction by dividing their difference by their average.',
      },
      {
        question: 'Why does the % change formula divide by |Initial Value|?',
        answer:
          'Taking the absolute value of the starting number prevents a double-negative sign flip if your baseline starts negative (such as moving from −$50 to +$50).',
      },
      {
        question: 'What happens if I enter 0 as the denominator or starting value?',
        answer:
          'The calculator guards against division-by-zero errors and safely displays 0% instead of crashing or showing NaN.',
      },
      {
        question: 'How do I convert a decimal or ratio directly into a percentage?',
        answer:
          'In the middle row ("X is what % of Y?"), set Y to 1 and enter your decimal in X—or simply multiply any decimal by 100.',
      },
    ],
  },
  'age-calculator': {
    lastUpdated: 'December 13, 2026',
    howItWorksTitle: 'How Exact Chronological Calendar Age Is Computed',
    howItWorksSummary:
      'Because calendar months vary from 28 to 31 days and leap years add February 29 roughly every four years, dividing total days by 365 gives inaccurate birthdays. ClearKit computes exact chronological age in UTC calendar components: subtracting birth years, months, and days, and borrowing the exact number of days in the preceding month whenever the target day is earlier than the birth day.',
    formulaEquation: 'Chronological Age = (Target Year/Month/Day − Birth Year/Month/Day) with exact month-length borrowing',
    formulaVariables: [
      'Total Days Lived = Exact UTC timestamp difference ÷ 86,400,000 ms/day',
      'Month Borrowing = Exact day count of month prior to Target Date (28, 29, 30, or 31)',
      'Next Birthday Countdown = Days from Target Date to next annual birth anniversary',
    ],
    workedExampleTitle: 'Worked Example: Born July 4, 1995 Checked as of December 13, 2026',
    workedExampleSteps: [
      'Years: 2026 − 1995 = 31 years; Months: Dec (12) − Jul (7) = 5 months; Days: 13 − 4 = 9 days.',
      'Born on Tuesday, July 4, 1995 (verified via UTC weekday calendar).',
      'Elapsed time spans 11,485 total days (1,640 full weeks) across 377 completed months.',
      'Countdown from December 13, 2026 to July 4, 2027 equals 203 days.',
    ],
    workedExampleResult: '31 years, 5 months, 9 days (11,485 days lived · 203 days until next birthday).',
    whoIsThisFor: [
      'Parents tracking exact infant or child age in months and days for school enrollment cutoffs.',
      'Anyone verifying eligibility milestones (age 18, 21, 50 catch-up, 59½, 65 Medicare, or 67 Social Security) as of a future date.',
      'Genealogy researchers and HR coordinators measuring exact service tenure between two historical dates.',
    ],
    sources: [
      {
        name: 'ISO 8601 Date & Calendar Standard (Gregorian Rules)',
        note: 'Standardized leap-year rule (every 4 years except centuries not divisible by 400).',
      },
      {
        name: 'NIST Time and Frequency Division — Calendar & Leap Year Conventions',
        note: 'Gregorian calendar month lengths and UTC midnight day-boundary handling.',
      },
    ],
    faqs: [
      {
        question: 'Why does ClearKit compute age using UTC dates instead of local time zones?',
        answer:
          'Daylight Saving Time spring-forward and fall-back shifts create 23-hour and 25-hour local days that can shift naive timestamp division off by one day. Using UTC midnight guarantees every calendar day is an exact 86,400 seconds.',
      },
      {
        question: 'Can I calculate how old I will be on a specific future date?',
        answer:
          'Yes. Change the "Calculate Age As Of" date picker to any future or past date—such as a wedding, retirement date, or school cutoff—to compute exact age on that day.',
      },
      {
        question: 'Does the day-count total account for leap years like 2020 and 2024?',
        answer:
          'Yes. Total days lived and total weeks are derived from exact UTC calendar differences, automatically counting every February 29 between your birth date and target date.',
      },
      {
        question: 'Why do some months give 30 days vs. 31 days when counting remainder days?',
        answer:
          'When borrowing days across a month boundary, the calculator uses the actual length of the preceding calendar month (28, 29, 30, or 31 days) just like official vital records.',
      },
      {
        question: 'Is my birth date saved or transmitted anywhere?',
        answer:
          'No. Your birth date stays strictly in local browser memory while the tab is open and is never sent to any server.',
      },
    ],
  },
  'unit-converter': {
    lastUpdated: 'December 13, 2026',
    howItWorksTitle: 'How US Customary to Metric Conversion Factors Work',
    howItWorksSummary:
      'United States daily life relies on US Customary units (inches, feet, miles, pounds, ounces, Fahrenheit, and US liquid gallons/cups), while science, medicine, and international trade rely on SI Metric units. ClearKit converts your input through an exact SI reference base—such as 1 inch = 0.0254 meters exact and 1 pound = 0.45359237 kg exact—eliminating chained rounding drift and displaying every unit in the category at once.',
    formulaEquation: 'Target Value = ToUnit( FromBase( Input × FromFactor ) )  |  °C = (°F − 32) × 5/9',
    formulaVariables: [
      'Length Exact Anchor: 1 international inch = 0.0254 m | 1 mile = 1,609.344 m',
      'Weight Exact Anchor: 1 avoirdupois pound = 0.45359237 kg | 1 US short ton = 2,000 lb',
      'US Liquid Volume: 1 US gallon = 3.785411784 liters (different from larger UK Imperial gallon)',
      'Temperature: °F = (°C × 9/5) + 32 | K = °C + 273.15',
    ],
    workedExampleTitle: 'Worked Example: Converting 10 Miles to Kilometers & 1 US Gallon to Liters',
    workedExampleSteps: [
      'Length: 10 miles × 1,609.344 m/mile = 16,093.44 meters.',
      'Convert meters to kilometers: 16,093.44 ÷ 1,000 = 16.09344 km (or 52,800 feet).',
      'Volume: 1 US gallon = 3.785412 liters = 16 US cups = 128 US fluid ounces.',
    ],
    workedExampleResult: '10 mi = 16.09344 km (52,800 ft) | 1 US gal = 3.785412 L (128 fl oz).',
    whoIsThisFor: [
      'Homeowners, DIY builders, and shoppers converting lumber feet/inches, square footage, and acres.',
      'Home cooks converting US liquid cups, pints, quarts, and fluid ounces to milliliters and liters.',
      'Students, engineers, and travelers switching effortlessly between Fahrenheit, Celsius, mph, and km/h.',
    ],
    sources: [
      {
        name: 'National Institute of Standards and Technology (NIST) — Handbook 44 Appendix C',
        note: 'Official legal US Customary-to-SI conversion constants for length, mass, area, and liquid volume.',
      },
      {
        name: 'International Bureau of Weights and Measures (BIPM) — SI Unit Definitions',
        note: 'Exact SI definitions for meters, kilograms, liters, and Kelvin temperature scale.',
      },
    ],
    faqs: [
      {
        question: 'Why does ClearKit specify "US Liquid Volume" for cups, pints, and gallons?',
        answer:
          'A US liquid gallon is 3.785 liters (128 US fl oz), whereas a UK/Imperial gallon is 4.546 liters (about 20% larger). ClearKit uses official NIST US Customary definitions so recipes, fuel, and shipping volumes match US labels.',
      },
      {
        question: 'How much is a US Short Ton compared to a Metric Tonne?',
        answer:
          'A US Short Ton equals 2,000 pounds (907.185 kg), while a Metric Tonne equals 1,000 kilograms (2,204.62 pounds).',
      },
      {
        question: 'What is the quick mental rule for Fahrenheit to Celsius?',
        answer:
          'Exact conversion is (°F − 32) × 5 ÷ 9. Notice that −40°F equals −40°C, 32°F is freezing (0°C), 68°F is comfortable room temperature (20°C), and 98.6°F equals 37°C.',
      },
      {
        question: 'Can I flip "From" and "To" units in one click?',
        answer:
          'Yes—click the double-arrow Swap Units button between the two dropdowns to reverse any conversion immediately.',
      },
      {
        question: 'How many square feet are in one US acre?',
        answer:
          'One US acre equals exactly 43,560 square feet (about 4,046.86 square meters), and 640 acres equal one square mile.',
      },
    ],
  },
  'qr-code-generator': {
    lastUpdated: 'December 13, 2026',
    howItWorksTitle: 'How QR Matrix Encoding & Error Correction Levels Work',
    howItWorksSummary:
      'A Quick Response (QR) code translates URLs, Wi-Fi login strings, or plain text into a two-dimensional binary grid wrapped with Reed-Solomon error-correction codewords. Higher error correction (L 7%, M 15%, Q 25%, or H 30%) adds redundancy so phone cameras still scan a printed sign if part of the code is scuffed, folded, or shaded. ClearKit builds both raster PNG and resolution-independent vector SVG files directly inside your browser.',
    formulaEquation: 'Wi-Fi String Format: WIFI:T:<WPA|WEP|nopass>;S:<SSID>;P:<Password>;;',
    formulaVariables: [
      'Mode 1 (URL): Direct HTTPS/HTTP link opened by iOS & Android camera apps',
      'Mode 2 (Wi-Fi): Standard WIFI: payload enabling one-tap guest network join without typing passwords',
      'Error Correction (L/M/Q/H): Recovers 7%, 15%, 25%, or 30% damaged data modules',
      'SVG Vector Output: Infinite crisp scaling for flyers, posters, menus, and signage',
    ],
    workedExampleTitle: 'Worked Example: Creating a Print-Ready Restaurant Menu & Guest Wi-Fi QR Code',
    workedExampleSteps: [
      'Choose "Website URL" and enter https://clearkit.janztales.online (or your menu link).',
      'Keep high contrast (dark #0F172A foreground on crisp #FFFFFF background) and Medium (15%) or Quartile (25%) error correction.',
      'Download SVG for Adobe Illustrator/Canva print layouts, or 320px PNG for quick digital sharing.',
    ],
    workedExampleResult: 'Instant static QR PNG + SVG with zero tracking redirects and zero expiration dates.',
    whoIsThisFor: [
      'Small businesses, cafes, and Airbnb hosts sharing one-tap guest Wi-Fi QR signs.',
      'Event organizers, realtors, and teachers printing static links onto flyers without paid QR subscriptions.',
      'Developers and marketers generating clean vector SVG QR codes offline.',
    ],
    sources: [
      {
        name: 'ISO/IEC 18004 — QR Code Bar Code Symbology Specification',
        note: 'Official encoding modes, quiet-zone margin rules, and Reed-Solomon L/M/Q/H error correction.',
      },
      {
        name: 'ZXing / Android & Apple Camera URI Spec — Standard WIFI: Payload Format',
        note: 'Cross-platform schema recognized natively by iPhone Camera and Android Wi-Fi scanners.',
      },
    ],
    faqs: [
      {
        question: 'Do QR codes created on ClearKit ever expire or stop working?',
        answer:
          'Never. ClearKit creates direct static QR codes that encode your exact URL or Wi-Fi password straight into the black-and-white squares—not a third-party tracking redirect that expires after a free trial.',
      },
      {
        question: 'Should I download PNG or SVG?',
        answer:
          'Download PNG for quick insertion into slides, emails, or web pages. Download SVG whenever printing posters, flyers, business cards, or store decals so edges stay razor-sharp at any physical size.',
      },
      {
        question: 'Which error correction level is best?',
        answer:
          'Medium (15%) fits most flyers and digital screens. Pick Quartile (25%) or High (30%) for outdoor stickers or signs exposed to weather or glare, though higher levels make the dot grid denser.',
      },
      {
        question: 'Why won’t low-contrast custom colors scan reliably?',
        answer:
          'Phone cameras rely on strong luminance contrast between dark modules and a light background plus a clear white margin ("quiet zone"). Light yellow on white or inverted pale codes often fail in dim lighting.',
      },
      {
        question: 'Is my Wi-Fi password safe when generating a Wi-Fi QR code here?',
        answer:
          'Yes. QR rendering runs 100% client-side in your browser using JavaScript canvas/SVG generation—your SSID and Wi-Fi password are never sent over the internet.',
      },
    ],
  },
  'password-generator': {
    lastUpdated: 'December 13, 2026',
    howItWorksTitle: 'How Web Crypto CSPRNG & Bit Entropy Math Works',
    howItWorksSummary:
      'Standard JavaScript randomness (Math.random) is predictable and unsuitable for security. ClearKit generates every character and passphrase word strictly through your browser’s hardware-backed Web Crypto CSPRNG (crypto.getRandomValues) combined with rejection sampling so there is zero modulo bias. Security strength is measured in entropy bits: the base-2 logarithm of all possible combinations.',
    formulaEquation: 'Entropy (bits) = Length × log₂(Character Pool Size)  |  Passphrase Bits = Words × log₂(Wordlist)',
    formulaVariables: [
      'Pool Size = Sum of enabled sets (26 Upper + 26 Lower + 10 Digits + 22 Symbols = 84 characters)',
      '16-Character Full Pool = 16 × log₂(84) ≈ 102 bits of cryptographic entropy',
      'Rejection Sampling = Rejects Uint32 draws ≥ floor(2³² ÷ pool) × pool so every symbol has uniform odds',
    ],
    workedExampleTitle: 'Worked Example: 16-Character Mixed Password vs. 4-Word Passphrase',
    workedExampleSteps: [
      'Enable Uppercase (26) + Lowercase (26) + Numbers (10) + Symbols (22) = 84-symbol alphabet.',
      'Calculate entropy per character: log₂(84) ≈ 6.392 bits/character.',
      'At Length = 16 characters: 16 × 6.392 = 102 bits of entropy (rated Very Strong).',
      'Switching to a 4-word capitalized passphrase + 2-digit suffix generates an easy-to-type string locally.',
    ],
    workedExampleResult: '16-character random password delivers ~102 bits of local Web Crypto CSPRNG entropy.',
    whoIsThisFor: [
      'Individuals creating unique logins for banking, email, tax portals, and cloud accounts.',
      'IT admins and developers needing fast, zero-upload credentials without risking third-party server logs.',
      'Users creating readable multi-word passphrases for password managers and device encryption.',
    ],
    sources: [
      {
        name: 'National Institute of Standards and Technology (NIST SP 800-63B) — Digital Identity Guidelines',
        note: 'Guidance favoring password length, passphrases, and eliminating arbitrary composition expiry rules.',
      },
      {
        name: 'W3C Web Cryptography API — Crypto.getRandomValues()',
        note: 'Cryptographically strong pseudo-random number generator (CSPRNG) seeded by OS entropy.',
      },
    ],
    faqs: [
      {
        question: 'Why does ClearKit use window.crypto.getRandomValues() instead of Math.random()?',
        answer:
          'Math.random() is a fast non-cryptographic generator whose sequence can sometimes be inferred from internal state. crypto.getRandomValues() pulls true OS-level cryptographic entropy built for security keys.',
      },
      {
        question: 'Are generated passwords ever logged or sent across the network?',
        answer:
          'No. Generation executes completely inside your browser tab memory and is wiped the moment you close or refresh the page.',
      },
      {
        question: 'How long should an important financial or email password be?',
        answer:
          'Security guidance and password managers generally recommend at least 14–16 random characters (or a unique 4-to-5+ word random passphrase from a large dictionary) and never reusing passwords across two sites.',
      },
      {
        question: 'What does "Avoid Ambiguous (0/O, 1/l)" do?',
        answer:
          'It omits visually confusable characters like zero (0) vs. uppercase O, and digit 1 vs. lowercase l/uppercase I—helpful whenever a password must be typed manually on a TV or phone.',
      },
      {
        question: 'Why choose a passphrase vs. random characters?',
        answer:
          'Hyphenated word passphrases are dramatically easier to type on mobile keyboards for master vaults while still providing strong length—though you should always store random account passwords in a reputable password manager.',
      },
    ],
  },
};
