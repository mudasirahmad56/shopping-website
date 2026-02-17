import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const sampleProducts = [
    // Clothing
    {
        name: 'Premium Cotton T-Shirt',
        description: 'Ultra-soft premium cotton t-shirt with modern fit. Perfect for everyday wear with breathable fabric.',
        price: 29.99,
        originalPrice: 49.99,
        category: 'Clothing',
        subCategory: 'T-Shirts',
        images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400'],
        stock: 50,
        brand: 'StyleCo',
        rating: 4.5,
        featured: true,
        colors: ['Black', 'White', 'Navy', 'Gray'],
        sizes: ['S', 'M', 'L', 'XL']
    },
    {
        name: 'Designer Jeans',
        description: 'Classic fit designer jeans with premium denim fabric. Comfortable and stylish for any occasion.',
        price: 79.99,
        originalPrice: 120.00,
        category: 'Clothing',
        subCategory: 'Jeans',
        images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=400'],
        stock: 30,
        brand: 'DenimPro',
        rating: 4.7,
        featured: true,
        colors: ['Blue', 'Black'],
        sizes: ['28', '30', '32', '34', '36']
    },
    {
        name: 'Elegant Summer Dress',
        description: 'Flowy summer dress with floral patterns. Lightweight and perfect for warm weather.',
        price: 59.99,
        originalPrice: 89.99,
        category: 'Clothing',
        subCategory: 'Dresses',
        images: ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400'],
        stock: 25,
        brand: 'Elegance',
        rating: 4.8,
        colors: ['Floral Blue', 'Floral Pink'],
        sizes: ['XS', 'S', 'M', 'L']
    },
    {
        name: 'Casual Hoodie',
        description: 'Comfortable pullover hoodie with soft fleece lining. Perfect for cool evenings.',
        price: 49.99,
        originalPrice: 75.00,
        category: 'Clothing',
        subCategory: 'Hoodies',
        images: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400'],
        stock: 40,
        brand: 'ComfortWear',
        rating: 4.6,
        colors: ['Gray', 'Black', 'Navy'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL']
    },

    // Accessories
    {
        name: 'Leather Crossbody Bag',
        description: 'Premium leather crossbody bag with adjustable strap. Compact yet spacious with multiple compartments.',
        price: 89.99,
        originalPrice: 150.00,
        category: 'Accessories',
        subCategory: 'Bags',
        images: ['https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400'],
        stock: 20,
        brand: 'LeatherLux',
        rating: 4.9,
        featured: true,
        colors: ['Brown', 'Black', 'Tan']
    },
    {
        name: 'Aviator Sunglasses',
        description: 'Classic aviator sunglasses with UV protection. Timeless style meets eye protection.',
        price: 39.99,
        originalPrice: 65.00,
        category: 'Accessories',
        subCategory: 'Sunglasses',
        images: ['https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400'],
        stock: 35,
        brand: 'SunStyle',
        rating: 4.4,
        colors: ['Gold', 'Silver', 'Black']
    },
    {
        name: 'Minimalist Watch',
        description: 'Elegant minimalist watch with leather strap. Japanese quartz movement ensures precision.',
        price: 129.99,
        originalPrice: 200.00,
        category: 'Accessories',
        subCategory: 'Watches',
        images: ['https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400'],
        stock: 15,
        brand: 'TimeClass',
        rating: 4.7,
        featured: true,
        colors: ['Brown Strap', 'Black Strap']
    },
    {
        name: 'Wool Scarf',
        description: 'Soft wool scarf perfect for winter. Warm and stylish accessory for cold weather.',
        price: 34.99,
        originalPrice: 55.00,
        category: 'Accessories',
        subCategory: 'Scarves',
        images: ['https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=400'],
        stock: 45,
        brand: 'WarmWear',
        rating: 4.5,
        colors: ['Gray', 'Burgundy', 'Navy']
    },

    // Mobile Gadgets
    {
        name: 'Wireless Earbuds Pro',
        description: 'Premium wireless earbuds with active noise cancellation. 30-hour battery life with charging case.',
        price: 149.99,
        originalPrice: 249.99,
        category: 'Mobile Gadgets',
        subCategory: 'Audio',
        images: ['https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400'],
        stock: 60,
        brand: 'AudioTech',
        rating: 4.8,
        featured: true,
        colors: ['White', 'Black']
    },
    {
        name: 'Smartphone 128GB',
        description: 'Latest smartphone with 6.5" AMOLED display, 128GB storage, and triple camera system.',
        price: 699.99,
        originalPrice: 899.99,
        category: 'Mobile Gadgets',
        subCategory: 'Smartphones',
        images: ['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'],
        stock: 25,
        brand: 'TechPhone',
        rating: 4.6,
        featured: true,
        colors: ['Midnight Black', 'Ocean Blue', 'Rose Gold']
    },
    {
        name: 'Portable Power Bank 20000mAh',
        description: 'High-capacity power bank with fast charging. Charge multiple devices simultaneously.',
        price: 49.99,
        originalPrice: 79.99,
        category: 'Mobile Gadgets',
        subCategory: 'Chargers',
        images: ['https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400'],
        stock: 80,
        brand: 'PowerMax',
        rating: 4.7,
        colors: ['Black', 'White']
    },
    {
        name: 'Phone Camera Lens Kit',
        description: '3-in-1 professional camera lens kit for smartphones. Includes wide-angle, macro, and fisheye lenses.',
        price: 34.99,
        originalPrice: 59.99,
        category: 'Mobile Gadgets',
        subCategory: 'Accessories',
        images: ['https://images.unsplash.com/photo-1606229365485-93a3b8ee0385?w=400'],
        stock: 40,
        brand: 'LensPro',
        rating: 4.4
    },

    // Electronics
    {
        name: '4K Smart TV 55"',
        description: 'Ultra HD 4K Smart TV with HDR support. Built-in streaming apps and voice control.',
        price: 599.99,
        originalPrice: 899.99,
        category: 'Electronics',
        subCategory: 'TVs',
        images: ['https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400'],
        stock: 12,
        brand: 'VisionTech',
        rating: 4.9,
        featured: true
    },
    {
        name: 'Gaming Laptop',
        description: 'High-performance gaming laptop with RTX graphics, 16GB RAM, and 512GB SSD.',
        price: 1299.99,
        originalPrice: 1699.99,
        category: 'Electronics',
        subCategory: 'Laptops',
        images: ['https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400'],
        stock: 8,
        brand: 'GamePro',
        rating: 4.7,
        featured: true
    },
    {
        name: 'Bluetooth Speaker',
        description: 'Portable Bluetooth speaker with 360° sound. Waterproof and 12-hour battery life.',
        price: 79.99,
        originalPrice: 129.99,
        category: 'Electronics',
        subCategory: 'Audio',
        images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400'],
        stock: 55,
        brand: 'SoundWave',
        rating: 4.6,
        colors: ['Black', 'Blue', 'Red']
    },
    {
        name: 'Digital Camera',
        description: '24MP digital camera with 4K video recording. Perfect for photography enthusiasts.',
        price: 449.99,
        originalPrice: 699.99,
        category: 'Electronics',
        subCategory: 'Cameras',
        images: ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400'],
        stock: 18,
        brand: 'PhotoMaster',
        rating: 4.8
    }
];

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Clear existing products
        await Product.deleteMany({});
        console.log('Cleared existing products');

        // Insert sample products
        await Product.insertMany(sampleProducts);
        console.log('Sample products added successfully!');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
