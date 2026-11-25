import 'dotenv/config';
import { connectDB } from './config/db.js';
import app from './app.js';

const PORT = Number(process.env.PORT) || 4000;

connectDB(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/hotel_sri_vari').then(() => {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🏨 Hotel Sri Vari API listening on http://0.0.0.0:${PORT}`);
  });
});
