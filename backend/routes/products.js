import express from 'express';
import Product from '../models/Product.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/products
// @desc    Get all products with filtering, search, and pagination
// @access  Public
router.get('/', async (req, res) => {
    try {
        const pageSize = 12;
        const page = Number(req.query.page) || 1;

        const keyword = req.query.search
            ? {
                name: {
                    $regex: req.query.search,
                    $options: 'i'
                }
            }
            : {};

        const category = req.query.category ? { category: req.query.category } : {};
        const featured = req.query.featured === 'true' ? { featured: true } : {};

        let priceFilter = {};
        if (req.query.minPrice || req.query.maxPrice) {
            priceFilter.price = {};
            if (req.query.minPrice) priceFilter.price.$gte = Number(req.query.minPrice);
            if (req.query.maxPrice) priceFilter.price.$lte = Number(req.query.maxPrice);
        }

        const count = await Product.countDocuments({
            ...keyword,
            ...category,
            ...featured,
            ...priceFilter
        });

        let query = Product.find({
            ...keyword,
            ...category,
            ...featured,
            ...priceFilter
        });

        // Sorting
        if (req.query.sort) {
            switch (req.query.sort) {
                case 'price_low':
                    query = query.sort({ price: 1 });
                    break;
                case 'price_high':
                    query = query.sort({ price: -1 });
                    break;
                case 'rating':
                    query = query.sort({ rating: -1 });
                    break;
                case 'newest':
                    query = query.sort({ createdAt: -1 });
                    break;
                default:
                    query = query.sort({ createdAt: -1 });
            }
        } else {
            query = query.sort({ createdAt: -1 });
        }

        const products = await query
            .limit(pageSize)
            .skip(pageSize * (page - 1));

        res.json({
            products,
            page,
            pages: Math.ceil(count / pageSize),
            total: count
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/products/:id
// @desc    Get single product
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/products
// @desc    Create a product
// @access  Private/Admin
router.post('/', protect, admin, async (req, res) => {
    try {
        const product = new Product({
            name: req.body.name || 'Sample Product',
            description: req.body.description || 'Sample description',
            price: req.body.price || 0,
            category: req.body.category || 'Electronics',
            images: req.body.images || ['https://via.placeholder.com/400'],
            stock: req.body.stock || 0,
            brand: req.body.brand || '',
            colors: req.body.colors || [],
            sizes: req.body.sizes || []
        });

        const createdProduct = await product.save();
        res.status(201).json(createdProduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   PUT /api/products/:id
// @desc    Update a product
// @access  Private/Admin
router.put('/:id', protect, admin, async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (product) {
            product.name = req.body.name || product.name;
            product.description = req.body.description || product.description;
            product.price = req.body.price || product.price;
            product.category = req.body.category || product.category;
            product.images = req.body.images || product.images;
            product.stock = req.body.stock ?? product.stock;
            product.brand = req.body.brand || product.brand;

            const updatedProduct = await product.save();
            res.json(updatedProduct);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   DELETE /api/products/:id
// @desc    Delete a product
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (product) {
            await product.deleteOne();
            res.json({ message: 'Product removed' });
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/products/:id/reviews
// @desc    Create product review
// @access  Private
router.post('/:id/reviews', protect, async (req, res) => {
    try {
        const { rating, comment } = req.body;
        const product = await Product.findById(req.params.id);

        if (product) {
            const alreadyReviewed = product.reviews.find(
                (r) => r.user.toString() === req.user._id.toString()
            );

            if (alreadyReviewed) {
                return res.status(400).json({ message: 'Product already reviewed' });
            }

            const review = {
                name: req.user.name,
                rating: Number(rating),
                comment,
                user: req.user._id
            };

            product.reviews.push(review);
            product.numReviews = product.reviews.length;
            product.rating =
                product.reviews.reduce((acc, item) => item.rating + acc, 0) /
                product.reviews.length;

            await product.save();
            res.status(201).json({ message: 'Review added' });
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
