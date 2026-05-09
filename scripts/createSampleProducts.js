const mongoose = require('mongoose');
const Product = require('../models/Product');

const sampleProducts = [
  {
    name: 'Wireless Bluetooth Headphones',
    price: 89.99,
    category: 'Electronics',
    description: 'Premium noise-cancelling wireless headphones with 30-hour battery life',
    seller: 'TechStore Pro',
    ratingsAverage: 4.2,
    ratingsQuantity: 156
  },
  {
    name: 'Organic Cotton T-Shirt',
    price: 24.99,
    category: 'Clothing',
    description: 'Comfortable 100% organic cotton t-shirt available in multiple colors',
    seller: 'EcoWear Boutique',
    ratingsAverage: 4.5,
    ratingsQuantity: 89
  },
  {
    name: 'Stainless Steel Water Bottle',
    price: 15.99,
    category: 'Sports',
    description: 'Insulated 32oz water bottle that keeps drinks cold for 24 hours',
    seller: 'FitGear Store',
    ratingsAverage: 4.7,
    ratingsQuantity: 234
  },
  {
    name: 'Leather Wallet',
    price: 45.00,
    category: 'Accessories',
    description: 'Genuine leather bifold wallet with RFID protection',
    seller: 'Luxury Goods Co',
    ratingsAverage: 4.3,
    ratingsQuantity: 67
  },
  {
    name: 'Silver Necklace',
    price: 129.99,
    category: 'Jewelry',
    description: 'Elegant 925 sterling silver chain with pendant',
    seller: 'Jewelry Masters',
    ratingsAverage: 4.8,
    ratingsQuantity: 45
  },
  {
    name: 'Running Shoes',
    price: 79.99,
    category: 'Footwear',
    description: 'Lightweight athletic shoes with advanced cushioning technology',
    seller: 'Sports World',
    ratingsAverage: 4.4,
    ratingsQuantity: 178
  },
  {
    name: 'JavaScript Programming Book',
    price: 34.99,
    category: 'Books',
    description: 'Comprehensive guide to modern JavaScript development',
    seller: 'Book Haven',
    ratingsAverage: 4.6,
    ratingsQuantity: 92
  },
  {
    name: 'Face Cream Set',
    price: 55.99,
    category: 'Beauty',
    description: 'Complete skincare set with moisturizer, cleanser, and serum',
    seller: 'Beauty Plus',
    ratingsAverage: 4.1,
    ratingsQuantity: 203
  },
  {
    name: 'Office Chair',
    price: 199.99,
    category: 'Furniture',
    description: 'Ergonomic mesh office chair with lumbar support',
    seller: 'Furniture Depot',
    ratingsAverage: 4.5,
    ratingsQuantity: 124
  },
  {
    name: 'Board Game Collection',
    price: 39.99,
    category: 'Toys',
    description: 'Family-friendly board game set with 5 different games',
    seller: 'Toy Universe',
    ratingsAverage: 4.7,
    ratingsQuantity: 156
  },
  {
    name: 'Organic Honey',
    price: 12.99,
    category: 'Food',
    description: 'Raw organic honey from local beekeepers',
    seller: 'Natural Foods Store',
    ratingsAverage: 4.9,
    ratingsQuantity: 89
  },
  {
    name: 'Yoga Mat',
    price: 29.99,
    category: 'Sports',
    description: 'Non-slip exercise yoga mat with carrying strap',
    seller: 'Fitness Essentials',
    ratingsAverage: 4.3,
    ratingsQuantity: 145
  }
];

const importData = async () => {
  try {
    await mongoose.connect('mongodb+srv://jhayvyadajar_db_user:jmJ8cGYX5MG6Ihnj@cluster0.6tkt41j.mongodb.net/marketplace?retryWrites=true&w=majority', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    // Clear existing products
    await Product.deleteMany();
    console.log('Existing products cleared');

    // Import sample products
    await Product.create(sampleProducts);
    console.log(`${sampleProducts.length} sample products created successfully!`);

    process.exit();
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

importData();
