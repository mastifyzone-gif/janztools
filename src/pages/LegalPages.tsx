import { useState } from 'react';
import { Check, ChevronRight, Copy, Mail } from 'lucide-react';
import { TOOLS_CATALOG } from '../data/seoRoutes';
import { Link } from '../utils/router';

const CONTACT_EMAIL = 'contact.janzmedia@gmail.com';
const PUBLISHER_NAME = 'Janz Media';
const LAST_UPDATED = 'December 13, 2026';

function LegalShell({
  breadcrumb,
  title,
  subtitle,
  children,
}: {
  breadcrumb: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <article className="pt-6 sm:pt-10 max-w-3xl space-y-8">
      <header className="space-y-3 border-b border-slate-200 pb-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500">
          <Link href="/" className="hover:text-slate-900 hover:underline">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <span className="text-slate-900 font-medium">{breadcrumb}</span>
        </nav>
        <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
          {title}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{subtitle}</p>
      </header>
      <div className="space-y-6 text-sm sm:text-[15px] text-slate-700 leading-relaxed">{children}</div>
    </article>
  );
}

export function AboutPage() {
  const toolCount = TOOLS_CATALOG.length;

  return (
    <LegalShell
      breadcrumb="About ClearKit"
      title="About ClearKit"
      subtitle={`Published by ${PUBLISHER_NAME} · Fast, browser-based daily utilities calibrated for United States standards.`}
    >
      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">What ClearKit Does</h2>
        <p>
          ClearKit is a free web utility directory published by{' '}
          <strong className="font-semibold text-slate-900">{PUBLISHER_NAME}</strong>. Our catalog brings{' '}
          <strong className="font-semibold text-slate-900">{toolCount} free browser-based tools</strong>{' '}
          into clean, single-purpose pages covering US personal finance, PDF assembly, image conversion, unit and time-zone conversions, writing utilities, health screening math, academic GPAs, and developer encoding tools.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">Calibrated for United States Standards</h2>
        <p>
          Rather than relying on generic international defaults, ClearKit calculators are tailored to US conventions: USD currency precision, 15-year and 30-year fixed mortgage amortization with PMI and property taxes, 2,080-hour annual salary schedules, 26 bi-weekly vs. 24 semi-monthly paycheck math, US Customary liquid volumes (fl oz, cups, pints, quarts, gallons), CDC adult BMI thresholds, the US 4.0 unweighted GPA scale, and automatic Daylight Saving Time across Eastern, Central, Mountain, Arizona, Pacific, Alaska, and Hawaii zones.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">100% Client-Side Computation</h2>
        <p>
          Every calculator, PDF merger, image resizer, QR code generator, text analyzer, and Web Crypto password utility executes locally inside your web browser. Your numbers, documents, and images are never uploaded to a remote processing server, and no account or sign-up is required.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">Publisher &amp; Editorial Contact</h2>
        <p>
          ClearKit is operated and maintained by <strong className="font-semibold text-slate-900">{PUBLISHER_NAME}</strong>. If you spot a formula edge case, want to suggest an additional US calculator, or have a general inquiry, email us at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-blue-700 hover:underline">
            {CONTACT_EMAIL}
          </a>{' '}
          or visit our{' '}
          <Link href="/contact" className="font-medium text-blue-700 hover:underline">
            Contact page
          </Link>
          .
        </p>
      </section>
    </LegalShell>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalShell
      breadcrumb="Privacy Policy"
      title="Privacy Policy"
      subtitle={`Last updated: ${LAST_UPDATED} · Published by ${PUBLISHER_NAME}`}
    >
      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">1. Browser-Only Tool Execution &amp; Zero File Uploads</h2>
        <p>
          All {TOOLS_CATALOG.length} tools on ClearKit run directly inside your browser using client-side JavaScript and standard Web APIs. Dollar amounts, tax inputs, passwords, JSON snippets, PDF documents, and images processed on ClearKit are never uploaded to, collected by, or stored on {PUBLISHER_NAME} servers.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">2. Self-Hosted Web Fonts</h2>
        <p>
          ClearKit self-hosts its typography files (<code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">Plus Jakarta Sans</code>, <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">Public Sans</code>, and <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">JetBrains Mono</code>) directly from our site assets rather than loading stylesheets from external Google Fonts servers. Your browser does not transmit font requests to Google Fonts when loading ClearKit pages.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">3. Browser localStorage &amp; Essential Preferences</h2>
        <p>
          ClearKit uses your browser&apos;s <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">localStorage</code> strictly for on-device convenience:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
          <li>
            <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">clearkit_recent_tools</code>: remembers up to 6 recently opened tools locally on your device.
          </li>
          <li>
            <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">clearkit_consent</code>: stores your privacy and cookie banner preference (&ldquo;Accept&rdquo; or &ldquo;Essential Only&rdquo;).
          </li>
        </ul>
        <p>
          No tracking scripts, behavioral profiles, or advertising tags are loaded prior to your consent. You can clear <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">localStorage</code> at any time in your browser settings.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">4. Future Advertising &amp; Google AdSense Cookies</h2>
        <p>
          To keep every calculator free without paywalls, {PUBLISHER_NAME} may display advertisements through Google AdSense or partner ad networks in the future. If enabled, third-party vendors, including Google, may use cookies or device identifiers to serve ads based on a user&apos;s prior visits to ClearKit or other websites.
        </p>
        <p>
          Google&apos;s use of advertising cookies enables it and its partners to serve ads to visitors based on their browsing activity. Visitors may opt out of personalized advertising by visiting{' '}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-700 hover:underline"
          >
            Google Ads Settings
          </a>{' '}
          or by visiting{' '}
          <a
            href="https://www.aboutads.info/choices/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-700 hover:underline"
          >
            aboutads.info
          </a>
          . No advertising cookies are placed before you make a consent selection when consent controls are active.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">5. US State Privacy Rights (CCPA / CPRA) &amp; Contact</h2>
        <p>
          California and other United States residents have the right to request disclosure or deletion of personal data held by a service. Because ClearKit operates without user accounts and processes calculator data locally in your browser, {PUBLISHER_NAME} does not maintain databases of your calculator inputs or uploaded files. For privacy questions, contact{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-blue-700 hover:underline">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>
    </LegalShell>
  );
}

export function TermsPage() {
  return (
    <LegalShell
      breadcrumb="Terms of Service"
      title="Terms of Service"
      subtitle={`Last updated: ${LAST_UPDATED} · Published by ${PUBLISHER_NAME}`}
    >
      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">1. Acceptance &amp; Informational Purpose</h2>
        <p>
          By accessing ClearKit (operated by {PUBLISHER_NAME}), you agree to these Terms of Service. All {TOOLS_CATALOG.length} tools and accompanying guides are provided free of charge for general informational, educational, and planning purposes only.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">2. Estimates Only — Not Professional Advice</h2>
        <p>
          Outputs from financial, tax, mortgage, retirement, salary, health, and GPA calculators are mathematical estimates based strictly on the inputs you enter. They do not constitute financial, tax, legal, medical, or investment advice. Please review our full{' '}
          <Link href="/disclaimer" className="font-medium text-blue-700 hover:underline">
            Disclaimer
          </Link>{' '}
          before making financial, lending, or health decisions.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">3. Client-Side Operation &amp; Browser Data</h2>
        <p>
          Tools execute locally inside your browser without uploading your files or calculations to external servers. ClearKit uses browser <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">localStorage</code> for recent tools and consent state, and may display future advertising supported by cookies as described in our{' '}
          <Link href="/privacy-policy" className="font-medium text-blue-700 hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">4. Acceptable Use &amp; Limitation of Liability</h2>
        <p>
          ClearKit is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; without warranties of completeness or fitness for a specific legal or accounting filing. {PUBLISHER_NAME} is not liable for decisions, losses, or damages arising from reliance on automated browser estimates. You may not scrape, mirror, or abuse automated traffic to disrupt normal site availability.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">5. Contact</h2>
        <p>
          Questions regarding these Terms may be directed to {PUBLISHER_NAME} at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-blue-700 hover:underline">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>
    </LegalShell>
  );
}

export function DisclaimerPage() {
  return (
    <LegalShell
      breadcrumb="Disclaimer"
      title="Disclaimer"
      subtitle={`Last updated: ${LAST_UPDATED} · Important notice regarding ClearKit calculators, health tools, and US guides.`}
    >
      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">1. Mathematical Estimates Only</h2>
        <p>
          Every calculator, converter, and educational article published on ClearKit by{' '}
          <strong className="font-semibold text-slate-900">{PUBLISHER_NAME}</strong> provides mathematical approximations for general planning and informational purposes only. Results depend entirely on the assumptions and inputs you select and may not reflect lender underwriting rules, local municipal fees, tax bracket phaseouts, or institutional grading policies.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">2. Not Financial, Tax, Legal, or Investment Advice</h2>
        <p>
          Nothing on ClearKit constitutes personalized financial advice, tax preparation advice, legal counsel, or an offer or recommendation to buy, sell, or hold any security, mortgage, auto loan, or retirement plan. Always consult a licensed Certified Public Accountant (CPA), Certified Financial Planner (CFP), mortgage loan officer, or qualified attorney before making financial commitments or tax filings.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">3. Not Medical or Clinical Health Advice</h2>
        <p>
          Health and fitness utilities—including the BMI Calculator, Calorie TDEE Calculator, Macro Calculator, Body Fat Calculator, Pregnancy Due Date Calculator, and Water Intake Calculator—implement general public-health formulas (such as CDC adult BMI brackets and Mifflin-St Jeor equations). These tools cannot evaluate muscle mass, clinical risk, pregnancy complications, or individual medical conditions. Consult a physician or registered dietitian for medical advice.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">4. Educational &amp; Academic Policies</h2>
        <p>
          The US GPA Calculator uses a standard unweighted 4.0 grade-point mapping. Individual high schools, colleges, and scholarship boards may apply different +/- rounding, Honors/AP/IB weights, or repeat-course policies. Confirm official transcripts with your registrar.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">5. Verification &amp; Corrections</h2>
        <p>
          If you discover a calculation issue or outdated public limit (such as annual IRS retirement contribution thresholds), please email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-blue-700 hover:underline">
            {CONTACT_EMAIL}
          </a>{' '}
          so {PUBLISHER_NAME} can review and update the page.
        </p>
      </section>
    </LegalShell>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('Suggest a New Tool');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `[ClearKit] ${topic}`
  )}&body=${encodeURIComponent(
    `Name: ${name || '(Not provided)'}\nTopic: ${topic}\n\n${message || 'Hello Janz Media team,'}`
  )}`;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <LegalShell
      breadcrumb="Contact Us"
      title="Contact ClearKit"
      subtitle={`ClearKit is published by ${PUBLISHER_NAME}. Reach us directly by email for formula corrections, tool suggestions, or advertising inquiries.`}
    >
      <div className="p-5 sm:p-6 rounded-2xl border border-slate-200 bg-white space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-semibold text-slate-900">Direct Email Support</h2>
          <p className="text-sm text-slate-600">
            Because ClearKit is a static browser-first site with zero backend tracking, email goes straight to our editorial inbox without third-party form intermediaries.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-slate-200 bg-slate-50">
          <div className="flex items-center gap-3 min-w-0">
            <Mail className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <div className="text-xs text-slate-500">Publisher Inbox ({PUBLISHER_NAME})</div>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-sm sm:text-base font-mono font-semibold text-blue-700 hover:underline break-all"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
            <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6 rounded-2xl border border-slate-200 bg-white space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-semibold text-slate-900">Compose an Email Draft</h2>
          <p className="text-xs text-slate-500">
            Fill out the fields below and click &ldquo;Open in Email App&rdquo; to launch a pre-addressed message in your mail client.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="c-name" className="block text-xs font-medium text-slate-700 mb-1.5">
              Your Name
            </label>
            <input
              id="c-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Morgan"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
          <div>
            <label htmlFor="c-topic" className="block text-xs font-medium text-slate-700 mb-1.5">
              Topic
            </label>
            <select
              id="c-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white"
            >
              <option>Suggest a New Tool</option>
              <option>Report a Formula Issue</option>
              <option>Advertising / Sponsorship</option>
              <option>Privacy or Legal Inquiry</option>
              <option>General Feedback</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="c-msg" className="block text-xs font-medium text-slate-700 mb-1.5">
            Message
          </label>
          <textarea
            id="c-msg"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share the tool URL, bug details, or question..."
            className="w-full p-3.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors min-h-[42px]"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Open in Email App</span>
          </a>
          <span className="text-xs text-slate-500">
            Sends to <strong className="font-mono text-slate-700">{CONTACT_EMAIL}</strong>
          </span>
        </div>
      </div>
    </LegalShell>
  );
}
