const { isDevelopment } = require('../config/env');

const errorHandler = (err, req, res, next) => {
  // Default error values
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';
  let details = null;

  // Prisma errors
  if (err.code === 'P2002') {
    statusCode = 409;
    message = `A record with this ${err.meta?.target[0]} already exists`;
  } else if (err.code === 'P2025') {
    statusCode = 404;
    message = 'Record not found';
  } else if (err.code?.startsWith('P')) {
    statusCode = 400;
    message = 'Database error';
  }

  // Validation errors
  if (err.details && Array.isArray(err.details)) {
    statusCode = 400;
    message = 'Validation error';
    details = err.details.map(detail => ({
      field: detail.path.join('.'),
      message: detail.message,
    }));
  }

  const response = {
    success: false,
    statusCode,
    message,
  };

  if (details) {
    response.details = details;
  }

  if (isDevelopment) {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
};

module.exports = errorHandler;
