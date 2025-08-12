const jwt = require('jsonwebtoken');
// const User = require('../models/User');

module.exports = async (req, res, next) => {
  // 1. Get token from cookies or Authorization header
  const token = req.cookies?.token || req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401)
      .header('Access-Control-Allow-Origin', 'http://localhost:5173')
      .header('Access-Control-Allow-Credentials', 'true')
      .json({ error: 'Authentication required' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (err) {
    res.clearCookie('token');
    return res.status(401)
      .header('Access-Control-Allow-Origin', 'http://localhost:5173')
      .header('Access-Control-Allow-Credentials', 'true')
      .json({ error: 'Invalid or expired token' });
  }
};