const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');


const checkBody = (req, res, next) => {
  if (!req.body.name || !req.body.price) {
    return res.status(400).json({
      status: 'fail',
      message: 'Missing required fields: name and price are required.'
    });
  }
  next();
};


router.param('id', (req, res, next, val) => {
  if (!val.match(/^[0-9a-fA-F]{24}$/)) {
    return res.status(400).json({ status: 'fail', message: 'Invalid ID format. Must be a valid MongoDB ObjectId.' });
  }
  next();
});

router
  .route('/')
  .get(productController.getAllProducts)
  .post(checkBody, productController.createProduct);

// Aliasing route for top 3 cheapest products (must come before /:id route)
router.get('/top-3-cheapest', productController.getTopCheapestProducts);

// Product category aggregation route
router.get('/product-category', productController.getProductCategoryStats);

router
  .route('/:id')
  .get(productController.getProduct)
  .patch(productController.updateProduct)
  .delete(productController.deleteProduct);

module.exports = router;