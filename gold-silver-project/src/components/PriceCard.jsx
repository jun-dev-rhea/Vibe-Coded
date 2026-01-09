import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const PriceCard = ({ title, price, previousPrice, unit, color = 'gold', loading }) => {
    const isGold = color === 'gold';

    // Calculate trend
    let trend = 'neutral';
    let diff = 0;
    let percent = 0;

    if (previousPrice && price) {
        diff = price - previousPrice;
        percent = (diff / previousPrice) * 100;
        if (diff > 0) trend = 'up';
        if (diff < 0) trend = 'down';
    }

    // Formatting currency
    const formatINR = (value) =>
        new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

    if (loading) {
        return (
            <div className="relative overflow-hidden rounded-2xl p-6 bg-slate-800/50 backdrop-blur-md border border-slate-700 shadow-xl animate-pulse h-48">
                <div className="h-6 w-1/3 bg-slate-700/50 rounded mb-4"></div>
                <div className="h-10 w-2/3 bg-slate-700/50 rounded mb-2"></div>
                <div className="h-4 w-1/4 bg-slate-700/50 rounded"></div>
            </div>
        );
    }

    return (
        <div className={`relative overflow-hidden rounded-2xl p-6 backdrop-blur-md border shadow-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl group
      ${isGold
                ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-amber-900/20 border-amber-500/30 shadow-amber-900/20'
                : 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700/30 border-slate-400/30 shadow-slate-900/20'
            }
    `}>
            {/* Decorative Glow */}
            <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full blur-[50px] opacity-20 transition-opacity duration-500 group-hover:opacity-40
        ${isGold ? 'bg-amber-400' : 'bg-slate-300'}
      `}></div>

            <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className={`text-lg font-medium tracking-wide ${isGold ? 'text-amber-400' : 'text-slate-300'}`}>
                            {title}
                        </h3>
                        <p className="text-slate-500 text-xs font-mono uppercase tracking-widest mt-1">Live Rate • {unit}</p>
                    </div>
                    <div className={`p-2 rounded-full bg-slate-800/50 border border-white/5`}>
                        {/* Icon placeholder or svg */}
                        <div className={`w-6 h-6 rounded-full ${isGold ? 'bg-amber-500' : 'bg-slate-400'}`} />
                    </div>
                </div>

                <div className="mt-6">
                    <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-bold text-white tracking-tight text-shadow-sm">
                            {formatINR(price)}
                        </span>
                    </div>

                    <div className={`flex items-center gap-2 mt-2 text-sm font-medium
            ${trend === 'up' ? 'text-emerald-400' : trend === 'down' ? 'text-rose-400' : 'text-slate-400'}
          `}>
                        {trend === 'up' && <TrendingUp className="w-4 h-4" />}
                        {trend === 'down' && <TrendingDown className="w-4 h-4" />}
                        {trend === 'neutral' && <Minus className="w-4 h-4" />}

                        <span>{diff > 0 ? '+' : ''}{formatINR(diff)} ({Math.abs(percent).toFixed(2)}%)</span>
                        <span className="text-slate-600 font-normal ml-1">vs yesterday</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PriceCard;
