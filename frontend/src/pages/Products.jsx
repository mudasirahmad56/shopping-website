import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { FiFilter, FiX } from 'react-icons/fi';
import axios from '../api/axios';
import ProductCard from '../components/ProductCard';
import './Products.css';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        category: '',
        search: '',
        minPrice: '',
        maxPrice: '',
        sort: 'newest',
    });
    const [showFilters, setShowFilters] = useState(false);
    const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });

    const location = useLocation();

    useEffect(() => {
        // Parse query parameters from URL
        const params = new URLSearchParams(location.search);
        const newFilters = {
            category: params.get('category') || '',
            search: params.get('search') || '',
            minPrice: params.get('minPrice') || '',
            maxPrice: params.get('maxPrice') || '',
            sort: params.get('sort') || 'newest',
        };
        setFilters(newFilters);
        fetchProducts(newFilters, 1);
    }, [location.search]);

    const fetchProducts = async (filterData, page = 1) => {
        try {
            setLoading(true);
            const params = new URLSearchParams();

            if (filterData.category) params.append('category', filterData.category);
            if (filterData.search) params.append('search', filterData.search);
            if (filterData.minPrice) params.append('minPrice', filterData.minPrice);
            if (filterData.maxPrice) params.append('maxPrice', filterData.maxPrice);
            if (filterData.sort) params.append('sort', filterData.sort);
            params.append('page', page);

            const response = await axios.get(`/products?${params.toString()}`);
            setProducts(response.data.products);
            setPagination({
                page: response.data.page,
                pages: response.data.pages,
                total: response.data.total
            });
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    const handle FilterChange = (key, value) => {
        const newFilters = { ...filters, [key]: value };
        setFilters(newFilters);
    };

    const applyFilters = () => {
        fetchProducts(filters, 1);
        setShowFilters(false);
    };

    const clearFilters = () => {
        const emptyFilters = {
            category: '',
            search: '',
            minPrice: '',
            maxPrice: '',
            sort: 'newest',
        };
        setFilters(emptyFilters);
        fetchProducts(emptyFilters, 1);
    };

    const changePage = (newPage) => {
        fetchProducts(filters, newPage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="products-page">
            <div className="container">
                <div className="products-header">
                    <div>
                        <h1>All Products</h1>
                        <p className="products-count">{pagination.total} products found</p>
                    </div>
                    <button
                        className="btn btn-secondary mobile-filter-btn"
                        onClick={() => setShowFilters(!showFilters)}
                    >
                        <FiFilter /> Filters
                    </button>
                </div>

                <div className="products-layout">
                    {/* Filters Sidebar */}
                    <aside className={`filters-sidebar ${showFilters ? 'active' : ''}`}>
                        <div className="filters-header">
                            <h3>Filters</h3>
                            <button
                                className="close-filters-btn"
                                onClick={() => setShowFilters(false)}
                            >
                                <FiX />
                            </button>
                        </div>

                        <div className="filter-group">
                            <label className="filter-label">Category</label>
                            <select
                                className="form-select"
                                value={filters.category}
                                onChange={(e) => handleFilterChange('category', e.target.value)}
                            >
                                <option value="">All Categories</option>
                                <option value="Clothing">Clothing</option>
                                <option value="Accessories">Accessories</option>
                                <option value="Mobile Gadgets">Mobile Gadgets</option>
                                <option value="Electronics">Electronics</option>
                            </select>
                        </div>

                        <div className="filter-group">
                            <label className="filter-label">Sort By</label>
                            <select
                                className="form-select"
                                value={filters.sort}
                                onChange={(e) => handleFilterChange('sort', e.target.value)}
                            >
                                <option value="newest">Newest First</option>
                                <option value="price_low">Price: Low to High</option>
                                <option value="price_high">Price: High to Low</option>
                                <option value="rating">Highest Rated</option>
                            </select>
                        </div>

                        <div className="filter-group">
                            <label className="filter-label">Price Range</label>
                            <div className="price-inputs">
                                <input
                                    type="number"
                                    className="form-input"
                                    placeholder="Min"
                                    value={filters.minPrice}
                                    onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                                />
                                <span>-</span>
                                <input
                                    type="number"
                                    className="form-input"
                                    placeholder="Max"
                                    value={filters.maxPrice}
                                    onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="filter-actions">
                            <button className="btn btn-primary" onClick={applyFilters}>
                                Apply Filters
                            </button>
                            <button className="btn btn-secondary" onClick={clearFilters}>
                                Clear All
                            </button>
                        </div>
                    </aside>

                    {/* Products Grid */}
                    <div className="products-content">
                        {loading ? (
                            <div className="grid grid-3">
                                {[...Array(9)].map((_, i) => (
                                    <div key={i} className="skeleton" style={{ height: '400px' }}></div>
                                ))}
                            </div>
                        ) : products.length === 0 ? (
                            <div className="no-products">
                                <h2>No products found</h2>
                                <p>Try adjusting your filters</p>
                                <button className="btn btn-primary" onClick={clearFilters}>
                                    Clear Filters
                                </button>
                            </div>
                        ) : (
                            <>
                                <div className="grid grid-3">
                                    {products.map((product) => (
                                        <ProductCard key={product._id} product={product} />
                                    ))}
                                </div>

                                {/* Pagination */}
                                {pagination.pages > 1 && (
                                    <div className="pagination">
                                        <button
                                            className="btn btn-secondary"
                                            onClick={() => changePage(pagination.page - 1)}
                                            disabled={pagination.page === 1}
                                        >
                                            Previous
                                        </button>
                                        <span className="page-info">
                                            Page {pagination.page} of {pagination.pages}
                                        </span>
                                        <button
                                            className="btn btn-secondary"
                                            onClick={() => changePage(pagination.page + 1)}
                                            disabled={pagination.page === pagination.pages}
                                        >
                                            Next
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Products;
