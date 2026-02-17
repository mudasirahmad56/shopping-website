import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiTrash2, FiPlus, FiMinus, FiShoppingBag } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Cart.css';

const Cart = () => {
    const { cart, updateCartItem, removeFromCart, getCartTotal, getCartItemsCount, loading } = useCart();
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!isAuthenticated) {
            navigate('/login');
        }
    }, [isAuthenticated, navigate]);

    if (loading) {
        return <div className="container py-xl"><div className="spinner"></div></div>;
    }

    if (!cart || cart.items.length === 0) {
        return (
            <div className="container py-xl">
                <div className="empty-cart">
                    <FiShoppingBag className="empty-icon" />
                    <h2>Your cart is empty</h2>
                    <p>Add some products to get started</p>
                    <Link to="/products" className="btn btn-primary">
                        Start Shopping
                    </Link>
                </div>
            </div>
        );
    }

    const shipping = getCartTotal() > 50 ? 0 : 9.99;
    const tax = getCartTotal() * 0.1;
    const total = getCartTotal() + shipping + tax;

    return (
        <div className="cart-page">
            <div className="container">
                <h1 className="page-title">Shopping Cart ({getCartItemsCount()} items)</h1>

                <div className="cart-layout">
                    <div className="cart-items">
                        {cart.items.map((item) => (
                            <div key={item._id} className="cart-item">
                                <img
                                    src={item.product.images[0]}
                                    alt={item.product.name}
                                    className="cart-item-image"
                                />

                                <div className="cart-item-info">
                                    <Link to={`/product/${item.product._id}`} className="cart-item-name">
                                        {item.product.name}
                                    </Link>
                                    <div className="cart-item-details">
                                        {item.selectedColor && <span>Color: {item.selectedColor}</span>}
                                        {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                                    </div>
                                    <p className="cart-item-price">${item.product.price.toFixed(2)}</p>
                                </div>

                                <div className="cart-item-actions">
                                    <div className="quantity-controls">
                                        <button
                                            onClick={() => updateCartItem(item._id, Math.max(1, item.quantity - 1))}
                                            className="qty-btn"
                                            disabled={item.quantity <= 1}
                                        >
                                            <FiMinus />
                                        </button>
                                        <span className="qty-value">{item.quantity}</span>
                                        <button
                                            onClick={() => updateCartItem(item._id, Math.min(item.product.stock, item.quantity + 1))}
                                            className="qty-btn"
                                            disabled={item.quantity >= item.product.stock}
                                        >
                                            <FiPlus />
                                        </button>
                                    </div>

                                    <button
                                        onClick={() => removeFromCart(item._id)}
                                        className="btn-icon remove-btn"
                                        title="Remove from cart"
                                    >
                                        <FiTrash2 />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h3>Order Summary</h3>

                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>${getCartTotal().toFixed(2)}</span>
                        </div>

                        <div className="summary-row">
                            <span>Shipping</span>
                            <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                        </div>

                        <div className="summary-row">
                            <span>Tax (10%)</span>
                            <span>${tax.toFixed(2)}</span>
                        </div>

                        <div className="summary-divider"></div>

                        <div className="summary-row summary-total">
                            <span>Total</span>
                            <span className="total-price">${total.toFixed(2)}</span>
                        </div>

                        <Link to="/checkout" className="btn btn-primary btn-full">
                            Proceed to Checkout
                        </Link>

                        <Link to="/products" className="btn btn-secondary btn-full">
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
