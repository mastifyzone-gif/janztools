export interface GuideSummaryMeta {
  slug: string;
  title: string;
  categoryLabel: string;
  readTime: string;
  publishedDate: string;
  seoTitle: string;
  seoDescription: string;
  summary: string;
  relatedToolSlug: string;
  relatedToolName: string;
}

export const US_GUIDES_META: GuideSummaryMeta[] = [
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
  },
  {
    slug: 'salary-to-hourly-math-usa-overtime-pto',
    title: 'Salary to Hourly Pay in the US: 2,080 Hours, Overtime & PTO Math',
    categoryLabel: 'Career & Pay',
    readTime: '6 min read',
    publishedDate: 'December 2026',
    seoTitle: 'Salary to Hourly Pay in the US – 2,080 Hours, FLSA & PTO Math | ClearKit',
    seoDescription:
      'Compare US annual salaries against hourly wages using the 2,080-hour rule, FLSA non-exempt overtime rules, paid vacation weeks, and 24 vs. 26 paychecks.',
    summary:
      'How American employers translate hourly rates into annual offers, what FLSA overtime rules change, and how unpaid time off shifts your real hourly wage.',
    relatedToolSlug: 'salary-to-hourly-calculator',
    relatedToolName: 'Salary to Hourly Calculator',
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
  },
  {
    slug: 'auto-loan-apr-term-length-trade-in-guide',
    title: 'US Auto Loan Math Explained: APR, 36–84 Month Terms & Trade-In Tax Rules',
    categoryLabel: 'Auto & Debt',
    readTime: '6 min read',
    publishedDate: 'December 2026',
    seoTitle: 'US Auto Loan Math – APR, Loan Term, Out-the-Door Price & Trade-In Tax | ClearKit',
    seoDescription:
      'See how extending a car loan from 48 to 72 or 84 months raises total interest, why trade-in sales tax credits vary by US state, and how to compare dealer quotes.',
    summary:
      'Break down out-the-door car pricing, negative equity risks on long 72-to-84-month loans, and why trade-in sales tax rules differ across US states.',
    relatedToolSlug: 'auto-loan-calculator',
    relatedToolName: 'US Auto Loan Calculator',
  },
  {
    slug: 'how-to-split-a-restaurant-bill-fairly',
    title: 'How to Split a Restaurant Bill Fairly in the US (Tax, Tip & Group Checks)',
    categoryLabel: 'Everyday Money',
    readTime: '5 min read',
    publishedDate: 'December 2026',
    seoTitle: 'How to Split a Restaurant Bill Fairly (US Tax & Tip Math) | ClearKit',
    seoDescription:
      'Learn clean methods for splitting group dinner tabs in the US, calculating pre-tax gratuity, handling automatic large-party service charges, and settling via peer apps.',
    summary:
      'Practical group math for splitting shared meals, separating alcohol from non-drinkers, checking auto-gratuity lines, and avoiding double-tipping.',
    relatedToolSlug: 'tip-calculator',
    relatedToolName: 'US Tip & Split Bill Calculator',
  },
  {
    slug: 'sales-tax-state-local-reverse-receipt-guide',
    title: 'How US Sales Tax Works by State & City (Plus Reverse-Receipt Math)',
    categoryLabel: 'Taxes & Shopping',
    readTime: '6 min read',
    publishedDate: 'December 2026',
    seoTitle: 'How US Sales Tax Works – State Rates, Local Add-Ons & Reverse Tax | ClearKit',
    seoDescription:
      'Understand state base sales tax vs. county and city add-ons across the US, origin vs. destination sourcing, and how to reverse-calculate pre-tax prices from receipts.',
    summary:
      'Why US shelf prices exclude tax, how combined city and transit rates add up at checkout, and the exact division formula to back out tax from a receipt.',
    relatedToolSlug: 'sales-tax-calculator',
    relatedToolName: 'US Sales Tax Calculator',
  },
  {
    slug: 'high-yield-savings-daily-vs-monthly-compounding',
    title: 'Daily vs. Monthly Compound Interest: APR, APY & Deposit Timing Explained',
    categoryLabel: 'Investing & Savings',
    readTime: '6 min read',
    publishedDate: 'December 2026',
    seoTitle: 'Daily vs. Monthly Compound Interest – APR vs. APY Explained (US) | ClearKit',
    seoDescription:
      'Learn the mathematical difference between APR and APY under US Truth in Savings rules, daily vs. quarterly compounding, and how recurring deposits shape growth.',
    summary:
      'See how compounding frequency changes effective annual yield (APY) and why monthly contribution consistency usually beats minor rate differences.',
    relatedToolSlug: 'compound-interest-calculator',
    relatedToolName: 'Compound Interest Calculator',
  },
  {
    slug: 'how-to-merge-organize-pdfs-privately-browser',
    title: 'How to Merge and Organize PDFs Privately Without Uploading Sensitive Files',
    categoryLabel: 'PDF & Privacy',
    readTime: '5 min read',
    publishedDate: 'December 2026',
    seoTitle: 'How to Merge PDFs Privately in Your Browser Without Server Uploads | ClearKit',
    seoDescription:
      'Combine tax packets, mortgage disclosures, and client PDFs inside local browser memory without uploading confidential SSN or financial pages to third-party servers.',
    summary:
      'Why client-side PDF assembly protects W-2s, closing disclosures, and legal packets—plus practical tips on page ordering, size limits, and encrypted PDFs.',
    relatedToolSlug: 'merge-pdf',
    relatedToolName: 'Merge PDFs Offline',
  },
  {
    slug: 'understanding-cdc-adult-bmi-and-limitations',
    title: 'Understanding Adult BMI in the US: Formula, Healthy Ranges & Clinical Limits',
    categoryLabel: 'Health & Fitness',
    readTime: '6 min read',
    publishedDate: 'December 2026',
    seoTitle: 'Understanding Adult BMI in the US – CDC Formula & Limitations | ClearKit',
    seoDescription:
      'Learn how the CDC calculates adult Body Mass Index in pounds and inches, what the four standard weight categories mean, and why BMI misses muscle and fat distribution.',
    summary:
      'A clear look at the 703 Imperial BMI constant, standard CDC screening cutoffs for US adults, and additional waist and body-composition metrics clinicians use.',
    relatedToolSlug: 'bmi-calculator',
    relatedToolName: 'US BMI Calculator',
  },
  {
    slug: 'nist-password-entropy-passphrase-guide',
    title: 'Password Security & Bit Entropy: NIST Rules and Why Passphrases Work',
    categoryLabel: 'Security & Dev',
    readTime: '6 min read',
    publishedDate: 'December 2026',
    seoTitle: 'Password Security & Entropy Guide – NIST SP 800-63B & Passphrases | ClearKit',
    seoDescription:
      'Understand cryptographic entropy bits, why NIST recommends length over arbitrary symbol rules, and how browser-side Web Crypto generators create strong passphrases.',
    summary:
      'Why 16-character passwords and multi-word passphrases outperform short tricky substitutions, backed by NIST digital identity guidance and Web Crypto math.',
    relatedToolSlug: 'password-generator',
    relatedToolName: 'Strong Password Generator',
  },
  {
    slug: 'percentage-change-markup-vs-margin-guide',
    title: 'Percentage Change vs. Percentage Difference vs. Retail Margin Explained',
    categoryLabel: 'Everyday Math',
    readTime: '5 min read',
    publishedDate: 'December 2026',
    seoTitle: 'Percentage Change vs. Markup vs. Margin – Clear US Math Guide | ClearKit',
    seoDescription:
      'Stop confusing percentage increase, percentage decrease, markup, and gross profit margin with worked USD examples and step-by-step formulas.',
    summary:
      'Why a 20% gain followed by a 20% drop leaves you at 96%—plus clear US retail examples separating markup from gross profit margin.',
    relatedToolSlug: 'percentage-calculator',
    relatedToolName: 'Percentage Calculator',
  },
  {
    slug: 'qr-codes-error-correction-wifi-vcard-guide',
    title: 'How QR Codes Work: Error Correction Levels, Wi-Fi Strings & Print Sizing',
    categoryLabel: 'Digital Utilities',
    readTime: '5 min read',
    publishedDate: 'December 2026',
    seoTitle: 'How QR Codes Work – Error Correction L/M/Q/H, Wi-Fi & Print Guide | ClearKit',
    seoDescription:
      'Learn how QR Reed-Solomon error correction (7% to 30%), SVG vector exports, contrast ratios, and the WIFI: URI format work for reliable phone scanning.',
    summary:
      'Choose the right error correction level, foreground contrast, and print-ready SVG export size so phones scan your links and guest Wi-Fi codes immediately.',
    relatedToolSlug: 'qr-code-generator',
    relatedToolName: 'QR Code Generator',
  },
  {
    slug: 'how-much-house-can-i-afford-usa',
    title: 'How Much House Can I Afford? The US 28/36 Rule Explained',
    categoryLabel: 'Home Buying',
    readTime: '4 min read',
    publishedDate: 'December 2026',
    seoTitle: 'How Much House Can I Afford? US 28/36 Rule Guide | ClearKit',
    seoDescription:
      'Learn how US mortgage lenders use the 28/36 debt-to-income rule, PITI taxes, insurance, and PMI to calculate home affordability.',
    summary:
      'Before shopping for homes in the United States, understand how lenders calculate monthly PITI limits using your gross household income.',
    relatedToolSlug: 'mortgage-calculator',
    relatedToolName: 'US Mortgage Calculator',
  },
  {
    slug: 'biweekly-vs-semimonthly-paychecks',
    title: 'Bi-Weekly vs. Semi-Monthly Paychecks in the US (26 vs. 24 Pay Periods)',
    categoryLabel: 'Career & Pay',
    readTime: '3 min read',
    publishedDate: 'December 2026',
    seoTitle: 'Bi-Weekly vs. Semi-Monthly Paychecks Explained (US) | ClearKit',
    seoDescription:
      'Understand the exact paycheck math behind 26 bi-weekly paychecks vs. 24 semi-monthly paydays, plus why two months each year bring three paychecks.',
    summary:
      'See why a $75,000 salary produces different paycheck sizes depending on whether your US employer pays every two weeks or twice a month.',
    relatedToolSlug: 'salary-to-hourly-calculator',
    relatedToolName: 'Salary to Hourly Calculator',
  },
  {
    slug: 'states-with-no-sales-tax',
    title: 'Which US States Have 0% Sales Tax? (NOMAD States Guide)',
    categoryLabel: 'Taxes & Shopping',
    readTime: '3 min read',
    publishedDate: 'December 2026',
    seoTitle: 'US States With No Sales Tax (2026 Guide) | ClearKit',
    seoDescription:
      'Learn which five US states charge 0% statewide sales tax, how local city taxes work, and how to reverse-calculate tax from receipts.',
    summary:
      'Five US states levy zero statewide sales tax—plus how local county and municipal add-ons affect your real checkout total.',
    relatedToolSlug: 'sales-tax-calculator',
    relatedToolName: 'US Sales Tax Calculator',
  },
  {
    slug: 'how-to-avoid-pmi-mortgage',
    title: 'How to Avoid PMI on a Conventional US Mortgage',
    categoryLabel: 'Home Buying',
    readTime: '3 min read',
    publishedDate: 'December 2026',
    seoTitle: 'How to Avoid PMI on a US Mortgage (20% Down & Removal Rules) | ClearKit',
    seoDescription:
      'Discover how Private Mortgage Insurance (PMI) is calculated in the US, when it automatically cancels at 78% LTV, and how to avoid paying it.',
    summary:
      'Private Mortgage Insurance can add $100–$300+ per month to your US housing payment. Here is when it applies and how to remove it.',
    relatedToolSlug: 'mortgage-calculator',
    relatedToolName: 'US Mortgage Calculator',
  },
  {
    slug: 'us-restaurant-tipping-etiquette',
    title: 'US Tipping Etiquette: 15%, 18%, or 20% Pre-Tax vs. Post-Tax?',
    categoryLabel: 'Everyday Money',
    readTime: '3 min read',
    publishedDate: 'December 2026',
    seoTitle: 'US Tipping Guide – Standard Percentages & Pre-Tax Rules | ClearKit',
    seoDescription:
      'A practical guide to US restaurant, coffee shop, and delivery tipping norms, including whether to tip before or after sales tax.',
    summary:
      'Clear benchmarks for tipping at sit-down restaurants, bars, takeout counters, and splitting group checks in the United States.',
    relatedToolSlug: 'tip-calculator',
    relatedToolName: 'US Tip & Split Bill Calculator',
  },
  {
    slug: 'how-us-college-4-0-gpa-works',
    title: 'How the US 4.0 GPA Scale Works (Semester vs. Cumulative)',
    categoryLabel: 'Education',
    readTime: '3 min read',
    publishedDate: 'December 2026',
    seoTitle: 'How the US 4.0 GPA Scale Works – Formula & Credit Hours | ClearKit',
    seoDescription:
      'Learn how US high schools and colleges convert letter grades (A through F) and credit hours into semester and cumulative 4.0 GPAs.',
    summary:
      'Understand quality points, credit weighting, and how one 4-credit lab affects your overall GPA more than a 1-credit seminar.',
    relatedToolSlug: 'gpa-calculator',
    relatedToolName: 'US GPA Calculator',
  },
  {
    slug: 'us-time-zones-daylight-saving',
    title: 'US Time Zones & Daylight Saving Time: ET, CT, MT, PT & Arizona',
    categoryLabel: 'Time & Travel',
    readTime: '3 min read',
    publishedDate: 'December 2026',
    seoTitle: 'US Time Zones & Daylight Saving Guide (EST, CST, MST, PST) | ClearKit',
    seoDescription:
      'Understand the four contiguous US time zones, Alaska and Hawaii offsets, and why Arizona skips Daylight Saving Time.',
    summary:
      'Avoid missed Zoom calls across US coasts with a clear breakdown of Eastern, Central, Mountain, Pacific, Alaska, and Hawaii time.',
    relatedToolSlug: 'time-zone-converter',
    relatedToolName: 'US Time Zone Converter',
  },
  {
    slug: 'compound-interest-rule-of-72',
    title: 'Compound Interest & the Rule of 72 for 401(k) and Index Investing',
    categoryLabel: 'Investing & Savings',
    readTime: '4 min read',
    publishedDate: 'December 2026',
    seoTitle: 'Compound Interest & Rule of 72 Guide for US Savers | ClearKit',
    seoDescription:
      'Use the Rule of 72 and monthly contribution math to estimate how fast your US savings, IRA, or 401(k) balance can double.',
    summary:
      'A practical breakdown of how regular monthly contributions and compounding frequency accelerate long-term wealth.',
    relatedToolSlug: 'compound-interest-calculator',
    relatedToolName: 'Compound Interest Calculator',
  },
];

export function getGuideMetaBySlug(slug: string): GuideSummaryMeta | undefined {
  return US_GUIDES_META.find((g) => g.slug === slug);
}
