import { createContext, useContext, useState, useEffect } from 'react';
import axios from '../api/axios';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within CartProvider');
    }
    return context;
};

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(false);
    const { isAuthenticated } = useAuth();

    useEffect(() => {
        if (isAuthenticated) {
            fetchCart();
        } else {
            setCart(null);
        }
    }, [isAuthenticated]);

    const fetchCart = async () => {
        try {
            setLoading(true);
            const response = await axios.get('/cart');
            setCart(response.data);
        } catch (error) {
            console.error('Error fetching cart:', error);
        } finally {
            setLoading(false);
        }
    };

    const addToCart = async (productId, quantity = 1, selectedColor = '', selectedSize = '') => {
        try {
            const response = await axios.post('/cart', {
                productId,
                quantity,
                selectedColor,
                selectedSize
            });
            setCart(response.data);
            return { success: true, message: 'Added to cart successfully!' };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Failed to add to cart'
            };
        }
    };

    const updateCartItem = async (itemId, quantity) => {
        try {
            const response = await axios.put(`/cart/${itemId}`, { quantity });
            setCart(response.data);
            return { success: true };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Failed to update cart'
            };
        }
    };

    const removeFromCart = async (itemId) => {
        try {
            const response = await axios.delete(`/cart/${itemId}`);
            setCart(response.data);
            return { success: true, message: 'Removed from cart' };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Failed to remove from cart'
            };
        }
    };

    const clearCart = async () => {
        try {
            await axios.delete('/cart');
            setCart({ ...cart, items: [] });
            return { success: true };
        } catch (error) {
            return { success: false };
        }
    };

    const getCartTotal = () => {
        if (!cart || !cart.items) return 0;
        return cart.items.reduce((total, item) => {
            return total + (item.product?.price || 0) * item.quantity;
        }, 0);
    };

    const getCartItemsCount = () => {
        if (!cart || !cart.items) return 0;
        return cart.items.reduce((count, item) => count + item.quantity, 0);
    };

    const value = {
        cart,
        loading,
        addToCart,
        updateCartItem,
        removeFromCart,
        clearCart,
        getCartTotal,
        getCartItemsCount,
        refreshCart: fetchCart
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};
