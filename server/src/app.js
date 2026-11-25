import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import menuRoutes from './routes/menu.js';
import cartRoutes from './routes/cart.js';
import orderRoutes from './routes/orders.js';
import profileRoutes from './routes/profile.js';
import paymentRoutes, { razorpayWebhook } from './routes/payment.js';
import { notFound, errorHandler } from './middleware/validate.js';

const app = express();

app.set('trust proxy', 1);
app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

app.post('/api/payment/webhook', express.raw({ type: 'application/json' }), razorpayWebhook);
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) =>
  res.json({ ok: true, service: 'hotel-sri-vari-api', time: new Date().toISOString() })
);

app.use('/api/auth', authRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/payment', paymentRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
