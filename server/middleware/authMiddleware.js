import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {
  let token;

  // Parse authorization headers
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];

      // Decode and verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'nutrifit_secret_jwt_key_998877!');

      // Get user from token and exclude password field
      req.user = await User.findById(decoded.id);

      if (!req.user) {
        return res.status(404).json({ success: false, error: 'User account not found' });
      }

      return next(); // Proceed to route controller
    } catch (error) {
      console.error('Auth token verification error:', error.message);
      return res.status(401).json({ success: false, error: 'Not authorized, invalid token' });
    }
  }

  if (!token) {
    return res.status(401).json({ success: false, error: 'Not authorized, no access token provided' });
  }
};
