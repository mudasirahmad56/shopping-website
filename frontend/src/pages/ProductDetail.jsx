import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from '../api/axios';
import { FiStar, FiHeart, FiShoppingCart } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useCart();
    const { addToWishlist, isInWishlist } = useWishlist();
    const { isAuthenticated } = useAuth();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.get(`/products/${id}`);
                setProduct(response.data);
            } catch (error) {
                console.error('Error fetching product:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) return <div className="container py-xl"><div className="spinner"></div></div>;
    if (!product) return <div className="container py-xl"><h2>Product not found</h2></div>;

    return (
        <div className="container py-lg">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <img src={product.images[0]} alt={product.name} style={{ width: '100%', borderRadius: '16px' }} />
                <div>
                    <h1>{product.name}</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>{product.category}</p>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', margin: '1rem 0' }}>
                        <FiStar style={{ color: 'var(--warning)', fill: 'var(--warning)' }} />
                        <span>{product.rating.toFixed(1)} ({product.numReviews} reviews)</span>
                    </div>
                    <h2 className="text-gradient">${product.price.toFixed(2)}</h2>
                    <p style={{ margin: '1.5rem 0' }}>{product.description}</p>
                    <p>Stock: {product.stock} available</p>
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                        <button className="btn btn-primary" onClick={() => addToCart(product._id, quantity)}>
                            <FiShoppingCart /> Add to Cart
                        </button>
                        <button className="btn btn-secondary" onClick={() => addToWishlist(product._id)}>
                            <FiHeart /> {isInWishlist(product._id) ? 'In Wishlist' : 'Add to Wishlist'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
