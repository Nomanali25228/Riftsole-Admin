'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const DataContext = createContext();

export function DataProvider({ children }) {
    // Check for hydration
    const [isClient, setIsClient] = useState(false);

    // Sales State (Empty initial state)
    const [sales, setSales] = useState([]);
    // Expenses State (Empty initial state)
    const [expenses, setExpenses] = useState([]);
    // Deleted Items State (Trash)
    const [deletedItems, setDeletedItems] = useState([]);
    // Search State
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        setIsClient(true);
        const savedSales = localStorage.getItem('bata_sales');
        const savedExpenses = localStorage.getItem('bata_expenses');
        const savedDeleted = localStorage.getItem('bata_deleted');

        if (savedSales) setSales(JSON.parse(savedSales));
        if (savedExpenses) setExpenses(JSON.parse(savedExpenses));
        if (savedDeleted) setDeletedItems(JSON.parse(savedDeleted));
    }, []);

    useEffect(() => {
        if (isClient) {
            localStorage.setItem('bata_sales', JSON.stringify(sales));
            localStorage.setItem('bata_expenses', JSON.stringify(expenses));
            localStorage.setItem('bata_deleted', JSON.stringify(deletedItems));
        }
    }, [sales, expenses, deletedItems, isClient]);

    const addSale = (saleData) => {
        const newSale = {
            id: uuidv4(),
            ...saleData,
            price: parseFloat(saleData.price)
        };
        setSales(prev => [newSale, ...prev]); // Add to top
    };

    const addExpense = (expenseData) => {
        const newExpense = {
            id: uuidv4(),
            ...expenseData,
            amount: parseFloat(expenseData.amount)
        };
        setExpenses(prev => [newExpense, ...prev]); // Add to top
    };

    const updateSale = (id, updatedData) => {
        setSales(prev => prev.map(item => item.id === id ? { ...item, ...updatedData, price: parseFloat(updatedData.price) } : item));
    };

    const updateExpense = (id, updatedData) => {
        setExpenses(prev => prev.map(item => item.id === id ? { ...item, ...updatedData, amount: parseFloat(updatedData.amount) } : item));
    };

    const deleteSale = (id) => {
        const itemToDelete = sales.find(item => item.id === id);
        if (itemToDelete) {
            setSales(prev => prev.filter(item => item.id !== id));
            setDeletedItems(prev => [{ ...itemToDelete, type: 'sale', deletedAt: new Date().toISOString() }, ...prev]);
        }
    };

    const deleteExpense = (id) => {
        const itemToDelete = expenses.find(item => item.id === id);
        if (itemToDelete) {
            setExpenses(prev => prev.filter(item => item.id !== id));
            setDeletedItems(prev => [{ ...itemToDelete, type: 'expense', deletedAt: new Date().toISOString() }, ...prev]);
        }
    };

    const permanentDelete = (id) => {
        setDeletedItems(prev => prev.filter(item => item.id !== id));
    };

    const restoreItem = (id) => {
        const itemToRestore = deletedItems.find(item => item.id === id);
        if (itemToRestore) {
            // Remove from trash
            setDeletedItems(prev => prev.filter(item => item.id !== id));

            // Add back to correct list
            const restoredItem = { ...itemToRestore };
            delete restoredItem.type;
            delete restoredItem.deletedAt;

            if (itemToRestore.type === 'sale') {
                setSales(prev => [restoredItem, ...prev]);
            } else {
                setExpenses(prev => [restoredItem, ...prev]);
            }
        }
    };

    // Calculations
    const totalRevenue = sales.reduce((sum, item) => sum + item.price, 0);
    const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
    const netProfit = totalRevenue - totalExpenses;

    return (
        <DataContext.Provider value={{
            sales,
            expenses,
            deletedItems,
            addSale,
            addExpense,
            updateSale,
            updateExpense,
            deleteSale,
            deleteExpense,
            permanentDelete,
            restoreItem,
            totalRevenue,
            totalExpenses,
            netProfit,
            searchQuery,
            setSearchQuery
        }}>
            {children}
        </DataContext.Provider>
    );
}

export const useData = () => useContext(DataContext);
