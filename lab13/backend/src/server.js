import 'dotenv/config';
import app from './app.js';
import connectDatabase from './config/database.js';
import Sensor from './models/sensor.model.js';
import data from '../data/sensors.json' with { type: 'json' };

async function start() {
  await connectDatabase();
  // Наповнюємо лише порожню колекцію, щоб перезапуск не стирав зміни
  if (process.env.SEED_ON_START === 'true' && !(await Sensor.exists({}))) {
    await Sensor.insertMany(data);
    console.log(`Inserted ${data.length} demo sensors`);
  }
  const port = process.env.PORT || 3000;
  app.listen(port, '0.0.0.0', () => console.log(`HTTP port ${port}`));
}

start().catch((err) => {
  console.error('Startup failed:', err.name);
  process.exit(1);
});
