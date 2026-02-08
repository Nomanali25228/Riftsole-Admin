'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, RotateCcw } from 'lucide-react';
import { useData } from '@/context/DataContext';

export default function TrashPage() {
    const { deletedItems, permanentDelete, restoreItem } = useData();

    const formatCurrency = (val) => `Rs ${val?.toLocaleString() || '0'}`;

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-zinc-900">Trash</h1>
                    <p className="text-zinc-500 text-sm">Manage deleted items. Restore them or delete permanently.</p>
                </div>
            </div>

            <div className="min-h-[400px]">
                <AnimatePresence mode="popLayout">
                    {deletedItems.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 text-zinc-400">
                            <Trash2 className="h-12 w-12 text-zinc-200 mb-4" />
                            <p>Trash is empty.</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {deletedItems.map((item) => (
                                <motion.div
                                    key={item.id}
                                    layout
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="group relative flex items-center gap-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4 shadow-sm transition-all"
                                >
                                    <div className={`flex h-12 w-12 items-center justify-center rounded-lg overflow-hidden ${item.type === 'sale' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                                        }`}>
                                        {item.type === 'sale' ? (
                                            item.image ? (
                                                <img src={item.image} alt="Product" className="h-full w-full object-cover" />
                                            ) : (
                                                <span className="text-xs font-bold">SALE</span>
                                            )
                                        ) : (
                                            item.image ? (
                                                <img src={item.image} alt="Expense" className="h-full w-full object-cover" />
                                            ) : (
                                                <span className="text-xs font-bold">EXP</span>
                                            )
                                        )}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${item.type === 'sale' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                                }`}>
                                                {item.type}
                                            </span>
                                            <h4 className="font-semibold text-zinc-700 truncate line-through decoration-zinc-400">
                                                {item.product || item.description}
                                            </h4>
                                        </div>
                                        <div className="flex items-center gap-3 text-sm text-zinc-400 mt-1">
                                            <span>Deleted: {item.deletedAt ? new Date(item.deletedAt).toLocaleDateString() : 'Unknown'}</span>
                                            <span className="h-1 w-1 rounded-full bg-zinc-300"></span>
                                            <span>{item.category}</span>
                                        </div>
                                    </div>

                                    <div className="text-right mr-2 md:mr-8 shrink-0">
                                        <p className="font-bold text-zinc-500 line-through">
                                            {formatCurrency(item.price || item.amount)}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-2 shrink-0">
                                        <button
                                            onClick={() => restoreItem(item.id)}
                                            className="rounded-lg p-2 text-blue-600 hover:bg-blue-100 transition-colors"
                                            title="Restore"
                                        >
                                            <RotateCcw className="h-5 w-5" />
                                        </button>
                                        <button
                                            onClick={() => permanentDelete(item.id)}
                                            className="rounded-lg p-2 text-red-600 hover:bg-red-100 transition-colors"
                                            title="Permanently Delete"
                                        >
                                            <Trash2 className="h-5 w-5" />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
