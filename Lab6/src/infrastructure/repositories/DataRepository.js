import { IDataRepository } from "../../domain/repositories/IDataRepository.js";
import { SigfoxApi } from "../services/sigfox-api.js";
import { NodeRed } from "../services/node-red.js";
import { Memory } from "../db/memory.js";

export class DataRepository extends IDataRepository {
    constructor() {
        super()
        this.sigfoxApi = new SigfoxApi()
        this.nodeRed = new NodeRed()
        this.memory = new Memory()
    }

    async getData() {
        const info = await this.sigfoxApi.getData()
        await this.memory.clear()
        info.forEach(item => this.memory.save(item))
        return this.memory.getLastTwo()
    }

    async postData() {
        const data = await this.memory.getLast()
        const info = await this.nodeRed.postData(data)
        return info
    }
}