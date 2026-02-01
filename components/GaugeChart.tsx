
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface GaugeChartProps {
  score: number; // 0 to 100
  prediction: string;
  targetCurrency: string;
  baseCurrency: string;
}

const GaugeChart: React.FC<GaugeChartProps> = ({ score, prediction, targetCurrency, baseCurrency }) => {
  let gaugeValue = 50;
  
  if (prediction === 'RISE') {
    gaugeValue = 50 + (score / 2); // 50 to 100
  } else if (prediction === 'FALL') {
    gaugeValue = 50 - (score / 2); // 50 to 0
  } else {
    gaugeValue = 50; // Neutral
  }

  const data = [
    { name: 'Value', value: gaugeValue },
    { name: 'Remaining', value: 100 - gaugeValue },
  ];

  const getColor = (value: number) => {
    if (value <= 30) return '#f43f5e'; // Rose-500
    if (value <= 45) return '#fb7185'; // Rose-400
    if (value <= 55) return '#94a3b8'; // Slate-400
    if (value <= 70) return '#34d399'; // Emerald-400
    return '#10b981'; // Emerald-500
  };

  const activeColor = getColor(gaugeValue);
  const emptyColor = '#334155';

  return (
    <div className="w-full h-64 relative flex flex-col items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="70%"
            startAngle={180}
            endAngle={0}
            innerRadius={80}
            outerRadius={100}
            paddingAngle={0}
            dataKey="value"
            stroke="none"
          >
            <Cell key="cell-0" fill={activeColor} />
            <Cell key="cell-1" fill={emptyColor} />
          </Pie>
          <Tooltip content={() => null} />
        </PieChart>
      </ResponsiveContainer>
      
      <div className="absolute bottom-10 flex flex-col items-center">
        <span className="text-4xl font-bold text-slate-100">{score}%</span>
        <span className="text-sm uppercase tracking-widest text-slate-400 mt-1">Confidence</span>
      </div>
      
      <div className="absolute bottom-2 flex justify-between w-full px-4 text-[10px] font-mono text-slate-500 uppercase">
        <span className="max-w-[100px] text-left">Strong {baseCurrency}</span>
        <span className="max-w-[100px] text-right">Strong {targetCurrency}</span>
      </div>
    </div>
  );
};

export default GaugeChart;
