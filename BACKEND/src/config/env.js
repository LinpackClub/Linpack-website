const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const config = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  databaseUrl: process.env.DATABASE_URL || '',
  maxCsvFileSize: Number(process.env.MAX_CSV_FILE_SIZE) || 5 * 1024 * 1024, // 5 MB default
  corsOrigin: process.env.CORS_ORIGIN || '*',
  uploadsDir: path.resolve(__dirname, '../../uploads'),
  publicDir: path.resolve(__dirname, '../../public'),
};

module.exports = config;
