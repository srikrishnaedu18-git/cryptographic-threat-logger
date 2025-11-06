const crypto = require('crypto');

module.exports = function (req, res, next) {
  const { token, signature } = req.body;

  const hmac = crypto.createHmac('sha256', process.env.HMAC_SECRET);
  hmac.update(token);
  const expectedSig = hmac.digest('hex');

  if (signature !== expectedSig) {
    return res.status(403).json({ message: 'HMAC signature mismatch' });
  }

  next();
};
