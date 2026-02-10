import { Router } from 'express';
import { body, param, query } from 'express-validator';
import { asyncHandler } from '../utils/asyncHandler.js';
import { validate } from '../middlewares/validate.js';
import { authRequired } from '../middlewares/auth.js';
import {
  createTaskController,
  deleteTaskController,
  listTasksController,
  updateTaskController,
} from '../controllers/taskController.js';

export const taskRoutes = Router();

taskRoutes.use(authRequired);

taskRoutes.post(
  '/',
  [
    body('title').isString().trim().isLength({ min: 1, max: 120 }).withMessage('Title is required (1-120 chars)'),
    body('description')
      .optional()
      .isString()
      .trim()
      .isLength({ max: 2000 })
      .withMessage('Description max length is 2000'),
    body('status')
      .optional()
      .isIn(['pending', 'completed'])
      .withMessage('Status must be one of: pending, completed'),
    validate,
  ],
  asyncHandler(createTaskController)
);

taskRoutes.get(
  '/',
  [
    query('search').optional().isString().trim().isLength({ min: 1, max: 120 }),
    query('status').optional().isIn(['pending', 'completed']),
    validate,
  ],
  asyncHandler(listTasksController)
);

taskRoutes.put(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid task id'),
    body('title').optional().isString().trim().isLength({ min: 1, max: 120 }),
    body('description').optional().isString().trim().isLength({ max: 2000 }),
    body('status').optional().isIn(['pending', 'completed']),
    validate,
  ],
  asyncHandler(updateTaskController)
);

taskRoutes.delete(
  '/:id',
  [param('id').isMongoId().withMessage('Invalid task id'), validate],
  asyncHandler(deleteTaskController)
);


