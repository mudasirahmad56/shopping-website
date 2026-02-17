import { createContext, useContext, useState, useEffect } from 'react';
import axios from '../api/axios';
import { useAuth } from './AuthContext';

const WishlistContext = createContext();

export const useWishlist = () => {
    const context = useContext(WishlistContext);
    if (!context) {
        throw new Error('useWishlist must be used within WishlistProvider');
    }
    return context;
};

export const WishlistProvider = ({ children }) => {
    const [wishlist, setWishlist] = useState(null);
    const [loading, setLoading] = useState(false);
    const { isAuthenticated } = useAuth();

    useEffect(() => {
        if (isAuthenticated) {
            fetchWishlist();
        } else {
            setWishlist(null);
        }
    }, [isAuthenticated]);

    const fetchWishlist = async () => {
        try {
            setLoading(true);
            const response = await axios.get('/wishlist');
            setWishlist(response.data);
        } catch (error) {
            console.error('Error fetching wishlist:', error);
        } finally {
            setLoading(false);
        }
    };

    const addToWishlist = async (productId) => {
        try {
            const response = await axios.post('/wishlist', { productId });
            setWishlist(response.data);
            return { success: true, message: 'Added to wishlist!' };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Failed to add to wishlist'
            };
        }
    };

    const removeFromWishlist = async (productId) => {
        try {
            const response = await axios.delete(`/wishlist/${productId}`);
            setWishlist(response.data);
            return { success: true, message: 'Removed from wishlist' };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Failed to remove from wishlist'
            };
        }
    };

    const isInWishlist = (productId) => {
        if (!wishlist || !wishlist.products) return false;
        return wishlist.products.some(product =>
            product._id === productId || product === productId
        );
    };

    const value = {
        wishlist,
        loading,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        refreshWishlist: fetchWishlist
    };

    return (
        <WishlistContext.Provider value={value}>
            {children}
        </WishlistContext.Provider>
    );
};
