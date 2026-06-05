// This matches exactly what the client sends
export interface CreateProductDTO {
name: string;
  description?: string;
  productCodeNo: string;
  price: number;       // Prisma Decimal maps to number in TS (if using decimal.js you can adjust)
  sellingPrice: number;       // Prisma Decimal maps to number in TS (if using decimal.js you can adjust)
  quantity: number;
  imageURL?: string;
  productType: string;
  propertise: Record<string, any>; // JSON type
  categoryId: number;  // foreign key relation
  isActive: boolean;  // foreign key relation
}
