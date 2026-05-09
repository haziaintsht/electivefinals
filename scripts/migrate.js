const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const Product = require('../models/Product');
const connectDB = require('../config/database');

const migrateProducts = async () => {
  try {
    // Connect to database
    await connectDB();
    
    // Read products from JSON file
    const productsPath = path.join(__dirname, '..', 'data', 'products.json');
    const productsData = JSON.parse(fs.readFileSync(productsPath, 'utf-8'));
    
    console.log(`Found ${productsData.length} products in JSON file`);
    
    // Remove the id field from each product (MongoDB will auto-generate _id)
    const productsToInsert = productsData.map(({ id, ...product }) => product);
    
    // Clear existing products in database
    await Product.deleteMany({});
    console.log('Cleared existing products from database');
    
    // Insert products into database
    const insertedProducts = await Product.insertMany(productsToInsert);
    
    console.log(`Successfully migrated ${insertedProducts.length} products to MongoDB!`);
    console.log('Sample product:', insertedProducts[0]);
    
    // Close connection
    await mongoose.connection.close();
    console.log('Migration completed successfully!');
    
  } catch (error) {
    console.error('Migration error:', error);
    process.exit(1);
  }
};

migrateProducts();
