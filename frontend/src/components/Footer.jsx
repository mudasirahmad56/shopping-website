import { Link } from 'react-router-dom';
import { FiGithub, FiTwitter, FiFacebook, FiInstagram, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3 className="footer-title">Shop<span className="text-gradient">Hub</span></h3>
                        <p className="footer-desc">
                            Your premium destination for clothing, accessories, mobile gadgets, and electronics.
                        </p>
                        <div className="footer-social">
                            <a href="#" className="social-icon" aria-label="Facebook">
                                <FiFacebook />
                            </a>
                            <a href="#" className="social-icon" aria-label="Twitter">
                                <FiTwitter />
                            </a>
                            <a href="#" className="social-icon" aria-label="Instagram">
                                <FiInstagram />
                            </a>
                            <a href="#" className="social-icon" aria-label="GitHub">
                                <FiGithub />
                            </a>
                        </div>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-heading">Shop</h4>
                        <ul className="footer-links">
                            <li><Link to="/products?category=Clothing">Clothing</Link></li>
                            <li><Link to="/products?category=Accessories">Accessories</Link></li>
                            <li><Link to="/products?category=Mobile Gadgets">Mobile Gadgets</Link></li>
                            <li><Link to="/products?category=Electronics">Electronics</Link></li>
                            <li><Link to="/products?featured=true">Featured Products</Link></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-heading">Customer Service</h4>
                        <ul className="footer-links">
                            <li><Link to="/contact">Contact Us</Link></li>
                            <li><Link to="/shipping">Shipping Info</Link></li>
                            <li><Link to="/returns">Returns</Link></li>
                            <li><Link to="/faq">FAQ</Link></li>
                            <li><Link to="/track-order">Track Order</Link></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-heading">Contact Info</h4>
                        <div className="footer-contact">
                            <p className="contact-item">
                                <FiMapPin />
                                <span>123 Shop Street, Commerce City, CC 12345</span>
                            </p>
                            <p className="contact-item">
                                <FiPhone />
                                <span>+1 (555) 123-4567</span>
                            </p>
                            <p className="contact-item">
                                <FiMail />
                                <span>support@shophub.com</span>
                            </p>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {currentYear} ShopHub. All rights reserved.</p>
                    <div className="footer-bottom-links">
                        <Link to="/privacy">Privacy Policy</Link>
                        <span>•</span>
                        <Link to="/terms">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
