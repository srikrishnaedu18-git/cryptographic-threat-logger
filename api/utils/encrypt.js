const crypto = require('crypto');

function encrypt(text) {
  const key = Buffer.from(process.env.AES_KEY, 'utf8');
  const iv = Buffer.alloc(16, 0);
  const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return encrypted;
}

module.exports = { encrypt };
