import { SalesRepository } from "./Sales.repository"

export class SalesService {
  private salesRepo = new SalesRepository();

  async addSale(saleData: any) {
    if (!saleData.items || saleData.items.length === 0) {
      throw new Error("Sale must include at least one item");
    }

    return this.salesRepo.createSale(saleData);
  }
  async getSales(userID:number){
    const sales=await this.salesRepo.getSales(userID)
    return sales
  }

   async getSale(sale_id:any){
    const sales=await this.salesRepo.getSale(sale_id)
    return sales
  }

   async permanentDeleteSale(sale_id:any){
            console.log(`get deleteSale ${sale_id}`)

    const sales=await this.salesRepo.permanentDeleteSale(sale_id)
    return sales
  }

  async softDeleteSale(sale_id:any){
            console.log(`get deleteSale ${sale_id}`)

    const sales=await this.salesRepo.softDeleteSale(sale_id)
    return sales
  }
}
