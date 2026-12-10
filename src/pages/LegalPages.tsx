import { useState, type FormEvent } from 'react';
import { Check, ChevronRight } from 'lucide-react';
import { Link } from '../utils/router';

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
  return (
    <LegalShell
      breadcrumb="About ClearKit"
      title="About ClearKit"
      subtitle="Fast, accurate, privacy-first daily tools calibrated for US financial, measurement, and educational standards."
    >
      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">Why We Built ClearKit</h2>
        <p>
          Everyday online calculators should load in milliseconds without forcing you through intrusive pop-ups, account walls, or cluttered layouts. ClearKit brings 24 essential utilities onto clean, dedicated pages so every tool is easy to bookmark, share, and use on both desktop and mobile devices.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">Calibrated for United States Standards</h2>
        <p>
          Unlike generic global converters, ClearKit defaults to US conventions: USD currency formatting, 15- and 30-year fixed mortgage amortization with PMI and property taxes, 2,080-hour annual salary schedules, US Customary liquid volumes (cups, pints, quarts, gallons), CDC adult BMI categories, the US 4.0 GPA scale, and automatic Daylight Saving Time across Eastern, Central, Mountain, Pacific, Alaska, and Hawaii time zones.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">100% Client-Side Computation</h2>
        <p>
          Every calculator, text analyzer, image compressor, QR generator, and Web Crypto password utility executes directly inside your browser. Your financial figures, documents, and images are never transmitted to an external server.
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
      subtitle="Effective Date: December 2026 · ClearKit operates on a privacy-by-design, client-side architecture."
    >
      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">1. Tool Inputs &amp; Uploaded Files</h2>
        <p>
          Inputs entered into ClearKit calculators—including salaries, mortgage estimates, passwords, JSON payloads, text diffs, and images compressed in the Image Compressor—are processed locally in your browser memory. We do not collect, store, or transmit your tool inputs to our servers.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">2. Local Browser Storage</h2>
        <p>
          ClearKit uses your browser&apos;s <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">localStorage</code> solely to remember up to 6 recently visited tools on your device for quick navigation. You can clear this anytime through your browser settings.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">3. Advertising &amp; Third-Party Cookies</h2>
        <p>
          To keep all tools free, ClearKit may partner with third-party advertising networks (such as Google AdSense) and affiliate partners. Third-party vendors may use cookies to serve ads based on prior visits. Users may opt out of personalized advertising by visiting Google Ads Settings or{' '}
          <span className="font-medium text-slate-900">aboutads.info</span>.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">4. US State Privacy Rights (CCPA / CPRA)</h2>
        <p>
          California and US residents have the right to know what personal information is collected and to request deletion. Because ClearKit does not require accounts or collect personal tool inputs, we retain no personal profiles on our servers.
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
      subtitle="Please review these terms and informational disclaimers before relying on calculator outputs."
    >
      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">1. Informational Use Only</h2>
        <p>
          All calculators and utilities on ClearKit are provided free of charge for informational and educational purposes. Mortgage, auto loan, sales tax, salary, and compound interest outputs are mathematical estimates and do not constitute licensed financial, tax, or legal advice.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">2. Health &amp; Educational Disclaimer</h2>
        <p>
          The BMI Calculator reflects general CDC screening formulas for adults and is not a substitute for professional medical evaluation. GPA calculations reflect standard US 4.0 unweighted scales; individual schools may apply custom honors or AP weighting rules.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-lg font-semibold text-slate-900">3. No Warranty</h2>
        <p>
          ClearKit is provided &ldquo;as is&rdquo; without warranties of any kind. Always verify critical figures with a qualified lender, CPA, or official institution before signing financial commitments.
        </p>
      </section>
    </LegalShell>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Suggest a New Tool');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<{ id: string; emailed: boolean } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim() || message.trim().length < 5) {
      setError('Please enter your name, a valid email address, and a short message.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, topic, message }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || 'Could not submit your inquiry. Please try again.');
      } else {
        setSubmitted({ id: data.id, emailed: Boolean(data.emailed) });
      }
    } catch {
      setError('Network error while sending your message. Please use the direct email link below.');
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:mastifyzone@gmail.com?subject=${encodeURIComponent(
    `[ClearKit] ${topic}`
  )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

  return (
    <LegalShell
      breadcrumb="Contact Us"
      title="Contact ClearKit"
      subtitle="Found a formula edge case, want to request a new US calculator, or have a partnership inquiry?"
    >
      {submitted ? (
        <div className="p-6 rounded-2xl border border-emerald-200 bg-emerald-50 space-y-3">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800">
            <Check className="w-4 h-4" aria-hidden="true" />
            <span>Inquiry Saved (Ref #{submitted.id})</span>
          </div>
          <p className="text-sm text-emerald-900">
            Thank you, {name}. Your {topic.toLowerCase()} inquiry has been recorded{submitted.emailed ? ' and forwarded to our inbox' : ''}.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSubmitted(null);
                setName('');
                setEmail('');
                setMessage('');
              }}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-white border border-emerald-200 text-emerald-800 hover:bg-emerald-100"
            >
              Send Another Message
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="p-5 sm:p-6 rounded-2xl border border-slate-200 bg-white space-y-4"
        >
          {error && (
            <div className="p-3 rounded-lg border border-rose-200 bg-rose-50 text-xs text-rose-800">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="c-name" className="block text-xs font-medium text-slate-700 mb-1.5">
                Your Name
              </label>
              <input
                id="c-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label htmlFor="c-email" className="block text-xs font-medium text-slate-700 mb-1.5">
                Email Address
              </label>
              <input
                id="c-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@example.com"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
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
              <option>General Feedback</option>
            </select>
          </div>

          <div>
            <label htmlFor="c-msg" className="block text-xs font-medium text-slate-700 mb-1.5">
              Message
            </label>
            <textarea
              id="c-msg"
              rows={5}
              required
              minLength={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us which tool or feature you'd like to see..."
              className="w-full p-3.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-50 transition-colors min-h-[42px]"
            >
              {submitting ? 'Sending...' : 'Submit Inquiry'}
            </button>
            <a
              href={mailtoHref}
              className="text-xs font-medium text-slate-600 hover:text-blue-700 hover:underline"
            >
              Or email mastifyzone@gmail.com directly
            </a>
          </div>
        </form>
      )}
    </LegalShell>
  );
}

