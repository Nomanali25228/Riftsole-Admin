'use client';

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import { motion } from 'framer-motion';
import { useData } from '@/context/DataContext';

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="rounded-xl border border-zinc-100 bg-white px-4 py-3 shadow-xl ring-1 ring-black/5 dark:border-zinc-800 dark:bg-zinc-900">
                <p className="mb-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">{label}</p>
                {payload.map((entry, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                        <div
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: entry.color }}
                        />
                        <span className="font-medium text-zinc-600 dark:text-zinc-400">
                            {entry.name}:
                        </span>
                        <span className="font-bold text-zinc-900 dark:text-white">
                            Rs {entry.value.toLocaleString()}
                        </span>
                    </div>
                ))}
            </div>
        );
    }
    return null;
};

export default function SalesChart() {
    const { getChartData } = useData();
    const data = getChartData();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="col-span-12 lg:col-span-8 overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100 dark:bg-zinc-900 dark:ring-zinc-800"
        >
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Sales Analytics (PKR)</h3>
                    <p className="text-sm text-zinc-500">Revenue & Cost comparison</p>
                </div>
                <select className="rounded-lg border border-zinc-200 bg-transparent px-3 py-1 text-sm font-medium text-zinc-600 outline-none transition-colors hover:border-red-500 focus:border-red-500 dark:border-zinc-700 dark:text-zinc-400">
                    <option>All Range</option>
                </select>
            </div>

            <div className="h-[350px] w-full">
                {data.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={data}
                            margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
                        >
                            <defs>
                                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#bf0000" stopOpacity={0.1} />
                                    <stop offset="95%" stopColor="#bf0000" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1} />
                                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis
                                dataKey="name"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 12, fill: '#94a3b8' }}
                                dy={10}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 12, fill: '#94a3b8' }}
                                tickFormatter={(value) => `Rs ${value}`}
                                width={80}
                            />
                            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
                            <Area
                                type="monotone"
                                dataKey="sales"
                                name="Sales"
                                stroke="#bf0000"
                                strokeWidth={3}
                                fillOpacity={1}
                                fill="url(#colorSales)"
                                activeDot={{ r: 6, strokeWidth: 0, fill: '#bf0000' }}
                            />
                            <Area
                                type="monotone"
                                dataKey="cost"
                                name="Cost"
                                stroke="#ef4444"
                                strokeWidth={3}
                                strokeDasharray="5 5"
                                fillOpacity={1}
                                fill="url(#colorCost)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="flex h-full items-center justify-center text-zinc-400">
                        No data available. Add transactions to see analytics.
                    </div>
                )}
            </div>
        </motion.div>
    );
}
