const fs = require('fs');
const { Readable } = require('stream');
const csvParser = require('csv-parser');
const AppError = require('../utils/appError');
const { getCsvFormat } = require('../utils/csvFormats');
const { isValidEmail } = require('../utils/validators');

/**
 * Safely deletes a temporary uploaded file from disk.
 */
async function deleteFileSafe(filePath) {
  if (!filePath) return;
  try {
    await fs.promises.unlink(filePath);
  } catch (err) {
    if (err.code !== 'ENOENT') {
      console.error(`Failed to delete temporary file "${filePath}":`, err.message);
    }
  }
}

/**
 * Reads, validates, and parses a CSV file into structured student JSON records.
 * Completely independent from database and attendance logic so additional CSV
 * formats can be plugged in via utils/csvFormats.js.
 */
async function parseStudentCsv(filePath, formatKey = 'default') {
  const format = getCsvFormat(formatKey);
  if (!format) {
    throw new AppError(`Unsupported CSV format "${formatKey}".`, 400);
  }

  // Ensure file exists and is not empty
  let stats;
  try {
    stats = await fs.promises.stat(filePath);
  } catch {
    throw new AppError('Uploaded CSV file could not be read.', 400);
  }

  if (stats.size === 0) {
    throw new AppError('The uploaded CSV file is empty.', 400);
  }

  const rawContent = await fs.promises.readFile(filePath, 'utf8');
  const { normalizedContent, skippedLeadingLines } = normalizeCsvContent(rawContent);
  if (!normalizedContent) {
    throw new AppError('The uploaded CSV file contains no data.', 400);
  }

  const { headers, rows } = await readCsvStream(normalizedContent);

  if (!headers || headers.length === 0) {
    throw new AppError('The uploaded CSV file is missing a header row.', 400);
  }

  const missingColumns = format.requiredColumns.filter((col) => !headers.includes(col));
  if (missingColumns.length > 0) {
    throw new AppError(
      `Missing required CSV column(s): ${missingColumns.join(', ')}.`,
      400,
      {
        expectedColumns: format.requiredColumns,
        receivedColumns: headers,
        missingColumns,
      }
    );
  }

  if (rows.length === 0) {
    throw new AppError('The uploaded CSV file contains headers but no student rows.', 400);
  }

  const validStudents = [];
  const invalidRows = [];
  const duplicateInFile = [];
  const seenRegistrationNumbers = new Set();

  rows.forEach((rawRow, index) => {
    const rowNumber = skippedLeadingLines + index + 2; // Row 1 is the header row
    const mapped = format.mapRow(rawRow);

    // Skip completely blank trailing lines
    if (!mapped.registrationNumber && !mapped.name && !mapped.email) {
      return;
    }

    const rowErrors = [];

    if (!mapped.registrationNumber) {
      rowErrors.push('registrationNumber is required');
    } else if (mapped.registrationNumber.length > 64) {
      rowErrors.push('registrationNumber must be at most 64 characters');
    }

    if (!mapped.name) {
      rowErrors.push('name is required');
    } else if (mapped.name.length > 150) {
      rowErrors.push('name must be at most 150 characters');
    }

    if (!mapped.email) {
      rowErrors.push('email is required');
    } else if (!isValidEmail(mapped.email)) {
      rowErrors.push('email format is invalid');
    } else if (mapped.email.length > 255) {
      rowErrors.push('email must be at most 255 characters');
    }

    if (rowErrors.length > 0) {
      invalidRows.push({
        rowNumber,
        data: mapped,
        errors: rowErrors,
      });
      return;
    }

    const normalizedKey = mapped.registrationNumber.toLowerCase();
    if (seenRegistrationNumbers.has(normalizedKey)) {
      duplicateInFile.push({
        rowNumber,
        registrationNumber: mapped.registrationNumber,
        reason: 'Duplicate registrationNumber within the uploaded CSV file',
      });
      return;
    }

    seenRegistrationNumbers.add(normalizedKey);
    validStudents.push(mapped);
  });

  if (validStudents.length === 0) {
    throw new AppError(
      'No valid student rows were found in the uploaded CSV file.',
      400,
      {
        totalRows: rows.length,
        invalidRows,
        duplicateInFile,
      }
    );
  }

  return {
    format: format.name,
    totalRows: rows.length,
    validStudents,
    invalidRows,
    duplicateInFile,
  };
}

/**
 * Strips leading UTF-8 BOMs, normalizes line endings to LF, and skips leading
 * empty/whitespace/comma-only lines so csv-parser does not consume a blank
 * line as the header row.
 */
function normalizeCsvContent(rawContent) {
  const withoutBom = rawContent.replace(/^\uFEFF+/, '').replace(/\r\n|\r/g, '\n');
  const lines = withoutBom.split('\n');

  let firstNonEmptyIndex = 0;
  while (
    firstNonEmptyIndex < lines.length &&
    lines[firstNonEmptyIndex].replace(/^\uFEFF+/, '').replace(/,/g, '').trim() === ''
  ) {
    firstNonEmptyIndex += 1;
  }

  if (firstNonEmptyIndex >= lines.length) {
    return { normalizedContent: '', skippedLeadingLines: firstNonEmptyIndex };
  }

  return {
    normalizedContent: lines.slice(firstNonEmptyIndex).join('\n'),
    skippedLeadingLines: firstNonEmptyIndex,
  };
}

function readCsvStream(csvContent) {
  return new Promise((resolve, reject) => {
    const rows = [];
    let headers = [];

    const parser = csvParser({
      mapHeaders: ({ header }) => header.replace(/^\uFEFF+/, '').trim(),
      mapValues: ({ value }) => (typeof value === 'string' ? value.trim() : value),
    });

    parser.on('headers', (parsedHeaders) => {
      headers = parsedHeaders.filter(Boolean);
    });

    parser.on('data', (row) => {
      rows.push(row);
    });

    parser.on('error', (error) => {
      reject(new AppError(`Failed to parse CSV file: ${error.message}`, 400));
    });

    parser.on('end', () => {
      resolve({ headers, rows });
    });

    Readable.from([csvContent]).pipe(parser);
  });
}

module.exports = {
  parseStudentCsv,
  deleteFileSafe,
};
