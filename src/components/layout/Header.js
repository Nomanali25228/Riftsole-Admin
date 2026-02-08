'use client';

import { Bell, Search, Menu } from 'lucide-react';
import { useData } from '@/context/DataContext';

export default function Header({ onMenuClick }) {
    const { searchQuery, setSearchQuery } = useData();

    return (
        <header className="sticky top-0 z-30 flex h-20 w-full items-center justify-between border-b border-zinc-200/50 bg-white/80 px-4 py-4 backdrop-blur-xl transition-all md:px-8">
            <div className="flex items-center gap-2 md:gap-4 flex-1">
                {/* Mobile Menu Button */}
                <button
                    onClick={onMenuClick}
                    className="rounded-xl p-2 text-zinc-500 hover:bg-zinc-100 md:hidden flex-shrink-0"
                >
                    <Menu className="h-6 w-6" />
                </button>

                <div className="relative flex-1 max-w-xs md:max-w-none">
                    <Search className="absolute left-3 md:left-4 top-1/2 h-4 w-4 md:h-5 md:w-5 -translate-y-1/2 text-zinc-400" />
                    <input
                        type="text"
                        placeholder="Search..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full rounded-2xl border border-zinc-200 bg-white py-2 md:py-3 pl-10 md:pl-12 pr-4 text-xs md:text-sm font-medium text-zinc-600 shadow-sm transition-all focus:border-red-500 focus:outline-none focus:ring-4 focus:ring-red-500/10 md:w-96"
                    />
                </div>
            </div>

            <div className="flex items-center gap-2 md:gap-6 ml-4">
                <button className="relative rounded-full p-2 md:p-2.5 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 ring-1 ring-transparent hover:ring-zinc-200">
                    <Bell className="h-5 w-5 md:h-6 md:w-6" />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
                </button>

                <div className="flex items-center gap-2 md:gap-4 pl-2 md:pl-6 border-l border-zinc-200">
                    <div className="flex h-9 w-9 md:h-11 md:w-11 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-red-500 text-white shadow-lg shadow-red-500/20 ring-2 md:ring-4 ring-red-50 transition-transform hover:scale-105 cursor-pointer">
                        <span className="text-xs md:text-sm font-bold">R</span>
                    </div>
                </div>
            </div>
        </header>
    );
}
