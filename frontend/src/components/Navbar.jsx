import { Link } from 'react-router-dom';
import { useState } from 'react';
import { FiShoppingCart, FiHeart, FiUser, FiMenu, FiX, FiSearch, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import './Navbar.css';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const { user, logout, isAuthenticated } = useAuth();
    const { getCart ItemsCount } = useCart();
    const { wishlist } = useWishlist();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            window.location.href = `/products?search=${searchQuery}`;
        }
    };

    return (
        <nav className="navbar">
            <div className="container navbar-container">
                <Link to="/" className="navbar-logo">
                    <span className="logo-text">Shop<span className="text-gradient">Hub</span></span>
                </Link>

                <form className="navbar-search" onSubmit={handleSearch}>
                    <FiSearch className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="search-input"
                    />
                </form>

                <div className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
                    <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
                    <Link to="/products" className="nav-link" onClick={() => setIsMenuOpen(false)}>Products</Link>
                    <Link to="/products?category=Clothing" className="nav-link" onClick={() => setIsMenuOpen(false)}>Clothing</Link>
                    <Link to="/products?category=Accessories" className="nav-link" onClick={() => setIsMenuOpen(false)}>Accessories</Link>
                    <Link to="/products?category=Mobile Gadgets" className="nav-link" onClick={() => setIsMenuOpen(false)}>Gadgets</Link>
                    <Link to="/products?category=Electronics" className="nav-link" onClick={() => setIsMenuOpen(false)}>Electronics</Link>
                </div>

                <div className="navbar-actions">
                    <Link to="/wishlist" className="nav-icon-btn" title="Wishlist">
                        <FiHeart />
                        {wishlist?.products?.length > 0 && (
                            <span className="badge">{wishlist.products.length}</span>
                        )}
                    </Link>

                    <Link to="/cart" className="nav-icon-btn" title="Cart">
                        <FiShoppingCart />
                        {getCartItemsCount() > 0 && (
                            <span className="badge">{getCartItemsCount()}</span>
                        )}
                    </Link>

                    {isAuthenticated ? (
                        <div className="nav-user-menu">
                            <Link to="/profile" className="nav-icon-btn" title="Profile">
                                <FiUser />
                            </Link>
                            <button onClick={logout} className="nav-icon-btn" title="Logout">
                                <FiLogOut />
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="btn btn-primary btn-sm">
                            Login
                        </Link>
                    )}

                    <button
                        className="mobile-menu-btn"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <FiX /> : <FiMenu />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
