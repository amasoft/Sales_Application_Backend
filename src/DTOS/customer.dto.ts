// This matches exactly what the client sends
export interface CreateCustomerDTO {
  firstName: string,
  lastName: string
  phone: string
  email: string,
  address: string,
  // gender: string, // Remember to has
}
