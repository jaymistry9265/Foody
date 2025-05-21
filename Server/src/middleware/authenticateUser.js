const jwt = require('jsonwebtoken');
const User = require('../models/User'); // Adjust path to where your model is located
require('dotenv').config(); // ✅ Make sure dotenv is loaded at the top
const cookieParser = require('cookie-parser');

console.log('JWT_SECRET:', process.env.JWT_SECRET);

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';


const authenticateUser = async (req, res, next) => {
  const token = req.cookies.token || req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token provided' });
  console.log("Received Token:", token);


  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    // ✅ Find user in DB using decoded.id
    const existingUser = await User.findById(decoded.id);
    console.log("existingUser",existingUser)
    if (!existingUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    req.user = existingUser; // attach full user to request
    req.user.id = existingUser._id; // Add this line

    next();
  } catch (err) {
    console.log('JWT verify error:', err.message);
    return res.status(403).json({ message: 'Invalid token' });
  }
};

module.exports = authenticateUser;
