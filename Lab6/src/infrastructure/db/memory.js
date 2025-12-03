export class Memory {
    constructor() {
        if (typeof Memory.instance === "object") {
            return Memory.instance;
        }

        this.data = [];
        Memory.instance = this;
    }

    async clear() {
        this.data = [];
    }

    async save(data) {
        this.data.push(data);
    }

    async getLastTwo() {
        return this.data.slice(-2);
    }

    async getLast() {
        return this.data[this.data.length - 1];
    }
}