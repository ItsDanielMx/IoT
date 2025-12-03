import dotenv from "dotenv"
dotenv.config()

export class NodeRed {
    constructor() {
        this.url = process.env.NODE_RED_URL
    }

    async postData(data) {
        const response = await fetch(this.url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)
        }
        return { success: true, status: response.status }
    }
}