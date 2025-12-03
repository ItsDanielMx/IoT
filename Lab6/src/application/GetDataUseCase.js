export class GetDataUseCase {
    constructor(dataRepository){
        this.dataRepository = dataRepository
    }

    async execute() {
        return this.dataRepository.getData()
    }
}