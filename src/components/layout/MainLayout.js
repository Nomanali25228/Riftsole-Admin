'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';

export default function MainLayout({ children }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-zinc-50 text-foreground overflow-hidden">
            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar Container */}
            {/* 
         - Mobile: Fixed, slide-in, high z-index
         - Desktop: Static (part of flex layout), visible
      */}
            <div className={`
        fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 ease-in-out md:translate-x-0 md:relative md:flex md:w-64 md:flex-col
        ${isSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}
      `}>
                <div className="relative h-full flex flex-col bg-white">
                    {/* Close button for Mobile - absolute positioned inside the sidebar */}
                    <button
                        onClick={() => setIsSidebarOpen(false)}
                        className="absolute right-4 top-4 z-50 rounded-full p-2 text-zinc-400 hover:bg-zinc-100 md:hidden"
                    >
                        <X className="h-5 w-5" />
                    </button>
                    <Sidebar />
                </div>
            </div>

            <div className="flex w-full min-w-0 flex-1 flex-col transition-all duration-300 h-screen overflow-y-auto">
                <Header onMenuClick={() => setIsSidebarOpen(true)} />
                <main className="flex-1 p-4 md:p-8 pt-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
