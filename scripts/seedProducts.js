const mongoose = require('mongoose');
const Product = require('../models/Product');

const sampleProducts = [
  {
    name: 'Designer Sunglasses',
    price: 8500,
    category: 'Accessories',
    description: 'Used in movie shoot',
    seller: 'Piolo Pascual',
    ratingsAverage: 4.5,
    ratingsQuantity: 23,
    postedDate: new Date('2024-01-15'),
    premiumProducts: true
  },
  {
    name: 'Luxury Wristwatch',
    price: 45000,
    category: 'Jewelry',
    description: 'Pre-loved, limited edition',
    seller: 'Marian Rivera',
    ratingsAverage: 4.8,
    ratingsQuantity: 45,
    postedDate: new Date('2024-02-20')
  },
  {
    name: 'Autographed Script',
    price: 1500,
    category: 'Memorabilia',
    description: 'Final draft of hit rom-com',
    seller: 'Kathryn Bernardo',
    ratingsAverage: 4.9,
    ratingsQuantity: 67,
    postedDate: new Date('2024-03-10')
  },
  {
    name: 'Leather Boots',
    price: 3200,
    category: 'Footwear',
    description: 'Worn on a concert tour, Size 9',
    seller: 'Daniel Padilla',
    ratingsAverage: 4.2,
    ratingsQuantity: 34,
    postedDate: new Date('2024-01-25')
  },
  {
    name: 'Silk Evening Gown',
    price: 12000,
    category: 'Clothing',
    description: 'Red carpet ready, fits XS-Small',
    seller: 'Anne Curtis',
    ratingsAverage: 4.7,
    ratingsQuantity: 56,
    postedDate: new Date('2024-02-15')
  },
  {
    name: 'Vintage Film Camera',
    price: 7500,
    category: 'Electronics',
    description: 'Well-maintained, personal collection',
    seller: 'Dingdong Dantes',
    ratingsAverage: 4.4,
    ratingsQuantity: 28,
    postedDate: new Date('2024-01-20')
  },
  {
    name: 'Signed Basketball',
    price: 5000,
    category: 'Sports',
    description: 'From a celebrity charity game',
    seller: 'Gerald Anderson',
    ratingsAverage: 4.6,
    ratingsQuantity: 41,
    postedDate: new Date('2024-02-10')
  },
  {
    name: 'Denim Jacket',
    price: 2800,
    category: 'Clothing',
    description: 'Distressed style, unisex',
    seller: 'Coco Martin',
    ratingsAverage: 4.3,
    ratingsQuantity: 37
  },
  {
    name: 'Perfume Collection',
    price: 4200,
    category: 'Beauty',
    description: 'Signature scent, 90% full',
    seller: 'Heart Evangelista',
    ratingsAverage: 4.8,
    ratingsQuantity: 62
  },
  {
    name: 'Action Figure Set',
    price: 3500,
    category: 'Collectibles',
    description: 'Rare superhero figures',
    seller: 'Alden Richards',
    ratingsAverage: 4.5,
    ratingsQuantity: 29
  },
  {
    name: 'Yoga Mat & Gear',
    price: 1800,
    category: 'Fitness',
    description: 'Premium quality, barely used',
    seller: 'Liza Soberano',
    ratingsAverage: 4.4,
    ratingsQuantity: 33
  },
  {
    name: 'Acoustic Guitar',
    price: 15000,
    category: 'Instruments',
    description: 'Custom wood, great tone',
    seller: 'James Reid',
    ratingsAverage: 4.7,
    ratingsQuantity: 48
  },
  {
    name: 'Stiletto Heels',
    price: 5500,
    category: 'Footwear',
    description: 'Designer brand, 4-inch heels',
    seller: 'Vice Ganda',
    ratingsAverage: 4.3,
    ratingsQuantity: 25
  },
  {
    name: 'Cookbook (Signed)',
    price: 800,
    category: 'Books',
    description: 'Personal recipes and tips',
    seller: 'Judy Ann Santos',
    ratingsAverage: 4.9,
    ratingsQuantity: 71
  },
  {
    name: 'Travel Backpack',
    price: 4500,
    category: 'Travel',
    description: 'Heavy duty, used for vlogging',
    seller: 'Enrique Gil',
    ratingsAverage: 4.2,
    ratingsQuantity: 31
  },
  {
    name: 'Statement Earrings',
    price: 1200,
    category: 'Jewelry',
    description: 'Handmade, oversized gold hoops',
    seller: 'Nadine Lustre',
    ratingsAverage: 4.6,
    ratingsQuantity: 38
  },
  {
    name: 'Gaming Chair',
    price: 9000,
    category: 'Furniture',
    description: 'Ergonomic, like new',
    seller: 'Joshua Garcia',
    ratingsAverage: 4.5,
    ratingsQuantity: 22
  },
  {
    name: 'Digital Tablet',
    price: 22000,
    category: 'Electronics',
    description: 'For drawing and scripts',
    seller: 'Bea Alonzo',
    ratingsAverage: 4.8,
    ratingsQuantity: 44
  },
  {
    name: 'Retro Vinyl Player',
    price: 6000,
    category: 'Electronics',
    description: 'Built-in speakers, wood finish',
    seller: 'Jericho Rosales',
    ratingsAverage: 4.4,
    ratingsQuantity: 27
  },
  {
    name: 'Summer Fedora Hat',
    price: 950,
    category: 'Accessories',
    description: 'Beach essential, stylish',
    seller: 'Maine Mendoza',
    ratingsAverage: 4.1,
    ratingsQuantity: 19
  },
  {
    name: 'iPhone 17 Pro Max',
    price: 59999,
    category: 'Electronics',
    description: 'Used iPhone',
    seller: 'Diwata',
    ratingsAverage: 4.7,
    ratingsQuantity: 53
  },
  {
    name: 'Batang Quiapo Shirt Signed',
    price: 25000,
    category: 'Clothing',
    description: 'Classic shirt',
    seller: 'Coco Martin',
    ratingsAverage: 4.9,
    ratingsQuantity: 89
  },
  {
    name: 'Celebrity Keychain',
    price: 500,
    category: 'Accessories',
    description: 'Limited edition keychain',
    seller: 'John Lloyd Cruz',
    ratingsAverage: 4.2,
    ratingsQuantity: 15
  },
  {
    name: 'Autographed Photo',
    price: 750,
    category: 'Memorabilia',
    description: 'Signed celebrity photo',
    seller: 'Sarah Geronimo',
    ratingsAverage: 4.6,
    ratingsQuantity: 28
  },
  {
    name: 'Celebrity Socks',
    price: 300,
    category: 'Clothing',
    description: 'Worn once celebrity socks',
    seller: 'Vice Ganda',
    ratingsAverage: 3.8,
    ratingsQuantity: 12
  },
  {
    name: 'Used Book',
    price: 450,
    category: 'Books',
    description: 'Celebrity favorite book',
    seller: 'Kim Chiu',
    ratingsAverage: 4.1,
    ratingsQuantity: 18
  },
  {
    name: 'Celebrity Pen',
    price: 600,
    category: 'Accessories',
    description: 'Pen used in signing events',
    seller: 'Richard Gomez',
    ratingsAverage: 4.3,
    ratingsQuantity: 22
  },
  {
    name: 'Wristband',
    price: 250,
    category: 'Accessories',
    description: 'Concert worn wristband',
    seller: 'Gary Valenciano',
    ratingsAverage: 4.0,
    ratingsQuantity: 19
  },
  {
    name: 'Celebrity Makeup Kit',
    price: 1200,
    category: 'Beauty',
    description: 'Complete makeup set',
    seller: 'Angel Locsin',
    ratingsAverage: 4.4,
    ratingsQuantity: 31,
    postedDate: new Date('2024-01-25'),
    priceDiscount: 900
  },
  {
    name: 'Signed Basketball Jersey',
    price: 3500,
    category: 'Sports',
    description: 'Game-worn jersey',
    seller: 'James Yap',
    ratingsAverage: 4.7,
    ratingsQuantity: 42,
    postedDate: new Date('2024-02-15'),
    priceDiscount: 2800
  },
  {
    name: 'Celebrity Handbag',
    price: 8000,
    category: 'Accessories',
    description: 'Designer brand handbag',
    seller: 'Kris Aquino',
    ratingsAverage: 4.6,
    ratingsQuantity: 28,
    postedDate: new Date('2024-03-05'),
    priceDiscount: 6500
  },
  {
    name: 'Concert Ticket Stub',
    price: 800,
    category: 'Memorabilia',
    description: 'Historic concert ticket',
    seller: 'Ogie Alcasid',
    ratingsAverage: 4.3,
    ratingsQuantity: 16,
    postedDate: new Date('2024-01-10'),
    priceDiscount: 600
  },
  {
    name: 'Celebrity Sunglasses Case',
    price: 600,
    category: 'Accessories',
    description: 'Protective case',
    seller: ' Toni Gonzaga',
    ratingsAverage: 4.1,
    ratingsQuantity: 23,
    postedDate: new Date('2024-02-28'),
    priceDiscount: 450
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect('mongodb+srv://jhayvyadajar_db_user:jmJ8cGYX5MG6Ihnj@cluster0.6tkt41j.mongodb.net/marketplace?retryWrites=true&w=majority');

    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany();
    console.log('Cleared existing products');

    // Insert sample products
    await Product.create(sampleProducts);
    console.log(`Successfully created ${sampleProducts.length} sample products!`);

    console.log('\nSample products created:');
    sampleProducts.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - $${product.price} (${product.category})`);
    });

    await mongoose.disconnect();
    console.log('\nDisconnected from MongoDB');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
