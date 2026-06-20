export type Category = '蔬菜' | '水果' | '肉类' | '蛋奶' | '干货' | '调料' | '饮品' | '其他';

export interface FoodItem {
  id: string;
  name: string;
  category: Category;
  quantity: number;
  purchaseDate: string;
  expiryDate: string;
  usedUp: boolean;
  createdAt: string;
  updatedAt: string;
}

export type SortType = 'purchaseDate' | 'expiryDate';

export type ExpiryStatus = 'expired' | 'warning' | 'normal';

export const CATEGORIES: Category[] = ['蔬菜', '水果', '肉类', '蛋奶', '干货', '调料', '饮品', '其他'];
