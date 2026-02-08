'use client';

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { motion } from 'framer-motion';

// For now, keeping static data for Content Chart as user didn't specify content inputs yet,
// but updating to PKR labels and light theme.
const data = [
    { name: 'Jan', cost: 4000, return: 2400 },
    { name: 'Feb', cost: 3000, return: 1398 },
    { name: 'Mar', cost: 2000, return: 9800 },
    { name: 'Apr', cost: 2780, return: 3908 },
    { name: 'May', cost: 1890, return: 4800 },
    { name: 'Jun', cost: 2390, return: 3800 },
];

export default function ContentChart() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="col-span-12 md:col-span-6 lg:col-span-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100"
        >
            <h3 className="mb-4 text-lg font-bold text-zinc-900">Content Performance</h3>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} tickFormatter={(val) => `Rs ${val}`} width={60} />
                        <Tooltip
                            cursor={{ fill: '#f8fafc' }}
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            formatter={(value) => `Rs ${value}`}
                        />
                        <Bar dataKey="cost" fill="#fee2e2" radius={[4, 4, 0, 0]} name="Invest" />
                        <Bar dataKey="return" fill="#ef4444" radius={[4, 4, 0, 0]} name="Return" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
}
