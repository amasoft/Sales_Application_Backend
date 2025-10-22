import { SummaryRepository } from './Summary.repositories';
const summaryRepository=new SummaryRepository()
export class SummaryService {

    async getTodaysSale(){
    const sales = await summaryRepository.getTodaysSale()

    return sales
}
}