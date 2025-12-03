import dotenv from "dotenv"
dotenv.config()

export class SigfoxApi {
    constructor() {
        this.url = process.env.SIGFOX_URL
    }

    async getData() {
        const response = await fetch(this.url)
        const data = await response.json()
        return data
    }
}