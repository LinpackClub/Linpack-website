const AppError = require('./appError');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const TIME_REGEX = /^([01]\d|2[0-3]):([0-5]\d)$/;
const VALID_STATUSES = new Set(['PRESENT', 'ABSENT']);

function parsePositiveInt(value, fieldName = 'id') {
  if (value === undefined || value === null || value === '') {
    throw new AppError(`${fieldName} is required.`, 400);
  }

  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new AppError(`${fieldName} must be a positive integer.`, 400);
  }

  return parsed;
}

function parseNonEmptyString(value, fieldName, maxLength = 255) {
  if (typeof value !== 'string' || !value.trim()) {
    throw new AppError(`${fieldName} is required and cannot be empty.`, 400);
  }

  const trimmed = value.trim();
  if (trimmed.length > maxLength) {
    throw new AppError(`${fieldName} must be at most ${maxLength} characters.`, 400);
  }

  return trimmed;
}

function isValidEmail(email) {
  return typeof email === 'string' && EMAIL_REGEX.test(email.trim());
}

/**
 * Parses a YYYY-MM-DD date string into a UTC midnight Date object suitable for PostgreSQL @db.Date.
 */
function parseDateOnly(value, fieldName = 'date') {
  if (typeof value !== 'string' || !DATE_REGEX.test(value.trim())) {
    throw new AppError(`${fieldName} must be in YYYY-MM-DD format.`, 400);
  }

  const trimmed = value.trim();
  const [year, month, day] = trimmed.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    throw new AppError(`${fieldName} is not a valid calendar date.`, 400);
  }

  return date;
}

function formatDateOnly(dateValue) {
  if (!dateValue) return null;
  const date = dateValue instanceof Date ? dateValue : new Date(dateValue);
  return date.toISOString().slice(0, 10);
}

function parseTimeString(value, fieldName) {
  if (typeof value !== 'string' || !TIME_REGEX.test(value.trim())) {
    throw new AppError(`${fieldName} must be in 24-hour HH:MM format (e.g. 09:30, 14:00).`, 400);
  }
  return value.trim();
}

function timeToMinutes(timeString) {
  const [hours, minutes] = timeString.split(':').map(Number);
  return hours * 60 + minutes;
}

function parseAttendanceStatus(value, fieldName = 'status') {
  if (typeof value !== 'string' || !value.trim()) {
    throw new AppError(`${fieldName} is required and must be PRESENT or ABSENT.`, 400);
  }

  const normalized = value.trim().toUpperCase();
  if (!VALID_STATUSES.has(normalized)) {
    throw new AppError(`${fieldName} must be either PRESENT or ABSENT.`, 400);
  }

  return normalized;
}

function parseOptionalTimestamp(value, fieldName) {
  if (value === undefined || value === null || value === '') {
    return null;
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    throw new AppError(`${fieldName} must be a valid ISO date-time string.`, 400);
  }

  return date;
}

function calculatePercentage(part, total) {
  if (!total || total <= 0) return 0;
  return Number(((part / total) * 100).toFixed(2));
}

module.exports = {
  parsePositiveInt,
  parseNonEmptyString,
  isValidEmail,
  parseDateOnly,
  formatDateOnly,
  parseTimeString,
  timeToMinutes,
  parseAttendanceStatus,
  parseOptionalTimestamp,
  calculatePercentage,
};
