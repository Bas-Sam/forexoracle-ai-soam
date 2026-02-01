
export enum Trend {
  RISE = 'RISE',
  FALL = 'FALL',
  NEUTRAL = 'NEUTRAL'
}

export interface NewsFactor {
  title: string;
  impact: 'HIGH' | 'MEDIUM' | 'LOW';
  sentiment: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL';
  source?: string;
  url?: string;
}

export interface ForexAnalysis {
  targetCurrency: string;
  baseCurrency: string;
  prediction: Trend;
  confidenceScore: number; // 0 to 100
  reasoning: string;
  detailedThinking: string;
  keyFactors: NewsFactor[];
  timestamp: string;
}

export interface AnalysisState {
  loading: boolean;
  data: ForexAnalysis | null;
  error: string | null;
  currentStep?: string;
}

export const SUPPORTED_CURRENCIES = [
  { code: 'USD', name: 'US Dollar', flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', flag: '🇪🇺' },
  { code: 'JPY', name: 'Japanese Yen', flag: '🇯🇵' },
  { code: 'GBP', name: 'British Pound', flag: '🇬🇧' },
  { code: 'AUD', name: 'Australian Dollar', flag: '🇦🇺' },
  { code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦' },
  { code: 'CHF', name: 'Swiss Franc', flag: '🇨🇭' },
  { code: 'NZD', name: 'New Zealand Dollar', flag: '🇳🇿' },
  { code: 'CNY', name: 'Chinese Yuan', flag: '🇨🇳' },
  { code: 'HKD', name: 'Hong Kong Dollar', flag: '🇭🇰' },
  { code: 'SGD', name: 'Singapore Dollar', flag: '🇸🇬' },
  { code: 'INR', name: 'Indian Rupee', flag: '🇮🇳' },
];
