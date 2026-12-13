import type { GuideMeta } from './guidesData';

export const LONG_GUIDES_PART_1: GuideMeta[] = [
  {
    slug: 'mortgage-amortization-and-extra-payments-guide',
    title: 'How US Mortgage Amortization Works (And How Extra Payments Save Years)',
    categoryLabel: 'Home Buying',
    readTime: '6 min read',
    publishedDate: 'December 2026',
    seoTitle: 'How US Mortgage Amortization Works – Formula & Extra Payment Math | ClearKit',
    seoDescription:
      'Learn how US fixed-rate mortgage amortization splits each monthly check between principal and interest, how PITI works, and how extra principal payments cut loan years.',
    summary:
      'A complete walkthrough of US mortgage amortization formulas, PITI escrow components, PMI removal thresholds, and why early extra principal payments matter.',
    relatedToolSlug: 'mortgage-calculator',
    relatedToolName: 'US Mortgage Calculator',
    sections: [
      {
        heading: 'What Amortization Actually Means for Homebuyers',
        body: [
          'When you sign a 30-year or 15-year fixed-rate mortgage in the United States, your lender promises a level Principal and Interest (P&I) payment that never changes over the entire loan term. Yet the internal split between interest and principal shifts dramatically between month 1 and month 360. That gradual shift from mostly interest to mostly principal repayment is called mortgage amortization.',
          'Many first-time homebuyers look at their very first mortgage statement and feel startled to see that only a small fraction of a $2,200 payment actually lowered their loan balance. Nothing is broken or predatory about that split; it simply reflects the mathematical reality that interest each month is calculated strictly against your unpaid principal balance remaining at the start of that billing cycle.',
        ],
      },
      {
        heading: 'The Standard Monthly Amortization Formula',
        body: [
          'Conventional US mortgages use simple monthly compounding on the remaining balance rather than add-on interest. Every 30-day cycle, your servicer takes your current unpaid principal balance, multiplies it by your annual interest rate, and divides by 12. That product is the interest portion for the month. Whatever remains from your fixed P&I check reduces your principal.',
          'Consider a $340,000 loan (for instance, a $425,000 home with 20% down) at a 6.65% fixed annual rate over 30 years. Using the standard annuity payment formula M = P × [r(1 + r)^n] ÷ [(1 + r)^n − 1], where P is $340,000, r is 0.0665 ÷ 12 (0.00554167), and n is 360 payments, the fixed monthly P&I comes out to $2,182.61.',
          'In Month 1, interest equals $340,000 × 0.00554167, or $1,884.17. That leaves only $298.44 to shrink the principal balance to $339,701.56. In Month 2, interest is computed on $339,701.56—so interest drops slightly to $1,882.51, and principal paydown inches up to $300.10. Over the first five years, principal progress feels modest, yet by Year 18 to 20, monthly principal reduction overtakes interest and accelerates rapidly toward payoff.',
        ],
      },
      {
        heading: 'PITI: Why Principal & Interest Are Only Part of Your Check',
        body: [
          'Online home listings often advertise an estimated monthly figure built purely from Principal and Interest. In real US closing disclosures—such as the Consumer Financial Protection Bureau (CFPB) Loan Estimate—housing affordability depends on PITI: Principal, Interest, Property Taxes, and Homeowners Insurance, plus Homeowners Association (HOA) dues and Private Mortgage Insurance (PMI) when applicable.',
          'County property taxes and homeowners insurance premiums are typically collected monthly into a lender-managed escrow account. Because local property tax rates vary widely from county to county and state to state, two identically priced $425,000 homes can differ by $400 to $700 per month depending on local millage rates and coastal or severe-weather insurance costs. Unlike your fixed P&I rate, taxes and insurance adjust annually as local assessments and policy renewals change.',
        ],
      },
      {
        heading: 'How Private Mortgage Insurance (PMI) Works Under Federal Law',
        body: [
          'If your down payment on a conventional loan is below 20% of the purchase price, lenders normally add borrower-paid Private Mortgage Insurance (PMI). PMI protects the lender against default—not the buyer—and varies with credit score and loan-to-value (LTV) ratio.',
          'Fortunately, PMI is not permanent on conventional mortgages. Under the federal Homeowners Protection Act of 1998, you have the right to request PMI cancellation in writing on the date your scheduled or actual balance reaches 80% of the original home value, provided you have a good payment history and no subordinate liens. Even without a request, servicers must automatically terminate PMI once your scheduled amortization reaches 78% LTV.',
        ],
      },
      {
        heading: 'Why Extra Principal Payments Are Most Powerful Early On',
        body: [
          'Every extra dollar sent directly toward loan principal permanently eliminates future interest that dollar would otherwise have accrued for the remainder of the loan. Adding just $200 per month strictly toward principal starting in Year 1 on a 30-year 6.65% mortgage can shave several years off the payoff timeline and eliminate tens of thousands of dollars in lifetime interest.',
          'Before sending extra checks, confirm with your mortgage servicer that additional funds are applied immediately to Principal Only rather than held in suspense as an early advance toward next month’s regularly scheduled billing cycle. Also verify your balance sheet first: carrying high-interest credit card balances or skipping an employer 401(k) match generally costs more than prepaying a mid-single-digit fixed mortgage.',
        ],
      },
      {
        heading: 'Putting the Numbers Together Before You Make an Offer',
        body: [
          'Comparing 15-year and 30-year scenarios side by side helps you balance monthly cash-flow breathing room against lifetime interest cost. Many buyers pick a 30-year fixed mortgage for the lower required minimum payment—giving flexibility during tight months—and voluntarily prepay principal whenever bonuses or surplus savings arrive. Use ClearKit’s US Mortgage Calculator to model exact PITI outflows, toggle PMI under 20% down, and inspect Year 1, Year 5, Year 10, and Year 20 amortization milestones right in your browser.',
        ],
      },
    ],
  },
  {
    slug: 'salary-to-hourly-math-usa-overtime-pto',
    title: 'Salary to Hourly Pay in the US: 2,080 Hours, Overtime & PTO Math',
    categoryLabel: 'Career & Pay',
    readTime: '7 min read',
    publishedDate: 'December 2026',
    seoTitle: 'Salary to Hourly Pay in the US – 2,080 Hours, FLSA & PTO Math | ClearKit',
    seoDescription:
      'Compare US annual salaries against hourly wages using the 2,080-hour rule, FLSA non-exempt overtime rules, paid vacation weeks, and 24 vs. 26 paychecks.',
    summary:
      'How American employers translate hourly rates into annual offers, what FLSA overtime rules change, and how unpaid time off shifts your real hourly wage.',
    relatedToolSlug: 'salary-to-hourly-calculator',
    relatedToolName: 'Salary to Hourly Calculator',
    sections: [
      {
        heading: 'Where the Standard 2,080-Hour Baseline Comes From',
        body: [
          'Across US human resources departments, payroll systems, and federal compensation schedules—including U.S. Office of Personnel Management (OPM) pay tables—a standard full-time work year is anchored at 2,080 hours. The math is straightforward: 40 regular hours per week multiplied by 52 weeks per year equals 2,080 hours.',
          'Because a salaried W-2 employee generally continues receiving regular paychecks during federal holidays and paid vacation days, dividing a $75,000 annual salary by 2,080 yields an equivalent hourly rate of $36.06/hour. Reversing the math works cleanly too: a $25.00/hour full-time job paying 52 weeks per year annualizes to $52,000 gross before taxes or benefits.',
        ],
      },
      {
        heading: 'Adjusting for Unpaid Vacation, Freelance Gaps & Part-Time Schedules',
        body: [
          'The 2,080-hour shortcut assumes every single week of the year is paid. That assumption breaks down immediately for independent 1099 contractors, seasonal tradespeople, and hourly employees without paid time off (PTO). If an hourly consultant takes two unpaid weeks off for holidays and illness plus one unpaid week between client contracts, they bill for 49 weeks rather than 52.',
          'On 49 paid weeks at 40 hours per week (1,960 billable hours), earning $75,000 gross requires an hourly rate of $38.27/hour rather than $36.06/hour. Even more striking, consider a W-2 employee offered two weeks of paid vacation, eleven paid federal holidays, and five paid sick days: they only sit at a desk roughly 1,872 hours a year to earn that full 2,080-hour salary. Always adjust Paid Weeks per Year—plus self-employment payroll taxes and health insurance costs—when weighing W-2 salaried offers against hourly 1099 contract rates.',
        ],
      },
      {
        heading: 'FLSA Exempt vs. Non-Exempt Overtime Rules',
        body: [
          'Under the federal Fair Labor Standards Act (FLSA) administered by the U.S. Department of Labor, US workers are classified as either non-exempt or exempt. Non-exempt workers—most hourly employees and certain lower-salaried roles—must legally earn overtime pay of at least 1.5 times their regular hourly rate for hours worked beyond 40 in a single workweek (and states such as California add daily overtime protections beyond 8 hours in a day).',
          'Exempt salaried roles that satisfy executive, administrative, or professional duties tests and federal/state salary thresholds receive a fixed annual paycheck regardless of whether a busy launch week takes 38 hours or 55 hours. When weighing a salaried promotion against an hourly role with regular overtime, compute your true effective hourly wage using realistic average weekly hours rather than assuming a flat 40-hour schedule. For example, earning $75,000 while averaging 48 hours a week across 50 working weeks yields an effective hourly rate of only $31.25/hour—less than a $28/hour non-exempt worker earning time-and-a-half for those extra 8 weekly hours.',
        ],
      },
      {
        heading: 'Bi-Weekly (26) vs. Semi-Monthly (24) vs. Weekly (52) Paychecks',
        body: [
          'Even when two salaried workers earn the exact same $78,000 per year, their individual paychecks arrive on different calendars and show different dollar amounts. Employers on a bi-weekly payroll pay every other Friday—producing 26 paychecks per year of $3,000 gross each. Because 10 calendar months contain two Friday paydays and two months contain three paydays, bi-weekly workers experience two "extra paycheck" months each year.',
          'Employers on a semi-monthly payroll pay twice per month—commonly on the 1st and 15th—producing 24 paychecks per year of $3,250 gross each. Semi-monthly paychecks are 8.33% larger per deposit and line up cleanly with monthly rent and mortgage billing dates, whereas bi-weekly households can budget around two paychecks per month and direct those two bonus third-paycheck months straight toward an emergency fund or debt payoff.',
        ],
      },
      {
        heading: 'Comparing Benefits & Total Compensation Beyond Base Pay',
        body: [
          'Two offers paying the same hourly figure can diverge widely in real financial value once workplace benefits enter the picture. Employer-sponsored health insurance alone often saves a family several thousand dollars a year compared with buying an unsubsidized marketplace plan. Add a 4% 401(k) employer match ($3,000 on a $75,000 salary), paid parental leave, and tuition or commuter stipends, and a $36/hour W-2 package frequently matches a $45–$50/hour 1099 freelance contract after paying the 15.3% self-employment Social Security and Medicare tax.',
        ],
      },
      {
        heading: 'Estimating Gross vs. Net Take-Home Pay Safely',
        body: [
          'Gross salary is never the cash amount that lands in your checking account. Every W-2 paycheck deducts federal income tax withholding (based on IRS brackets and your Form W-4), mandatory FICA payroll taxes (6.2% Social Security up to the annual wage cap plus 1.45% Medicare), applicable state and municipal income taxes, plus voluntary pre-tax health insurance premiums, HSA deductions, and 401(k) deferrals.',
          'Using a realistic combined withholding percentage inside ClearKit’s Salary to Hourly Calculator gives an immediate take-home preview across hourly, weekly, bi-weekly, semi-monthly, monthly, and annual rows so you can sanity-check rent ratios or compare competing job offers privately in seconds.',
        ],
      },
    ],
  },
  {
    slug: '401k-vs-roth-ira-us-retirement-guide',
    title: '401(k) vs. Traditional & Roth IRA in the US: Match, Limits & Tax Strategy',
    categoryLabel: 'Retirement',
    readTime: '7 min read',
    publishedDate: 'December 2026',
    seoTitle: '401(k) vs. IRA in the US – Employer Match, Tax Rules & Order of Investing | ClearKit',
    seoDescription:
      'Compare workplace 401(k) plans against Traditional and Roth IRAs in the US, including employer matching math, IRS contribution caps, and withdrawal tax rules.',
    summary:
      'Understand how US employer 401(k) matches, pre-tax deferrals, and Roth IRAs work together so you prioritize each dollar effectively.',
    relatedToolSlug: '401k-retirement-calculator',
    relatedToolName: 'US 401(k) Retirement Calculator',
    sections: [
      {
        heading: 'Core Differences Between a 401(k) and an IRA',
        body: [
          'Americans building long-term retirement wealth most commonly divide contributions between a workplace 401(k) plan and an Individual Retirement Account (IRA). While both account structures shelter investment dividends, interest, and capital gains from annual taxation while funds stay invested, they differ in eligibility, how you open them, how much the IRS permits you to save annually, and whether your employer contributes matching dollars.',
          'A 401(k) (or 403(b)/457(b) for nonprofit and government workers) is established by your employer through automatic payroll deductions and uses a curated menu of mutual funds or target-date funds chosen by your plan sponsor. By contrast, an IRA—whether Traditional or Roth—is an independent personal account you open at any US brokerage, giving you broad freedom to pick low-cost index funds, ETFs, or Treasury bonds without relying on an employer plan.',
        ],
      },
      {
        heading: 'Why Capturing the Full 401(k) Employer Match Always Comes First',
        body: [
          'US financial planners nearly universally agree on Priority Number One: before funding any standalone IRA or taxable brokerage account, contribute at least enough to your workplace 401(k) to unlock 100% of your employer’s matching formula.',
          'For example, suppose you earn $85,000 and your company offers a dollar-for-dollar match up to 4% of salary. Contributing 4% ($3,400/year) triggers an automatic $3,400 employer match—an immediate 100% return on those dollars before market compounding even begins. Even under a tiered formula such as 100% on the first 3% plus 50% on the next 2% (requiring 5% employee deferral to claim a 4% match), leaving employer match money unclaimed equals declining part of your earned compensation. Also check your HR Summary Plan Description for the vesting schedule—some plans vest employer match immediately while others use a 3-year cliff or 2-to-6-year graded schedule.',
        ],
      },
      {
        heading: 'Pre-Tax (Traditional) vs. After-Tax (Roth) Tax Timing',
        body: [
          'Both 401(k)s and IRAs commonly offer Traditional and Roth tax flavors. With Traditional pre-tax contributions, every dollar reduces your taxable ordinary income in the year contributed, compounds tax-deferred, and gets taxed as ordinary income when withdrawn in retirement. With Roth contributions, you pay income tax upfront at today’s marginal rate, and both your contributions and decades of compound growth can be withdrawn 100% federal-tax-free in retirement once qualified distribution age (59½) and the five-year holding rule are satisfied.',
          'Deciding between Traditional and Roth largely hinges on your current marginal tax bracket versus your expected retirement bracket. Traditional pre-tax deferrals tend to win during high-earning peak career years in high-tax states, saving 24% to 35%+ on federal taxes today. Roth contributions shine earlier in a career (for example in the 12% or 22% federal bracket) or when balancing tax diversification so retirees have both tax-deferred and tax-free buckets to manage Medicare IRMAA brackets later.',
        ],
      },
      {
        heading: 'Understanding IRS Contribution Limits & Catch-Up Provisions',
        body: [
          'The Internal Revenue Service sets separate annual dollar caps for workplace 401(k) plans and individual IRAs, indexing them periodically for inflation. Standard employee elective deferral limits on 401(k)s ($23,500 in 2025 for workers under 50, plus catch-up deferrals starting at age 50 and enhanced catch-up room for ages 60–63 under SECURE 2.0) are more than triple the standard IRA limit ($7,000 in 2025, plus a $1,000 catch-up at age 50+).',
          'Importantly, your employer’s matching deposits do not count against your personal employee 401(k) elective cap; combined employee plus employer contributions sit under a much higher overall Section 415(c) ceiling. Also remember that direct Roth IRA eligibility phases out above IRS Modified Adjusted Gross Income (MAGI) limits, whereas workplace Roth 401(k) payroll deferrals carry no income cutoff.',
        ],
      },
      {
        heading: 'Evaluating Fund Expense Ratios & Old Job Rollovers',
        body: [
          'Over 30 years of compounding, investment fees quietly drain returns just as noticeably as taxes. Look closely inside your 401(k) fund sheet for annual expense ratios: broad US index funds often cost 0.02% to 0.08% per year, whereas legacy actively managed funds inside smaller company plans can charge 0.65% to 1.15%. When leaving an employer, comparing your former plan fees against rolling that old balance directly into a low-cost Traditional or Roth IRA—or your new employer’s 401(k)—can protect tens of thousands in long-term compounding.',
        ],
      },
      {
        heading: 'A Practical Order of Operations for US Savers',
        body: [
          'A clean blueprint followed by many US households starts with: (1) Build an initial 1–3 month cash starter reserve and pay off high-interest debt; (2) Contribute to your workplace 401(k) up to the full employer match; (3) Fund a Health Savings Account (HSA) if enrolled in an eligible High-Deductible Health Plan or fund a Roth IRA for low-fee fund flexibility; (4) Return to your 401(k) to raise total savings toward 15% of gross household pay (including employer match) up to the annual IRS cap.',
        ],
      },
      {
        heading: 'How Compound Growth Multiplies Steady Contributions',
        body: [
          'Saving 12% to 15% of gross pay consistently starting at age 25 or 30 often accumulates dramatically more wealth than waiting until age 45 and saving twice as much per paycheck. Because investment gains compound on top of past gains, the final ten years before retirement routinely produce more new dollars than the first twenty years combined. Test your salary, current balance, match percentage, and expected return in ClearKit’s US 401(k) Retirement Calculator to model your projected balance and 4% guideline monthly income.',
        ],
      },
    ],
  },
  {
    slug: 'auto-loan-apr-term-length-trade-in-guide',
    title: 'US Auto Loan Math Explained: APR, 36–84 Month Terms & Trade-In Tax Rules',
    categoryLabel: 'Auto & Debt',
    readTime: '7 min read',
    publishedDate: 'December 2026',
    seoTitle: 'US Auto Loan Math – APR, Loan Term, Out-the-Door Price & Trade-In Tax | ClearKit',
    seoDescription:
      'See how extending a car loan from 48 to 72 or 84 months raises total interest, why trade-in sales tax credits vary by US state, and how to compare dealer quotes.',
    summary:
      'Break down out-the-door car pricing, negative equity risks on long 72-to-84-month loans, and why trade-in sales tax rules differ across US states.',
    relatedToolSlug: 'auto-loan-calculator',
    relatedToolName: 'US Auto Loan Calculator',
    sections: [
      {
        heading: 'Negotiate Out-the-Door Price, Never Just Monthly Payment',
        body: [
          'One of the oldest traps on US dealership lots begins with an innocent question: "What monthly payment are you hoping to keep this under?" Focusing exclusively on a monthly budget lets a dealership finance desk stretch a 48- or 60-month loan out to 72 or 84 months—shrinking the monthly draft while quietly adding thousands in extra interest charges and bundling add-on service contracts or paint packages into financed principal.',
          'Prepared car buyers keep negotiations anchored strictly on the Out-the-Door (OTD) total: agreed vehicle selling price, minus manufacturer rebates, minus trade-in allowance, plus applicable state/county sales tax and legitimate DMV title, tag, and doc fees. Once the total loan amount is locked on paper, you already know within dollars what your monthly check should be at any APR.',
        ],
      },
      {
        heading: 'How Loan Term Length Shapes Monthly Cash Flow vs. Total Interest',
        body: [
          'Consider a concrete US example: financing $31,500 after down payment, trade-in, tax, and title fees. At a 6.49% APR on a 48-month loan, your monthly payment is $746.91 and lifetime interest totals $4,352. Stretch that identical $31,500 balance to 60 months and the payment eases to $616.20/month—yet total interest climbs to $5,472. Stretch it again to 84 months—and note that 7-year auto loans typically carry an APR roughly 0.75% to 1.50% higher, say 7.49%—and your payment drops to $483.00 while interest spikes past $9,072.',
          'Multi-year loans of 72 to 84 months also amplify negative equity ("being upside down"). New vehicles depreciate steepest during Years 1 through 3. Paying slowly along an 84-month schedule frequently means owing $24,000 on a car whose wholesale market value has fallen to $19,000. If the car is stolen, totaled in a collision, or needs to be traded early, you must pay that $5,000 gap out of pocket or roll old debt onto your next vehicle.',
        ],
      },
      {
        heading: 'State Sales Tax Rules on Vehicle Trade-Ins',
        body: [
          'When trading in an existing car at a dealership, state tax law makes an immediate dollar difference in how much principal you finance. In more than 40 US states—including Texas, Florida, Illinois, New York, Ohio, Georgia, and Pennsylvania—sales tax applies only to the net price difference between the new vehicle and your trade-in allowance. On a $36,000 SUV with a $10,000 trade-in and a 7.00% combined rate, taxing only the $26,000 net difference saves $700 in upfront sales tax.',
          'By contrast, several jurisdictions—most notably California, Michigan, Virginia, Hawaii, Kentucky, and Montana—assess sales tax on the full gross selling price regardless of trade-in value (though certain partial exemptions or vehicle caps may apply locally). Unchecking the trade-in sales tax credit toggle in ClearKit’s US Auto Loan Calculator lets shoppers in non-credit states match exact DMV worksheets.',
        ],
      },
      {
        heading: '0% Manufacturer APR Promos vs. Cash Rebates',
        body: [
          'Dealership ads frequently pitch a choice between 0% promotional financing and a $2,500 to $4,000 customer cash rebate paired with standard bank rates. You do not need to guess which deal wins. Financing $32,000 for 60 months at 0% APR costs $533.33/month with zero interest ($32,000 total payments). Taking a $3,500 cash rebate shrinks principal to $28,500—and at a 5.99% credit union APR over 60 months, your payment is $550.85/month with $4,551 interest, totaling $33,051. In that scenario, 0% APR saves roughly $1,051 unless you plan to pay the loan off early.',
        ],
      },
      {
        heading: 'Why Rolling Negative Equity or Add-Ons Into Financing Hurts Twice',
        body: [
          'Financing sales tax, doc fees, extended warranties, or remaining loan balances from an old car means paying 6% to 10%+ APR interest on charges that carry zero resale value. Whenever cash flow permits, covering at least sales tax, title, and 10% to 20% down upfront keeps your loan principal below the car’s value from Day 1 and reduces or eliminates the need for separate GAP insurance.',
        ],
      },
      {
        heading: 'Understanding New vs. Used Interest Rates & Credit Union Pre-Approval',
        body: [
          'Lenders generally charge higher APRs on used cars than new cars—and higher rates still on vehicles older than five to seven model years—because used collateral carries shorter remaining service life. Before setting foot inside a dealership showroom, request a pre-approval quote from your local credit union or bank (hard auto credit inquiries made within a short 14-to-45-day shopping window typically count as a single rate-shopping pull under FICO scoring models).',
          'Walking in with a written 5.99% or 6.49% APR pre-approval gives you a transparent benchmark under Federal Trade Commission (FTC) and Truth in Lending disclosures: either the dealer finance manager matches or beats your credit union rate with identical loan terms, or you pay cleanly using your pre-approved financing.',
        ],
      },
      {
        heading: 'Bi-Weekly Auto Loan Payments & Principal Prepayment Checks',
        body: [
          'If you already carry a 60- or 72-month car loan, check your loan contract to confirm there is no prepayment penalty (most standard US consumer bank and credit union auto loans carry zero prepayment penalties). Sending an extra $50 to $100 per month directly toward principal—or rounding a $516 monthly note up to $600—shaves months off the backend of the loan and lowers total interest paid without committing to a stressful higher required payment.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-split-a-restaurant-bill-fairly',
    title: 'How to Split a Restaurant Bill Fairly in the US (Tax, Tip & Group Checks)',
    categoryLabel: 'Everyday Money',
    readTime: '6 min read',
    publishedDate: 'December 2026',
    seoTitle: 'How to Split a Restaurant Bill Fairly (US Tax & Tip Math) | ClearKit',
    seoDescription:
      'Learn clean methods for splitting group dinner tabs in the US, calculating pre-tax gratuity, handling automatic large-party service charges, and settling via peer apps.',
    summary:
      'Practical group math for splitting shared meals, separating alcohol from non-drinkers, checking auto-gratuity lines, and avoiding double-tipping.',
    relatedToolSlug: 'tip-calculator',
    relatedToolName: 'US Tip & Split Bill Calculator',
    sections: [
      {
        heading: 'Why Group Dinner Math Goes Wrong So Often',
        body: [
          'Splitting a restaurant check among friends, relatives, or coworkers is one of the fastest ways for simple arithmetic to turn awkward at the end of an enjoyable night. Between pre-tax subtotals, state and municipal hospitality taxes, shared appetizers, craft cocktails versus sodas, and pre-calculated "suggested tip" buttons printed at the bottom of handheld payment tablets, someone almost always ends up overpaying while another person accidentally shorts the tip.',
          'Following a structured 60-second routine keeps every dinner table calm, ensures your server receives a fair gratuity, and prevents anyone from subsidizing another person’s bar tab unintentionally.',
        ],
      },
      {
        heading: 'Pre-Tax Subtotal vs. Post-Tax Receipt Percentages',
        body: [
          'Standard US dining etiquette—referenced by hospitality guides such as the Emily Post Institute—calculates gratuity on the pre-tax food and beverage subtotal rather than on top of state, county, and city sales taxes. In high-tax metro areas like New York City (8.875%), Seattle (10.35%), or Chicago (where combined food/liquor taxes frequently pass 10.75%), calculating a 20% tip on the post-tax grand total quietly pushes your real pre-tax tip rate above 22%.',
          'Take ten seconds to check printed "Suggested Tip: 18% / 20% / 25%" rows on paper receipts or square/toast card readers. Many restaurant point-of-sale defaults compute those suggested dollar rows on the final taxed total unless manually reconfigured. Entering the pre-tax food subtotal directly into ClearKit’s US Tip & Split Bill Calculator reveals the exact pre-tax tip and divides the true total accurately.',
        ],
      },
      {
        heading: 'Watch for Automatic Gratuity & Service Charges on Parties of 6+',
        body: [
          'Most full-service American restaurants automatically add an 18% or 20% automatic gratuity, "large-party charge," or kitchen/hospitality fee whenever tables seat five, six, or eight or more guests. Under Internal Revenue Service (IRS) payroll classifications, mandatory automatic service charges are legally distinct from voluntary customer tips and usually appear cleanly above the final total line.',
          'Before everyone adds another 20% on top, always read the itemized check from top to bottom for lines reading "Auto Grat", "Service Charge", "Large Party 18%", or "Kitchen Fee". If an 18% or 20% gratuity is already included, you do not owe a second 20%—simply tip a small extra amount only if service was exceptional.',
        ],
      },
      {
        heading: 'Handling Coupons, Gift Cards & Happy-Hour Discounts Properly',
        body: [
          'A quiet etiquette detail many diners overlook is tipping on discounted bills. If you used a $25 promotional voucher, restaurant-week discount, or BOGO entrée deal that knocked a $100 meal down to $75, your server still carried and serviced $100 worth of food and drinks. Calculating 18% to 20% on the original pre-discount menu value ensures service staff aren’t penalized because the restaurant ran a promotion.',
          'The exact same rule applies when paying partially with a gift card: calculate your 18% to 20% tip on the full meal subtotal before subtracting the gift card balance from what remains on your credit card.',
        ],
      },
      {
        heading: 'Two Clean Ways to Split Fairly Across Big Tables',
        body: [
          'Method 1 — Equal Split (Best When Everyone Ordered Similarly): Divide the full grand total—pre-tax subtotal plus sales tax plus 18%–20% pre-tax tip—equally by the number of diners. One person pays the whole ticket on a single card (avoiding ten separate card swipes for the server) and taps "Copy Split" in ClearKit to paste exact Venmo, Zelle, or Apple Cash amounts into the group thread.',
          'Method 2 — Proportional Alcohol Adjustment (Best When Drinks Skew the Tab): Nothing ruins a group split faster than non-drinkers paying $55 for a $22 pasta while two guests shared three rounds of $18 cocktails. Subtract itemized bar drinks onto the drinkers’ shares first, then split shared appetizers, entrees, tax, and tip proportionally—or simply multiply every diner’s individual pre-tax food + drink items by `(1 + TaxRate + TipRate)`. That single multiplier (for example, `× 1.28` with 8% tax and 20% tip) makes itemized checks effortless in under thirty seconds.',
        ],
      },
      {
        heading: 'US Tipping Benchmarks Outside Full-Service Dining',
        body: [
          'Not every hospitality interaction calls for the exact same percentage. At full-service sit-down restaurants and cocktail bars, 18% to 20% on pre-tax food (or $1–$2 per drink at a bar counter) remains the core US norm. At walk-up coffee counters, bakeries, or takeout pickup counters, leaving $1 to $2 or 10% for elaborate multi-item packaging is appreciated rather than mandatory. For food delivery drivers driving in traffic or bad weather, 15% to 20% (with a $4 to $5 minimum on small solo orders) reflects the mileage and time spent delivering to your door.',
        ],
      },
      {
        heading: 'Quick Group Etiquette Rules That Prevent Awkward Moments',
        body: [
          'Before sitting down with a table of eight or more, agree aloud on whether everyone is splitting evenly or paying separately so nobody orders pricey surf-and-turf expecting an equal split with a friend’s soup. If one diner covers the check on a single card, verify that ClearKit’s rounded total covers all pennies cleanly, then send peer-to-peer reimbursements before leaving the table.',
        ],
      },
    ],
  },
  {
    slug: 'sales-tax-state-local-reverse-receipt-guide',
    title: 'How US Sales Tax Works by State & City (Plus Reverse-Receipt Math)',
    categoryLabel: 'Taxes & Shopping',
    readTime: '7 min read',
    publishedDate: 'December 2026',
    seoTitle: 'How US Sales Tax Works – State Rates, Local Add-Ons & Reverse Tax | ClearKit',
    seoDescription:
      'Understand state base sales tax vs. county and city add-ons across the US, origin vs. destination sourcing, and how to reverse-calculate pre-tax prices from receipts.',
    summary:
      'Why US shelf prices exclude tax, how combined city and transit rates add up at checkout, and the exact division formula to back out tax from a receipt.',
    relatedToolSlug: 'sales-tax-calculator',
    relatedToolName: 'US Sales Tax Calculator',
    sections: [
      {
        heading: 'Why American Price Tags Exclude Sales Tax',
        body: [
          'Unlike Value Added Tax (VAT) systems across Europe or GST in Canada and Australia—where shelf tags display the exact tax-included amount you hand the cashier—retailers in the United States list pre-tax shelf prices and compute sales tax only at the checkout counter or online cart.',
          'The practical driver is extreme jurisdictional granularity. The United States has no federal national sales tax. Instead, 45 states and the District of Columbia impose statewide sales taxes while thousands of counties, cities, school districts, and regional transit agencies layer local taxes on top. A national chain operating across hundreds of ZIP codes would otherwise have to reprint different shelf tags and advertisements for stores only five miles apart.',
        ],
      },
      {
        heading: 'State Base Rate vs. Combined Local Checkout Rate',
        body: [
          'Mistaking a state’s headline base rate for your actual register rate is one of the most common US budgeting surprises. Consider data tracked by the Federation of Tax Administrators (FTA): California’s statewide base sales and use tax rate is 7.25%, yet local county and district add-ons push combined rates in Los Angeles County or parts of Alameda County to 9.50%–10.75%. Texas sets a 6.25% state base, while most cities add the full 2.00% local cap for an 8.25% checkout rate. New York State’s 4.00% base jumps to 8.875% inside New York City once city and Metropolitan Commuter Transportation District taxes apply.',
          'Meanwhile, high-population states such as Florida (6.00% base plus up to 1%–2% county surtax, often capping surtaxes on single big-ticket items above $5,000), Illinois (6.25% base plus steep local rates in Chicago), and Washington (6.50% base with combined Seattle rates above 10%) illustrate why checking local combined rates matters before buying furniture, electronics, or appliances.',
          'Conversely, the five "NOMAD" states—New Hampshire, Oregon, Montana, Alaska, and Delaware—charge 0% statewide sales tax. Even there, keep an eye on local rules: while Delaware, Montana, New Hampshire, and Oregon are virtually tax-free statewide on everyday retail goods, Alaska grants home-rule cities and boroughs authority to charge local municipal sales taxes (commonly 1% to 7% in tourist or urban areas).',
        ],
      },
      {
        heading: 'Exemptions for Groceries, Prescription Drugs & Clothing',
        body: [
          'Combined sales tax rates do not apply uniformly to every item in a shopping cart. Most US states exempt unprepared supermarket groceries and prescription medications from statewide sales tax—or tax groceries at a lower 1%–4% rate—while continuing to tax hot prepared restaurant meals at full rates. Several states, notably Pennsylvania and New Jersey, also exempt everyday clothing and footwear while still taxing luxury accessories or sporting gear.',
        ],
      },
      {
        heading: 'Origin vs. Destination Sourcing for Online Orders & State Holidays',
        body: [
          'Following the U.S. Supreme Court’s 2018 South Dakota v. Wayfair decision, online retailers with sufficient sales volume in a state must collect sales tax at checkout. Most US states use destination-based sourcing for shipped online orders, applying the combined state and local rate at the buyer’s delivery street address rather than the fulfillment warehouse’s home ZIP code.',
          'In addition, roughly 17 to 19 states host annual back-to-school, hurricane-preparedness, or Energy Star sales-tax holidays lasting one to two weekends where qualifying purchases under a per-item dollar threshold enjoy temporary 0% sales tax.',
        ],
      },
      {
        heading: 'Use Tax When Buying Out-of-State or Tax-Free Goods',
        body: [
          'Many shoppers do not realize that every state with a sales tax also maintains a companion "use tax" on taxable goods purchased out of state or online without tax collected and brought home for use. When a large out-of-state dealer skips charging tax on a high-value item, state revenue departments generally expect buyers to self-report equivalent use tax on state income tax returns (or at DMV titling for out-of-state vehicles).',
        ],
      },
      {
        heading: 'The Exact Formula to Reverse-Calculate Sales Tax From Any Total',
        body: [
          'Bookkeepers, reimbursement filers, and small merchants regularly face a tax-inclusive receipt total—say $214.49 all-in at a 7.25% rate—and need to recover the original pre-tax subtotal and tax paid.',
          'A very common mistake is multiplying $214.49 by 7.25% and subtracting ($214.49 − $15.55 = $198.94). That yields the wrong subtotal because 7.25% was originally added onto the smaller pre-tax price, not the larger grand total! Instead, always divide by `(1 + tax rate as decimal)`: `$214.49 ÷ 1.0725 = $199.99` pre-tax price, leaving exact sales tax paid of `$214.49 − $199.99 = $14.50`. Switch to Reverse Tax mode inside ClearKit’s US Sales Tax Calculator to back out pre-tax numbers cleanly on any invoice or expense report.',
        ],
      },
      {
        heading: 'Practical Tip Before Big-Ticket Retail Purchases',
        body: [
          'When budgeting for appliances, laptops, home renovation materials, or furniture above $1,000, look up the exact city plus county combined tax rate rather than relying only on the state headline percentage. On a $2,500 laptop purchase, the difference between a 6% state base and a 9.75% combined metro checkout rate adds nearly $94 unexpectedly at the register.',
        ],
      },
    ],
  },
];
