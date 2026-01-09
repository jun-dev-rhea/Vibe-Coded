import React, { useState } from 'react';
import { MapPin, ChevronDown } from 'lucide-react';
import { CITIES } from '../config';

const CitySelector = ({ selectedCity, onCityChange }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="relative z-50">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-slate-800/80 backdrop-blur border border-slate-700 rounded-full text-slate-200 hover:bg-slate-700 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            >
                <MapPin className="w-4 h-4 text-amber-500" />
                <span className="font-medium mr-1">{selectedCity}</span>
                <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 z-40"
                        onClick={() => setIsOpen(false)}
                    />
                    <div className="absolute top-full mt-2 w-48 py-2 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl z-50 max-h-64 overflow-y-auto scrollbar-hide">
                        {CITIES.map((city) => (
                            <button
                                key={city}
                                className={`w-full px-4 py-2 text-left text-sm transition-colors
                  ${selectedCity === city
                                        ? 'bg-amber-500/10 text-amber-400'
                                        : 'text-slate-300 hover:bg-slate-700'}
                `}
                                onClick={() => {
                                    onCityChange(city);
                                    setIsOpen(false);
                                }}
                            >
                                {city}
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default CitySelector;
