interface Sensor {
    id: string;
    name: string;
    district: string;
    noiseLevel: number;
    status: "active" | "inactive";
}

function renderSensors(sensors: Sensor[]): void {
    const container = document.querySelector<HTMLDivElement>("#sensors");
    
    if (!container) {
        return;
    }

    container.innerHTML = "";

    sensors.forEach((sensor) => {
        const card = document.createElement("div");
        card.className = "sensor-card";
        
        card.classList.add(sensor.status === "active" ? "sensor-card--normal" : "sensor-card--critical");

        card.innerHTML = `
            <h3>${sensor.name}</h3>
            <p>Район: ${sensor.district}</p>
            <p>Рівень шуму: ${sensor.noiseLevel} дБ</p>
            <p>Статус: ${sensor.status}</p>
        `;
        
        container.appendChild(card);
    });
}

async function loadSensors(): Promise<void> {
    try {
        const response = await fetch("https://6b1097d1c997849d0c51e0ee.mockapi.io/api/v1/sensors");
        
        if (!response.ok) {
            throw new Error("Не вдалося завантажити сенсори");
        }

        const sensors: Sensor[] = await response.json();
        
        renderSensors(sensors);
    } catch (error) {
        console.error("Помилка:", error);
        const container = document.querySelector<HTMLDivElement>("#sensors");
        if (container) {
            container.innerHTML = "<p>Не вдалося завантажити дані.</p>";
        }
    }
}

loadSensors();
