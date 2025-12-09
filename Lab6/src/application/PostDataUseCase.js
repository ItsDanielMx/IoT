export class PostDataUseCase {
    constructor(dataRepository){
        this.dataRepository = dataRepository
    }

    async execute() {
        return this.dataRepository.postData()
    }
}