const app = require('./app');
const config = require('./config/env');
const prisma = require('./config/prisma');

let server;

async function startServer() {
  // Attempt database connectivity check without crashing before reporting status
  try {
    await prisma.$connect();
    console.log('Connected to PostgreSQL via Prisma.');
  } catch (err) {
    console.warn(
      'Warning: Could not connect to PostgreSQL on startup. Check DATABASE_URL and ensure PostgreSQL is running.'
    );
    console.warn(`Details: ${err.message}`);
  }

  server = app.listen(config.port, () => {
    console.log(`Linpack Club Attendance Backend listening on http://localhost:${config.port}`);
    console.log(`Temporary Testing Frontend: http://localhost:${config.port}/`);
    console.log(`API Health Check:          http://localhost:${config.port}/api/health`);
  });
}

async function shutdown(signal) {
  console.log(`\nReceived ${signal}. Shutting down gracefully...`);
  if (server) {
    server.close(async () => {
      await prisma.$disconnect();
      process.exit(0);
    });
  } else {
    await prisma.$disconnect();
    process.exit(0);
  }
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

startServer();
