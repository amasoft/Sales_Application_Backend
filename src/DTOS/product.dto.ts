// This matches exactly what the client sends
export interface CreateProductDTO {
//   name: string;
//   description?: string;
//   product_code_no: string;
//   unit_price: string;      // comes as string from JSON
//   quantity: string;        // comes as string from JSON
//   image_URL?: string;
//   category_id: string;
//   product_type: string;
//   propertise?: string;     // JSON string from client
	

name: string;
  description?: string;
  productCodeNo: string;
  price: number;       // Prisma Decimal maps to number in TS (if using decimal.js you can adjust)
  quantity: number;
  imageURL?: string;
  productType: string;
  propertise: Record<string, any>; // JSON type
  categoryId: number;  // foreign key relation
}
