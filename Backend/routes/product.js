const express = require('express');
const router = express.Router();
const Product = require('../model/Product');

// ✅ Add a product
router.post('/add', async (req, res) => {
  try {
    const { name, description, category, price, image, stock } = req.body;
    const product = new Product({ name, description, category, price, image, stock });
    await product.save();
    res.status(201).json({ message: "Product added", product });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
});

// ✅ Get all products
router.get('/all', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
});

// ✅ Get products by category
router.get('/category/:cat', async (req, res) => {
  try {
    const products = await Product.find({ category: req.params.cat });
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
})

module.exports = router;
