import { SummaryRepository } from './Summary.repositories';
const summaryRepository=new SummaryRepository()
export class SummaryService {

    async getTodaysSale(){
        let totalAmount=0
    const sales = await summaryRepository.getTodaysSale()

    return sales
}
}