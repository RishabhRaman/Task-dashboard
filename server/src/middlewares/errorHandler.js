import { ApiError } from '../utils/ApiError.js';

export function notFound(req, res, next) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode && Number.isInteger(err.statusCode) ? err.statusCode : 500;

  // Mongoose duplicate key error
  if (err?.code === 11000) {
    const fields = Object.keys(err.keyValue || {});
    return res.status(409).json({
      message: `Duplicate value for: ${fields.join(', ')}`,
      details: err.keyValue,
    });
  }

  // Mongoose cast error (invalid ObjectId)
  if (err?.name === 'CastError') {
    return res.status(400).json({
      message: 'Invalid identifier provided.',
      details: { path: err.path, value: err.value },
    });
  }

  // Express-validator handled elsewhere; this catches any other errors.
  return res.status(statusCode).json({
    message: err.message || 'Internal Server Error',
    details: err.details,
  });
}


