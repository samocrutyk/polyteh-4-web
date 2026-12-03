# Лабораторна робота №5 — ООП-рефакторинг» із коротким обґрунтуванням:

NoiseSensor — стан одного датчика (id, district, location, noiseLevel, measurements) + методи getStatus(), updateNoiseLevel(), addMeasurement() + static isValidNoiseLevel(), static fromObject().

NoiseMeasurement — одна точка даних; інкапсулює value і measuredAt, перевіряє коректність.

MonitoringSystem — колекція датчиків; відповідає за addSensor, findSensorById, getSensorsByDistrict, getCriticalSensors, getAverageNoiseLevel.

MobileNoiseSensor — наслідування (є різновидом NoiseSensor), додає batteryLevel і needsCharging().

renderSensorCard() винесено в app.js (шар подання), а не в модель.

Правило класифікації — у NOISE_LIMITS (55 / 70), не дублюється.

getCriticalSensors() використовує sensor.getStatus(), а не повторює пороги.

getAverageNoiseLevel() реалізовано через reduce, порожня колекція → null (поведінка визначена явно).
