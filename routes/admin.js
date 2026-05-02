const express = require('express');
const router = express.Router();
const { users, products, orders } = require('../store');

// Get all users (hide passwords)
router.get('/users', (req, res) => {
  const safeUsers = users.map(({ password, ...u }) => u);
  res.json(safeUsers);
});

// Update user
router.put('/users/:id', (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  Object.assign(user, req.body);
  res.json({ message: 'User updated', user });
});

// Delete user
router.delete('/users/:id', (req, res) => {
  const index = users.findIndex(u => u.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'User not found' });
  users.splice(index, 1);
  res.json({ message: 'User deleted' });
});

// Get all orders
router.get('/orders', (req, res) => {
  res.json(orders);
});

// Analytics (simple counts)
router.get('/analytics', (req, res) => {
  res.json({
    totalUsers: users.length,
    totalProducts: products.length,
    totalOrders: orders.length,
    revenue: orders.reduce((sum, o) => sum + o.items.reduce((s, i) => {
      const prod = products.find(p => p.id === i.productId);
      return s + (prod ? prod.price * i.quantity : 0);
    }, 0), 0)
  });
});

module.exports = router;