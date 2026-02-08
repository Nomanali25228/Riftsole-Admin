'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, DollarSign, TrendingDown, Image as ImageIcon } from 'lucide-react';
import { useData } from '@/context/DataContext';

export default function AddTransactionModal({ isOpen, onClose }) {
    const { addSale, addExpense } = useData();
    const [activeTab, setActiveTab] = useState('sale'); // 'sale' or 'expense'

    const [formData, setFormData] = useState({
        date: new Date().toISOString().split('T')[0],
        productOrDesc: '',
        amount: '',
        category: 'General',
        image: '', // URL or base64 placeholder
        customCategory: '' // for Other
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (activeTab === 'sale') {
            addSale({
                date: formData.date,
                product: formData.productOrDesc, // Description/Product Name
                price: parseFloat(formData.amount),
                category: formData.category,
                image: formData.image || '' // Optional for now
            });
        } else {
            const finalCategory = formData.category === 'Other' ? formData.customCategory : formData.category;
            addExpense({
                date: formData.date,
                description: formData.productOrDesc,
                amount: parseFloat(formData.amount),
                category: finalCategory
            });
        }
        onClose();
        // Reset minimal form data
        setFormData({ ...formData, productOrDesc: '', amount: '', image: '', customCategory: '' });
    };

    const handleImageChange = (e) => {
        // Basic image upload handling to convert file to URL for display (DataURL)
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData({ ...formData, image: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-6 shadow-xl ring-1 ring-zinc-100"
                    >
                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-zinc-900">Add New Transaction</h2>
                            <button
                                onClick={onClose}
                                className="rounded-full p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="mb-6 flex rounded-xl bg-zinc-100 p-1">
                            <button
                                onClick={() => setActiveTab('sale')}
                                className={`flex-1 rounded-lg py-2 text-sm font-semibold transition-all ${activeTab === 'sale'
                                    ? 'bg-white text-green-600 shadow-sm'
                                    : 'text-zinc-500 hover:text-zinc-700'
                                    }`}
                            >
                                <div className="flex items-center justify-center gap-2">
                                    <DollarSign className="h-4 w-4" />
                                    Add Sale
                                </div>
                            </button>
                            <button
                                onClick={() => setActiveTab('expense')}
                                className={`flex-1 rounded-lg py-2 text-sm font-semibold transition-all ${activeTab === 'expense'
                                    ? 'bg-white text-red-600 shadow-sm'
                                    : 'text-zinc-500 hover:text-zinc-700'
                                    }`}
                            >
                                <div className="flex items-center justify-center gap-2">
                                    <TrendingDown className="h-4 w-4" />
                                    Add Expense
                                </div>
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="mb-1 block text-sm font-medium text-zinc-700">Date</label>
                                <input
                                    type="date"
                                    required
                                    value={formData.date}
                                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                    className="w-full rounded-xl border border-zinc-200 px-4 py-2.5 text-sm outline-none focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-zinc-700">
                                    {activeTab === 'sale' ? 'Product Name' : 'Description'}
                                </label>
                                <input
                                    type="text"
                                    required
                                    placeholder={activeTab === 'sale' ? 'Enter product name...' : 'Enter expense description...'}
                                    value={formData.productOrDesc}
                                    onChange={(e) => setFormData({ ...formData, productOrDesc: e.target.value })}
                                    className="w-full rounded-xl border border-zinc-200 px-4 py-2.5 text-sm outline-none focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-zinc-700">Amount (PKR)</label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 font-medium">Rs</span>
                                        <input
                                            type="number"
                                            required
                                            min="0"
                                            step="0.01"
                                            value={formData.amount}
                                            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                            className="w-full rounded-xl border border-zinc-200 pl-10 pr-4 py-2.5 text-sm outline-none focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-zinc-700">Category</label>
                                    {activeTab === 'sale' ? (
                                        <input
                                            type="text"
                                            placeholder="Enter category..."
                                            className="w-full rounded-xl border border-zinc-200 px-4 py-2.5 text-sm outline-none focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
                                            value={formData.category}
                                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        />
                                    ) : (
                                        <select
                                            value={formData.category}
                                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                            className="w-full rounded-xl border border-zinc-200 px-4 py-2.5 text-sm outline-none focus:border-red-500 focus:ring-4 focus:ring-red-500/10 bg-white"
                                        >
                                            <option value="Ads">Ads</option>
                                            <option value="Domains">Domains</option>
                                            <option value="Custom Card">Custom Card</option>
                                            <option value="Other">Other (Custom)</option>
                                        </select>
                                    )}
                                </div>
                            </div>

                            {activeTab === 'expense' && formData.category === 'Other' && (
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-zinc-700">Custom Category Name</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Enter category name..."
                                        value={formData.customCategory}
                                        onChange={(e) => setFormData({ ...formData, customCategory: e.target.value })}
                                        className="w-full rounded-xl border border-zinc-200 px-4 py-2.5 text-sm outline-none focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
                                    />
                                </div>
                            )}

                            {activeTab === 'sale' && (
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-zinc-700">Product Image</label>
                                    <div className="flex items-center gap-2">
                                        <label className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 py-3 text-sm font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-700">
                                            <ImageIcon className="h-4 w-4" />
                                            {formData.image ? 'Change Image' : 'Upload Image'}
                                            <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                                        </label>
                                    </div>
                                    {formData.image && (
                                        <div className="mt-2 h-20 w-20 overflow-hidden rounded-lg border border-zinc-200">
                                            <img src={formData.image} alt="Preview" className="h-full w-full object-cover" />
                                        </div>
                                    )}
                                </div>
                            )}

                            <button
                                type="submit"
                                className={`mt-6 w-full rounded-xl py-3 text-sm font-bold text-white shadow-lg transition-transform active:scale-[0.98] ${activeTab === 'sale'
                                    ? 'bg-gradient-to-r from-green-600 to-green-500 shadow-green-500/20'
                                    : 'bg-gradient-to-r from-red-600 to-red-500 shadow-red-500/20'
                                    }`}
                            >
                                {activeTab === 'sale' ? 'Add Sale Record' : 'Add Expense Record'}
                            </button>
                        </form>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
