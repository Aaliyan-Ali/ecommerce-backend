const express = require('express');
const router = express.Router();
const { products } = require('../store');

// Get all products
router.get('/', (req, res) => {
  res.json(products);
});

// Get single product
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

// Add product (admin)
router.post('/', (req, res) => {
  const { name, price, description, image, stock } = req.body;
  const newProduct = {
    id: Date.now().toString(),
    name,
    price: Number(price),
    description,
    image: image || 'https://via.placeholder.com/150',
    stock: Number(stock) || 0
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// Update product
router.put('/:id', (req, res) => {
  const index = products.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Product not found' });
  products[index] = { ...products[index], ...req.body };
  res.json(products[index]);
});

// Delete product
router.delete('/:id', (req, res) => {
  const index = products.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Product not found' });
  products.splice(index, 1);
  res.json({ message: 'Product deleted' });
});

module.exports = router;