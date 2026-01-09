import React, { useState, useEffect } from 'react';
import { ArrowUpRight, ShieldCheck, History } from 'lucide-react';
import { fetchLivePrices, fetchHistoryData } from './services/api';
import PriceCard from './components/PriceCard';
import CitySelector from './components/CitySelector';
import Calculator from './components/Calculator';
import PriceChart from './components/PriceChart';
import { CONFIG } from './config';

function App() {
  const [city, setCity] = useState('Mumbai');
  const [prices, setPrices] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [chartMetal, setChartMetal] = useState('gold');

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [priceData, historyData] = await Promise.all([
          fetchLivePrices(city),
          fetchHistoryData(city)
        ]);
        setPrices(priceData);
        setHistory(historyData);
      } catch (err) {
        console.error("Failed to load data", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();

    // Refresh every 5 minutes (Real API shouldn't be spammed)
    const interval = setInterval(loadData, 300000);
    return () => clearInterval(interval);
  }, [city]);

  return (
    <div className="min-h-screen bg-slate-900 pb-20">

      {/* Dynamic Background Mesh */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[1000px] h-[500px] bg-indigo-900/20 rounded-full blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: '4s' }}></div>
        <div className="absolute bottom-0 right-1/4 w-[800px] h-[600px] bg-amber-900/10 rounded-full blur-[100px] mix-blend-screen"></div>
      </div>

      {/* Header */}
      <header className="relative z-50 border-b border-white/5 bg-slate-900/50 backdrop-blur-md sticky top-0">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/20">
              <span className="text-xl font-bold text-slate-900">G</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">GoldRate<span className="text-amber-400">India</span></h1>
              <p className="text-xs text-slate-400 font-medium">Live Bullion Tracker</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* API Status Indicator */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/20">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              <span className="text-xs font-medium text-emerald-400 tracking-wide">
                {CONFIG.API_KEY ? 'Live API Connected' : 'Demo Mode'}
              </span>
            </div>

            <CitySelector selectedCity={city} onCityChange={setCity} />
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-8 space-y-8">

        {/* Price Cards Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <PriceCard
            title="Gold (24K)"
            price={prices?.gold?.price_24k}
            previousPrice={loading ? null : (prices?.gold?.price_24k - 250)} // Simulating yesterday's price for demo trend
            unit="per 10 Grams"
            color="gold"
            loading={loading}
          />
          <PriceCard
            title="Gold (22K)"
            price={prices?.gold?.price_22k}
            previousPrice={loading ? null : (prices?.gold?.price_22k - 220)}
            unit="per 10 Grams"
            color="gold"
            loading={loading}
          />
          <PriceCard
            title="Silver"
            price={prices?.silver?.price_1kg}
            previousPrice={loading ? null : (prices?.silver?.price_1kg + 150)}
            unit="per 1 Kg"
            color="silver"
            loading={loading}
          />
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart Section */}
          <div className="lg:col-span-2 bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-slate-700/50 rounded-lg text-slate-300">
                  <History className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-medium text-white">Price History</h3>
              </div>

              <div className="flex bg-slate-900 rounded-lg p-1 text-xs font-medium">
                <button
                  onClick={() => setChartMetal('gold')}
                  className={`px-4 py-1.5 rounded transition-all ${chartMetal === 'gold' ? 'bg-amber-500 text-slate-900 shadow' : 'text-slate-400 hover:text-white'}`}
                >
                  Gold
                </button>
                <button
                  onClick={() => setChartMetal('silver')}
                  className={`px-4 py-1.5 rounded transition-all ${chartMetal === 'silver' ? 'bg-slate-500 text-white shadow' : 'text-slate-400 hover:text-white'}`}
                >
                  Silver
                </button>
              </div>
            </div>

            <PriceChart data={history} metal={chartMetal} />
          </div>

          {/* Calculator Section */}
          <div className="lg:col-span-1">
            <Calculator currentRates={prices} />
          </div>
        </section>

      </main>
    </div>
  );
}

export default App;
