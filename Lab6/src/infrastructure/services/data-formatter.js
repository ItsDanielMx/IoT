export class DataFormatter {
    format(rawData, decodedValues) {
        const [temperature, humidity, pressure] = decodedValues

        return {
            device: rawData.device,
            timestamp: rawData.timestamp,
            temperature: temperature.toFixed(4),
            humidity: humidity.toFixed(1),
            pressure: pressure.toFixed(4)
        }
    }
}
