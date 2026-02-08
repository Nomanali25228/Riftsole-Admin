import { DataProvider } from '@/context/DataContext';
import MainLayout from '@/components/layout/MainLayout';

export default function DashboardLayout({ children }) {
    return (
        <DataProvider>
            <MainLayout>
                {children}
            </MainLayout>
        </DataProvider>
    );
}
