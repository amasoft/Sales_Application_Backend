import { Role } from "@prisma/client"
export interface registerAdminDto{
  email :string        
  surname :string
  firstName:string
  password:string
  mobileNumber:string
  profile_picture?:string
  role :  Role
}
// enum Role {
//   MANAGER,
//   SALES_GIRL,
//   CASHIER,
//   ADMIN
// }