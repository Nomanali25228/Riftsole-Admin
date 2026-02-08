'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Tag, CreditCard, ShoppingBag, ArrowDownRight, Trash2, Hash } from 'lucide-react';

export default function TransactionDetailModal({ isOpen, onClose, transaction, type }) {
    if (!isOpen || !transaction) return null;

    const formatCurrency = (val) => `Rs ${val?.toLocaleString() || '0'}`;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-end justify-center p-0 md:items-center md:p-4">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-zinc-900/60 backdrop-blur-md"
                />

                {/* Modal Container */}
                <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 100 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    className="relative w-full max-w-lg overflow-hidden rounded-t-[2rem] bg-white shadow-2xl md:rounded-[2rem] max-h-[95vh] flex flex-col"
                >
                    {/* Mobile Handle (Visual element only) */}
                    <div className="mx-auto mt-3 h-1.5 w-12 rounded-full bg-zinc-200 md:hidden" />

                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-zinc-100 p-5 md:p-6">
                        <h2 className="text-lg font-bold text-zinc-900 md:text-xl uppercase tracking-tight">Transaction Detail</h2>
                        <button
                            onClick={onClose}
                            className="rounded-full p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 transition-colors"
                        >
                            <X className="h-5 w-5 md:h-6 md:w-6" />
                        </button>
                    </div>

                    {/* Body Content (Scrollable) */}
                    <div className="overflow-y-auto p-5 md:p-8">
                        {/* Header / Main Info */}
                        <div className="flex flex-col items-center text-center mb-8">
                            <div className={`mb-4 flex h-24 w-24 items-center justify-center rounded-[2rem] shadow-lg ${type === 'sale' ? 'bg-green-100 text-green-600 shadow-green-200/50' : 'bg-red-100 text-red-600 shadow-red-200/50'
                                }`}>
                                {type === 'sale' ? (
                                    transaction.image ? (
                                        <img src={transaction.image} alt="Product" className="h-full w-full object-cover rounded-[2rem]" />
                                    ) : (
                                        <ShoppingBag className="h-10 w-10 text-green-600" />
                                    )
                                ) : (
                                    <ArrowDownRight className="h-10 w-10" />
                                )}
                            </div>
                            <h3 className="text-xl md:text-2xl font-black text-zinc-900 leading-tight">
                                {type === 'sale' ? transaction.product : transaction.description}
                            </h3>
                            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-4 py-2 text-white shadow-xl">
                                <p className="text-lg md:text-xl font-bold">
                                    {formatCurrency(type === 'sale' ? transaction.price : transaction.amount)}
                                </p>
                            </div>
                        </div>

                        {/* Details Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                            <div className="rounded-2xl border border-zinc-100 bg-zinc-50/50 p-4 transition-colors hover:bg-zinc-50">
                                <div className="flex items-center gap-2 text-zinc-400 mb-1">
                                    <Calendar className="h-3.5 w-3.5" />
                                    <span className="text-[10px] font-black uppercase tracking-widest">Transaction Date</span>
                                </div>
                                <p className="text-sm font-bold text-zinc-900">{transaction.date}</p>
                            </div>

                            <div className="rounded-2xl border border-zinc-100 bg-zinc-50/50 p-4 transition-colors hover:bg-zinc-50">
                                <div className="flex items-center gap-2 text-zinc-400 mb-1">
                                    <Tag className="h-3.5 w-3.5" />
                                    <span className="text-[10px] font-black uppercase tracking-widest">Category Type</span>
                                </div>
                                <p className="text-sm font-bold text-zinc-900">{transaction.category}</p>
                            </div>

                        </div>
                    </div>

                    {/* Footer */}
                    <div className="border-t border-zinc-100 p-5 md:p-6 bg-white shrink-0">
                        <button
                            onClick={onClose}
                            className="w-full rounded-2xl bg-gradient-to-r from-zinc-900 to-zinc-800 py-4 text-sm font-black text-white shadow-xl shadow-zinc-200 transition-all hover:scale-[1.01] active:scale-[0.98]"
                        >
                            DONE • CLOSE
                        </button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
