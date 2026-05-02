const express = require('express');
const router = express.Router();
const { orders, products } = require('../store');

// Create order (checkout)
router.post('/', (req, res) => {
  const { userId, items, delivery, payment } = req.body;
  const order = {
    id: Date.now().toString(),
    userId,
    items,               // [{productId, quantity}]
    delivery,            // {address, city, phone}
    payment,             // {method, status: 'paid'}
    date: new Date().toISOString()
  };
  orders.push(order);
  // optional: reduce stock
  res.status(201).json({ message: 'Order placed', order });
});

// Get user orders
router.get('/user/:userId', (req, res) => {
  const userOrders = orders.filter(o => o.userId === req.params.userId);
  res.json(userOrders);
});

module.exports = router;