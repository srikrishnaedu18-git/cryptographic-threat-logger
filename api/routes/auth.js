const express = require('express');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const router = express.Router();

router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username === 'admin' && password === 'pass123') {
    const token = jwt.sign({ user: username }, process.env.JWT_SECRET, { expiresIn: '1h' });

    const hmac = crypto.createHmac('sha256', process.env.HMAC_SECRET);
    hmac.update(token);
    const signature = hmac.digest('hex');

    res.json({ token, signature });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

module.exports = router;
