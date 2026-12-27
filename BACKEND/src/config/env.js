const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

const nodeEnv = process.env.NODE_ENV || 'development';
const backendRoot = path.resolve(__dirname, '../..');

const envCandidates = [
  path.join(backendRoot, `.env.${nodeEnv}.local`),
  path.join(backendRoot, '.env.local'),
  path.join(backendRoot, `.env.${nodeEnv}`),
  path.join(backendRoot, '.env'),
];

for (const envPath of envCandidates) {
  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath, override: false });
  }
}

const config = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv,
  databaseUrl: process.env.DATABASE_URL || '',
  maxCsvFileSize: Number(process.env.MAX_CSV_FILE_SIZE) || 5 * 1024 * 1024, // 5 MB default
  corsOrigin: process.env.CORS_ORIGIN || '*',
  groqApiKey: process.env.GROQ_API_KEY || '',
  sheetDbUrl: process.env.SHEETDB_API_URL || '',
  uploadsDir: path.resolve(__dirname, '../../uploads'),
  publicDir: path.resolve(__dirname, '../../public'),
};

module.exports = config;
