export class PostDataUseCase {
    constructor(dataRepository){
        this.dataRepository = dataRepository
    }

    async execute(data) {
        return this.dataRepository.postData(data)
    }
}