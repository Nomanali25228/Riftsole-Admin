'use client';

import { useState } from 'react';
import { Plus, Trash2, ArrowUpRight, ArrowDownRight, Edit3 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useData } from '@/context/DataContext';
import AddTransactionModal from '@/components/dashboard/AddTransactionModal';
import TransactionDetailModal from '@/components/dashboard/TransactionDetailModal';

// Simple Stats Card
function StatCard({ title, value, type }) {
    const isPositive = type === 'income';
    return (
        <div className={`rounded-2xl p-4 md:p-6 shadow-sm border ${isPositive ? 'bg-green-50 border-green-100' :
                type === 'expense' ? 'bg-red-50 border-red-100' : 'bg-blue-50 border-blue-100'
            }`}>
            <p className="text-xs md:text-sm font-medium text-zinc-500">{title}</p>
            <h3 className={`mt-1 md:mt-2 text-xl md:text-3xl font-bold ${isPositive ? 'text-green-700' :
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
    const [selectedTransaction, setSelectedTransaction] = useState(null);
    const [editItem, setEditItem] = useState(null);
    const [editType, setEditType] = useState('sale');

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

    const handleEdit = (item, type) => {
        setEditItem(item);
        setEditType(type);
        setIsModalOpen(true);
    };

    const closePortal = () => {
        setIsModalOpen(false);
        setEditItem(null);
    };

    return (
        <div className="space-y-6 max-w-5xl mx-auto px-1 md:px-0">
            <AddTransactionModal
                isOpen={isModalOpen}
                onClose={closePortal}
                editItem={editItem}
                type={editType}
            />
            <TransactionDetailModal
                isOpen={!!selectedTransaction}
                onClose={() => setSelectedTransaction(null)}
                transaction={selectedTransaction?.data}
                type={selectedTransaction?.type}
            />

            {/* Header Section */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-xl md:text-2xl font-bold text-zinc-900">Dashboard</h1>
                    <p className="text-zinc-500 text-xs md:text-sm">Manage your sales and expenses simply.</p>
                </div>
                <button
                    onClick={() => {
                        setEditItem(null);
                        setIsModalOpen(true);
                    }}
                    className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 md:px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-500/30 transition-all hover:bg-red-700 hover:scale-105 active:scale-95"
                >
                    <Plus className="h-5 w-5" />
                    Add New
                </button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <StatCard title="Total Sales" value={formatCurrency(totalRevenue)} type="income" />
                <StatCard title="Total Expenses" value={formatCurrency(totalExpenses)} type="expense" />
                <StatCard title="Net Profit" value={formatCurrency(netProfit)} type="net" />
            </div>

            {/* Tabs */}
            <div className="flex gap-1 md:gap-2 border-b border-zinc-200">
                <button
                    onClick={() => setActiveTab('sales')}
                    className={`px-3 md:px-4 py-2 text-xs md:text-sm font-medium transition-colors border-b-2 ${activeTab === 'sales' ? 'border-red-600 text-red-600' : 'border-transparent text-zinc-500 hover:text-zinc-700'
                        }`}
                >
                    Sales ({filteredSales.length})
                </button>
                <button
                    onClick={() => setActiveTab('expenses')}
                    className={`px-3 md:px-4 py-2 text-xs md:text-sm font-medium transition-colors border-b-2 ${activeTab === 'expenses' ? 'border-red-600 text-red-600' : 'border-transparent text-zinc-500 hover:text-zinc-700'
                        }`}
                >
                    Expenses ({filteredExpenses.length})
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
                                    <p className="text-sm">{searchQuery ? 'No sales found matching your search.' : 'No sales recorded yet.'}</p>
                                </div>
                            ) : (
                                filteredSales.map((sale) => (
                                    <div
                                        key={sale.id}
                                        onClick={() => setSelectedTransaction({ data: sale, type: 'sale' })}
                                        className="group relative flex items-center gap-3 md:gap-4 rounded-xl border border-zinc-100 bg-white p-3 md:p-4 shadow-sm transition-all hover:shadow-md hover:border-red-100 cursor-pointer"
                                    >
                                        <div className="h-12 w-12 md:h-16 md:w-16 flex-shrink-0 overflow-hidden rounded-lg bg-zinc-100 border border-zinc-200">
                                            {sale.image ? (
                                                <img src={sale.image} alt={sale.product} className="h-full w-full object-cover" />
                                            ) : (
                                                <div className="flex h-full w-full items-center justify-center text-[10px] text-zinc-400">No Img</div>
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-semibold text-zinc-900 truncate text-sm md:text-base">{sale.product}</h4>
                                            <div className="flex flex-wrap items-center gap-1 md:gap-3 text-[10px] md:text-sm text-zinc-500 mt-0.5">
                                                <span>{sale.date}</span>
                                                <span className="hidden md:inline h-1 w-1 rounded-full bg-zinc-300"></span>
                                                <span className="px-2 py-0.5 rounded-full bg-zinc-100 text-[8px] md:text-xs font-bold uppercase tracking-wider">{sale.category}</span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-green-600 text-sm md:text-base">{formatCurrency(sale.price)}</p>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleEdit(sale, 'sale');
                                                }}
                                                className="p-2 text-zinc-400 hover:text-blue-600 transition-colors md:opacity-0 md:group-hover:opacity-100"
                                                title="Edit"
                                            >
                                                <Edit3 className="h-4 w-4" />
                                            </button>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    deleteSale(sale.id);
                                                }}
                                                className="p-2 text-zinc-400 hover:text-red-600 transition-colors md:opacity-0 md:group-hover:opacity-100"
                                                title="Delete"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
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
                                    <p className="text-sm">{searchQuery ? 'No expenses found matching your search.' : 'No expenses recorded yet.'}</p>
                                </div>
                            ) : (
                                filteredExpenses.map((expense) => (
                                    <div
                                        key={expense.id}
                                        onClick={() => setSelectedTransaction({ data: expense, type: 'expense' })}
                                        className="group relative flex items-center gap-3 md:gap-4 rounded-xl border border-zinc-100 bg-white p-3 md:p-4 shadow-sm transition-all hover:shadow-md hover:border-red-100 cursor-pointer"
                                    >
                                        <div className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-lg bg-red-50 text-red-500 flex-shrink-0">
                                            <ArrowDownRight className="h-5 w-5 md:h-6 md:w-6" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-semibold text-zinc-900 truncate text-sm md:text-base">{expense.description}</h4>
                                            <div className="flex flex-wrap items-center gap-1 md:gap-3 text-[10px] md:text-sm text-zinc-500 mt-0.5">
                                                <span>{expense.date}</span>
                                                <span className="hidden md:inline h-1 w-1 rounded-full bg-zinc-300"></span>
                                                <span className="px-2 py-0.5 rounded-full bg-zinc-100 text-[8px] md:text-xs font-bold uppercase tracking-wider">{expense.category}</span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-red-600 text-sm md:text-base">{formatCurrency(expense.amount)}</p>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleEdit(expense, 'expense');
                                                }}
                                                className="p-2 text-zinc-400 hover:text-blue-600 transition-colors md:opacity-0 md:group-hover:opacity-100"
                                                title="Edit"
                                            >
                                                <Edit3 className="h-4 w-4" />
                                            </button>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    deleteExpense(expense.id);
                                                }}
                                                className="p-2 text-zinc-400 hover:text-red-600 transition-colors md:opacity-0 md:group-hover:opacity-100"
                                                title="Delete"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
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
