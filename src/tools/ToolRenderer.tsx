import { lazy, Suspense, useEffect, useState } from 'react';

const MortgageCalculator = lazy(() => import('./FinanceTools').then((m) => ({ default: m.MortgageCalculator })));
const SalaryHourlyCalculator = lazy(() => import('./FinanceTools').then((m) => ({ default: m.SalaryHourlyCalculator })));
const AutoLoanCalculator = lazy(() => import('./FinanceTools').then((m) => ({ default: m.AutoLoanCalculator })));
const SalesTaxCalculator = lazy(() => import('./FinanceTools').then((m) => ({ default: m.SalesTaxCalculator })));
const TipCalculator = lazy(() => import('./FinanceTools').then((m) => ({ default: m.TipCalculator })));
const CompoundInterestCalculator = lazy(() => import('./FinanceTools').then((m) => ({ default: m.CompoundInterestCalculator })));
const PercentageCalculator = lazy(() => import('./FinanceTools').then((m) => ({ default: m.PercentageCalculator })));

const Retirement401kCalculator = lazy(() => import('./FinanceToolsExtra').then((m) => ({ default: m.Retirement401kCalculator })));
const CreditCardPayoffCalculator = lazy(() => import('./FinanceToolsExtra').then((m) => ({ default: m.CreditCardPayoffCalculator })));
const StudentLoanCalculator = lazy(() => import('./FinanceToolsExtra').then((m) => ({ default: m.StudentLoanCalculator })));
const RentVsBuyCalculator = lazy(() => import('./FinanceToolsExtra').then((m) => ({ default: m.RentVsBuyCalculator })));
const FreelanceTaxCalculator = lazy(() => import('./FinanceToolsExtra').then((m) => ({ default: m.FreelanceTaxCalculator })));
const DiscountMarginCalculator = lazy(() => import('./FinanceToolsExtra').then((m) => ({ default: m.DiscountMarginCalculator })));
const InflationRoiCalculator = lazy(() => import('./FinanceToolsExtra').then((m) => ({ default: m.InflationRoiCalculator })));
const CdSavingsCalculator = lazy(() => import('./FinanceToolsExtra').then((m) => ({ default: m.CdSavingsCalculator })));
const FuelCostCalculator = lazy(() => import('./FinanceToolsExtra').then((m) => ({ default: m.FuelCostCalculator })));

const MergePdfTool = lazy(() => import('./PdfImageTools').then((m) => ({ default: m.MergePdfTool })));
const SplitPdfTool = lazy(() => import('./PdfImageTools').then((m) => ({ default: m.SplitPdfTool })));
const ImagesToPdfTool = lazy(() => import('./PdfImageTools').then((m) => ({ default: m.ImagesToPdfTool })));
const RotateDeletePdfTool = lazy(() => import('./PdfImageTools').then((m) => ({ default: m.RotateDeletePdfTool })));
const InvoiceGeneratorTool = lazy(() => import('./PdfImageTools').then((m) => ({ default: m.InvoiceGeneratorTool })));
const ImageFormatConverter = lazy(() => import('./PdfImageTools').then((m) => ({ default: m.ImageFormatConverter })));
const ImageCropResizer = lazy(() => import('./PdfImageTools').then((m) => ({ default: m.ImageCropResizer })));
const ColorPickerGradient = lazy(() => import('./PdfImageTools').then((m) => ({ default: m.ColorPickerGradient })));
const ContrastCheckerTool = lazy(() => import('./PdfImageTools').then((m) => ({ default: m.ContrastCheckerTool })));
const FaviconGeneratorTool = lazy(() => import('./PdfImageTools').then((m) => ({ default: m.FaviconGeneratorTool })));
const ImageWatermarkBlur = lazy(() => import('./PdfImageTools').then((m) => ({ default: m.ImageWatermarkBlur })));

const WordCounter = lazy(() => import('./TextTools').then((m) => ({ default: m.WordCounter })));
const CaseConverter = lazy(() => import('./TextTools').then((m) => ({ default: m.CaseConverter })));
const DiffChecker = lazy(() => import('./TextTools').then((m) => ({ default: m.DiffChecker })));
const LoremIpsumGenerator = lazy(() => import('./TextTools').then((m) => ({ default: m.LoremIpsumGenerator })));

const YouTubeThumbnailTitleTool = lazy(() => import('./TextCreatorTools').then((m) => ({ default: m.YouTubeThumbnailTitleTool })));
const SerpMetaPreviewTool = lazy(() => import('./TextCreatorTools').then((m) => ({ default: m.SerpMetaPreviewTool })));
const ReadabilityKeywordChecker = lazy(() => import('./TextCreatorTools').then((m) => ({ default: m.ReadabilityKeywordChecker })));
const UtmLinkBuilder = lazy(() => import('./TextCreatorTools').then((m) => ({ default: m.UtmLinkBuilder })));
const FancyTextGenerator = lazy(() => import('./TextCreatorTools').then((m) => ({ default: m.FancyTextGenerator })));
const RemoveDuplicatesSortTool = lazy(() => import('./TextCreatorTools').then((m) => ({ default: m.RemoveDuplicatesSortTool })));
const BulkFindReplaceTool = lazy(() => import('./TextCreatorTools').then((m) => ({ default: m.BulkFindReplaceTool })));
const CsvJsonConverter = lazy(() => import('./TextCreatorTools').then((m) => ({ default: m.CsvJsonConverter })));
const MarkdownHtmlEditor = lazy(() => import('./TextCreatorTools').then((m) => ({ default: m.MarkdownHtmlEditor })));
const TextToSpeechTool = lazy(() => import('./TextCreatorTools').then((m) => ({ default: m.TextToSpeechTool })));

const UnitConverter = lazy(() => import('./ConverterTools').then((m) => ({ default: m.UnitConverter })));
const DateDifferenceCalculator = lazy(() => import('./ConverterTools').then((m) => ({ default: m.DateDifferenceCalculator })));
const AgeCalculator = lazy(() => import('./ConverterTools').then((m) => ({ default: m.AgeCalculator })));
const TimeZoneConverter = lazy(() => import('./ConverterTools').then((m) => ({ default: m.TimeZoneConverter })));

const PomodoroTimerTool = lazy(() => import('./EverydayExtraTools').then((m) => ({ default: m.PomodoroTimerTool })));
const CountdownTimerTool = lazy(() => import('./EverydayExtraTools').then((m) => ({ default: m.CountdownTimerTool })));
const UnitPriceComparator = lazy(() => import('./EverydayExtraTools').then((m) => ({ default: m.UnitPriceComparator })));
const RandomPickerWheel = lazy(() => import('./EverydayExtraTools').then((m) => ({ default: m.RandomPickerWheel })));
const ElectricityCostCalculator = lazy(() => import('./EverydayExtraTools').then((m) => ({ default: m.ElectricityCostCalculator })));
const WifiQrGenerator = lazy(() => import('./EverydayExtraTools').then((m) => ({ default: m.WifiQrGenerator })));

const GpaCalculator = lazy(() => import('./EverydayTools').then((m) => ({ default: m.GpaCalculator })));
const BmiCalculator = lazy(() => import('./EverydayTools').then((m) => ({ default: m.BmiCalculator })));
const QrCodeGenerator = lazy(() => import('./EverydayTools').then((m) => ({ default: m.QrCodeGenerator })));
const ImageCompressor = lazy(() => import('./EverydayTools').then((m) => ({ default: m.ImageCompressor })));

const CalorieTdeeCalculator = lazy(() => import('./HealthStudyTools').then((m) => ({ default: m.CalorieTdeeCalculator })));
const MacroCalculator = lazy(() => import('./HealthStudyTools').then((m) => ({ default: m.MacroCalculator })));
const BodyFatCalculator = lazy(() => import('./HealthStudyTools').then((m) => ({ default: m.BodyFatCalculator })));
const PregnancyDueDateCalculator = lazy(() => import('./HealthStudyTools').then((m) => ({ default: m.PregnancyDueDateCalculator })));
const SleepCycleCalculator = lazy(() => import('./HealthStudyTools').then((m) => ({ default: m.SleepCycleCalculator })));
const WaterIntakeCalculator = lazy(() => import('./HealthStudyTools').then((m) => ({ default: m.WaterIntakeCalculator })));
const CitationGeneratorTool = lazy(() => import('./HealthStudyTools').then((m) => ({ default: m.CitationGeneratorTool })));
const FinalGradeCalculator = lazy(() => import('./HealthStudyTools').then((m) => ({ default: m.FinalGradeCalculator })));
const TypingSpeedTest = lazy(() => import('./HealthStudyTools').then((m) => ({ default: m.TypingSpeedTest })));
const ScientificStatisticsCalculator = lazy(() => import('./HealthStudyTools').then((m) => ({ default: m.ScientificStatisticsCalculator })));

const PasswordGenerator = lazy(() => import('./DeveloperTools').then((m) => ({ default: m.PasswordGenerator })));
const JsonFormatter = lazy(() => import('./DeveloperTools').then((m) => ({ default: m.JsonFormatter })));
const Base64Tool = lazy(() => import('./DeveloperTools').then((m) => ({ default: m.Base64Tool })));
const UrlEncoderTool = lazy(() => import('./DeveloperTools').then((m) => ({ default: m.UrlEncoderTool })));
const UuidHashGenerator = lazy(() => import('./DeveloperTools').then((m) => ({ default: m.UuidHashGenerator })));

const RegexTesterTool = lazy(() => import('./DeveloperExtraTools').then((m) => ({ default: m.RegexTesterTool })));
const JwtDecoderTool = lazy(() => import('./DeveloperExtraTools').then((m) => ({ default: m.JwtDecoderTool })));
const UnixTimestampConverter = lazy(() => import('./DeveloperExtraTools').then((m) => ({ default: m.UnixTimestampConverter })));
const CodeFormatterMinifier = lazy(() => import('./DeveloperExtraTools').then((m) => ({ default: m.CodeFormatterMinifier })));
const CronExpressionExplainer = lazy(() => import('./DeveloperExtraTools').then((m) => ({ default: m.CronExpressionExplainer })));
const SubnetCidrCalculator = lazy(() => import('./DeveloperExtraTools').then((m) => ({ default: m.SubnetCidrCalculator })));

const PdfPageNumbersWatermarkTool = lazy(() => import('./PdfSignatureMediaTools').then((m) => ({ default: m.PdfPageNumbersWatermarkTool })));
const DigitalSignaturePadTool = lazy(() => import('./PdfSignatureMediaTools').then((m) => ({ default: m.DigitalSignaturePadTool })));
const PhotoExifMetadataTool = lazy(() => import('./PdfSignatureMediaTools').then((m) => ({ default: m.PhotoExifMetadataTool })));
const WebcamMicSpeakerTester = lazy(() => import('./PdfSignatureMediaTools').then((m) => ({ default: m.WebcamMicSpeakerTester })));

const UsTimesheetOvertimeCalculator = lazy(() => import('./BusinessHomeTools').then((m) => ({ default: m.UsTimesheetOvertimeCalculator })));
const EcommerceProfitCalculator = lazy(() => import('./BusinessHomeTools').then((m) => ({ default: m.EcommerceProfitCalculator })));
const SalaryRaiseBonusCalculator = lazy(() => import('./BusinessHomeTools').then((m) => ({ default: m.SalaryRaiseBonusCalculator })));
const HomePaintFlooringCalculator = lazy(() => import('./BusinessHomeTools').then((m) => ({ default: m.HomePaintFlooringCalculator })));
const CookingRecipeScalerTool = lazy(() => import('./BusinessHomeTools').then((m) => ({ default: m.CookingRecipeScalerTool })));
const ShoeClothingSizeConverter = lazy(() => import('./BusinessHomeTools').then((m) => ({ default: m.ShoeClothingSizeConverter })));
const WorldMeetingPlannerTool = lazy(() => import('./BusinessHomeTools').then((m) => ({ default: m.WorldMeetingPlannerTool })));

const VoiceToTextNotepadTool = lazy(() => import('./ProductivityCreatorExtraTools').then((m) => ({ default: m.VoiceToTextNotepadTool })));
const ResumeAtsKeywordChecker = lazy(() => import('./ProductivityCreatorExtraTools').then((m) => ({ default: m.ResumeAtsKeywordChecker })));
const PromptTemplateBuilderTool = lazy(() => import('./ProductivityCreatorExtraTools').then((m) => ({ default: m.PromptTemplateBuilderTool })));
const FractionRomanConverterTool = lazy(() => import('./ProductivityCreatorExtraTools').then((m) => ({ default: m.FractionRomanConverterTool })));
const UsMockDataGeneratorTool = lazy(() => import('./ProductivityCreatorExtraTools').then((m) => ({ default: m.UsMockDataGeneratorTool })));

function ToolSkeleton() {
  return (
    <div className="min-h-[260px] space-y-4 animate-pulse" aria-busy="true" aria-label="Loading tool">
      <div className="h-10 bg-slate-100 rounded-lg w-2/3" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="h-24 bg-slate-100 rounded-xl" />
        <div className="h-24 bg-slate-100 rounded-xl" />
        <div className="h-24 bg-slate-100 rounded-xl" />
      </div>
      <div className="h-32 bg-slate-100 rounded-xl" />
    </div>
  );
}

export function ToolRenderer({ slug }: { slug: string }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <ToolSkeleton />;
  }

  const renderTool = () => {
    switch (slug) {
      case 'mortgage-calculator': return <MortgageCalculator />;
      case 'salary-to-hourly-calculator': return <SalaryHourlyCalculator />;
      case 'auto-loan-calculator': return <AutoLoanCalculator />;
      case 'sales-tax-calculator': return <SalesTaxCalculator />;
      case 'tip-calculator': return <TipCalculator />;
      case 'compound-interest-calculator': return <CompoundInterestCalculator />;
      case 'percentage-calculator': return <PercentageCalculator />;
      case '401k-retirement-calculator': return <Retirement401kCalculator />;
      case 'credit-card-payoff-calculator': return <CreditCardPayoffCalculator />;
      case 'student-loan-calculator': return <StudentLoanCalculator />;
      case 'rent-vs-buy-calculator': return <RentVsBuyCalculator />;
      case 'freelance-tax-calculator': return <FreelanceTaxCalculator />;
      case 'discount-margin-calculator': return <DiscountMarginCalculator />;
      case 'inflation-roi-calculator': return <InflationRoiCalculator />;
      case 'cd-savings-calculator': return <CdSavingsCalculator />;
      case 'fuel-cost-calculator': return <FuelCostCalculator />;
      case 'merge-pdf': return <MergePdfTool />;
      case 'split-pdf': return <SplitPdfTool />;
      case 'images-to-pdf': return <ImagesToPdfTool />;
      case 'rotate-delete-pdf': return <RotateDeletePdfTool />;
      case 'invoice-generator': return <InvoiceGeneratorTool />;
      case 'image-compressor': return <ImageCompressor />;
      case 'image-converter': return <ImageFormatConverter />;
      case 'image-crop-resizer': return <ImageCropResizer />;
      case 'color-picker-gradient': return <ColorPickerGradient />;
      case 'contrast-checker': return <ContrastCheckerTool />;
      case 'favicon-generator': return <FaviconGeneratorTool />;
      case 'image-watermark-blur': return <ImageWatermarkBlur />;
      case 'word-counter': return <WordCounter />;
      case 'case-converter': return <CaseConverter />;
      case 'diff-checker': return <DiffChecker />;
      case 'lorem-ipsum-generator': return <LoremIpsumGenerator />;
      case 'youtube-thumbnail-title-tool': return <YouTubeThumbnailTitleTool />;
      case 'serp-meta-preview': return <SerpMetaPreviewTool />;
      case 'readability-keyword-checker': return <ReadabilityKeywordChecker />;
      case 'utm-link-builder': return <UtmLinkBuilder />;
      case 'fancy-text-generator': return <FancyTextGenerator />;
      case 'remove-duplicates-sort': return <RemoveDuplicatesSortTool />;
      case 'bulk-find-replace': return <BulkFindReplaceTool />;
      case 'csv-json-converter': return <CsvJsonConverter />;
      case 'markdown-html-editor': return <MarkdownHtmlEditor />;
      case 'text-to-speech': return <TextToSpeechTool />;
      case 'unit-converter': return <UnitConverter />;
      case 'date-difference-calculator': return <DateDifferenceCalculator />;
      case 'age-calculator': return <AgeCalculator />;
      case 'time-zone-converter': return <TimeZoneConverter />;
      case 'pomodoro-timer': return <PomodoroTimerTool />;
      case 'countdown-timer': return <CountdownTimerTool />;
      case 'unit-price-comparator': return <UnitPriceComparator />;
      case 'random-picker-wheel': return <RandomPickerWheel />;
      case 'electricity-cost-calculator': return <ElectricityCostCalculator />;
      case 'wifi-qr-generator': return <WifiQrGenerator />;
      case 'gpa-calculator': return <GpaCalculator />;
      case 'bmi-calculator': return <BmiCalculator />;
      case 'qr-code-generator': return <QrCodeGenerator />;
      case 'calorie-tdee-calculator': return <CalorieTdeeCalculator />;
      case 'macro-calculator': return <MacroCalculator />;
      case 'body-fat-calculator': return <BodyFatCalculator />;
      case 'pregnancy-due-date-calculator': return <PregnancyDueDateCalculator />;
      case 'sleep-cycle-calculator': return <SleepCycleCalculator />;
      case 'water-intake-calculator': return <WaterIntakeCalculator />;
      case 'citation-generator': return <CitationGeneratorTool />;
      case 'final-grade-calculator': return <FinalGradeCalculator />;
      case 'typing-speed-test': return <TypingSpeedTest />;
      case 'scientific-statistics-calculator': return <ScientificStatisticsCalculator />;
      case 'password-generator': return <PasswordGenerator />;
      case 'json-formatter': return <JsonFormatter />;
      case 'base64-encoder-decoder': return <Base64Tool />;
      case 'url-encoder-decoder': return <UrlEncoderTool />;
      case 'uuid-generator': return <UuidHashGenerator />;
      case 'regex-tester': return <RegexTesterTool />;
      case 'jwt-decoder': return <JwtDecoderTool />;
      case 'unix-timestamp-converter': return <UnixTimestampConverter />;
      case 'code-formatter-minifier': return <CodeFormatterMinifier />;
      case 'cron-expression-explainer': return <CronExpressionExplainer />;
      case 'subnet-cidr-calculator': return <SubnetCidrCalculator />;
      case 'pdf-page-numbers-watermark': return <PdfPageNumbersWatermarkTool />;
      case 'digital-signature-pad': return <DigitalSignaturePadTool />;
      case 'photo-exif-metadata-remover': return <PhotoExifMetadataTool />;
      case 'webcam-mic-speaker-tester': return <WebcamMicSpeakerTester />;
      case 'us-timesheet-overtime-calculator': return <UsTimesheetOvertimeCalculator />;
      case 'ecommerce-profit-calculator': return <EcommerceProfitCalculator />;
      case 'salary-raise-bonus-calculator': return <SalaryRaiseBonusCalculator />;
      case 'home-paint-flooring-calculator': return <HomePaintFlooringCalculator />;
      case 'cooking-recipe-scaler': return <CookingRecipeScalerTool />;
      case 'shoe-clothing-size-converter': return <ShoeClothingSizeConverter />;
      case 'world-meeting-planner': return <WorldMeetingPlannerTool />;
      case 'voice-to-text-notepad': return <VoiceToTextNotepadTool />;
      case 'resume-ats-keyword-checker': return <ResumeAtsKeywordChecker />;
      case 'prompt-template-builder': return <PromptTemplateBuilderTool />;
      case 'fraction-roman-number-converter': return <FractionRomanConverterTool />;
      case 'us-mock-data-generator': return <UsMockDataGeneratorTool />;
      default: return null;
    }
  };

  return <Suspense fallback={<ToolSkeleton />}>{renderTool()}</Suspense>;
}
