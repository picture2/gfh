import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { MenuItem, Category } from '../types';
import { supabase } from '../lib/supabase';

interface MenuContextType {
    items: MenuItem[];
    categories: Category[];
    addMenuItem: (item: MenuItem) => Promise<void>;
    updateMenuItem: (item: MenuItem) => Promise<void>;
    deleteMenuItem: (id: string) => Promise<void>;
    addCategory: (category: Category) => Promise<void>;
    updateCategory: (category: Category) => Promise<void>;
    deleteCategory: (id: string) => Promise<void>;
    getKCalories: (item: MenuItem, size: 'small' | 'medium' | 'large') => number;
    loading: boolean;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export const MenuProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [items, setItems] = useState<MenuItem[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);

    // Fetch Data from Supabase
    const fetchData = async () => {
        try {
            setLoading(true);
            const { data: cats, error: catError } = await supabase.from('categories').select('*');
            const { data: menuItems, error: itemError } = await supabase.from('menu_items').select('*');

            if (catError) throw catError;
            if (itemError) throw itemError;

            // Transform DB items if necessary (e.g. if snake_case in DB vs camelCase in types)
            // Assuming DB columns match keys or we map them. 
            // Based on my SQL schema: category_id needs mapping to categoryId

            const mappedItems = (menuItems || []).map((item: any) => ({
                ...item,
                categoryId: item.category_id,
                prices: item.prices // stored as jsonb, should parse automatically
            }));

            setCategories(cats || []);
            setItems(mappedItems || []);
        } catch (error) {
            console.error('Error fetching data:', error);
            // Fallback for demo if no DB connection
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const addMenuItem = async (item: MenuItem) => {
        // Optimistic update
        setItems((prev) => [...prev, item]);

        try {
            const { error } = await supabase.from('menu_items').insert({
                id: item.id,
                name: item.name,
                description: item.description,
                image: item.image,
                category_id: item.categoryId,
                prices: item.prices
            });
            if (error) throw error;
        } catch (error) {
            console.error('Error adding item:', error);
            // Revert optimistic update if needed or show toast
        }
    };

    const updateMenuItem = async (updatedItem: MenuItem) => {
        setItems((prev) => prev.map((item) => (item.id === updatedItem.id ? updatedItem : item)));

        try {
            const { error } = await supabase.from('menu_items').update({
                name: updatedItem.name,
                description: updatedItem.description,
                image: updatedItem.image,
                category_id: updatedItem.categoryId,
                prices: updatedItem.prices
            }).eq('id', updatedItem.id);

            if (error) throw error;
        } catch (error) {
            console.error('Error updating item:', error);
        }
    };

    const deleteMenuItem = async (id: string) => {
        setItems((prev) => prev.filter((item) => item.id !== id));
        try {
            const { error } = await supabase.from('menu_items').delete().eq('id', id);
            if (error) throw error;
        } catch (error) {
            console.error('Error deleting item:', error);
        }
    };

    const addCategory = async (category: Category) => {
        setCategories((prev) => [...prev, category]);
        try {
            const { error } = await supabase.from('categories').insert(category);
            if (error) throw error;
        } catch (error) {
            console.error('Error adding category:', error);
        }
    };

    const updateCategory = async (updatedCategory: Category) => {
        setCategories((prev) => prev.map((cat) => (cat.id === updatedCategory.id ? updatedCategory : cat)));
        try {
            const { error } = await supabase.from('categories').update(updatedCategory).eq('id', updatedCategory.id);
            if (error) throw error;
        } catch (error) {
            console.error('Error updating category:', error);
        }
    };

    const deleteCategory = async (id: string) => {
        setCategories((prev) => prev.filter((cat) => cat.id !== id));
        try {
            const { error } = await supabase.from('categories').delete().eq('id', id);
            if (error) throw error;
        } catch (error) {
            console.error('Error deleting category:', error);
        }
    };

    const getKCalories = (item: MenuItem, size: 'small' | 'medium' | 'large') => {
        return Math.floor(item.prices[size] * 4.5);
    };

    return (
        <MenuContext.Provider value={{
            items, categories,
            addMenuItem, updateMenuItem, deleteMenuItem,
            addCategory, updateCategory, deleteCategory,
            getKCalories, loading
        }}>
            {children}
        </MenuContext.Provider>
    );
};

export const useMenu = () => {
    const context = useContext(MenuContext);
    if (!context) throw new Error('useMenu must be used within a MenuProvider');
    return context;
};
