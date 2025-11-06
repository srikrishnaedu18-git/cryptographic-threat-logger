const express = require('express');
const jwt = require('jsonwebtoken');
const { encrypt } = require('../utils/encrypt');
const router = express.Router();

router.post('/secure-data', (req, res) => {
  const { token } = req.body;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const data = `Sensitive data for ${decoded.user}`;
    const encrypted = encrypt(data);
    res.json({ encrypted });
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
});

router.get("/",(req,res)=>{
    res.send("Server Working successfully !! ");
});

module.exports = router;
