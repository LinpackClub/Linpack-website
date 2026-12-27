/**
 * Registry of supported CSV formats.
 * Keeping CSV format definitions separate allows new club/event CSV templates
 * to be added later without changing attendance logic.
 */
const CSV_FORMATS = {
  default: {
    name: 'default',
    description: 'Standard student import format',
    requiredColumns: ['registrationNumber', 'name', 'email'],
    mapRow(row) {
      return {
        registrationNumber: (row.registrationNumber || '').trim(),
        name: (row.name || '').trim(),
        email: (row.email || '').trim().toLowerCase(),
      };
    },
  },
};

function getCsvFormat(formatKey = 'default') {
  return CSV_FORMATS[formatKey] || null;
}

module.exports = {
  CSV_FORMATS,
  getCsvFormat,
};
