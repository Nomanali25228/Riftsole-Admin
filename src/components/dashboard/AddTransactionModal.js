'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, DollarSign, TrendingDown, Image as ImageIcon } from 'lucide-react';
import { useData } from '@/context/DataContext';

export default function AddTransactionModal({ isOpen, onClose, editItem = null, type = 'sale' }) {
    const { addSale, addExpense, updateSale, updateExpense } = useData();
    const [activeTab, setActiveTab] = useState(type); // 'sale' or 'expense'

    const [formData, setFormData] = useState({
        date: new Date().toISOString().split('T')[0],
        productOrDesc: '',
        amount: '',
        category: 'General',
        image: '',
        customCategory: ''
    });

    useEffect(() => {
        if (editItem) {
            setActiveTab(type);
            setFormData({
                date: editItem.date,
                productOrDesc: type === 'sale' ? editItem.product : editItem.description,
                amount: type === 'sale' ? editItem.price : editItem.amount,
                category: editItem.category,
                image: editItem.image || '',
                customCategory: '' // Handle custom category if needed
            });
        } else {
            setFormData({
                date: new Date().toISOString().split('T')[0],
                productOrDesc: '',
                amount: '',
                category: 'General',
                image: '',
                customCategory: ''
            });
        }
    }, [editItem, type, isOpen]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (activeTab === 'sale') {
            const saleData = {
                date: formData.date,
                product: formData.productOrDesc,
                price: parseFloat(formData.amount),
                category: formData.category,
                image: formData.image || ''
            };

            if (editItem) {
                updateSale(editItem.id, saleData);
            } else {
                addSale(saleData);
            }
        } else {
            const finalCategory = formData.category === 'Other' ? formData.customCategory : formData.category;
            const expenseData = {
                date: formData.date,
                description: formData.productOrDesc,
                amount: parseFloat(formData.amount),
                category: finalCategory
            };

            if (editItem) {
                updateExpense(editItem.id, expenseData);
            } else {
                addExpense(expenseData);
            }
        }
        onClose();
    };

    const handleImageChange = (e) => {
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
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white p-5 md:p-8 shadow-2xl"
                    >
                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-zinc-900 leading-tight">
                                {editItem ? 'Edit' : 'Add New'} {activeTab === 'sale' ? 'Sale' : 'Expense'}
                            </h2>
                            <button
                                onClick={onClose}
                                className="rounded-full p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 transition-colors"
                            >
                                <X className="h-6 w-6" />
                            </button>
                        </div>

                        {!editItem && (
                            <div className="mb-6 flex rounded-2xl bg-zinc-100 p-1">
                                <button
                                    onClick={() => setActiveTab('sale')}
                                    className={`flex-1 rounded-xl py-2.5 text-xs md:text-sm font-bold transition-all ${activeTab === 'sale' ? 'bg-white text-green-600 shadow-sm' : 'text-zinc-500'
                                        }`}
                                >
                                    <div className="flex items-center justify-center gap-2">
                                        <DollarSign className="h-4 w-4" />
                                        Sale
                                    </div>
                                </button>
                                <button
                                    onClick={() => setActiveTab('expense')}
                                    className={`flex-1 rounded-xl py-2.5 text-xs md:text-sm font-bold transition-all ${activeTab === 'expense' ? 'bg-white text-red-600 shadow-sm' : 'text-zinc-500'
                                        }`}
                                >
                                    <div className="flex items-center justify-center gap-2">
                                        <TrendingDown className="h-4 w-4" />
                                        Expense
                                    </div>
                                </button>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
                            <div>
                                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-500">Date</label>
                                <input
                                    type="date"
                                    required
                                    value={formData.date}
                                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                    className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none transition-all focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-500/10"
                                />
                            </div>

                            <div>
                                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-500">
                                    {activeTab === 'sale' ? 'Product Name' : 'Description'}
                                </label>
                                <input
                                    type="text"
                                    required
                                    placeholder={activeTab === 'sale' ? 'e.g. Red Leather Shoes' : 'e.g. Office Rent'}
                                    value={formData.productOrDesc}
                                    onChange={(e) => setFormData({ ...formData, productOrDesc: e.target.value })}
                                    className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none transition-all focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-500/10"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-500">Amount (PKR)</label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 font-bold">Rs</span>
                                        <input
                                            type="number"
                                            required
                                            min="0"
                                            step="0.01"
                                            value={formData.amount}
                                            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                            className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 pl-11 pr-4 py-3 text-sm font-bold text-zinc-900 outline-none transition-all focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-500/10"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-500">Category</label>
                                    {activeTab === 'sale' ? (
                                        <input
                                            type="text"
                                            placeholder="e.g. Footwear"
                                            className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none transition-all focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-500/10"
                                            value={formData.category}
                                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        />
                                    ) : (
                                        <select
                                            value={formData.category}
                                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                            className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none transition-all focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-500/10"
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
                                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-500">Custom Category</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Enter category name..."
                                        value={formData.customCategory}
                                        onChange={(e) => setFormData({ ...formData, customCategory: e.target.value })}
                                        className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none transition-all focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-500/10"
                                    />
                                </div>
                            )}

                            {activeTab === 'sale' && (
                                <div>
                                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-500">Product Image</label>
                                    <label className="flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-zinc-200 bg-zinc-50 py-4 text-zinc-500 transition-all hover:bg-zinc-100 hover:text-zinc-700">
                                        <ImageIcon className="h-6 w-6" />
                                        <span className="text-xs font-medium">{formData.image ? 'Image Selected' : 'Tap to Upload Product Image'}</span>
                                        <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                                    </label>
                                    {formData.image && (
                                        <div className="mt-4 flex justify-center">
                                            <div className="h-24 w-24 overflow-hidden rounded-2xl border-4 border-white shadow-lg shadow-zinc-200 ring-1 ring-zinc-100">
                                                <img src={formData.image} alt="Preview" className="h-full w-full object-cover" />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            <button
                                type="submit"
                                className={`mt-4 w-full rounded-2xl py-4 text-sm font-bold text-white shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98] ${activeTab === 'sale' ? 'bg-green-600 shadow-green-500/20' : 'bg-red-600 shadow-red-500/20'
                                    }`}
                            >
                                {editItem ? 'Save Changes' : `Confirm ${activeTab === 'sale' ? 'Sale' : 'Expense'}`}
                            </button>
                        </form>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
