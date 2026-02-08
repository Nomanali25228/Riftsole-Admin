'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function KPICard({ title, value, change, isPositive, icon: Icon, color }) {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100 transition-shadow hover:shadow-md"
        >
            <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-10 ${color}`}></div>

            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-zinc-500">{title}</p>
                    <h3 className="mt-2 text-3xl font-bold text-zinc-900">
                        {value}
                    </h3>
                </div>
                <div className={`rounded-xl p-3 shadow-sm ${color.replace('bg-', 'bg-opacity-20 text-')}`}>
                    {/* Using a trick to get text color from bg class, or defaulting */}
                    <Icon className="h-6 w-6 text-zinc-700" />
                </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
                <span
                    className={`flex items-center text-sm font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'
                        }`}
                >
                    {isPositive ? <ArrowUpRight className="mr-1 h-4 w-4" /> : <ArrowDownRight className="mr-1 h-4 w-4" />}
                    {change}%
                </span>
                <span className="text-sm text-zinc-400">vs last month</span>
            </div>
        </motion.div>
    );
}
