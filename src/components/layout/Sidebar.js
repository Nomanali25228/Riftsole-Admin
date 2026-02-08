'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, LogOut, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const handleSignOut = () => {
        // Clear the session cookie
        document.cookie = "admin_session=; path=/; max-age=0;";
        // Redirect to login page
        router.push('/login');
    };

    return (
        <aside className="h-full w-full border-r border-red-100 bg-white shadow-xl shadow-red-500/5 backdrop-blur-xl">
            <div className="flex h-full flex-col justify-between px-4 py-6">
                <div>
                    <div className="mb-8 flex items-center gap-3 px-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-red-600 to-red-500 text-white shadow-lg shadow-red-500/30">
                            <span className="text-xl font-bold">R</span>
                        </div>
                        <span className="text-xl font-bold text-zinc-900 bg-clip-text text-transparent bg-gradient-to-r from-zinc-900 to-zinc-600">
                            Riftsole Admin
                        </span>
                    </div>

                    <nav className="space-y-1">
                        <Link href="/">
                            <div
                                className={cn(
                                    'group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200',
                                    pathname === '/'
                                        ? 'bg-red-50 text-red-600 shadow-sm'
                                        : 'text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900'
                                )}
                            >
                                <LayoutDashboard className="h-5 w-5 text-red-600" />
                                Dashboard
                            </div>
                        </Link>
                        <Link href="/trash">
                            <div
                                className={cn(
                                    'group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200',
                                    pathname === '/trash'
                                        ? 'bg-red-50 text-red-600 shadow-sm'
                                        : 'text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900'
                                )}
                            >
                                <Trash2 className="h-5 w-5 text-red-600" />
                                Trash
                            </div>
                        </Link>
                    </nav>
                </div>

                <div className="border-t border-zinc-100 pt-4">
                    <button
                        onClick={handleSignOut}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-zinc-500 transition-all hover:bg-red-50 hover:text-red-600"
                    >
                        <LogOut className="h-5 w-5" />
                        Sign Out
                    </button>
                </div>
            </div>
        </aside>
    );
}
