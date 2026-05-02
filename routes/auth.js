const express = require('express');
const router = express.Router();
const { users } = require('../store');

// Signup
router.post('/signup', (req, res) => {
  const { name, email, password } = req.body;
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ message: 'User already exists' });
  }
  const newUser = { id: Date.now().toString(), name, email, password, role: 'customer' };
  users.push(newUser);
  res.status(201).json({ message: 'Account created successfully', user: { id: newUser.id, name, email, role: newUser.role } });
});

// Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  res.json({ message: 'Login successful', user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

module.exports = router;