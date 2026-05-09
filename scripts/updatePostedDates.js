const mongoose = require('mongoose');
const Product = require('../models/Product');

const updatePostedDates = async () => {
  try {
    await mongoose.connect('mongodb+srv://jhayvyadajar_db_user:jmJ8cGYX5MG6Ihnj@cluster0.6tkt41j.mongodb.net/marketplace?retryWrites=true&w=majority');

    console.log('Connected to MongoDB');

    // Get all products
    const products = await Product.find();

    // Update each product with a postedDate
    for (let i = 0; i < products.length; i++) {
      const product = products[i];
      
      // Generate a random date within the last 6 months
      const randomDaysAgo = Math.floor(Math.random() * 180) + 1; // 1 to 180 days ago
      const postedDate = new Date();
      postedDate.setDate(postedDate.getDate() - randomDaysAgo);
      
      await Product.findByIdAndUpdate(product._id, { postedDate });
      
      console.log(`Updated ${product.name} with postedDate: ${postedDate.toISOString().split('T')[0]}`);
    }

    console.log(`Successfully updated ${products.length} products with postedDate!`);

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
    process.exit(0);
  } catch (error) {
    console.error('Error updating posted dates:', error);
    process.exit(1);
  }
};

updatePostedDates();
