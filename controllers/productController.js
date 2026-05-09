const Product = require('../models/Product');

class APIFeatures {
  constructor(query, queryString) {
    this.query = query;
    this.queryString = queryString;
  }

  filter() {
    const queryObj = { ...this.queryString };
    const excludedFields = ['page', 'sort', 'limit', 'fields'];
    excludedFields.forEach(el => delete queryObj[el]);

    // Advanced filtering for price ranges, etc.
    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, match => `$${match}`);

    this.query = this.query.find(JSON.parse(queryStr));
    return this;
  }

  sort() {
    if (this.queryString.sort) {
      const sortBy = this.queryString.sort.split(',').join(' ');
      this.query = this.query.sort(sortBy);
    } else {
      this.query = this.query.sort('-createdAt');
    }
    return this;
  }

  limitFields() {
    if (this.queryString.fields) {
      const fields = this.queryString.fields.split(',').join(' ');
      this.query = this.query.select(fields);
    } else {
      this.query = this.query.select('-__v');
    }
    return this;
  }

  paginate() {
    const page = this.queryString.page * 1 || 1;
    const limit = this.queryString.limit * 1 || 100;
    const skip = (page - 1) * limit;

    this.query = this.query.skip(skip).limit(limit);
    return this;
  }
}

exports.getAllProducts = async (req, res) => {
  try {
    let query = Product.find();

    // Apply premium filter manually since middleware is disabled
    query = query.find({ premiumProducts: false });

    // Apply filtering
    const queryObj = { ...req.query };
    const excludedFields = ['page', 'sort', 'limit', 'fields'];
    excludedFields.forEach(el => delete queryObj[el]);

    // Advanced filtering
    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, match => `$${match}`);
    query = query.find(JSON.parse(queryStr));

    // Apply sorting
    if (req.query.sort) {
      const sortBy = req.query.sort.split(',').join(' ');
      query = query.sort(sortBy);
    } else {
      query = query.sort('-createdAt');
    }

    // Apply field limiting - simplified for virtual properties
    if (req.query.fields && !req.query.fields.includes('daysPosted')) {
      const fields = req.query.fields.split(',').join(' ');
      query = query.select(fields);
    } else {
      query = query.select('-__v');
    }

    // Apply pagination
    const page = req.query.page * 1 || 1;
    const limit = req.query.limit * 1 || 100;
    const skip = (page - 1) * limit;
    query = query.skip(skip).limit(limit);

    // Count total matching documents before pagination for correct pagination info
    const countQuery = Product.find({ premiumProducts: false }).find(JSON.parse(queryStr));
    const totalResults = await countQuery.countDocuments();

    const products = await query;

    res.status(200).json({
      status: 'success',
      results: totalResults,
      data: {
        products
      }
    });
  } catch (error) {
    res.status(500).json({ 
      status: 'error', 
      message: 'Error fetching products',
      error: error.message 
    });
  }
};

exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ status: 'fail', message: 'Product not found' });
    }

    res.status(200).json({ status: 'success', data: { product } });
  } catch (error) {
    res.status(500).json({ 
      status: 'error', 
      message: 'Error fetching product',
      error: error.message 
    });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const newProduct = await Product.create(req.body);
    res.status(201).json({ status: 'success', data: { product: newProduct } });
  } catch (error) {
    res.status(400).json({ 
      status: 'error', 
      message: 'Error creating product',
      error: error.message 
    });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!product) {
      return res.status(404).json({ status: 'fail', message: 'Product not found' });
    }

    res.status(200).json({ status: 'success', data: { product } });
  } catch (error) {
    res.status(400).json({ 
      status: 'error', 
      message: 'Error updating product',
      error: error.message 
    });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ status: 'fail', message: 'Product not found' });
    }

    res.status(204).json({ status: 'success', data: null });
  } catch (error) {
    res.status(500).json({ 
      status: 'error', 
      message: 'Error deleting product',
      error: error.message 
    });
  }
};

exports.getProductCategoryStats = async (req, res) => {
  try {
    const categoryStats = await Product.aggregate([
      {
        $match: { price: { $lt: 1000 } }
      },
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          averagePrice: { $avg: '$price' },
          minPrice: { $min: '$price' },
          maxPrice: { $max: '$price' },
          products: { $push: { name: '$name', price: '$price', seller: '$seller' } }
        }
      },
      {
        $sort: { averagePrice: 1 }
      },
      {
        $project: {
          category: '$_id',
          count: 1,
          averagePrice: { $round: ['$averagePrice', 2] },
          minPrice: 1,
          maxPrice: 1,
          products: 1,
          _id: 0
        }
      }
    ]);

    res.status(200).json({
      status: 'success',
      results: categoryStats.length,
      data: {
        categoryStats
      }
    });
  } catch (error) {
    res.status(500).json({ 
      status: 'error', 
      message: 'Error fetching category statistics',
      error: error.message 
    });
  }
};

exports.getTopCheapestProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .sort('price')
      .limit(3);

    res.status(200).json({
      status: 'success',
      results: products.length,
      data: {
        products
      }
    });
  } catch (error) {
    res.status(500).json({ 
      status: 'error', 
      message: 'Error fetching cheapest products',
      error: error.message 
    });
  }
};

