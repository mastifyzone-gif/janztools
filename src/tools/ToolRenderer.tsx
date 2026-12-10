import { lazy, Suspense } from 'react';

const MortgageCalculator = lazy(() =>
  import('./FinanceTools').then((m) => ({ default: m.MortgageCalculator }))
);
const SalaryHourlyCalculator = lazy(() =>
  import('./FinanceTools').then((m) => ({ default: m.SalaryHourlyCalculator }))
);
const AutoLoanCalculator = lazy(() =>
  import('./FinanceTools').then((m) => ({ default: m.AutoLoanCalculator }))
);
const SalesTaxCalculator = lazy(() =>
  import('./FinanceTools').then((m) => ({ default: m.SalesTaxCalculator }))
);
const TipCalculator = lazy(() =>
  import('./FinanceTools').then((m) => ({ default: m.TipCalculator }))
);
const CompoundInterestCalculator = lazy(() =>
  import('./FinanceTools').then((m) => ({ default: m.CompoundInterestCalculator }))
);
const PercentageCalculator = lazy(() =>
  import('./FinanceTools').then((m) => ({ default: m.PercentageCalculator }))
);

const WordCounter = lazy(() =>
  import('./TextTools').then((m) => ({ default: m.WordCounter }))
);
const CaseConverter = lazy(() =>
  import('./TextTools').then((m) => ({ default: m.CaseConverter }))
);
const DiffChecker = lazy(() =>
  import('./TextTools').then((m) => ({ default: m.DiffChecker }))
);
const LoremIpsumGenerator = lazy(() =>
  import('./TextTools').then((m) => ({ default: m.LoremIpsumGenerator }))
);

const UnitConverter = lazy(() =>
  import('./ConverterTools').then((m) => ({ default: m.UnitConverter }))
);
const DateDifferenceCalculator = lazy(() =>
  import('./ConverterTools').then((m) => ({ default: m.DateDifferenceCalculator }))
);
const AgeCalculator = lazy(() =>
  import('./ConverterTools').then((m) => ({ default: m.AgeCalculator }))
);
const TimeZoneConverter = lazy(() =>
  import('./ConverterTools').then((m) => ({ default: m.TimeZoneConverter }))
);

const GpaCalculator = lazy(() =>
  import('./EverydayTools').then((m) => ({ default: m.GpaCalculator }))
);
const BmiCalculator = lazy(() =>
  import('./EverydayTools').then((m) => ({ default: m.BmiCalculator }))
);
const QrCodeGenerator = lazy(() =>
  import('./EverydayTools').then((m) => ({ default: m.QrCodeGenerator }))
);
const ImageCompressor = lazy(() =>
  import('./EverydayTools').then((m) => ({ default: m.ImageCompressor }))
);

const PasswordGenerator = lazy(() =>
  import('./DeveloperTools').then((m) => ({ default: m.PasswordGenerator }))
);
const JsonFormatter = lazy(() =>
  import('./DeveloperTools').then((m) => ({ default: m.JsonFormatter }))
);
const Base64Tool = lazy(() =>
  import('./DeveloperTools').then((m) => ({ default: m.Base64Tool }))
);
const UrlEncoderTool = lazy(() =>
  import('./DeveloperTools').then((m) => ({ default: m.UrlEncoderTool }))
);
const UuidHashGenerator = lazy(() =>
  import('./DeveloperTools').then((m) => ({ default: m.UuidHashGenerator }))
);

function ToolSkeleton() {
  return (
    <div className="space-y-4 animate-pulse" aria-busy="true" aria-label="Loading tool">
      <div className="h-10 bg-slate-100 rounded-lg w-2/3" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="h-24 bg-slate-100 rounded-xl" />
        <div className="h-24 bg-slate-100 rounded-xl" />
        <div className="h-24 bg-slate-100 rounded-xl" />
      </div>
      <div className="h-44 bg-slate-100 rounded-xl" />
    </div>
  );
}

export function ToolRenderer({ slug }: { slug: string }) {
  const renderTool = () => {
    switch (slug) {
      case 'mortgage-calculator':
        return <MortgageCalculator />;
      case 'salary-to-hourly-calculator':
        return <SalaryHourlyCalculator />;
      case 'auto-loan-calculator':
        return <AutoLoanCalculator />;
      case 'sales-tax-calculator':
        return <SalesTaxCalculator />;
      case 'tip-calculator':
        return <TipCalculator />;
      case 'compound-interest-calculator':
        return <CompoundInterestCalculator />;
      case 'percentage-calculator':
        return <PercentageCalculator />;
      case 'word-counter':
        return <WordCounter />;
      case 'case-converter':
        return <CaseConverter />;
      case 'diff-checker':
        return <DiffChecker />;
      case 'lorem-ipsum-generator':
        return <LoremIpsumGenerator />;
      case 'unit-converter':
        return <UnitConverter />;
      case 'date-difference-calculator':
        return <DateDifferenceCalculator />;
      case 'age-calculator':
        return <AgeCalculator />;
      case 'time-zone-converter':
        return <TimeZoneConverter />;
      case 'gpa-calculator':
        return <GpaCalculator />;
      case 'bmi-calculator':
        return <BmiCalculator />;
      case 'qr-code-generator':
        return <QrCodeGenerator />;
      case 'image-compressor':
        return <ImageCompressor />;
      case 'password-generator':
        return <PasswordGenerator />;
      case 'json-formatter':
        return <JsonFormatter />;
      case 'base64-encoder-decoder':
        return <Base64Tool />;
      case 'url-encoder-decoder':
        return <UrlEncoderTool />;
      case 'uuid-generator':
        return <UuidHashGenerator />;
      default:
        return null;
    }
  };

  return <Suspense fallback={<ToolSkeleton />}>{renderTool()}</Suspense>;
}
