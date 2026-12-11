const jwt = require('jsonwebtoken');

const generateToken = (userId) => {
  const secretKey = '3ef5339a9f98c7cd0b0fce80242ac24234b522250515b65c20b097a640a0180477a309ee9c13d523240161d3254df64f481496f33cc2129129c23ddb29ea2071'; // Replace with your own secret key
  const expiresIn = '1h'; // Token expiration time

  return jwt.sign({ userId }, secretKey, { expiresIn });
};

const authenticateToken = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ message: 'Authentication required' });
  }

  jwt.verify(token, 'your_secret_key', (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: 'Invalid token' });
    }

    req.userId = decoded.userId;
    next();
  });
};

module.exports = { generateToken, authenticateToken };
