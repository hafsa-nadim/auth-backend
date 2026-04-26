// routes/auth.js
import express from 'express';
import { register, login, logout } from '../controllers/authController.js';
const router = express.Router();
router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);
export default router;

// middleware/protect.js
import jwt from 'jsonwebtoken';
export const protect = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ msg: 'Not authorized' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch { res.status(401).json({ msg: 'Invalid token' }); }
};
