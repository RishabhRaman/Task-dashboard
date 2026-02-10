import { Router } from 'express';
import { body } from 'express-validator';
import { asyncHandler } from '../utils/asyncHandler.js';
import { validate } from '../middlewares/validate.js';
import { authRequired } from '../middlewares/auth.js';
import { getMeController, updateMeController } from '../controllers/userController.js';

export const userRoutes = Router();

userRoutes.get('/me', authRequired, asyncHandler(getMeController));

userRoutes.put(
  '/me',
  authRequired,
  [
    body('name')
      .optional()
      .isString()
      .trim()
      .isLength({ min: 2, max: 80 })
      .withMessage('Name must be 2-80 characters'),
    body('email').optional().isEmail().normalizeEmail().withMessage('Valid email is required'),
    validate,
  ],
  asyncHandler(updateMeController)
);


