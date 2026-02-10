import jwt from 'jsonwebtoken';
import { ApiError } from '../utils/ApiError.js';
import { User } from '../models/User.js';

export function authRequired(req, res, next) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');

  if (scheme !== 'Bearer' || !token) {
    console.warn('⚠️ Authorization header missing or invalid:', {
      hasHeader: !!req.headers.authorization,
      scheme,
      hasToken: !!token,
      path: req.path,
    });
    return next(new ApiError(401, 'Authorization token missing'));
  }

  if (!process.env.JWT_SECRET) {
    console.error('❌ JWT_SECRET is not set in environment variables');
    return next(new ApiError(500, 'Server configuration error'));
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload; // { sub: userId }
    console.log('✅ Token verified successfully for user:', payload.sub);
    return next();
  } catch (err) {
    console.error('❌ JWT verification failed:', {
      message: err.message,
      name: err.name,
      path: req.path,
      tokenPreview: token.substring(0, 20) + '...',
    });
    return next(new ApiError(401, 'Invalid or expired token'));
  }
}

export async function attachUser(req, res, next) {
  if (!req.user?.sub) return next(new ApiError(401, 'Unauthorized'));
  const user = await User.findById(req.user.sub).select('_id name email');
  if (!user) return next(new ApiError(401, 'User not found'));
  req.currentUser = user;
  return next();
}


