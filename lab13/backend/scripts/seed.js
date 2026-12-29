import 'dotenv/config';
import mongoose from 'mongoose';
import connectDatabase from '../src/config/database.js';
import Sensor from '../src/models/sensor.model.js';
import data from '../data/sensors.json' with { type: 'json' };

async function seed() {
  await connectDatabase();
  await Sensor.deleteMany({ name: { $in: data.map((d) => d.name) } });
  await Sensor.insertMany(data);
  console.log(`Inserted ${data.length} demo sensors`);
}

seed()
  .catch((err) => {
    console.error('Seed failed:', err.name);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
