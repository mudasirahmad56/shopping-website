import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { FiShoppingBag, FiTrendingUp, FiZap } from 'react-icons/fi';
import axios from '../api/axios';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFeatured = async () => {
            try {
                const response = await axios.get('/products?featured=true&page=1');
                setFeaturedProducts(response.data.products.slice(0, 8));
            } catch (error) {
                console.error('Error fetching featured products:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchFeatured();
    }, []);

    const categories = [
        { name: 'Clothing', icon: '👔', link: '/products?category=Clothing' },
        { name: 'Accessories', icon: '👜', link: '/products?category=Accessories' },
        { name: 'Mobile Gadgets', icon: '📱', link: '/products?category=Mobile Gadgets' },
        { name: 'Electronics', icon: '💻', link: '/products?category=Electronics' }
    ];

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-container">
                    <div className="hero-content">
                        <h1 className="hero-title animate-fade-in">
                            Discover Your Perfect
                            <span className="text-gradient"> Style</span>
                        </h1>
                        <p className="hero-subtitle animate-fade-in">
                            Shop the latest trends in clothing, accessories, gadgets, and electronics.
                            Premium quality, unbeatable prices.
                        </p>
                        <div className="hero-buttons animate-slide-in">
                            <Link to="/products" className="btn btn-primary">
                                <FiShoppingBag />
                                Shop Now
                            </Link>
                            <Link to="/products?featured=true" className="btn btn-outline">
                                <FiTrendingUp />
                                Featured Products
                            </Link>
                        </div>
                    </div>
                    <div className="hero-stats">
                        <div className="stat-card">
                            <FiZap className="stat-icon" />
                            <div>
                                <h3>1000+</h3>
                                <p>Products</p>
                            </div>
                        </div>
                        <div className="stat-card">
                            <FiShoppingBag className="stat-icon" />
                            <div>
                                <h3>50k+</h3>
                                <p>Happy Customers</p>
                            </div>
                        </div>
                        <div className="stat-card">
                            <FiTrendingUp className="stat-icon" />
                            <div>
                                <h3>24/7</h3>
                                <p>Support</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="categories-section py-xl">
                <div className="container">
                    <h2 className="section-title text-center">Shop by Category</h2>
                    <div className="categories-grid">
                        {categories.map((category) => (
                            <Link
                                key={category.name}
                                to={category.link}
                                className="category-card"
                            >
                                <span className="category-icon">{category.icon}</span>
                                <h3>{category.name}</h3>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="featured-section py-xl">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Featured Products</h2>
                        <Link to="/products?featured=true" className="btn btn-secondary">
                            View All
                        </Link>
                    </div>

                    {loading ? (
                        <div className="grid grid-4">
                            {[...Array(8)].map((_, i) => (
                                <div key={i} className="skeleton" style={{ height: '400px' }}></div>
                            ))}
                        </div>
                    ) : (
                        <div className="grid grid-4">
                            {featuredProducts.map((product) => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section py-xl">
                <div className="container">
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">🚚</div>
                            <h3>Free Shipping</h3>
                            <p>On orders over $50</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🔒</div>
                            <h3>Secure Payment</h3>
                            <p>100% secure transactions</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">↩️</div>
                            <h3>Easy Returns</h3>
                            <p>30-day return policy</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">💬</div>
                            <h3>24/7 Support</h3>
                            <p>Dedicated customer service</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
