import { EXTRA_TOOLS_CATALOG } from './extraToolsCatalog.ts';

export type CategorySlug =
  | 'finance'
  | 'pdf-image'
  | 'converters'
  | 'text'
  | 'health-utility'
  | 'developer';

export interface CategoryMeta {
  slug: CategorySlug;
  name: string;
  shortLabel: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
}

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolMeta {
  slug: string;
  name: string;
  shortName: string;
  category: CategorySlug;
  tagline: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  applicationCategory: string;
  searchIntentNote: string;
  howToSteps: string[];
  formulaNote: string;
  faqs: ToolFaq[];
  relatedSlugs: string[];
}

export interface StaticPageMeta {
  path: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
}

export const STATIC_PAGES: StaticPageMeta[] = [
  {
    path: '/about',
    title: 'About ClearKit',
    seoTitle: 'About ClearKit – Janz Media Publisher, Accuracy & Browser Privacy',
    seoDescription:
      'Learn how ClearKit by Janz Media builds free, privacy-first daily calculators and web utilities calibrated for US financial, measurement, and educational standards.',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy',
    seoTitle: 'Privacy Policy | ClearKit by Janz Media',
    seoDescription:
      'ClearKit Privacy Policy: browser-only computation, self-hosted fonts, localStorage use, and future Google AdSense cookie disclosures by Janz Media.',
  },
  {
    path: '/terms',
    title: 'Terms of Service',
    seoTitle: 'Terms of Service | ClearKit by Janz Media',
    seoDescription:
      'Review ClearKit Terms of Service, acceptable use rules, and informational calculator guidelines published by Janz Media.',
  },
  {
    path: '/disclaimer',
    title: 'Disclaimer',
    seoTitle: 'Disclaimer – Educational Estimates & Non-Advisory Notice | ClearKit',
    seoDescription:
      'ClearKit calculators and guides provide general mathematical estimates only and are not financial, tax, legal, medical, or investment advice.',
  },
  {
    path: '/contact',
    title: 'Contact Us',
    seoTitle: 'Contact ClearKit (Janz Media) – Feedback & Support',
    seoDescription:
      'Contact Janz Media at contact.janzmedia@gmail.com for ClearKit formula feedback, bug reports, corrections, or publishing inquiries.',
  },
];

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: 'finance',
    name: 'Finance & Paycheck Calculators',
    shortLabel: 'Finance',
    seoTitle: 'Free US Finance & Paycheck Calculators – Mortgage, Auto Loan, Salary | ClearKit',
    seoDescription:
      'Calculate US mortgage payments, auto loans, state sales tax, salary to hourly wages, tips, and compound interest with instant USD precision.',
    intro:
      'Built around US financial standards including 30-year fixed mortgages, 401(k) retirement, student loans, state sales taxes, auto loans, and 1099 freelance taxes.',
  },
  {
    slug: 'pdf-image',
    name: 'PDF, Invoice & Image Tools',
    shortLabel: 'PDF & Image',
    seoTitle: 'Free Private PDF, Invoice & Image Tools – Merge, Split, Convert | ClearKit',
    seoDescription:
      'Merge and split PDFs, convert JPG/PNG/WebP images, generate client PDF invoices, and check WCAG contrast 100% privately in your browser.',
    intro:
      'Zero-upload browser tools for merging, splitting, and rotating PDFs, creating PDF invoices, converting images, and picking accessible colors.',
  },
  {
    slug: 'converters',
    name: 'Unit, Time & Everyday Utilities',
    shortLabel: 'Converters',
    seoTitle: 'US Unit, Time Zone, Timer & Everyday Converters | ClearKit',
    seoDescription:
      'Convert US Imperial and Metric units, compare US time zones, run Pomodoro timers, compare grocery prices, and generate Wi-Fi QR codes.',
    intro:
      'Instant conversions and everyday utilities tailored for US Customary units, live US time zones, timers, and household cost math.',
  },
  {
    slug: 'text',
    name: 'Writing, Creator & SEO Utilities',
    shortLabel: 'Writing & SEO',
    seoTitle: 'Free Writing, Creator & SEO Tools – Word Counter, SERP, YouTube, CSV | ClearKit',
    seoDescription:
      'Count words, check readability and SERP snippets, grab YouTube thumbnails, build UTM links, clean lists, and convert CSV to JSON.',
    intro:
      'Fast browser-based writing, creator, and data cleanup tools for students, marketers, YouTubers, and SEO editors.',
  },
  {
    slug: 'health-utility',
    name: 'Health, Fitness & School Calculators',
    shortLabel: 'Health & Study',
    seoTitle: 'Free Health & Study Tools – Calorie TDEE, BMI, 4.0 GPA, Citations | ClearKit',
    seoDescription:
      'Calculate TDEE calories, macros, US Navy body fat, CDC BMI, 4.0 GPA, final exam scores, APA/MLA citations, and typing WPM speed.',
    intro:
      'Practical health, fitness, and college study tools calibrated for US units, 4.0 GPA scales, and standard citation formats.',
  },
  {
    slug: 'developer',
    name: 'Developer, Network & Security Tools',
    shortLabel: 'Developer',
    seoTitle: 'Free Developer Tools – Password, JSON, Regex, JWT, CIDR | ClearKit',
    seoDescription:
      'Generate strong passwords, format JSON, test regex patterns, decode JWTs offline, convert Unix timestamps, and compute IPv4 CIDR subnets.',
    intro:
      'Zero-latency browser utilities powered by standard Web APIs so sensitive strings, JWTs, and keys never leave your device.',
  },
];

const BASE_TOOLS: ToolMeta[] = [
  {
    slug: 'mortgage-calculator',
    name: 'US Mortgage Calculator',
    shortName: 'Mortgage Calculator',
    category: 'finance',
    tagline: 'Monthly PITI payment, PMI, property tax, HOA, and amortization breakdown.',
    seoTitle: 'US Mortgage Calculator – Monthly PITI, PMI & Taxes | ClearKit',
    seoDescription:
      'Calculate your estimated monthly US mortgage payment including principal, interest, property tax, homeowners insurance, HOA, and PMI.',
    keywords: ['mortgage calculator', 'home loan calculator usa', 'monthly mortgage payment', 'piti calculator'],
    applicationCategory: 'FinanceApplication',
    searchIntentNote: 'US 15-Year & 30-Year Fixed',
    howToSteps: [
      'Enter the home purchase price in USD and your down payment amount or percentage.',
      'Choose a standard US loan term (30-year, 20-year, or 15-year fixed) and enter your annual interest rate.',
      'Adjust annual property taxes, homeowners insurance, and monthly HOA dues to view your true monthly payment.',
    ],
    formulaNote:
      'Monthly Principal & Interest follows M = P[r(1+r)^n]/[(1+r)^n-1], where r is annual rate / 12 and n is total monthly payments. PMI is estimated at 0.55% annually when down payment is under 20%.',
    faqs: [
      {
        question: 'What is included in a typical US monthly mortgage payment?',
        answer:
          'Most US lenders bundle four costs known as PITI: Principal, Interest, Property Taxes, and Homeowners Insurance. If your down payment is under 20% on a conventional loan, Private Mortgage Insurance (PMI) is also added until you reach 20% equity.',
      },
      {
        question: 'How much down payment avoids PMI in the US?',
        answer:
          'Putting at least 20% down on a conventional home loan eliminates Private Mortgage Insurance (PMI), which can save $100 to $300+ per month depending on your loan size.',
      },
      {
        question: 'Should I choose a 15-year or 30-year fixed mortgage?',
        answer:
          'A 30-year fixed loan keeps monthly payments lower and maximizes cash flow, while a 15-year fixed loan carries a lower interest rate and cuts total lifetime interest dramatically.',
      },
    ],
    relatedSlugs: ['auto-loan-calculator', 'salary-to-hourly-calculator', 'compound-interest-calculator'],
  },
  {
    slug: 'salary-to-hourly-calculator',
    name: 'Salary to Hourly Calculator',
    shortName: 'Salary to Hourly',
    category: 'finance',
    tagline: 'Convert annual USD salary to hourly, weekly, bi-weekly, and monthly pay.',
    seoTitle: 'Salary to Hourly Calculator (US Bi-Weekly & Annual Pay) | ClearKit',
    seoDescription:
      'Convert annual salary to hourly wage or hourly rate to yearly income based on a 40-hour US workweek and 26 bi-weekly paychecks.',
    keywords: ['salary to hourly calculator', 'hourly to salary', 'biweekly paycheck calculator', 'annual wage converter'],
    applicationCategory: 'FinanceApplication',
    searchIntentNote: '2,080 Hours / Yr Standard',
    howToSteps: [
      'Choose whether you are starting from an Annual Salary or an Hourly Wage.',
      'Enter your pay amount in USD or click a US salary benchmark preset ($50k, $75k, $100k, $125k).',
      'Optionally adjust hours per week and estimated combined tax rate to preview net take-home pay.',
    ],
    formulaNote:
      'Standard US full-time equivalency uses 40 hours/week × 52 weeks = 2,080 hours/year. Bi-weekly pay divides annual salary by 26 pay periods; semi-monthly divides by 24.',
    faqs: [
      {
        question: 'How much is $60,000 a year per hour?',
        answer:
          'Based on a standard 40-hour workweek (2,080 hours per year), a $60,000 annual salary equals $28.85 per hour before taxes, or $2,307.69 per bi-weekly paycheck.',
      },
      {
        question: 'What is the difference between bi-weekly and semi-monthly pay in the US?',
        answer:
          'Bi-weekly pay means you receive 26 paychecks per year (every other Friday), whereas semi-monthly pay means 24 paychecks per year (typically the 1st and 15th of each month).',
      },
    ],
    relatedSlugs: ['percentage-calculator', 'mortgage-calculator', 'sales-tax-calculator'],
  },
  {
    slug: 'auto-loan-calculator',
    name: 'US Auto Loan Calculator',
    shortName: 'Auto Loan Calculator',
    category: 'finance',
    tagline: 'Calculate monthly car payments with trade-in, state sales tax, and APR.',
    seoTitle: 'US Auto Loan Calculator – Monthly Car Payment & APR | ClearKit',
    seoDescription:
      'Estimate your monthly US car loan payment including down payment, trade-in value, state sales tax, and total interest across 36–84 month terms.',
    keywords: ['auto loan calculator', 'car payment calculator usa', 'car finance calculator', 'monthly car loan'],
    applicationCategory: 'FinanceApplication',
    searchIntentNote: '36 to 84 Month Terms',
    howToSteps: [
      'Enter the vehicle price in USD, your cash down payment, and any trade-in allowance.',
      'Set your state sales tax rate (%) and title/registration fees.',
      'Choose a standard US auto loan term (36, 48, 60, 72, or 84 months) and interest rate (APR).',
    ],
    formulaNote:
      'Taxable amount is calculated as Vehicle Price minus Trade-In (standard in most US states). Financed Principal = Vehicle Price - Trade-In - Down Payment + Sales Tax + Fees.',
    faqs: [
      {
        question: 'Does a trade-in reduce sales tax on a car in the US?',
        answer:
          'In most US states (including Texas, Florida, New York, and Illinois), sales tax is charged only on the net price after subtracting your trade-in value. A few states such as California tax the full vehicle price.',
      },
      {
        question: 'What is a typical auto loan term in the United States?',
        answer:
          '60 months (5 years) and 72 months (6 years) are the most common US auto loan terms, though 36–48 month loans minimize total interest paid.',
      },
    ],
    relatedSlugs: ['mortgage-calculator', 'sales-tax-calculator', 'percentage-calculator'],
  },
  {
    slug: 'sales-tax-calculator',
    name: 'US Sales Tax Calculator',
    shortName: 'Sales Tax Calculator',
    category: 'finance',
    tagline: 'Calculate US state sales tax or reverse-calculate pre-tax price from receipts.',
    seoTitle: 'US Sales Tax Calculator – State Rates & Reverse Tax | ClearKit',
    seoDescription:
      'Calculate US sales tax and final checkout price with quick state rate presets, or reverse-calculate the pre-tax price from a total receipt.',
    keywords: ['sales tax calculator', 'us state sales tax', 'reverse sales tax calculator', 'tax included price'],
    applicationCategory: 'FinanceApplication',
    searchIntentNote: 'US State Presets + Reverse Mode',
    howToSteps: [
      'Select Forward mode (Pre-Tax → Total) or Reverse mode (Total Receipt → Pre-Tax).',
      'Pick a US state base rate preset or enter your local combined city + state sales tax percentage.',
      'View the exact tax amount and copy the breakdown for invoices or expense reports.',
    ],
    formulaNote:
      'Forward: Total = Price × (1 + Rate/100). Reverse: Pre-Tax Price = Total / (1 + Rate/100).',
    faqs: [
      {
        question: 'Which US states have 0% statewide sales tax?',
        answer:
          'Five US states levy no statewide sales tax: Alaska (though some boroughs charge local tax), Delaware, Montana, New Hampshire, and Oregon (the NOMAD states).',
      },
      {
        question: 'Why is my local sales tax higher than the state rate?',
        answer:
          'Most US states allow counties, cities, and transit districts to add local sales taxes on top of the state base rate.',
      },
    ],
    relatedSlugs: ['tip-calculator', 'percentage-calculator', 'auto-loan-calculator'],
  },
  {
    slug: 'tip-calculator',
    name: 'US Tip & Split Bill Calculator',
    shortName: 'Tip Calculator',
    category: 'finance',
    tagline: 'Calculate 15%, 18%, 20%, or custom restaurant tips and split evenly.',
    seoTitle: 'Tip Calculator – Split Restaurant Bills & Gratuity (US) | ClearKit',
    seoDescription:
      'Quickly calculate 15%, 18%, 20%, or custom tip amounts, optionally add sales tax, and split checks cleanly among friends.',
    keywords: ['tip calculator', 'split bill calculator', 'restaurant gratuity calculator', '20 percent tip'],
    applicationCategory: 'FinanceApplication',
    searchIntentNote: '15% · 18% · 20% · 25% Presets',
    howToSteps: [
      'Enter the pre-tax or subtotal bill amount from your receipt.',
      'Select a standard US tipping preset (15%, 18%, 20%, 25%) or enter any custom percentage.',
      'Adjust the party size to see the exact tip and total owed per person.',
    ],
    formulaNote:
      'Tip Amount = Subtotal × (Tip % / 100). Per-Person Total = (Subtotal + Tax + Tip) / Number of People.',
    faqs: [
      {
        question: 'What is the standard restaurant tip percentage in the USA?',
        answer:
          'In the United States, 18% to 20% of the pre-tax bill is standard for good sit-down restaurant service, 15% for average service, and 20%–25% for exceptional service.',
      },
      {
        question: 'Should you tip on pre-tax or post-tax totals?',
        answer:
          'Etiquette experts generally recommend calculating your tip on the pre-tax subtotal, though many modern point-of-sale tablets calculate on the after-tax total.',
      },
    ],
    relatedSlugs: ['sales-tax-calculator', 'percentage-calculator', 'salary-to-hourly-calculator'],
  },
  {
    slug: 'compound-interest-calculator',
    name: 'Compound Interest Calculator',
    shortName: 'Compound Interest',
    category: 'finance',
    tagline: 'Project savings, 401(k), and investment growth with monthly contributions.',
    seoTitle: 'Compound Interest Calculator – Savings & 401(k) Growth | ClearKit',
    seoDescription:
      'Project how your savings or investments grow over time with monthly contributions and daily, monthly, or annual compounding.',
    keywords: ['compound interest calculator', 'investment growth calculator', '401k growth', 'savings calculator'],
    applicationCategory: 'FinanceApplication',
    searchIntentNote: 'Annual & Monthly Schedule',
    howToSteps: [
      'Enter your starting principal and planned monthly contribution in USD.',
      'Set your expected annual rate of return (%) and investment horizon in years.',
      'Select how often interest compounds (Monthly is typical for US savings; Daily or Annual for CDs/index estimates).',
    ],
    formulaNote:
      'Future Value = P(1 + r/n)^(nt) + PMT × [((1 + r/n)^(nt) - 1) / (r/n)], assuming end-of-period monthly deposits.',
    faqs: [
      {
        question: 'How does compounding frequency affect my returns?',
        answer:
          'More frequent compounding (daily or monthly vs. annually) earns interest on previously credited interest sooner, producing a slightly higher Annual Percentage Yield (APY).',
      },
      {
        question: 'What is a typical annual return used for long-term US index planning?',
        answer:
          'Historically, diversified US equity indexes like the S&P 500 have averaged roughly 7%–10% annually before inflation over multi-decade periods, while high-yield savings accounts vary by Federal Reserve rates.',
      },
    ],
    relatedSlugs: ['mortgage-calculator', 'salary-to-hourly-calculator', 'percentage-calculator'],
  },
  {
    slug: 'percentage-calculator',
    name: 'Percentage Calculator',
    shortName: 'Percentage Calculator',
    category: 'finance',
    tagline: 'Solve X% of Y, percent change, discounts, sales tax, and ratio percentages.',
    seoTitle: 'Percentage Calculator – Percent Off, Change & Ratios | ClearKit',
    seoDescription:
      'Calculate percentages instantly: find X% of a number, what percent X is of Y, and percentage increase or decrease for discounts and raises.',
    keywords: ['percentage calculator', 'percent change calculator', 'discount calculator', 'percent increase'],
    applicationCategory: 'UtilitiesApplication',
    searchIntentNote: '3-in-1 Instant Solver',
    howToSteps: [
      'Pick the calculation you need: Percent of a Number, X is what % of Y, or Percentage Increase/Decrease.',
      'Type your numbers into either input field—the answer updates immediately without clicking submit.',
      'Click Copy Result to paste the exact figure into spreadsheets, invoices, or emails.',
    ],
    formulaNote:
      'Percent of Value = (P / 100) × V. Percentage Change = ((New - Old) / |Old|) × 100.',
    faqs: [
      {
        question: 'How do I calculate a 20% discount quickly?',
        answer:
          'Multiply the original price by 0.20 to find the savings, or multiply directly by 0.80 to get the final sale price before sales tax.',
      },
      {
        question: 'How is percentage increase vs. decrease calculated?',
        answer:
          'Subtract the starting number from the ending number, divide by the starting number, and multiply by 100. Positive numbers indicate growth; negative numbers indicate a reduction.',
      },
    ],
    relatedSlugs: ['sales-tax-calculator', 'tip-calculator', 'compound-interest-calculator'],
  },
  {
    slug: 'word-counter',
    name: 'Word & Character Counter',
    shortName: 'Word Counter',
    category: 'text',
    tagline: 'Real-time words, characters, sentences, reading time, and top keywords.',
    seoTitle: 'Word Counter & Character Count – Reading Time & SEO Limits | ClearKit',
    seoDescription:
      'Count words, characters with and without spaces, sentences, paragraphs, and reading time instantly for essays, social posts, and SEO.',
    keywords: ['word counter', 'character counter', 'word count tool', 'reading time calculator'],
    applicationCategory: 'UtilitiesApplication',
    searchIntentNote: 'Essay & SEO Length Checks',
    howToSteps: [
      'Type or paste your essay, article, resume, or social post into the editor.',
      'Review live word count, character count (with and without spaces), sentences, and paragraphs.',
      'Check estimated reading time (238 WPM) and Google snippet / social character limits below.',
    ],
    formulaNote:
      'Reading time uses the US adult silent reading average of 238 words per minute; speaking time uses 130 words per minute.',
    faqs: [
      {
        question: 'Does this word counter save or upload my text?',
        answer:
          'No. Everything runs locally inside your web browser. Your text is never transmitted to any server.',
      },
      {
        question: 'What are the character limits for Google SEO and X/LinkedIn?',
        answer:
          'Google typically displays up to ~60 characters for page titles and ~155–160 characters for meta descriptions. Standard X posts allow 280 characters.',
      },
    ],
    relatedSlugs: ['case-converter', 'diff-checker', 'lorem-ipsum-generator'],
  },
  {
    slug: 'case-converter',
    name: 'Text Case Converter',
    shortName: 'Case Converter',
    category: 'text',
    tagline: 'Convert text to Title Case, Sentence case, UPPERCASE, lowercase, or snake_case.',
    seoTitle: 'Case Converter – Title Case, Sentence Case & Uppercase | ClearKit',
    seoDescription:
      'Transform text between Title Case, Sentence case, UPPERCASE, lowercase, camelCase, snake_case, and kebab-case in one click.',
    keywords: ['case converter', 'title case converter', 'uppercase to lowercase', 'sentence case'],
    applicationCategory: 'UtilitiesApplication',
    searchIntentNote: 'AP Title Case & Dev Cases',
    howToSteps: [
      'Paste or type your headline, list, or paragraph into the text box.',
      'Click any case format button such as Title Case, Sentence case, UPPERCASE, or camelCase.',
      'Copy the converted text with one click or download it as a plain .txt file.',
    ],
    formulaNote:
      'Title Case capitalizes principal words while keeping short English articles, conjunctions, and prepositions lowercase unless first or last.',
    faqs: [
      {
        question: 'What is the difference between Title Case and Sentence case?',
        answer:
          'Title Case capitalizes the first letter of major words (common in US headlines and book titles), while Sentence case capitalizes only the first word of each sentence and proper nouns.',
      },
      {
        question: 'When should I use camelCase, snake_case, or kebab-case?',
        answer:
          'Developers use camelCase in JavaScript/TypeScript variables, snake_case in Python and SQL columns, and kebab-case in clean SEO-friendly URLs.',
      },
    ],
    relatedSlugs: ['word-counter', 'diff-checker', 'lorem-ipsum-generator'],
  },
  {
    slug: 'diff-checker',
    name: 'Text Diff Checker',
    shortName: 'Diff Checker',
    category: 'text',
    tagline: 'Compare two blocks of text, code, or contracts line by line instantly.',
    seoTitle: 'Diff Checker – Compare Two Texts Online Line by Line | ClearKit',
    seoDescription:
      'Find exact additions, deletions, and unchanged lines between two versions of text, emails, contracts, or code in your browser.',
    keywords: ['diff checker', 'text compare', 'compare two texts online', 'code diff tool'],
    applicationCategory: 'DeveloperApplication',
    searchIntentNote: '100% Private Browser Diff',
    howToSteps: [
      'Paste your original text on the left and the revised version on the right.',
      'Toggle whitespace trimming or case-insensitive comparison if needed.',
      'Review highlighted added (+) and removed (-) lines with summary counts.',
    ],
    formulaNote:
      'Uses Longest Common Subsequence (LCS) line alignment to identify exact insertions and deletions without external API calls.',
    faqs: [
      {
        question: 'Is it safe to compare confidential documents here?',
        answer:
          'Yes. The comparison algorithm runs strictly in your browser memory—nothing is logged or sent over the network.',
      },
    ],
    relatedSlugs: ['word-counter', 'case-converter', 'json-formatter'],
  },
  {
    slug: 'lorem-ipsum-generator',
    name: 'Lorem Ipsum Generator',
    shortName: 'Lorem Ipsum',
    category: 'text',
    tagline: 'Generate clean placeholder paragraphs, sentences, or word lists in one click.',
    seoTitle: 'Lorem Ipsum Generator – Paragraphs, Sentences & Words | ClearKit',
    seoDescription:
      'Generate custom Lorem Ipsum placeholder text by paragraphs, sentences, or word count for web design, mockups, and publishing layouts.',
    keywords: ['lorem ipsum generator', 'placeholder text generator', 'dummy text', 'filler text'],
    applicationCategory: 'UtilitiesApplication',
    searchIntentNote: 'Design & Layout Mockups',
    howToSteps: [
      'Choose whether to generate Paragraphs, Sentences, or Words.',
      'Select how many units you need and toggle the classic "Lorem ipsum dolor sit amet..." opening.',
      'Copy the clean plain text or HTML <p> formatted output in one click.',
    ],
    formulaNote:
      'Draws from classical Latin Cicero vocabulary blocks sized to natural English editorial paragraph proportions.',
    faqs: [
      {
        question: 'Why do designers use Lorem Ipsum instead of real English text?',
        answer:
          'Readable dummy English distracts reviewers into reading copy rather than evaluating typography, visual hierarchy, and spacing.',
      },
    ],
    relatedSlugs: ['word-counter', 'case-converter', 'qr-code-generator'],
  },
  {
    slug: 'unit-converter',
    name: 'US Unit Converter',
    shortName: 'Unit Converter',
    category: 'converters',
    tagline: 'Convert Length, Weight, Temperature, Volume, Speed, and Area (US & Metric).',
    seoTitle: 'Unit Converter – Feet, Miles, Pounds, Gallons, °F to Metric | ClearKit',
    seoDescription:
      'Convert between US Customary and Metric measurements for length, weight, temperature (°F/°C), volume (cups/gallons/liters), speed, and area.',
    keywords: ['unit converter', 'lbs to kg', 'fahrenheit to celsius', 'inches to cm', 'miles to km'],
    applicationCategory: 'UtilitiesApplication',
    searchIntentNote: 'US Imperial ↔ Metric',
    howToSteps: [
      'Pick a measurement category: Length, Weight, Temperature, Volume, Speed, or Area.',
      'Enter your value and select the starting and target units (or click Swap).',
      'Copy the high-precision converted figure or check the quick conversion reference table.',
    ],
    formulaNote:
      'Uses exact international definitions: 1 inch = 2.54 cm, 1 lb = 0.45359237 kg, 1 US gallon = 3.785411784 L, °C = (°F − 32) × 5/9.',
    faqs: [
      {
        question: 'How many pounds are in a kilogram?',
        answer:
          'One kilogram equals 2.20462262 pounds. To convert pounds to kilograms quickly, divide by 2.2046.',
      },
      {
        question: 'Does this use US Customary or UK Imperial gallons and cups?',
        answer:
          'This converter uses official US Customary liquid measurements (1 US cup = 236.588 mL, 1 US gallon = 128 fl oz = 3.7854 L).',
      },
    ],
    relatedSlugs: ['bmi-calculator', 'date-difference-calculator', 'time-zone-converter'],
  },
  {
    slug: 'date-difference-calculator',
    name: 'Date & Business Days Calculator',
    shortName: 'Date Difference',
    category: 'converters',
    tagline: 'Count exact days, weeks, and US weekdays between dates or add/subtract days.',
    seoTitle: 'Date Difference & Business Days Calculator (US) | ClearKit',
    seoDescription:
      'Calculate exact days, weeks, months, and Monday–Friday business days between two dates, or add and subtract days from any calendar date.',
    keywords: ['days between dates', 'business days calculator', 'date calculator', 'add days to date'],
    applicationCategory: 'UtilitiesApplication',
    searchIntentNote: 'Calendar & Business Days',
    howToSteps: [
      'Pick a Start Date and End Date to measure calendar days, weeks, weekends, and weekdays.',
      'Or switch to "Add / Subtract Days" to find the exact deadline date N days from today.',
      'Optionally include the end date when counting inclusive project schedules.',
    ],
    formulaNote:
      'Uses UTC calendar boundaries to avoid Daylight Saving Time 23-hour/25-hour off-by-one discrepancies.',
    faqs: [
      {
        question: 'How are business days counted here?',
        answer:
          'Business days count standard Monday through Friday weekdays between your chosen start and end dates.',
      },
    ],
    relatedSlugs: ['age-calculator', 'time-zone-converter', 'unit-converter'],
  },
  {
    slug: 'age-calculator',
    name: 'Age & Birthday Calculator',
    shortName: 'Age Calculator',
    category: 'converters',
    tagline: 'Exact chronological age in years, months, days, plus next birthday countdown.',
    seoTitle: 'Age Calculator – Exact Age in Years, Months & Days | ClearKit',
    seoDescription:
      'Calculate your exact age from your date of birth to today or any target date, including total days lived and next birthday countdown.',
    keywords: ['age calculator', 'birthday calculator', 'how old am i', 'date of birth calculator'],
    applicationCategory: 'UtilitiesApplication',
    searchIntentNote: 'Exact Calendar Math',
    howToSteps: [
      'Enter your Date of Birth using the calendar picker.',
      'Optionally adjust the "Calculate Age As Of" date (defaults to today).',
      'See your exact age breakdown, day of the week you were born, and days until your next birthday.',
    ],
    formulaNote:
      'Accounts for exact calendar month lengths (28–31 days) and leap years (February 29) when computing years, months, and remaining days.',
    faqs: [
      {
        question: 'How are leap years handled in exact age calculations?',
        answer:
          'Total days lived counts every leap day (366-day years) between your birth date and the target date using UTC calendar boundaries.',
      },
    ],
    relatedSlugs: ['date-difference-calculator', 'time-zone-converter', 'bmi-calculator'],
  },
  {
    slug: 'time-zone-converter',
    name: 'US Time Zone Converter',
    shortName: 'US Time Zones',
    category: 'converters',
    tagline: 'Convert Eastern, Central, Mountain, Pacific, Alaska, Hawaii, and UTC times.',
    seoTitle: 'US Time Zone Converter – EST, CST, MST, PST & UTC | ClearKit',
    seoDescription:
      'Compare and convert live times across US Eastern (ET), Central (CT), Mountain (MT), Pacific (PT), Alaska, Hawaii, and UTC/London.',
    keywords: ['time zone converter', 'est to pst', 'cst to est', 'us time zones now'],
    applicationCategory: 'UtilitiesApplication',
    searchIntentNote: 'Auto Daylight Saving Aware',
    howToSteps: [
      'Select your source time zone (such as Eastern Time or Pacific Time) and pick any date/time.',
      'Or toggle "Live US Clocks" to monitor all US coasts side by side.',
      'Copy a clean meeting summary line to paste into Slack, Zoom, or Google Calendar.',
    ],
    formulaNote:
      'Powered by browser IANA time zones (America/New_York, America/Chicago, America/Denver, America/Los_Angeles) so Daylight Saving Time shifts automatically.',
    faqs: [
      {
        question: 'What is the time difference between EST/EDT and PST/PDT?',
        answer:
          'US Eastern Time is always 3 hours ahead of US Pacific Time. For example, 12:00 PM ET in New York is 9:00 AM PT in Los Angeles.',
      },
      {
        question: 'Which US states do not observe Daylight Saving Time?',
        answer:
          'Hawaii and most of Arizona (excluding the Navajo Nation) stay on standard time year-round.',
      },
    ],
    relatedSlugs: ['date-difference-calculator', 'age-calculator', 'unit-converter'],
  },
  {
    slug: 'gpa-calculator',
    name: 'US College & High School GPA Calculator',
    shortName: 'GPA Calculator',
    category: 'health-utility',
    tagline: 'Calculate semester and cumulative GPA on the standard US 4.0 grading scale.',
    seoTitle: 'GPA Calculator (US 4.0 Scale) – College & High School | ClearKit',
    seoDescription:
      'Calculate your semester and cumulative GPA on the standard US 4.0 scale using letter grades (A through F) and credit hours.',
    keywords: ['gpa calculator', 'college gpa calculator', '4.0 gpa scale', 'cumulative gpa calculator'],
    applicationCategory: 'EducationalApplication',
    searchIntentNote: 'US 4.0 Scale · Cumulative Ready',
    howToSteps: [
      'Enter each course name (optional), credit hours, and your expected letter grade (A to F).',
      'Click "Add Course" for additional classes—your semester GPA updates immediately.',
      'Optionally enter your prior cumulative GPA and completed credits to project your new cumulative GPA.',
    ],
    formulaNote:
      'Standard US 4.0 scale: A = 4.0, A− = 3.7, B+ = 3.3, B = 3.0, B− = 2.7, C+ = 2.3, C = 2.0, C− = 1.7, D+ = 1.3, D = 1.0, F = 0.0. GPA = Total Quality Points / Total Credits.',
    faqs: [
      {
        question: 'How is cumulative GPA calculated across semesters?',
        answer:
          'Multiply your prior GPA by prior credits to get past quality points, add your new semester quality points, and divide by total combined credits.',
      },
      {
        question: 'Do Pass/Fail courses count toward a 4.0 GPA?',
        answer:
          'At most US universities, Pass/Fail (P/NP) credits count toward graduation hours if passed but are excluded from GPA quality point averages.',
      },
    ],
    relatedSlugs: ['percentage-calculator', 'word-counter', 'age-calculator'],
  },
  {
    slug: 'bmi-calculator',
    name: 'BMI Calculator (US & Metric)',
    shortName: 'BMI Calculator',
    category: 'health-utility',
    tagline: 'Calculate Body Mass Index using US feet/inches & lbs or Metric cm & kg.',
    seoTitle: 'BMI Calculator – Body Mass Index (lbs & ft/in) | ClearKit',
    seoDescription:
      'Calculate your Body Mass Index (BMI) in pounds and feet/inches or kilograms and centimeters, plus view CDC adult weight categories.',
    keywords: ['bmi calculator', 'body mass index calculator', 'cdc bmi chart', 'ideal weight range'],
    applicationCategory: 'HealthApplication',
    searchIntentNote: 'US Imperial Default (lbs / ft)',
    howToSteps: [
      'Choose US Units (feet, inches, pounds) or Metric (cm, kg).',
      'Enter your height and current weight to see your BMI immediately.',
      'Review the CDC adult BMI scale and the healthy weight range for your height.',
    ],
    formulaNote:
      'US Imperial Formula: BMI = 703 × weight (lb) / [height (in)]². Metric Formula: BMI = weight (kg) / [height (m)]².',
    faqs: [
      {
        question: 'What is a healthy BMI range according to the CDC?',
        answer:
          'For adults 20 years and older, the CDC classifies a BMI between 18.5 and 24.9 as healthy weight, 25.0–29.9 as overweight, and 30.0 or higher as obesity.',
      },
      {
        question: 'Does BMI measure body fat directly?',
        answer:
          'No. BMI is a quick screening ratio of weight to height and does not distinguish between muscle mass and fat mass, so athletes may read higher.',
      },
    ],
    relatedSlugs: ['unit-converter', 'age-calculator', 'gpa-calculator'],
  },
  {
    slug: 'qr-code-generator',
    name: 'Free QR Code Generator',
    shortName: 'QR Code Generator',
    category: 'health-utility',
    tagline: 'Create custom QR codes for URLs, Wi-Fi, or text and download PNG or SVG.',
    seoTitle: 'QR Code Generator – Free PNG & SVG Download (No Sign-Up) | ClearKit',
    seoDescription:
      'Generate crisp, scannable QR codes for links, Wi-Fi networks, phone numbers, or plain text and download instantly in PNG or vector SVG.',
    keywords: ['qr code generator', 'free qr code maker', 'wifi qr code', 'svg qr code'],
    applicationCategory: 'UtilitiesApplication',
    searchIntentNote: 'Static · Never Expires',
    howToSteps: [
      'Choose a content type (Website URL, Wi-Fi Network, or Plain Text) and enter your details.',
      'Customize foreground/background colors and error correction level.',
      'Download a high-resolution PNG for print or crisp SVG for design tools.',
    ],
    formulaNote:
      'Generates direct static ISO/IEC 18004 QR matrices locally—no tracking redirects and no expiration dates.',
    faqs: [
      {
        question: 'Do QR codes created here ever expire?',
        answer:
          'Never. Static QR codes encode your URL or Wi-Fi credentials directly inside the pattern without any middleman redirect link.',
      },
      {
        question: 'Should I download PNG or SVG?',
        answer:
          'Use PNG for quick digital sharing, slides, or documents, and choose SVG for flyers, business cards, and large-format printing.',
      },
    ],
    relatedSlugs: ['image-compressor', 'url-encoder-decoder', 'password-generator'],
  },
  {
    slug: 'image-compressor',
    name: 'Image Compressor & Resizer',
    shortName: 'Image Compressor',
    category: 'pdf-image',
    tagline: 'Shrink JPG, PNG, and WebP file sizes privately in your browser.',
    seoTitle: 'Image Compressor & Resizer – Compress JPG, PNG & WebP | ClearKit',
    seoDescription:
      'Reduce image file size and resize dimensions right in your browser without uploading photos to a server. Instant before/after preview.',
    keywords: ['image compressor', 'compress jpeg', 'reduce image size kb', 'image resizer online'],
    applicationCategory: 'MultimediaApplication',
    searchIntentNote: '100% Client-Side Privacy',
    howToSteps: [
      'Drop or select any JPG, PNG, or WebP image from your phone or computer.',
      'Adjust the output format (WebP or JPEG recommended for smallest size), quality slider, and optional max width.',
      'Compare exact KB savings and download the compressed image instantly.',
    ],
    formulaNote:
      'Uses native browser HTML5 Canvas re-encoding so photos stay on your device and compress in milliseconds.',
    faqs: [
      {
        question: 'Which format gives the smallest file size for websites?',
        answer:
          'WebP typically delivers 25%–35% smaller files than JPEG at equivalent visual quality and is supported by all modern browsers.',
      },
      {
        question: 'Are my photos uploaded to the cloud?',
        answer:
          'No. Compression happens strictly inside your browser tab.',
      },
    ],
    relatedSlugs: ['qr-code-generator', 'base64-encoder-decoder', 'unit-converter'],
  },
  {
    slug: 'password-generator',
    name: 'Strong Password Generator',
    shortName: 'Password Generator',
    category: 'developer',
    tagline: 'Cryptographically random passwords & passphrases with entropy strength meter.',
    seoTitle: 'Strong Password Generator – Secure Random Passwords | ClearKit',
    seoDescription:
      'Generate unbreakable random passwords or memorable passphrases locally using Web Crypto entropy with customizable length and symbols.',
    keywords: ['password generator', 'random password generator', 'secure password', 'passphrase generator'],
    applicationCategory: 'SecurityApplication',
    searchIntentNote: 'Web Crypto CSPRNG',
    howToSteps: [
      'Choose Password mode (random characters) or Passphrase mode (diceware-style words).',
      'Set your length (16+ characters recommended) and toggle uppercase, numbers, or symbols.',
      'Click Copy—nothing is ever stored or transmitted.',
    ],
    formulaNote:
      'Uses window.crypto.getRandomValues() for unbiased cryptographic randomness; entropy is calculated as L × log2(poolSize).',
    faqs: [
      {
        question: 'How long should a strong password be?',
        answer:
          'Security guidelines such as NIST recommend at least 12–16 characters for unique accounts, or a 4–5 word random passphrase for accounts you need to type manually.',
      },
    ],
    relatedSlugs: ['uuid-generator', 'base64-encoder-decoder', 'json-formatter'],
  },
  {
    slug: 'json-formatter',
    name: 'JSON Formatter & Validator',
    shortName: 'JSON Formatter',
    category: 'developer',
    tagline: 'Format, minify, validate, and sort JSON payloads with clear syntax errors.',
    seoTitle: 'JSON Formatter & Validator – Pretty Print & Minify JSON | ClearKit',
    seoDescription:
      'Beautify, minify, sort keys, and validate JSON data instantly in your browser with line-accurate error diagnostics.',
    keywords: ['json formatter', 'json validator', 'json beautifier', 'minify json'],
    applicationCategory: 'DeveloperApplication',
    searchIntentNote: 'Format · Minify · Sort Keys',
    howToSteps: [
      'Paste raw or minified JSON into the input editor.',
      'Click Format (2 or 4 spaces), Minify, or Sort Keys.',
      'Copy valid formatted JSON or fix highlighted syntax errors immediately.',
    ],
    formulaNote:
      'Validates strictly against RFC 8259 using native JSON.parse() and JSON.stringify().',
    faqs: [
      {
        question: 'Why did my JSON fail validation?',
        answer:
          'Common causes include trailing commas after the last property, single quotes instead of double quotes, or unescaped newlines inside strings.',
      },
    ],
    relatedSlugs: ['base64-encoder-decoder', 'url-encoder-decoder', 'diff-checker'],
  },
  {
    slug: 'base64-encoder-decoder',
    name: 'Base64 Encoder & Decoder',
    shortName: 'Base64 Encoder',
    category: 'developer',
    tagline: 'Encode and decode UTF-8 text or URL-safe Base64 strings instantaneously.',
    seoTitle: 'Base64 Encode & Decode Online – UTF-8 & URL-Safe | ClearKit',
    seoDescription:
      'Encode plain text to Base64 or decode Base64 strings back to UTF-8 text instantly with optional URL-safe formatting.',
    keywords: ['base64 encode', 'base64 decode', 'base64 converter', 'url safe base64'],
    applicationCategory: 'DeveloperApplication',
    searchIntentNote: 'Full UTF-8 & URL-Safe Support',
    howToSteps: [
      'Switch between Encode (Text → Base64) and Decode (Base64 → Text).',
      'Toggle URL-safe mode (- and _ instead of + and /) when working with JWTs or query params.',
      'Paste your input and copy the instant result.',
    ],
    formulaNote:
      'Uses TextEncoder / TextDecoder UTF-8 byte streams so emojis and international characters encode accurately without corruption.',
    faqs: [
      {
        question: 'Is Base64 encryption?',
        answer:
          'No. Base64 is an encoding scheme for safely transmitting binary or text data—anyone can decode it, so never use Base64 to hide secrets.',
      },
    ],
    relatedSlugs: ['url-encoder-decoder', 'json-formatter', 'uuid-generator'],
  },
  {
    slug: 'url-encoder-decoder',
    name: 'URL Encoder & Decoder',
    shortName: 'URL Encoder',
    category: 'developer',
    tagline: 'Percent-encode query strings and decode URL parameters cleanly.',
    seoTitle: 'URL Encoder & Decoder Online – Percent Encoding | ClearKit',
    seoDescription:
      'Encode special characters into valid URL percent-encoding or decode encoded query strings instantly in your browser.',
    keywords: ['url encoder', 'url decoder', 'percent encoding', 'encodeuricomponent online'],
    applicationCategory: 'DeveloperApplication',
    searchIntentNote: 'encodeURIComponent & Full URI',
    howToSteps: [
      'Choose Encode (Text → URL) or Decode (URL → Text).',
      'Select Component Mode (encodes /, ?, &, =) for query parameters or Full URL mode.',
      'Copy the encoded or decoded output immediately.',
    ],
    formulaNote:
      'Implements standard RFC 3986 UTF-8 percent-encoding via native encodeURIComponent / decodeURIComponent.',
    faqs: [
      {
        question: 'When should I use Component mode vs. Full URI mode?',
        answer:
          'Use Component mode when encoding a value placed inside a query parameter (such as ?redirect=...), and Full URI mode when keeping https:// and path slashes intact.',
      },
    ],
    relatedSlugs: ['base64-encoder-decoder', 'json-formatter', 'qr-code-generator'],
  },
  {
    slug: 'uuid-generator',
    name: 'UUID v4 & Hash Generator',
    shortName: 'UUID & Hash',
    category: 'developer',
    tagline: 'Bulk generate UUID v4 identifiers and SHA-256 / SHA-512 cryptographic hashes.',
    seoTitle: 'UUID v4 & SHA-256 Hash Generator – Bulk Online Tool | ClearKit',
    seoDescription:
      'Generate 1 to 100 RFC 4122 UUID v4 identifiers or compute SHA-1, SHA-256, and SHA-512 hashes locally via Web Crypto API.',
    keywords: ['uuid generator', 'guid generator', 'sha256 hash generator', 'bulk uuid v4'],
    applicationCategory: 'DeveloperApplication',
    searchIntentNote: 'Bulk UUIDs + SHA-256',
    howToSteps: [
      'Generate a single or bulk list (up to 100) of standard lowercase or uppercase UUID v4 strings.',
      'Or switch to the Hash Generator tab and type any text to compute SHA-1, SHA-256, SHA-384, and SHA-512.',
      'Copy individual rows or the entire list in one click.',
    ],
    formulaNote:
      'UUIDs are generated with crypto.randomUUID() (RFC 4122 version 4); hashes use SubtleCrypto digest primitives.',
    faqs: [
      {
        question: 'What is the collision probability of UUID v4?',
        answer:
          'UUID v4 has 122 random bits (over 5.3 × 10^36 possible values), making accidental collisions practically impossible for database keys.',
      },
    ],
    relatedSlugs: ['password-generator', 'json-formatter', 'base64-encoder-decoder'],
  },
];

export const TOOLS_CATALOG: ToolMeta[] = [...BASE_TOOLS, ...EXTRA_TOOLS_CATALOG];

export function getToolBySlug(slug: string): ToolMeta | undefined {
  return TOOLS_CATALOG.find((t) => t.slug === slug);
}

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getToolsByCategory(category: CategorySlug): ToolMeta[] {
  return TOOLS_CATALOG.filter((t) => t.category === category);
}

export function getStaticPageByPath(path: string): StaticPageMeta | undefined {
  return STATIC_PAGES.find((p) => p.path === path);
}
