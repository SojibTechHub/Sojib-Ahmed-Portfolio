import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import Admin from '../models/Admin.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';

const getConfiguredAdmin = () => ({
  email: (process.env.ADMIN_EMAIL || '').toLowerCase().trim(),
  password: process.env.ADMIN_PASSWORD || '',
});

const generateToken = (id, email) => {
  return jwt.sign({ id, email }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return errorResponse(res, 'Email and password are required', 400);
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const rawPassword = String(password);
    const trimmedPassword = rawPassword.trim();
    const configured = getConfiguredAdmin();
    const matchesConfigured =
      Boolean(configured.email && configured.password) &&
      normalizedEmail === configured.email &&
      (rawPassword === configured.password || trimmedPassword === configured.password);

    if (mongoose.connection.readyState !== 1) {
      if (!matchesConfigured) {
        return errorResponse(res, 'Invalid email or password', 401);
      }
      const token = generateToken('env-admin', configured.email);
      return successResponse(
        res,
        { token, admin: { email: configured.email } },
        'Login successful (offline mode)'
      );
    }

    let admin = await Admin.findOne({ email: normalizedEmail });

    // Auto-provision or sync configured owner credentials in DB when logging in with matching env credentials
    if (matchesConfigured) {
      if (!admin) {
        admin = await Admin.create({ email: configured.email, password: configured.password });
      } else if (!(await admin.comparePassword(password))) {
        admin.password = configured.password;
        await admin.save();
      }
      const token = generateToken(admin._id, admin.email);
      return successResponse(res, { token, admin: { email: admin.email } }, 'Login successful');
    }

    if (!admin || !(await admin.comparePassword(password))) {
      return errorResponse(res, 'Invalid email or password', 401);
    }

    const token = generateToken(admin._id, admin.email);
    successResponse(res, { token, admin: { email: admin.email } }, 'Login successful');
  } catch (error) { next(error); }
};

export const logout = async (req, res, next) => {
  try {
    successResponse(res, null, 'Logged out successfully');
  } catch (error) { next(error); }
};

export const refresh = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return errorResponse(res, 'No token provided', 401);
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const newToken = generateToken(decoded.id, decoded.email);
    successResponse(res, { token: newToken }, 'Token refreshed');
  } catch (error) {
    return errorResponse(res, 'Invalid token', 401);
  }
};
