import type { ToolMeta } from '../data/seoRoutes';

const SYNONYMS: Record<string, string[]> = {
  'mortgage-calculator': ['emi', 'house', 'home loan', 'piti', 'pmi', 'housing', 'property'],
  'salary-to-hourly-calculator': ['paycheck', 'wage', 'income', 'biweekly', 'annual pay', 'salary'],
  'auto-loan-calculator': ['car loan', 'vehicle', 'emi', 'car payment', 'dealership'],
  'sales-tax-calculator': ['tax', 'checkout', 'state tax', 'vat', 'gst'],
  'tip-calculator': ['gratuity', 'restaurant', 'split bill', 'waiter', 'dining'],
  'compound-interest-calculator': ['sip', 'investing', 'wealth', 'savings growth', 'apy'],
  'percentage-calculator': ['percent', 'ratio', 'increase', 'decrease', 'discount'],
  '401k-retirement-calculator': ['401k', 'retirement', 'pension', 'employer match', 'ira', 'nest egg'],
  'credit-card-payoff-calculator': ['debt', 'credit card', 'apr', 'snowball', 'avalanche', 'payoff'],
  'student-loan-calculator': ['college loan', 'fafsa', 'education loan', 'tuition debt'],
  'rent-vs-buy-calculator': ['rent', 'buy home', 'housing choice', 'real estate'],
  'freelance-tax-calculator': ['1099', 'self employed', 'contractor tax', 'quarterly tax', 'irs'],
  'discount-margin-calculator': ['sale price', 'markup', 'profit margin', 'retail', 'shop'],
  'inflation-roi-calculator': ['cpi', 'purchasing power', 'return on investment', 'cagr', 'value'],
  'cd-savings-calculator': ['certificate of deposit', 'hysa', 'high yield savings', 'fd', 'bank interest'],
  'fuel-cost-calculator': ['gas', 'petrol', 'diesel', 'road trip', 'mpg', 'mileage', 'fuel'],
  'merge-pdf': ['combine pdf', 'join pdf', 'pdf jodo', 'append pdf', 'pdfs'],
  'split-pdf': ['extract pdf', 'cut pdf', 'separate pdf', 'pdf pages', 'remove pdf'],
  'images-to-pdf': ['jpg to pdf', 'png to pdf', 'photo to pdf', 'picture to pdf', 'scan to pdf'],
  'rotate-delete-pdf': ['turn pdf', 'flip pdf', 'delete pdf page', 'organize pdf'],
  'invoice-generator': ['bill', 'receipt', 'billing', 'estimate', 'client invoice', 'pdf bill'],
  'image-compressor': ['reduce image', 'shrink photo', 'kb', 'mb', 'optimize photo'],
  'image-converter': ['png to jpg', 'jpg to png', 'webp', 'convert image', 'format'],
  'image-crop-resizer': ['crop photo', 'resize', 'youtube size', 'instagram crop', 'passport'],
  'color-picker-gradient': ['hex', 'rgb', 'hsl', 'css gradient', 'palette', 'colour'],
  'contrast-checker': ['wcag', 'accessibility', 'a11y', 'text contrast', 'color ratio'],
  'favicon-generator': ['site icon', 'app icon', 'tab icon', 'apple touch icon'],
  'image-watermark-blur': ['watermark', 'blur photo', 'hide face', 'censor', 'copyright'],
  'word-counter': ['character count', 'essay length', 'reading time', 'words'],
  'case-converter': ['uppercase', 'lowercase', 'title case', 'camelcase', 'capitalize'],
  'diff-checker': ['compare text', 'difference', 'code diff', 'text compare'],
  'lorem-ipsum-generator': ['dummy text', 'placeholder text', 'filler text'],
  'youtube-thumbnail-title-tool': ['yt thumbnail', 'youtube photo', 'video cover', 'title length'],
  'serp-meta-preview': ['google preview', 'seo title', 'meta tag', 'snippet'],
  'readability-keyword-checker': ['flesch', 'seo density', 'keyword count', 'grade level'],
  'utm-link-builder': ['tracking link', 'google analytics', 'campaign url', 'utm'],
  'fancy-text-generator': ['stylish font', 'instagram bio', 'cool text', 'unicode font'],
  'remove-duplicates-sort': ['dedupe', 'unique lines', 'alphabetize', 'sort a-z', 'clean list'],
  'bulk-find-replace': ['search replace', 'text replace', 'mass replace'],
  'csv-json-converter': ['excel to json', 'csv to table', 'spreadsheet', 'html table'],
  'markdown-html-editor': ['md to html', 'readme editor', 'markdown preview'],
  'text-to-speech': ['tts', 'read aloud', 'voice', 'speak text', 'audio reader'],
  'unit-converter': ['miles to km', 'lbs to kg', 'fahrenheit', 'celsius', 'feet', 'inches', 'oz'],
  'date-difference-calculator': ['days between', 'working days', 'business days', 'calendar'],
  'age-calculator': ['birthday', 'dob', 'how old', 'age in days'],
  'time-zone-converter': ['est', 'pst', 'cst', 'mst', 'ist', 'gmt', 'world time'],
  'pomodoro-timer': ['focus timer', 'study timer', 'stopwatch', '25 min', 'alarm'],
  'countdown-timer': ['days until', 'event timer', 'exam countdown', 'new year'],
  'unit-price-comparator': ['grocery', 'cheaper pack', 'best deal', 'per ounce', 'shopping'],
  'random-picker-wheel': ['spin wheel', 'lucky draw', 'name picker', 'dice', 'coin flip', 'toss'],
  'electricity-cost-calculator': ['power bill', 'kwh', 'watts', 'ac bill', 'electric cost'],
  'wifi-qr-generator': ['wifi password qr', 'hotspot qr', 'share wifi'],
  'gpa-calculator': ['grade point', 'college grades', '4.0 scale', 'semester gpa'],
  'bmi-calculator': ['body mass index', 'weight height', 'obesity', 'healthy weight'],
  'qr-code-generator': ['barcode', 'url qr', 'link qr', 'scan code'],
  'calorie-tdee-calculator': ['diet', 'weight loss', 'bmr', 'tdee', 'calories', 'fat loss'],
  'macro-calculator': ['protein', 'carbs', 'fats', 'keto', 'bodybuilding', 'macros'],
  'body-fat-calculator': ['us navy', 'body fat %', 'lean mass', 'waist'],
  'pregnancy-due-date-calculator': ['baby due date', 'trimester', 'lmp', 'conception', 'maternity'],
  'sleep-cycle-calculator': ['rem sleep', 'bedtime', 'wake up time', 'insomnia'],
  'water-intake-calculator': ['hydration', 'drink water', 'ideal weight', 'oz water'],
  'citation-generator': ['apa', 'mla', 'chicago', 'bibliography', 'reference', 'essay'],
  'final-grade-calculator': ['exam score needed', 'pass grade', 'target grade', 'marks needed'],
  'typing-speed-test': ['wpm', 'typing test', 'keyboard speed', 'words per minute'],
  'scientific-statistics-calculator': ['mean', 'median', 'mode', 'std dev', 'fraction', 'geometry'],
  'password-generator': ['random password', 'strong key', 'pin', 'passphrase'],
  'json-formatter': ['json beautify', 'validate json', 'minify json', 'lint json'],
  'base64-encoder-decoder': ['encode base64', 'decode base64', 'b64'],
  'url-encoder-decoder': ['percent encode', 'decode url', 'uri'],
  'uuid-generator': ['guid', 'sha256', 'hash', 'unique id'],
  'regex-tester': ['regular expression', 'pattern match', 'regexp'],
  'jwt-decoder': ['json web token', 'auth token', 'decode jwt', 'bearer'],
  'unix-timestamp-converter': ['epoch', 'seconds to date', 'unix time'],
  'code-formatter-minifier': ['html formatter', 'css minifier', 'sql beautify', 'prettify'],
  'cron-expression-explainer': ['crontab', 'scheduler', 'cron job'],
  'subnet-cidr-calculator': ['ip address', 'cidr', 'netmask', 'ipv4', 'network range'],
  'pdf-page-numbers-watermark': ['page number pdf', 'pdf watermark', 'confidential stamp', 'draft pdf'],
  'digital-signature-pad': ['sign', 'signature', 'esign', 'transparent signature', 'hastakshar'],
  'photo-exif-metadata-remover': ['exif', 'gps photo', 'location remove', 'camera metadata', 'privacy photo'],
  'webcam-mic-speaker-tester': ['camera check', 'mic check', 'microphone test', 'speaker test', 'zoom test'],
  'us-timesheet-overtime-calculator': ['timecard', 'timesheet', 'overtime', 'work hours', 'shift pay'],
  'ecommerce-profit-calculator': ['etsy', 'amazon fba', 'ebay fees', 'shopify profit', 'seller margin'],
  'salary-raise-bonus-calculator': ['increment', 'hike', 'pay raise', 'bonus', 'salary hike'],
  'home-paint-flooring-calculator': ['wall paint', 'gallons', 'tile', 'hardwood', 'flooring', 'sqft'],
  'cooking-recipe-scaler': ['cups to grams', 'baking', 'recipe', 'tablespoon', 'kitchen converter'],
  'shoe-clothing-size-converter': ['shoe size', 'uk to us', 'eu shoe', 'shirt size', 'kapde size'],
  'world-meeting-planner': ['meeting time', 'us india time', 'est ist', 'team overlap'],
  'voice-to-text-notepad': ['speech to text', 'dictation', 'bolkar likhna', 'voice typing', 'mic typing'],
  'resume-ats-keyword-checker': ['resume', 'cv', 'ats score', 'job match', 'keywords'],
  'prompt-template-builder': ['chatgpt prompt', 'ai prompt', 'prompt generator', 'template'],
  'fraction-roman-number-converter': ['fraction', 'decimal to fraction', 'tape measure', 'roman number'],
  'us-mock-data-generator': ['fake data', 'sample json', 'test user', 'dummy csv', 'sql seed'],
};

function editDistance(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 99;
  const dp: number[] = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = i - 1;
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev;
      } else {
        dp[j] = 1 + Math.min(prev, dp[j], dp[j - 1]);
      }
      prev = temp;
    }
  }
  return dp[b.length];
}

export function searchTools(tools: ToolMeta[], rawQuery: string): ToolMeta[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return tools;

  const tokens = q.split(/\s+/).filter(Boolean);

  const scored: { tool: ToolMeta; score: number }[] = [];

  for (const tool of tools) {
    const nameLower = tool.name.toLowerCase();
    const shortLower = tool.shortName.toLowerCase();
    const tagLower = tool.tagline.toLowerCase();
    const slugWords = tool.slug.replace(/-/g, ' ');
    const synonyms = SYNONYMS[tool.slug] || [];
    const searchableKeywords = [...tool.keywords, ...synonyms].map((k) => k.toLowerCase());
    const fullBag = `${nameLower} ${shortLower} ${slugWords} ${tagLower} ${searchableKeywords.join(' ')}`;
    const bagWords = fullBag.split(/[^a-z0-9.%]+/).filter((w) => w.length >= 2);

    let score = 0;

    // Exact phrase boosts
    if (shortLower === q || nameLower === q) score += 160;
    else if (shortLower.startsWith(q) || nameLower.startsWith(q)) score += 120;
    else if (nameLower.includes(q) || shortLower.includes(q)) score += 90;
    else if (slugWords.includes(q)) score += 75;
    else if (searchableKeywords.some((k) => k === q)) score += 85;
    else if (searchableKeywords.some((k) => k.includes(q))) score += 60;
    else if (tagLower.includes(q)) score += 45;

    // Token-by-token scoring with typo tolerance
    let matchedTokens = 0;
    for (const tok of tokens) {
      let tokScore = 0;
      if (nameLower.includes(tok) || shortLower.includes(tok)) {
        tokScore = 36;
      } else if (searchableKeywords.some((k) => k.includes(tok))) {
        tokScore = 26;
      } else if (tagLower.includes(tok)) {
        tokScore = 18;
      } else if (tok.length >= 4) {
        const maxDist = tok.length >= 6 ? 2 : 1;
        const fuzzyHit = bagWords.some((w) => editDistance(tok, w) <= maxDist);
        if (fuzzyHit) tokScore = 16;
      }
      if (tokScore > 0) {
        matchedTokens++;
        score += tokScore;
      }
    }

    // Require either phrase match or all tokens matched (or >=1 token for multi-word fuzzy)
    if (score > 0 && (tokens.length === 1 || matchedTokens >= Math.ceil(tokens.length * 0.6))) {
      if (matchedTokens === tokens.length && tokens.length > 1) {
        score += 30;
      }
      scored.push({ tool, score });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.tool.name.localeCompare(b.tool.name));
  return scored.map((s) => s.tool);
}
