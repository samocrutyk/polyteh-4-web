import express from 'express';
import mongoose from 'mongoose';
import routes from './routes/sensor.routes.js';

const app = express();

app.use((req, res, next) => {
  const allowed = (process.env.CORS_ORIGIN || 'http://localhost:4200').split(',').map((o) => o.trim());
  if (allowed.includes(req.headers.origin)) res.set('Access-Control-Allow-Origin', req.headers.origin);
  res.set('Vary', 'Origin');
  res.set('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE');
  res.set('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});
app.use(express.json({ limit: '32kb' }));

app.get('/', (req, res) => res.json({
  service: 'Acoustic Guard',
  endpoints: ['/health', '/api/sensors', '/api/sensors/search',
    '/api/sensors/statistics/summary', '/api/sensors/statistics/by-location',
    '/api/sensors/statistics/by-status', '/api/sensors/statistics/low-battery',
    '/api/sensors/statistics/top-noise']
}));
app.get('/health', (req, res) => {
  const ok = mongoose.connection.readyState === 1;
  res.status(ok ? 200 : 503).json({ status: ok ? 'ok' : 'unavailable', database: ok ? 'connected' : 'disconnected' });
});
app.use('/api/sensors', routes);
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ error: err.message });
  }
  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ error: err.message });
  }
  console.error(err.name);
  res.status(500).json({ error: 'Internal server error' });
});

export default app;
