'use client';

import { useState } from 'react';
import { Plus, Trash2, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useData } from '@/context/DataContext';
import AddTransactionModal from '@/components/dashboard/AddTransactionModal';

// Simple Stats Card
function StatCard({ title, value, type }) {
    const isPositive = type === 'income';
    return (
        <div className={`rounded-2xl p-6 shadow-sm border ${isPositive ? 'bg-green-50 border-green-100' :
                type === 'expense' ? 'bg-red-50 border-red-100' : 'bg-blue-50 border-blue-100'
            }`}>
            <p className="text-sm font-medium text-zinc-500">{title}</p>
            <h3 className={`mt-2 text-3xl font-bold ${isPositive ? 'text-green-700' :
                    type === 'expense' ? 'text-red-700' : 'text-blue-700'
                }`}>
                {value}
            </h3>
        </div>
    );
}

export default function Dashboard() {
    const { sales, expenses, deleteSale, deleteExpense, totalRevenue, totalExpenses, netProfit, searchQuery } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('sales'); // 'sales' or 'expenses'

    const formatCurrency = (val) => `Rs ${val.toLocaleString()}`;

    // Filtering Logic
    const filteredSales = sales.filter(item =>
        item.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const filteredExpenses = expenses.filter(item =>
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <AddTransactionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

            {/* Header Section */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-zinc-900">Dashboard</h1>
                    <p className="text-zinc-500 text-sm">Manage your sales and expenses simply.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-500/30 transition-all hover:bg-red-700 hover:scale-105 active:scale-95"
                >
                    <Plus className="h-5 w-5" />
                    Add New
                </button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <StatCard title="Total Sales" value={formatCurrency(totalRevenue)} type="income" />
                <StatCard title="Total Expenses" value={formatCurrency(totalExpenses)} type="expense" />
                <StatCard title="Net Profit" value={formatCurrency(netProfit)} type="net" />
            </div>

            {/* Tabs */}
            <div className="flex gap-2 border-b border-zinc-200">
                <button
                    onClick={() => setActiveTab('sales')}
                    className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${activeTab === 'sales' ? 'border-red-600 text-red-600' : 'border-transparent text-zinc-500 hover:text-zinc-700'
                        }`}
                >
                    Sales History ({filteredSales.length})
                </button>
                <button
                    onClick={() => setActiveTab('expenses')}
                    className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${activeTab === 'expenses' ? 'border-red-600 text-red-600' : 'border-transparent text-zinc-500 hover:text-zinc-700'
                        }`}
                >
                    Expense History ({filteredExpenses.length})
                </button>
            </div>

            {/* List Content */}
            <div className="min-h-[400px]">
                <AnimatePresence mode="wait">
                    {activeTab === 'sales' ? (
                        <motion.div
                            key="sales-list"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-3"
                        >
                            {filteredSales.length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-20 text-zinc-400">
                                    <p>{searchQuery ? 'No sales found matching your search.' : 'No sales recorded yet.'}</p>
                                </div>
                            ) : (
                                filteredSales.map((sale) => (
                                    <div key={sale.id} className="group relative flex items-center gap-4 rounded-xl border border-zinc-100 bg-white p-4 shadow-sm transition-all hover:shadow-md hover:border-red-100">
                                        <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-zinc-100 border border-zinc-200">
                                            {sale.image ? (
                                                <img src={sale.image} alt={sale.product} className="h-full w-full object-cover" />
                                            ) : (
                                                <div className="flex h-full w-full items-center justify-center text-xs text-zinc-400">No Img</div>
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-semibold text-zinc-900 truncate">{sale.product}</h4>
                                            <div className="flex items-center gap-3 text-sm text-zinc-500">
                                                <span>{sale.date}</span>
                                                <span className="h-1 w-1 rounded-full bg-zinc-300"></span>
                                                <span className="px-2 py-0.5 rounded-full bg-zinc-100 text-xs">{sale.category}</span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-green-600">{formatCurrency(sale.price)}</p>
                                        </div>
                                        <button
                                            onClick={() => deleteSale(sale.id)}
                                            className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 p-2 text-red-400 hover:text-red-600 transition-opacity"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                ))
                            )}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="expenses-list"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-3"
                        >
                            {filteredExpenses.length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-20 text-zinc-400">
                                    <p>{searchQuery ? 'No expenses found matching your search.' : 'No expenses recorded yet.'}</p>
                                </div>
                            ) : (
                                filteredExpenses.map((expense) => (
                                    <div key={expense.id} className="group relative flex items-center gap-4 rounded-xl border border-zinc-100 bg-white p-4 shadow-sm transition-all hover:shadow-md hover:border-red-100">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-50 text-red-500">
                                            <ArrowDownRight className="h-6 w-6" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-semibold text-zinc-900 truncate">{expense.description}</h4>
                                            <div className="flex items-center gap-3 text-sm text-zinc-500">
                                                <span>{expense.date}</span>
                                                <span className="h-1 w-1 rounded-full bg-zinc-300"></span>
                                                <span className="px-2 py-0.5 rounded-full bg-zinc-100 text-xs">{expense.category}</span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-red-600">{formatCurrency(expense.amount)}</p>
                                        </div>
                                        <button
                                            onClick={() => deleteExpense(expense.id)}
                                            className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 p-2 text-red-400 hover:text-red-600 transition-opacity"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                ))
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
