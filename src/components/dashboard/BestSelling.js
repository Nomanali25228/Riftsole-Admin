'use client';

import { motion } from 'framer-motion';
import { MoreHorizontal } from 'lucide-react';

const products = [
    {
        id: 1,
        name: 'Bata Sports Runner',
        category: 'Running',
        price: 4500,
        sales: 1234,
        profit: '+Rs 50,000',
        status: 'In Stock',
        color: 'bg-red-50 text-red-600',
    },
    {
        id: 2,
        name: 'Red Label Formal',
        category: 'Formal',
        price: 9000,
        sales: 956,
        profit: '+Rs 34,000',
        status: 'Low Stock',
        color: 'bg-yellow-50 text-yellow-600',
    },
    {
        id: 3,
        name: 'Comfort Walk V2',
        category: 'Casual',
        price: 3599,
        sales: 856,
        profit: '+Rs 21,000',
        status: 'In Stock',
        color: 'bg-green-50 text-green-600',
    },
    {
        id: 4,
        name: 'Leather Boots',
        category: 'Boots',
        price: 12500,
        sales: 645,
        profit: '+Rs 45,000',
        status: 'Out of Stock',
        color: 'bg-zinc-50 text-zinc-600',
    },
    {
        id: 5,
        name: 'Urban Sneakers',
        category: 'Sneakers',
        price: 6000,
        sales: 450,
        profit: '+Rs 12,000',
        status: 'In Stock',
        color: 'bg-blue-50 text-blue-600',
    },
];

export default function BestSelling() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="col-span-12 lg:col-span-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100"
        >
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-bold text-zinc-900">Best Selling</h3>
                    <p className="text-sm text-zinc-500">Top 5 Products</p>
                </div>
                <button className="rounded-full p-2 hover:bg-zinc-100">
                    <MoreHorizontal className="h-5 w-5 text-zinc-400" />
                </button>
            </div>

            <div className="space-y-4">
                {products.map((product) => (
                    <div
                        key={product.id}
                        className="group flex items-center justify-between rounded-xl p-3 transition-colors hover:bg-zinc-50"
                    >
                        <div className="flex items-center gap-4">
                            <div className="h-10 w-10 flex-shrink-0 animate-pulse rounded-lg bg-zinc-200" />
                            <div>
                                <p className="text-sm font-semibold text-zinc-900">
                                    {product.name}
                                </p>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-zinc-500">{product.category}</span>
                                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${product.color}`}>
                                        {product.status}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-sm font-bold text-zinc-900">Rs {product.price.toLocaleString()}</p>
                            <p className="text-xs font-semibold text-green-600">{product.profit}</p>
                        </div>
                    </div>
                ))}
            </div>

            <button className="mt-6 w-full rounded-xl border border-zinc-200 py-3 text-sm font-semibold text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-900">
                View All Products
            </button>
        </motion.div>
    );
}
