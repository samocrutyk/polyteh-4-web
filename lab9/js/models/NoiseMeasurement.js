'use strict';

export class NoiseMeasurement {
    constructor(value, measuredAt = new Date()) {
        if (!NoiseMeasurement.isValidValue(value)) {
            throw new Error(`Некоректне значення вимірювання: ${value}`);
        }
        this.value = value;
        this.measuredAt = measuredAt instanceof Date ? measuredAt : new Date(measuredAt);
    }

    static isValidValue(value) {
        return Number.isFinite(value) && value >= 0 && value <= 200;
    }

    isValid() {
        return NoiseMeasurement.isValidValue(this.value);
    }

    toString() {
        return `${this.value} dB @ ${this.measuredAt.toLocaleString('uk-UA')}`;
    }
}
