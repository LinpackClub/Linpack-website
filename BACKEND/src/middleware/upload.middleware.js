const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const multer = require('multer');
const config = require('../config/env');
const AppError = require('../utils/appError');

// Ensure uploads directory exists at runtime
if (!fs.existsSync(config.uploadsDir)) {
  fs.mkdirSync(config.uploadsDir, { recursive: true });
}

const ALLOWED_MIME_TYPES = new Set([
  'text/csv',
  'application/csv',
  'application/vnd.ms-excel',
  'text/plain',
  'application/octet-stream',
]);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, config.uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}`;
    cb(null, `students-${uniqueSuffix}.csv`);
  },
});

function fileFilter(req, file, cb) {
  const ext = path.extname(file.originalname || '').toLowerCase();
  const isCsvExt = ext === '.csv';
  const isAllowedMime = ALLOWED_MIME_TYPES.has((file.mimetype || '').toLowerCase());

  if (!isCsvExt || !isAllowedMime) {
    return cb(new AppError('Only valid CSV (.csv) files are allowed.', 400), false);
  }

  return cb(null, true);
}

const uploadCsvMiddleware = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: config.maxCsvFileSize,
    files: 1,
  },
});

module.exports = {
  uploadCsvMiddleware,
};
