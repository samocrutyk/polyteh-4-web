'use strict';

// 1. Вставте сюди вашу адресу з MockAPI
const API_URL = "https://6b1097d1c997849d0c51e0ee.mockapi.io/api/v1/sensors"; 

const sensorList = document.querySelector("#sensors-list");

// Функція для створення HTML-картки (з попередньої лабораторної)
function createSensorCard(sensor) {
    const card = document.createElement("article");
    card.classList.add("sensor-card");
    
    // Оформлення залежно від статусу (active/inactive)
    if (sensor.status === "active") {
        card.classList.add("sensor-card--normal"); // використовуємо зелену рамку з ЛР6
    } else {
        card.classList.add("sensor-card--critical"); // використовуємо червону рамку
    }

    card.innerHTML = `
        <h3>${sensor.name}</h3>
        <p>Район: ${sensor.district}</p>
        <p>Рівень шуму: ${sensor.noiseLevel} дБ</p>
        <p>Статус: ${sensor.status === 'active' ? 'Активний' : 'Неактивний'}</p>
    `;
    
    return card;
}

// Функція відображення масиву (з попередньої лабораторної)
function renderSensors(sensors) {
    sensorList.innerHTML = "";
    
    if (sensors.length === 0) {
        sensorList.innerHTML = "<p>Сенсорів не знайдено.</p>";
        return;
    }

    sensors.forEach((sensor) => {
        const card = createSensorCard(sensor);
        sensorList.appendChild(card);
    });
}

// Функція завантаження даних (ЛР №7)
async function loadSensors() {
    try {
        // Відправляємо GET-запит
        const response = await fetch(API_URL);
        
        // Перевіряємо, чи успішний статус відповіді (200-299)
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        
        // Перетворюємо відповідь у JSON (масив об'єктів)
        const sensors = await response.json();
        
        // Виводимо в консоль для перевірки
        console.log("Дані з API успішно завантажено:", sensors);
        
        // Передаємо дані у функцію рендерингу
        renderSensors(sensors);
        
    } catch (error) {
        // Обробка помилок (мережа, неправильний URL, тощо)
        console.error("Не вдалося завантажити сенсори:", error);
        sensorList.innerHTML = "<p style='color: red;'>Не вдалося завантажити дані. Перевірте з'єднання або URL.</p>";
    }
}

// Запуск завантаження при відкритті сторінки
loadSensors();
