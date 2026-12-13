import { LONG_GUIDES_PART_1 } from './longGuidesPart1';
import { LONG_GUIDES_PART_2 } from './longGuidesPart2';

export interface GuideMeta {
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
  sections: { heading: string; body: string[] }[];
}

export const ORIGINAL_GUIDES: GuideMeta[] = [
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
    sections: [
      {
        heading: 'What Is the 28/36 Rule?',
        body: [
          'Most conventional US mortgage underwriters follow the 28/36 guideline. The front-end ratio (28%) recommends keeping your total housing payment—Principal, Interest, Property Taxes, Homeowners Insurance, HOA, and PMI—at or below 28% of gross monthly income.',
          'The back-end ratio (36%) includes your housing payment plus all recurring monthly debts such as auto loans, student loans, and credit card minimums.',
        ],
      },
      {
        heading: 'Example on an $85,000 Household Income',
        body: [
          'An $85,000 annual gross salary equals roughly $7,083 per month. Twenty-eight percent of $7,083 caps your ideal monthly housing budget around $1,983/month including taxes and insurance.',
          'Because property taxes vary widely by state (under 0.6% in states like Colorado or Hawaii versus over 1.8% in Texas or New Jersey), always include realistic local tax estimates rather than looking only at principal and interest.',
        ],
      },
    ],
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
    sections: [
      {
        heading: '26 Bi-Weekly Paychecks vs. 24 Semi-Monthly Paychecks',
        body: [
          'Bi-weekly payroll pays every two weeks (commonly every other Friday), resulting in 26 paychecks per year. On a $78,000 annual salary, each gross bi-weekly check is $3,000.',
          'Semi-monthly payroll pays twice per month—usually on the 1st and 15th—resulting in 24 paychecks per year. That same $78,000 salary equals $3,250 gross per semi-monthly check.',
        ],
      },
      {
        heading: 'The Two "Extra Paycheck" Months',
        body: [
          'Because most months have four weeks plus two or three extra days, salaried workers on bi-weekly schedules receive three paychecks in two months of the year. Budgeting around two checks per month turns those two extra paychecks into instant savings or debt payoff.',
        ],
      },
    ],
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
    sections: [
      {
        heading: 'The 5 NOMAD States With 0% Statewide Sales Tax',
        body: [
          'An easy way to remember the five tax-free states is the acronym NOMAD: New Hampshire, Oregon, Montana, Alaska, and Delaware.',
          'While Delaware, Montana, New Hampshire, and Oregon charge 0% sales tax statewide and locally on most retail purchases, Alaska permits local boroughs and cities to levy municipal sales taxes (often 1%–7%).',
        ],
      },
      {
        heading: 'State Base Rate vs. Combined Local Rate',
        body: [
          'In states like California (7.25% statewide base) or Texas (6.25% statewide base), cities and transit authorities add local percentages that can push combined checkout tax to 8.25%–10.25%.',
        ],
      },
    ],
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
    sections: [
      {
        heading: 'Why Lenders Charge PMI Below 20% Down',
        body: [
          'When you put less than 20% down on a conventional US home loan, lenders require Private Mortgage Insurance (PMI) to protect against default. Typical borrower-paid PMI runs roughly 0.4% to 1.0% of the loan balance annually depending on your credit score and loan-to-value (LTV) ratio.',
        ],
      },
      {
        heading: 'Removing PMI Under the Homeowners Protection Act',
        body: [
          'Under federal US law, you can request PMI cancellation in writing once your principal balance reaches 80% of the original home value, and lenders must automatically terminate it once scheduled amortization reaches 78% LTV.',
        ],
      },
    ],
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
    sections: [
      {
        heading: 'Standard US Tipping Benchmarks',
        body: [
          'For full-service sit-down dining in the US, 18% to 20% of the pre-tax subtotal is standard for attentive service, 15% for basic service, and 22%–25% for large groups or standout hospitality.',
          'At coffee counters and takeout pickup registers, tipping $1–$2 or 10% is optional and appreciated, especially for complex custom orders.',
        ],
      },
      {
        heading: 'Pre-Tax Subtotal vs. Post-Tax Total',
        body: [
          'Traditional US etiquette bases gratuity on the pre-tax food and beverage subtotal so you are not paying a tip on state sales tax.',
        ],
      },
    ],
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
    sections: [
      {
        heading: 'Quality Points and Credit Weighting',
        body: [
          'On the standard US unweighted 4.0 scale, an A equals 4.0, A− equals 3.7, B+ equals 3.3, B equals 3.0, and C equals 2.0. Each course grade is multiplied by its credit hours to produce Quality Points.',
          'For example, an A (4.0) in a 4-credit Calculus class earns 16.0 quality points, while an A in a 2-credit seminar earns 8.0 points. Your GPA is Total Quality Points divided by Total Attempted Credits.',
        ],
      },
    ],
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
    sections: [
      {
        heading: 'The 1-Hour Steps Across the US Mainland',
        body: [
          'Moving east to west across the contiguous United States, each zone steps back 1 hour: Eastern Time (ET), Central Time (CT, -1 hr), Mountain Time (MT, -2 hrs), and Pacific Time (PT, -3 hrs).',
          'That means a 2:00 PM ET meeting in New York happens at 1:00 PM CT in Chicago, 12:00 PM MT in Denver, and 11:00 AM PT in Los Angeles.',
        ],
      },
      {
        heading: 'Why Arizona & Hawaii Are Different',
        body: [
          'Hawaii and most of Arizona do not observe Daylight Saving Time. During summer (PDT), Phoenix aligns with Pacific Daylight Time instead of Mountain Daylight Time.',
        ],
      },
    ],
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
    sections: [
      {
        heading: 'What Is the Rule of 72?',
        body: [
          'The Rule of 72 is a fast mental shortcut: divide 72 by your expected annual rate of return to estimate how many years it takes an investment to double without additional deposits.',
          'At an 8% average annual return, money doubles roughly every 72 ÷ 8 = 9 years. At 4.5% in a high-yield savings or CD account, it doubles in about 16 years.',
        ],
      },
      {
        heading: 'Why Starting 5 Years Earlier Matters',
        body: [
          'Because compounding grows exponentially in later years, contributing $400/month starting at age 25 instead of age 30 often generates tens of thousands of extra dollars by age 65—even though you only contributed $24,000 more out of pocket.',
        ],
      },
    ],
  },
];

export const US_GUIDES: GuideMeta[] = [...LONG_GUIDES_PART_1, ...LONG_GUIDES_PART_2, ...ORIGINAL_GUIDES];

export function getGuideBySlug(slug: string): GuideMeta | undefined {
  return US_GUIDES.find((g) => g.slug === slug);
}
