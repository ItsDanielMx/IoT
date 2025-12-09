import { IDataRepository } from "../../domain/repositories/IDataRepository.js";
import { SigfoxApi } from "../services/sigfox-api.js";
import { NodeRed } from "../services/node-red.js";
import { Memory } from "../db/memory.js";
import { HexDecoder } from "../services/hex-decoder.js";
import { DataFormatter } from "../services/data-formatter.js";

export class DataRepository extends IDataRepository {
    constructor() {
        super()
        this.sigfoxApi = new SigfoxApi()
        this.nodeRed = new NodeRed()
        this.memory = new Memory()
        this.hexDecoder = new HexDecoder()
        this.dataFormatter = new DataFormatter()
    }

    async getData() {
        const info = await this.sigfoxApi.getData()
        await this.memory.clear()
        
        info.forEach(item => {
            if (item.hexData) {
                const decodedValues = this.hexDecoder.decode(item.hexData)
                const formattedItem = this.dataFormatter.format(item, decodedValues)
                this.memory.save(formattedItem)
            } else {
                this.memory.save(item)
            }
        })
        
        return this.memory.getLastTwo()
    }

    async postData() {
        const data = await this.memory.getLast()
        const info = await this.nodeRed.postData(data)
        return info
    }
}