import app from '../server/src/app.js';
import { connectDB } from '../server/src/config/db.js';

export default async function handler(req, res) {
  const mongoUri = process.env.MONGO_URI;
  const jwtSecret = process.env.JWT_SECRET;
  if (!mongoUri || !jwtSecret) {
    return res.status(503).json({
      message: 'The hotel service is not configured yet. Please try again later.',
    });
  }

  try {
    await connectDB(mongoUri, { maxAttempts: 1, exitOnFailure: false });
  } catch (err) {
    console.error('Hotel API database connection failed:', err.message);
    return res.status(503).json({
      message: 'The hotel service is temporarily unavailable. Please try again shortly.',
    });
  }

  return app(req, res);
}
