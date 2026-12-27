const multer = require('multer');
const { Prisma } = require('@prisma/client');
const AppError = require('../utils/appError');
const config = require('../config/env');

function notFoundHandler(req, res, next) {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error.';
  let details = err.details || null;

  // Handle Multer upload errors
  if (err instanceof multer.MulterError) {
    statusCode = 400;
    if (err.code === 'LIMIT_FILE_SIZE') {
      const limitMb = (config.maxCsvFileSize / (1024 * 1024)).toFixed(1);
      message = `Uploaded file exceeds the maximum allowed size of ${limitMb} MB.`;
    } else if (err.code === 'LIMIT_UNEXPECTED_FILE') {
      message = 'Unexpected upload field. Send the CSV file using form field name "file".';
    } else {
      message = `File upload error: ${err.message}`;
    }
  }

  // Handle malformed JSON request bodies
  if (err.type === 'entity.parse.failed') {
    statusCode = 400;
    message = 'Invalid JSON payload in request body.';
  }

  // Handle Prisma known database errors without leaking credentials or stack traces
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      statusCode = 409;
      const target = Array.isArray(err.meta?.target) ? err.meta.target.join(', ') : 'unique field';
      message = `A record with this ${target} already exists.`;
    } else if (err.code === 'P2025') {
      statusCode = 404;
      message = 'Requested database record was not found.';
    } else if (err.code === 'P2003') {
      statusCode = 409;
      message = 'Operation violates a database relationship constraint.';
    } else {
      statusCode = 500;
      message = 'A database error occurred while processing the request.';
    }
  } else if (err instanceof Prisma.PrismaClientInitializationError) {
    statusCode = 503;
    message = 'Database connection is unavailable. Ensure PostgreSQL is running and DATABASE_URL is configured.';
  } else if (err instanceof Prisma.PrismaClientValidationError) {
    statusCode = 400;
    message = 'Invalid data provided for database operation.';
  }

  // Log unexpected server errors for debugging
  if (statusCode >= 500) {
    console.error(`[ERROR] ${req.method} ${req.originalUrl}:`, err.message);
  }

  const responseBody = {
    success: false,
    message,
  };

  if (details) {
    responseBody.details = details;
  }

  if (config.nodeEnv === 'development' && statusCode >= 500 && !err.isOperational) {
    responseBody.error = err.name;
  }

  res.status(statusCode).json(responseBody);
}

module.exports = {
  notFoundHandler,
  errorHandler,
};
