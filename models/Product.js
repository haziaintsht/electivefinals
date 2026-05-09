const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    maxlength: [100, 'Product name cannot exceed 100 characters'],
    minlength: [2, 'Product name must be at least 2 characters']
  },
  price: {
    type: Number,
    required: [true, 'Product price is required'],
    min: [0, 'Price cannot be negative'],
    max: [1000000, 'Price cannot exceed 1,000,000']
  },
  category: {
    type: String,
    required: [true, 'Product category is required'],
    trim: true,
    enum: {
      values: ['Electronics', 'Clothing', 'Accessories', 'Jewelry', 'Footwear', 'Books', 'Sports', 'Beauty', 'Furniture', 'Memorabilia', 'Photography', 'Collectibles', 'Fitness', 'Instruments', 'Travel'],
      message: 'Category must be one of: Electronics, Clothing, Accessories, Jewelry, Footwear, Books, Sports, Beauty, Furniture, Memorabilia, Photography, Collectibles, Fitness, Instruments, Travel'
    }
  },
  description: {
    type: String,
    required: [true, 'Product description is required'],
    trim: true,
    maxlength: [50, 'Description cannot exceed 50 characters'],
    minlength: [10, 'Description must be at least 10 characters']
  },
  seller: {
    type: String,
    required: [true, 'Seller name is required'],
    trim: true,
    maxlength: [50, 'Seller name cannot exceed 50 characters'],
    minlength: [2, 'Seller name must be at least 2 characters']
  },
  ratingsAverage: {
    type: Number,
    default: 4.5,
    min: [1, 'Rating must be above 1.0'],
    max: [5, 'Rating must be below 5.0'],
    set: val => Math.round(val * 10) / 10
  },
  ratingsQuantity: {
    type: Number,
    default: 0
  },
  postedDate: {
    type: Date,
    default: Date.now
  },
  premiumProducts: {
    type: Boolean,
    default: false
  },
  priceDiscount: {
    type: Number,
    validate: {
      validator: function(value) {
        return value === undefined || value < this.price;
      },
      message: 'Discount price must be less than the original price'
    }
  },
  productSlug: {
    type: String
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual property for days posted
productSchema.virtual('daysPosted').get(function() {
  const now = new Date();
  const posted = new Date(this.postedDate);
  const diffTime = Math.abs(now - posted);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
});

// Document middleware: runs before .save() and .create()
productSchema.pre('save', async function() {
  if (this.name && !this.productSlug) {
    this.productSlug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .toUpperCase();
  }
});

// Query middleware: runs before .find()
productSchema.pre(/^find/, function() {
  this.where({ premiumProducts: false });
});

// Aggregate middleware: runs before .aggregate()
productSchema.pre('aggregate', function() {
  this.pipeline().unshift({ $match: { premiumProducts: false } });
});

// Index for better performance
productSchema.index({ price: 1 });
productSchema.index({ category: 1 });
productSchema.index({ seller: 1 });
productSchema.index({ ratingsAverage: -1 });

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
