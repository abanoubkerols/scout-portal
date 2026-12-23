import { connectDatabase } from './config/database.js';
import { config } from './config/env.js';
import { createApp } from './app.js';

async function startServer() {
  if (!config.mongoUri) {
    console.error('MONGODB_URI is required. Add your MongoDB connection string to .env.local.');
    process.exitCode = 1;
    return;
  }
  if (!config.jwtSecret || config.jwtSecret.length < 32) {
    console.error('JWT_SECRET is required and must be at least 32 characters.');
    process.exitCode = 1;
    return;
  }

  try {
    await connectDatabase();
    const { server } = createApp();
    server.listen(config.port, () => console.log(`Scout sector API listening on http://localhost:${config.port}`));
  } catch (error) {
    console.error('Could not connect to MongoDB. Check MONGODB_URI and Atlas network access.');
    console.error(error.name);
    process.exitCode = 1;
  }
}

startServer();