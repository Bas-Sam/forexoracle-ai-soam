
import React from 'react';
import { NewsFactor } from '../types';
import { TrendingUp, TrendingDown, Minus, ExternalLink, ShieldAlert, CircleSlash, ArrowUpRight } from 'lucide-react';

const NewsCard: React.FC<{ factor: NewsFactor }> = ({ factor }) => {
  const getIcon = () => {
    if (factor.sentiment === 'POSITIVE') return <TrendingUp className="w-5 h-5 text-emerald-400" />;
    if (factor.sentiment === 'NEGATIVE') return <TrendingDown className="w-5 h-5 text-rose-400" />;
    return <CircleSlash className="w-5 h-5 text-slate-500" />;
  };

  const getImpactStyles = () => {
    switch (factor.impact) {
      case 'HIGH': return 'text-rose-400 border-rose-500/30 bg-rose-500/5';
      case 'MEDIUM': return 'text-amber-400 border-amber-500/30 bg-amber-500/5';
      case 'LOW': return 'text-cyan-400 border-cyan-500/30 bg-cyan-500/5';
    }
  };

  const getSentimentBg = () => {
    if (factor.sentiment === 'POSITIVE') return 'bg-emerald-500/10';
    if (factor.sentiment === 'NEGATIVE') return 'bg-rose-500/10';
    return 'bg-slate-500/10';
  };

  return (
    <div className="group relative bg-slate-950/40 border border-white/5 rounded-2xl p-5 hover:border-emerald-500/30 transition-all hover:bg-slate-900/60 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-xl ${getSentimentBg()}`}>
            {getIcon()}
          </div>
          <span className={`text-[10px] font-black px-3 py-1 rounded-lg border uppercase tracking-widest ${getImpactStyles()}`}>
            {factor.impact} Impact
          </span>
        </div>
        
        {factor.url && (
          <a 
            href={factor.url} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-2 rounded-lg bg-slate-900 text-slate-500 hover:text-emerald-400 hover:bg-slate-800 transition-all border border-white/5"
            title="View Grounding Source"
          >
            <ArrowUpRight className="w-4 h-4" />
          </a>
        )}
      </div>

      <div className="space-y-2">
        <h4 className="text-slate-100 font-bold leading-snug group-hover:text-emerald-50 text-base">
          {factor.title}
        </h4>
        
        {factor.source && (
          <div className="flex items-center gap-2">
             <div className="w-1 h-1 bg-slate-700 rounded-full" />
             <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest truncate">
               Ref: {factor.source}
             </p>
          </div>
        )}
      </div>

      {/* Decorative accent */}
      <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity ${
        factor.sentiment === 'POSITIVE' ? 'bg-emerald-500' : 
        factor.sentiment === 'NEGATIVE' ? 'bg-rose-500' : 'bg-slate-500'
      }`} />
    </div>
  );
};

export default NewsCard;
