import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const [isAdding, setIsAdding] = useState(false);
    const { isAuthenticated } = useAuth();
    const { addToCart } = useCart();
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

    const discount = product.originalPrice
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;

    const handleAddToCart = async (e) => {
        e.preventDefault();
        if (!isAuthenticated) {
            window.location.href = '/login';
            return;
        }

        setIsAdding(true);
        const result = await addToCart(product._id, 1);
        setIsAdding(false);

        if (result.success) {
            // Show success notification (you could use a toast library)
            console.log('Added to cart!');
        }
    };

    const handleWishlistToggle = async (e) => {
        e.preventDefault();
        if (!isAuthenticated) {
            window.location.href = '/login';
            return;
        }

        if (isInWishlist(product._id)) {
            await removeFromWishlist(product._id);
        } else {
            await addToWishlist(product._id);
        }
    };

    return (
        <Link to={`/product/${product._id}`} className="product-card">
            <div className="product-image-wrapper">
                <img
                    src={product.images[0]}
                    alt={product.name}
                    className="product-image"
                    loading="lazy"
                />
                {discount > 0 && (
                    <span className="product-discount">-{discount}%</span>
                )}
                {product.stock === 0 && (
                    <span className="product-out-of-stock">Out of Stock</span>
                )}
                <button
                    className={`wishlist-btn ${isInWishlist(product._id) ? 'active' : ''}`}
                    onClick={handleWishlistToggle}
                    title={isInWishlist(product._id) ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                    {isInWishlist(product._id) ? <FaHeart /> : <FiHeart />}
                </button>
            </div>

            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-category">{product.category}</p>

                <div className="product-rating">
                    <FiStar className="star-icon filled" />
                    <span>{product.rating.toFixed(1)}</span>
                    <span className="review-count">({product.numReviews})</span>
                </div>

                <div className="product-price-section">
                    <div className="product-prices">
                        <span className="product-price">${product.price.toFixed(2)}</span>
                        {product.originalPrice > 0 && (
                            <span className="product-original-price">${product.originalPrice.toFixed(2)}</span>
                        )}
                    </div>

                    <button
                        className="add-to-cart-btn"
                        onClick={handleAddToCart}
                        disabled={isAdding || product.stock === 0}
                    >
                        <FiShoppingCart />
                        {isAdding ? 'Adding...' : 'Add'}
                    </button>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
