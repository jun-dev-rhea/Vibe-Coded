import React, { useState, useEffect } from 'react';
import { Calculator as CalcIcon, RefreshCw } from 'lucide-react';

const Calculator = ({ currentRates }) => {
    const [weight, setWeight] = useState(10); // grams
    const [metal, setMetal] = useState('gold24k'); // gold24k, gold22k, silver
    const [totalPrice, setTotalPrice] = useState(0);

    useEffect(() => {
        if (!currentRates) return;

        let ratePerGram = 0;
        if (metal === 'gold24k') ratePerGram = currentRates.gold.price_24k / 10;
        if (metal === 'gold22k') ratePerGram = currentRates.gold.price_22k / 10;
        if (metal === 'silver') ratePerGram = currentRates.silver.price_1kg / 1000;

        setTotalPrice(weight * ratePerGram);
    }, [weight, metal, currentRates]);

    const formatINR = (value) =>
        new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

    return (
        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-2 mb-6 text-slate-200">
                <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
                    <CalcIcon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-medium">Quick Calculator</h3>
            </div>

            <div className="space-y-4">
                {/* Metal Selection */}
                <div className="grid grid-cols-3 gap-2 bg-slate-900/50 p-1 rounded-xl">
                    {[
                        { id: 'gold24k', label: 'Gold 24K' },
                        { id: 'gold22k', label: 'Gold 22K' },
                        { id: 'silver', label: 'Silver' }
                    ].map((m) => (
                        <button
                            key={m.id}
                            onClick={() => setMetal(m.id)}
                            className={`py-2 px-3 rounded-lg text-xs font-medium transition-all
                ${metal === m.id
                                    ? 'bg-slate-700 text-white shadow'
                                    : 'text-slate-400 hover:text-slate-200'}
              `}
                        >
                            {m.label}
                        </button>
                    ))}
                </div>

                {/* Weight Input */}
                <div>
                    <label className="text-slate-400 text-xs uppercase tracking-wider font-semibold ml-1">Weight (Grams)</label>
                    <div className="mt-1 relative">
                        <input
                            type="number"
                            value={weight}
                            onChange={(e) => {
                                const val = e.target.value;
                                if (val === '') setWeight('');
                                else setWeight(parseFloat(val));
                            }}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                        />
                        <span className="absolute right-4 top-3.5 text-slate-500 text-sm font-medium pointer-events-none select-none">gm</span>
                    </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-slate-700/50" />

                {/* Result */}
                <div>
                    <label className="text-slate-400 text-xs uppercase tracking-wider font-semibold ml-1">Estimated Price</label>
                    <div className="mt-1 flex items-center justify-between bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-3">
                        <span className="text-emerald-400 font-bold text-xl">{formatINR(totalPrice)}</span>
                        <span className="text-emerald-500/50 text-xs">Based on live rates</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Calculator;
