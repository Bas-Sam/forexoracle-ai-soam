
import React, { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { analyzeCurrencyPair } from './services/geminiService';
import { ForexAnalysis, Trend, SUPPORTED_CURRENCIES } from './types';
import GaugeChart from './components/GaugeChart';
import NewsCard from './components/NewsCard';
import { 
  Search, 
  ArrowRight, 
  TrendingUp, 
  TrendingDown, 
  MinusCircle, 
  BrainCircuit, 
  Newspaper, 
  Activity,
  AlertCircle,
  ArrowRightLeft,
  ChevronDown,
  Terminal,
  Globe,
  Database,
  Link as LinkIcon,
  ShieldCheck
} from 'lucide-react';

const App: React.FC = () => {
  const [baseCurrency, setBaseCurrency] = useState('CHF');
  const [targetCurrency, setTargetCurrency] = useState('USD');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<ForexAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showThinking, setShowThinking] = useState(false);
  
  // Loading state management
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const loadingIntervalRef = useRef<number | null>(null);

  const loadingSteps = useMemo(() => [
    `Initializing neural market analysis for ${targetCurrency}/${baseCurrency}...`,
    `Connecting to global financial news nodes...`,
    `Accessing Google Search for latest ${targetCurrency} macroeconomic data...`,
    `Searching: "${targetCurrency} central bank interest rate policy today"`,
    `Searching: "${baseCurrency} inflation reports and GDP forecast"`,
    `Extracting sentiment from recent trade headlines...`,
    `Analyzing geopolitical risk factors for ${targetCurrency}/${baseCurrency} pair...`,
    `Calculating confidence score based on signal convergence...`,
    `Finalizing structured sentiment report...`
  ], [targetCurrency, baseCurrency]);

  const handleAnalyze = useCallback(async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (baseCurrency === targetCurrency) {
      setError("Base and Target currencies cannot be the same.");
      return;
    }

    setLoading(true);
    setError(null);
    setAnalysis(null);
    setShowThinking(false);
    setCurrentStepIndex(0);

    // Start simulating the "streaming thoughts"
    loadingIntervalRef.current = window.setInterval(() => {
      setCurrentStepIndex(prev => (prev < loadingSteps.length - 1 ? prev + 1 : prev));
    }, 2500);

    try {
      const result = await analyzeCurrencyPair(targetCurrency, baseCurrency);
      setAnalysis(result);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      if (loadingIntervalRef.current) clearInterval(loadingIntervalRef.current);
      setLoading(false);
    }
  }, [baseCurrency, targetCurrency, loadingSteps]);

  const swapCurrencies = () => {
    const temp = baseCurrency;
    setBaseCurrency(targetCurrency);
    setTargetCurrency(temp);
  };

  const currentPairLabel = useMemo(() => {
    const base = SUPPORTED_CURRENCIES.find(c => c.code === baseCurrency);
    const target = SUPPORTED_CURRENCIES.find(c => c.code === targetCurrency);
    return `${target?.name} vs ${base?.name}`;
  }, [baseCurrency, targetCurrency]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans selection:bg-emerald-500/30">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-600 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-600 rounded-full blur-[120px]" />
      </div>

      {/* Header */}
      <header className="max-w-7xl mx-auto mb-12 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-tr from-emerald-500 to-cyan-500 p-2.5 rounded-xl shadow-xl shadow-emerald-500/20">
            <Activity className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-emerald-200 to-cyan-400">
              ForexOracle AI
            </h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold">Deep Sentiment Intelligence</p>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 border border-slate-800 rounded-full px-4 py-2 bg-slate-900/50 backdrop-blur-md">
            <Globe className="w-3.5 h-3.5 text-emerald-500" />
            <span>Google Search Grounding Active</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto relative z-10">
        
        {/* Input Section */}
        <section className="mb-12 text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tight leading-tight">
            Predict Global <span className="text-emerald-400">Trends</span> <br/>With AI Precision.
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg mb-10">
            Harnessing the power of Gemini 3 Pro to synthesize real-time news, central bank policies, and macroeconomic shifts.
          </p>
          
          <div className="relative group max-w-4xl mx-auto">
            <div className={`absolute -inset-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-3xl blur-xl opacity-10 transition duration-1000 ${loading ? 'opacity-30 animate-pulse' : 'group-hover:opacity-20'}`}></div>
            
            <div className="relative flex flex-col md:flex-row items-stretch gap-4 bg-slate-900/80 backdrop-blur-xl p-8 rounded-3xl border border-white/5 shadow-2xl">
              
              <div className="flex-1 space-y-3">
                <label className="text-[11px] uppercase tracking-widest text-slate-500 font-black flex items-center gap-2 ml-1">
                  <TrendingUp className="w-3 h-3 text-emerald-400" />
                  Asset to Forecast
                </label>
                <div className="relative">
                  <select 
                    value={targetCurrency}
                    onChange={(e) => setTargetCurrency(e.target.value)}
                    className="w-full bg-slate-950 border-2 border-slate-800/50 rounded-2xl px-5 py-4 appearance-none focus:outline-none focus:border-emerald-500/50 text-slate-100 font-bold text-lg transition-all"
                    disabled={loading}
                  >
                    {SUPPORTED_CURRENCIES.map(c => (
                      <option key={c.code} value={c.code}>{c.flag} {c.code} - {c.name}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 pointer-events-none" />
                </div>
              </div>

              <div className="flex items-center justify-center">
                <button 
                  onClick={swapCurrencies}
                  disabled={loading}
                  className="p-4 rounded-2xl bg-slate-800/50 hover:bg-emerald-500/20 text-slate-400 hover:text-emerald-400 transition-all border border-white/5 shadow-inner"
                >
                  <ArrowRightLeft className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 space-y-3">
                <label className="text-[11px] uppercase tracking-widest text-slate-500 font-black flex items-center gap-2 ml-1">
                  <Database className="w-3 h-3 text-cyan-400" />
                  Base Currency
                </label>
                <div className="relative">
                  <select 
                    value={baseCurrency}
                    onChange={(e) => setBaseCurrency(e.target.value)}
                    className="w-full bg-slate-950 border-2 border-slate-800/50 rounded-2xl px-5 py-4 appearance-none focus:outline-none focus:border-cyan-500/50 text-slate-100 font-bold text-lg transition-all"
                    disabled={loading}
                  >
                    {SUPPORTED_CURRENCIES.map(c => (
                      <option key={c.code} value={c.code}>{c.flag} {c.code} - {c.name}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 pointer-events-none" />
                </div>
              </div>

              <div className="flex items-end">
                <button 
                  onClick={() => handleAnalyze()}
                  disabled={loading || baseCurrency === targetCurrency}
                  className="w-full md:w-auto h-[68px] px-10 bg-gradient-to-br from-emerald-500 to-cyan-600 hover:scale-[1.02] active:scale-[0.98] text-white font-black rounded-2xl transition-all shadow-xl shadow-emerald-500/20 disabled:opacity-50 disabled:grayscale flex items-center justify-center gap-3 text-lg"
                >
                  <Search className="w-6 h-6" />
                  <span>Execute Analysis</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Loading / Thought Process Section */}
        {loading && (
          <div className="max-w-3xl mx-auto mb-12 animate-fade-in">
            <div className="bg-slate-900/80 border border-white/10 rounded-3xl p-8 shadow-2xl backdrop-blur-md">
              <div className="flex items-center gap-4 mb-8">
                <div className="relative">
                   <div className="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
                   <BrainCircuit className="absolute inset-0 m-auto w-5 h-5 text-emerald-400 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-black text-xl text-slate-100">AI Thinking Stream</h3>
                  <p className="text-xs text-slate-500 font-mono">Real-time inference in progress...</p>
                </div>
              </div>

              <div className="space-y-4 font-mono text-sm">
                {loadingSteps.slice(0, currentStepIndex + 1).map((step, idx) => (
                  <div key={idx} className={`flex items-start gap-3 animate-slide-in-right ${idx === currentStepIndex ? 'text-emerald-400 font-bold' : 'text-slate-500 opacity-60'}`}>
                    <span className="mt-1">
                      {idx === currentStepIndex ? <Activity className="w-4 h-4 animate-pulse" /> : <ShieldCheck className="w-4 h-4" />}
                    </span>
                    <p>{step}</p>
                  </div>
                ))}
                {currentStepIndex < loadingSteps.length - 1 && (
                  <div className="flex items-center gap-3 text-slate-700">
                    <div className="w-2 h-2 bg-slate-700 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-slate-700 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-2 h-2 bg-slate-700 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {error && !loading && (
          <div className="max-w-2xl mx-auto mb-12 flex items-center gap-3 text-rose-400 bg-rose-500/10 px-6 py-4 rounded-2xl border border-rose-500/20 animate-shake">
            <AlertCircle className="w-6 h-6" />
            <span className="font-bold">{error}</span>
          </div>
        )}

        {/* Results Section */}
        {analysis && !loading && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            
            {/* Verdict Column */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              <div className="bg-slate-900 border border-white/5 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] transition-transform duration-1000 group-hover:scale-110">
                   {analysis.prediction === Trend.RISE ? <TrendingUp size={200} /> : analysis.prediction === Trend.FALL ? <TrendingDown size={200} /> : <MinusCircle size={200} />}
                </div>
                
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h3 className="text-slate-500 text-xs font-black uppercase tracking-[0.2em] mb-1">Inference Result</h3>
                    <p className="text-slate-400 text-sm font-bold">{analysis.targetCurrency} / {analysis.baseCurrency}</p>
                  </div>
                  <div className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                    analysis.prediction === Trend.RISE ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                    'bg-rose-500/10 text-rose-400 border-rose-500/20'
                  }`}>
                    {analysis.prediction} Signal
                  </div>
                </div>

                <div className="flex items-center gap-6 mb-8">
                  <div className={`p-5 rounded-3xl ${
                    analysis.prediction === Trend.RISE ? 'bg-emerald-500/20 text-emerald-400 shadow-lg shadow-emerald-500/20' :
                    analysis.prediction === Trend.FALL ? 'bg-rose-500/20 text-rose-400 shadow-lg shadow-rose-500/20' :
                    'bg-slate-500/20 text-slate-400 shadow-lg'
                  }`}>
                    {analysis.prediction === Trend.RISE ? <TrendingUp size={48} /> : analysis.prediction === Trend.FALL ? <TrendingDown size={48} /> : <MinusCircle size={48} />}
                  </div>
                  <div>
                    <span className={`text-6xl font-black tracking-tighter ${
                       analysis.prediction === Trend.RISE ? 'text-emerald-400' :
                       analysis.prediction === Trend.FALL ? 'text-rose-400' :
                       'text-slate-100'
                    }`}>
                      {analysis.prediction}
                    </span>
                  </div>
                </div>
                
                <div className="bg-slate-950/50 rounded-3xl p-4 border border-white/5">
                  <GaugeChart 
                    score={analysis.confidenceScore} 
                    prediction={analysis.prediction} 
                    targetCurrency={analysis.targetCurrency} 
                    baseCurrency={analysis.baseCurrency}
                  />
                </div>
              </div>

              <div className="bg-slate-900 border border-white/5 rounded-3xl p-8 relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500/50" />
                 <h3 className="text-slate-200 font-black mb-4 flex items-center gap-2 text-xl italic">
                   "Executive Summary"
                 </h3>
                 <p className="text-slate-300 leading-relaxed text-lg font-medium">
                   {analysis.reasoning}
                 </p>
                 <button 
                  onClick={() => setShowThinking(!showThinking)}
                  className="mt-6 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-100 flex items-center gap-2 transition-all border border-white/5"
                 >
                   <Terminal className="w-4 h-4 text-emerald-400" />
                   {showThinking ? 'Conceal' : 'Expose'} Analysis Metadata
                 </button>
              </div>
            </div>

            {/* Details Column */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              
              {showThinking && (
                 <div className="bg-slate-950 border-2 border-emerald-500/30 rounded-3xl p-8 shadow-3xl shadow-emerald-500/10 animate-in fade-in zoom-in-95 duration-300">
                    <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
                      <div className="flex items-center gap-3">
                        <Terminal className="w-5 h-5 text-emerald-400" />
                        <h3 className="text-emerald-400 font-mono text-xs font-bold uppercase tracking-widest">Inference_Engine_Log</h3>
                      </div>
                      <span className="text-[10px] text-slate-600 font-mono">{new Date(analysis.timestamp).toISOString()}</span>
                    </div>
                    <div className="text-slate-300 space-y-6 font-mono text-xs md:text-sm leading-relaxed whitespace-pre-line overflow-y-auto max-h-[500px] pr-4 custom-scrollbar">
                      {analysis.detailedThinking}
                    </div>
                 </div>
              )}

              {/* News & Factors Section */}
              <div className="bg-slate-900 border border-white/5 rounded-[2.5rem] p-8 shadow-2xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                  <div>
                    <h3 className="text-2xl font-black flex items-center gap-3">
                      <Newspaper className="w-6 h-6 text-cyan-400" />
                      Critical Market Catalysts
                    </h3>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Grounded Intelligence</p>
                  </div>
                  <div className="flex items-center gap-3 px-4 py-2 bg-slate-950 rounded-2xl border border-white/5 shadow-inner">
                    <Globe className="w-4 h-4 text-emerald-500 animate-pulse" />
                    <span className="text-[11px] text-slate-300 font-black uppercase tracking-tighter">Verified Sources</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 gap-4 mb-8">
                  {analysis.keyFactors.length > 0 ? (
                    analysis.keyFactors.map((factor, index) => (
                      <NewsCard key={index} factor={factor} />
                    ))
                  ) : (
                    <div className="text-center py-12 text-slate-500 border-2 border-dashed border-white/5 rounded-3xl">
                      No distinct sentiment triggers detected.
                    </div>
                  )}
                </div>
                
                {/* Source Bunch Section */}
                <div className="mt-8 pt-8 border-t border-white/5">
                  <h4 className="text-[11px] font-black text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <LinkIcon className="w-3.5 h-3.5" />
                    Data Grounding Sources
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {analysis.keyFactors.filter(f => f.url).map((f, i) => (
                      <a 
                        key={i} 
                        href={f.url} 
                        target="_blank" 
                        rel="noopener"
                        className="flex items-center gap-2 px-3 py-1.5 bg-slate-950 hover:bg-slate-800 border border-white/5 rounded-lg text-[10px] font-mono text-slate-400 transition-all hover:text-emerald-400"
                      >
                        <Globe className="w-3 h-3" />
                        {f.source || 'Verified Source'}
                      </a>
                    ))}
                    {analysis.keyFactors.filter(f => f.url).length === 0 && (
                      <span className="text-[10px] text-slate-600 font-mono italic">Grounding derived from direct search query synthesize.</span>
                    )}
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto mt-24 border-t border-white/5 pt-12 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-500" />
              <span className="font-black text-lg">ForexOracle AI</span>
            </div>
            <p className="text-sm text-slate-500 max-w-sm leading-relaxed">
              Propelling forex analysis into the future using native multi-modality and search-grounded large language models.
            </p>
          </div>
          <div className="flex md:justify-end items-start">
             <div className="text-right">
                <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-4">Powered By</p>
                <div className="flex items-center gap-6 opacity-40 grayscale hover:grayscale-0 transition-all">
                  <span className="font-mono font-bold text-xs">Google Gemini 3</span>
                  <span className="font-mono font-bold text-xs">Search Tooling</span>
                  <span className="font-mono font-bold text-xs">React 19</span>
                </div>
             </div>
          </div>
        </div>
        <div className="p-6 bg-rose-500/5 border border-rose-500/10 rounded-2xl text-center">
          <p className="text-[10px] font-black text-rose-400 uppercase tracking-[0.3em] mb-2">Warning</p>
          <p className="text-xs text-slate-500 font-medium max-w-2xl mx-auto">
            Forex trading carries substantial risk. Predictions provided are for informational purposes only. Do not trade with capital you cannot afford to lose. This is NOT financial advice.
          </p>
        </div>
      </footer>
      
      {/* Styles for animation */}
      <style>{`
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-in-right { from { transform: translateX(-20px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes shake { 0%, 100% { transform: translateX(0); } 10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); } 20%, 40%, 60%, 80% { transform: translateX(4px); } }
        .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
        .animate-slide-in-right { animation: slide-in-right 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
        .animate-shake { animation: shake 0.6s cubic-bezier(.36,.07,.19,.97) both; }
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #334155; }
      `}</style>
    </div>
  );
};

export default App;
