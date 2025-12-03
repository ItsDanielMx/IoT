export class IoTData {
    constructor({device, timestamp, temperature, humidity, pressure}) {
        this.device = device
        this.timestamp = timestamp
        this.temperature = temperature
        this.humidity = humidity
        this.pressure = pressure
    }
}