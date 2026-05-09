const express = require('express');
const morgan = require('morgan');
const path = require('path');
const fs = require('fs');
const url = require('url');

const productRouter = require('./routes/productRoutes');
const replaceTemplate = require('./modules/replaceTemplate');
const Product = require('./models/Product');

const app = express();


app.use(morgan('dev'));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));


const templateOverview = fs.readFileSync(path.join(__dirname, 'templates', 'template-overview.html'), 'utf-8');
const templateCard = fs.readFileSync(path.join(__dirname, 'templates', 'template-card.html'), 'utf-8');
const templateItem = fs.readFileSync(path.join(__dirname, 'templates', 'template-item.html'), 'utf-8');


app.get('/overview', async (req, res) => {
  try {
    let query = Product.find();
    
    // Filtering
    const { category, price, sort, limit = 10, page = 1 } = req.query;
    
    if (category) {
      query = query.where('category', category);
    }
    
    if (price) {
      if (price.gte) query = query.where('price').gte(price.gte);
      if (price.lte) query = query.where('price').lte(price.lte);
    }
    
    // Price range filtering from query string
    if (req.query['price[gte]']) {
      query = query.where('price').gte(req.query['price[gte]']);
    }
    if (req.query['price[lte]']) {
      query = query.where('price').lte(req.query['price[lte]']);
    }
    
    // Sorting
    if (sort) {
      query = query.sort(sort);
    } else {
      query = query.sort('-createdAt');
    }
    
    // Pagination
    const limitNum = parseInt(limit) || 10;
    const pageNum = parseInt(page) || 1;
    const skip = (pageNum - 1) * limitNum;
    query = query.skip(skip).limit(limitNum);
    
    const products = await query;
    const cardsHTML = products.map(item => replaceTemplate(templateCard, item)).join('');
    const output = templateOverview.replace('{{PRODUCT_CARDS}}', cardsHTML);
    res.status(200).send(output);
  } catch (error) {
    res.status(500).send('<h2>Error loading products</h2><a href="/overview">Go back</a>');
  }
});

app.get('/item', async (req, res) => {
  try {
    const { query } = url.parse(req.url, true);
    const id = query.id;
    const item = await Product.findById(id);

    if (!item) {
      return res.status(404).send('<h2>Product not found</h2><a href="/overview">Go back</a>');
    }

    const output = replaceTemplate(templateItem, item);
    res.status(200).send(output);
  } catch (error) {
    res.status(500).send('<h2>Error loading product</h2><a href="/overview">Go back</a>');
  }
});


app.use('/api/v1/products', productRouter);

// 404
app.all('*', (req, res) => {
  res.status(404).json({ status: 'fail', message: `Route ${req.originalUrl} not found` });
});

module.exports = app;