import { create } from 'zustand';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export interface Product {
  id: string;
  name: string;
  price: number;
  original_price?: number;
  image: string;
  rating: number;
  review_count: number;
  discount?: number;
  badge?: string;
  category: string;
  description?: string;
}

export interface CartItem {
  id: string;
  product_id: string;
  quantity: number;
  product: Product;
}

interface CartStore {
  items: CartItem[];
  loading: boolean;
  fetchCartItems: (userId: string) => Promise<void>;
  addItem: (product: Product, userId: string) => Promise<void>;
  removeItem: (cartItemId: string) => Promise<void>;
  updateQuantity: (cartItemId: string, quantity: number) => Promise<void>;
  clearCart: (userId: string) => Promise<void>;
  getTotalPrice: () => number;
}

export const useSupabaseCartStore = create<CartStore>((set, get) => ({
  items: [],
  loading: false,

  fetchCartItems: async (userId: string) => {
    set({ loading: true });
    try {
      const { data, error } = await supabase
        .from('cart_items')
        .select(`
          *,
          products (*)
        `)
        .eq('user_id', userId);

      if (error) throw error;

      const cartItems = data?.map(item => ({
        id: item.id,
        product_id: item.product_id,
        quantity: item.quantity,
        product: item.products as Product
      })) || [];

      set({ items: cartItems });
    } catch (error) {
      console.error('Error fetching cart items:', error);
    } finally {
      set({ loading: false });
    }
  },

  addItem: async (product: Product, userId: string) => {
    try {
      const existingItem = get().items.find(item => item.product_id === product.id);
      
      if (existingItem) {
        await get().updateQuantity(existingItem.id, existingItem.quantity + 1);
      } else {
        const { data, error } = await supabase
          .from('cart_items')
          .insert([
            {
              user_id: userId,
              product_id: product.id,
              quantity: 1
            }
          ])
          .select(`
            *,
            products (*)
          `)
          .single();

        if (error) throw error;

        const newItem: CartItem = {
          id: data.id,
          product_id: data.product_id,
          quantity: data.quantity,
          product: data.products as Product
        };

        set(state => ({ items: [...state.items, newItem] }));
      }
    } catch (error) {
      console.error('Error adding item to cart:', error);
    }
  },

  removeItem: async (cartItemId: string) => {
    try {
      const { error } = await supabase
        .from('cart_items')
        .delete()
        .eq('id', cartItemId);

      if (error) throw error;

      set(state => ({
        items: state.items.filter(item => item.id !== cartItemId)
      }));
    } catch (error) {
      console.error('Error removing item from cart:', error);
    }
  },

  updateQuantity: async (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      await get().removeItem(cartItemId);
      return;
    }

    try {
      const { error } = await supabase
        .from('cart_items')
        .update({ quantity })
        .eq('id', cartItemId);

      if (error) throw error;

      set(state => ({
        items: state.items.map(item =>
          item.id === cartItemId
            ? { ...item, quantity }
            : item
        )
      }));
    } catch (error) {
      console.error('Error updating cart item quantity:', error);
    }
  },

  clearCart: async (userId: string) => {
    try {
      const { error } = await supabase
        .from('cart_items')
        .delete()
        .eq('user_id', userId);

      if (error) throw error;

      set({ items: [] });
    } catch (error) {
      console.error('Error clearing cart:', error);
    }
  },

  getTotalPrice: () => {
    return get().items.reduce((total, item) => 
      total + (item.product.price * item.quantity), 0
    );
  }
}));