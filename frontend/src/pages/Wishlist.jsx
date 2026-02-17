import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart } from 'react-icons/fi';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';
import './Wishlist.css';

const Wishlist = () => {
    const { wishlist, loading } = useWishlist();
    const { isAuthenticated } = useAuth();

    if (!isAuthenticated) {
        return (
            <div className="container py-xl">
                <div className="empty-state">
                    <h2>Please log in to view your wishlist</h2>
                    <Link to="/login" className="btn btn-primary">Login</Link>
                </div>
            </div>
        );
    }

    if (loading) {
        return <div className="container py-xl"><div className="spinner"></div></div>;
    }

    if (!wishlist || wishlist.products.length === 0) {
        return (
            <div className="container py-xl">
                <div className="empty-state">
                    <FiHeart className="empty-icon" />
                    <h2>Your wishlist is empty</h2>
                    <p>Save your favorite items here</p>
                    <Link to="/products" className="btn btn-primary">Browse Products</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="wishlist-page">
            <div className="container">
                <h1 className="page-title">My Wishlist ({wishlist.products.length} items)</h1>
                <div className="grid grid-4">
                    {wishlist.products.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Wishlist;
