'use strict';

import { NoiseMeasurement } from './models/NoiseMeasurement.js';
import { NoiseSensor } from './models/NoiseSensor.js';
import { MobileNoiseSensor } from './models/MobileNoiseSensor.js';
import { MonitoringSystem } from './services/MonitoringSystem.js';

const sensorsData = [
    { id: 'NS-01', district: 'Галицький',        location: 'просп. Свободи',   noiseLevel: 58 },
    { id: 'NS-02', district: 'Франківський',     location: 'вул. Наукова',     noiseLevel: 74 },
    { id: 'NS-03', district: 'Шевченківський',   location: 'просп. Чорновола', noiseLevel: 83 },
];

const system = new MonitoringSystem();
sensorsData.forEach(data => system.addSensor(NoiseSensor.fromObject(data)));

// Демонстрація композиції: сенсор містить історію вимірювань
const first = system.findSensorById('NS-01');
first.addMeasurement(new NoiseMeasurement(54));
first.addMeasurement(new NoiseMeasurement(62));
first.updateNoiseLevel(58);

// Демонстрація наслідування
const mobile = new MobileNoiseSensor('NS-04', 'Галицький', 'пл. Ринок', 66, 15);
console.log(
    `[MobileNoiseSensor] ${mobile.id} | статус: ${mobile.getStatus()} | потребує зарядки: ${mobile.needsCharging()}`
);

const STATUS_LABELS = {
    normal:   'Норма',
    warning:  'Попередження',
    critical: 'Перевищення',
};

function renderSensorCard(sensor) {
    const status = sensor.getStatus();
    const card = document.createElement('article');
    card.className = `sensor-card sensor-card--${status}`;
    card.innerHTML = `
        <header class="sensor-card__head">
            <strong>${sensor.id}</strong>
            <span class="sensor-card__status sensor-card__status--${status}">
                ${STATUS_LABELS[status]}
            </span>
        </header>
        <p class="sensor-card__meta">${sensor.district} • ${sensor.location}</p>
        <p class="sensor-card__level">${sensor.noiseLevel} дБ</p>
    `;
    return card;
}

function renderSummary() {
    const avgEl = document.getElementById('avg-level');
    const countEl = document.getElementById('sensors-count');
    const avg = system.getAverageNoiseLevel();
    if (avgEl) avgEl.textContent = avg === null ? '—' : `${avg.toFixed(1)} дБ`;
    if (countEl) countEl.textContent = String(system.sensors.length);
}

function renderSensors() {
    const container = document.getElementById('sensor-list');
    if (!container) return;
    container.innerHTML = '';
    system.sensors.forEach(sensor => container.appendChild(renderSensorCard(sensor)));
    renderSummary();
}

// Демонстрація: після зміни рівня рендер показує новий статус
console.log('=== Стартовий стан ===');
console.table(system.sensors.map(s => ({ id: s.id, district: s.district, level: s.noiseLevel, status: s.getStatus() })));

console.log('Критичні датчики:', system.getCriticalSensors().map(s => s.id));
console.log('Франківський район:', system.getSensorsByDistrict('Франківський').map(s => s.id));

const second = system.findSensorById('NS-02');
second.updateNoiseLevel(54); // було 74 → стало 54
console.log(`Після updateNoiseLevel('NS-02', 54): ${second.getStatus()}`);

renderSensors();
