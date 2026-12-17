import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import Admin from '../models/Admin.js';

export const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization?.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies?.token) {
    token = req.cookies.token;
  }
  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized, no token' });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const configuredEmail = (process.env.ADMIN_EMAIL || 'sojibahmedshorif25@gmail.com').toLowerCase().trim();

    if (decoded.id === 'env-admin' || mongoose.connection.readyState !== 1) {
      if ((decoded.email || '').toLowerCase() !== configuredEmail) {
        return res.status(401).json({ success: false, message: 'Admin not authorized' });
      }
      req.admin = { _id: decoded.id, email: configuredEmail };
      return next();
    }

    req.admin = await Admin.findById(decoded.id).select('-password');
    if (!req.admin) {
      return res.status(401).json({ success: false, message: 'Admin not found' });
    }
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Token invalid or expired' });
  }
};
