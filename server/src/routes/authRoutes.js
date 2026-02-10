import { Router } from 'express';
import { body } from 'express-validator';
import { asyncHandler } from '../utils/asyncHandler.js';
import { validate } from '../middlewares/validate.js';
import { loginController, signupController } from '../controllers/authController.js';

export const authRoutes = Router();

authRoutes.post(
  '/signup',
  [
    body('name').isString().trim().isLength({ min: 2, max: 80 }).withMessage('Name must be 2-80 characters'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('password')
      .isString()
      .isLength({ min: 8, max: 72 })
      .withMessage('Password must be 8-72 characters'),
    validate,
  ],
  asyncHandler(signupController)
);

authRoutes.post(
  '/login',
  [
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('password').isString().notEmpty().withMessage('Password is required'),
    validate,
  ],
  asyncHandler(loginController)
);


