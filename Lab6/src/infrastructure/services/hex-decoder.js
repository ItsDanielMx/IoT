export class HexDecoder {
    decode(hexString) {
        if (!hexString || hexString.length < 24) {
            throw new Error(`Invalid hex string length: expected 24 characters, got ${hexString?.length || 0}`)
        }
        const bytes = new Uint8Array(12)
        for (let i = 0; i < 12; i++) {
            bytes[i] = parseInt(hexString.substr(i * 2, 2), 16)
        }
        const dataView = new DataView(bytes.buffer)

        const temperature = dataView.getFloat32(0, true)
        const humidity = dataView.getFloat32(4, true)
        const pressure = dataView.getFloat32(8, true)

        return [temperature, humidity, pressure]
    }
}
