import { GetDataUseCase } from "../../../application/GetDataUseCase.js";
import { PostDataUseCase } from "../../../application/PostDataUseCase.js";
import { DataRepository } from "../../repositories/DataRepository.js";

const dataRepository = new DataRepository()
const getDataUseCase = new GetDataUseCase(dataRepository)
const postDataUseCase = new PostDataUseCase(dataRepository)

export class DataController {
    static async getData(req, res) {
        try {
            const data = await getDataUseCase.execute()
            res.status(200).json(data)
        } catch (error) {
            res.status(500).json({ error: error.message })
        }
    }

    static async postData(req, res) {
        try {
            const data = await postDataUseCase.execute()
            res.status(200).json(data)
        } catch (error) {
            res.status(500).json({ error: error.message })
        }
    }
}