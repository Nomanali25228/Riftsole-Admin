'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { motion } from 'framer-motion';
import { useData } from '@/context/DataContext';

export default function ExpenseChart() {
    const { expenses, totalExpenses } = useData();

    // Aggregate expenses by category
    const categoryMap = {};
    expenses.forEach(exp => {
        if (!categoryMap[exp.category]) categoryMap[exp.category] = 0;
        categoryMap[exp.category] += exp.amount;
    });

    // Convert to array and assign colors
    const colors = ['#bf0000', '#ef4444', '#f87171', '#fca5a5', '#fecaca', '#fee2e2'];
    const data = Object.keys(categoryMap).map((cat, index) => ({
        name: cat,
        value: categoryMap[cat],
        color: colors[index % colors.length]
    }));

    const formatCurrency = (val) => `Rs ${val.toLocaleString()}`;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="col-span-12 md:col-span-6 lg:col-span-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100"
        >
            <h3 className="mb-4 text-lg font-bold text-zinc-900">Expense Breakdown</h3>
            <div className="h-[300px] w-full">
                {expenses.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                ))}
                            </Pie>
                            <Tooltip
                                formatter={(value) => formatCurrency(value)}
                                contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                itemStyle={{ color: '#000' }}
                            />
                            <Legend verticalAlign="bottom" height={36} iconType="circle" />
                        </PieChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="flex h-full items-center justify-center text-zinc-400 text-sm">
                        No expenses recorded yet.
                    </div>
                )}
            </div>
            <div className="mt-4 text-center">
                <p className="text-sm font-medium text-zinc-500">Total Expenses</p>
                <p className="text-2xl font-bold text-zinc-900">{formatCurrency(totalExpenses)}</p>
            </div>
        </motion.div>
    );
}
