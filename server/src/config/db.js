import mongoose from 'mongoose';

/**
 * Connect to MongoDB. Retries a few times so the API can come up
 * alongside a starting database container/process.
 */
let connectionPromise;

export async function connectDB(
  uri,
  { maxAttempts = 5, retryDelayMs = 3000, exitOnFailure = true } = {},
) {
  if (mongoose.connection.readyState === 1) return;
  if (connectionPromise) return connectionPromise;

  connectionPromise = (async () => {
    mongoose.set('strictQuery', true);
    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
      try {
        await mongoose.connect(uri);
        console.log(`✅ MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
        return;
      } catch (err) {
        console.error(`❌ MongoDB connection failed (attempt ${attempt}):`, err.message);
        if (attempt === maxAttempts) {
          console.error('Giving up on MongoDB. Check MONGO_URI and that mongod is running.');
          if (exitOnFailure) process.exit(1);
          throw err;
        }
        console.log('Retrying in 3s…');
        await new Promise((resolve) => setTimeout(resolve, retryDelayMs));
      }
    }
  })();

  try {
    await connectionPromise;
  } finally {
    connectionPromise = null;
  }
}
