import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { format } from 'date-fns';

const PriceChart = ({ data, metal = 'gold' }) => {
    const isGold = metal === 'gold';
    const color = isGold ? '#FBBF24' : '#94A3B8'; // Amber-400 vs Slate-400
    const gradientId = isGold ? 'colorGold' : 'colorSilver';

    if (!data || data.length === 0) {
        return (
            <div className="h-64 flex items-center justify-center text-slate-500 bg-slate-800/30 rounded-2xl border border-slate-700 border-dashed">
                No historical data available
            </div>
        );
    }

    return (
        <div className="w-full h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                            <stop offset="95%" stopColor={color} stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                    <XAxis
                        dataKey="date"
                        tickFormatter={(str) => format(new Date(str), 'dd MMM')}
                        stroke="#64748b"
                        tick={{ fill: '#64748b', fontSize: 12 }}
                        tickLine={false}
                        axisLine={false}
                        dy={10}
                    />
                    <YAxis
                        domain={['auto', 'auto']}
                        stroke="#64748b"
                        tick={{ fill: '#64748b', fontSize: 12 }}
                        tickFormatter={(val) => `₹${val / 1000}k`}
                        tickLine={false}
                        axisLine={false}
                        dx={-10}
                    />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '12px', color: '#f8fafc' }}
                        itemStyle={{ color: color }}
                        formatter={(value) => [`₹${value.toLocaleString()}`, isGold ? 'Gold' : 'Silver']}
                        labelFormatter={(label) => format(new Date(label), 'dd MMM yyyy')}
                    />
                    <Area
                        type="monotone"
                        dataKey={isGold ? 'gold' : 'silver'}
                        stroke={color}
                        strokeWidth={3}
                        fillOpacity={1}
                        fill={`url(#${gradientId})`}
                        activeDot={{ r: 6, strokeWidth: 0 }}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default PriceChart;
