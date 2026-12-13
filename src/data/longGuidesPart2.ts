import type { GuideMeta } from './guidesData';

export const LONG_GUIDES_PART_2: GuideMeta[] = [
  {
    slug: 'high-yield-savings-daily-vs-monthly-compounding',
    title: 'Daily vs. Monthly Compound Interest: APR, APY & Deposit Timing Explained',
    categoryLabel: 'Investing & Savings',
    readTime: '7 min read',
    publishedDate: 'December 2026',
    seoTitle: 'Daily vs. Monthly Compound Interest – APR vs. APY Explained (US) | ClearKit',
    seoDescription:
      'Learn the mathematical difference between APR and APY under US Truth in Savings rules, daily vs. quarterly compounding, and how recurring deposits shape growth.',
    summary:
      'See how compounding frequency changes effective annual yield (APY) and why monthly contribution consistency usually beats minor rate differences.',
    relatedToolSlug: 'compound-interest-calculator',
    relatedToolName: 'Compound Interest Calculator',
    sections: [
      {
        heading: 'Why Compounding Frequency Matters—and Where It Matters Less',
        body: [
          'When comparing US high-yield savings accounts (HYSAs), Certificates of Deposit (CDs), money market funds, and brokerage accounts, savers frequently ask whether daily compounding meaningfully outperforms monthly or quarterly compounding. Mathematically, compounding more frequently does earn slightly higher interest because credited earnings begin earning their own interest sooner.',
          'In practice, however, the real-dollar gap between daily and monthly compounding on typical cash savings yields is surprisingly tiny. Suppose you deposit $10,000 at a 5.00% nominal interest rate for one full year with zero ongoing additions: annual compounding pays $500.00 (`10,000 × 0.05`); quarterly compounding pays $509.45; monthly compounding pays $511.62; and daily compounding pays $512.67. Upgrading from monthly to daily compounding yields just $1.05 extra per $10,000 per year. Over a 10- to 30-year horizon, the amount you deposit monthly and your net rate of return dwarf compounding frequency.',
        ],
      },
      {
        heading: 'Understanding Interest Rate (APR) vs. APY Under Regulation DD',
        body: [
          'In the United States, the Truth in Savings Act (Regulation DD, enforced by the Consumer Financial Protection Bureau) requires banks and credit unions to display Annual Percentage Yield (APY) clearly on consumer deposit accounts. APY wraps compounding frequency directly into one apples-to-apples annual yield: a bank offering a 4.90% nominal interest rate compounded monthly advertises 5.01% APY (`(1 + 0.049/12)^12 − 1`), letting shoppers compare accounts without doing compound math by hand.',
          'By contrast, credit cards, mortgages, and auto loans quote APR (Annual Percentage Rate), which excludes intra-year compounding—making a 24% APR credit card carried month-to-month actually cost closer to 26.8% APY effectively if unpaid. Also remember a key calculator detail: whenever you enter an advertised bank APY directly into ClearKit’s Compound Interest Calculator, pick Annual compounding so you don’t accidentally compound an already-compounded APY twice.',
        ],
      },
      {
        heading: 'Monthly Contributions Turn Linear Saving Into Exponential Growth',
        body: [
          'To see why consistent deposits dominate small frequency tweaks, model an investor starting with $10,000 and adding $500 every month at an illustrative 8% annual return compounded monthly. Over 15 years (180 months), total out-of-pocket cash deposited equals $100,000 ($10,000 upfront plus $90,000 of monthly deposits). Because early deposits compound on themselves year after year, the projected ending balance reaches roughly $199,619—meaning compound growth supplies nearly half of your ending total.',
          'Hold that exact same $500/month habit steady for 25 years (`$160,000` cash deposited out of pocket) and the ending balance crosses roughly $549,000, where more than 70% of your account balance comes purely from compound earnings rather than personal deposits. Pushing your timeline out by even five extra years is often worth more than doubling monthly deposits later in life.',
        ],
      },
      {
        heading: 'Using the Rule of 72 to Sanity-Check Doubling Time',
        body: [
          'When evaluating any interest rate or expected portfolio return away from a computer, divide 72 by your annual rate percentage to estimate how many years a single lump sum takes to double without extra contributions. At a 4.5% high-yield savings or Treasury yield, money doubles in roughly `72 ÷ 4.5 = 16 years`. At a 9% long-term diversified equity return, money doubles approximately every `72 ÷ 9 = 8 years`—explaining why a $10,000 deposit invested at age 25 can realistically double four times (`$20k → $40k → $80k → $160k`) before age 57.',
        ],
      },
      {
        heading: 'Early Deposit Timing vs. Year-End Lump Sums',
        body: [
          'Compounding also rewards putting cash to work immediately rather than letting bonuses or tax refunds sit uninvested until December. Investing $500 on the first of every month across 12 months exposes each check to an average of roughly six extra months of market compounding compared with waiting to deposit $6,000 in one year-end lump sum.',
        ],
      },
      {
        heading: 'Accounting for Inflation & Taxes in Your Real Return',
        body: [
          'Finally, keep taxes and purchasing power front of mind. Interest earned in US bank savings accounts and CDs is generally taxed each year as ordinary federal and state income (reported on Form 1099-INT), whereas qualified assets inside Roth IRAs, 401(k)s, or long-term capital gains enjoy major tax advantages. Remember too that inflation gradually erodes what a fixed dollar buys twenty years from now. To preview balances in today’s inflation-adjusted purchasing power inside ClearKit’s Compound Interest Calculator, subtract roughly 2.5% to 3.0% from your expected nominal return before generating the year-by-year table.',
        ],
      },
      {
        heading: 'High-Yield Savings vs. Certificates of Deposit vs. Treasury Bills',
        body: [
          'US savers parking short- to medium-term cash often weigh FDIC-insured High-Yield Savings Accounts against bank CDs and US Treasury Bills. HYSAs offer daily liquidity when emergency funds are needed, though their APY floats whenever the Federal Reserve adjusts rates. CDs lock your APY for 6 to 60 months with early-withdrawal penalties, while direct Treasury Bills exempt interest earnings from state and local income taxes—a valuable boost in high-tax states like California, New York, or New Jersey.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-merge-organize-pdfs-privately-browser',
    title: 'How to Merge and Organize PDFs Privately Without Uploading Sensitive Files',
    categoryLabel: 'PDF & Privacy',
    readTime: '6 min read',
    publishedDate: 'December 2026',
    seoTitle: 'How to Merge PDFs Privately in Your Browser Without Server Uploads | ClearKit',
    seoDescription:
      'Combine tax packets, mortgage disclosures, and client PDFs inside local browser memory without uploading confidential SSN or financial pages to third-party servers.',
    summary:
      'Why client-side PDF assembly protects W-2s, closing disclosures, and legal packets—plus practical tips on page ordering, size limits, and encrypted PDFs.',
    relatedToolSlug: 'merge-pdf',
    relatedToolName: 'Merge PDFs Offline',
    sections: [
      {
        heading: 'The Hidden Privacy Risk of Cloud PDF Combiners',
        body: [
          'Every tax season, home closing, apartment lease renewal, and job onboarding cycle, millions of Americans search Google to combine two or three PDF documents before uploading one packet to an HR portal, CPA, or mortgage lender. Without stopping to check the address bar, many users drag and drop documents packed with Social Security numbers, bank account numbers, routing codes, pay stubs, medical invoices, or signed contracts onto random cloud PDF websites.',
          'Traditional server-based PDF utilities upload your raw binary files across the internet, write them temporarily to cloud storage buckets or Linux temp directories for remote processing, and return a download link. Even when a vendor promises to delete uploaded files within one hour, sending confidential tax and identity records to an unknown third-party server creates avoidable exposure to misconfigured buckets, access logs, or third-party trackers.',
        ],
      },
      {
        heading: 'How Browser-Memory Merging Works Completely Offline',
        body: [
          'Modern desktop and mobile web browsers include fast native File and ArrayBuffer APIs that allow applications to read and rebuild binary files strictly inside local device RAM. When you pick documents inside ClearKit’s Merge PDF tool, zero bytes ever travel across the network.',
          'Instead, an embedded client-side PDF library (`pdf-lib`, following ISO 32000 PDF object standards) reads your selected files inside local memory, duplicates each page’s exact vector streams, fonts, hyperlinks, and embedded graphics into a fresh PDF object tree, builds a new cross-reference table, and triggers an instant local file download (`clearkit-merged.pdf`). You can literally load this page, switch your laptop or phone into Airplane Mode, and still combine confidential multi-file packets seamlessly.',
        ],
      },
      {
        heading: 'Step-by-Step Tips for Mortgage, Tax, and Application Packets',
        body: [
          '1. Arrange Logical Document Order First: Underwriters, admissions officers, and clients scan from top to bottom. Place cover letters, IRS Form 1040 summaries, or master invoices first, followed by chronological W-2s, 1099s, and two recent monthly bank statements using the Up and Down ordering buttons.',
          '2. Spot Password-Protected Bank & Payroll PDFs Early: Many US banks and payroll portals attach owner security flags or open passwords to downloaded PDF statements. Under PDF encryption rules, client tools cannot copy protected page streams without the owner key. If a file shows an encryption notice, open it locally in Google Chrome, Microsoft Edge, or macOS Preview, choose "Save as PDF" (or Print to PDF) to generate a clean unlocked local copy, and add that file instead.',
          '3. Trim Unwanted Instruction Pages Before Combining: If a 12-page downloaded PDF ends with three blank or boilerplate instruction sheets, run ClearKit’s Split PDF or Rotate & Delete PDF tool first so your recipient receives a tight, clean packet.',
        ],
      },
      {
        heading: 'Preserving Crisp Selectable Vector Text vs. Blurry Scans',
        body: [
          'A major advantage of structural client-side PDF copying over screenshot-based tools is zero raster degradation. Because native PDF drawing commands and embedded TrueType/OpenType fonts are copied directly rather than converted into JPEGs, recipients can still highlight text, copy account numbers accurately, click embedded hyperlinks, and run keyword searches inside your merged file without bloated multi-megabyte image bloat.',
        ],
      },
      {
        heading: 'Why Combining Mixed Page Sizes & Scanned Images Needs a Quick Check',
        body: [
          'Real-world packets frequently mix standard US Letter (8.5 × 11 inch) digital PDFs with tall scanned receipts or phone-camera photos saved as PDFs. Copying original page boxes leaves each page crisp at its native dimension—meaning Page 1 stays Letter size while a receipt remains tall. If you want uniform Letter-sized scans before merging, run photos first through ClearKit’s Image to PDF converter, which fits every selected photo neatly onto clean US Letter or A4 pages offline.',
        ],
      },
      {
        heading: 'Checking Memory Limits & Final Output Before Sending',
        body: [
          'Because local merging executes inside browser RAM, typical text PDFs totaling dozens of pages or 30–100 MB combine in under a second on modern laptops and phones. If you are combining heavily scanned 600-DPI photo packets, consider optimizing oversized source scans first with ClearKit’s Image Compressor or splitting massive binders into logical sections—and always open the finished `clearkit-merged.pdf` locally to verify page order, orientation, and legibility before hitting send.',
        ],
      },
      {
        heading: 'Naming & Archiving Combined PDFs for Portals With Strict Size Caps',
        body: [
          'US government benefits sites, HR onboarding dashboards, and real estate underwriting portals frequently enforce strict 5 MB or 10 MB upload limits and reject filenames packed with spaces or special symbols. Save your merged file with a clean descriptive slug—such as `Jane-Doe-2025-Tax-Packet.pdf`—verify its final byte size in Finder or File Explorer, and split oversized attachments into logical Part 1 and Part 2 PDFs using ClearKit’s Split PDF tool whenever a portal caps file size.',
          'Before emailing or uploading a sensitive financial packet, scroll through every page inside Adobe Acrobat, Chrome, or macOS Preview to verify nothing got rotated sideways or cropped near signatures or routing numbers.',
        ],
      },
    ],
  },
  {
    slug: 'understanding-cdc-adult-bmi-and-limitations',
    title: 'Understanding Adult BMI in the US: Formula, Healthy Ranges & Clinical Limits',
    categoryLabel: 'Health & Fitness',
    readTime: '7 min read',
    publishedDate: 'December 2026',
    seoTitle: 'Understanding Adult BMI in the US – CDC Formula & Limitations | ClearKit',
    seoDescription:
      'Learn how the CDC calculates adult Body Mass Index in pounds and inches, what the four standard weight categories mean, and why BMI misses muscle and fat distribution.',
    summary:
      'A clear look at the 703 Imperial BMI constant, standard CDC screening cutoffs for US adults, and additional waist and body-composition metrics clinicians use.',
    relatedToolSlug: 'bmi-calculator',
    relatedToolName: 'US BMI Calculator',
    sections: [
      {
        heading: 'How US Doctors Calculate Body Mass Index (BMI)',
        body: [
          'Body Mass Index (BMI) is an inexpensive height-to-weight screening ratio created by Belgian mathematician Adolphe Quetelet in the 1830s and standardized across modern U.S. Centers for Disease Control and Prevention (CDC) and National Institutes of Health (NIH) guidelines for adults aged 20 and older.',
          'In International Metric units, BMI equals weight in kilograms divided by height in meters squared (`kg ÷ m²`). Because everyday US clinics, gyms, and households track height in feet and inches and body weight in pounds, the CDC multiplies pounds divided by inches squared by the exact unit conversion constant 703 (`0.45359237 kg/lb ÷ 0.0254² m²/in² ≈ 703.07`). For example, an adult measuring 5 feet 9 inches tall (69 inches) and weighing 165 pounds computes `(703 × 165) ÷ (69 × 69) = 115,995 ÷ 4,761 = 24.4`.',
        ],
      },
      {
        heading: 'Standard CDC Adult Screening Categories',
        body: [
          'For US adults aged 20 and above, the CDC interprets calculated BMI along four broad population brackets regardless of adult sex or frame size: Underweight (below 18.5), Healthy Weight (18.5 to 24.9), Overweight (25.0 to 29.9), and Obesity (30.0 or higher, further divided in clinical practice into Class 1: 30.0–34.9, Class 2: 35.0–39.9, and Class 3: 40.0+).',
          'Never apply these fixed adult thresholds to children or teenagers aged 2 through 19. Because healthy body fatness shifts rapidly throughout childhood growth spurts and differs between boys and girls, pediatricians plot youth BMI onto age- and sex-specific CDC percentile charts (where healthy weight typically spans the 5th to 85th percentile).',
        ],
      },
      {
        heading: 'Why Healthy Weight Ranges Are Shown as a Span',
        body: [
          'Rather than dictating one rigid "ideal weight," clinicians look at the full weight range corresponding to a BMI of 18.5 through 24.9 for your height. For someone standing 5 feet 9 inches tall (1.7526 meters), multiplying squared height (`3.0716 m²`) by 18.5 and 24.9 produces roughly 125 lbs to 169 lbs—giving nearly a 44-pound natural healthy band accommodating narrower or broader bone frames and muscle mass.',
        ],
      },
      {
        heading: 'Important Clinical Limitations Every Adult Should Know',
        body: [
          'While BMI correlates reasonably well with body fatness across large statistical populations, both the CDC and the National Heart, Lung, and Blood Institute (NHLBI) emphasize that BMI is an initial screening clue—never a direct medical diagnosis of individual health or body fatness.',
          'First, BMI cannot tell dense skeletal muscle apart from adipose body fat. Competitive athletes, strength lifters, football players, and physically active adults with substantial lean mass regularly score 26 to 29 ("Overweight") while carrying very low body fat and strong metabolic health. Second, older adults who experience natural muscle loss over decades ("sarcopenia") may fall inside a normal 22.0 BMI while holding elevated hidden visceral fat. Third, BMI thresholds can carry different cardiometabolic risk implications across diverse ethnic backgrounds and completely ignore where fat sits—visceral fat carried deep around abdominal organs raises cardiovascular risk noticeably more than subcutaneous fat around hips and thighs.',
        ],
      },
      {
        heading: 'How Doctors Combine Waist Circumference With BMI',
        body: [
          'Because location of body weight matters nearly as much as total scale weight, NIH clinical risk tables pair BMI directly with waist measurement taken horizontally just above the hipbones. Higher cardiometabolic caution triggers above 35 inches for women and above 40 inches for men—even when BMI lands near the border of Healthy Weight and Overweight. Waist-to-height ratio (commonly targeted below 0.50, meaning keeping waist measurement under half your height in inches) offers another practical at-home cross-check.',
        ],
      },
      {
        heading: 'Better Metrics to Pair With BMI During Health Checkups',
        body: [
          'To build a far more complete personal baseline alongside ClearKit’s US BMI Calculator, clinicians routinely examine waist circumference, resting blood pressure, fasting glucose/A1C, lipid panels, resting heart rate, and estimated daily energy needs via ClearKit’s Calorie & TDEE Calculator or Body Fat Calculator. Always review health and weight targets directly with a licensed physician rather than relying on any single online calculator score.',
        ],
      },
      {
        heading: 'Setting Realistic, Sustainable Health Milestones Without Scale Obsession',
        body: [
          'Daily hydration, sodium intake, carbohydrate glycogen storage, and recent exercise create normal two- to four-pound scale fluctuations day to day—enough to nudge an edge BMI score slightly up or down overnight. Tracking four-week moving averages alongside strength stamina, sleep quality, and lab markers provides a far calmer, medically grounded signal of steady progress than reacting to single-morning BMI readings.',
          'For example, an adult measuring 5 feet 10 inches at 176 pounds sits right at a 25.3 BMI (barely above 24.9) after a salty restaurant dinner, then naturally drops back under 25.0 two days later without losing or gaining an ounce of body fat. Treating BMI as a broad seasonal checkup range—paired with annual physical bloodwork—keeps wellness focused on lasting habits rather than daily scale noise.',
        ],
      },
    ],
  },
  {
    slug: 'nist-password-entropy-passphrase-guide',
    title: 'Password Security & Bit Entropy: NIST Rules and Why Passphrases Work',
    categoryLabel: 'Security & Dev',
    readTime: '7 min read',
    publishedDate: 'December 2026',
    seoTitle: 'Password Security & Entropy Guide – NIST SP 800-63B & Passphrases | ClearKit',
    seoDescription:
      'Understand cryptographic entropy bits, why NIST recommends length over arbitrary symbol rules, and how browser-side Web Crypto generators create strong passphrases.',
    summary:
      'Why 16-character passwords and multi-word passphrases outperform short tricky substitutions, backed by NIST digital identity guidance and Web Crypto math.',
    relatedToolSlug: 'password-generator',
    relatedToolName: 'Strong Password Generator',
    sections: [
      {
        heading: 'Why Old Password Advice Actually Weakened Security',
        body: [
          'For two decades, corporate portals and banks pushed users through frustrating rigid checklists: invent at least 8 characters, mix one capital letter, one digit, and one punctuation mark, avoid dictionary words, and force a brand-new password every 90 days. Security researchers later proved those rules backfired horribly. Forced to memorize dozens of tricky strings, normal humans relied on predictable patterns like "Spring2025!" or "P@ssword123!"—the exact letter-to-symbol substitutions automated cracking dictionaries test within seconds.',
          'In response, the US National Institute of Standards and Technology (NIST) modernized its Special Publication 800-63B Digital Identity Guidelines. NIST explicitly recommends prioritizing password length (at least 8 characters minimum, 12–16+ strongly preferred), dropping arbitrary symbol composition rules and forced 90-day expirations when no breach occurred, and rejecting passwords already exposed in public credential-stuffing breach lists.',
        ],
      },
      {
        heading: 'Measuring Real Password Strength With Entropy Bits',
        body: [
          'True cryptographic strength depends on unpredictability, measured mathematically in bits of entropy. Each added bit doubles the total combinations an offline attacker must brute-force if a salted password hash database ever leaks. For uniformly random character choices, entropy equals `Length × log₂(Pool Size)`.',
          'Consider an 84-character pool containing 26 uppercase letters, 26 lowercase letters, 10 digits, and 22 symbols (`log₂(84) ≈ 6.392` bits per character). An 8-character password yields ~51 bits of entropy—vulnerable to modern GPU clusters if poorly hashed. Doubling length to 16 random characters climbs past 102 bits of entropy, expanding the search space by more than `2^51` (over two quadrillion times harder to guess). Length consistently dominates clever symbol tricks.',
        ],
      },
      {
        heading: 'Why Browser-Side Web Crypto CSPRNG Matters',
        body: [
          'Not all random generators are safe for security credentials. Standard JavaScript `Math.random()` is optimized for visual animations and games—not cryptography—and should never create passwords or API keys. Furthermore, copying a "strong password" from an ad-heavy web server risks server logs seeing what was generated for your IP.',
          'ClearKit’s Strong Password Generator runs 100% locally inside your browser using `window.crypto.getRandomValues()`, your operating system’s cryptographically secure pseudo-random number generator (CSPRNG), paired with integer rejection sampling (`limit = floor(2^32 / pool) * pool`) so modulo arithmetic introduces zero statistical bias. Generated secrets never cross any network.',
        ],
      },
      {
        heading: 'The Real Threat Today: Credential Stuffing & Password Reuse',
        body: [
          'Even a strong 14-character password fails catastrophically if you reuse it on two websites. Almost every month, smaller retail shops, forums, or third-party loyalty apps suffer database breaches. Attackers feed leaked email-and-password pairs straight into automated credential-stuffing bots targeting Gmail, Amazon, Fidelity, and US banks within hours. Ensuring every single login gets its own completely unrelated password generated inside your browser eliminates chain-reaction account takeovers.',
        ],
      },
      {
        heading: 'When to Pick Random Strings vs. Multi-Word Passphrases',
        body: [
          'Practically, you only need to memorize a tiny handful of passwords in life. For everyday websites, email providers, shopping portals, and banks saved inside a reputable password manager (such as 1Password, Bitwarden, or Apple/Google Passwords), generate unique 16-to-20-character random strings per account so a single site breach can never compromise another login.',
          'For master password-manager vaults, full-disk laptop encryption, or Wi-Fi keys you must actually type on phones or TVs, switch ClearKit to Passphrase mode to combine independent dictionary words separated by hyphens (for example, `harbor-velvet-compass-timber-48`). Five truly random common words from a multi-thousand-word list feel effortless to type accurately while resisting guessing attacks remarkably well—especially when backed by app-based or hardware Multi-Factor Authentication (MFA).',
        ],
      },
      {
        heading: 'Quick Checklist Before Saving Any New Credential',
        body: [
          'Before locking a new account password in place, verify three fast habits: (1) Aim for 16+ characters on financial, email, and domain registrar logins; (2) Avoid personal names, ZIP codes, pet names, or calendar years even in longer phrases; (3) Enable authenticator-app or security-key MFA (preferring app codes or FIDO2 passkeys over SMS text codes wherever available).',
          'Finally, keep recovery hygiene just as strong as your password: generate long random answers (stored securely inside your password manager vault, not factual trivia anyone can look up on LinkedIn) whenever legacy banks still ask forced "security questions" such as your mother’s maiden name or childhood street.',
        ],
      },
      {
        heading: 'Auditing High-Value Accounts First for Maximum Risk Reduction',
        body: [
          'You do not have to overhaul 200 old shopping logins in one stressful evening. Start by replacing reused passwords on your top five "keys to the kingdom" accounts: (1) primary email inbox (which resets almost every other login), (2) primary bank and brokerage accounts, (3) mobile phone carrier PIN/login (to block SIM-swap attacks), (4) Apple ID or Google Account, and (5) domain registrar or tax-filing portals.',
          'Once those five high-impact accounts run on unique 16-to-20-character passwords backed by authenticator-app or hardware MFA, work through older retail and social accounts gradually whenever you sign back in. Pairing ClearKit’s local generator with an encrypted password manager turns good security habits into effortless one-click autofill.',
        ],
      },
    ],
  },
  {
    slug: 'percentage-change-markup-vs-margin-guide',
    title: 'Percentage Change vs. Percentage Difference vs. Retail Margin Explained',
    categoryLabel: 'Everyday Math',
    readTime: '7 min read',
    publishedDate: 'December 2026',
    seoTitle: 'Percentage Change vs. Markup vs. Margin – Clear US Math Guide | ClearKit',
    seoDescription:
      'Stop confusing percentage increase, percentage decrease, markup, and gross profit margin with worked USD examples and step-by-step formulas.',
    summary:
      'Why a 20% gain followed by a 20% drop leaves you at 96%—plus clear US retail examples separating markup from gross profit margin.',
    relatedToolSlug: 'percentage-calculator',
    relatedToolName: 'Percentage Calculator',
    sections: [
      {
        heading: 'Three Percentage Questions That Solve 95% of Daily Tasks',
        body: [
          'Whether verifying a store discount tag, grading an exam, tracking website conversion gains, or reviewing quarterly revenue in a US small business, almost every real-world percentage calculation comes down to three distinct operations:',
          '1. Finding X% of a Base Value: `(Percentage ÷ 100) × Base`. Example: 20% off a $250 jacket saves `0.20 × $250 = $50`, leaving a sale price of `$200`.',
          '2. Part-to-Whole Share: `(Part ÷ Whole) × 100`. Example: scoring 45 points on a 60-point quiz equals `(45 ÷ 60) × 100 = 75%`.',
          '3. Directional Percentage Change: `((New − Old) ÷ |Old|) × 100`. Keeping the three equations clearly separated eliminates the most common spreadsheet bug of all: dividing by the new ending number instead of the older starting baseline.',
        ],
      },
      {
        heading: 'Why Percentage Increases and Decreases Aren’t Reversible',
        body: [
          'One of the trickiest illusions in personal finance and retail pricing happens when a price rises 20% and later drops 20%. Intuitively, many people assume +20% and −20% cancel back out to zero. Test it on $100: adding 20% pushes $100 up to $120. Subtracting 20% from $120 takes away `0.20 × $120 = $24`, leaving you at $96—a net −4% loss!',
          'The reverse asymmetry hits stock and crypto investors even harder. If a $100 investment drops 50% down to $50, recovering back to $100 requires gaining $50 on a $50 base—which is a **+100% gain**, not a +50% gain. A −75% drop requires a +300% rebound just to break even. Because every subsequent percentage applies to the current balance rather than the original starting point, protecting downside capital matters mathematically more than chasing equal percentage swings.',
        ],
      },
      {
        heading: 'Percentage Change vs. Symmetric Percentage Difference',
        body: [
          'Pay close attention to direction when writing reports. When measuring movement across time—like Q1 revenue of $120,000 rising to Q2 revenue of $150,000—order matters strictly, so you use Percentage Change: `($150,000 − $120,000) ÷ $120,000 = +25.0%`. Notice that going backward from $150,000 down to $120,000 is a `−20.0%` decline, not `−25.0%`.',
          'By contrast, when comparing two neutral independent numbers where neither is the "before" state—such as Vendor A quoting $120 and Vendor B quoting $150—analysts use Percentage Difference, dividing the `$30` spread by their `$135` midpoint average (`30 ÷ 135 = 22.22%`).',
        ],
      },
      {
        heading: 'Stacking Store Discounts Correctly (20% Off + Extra 15%)',
        body: [
          'US department stores and online promo codes routinely advertise stacked discounts such as "20% off sitewide plus an extra 15% in cart." Shoppers often expect `20% + 15% = 35% off`—and feel confused at checkout when the discount reads 32%. Retailers apply sequential discounts multiplicatively on the reduced price, not additively: on a $100 item, 20% off brings the subtotal to `$80`, and the extra 15% comes off `$80` (`$80 × 0.85 = $68`), producing a true net savings of **32%**, never 35%.',
        ],
      },
      {
        heading: 'US Retail Trap: Confusing Markup % With Gross Profit Margin %',
        body: [
          'Entrepreneurs and e-commerce sellers frequently lose money by mixing up cost markup with gross profit margin. Suppose a wholesale mug costs $60 per case and you retail it for $100 ($40 gross profit). Markup measures profit against **Cost**: `$40 ÷ $60 = 66.7% markup`. Gross Margin measures profit against **Selling Price**: `$40 ÷ $100 = 40.0% gross margin`.',
          'If a merchant wants a 40% profit margin to cover ad spend and marketplace fees, multiplying `$60 × 1.40 = $84` produces only `$24` profit—a **28.6% margin**, falling over 11 margin points short. To price cleanly for a target Margin %, divide Cost by `(1 − Target Margin)`: `$60 ÷ (1 − 0.40) = $100`. Verify any percentage, discount, or margin ratio instantly using ClearKit’s Percentage Calculator.',
        ],
      },
      {
        heading: 'Avoiding Percentage Points vs. Percent Change Confusion',
        body: [
          'Finally, keep "percentage points" separate from "percent change" when reading mortgage or tax news. If a mortgage rate rises from 5.0% to 6.0%, it rose by **1.0 percentage point**—yet in relative terms (`(6 − 5) ÷ 5`), the borrowing rate jumped **20%**. Keeping that wording exact avoids misreading financial headlines or business KPI decks.',
        ],
      },
      {
        heading: 'Reverse-Calculating Original Price Before a Store Discount',
        body: [
          'Another everyday reverse-percentage trap shows up on clearance racks: suppose a jacket sells for `$140` after a `30% off` markdown, and you want to verify the original full ticket price. Just like reverse sales tax, adding `30%` onto `$140` gives the wrong answer (`$140 × 1.30 = $182`). Because `70%` of the original tag equals `$140`, divide by `(1 − 0.30)`: `$140 ÷ 0.70 = $200` original ticket price (`$200 − 30% = $140`). Keeping reverse division handy catches sticker errors fast.',
          'The same reverse-ratio mindset helps when reviewing commission splits, restaurant delivery markups, and freelance retainer discounts so percentages always scale cleanly back to the original invoice base.',
        ],
      },
    ],
  },
  {
    slug: 'qr-codes-error-correction-wifi-vcard-guide',
    title: 'How QR Codes Work: Error Correction Levels, Wi-Fi Strings & Print Sizing',
    categoryLabel: 'Digital Utilities',
    readTime: '7 min read',
    publishedDate: 'December 2026',
    seoTitle: 'How QR Codes Work – Error Correction L/M/Q/H, Wi-Fi & Print Guide | ClearKit',
    seoDescription:
      'Learn how QR Reed-Solomon error correction (7% to 30%), SVG vector exports, contrast ratios, and the WIFI: URI format work for reliable phone scanning.',
    summary:
      'Choose the right error correction level, foreground contrast, and print-ready SVG export size so phones scan your links and guest Wi-Fi codes immediately.',
    relatedToolSlug: 'qr-code-generator',
    relatedToolName: 'QR Code Generator',
    sections: [
      {
        heading: 'Static QR Codes vs. Expiring Paid QR Redirects',
        body: [
          'Before printing 500 flyers, restaurant menus, or product packaging stickers, check what kind of QR code you are generating. Many commercial "free" QR generators sneakily encode their own paid tracking shortlink (for example, `qr.vendor.com/xyz123`) instead of your real destination website. Two weeks later, once the trial window expires, your printed QR codes suddenly stop opening and greet customers with a paywall.',
          'A direct static QR code works completely differently: your exact destination URL, guest Wi-Fi string, or plain contact text is encoded directly into the two-dimensional black-and-white grid under the open ISO/IEC 18004 specification. Because no middleman redirect server sits in the path, static QR codes created with ClearKit’s QR Code Generator never expire, never collect third-party scan analytics on your visitors, and continue opening seamlessly as long as your destination link remains live.',
        ],
      },
      {
        heading: 'Choosing Between L, M, Q, and H Error Correction',
        body: [
          'Inside every standard QR matrix sits built-in Reed-Solomon mathematical error correction—the same resilient coding principle used in spacecraft transmissions and CDs—allowing iPhone and Android cameras to reconstruct exact data even if dust, creases, or stickers cover part of the graphic:',
          '• Level L (~7% data recovery): Uses the fewest, largest squares. Ideal when encoding lengthy UTM URLs onto cramped business cards where print space is tight.',
          '• Level M (~15% data recovery): The balanced everyday default for flyers, slide decks, email signatures, and indoor restaurant table tents.',
          '• Level Q (~25% data recovery) & Level H (~30% data recovery): Adds extra redundancy built for outdoor signs, shipping boxes, laminated badges, or codes exposed to smudges and curved surfaces.',
        ],
      },
      {
        heading: 'How One-Tap Wi-Fi QR Payloads Work',
        body: [
          'Both Apple iPhone Camera and Android built-in scanners natively recognize the structured `WIFI:T:WPA;S:NetworkName;P:Password;;` URI format (`WPA` for modern WPA2/WPA3 routers, `WEP` for legacy routers, or `nopass` for open guest networks). Printing a framed Wi-Fi QR card in a short-term Airbnb rental, café, waiting room, or home guest bedroom saves visitors from hunting behind routers and mistyping 20-character passwords.',
          'Keep special punctuation escaping in mind if your Wi-Fi SSID or password includes semicolons `;`, colons `:`, or backslashes `\\`—ClearKit handles payload formatting automatically inside browser JavaScript, keeping your private Wi-Fi SSID and network password strictly on your own computer with zero server uploads.',
        ],
      },
      {
        heading: 'Why Shorter URLs Create Cleaner, Faster-Scanning QR Grids',
        body: [
          'Notice how a short link like `https://clearkit.janztales.online/tools/tip-calculator` generates a bold, spacious QR grid with large black squares, whereas stuffing a 220-character marketing link full of tracking parameters creates a dense mosaic of tiny dots. Denser QR grids require closer camera focus, steadier hands, and larger paper print sizes. Whenever printing physical signs or flyers, keep query parameters trimmed cleanly to the essential landing URL so cameras lock on in under half a second even in dim indoor lighting.',
        ],
      },
      {
        heading: 'Print Contrast, Quiet Zones & Vector SVG Best Practices',
        body: [
          'Almost every failed real-world QR scan traces back to three avoidable design mistakes. First, maintain high luminance contrast: crisp dark ink (`#0F172A` or `#000000`) on a bright white paper card always beats pastel gradients or light colors inverted onto dark backgrounds in dim restaurant lighting. Second, protect the "quiet zone"—an empty white margin at least four module widths wide surrounding all four sides of the square so phone cameras can detect the corner alignment squares cleanly.',
          'Third, match physical print size to scanning distance: keep printed codes at least 0.8 inches (2 cm) square for hand-held menus or business cards, and scale up roughly 1 inch of code width per 10 inches of scanning distance for wall posters. Whenever sending layouts to a print shop, Canva, or Adobe Illustrator, click Download SVG for lossless vector precision rather than stretching a raster PNG—and always test-scan a proof print with two different phones before ordering a large print run.',
        ],
      },
      {
        heading: 'Safety Checklist: Inspecting Links & Protecting Physical Signs',
        body: [
          'Whenever printing QR cards for public counters, parking meters, or cafe tables, periodically inspect physical stickers to confirm nobody pasted a malicious lookalike QR sticker over your menu code—a real-world scam called "quishing." Adding a subtle printed human-readable domain hint directly beneath your square (such as `clearkit.janztales.online`) builds immediate trust so customers confirm iOS or Android previews match your real brand before tapping through.',
          'For printable classroom handouts, wedding RSVPs, restaurant table tents, and local neighborhood service flyers, pair that printed short URL directly beside the graphic so visitors whose phone cameras sit out of reach or have low battery can still type the link cleanly in seconds. Testing both iPhone Camera and an Android device from arm’s length under normal indoor lighting guarantees reliable first-try scans before distributing printed materials.',
        ],
      },
    ],
  },
];
