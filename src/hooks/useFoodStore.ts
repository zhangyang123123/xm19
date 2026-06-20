import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { FoodItem, SortType, Category } from '@/types';
import { generateId, getTodayStr } from '@/utils/dateUtils';

interface FoodState {
  items: FoodItem[];
  searchQuery: string;
  selectedCategory: Category | null;
  sortType: SortType;
  showUsedUp: boolean;

  addItem: (data: Omit<FoodItem, 'id' | 'createdAt' | 'updatedAt' | 'usedUp'>) => void;
  updateItem: (id: string, data: Partial<FoodItem>) => void;
  deleteItem: (id: string) => void;
  toggleUsedUp: (id: string) => void;

  setSearchQuery: (q: string) => void;
  setSelectedCategory: (c: Category | null) => void;
  setSortType: (s: SortType) => void;
  setShowUsedUp: (v: boolean) => void;

  clearAll: () => void;
}

export const useFoodStore = create<FoodState>()(
  persist(
    (set, get) => ({
      items: [],
      searchQuery: '',
      selectedCategory: null,
      sortType: 'purchaseDate',
      showUsedUp: false,

      addItem: (data) => {
        const now = new Date().toISOString();
        const newItem: FoodItem = {
          ...data,
          id: generateId(),
          usedUp: false,
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({ items: [newItem, ...state.items] }));
      },

      updateItem: (id, data) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, ...data, updatedAt: new Date().toISOString() } : item
          ),
        }));
      },

      deleteItem: (id) => {
        set((state) => ({ items: state.items.filter((item) => item.id !== id) }));
      },

      toggleUsedUp: (id) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id
              ? { ...item, usedUp: !item.usedUp, updatedAt: new Date().toISOString() }
              : item
          ),
        }));
      },

      setSearchQuery: (q) => set({ searchQuery: q }),
      setSelectedCategory: (c) => set({ selectedCategory: c }),
      setSortType: (s) => set({ sortType: s }),
      setShowUsedUp: (v) => set({ showUsedUp: v }),

      clearAll: () => set({ items: [] }),
    }),
    {
      name: 'kitchen-inventory-storage',
    }
  )
);

export function useFilteredItems() {
  const { items, searchQuery, selectedCategory, sortType, showUsedUp } = useFoodStore();

  let result = items.filter((item) => {
    if (!showUsedUp && item.usedUp) return false;
    if (searchQuery && !item.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (selectedCategory && item.category !== selectedCategory) return false;
    return true;
  });

  result.sort((a, b) => {
    if (sortType === 'purchaseDate') {
      return new Date(b.purchaseDate).getTime() - new Date(a.purchaseDate).getTime();
    } else {
      return new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime();
    }
  });

  return result;
}

export function useAlertItems() {
  const { items } = useFoodStore();
  return items
    .filter((item) => !item.usedUp)
    .filter((item) => {
      const today = new Date(getTodayStr()).getTime();
      const expiry = new Date(item.expiryDate).getTime();
      const diffDays = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
      return diffDays <= 7;
    })
    .sort((a, b) => new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime());
}
