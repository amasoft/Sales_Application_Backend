# Sales Application System PRD

## 1. Product Overview

The Sales Application System is a backend API for managing retail inventory, recording sales transactions, generating receipts, tracking customers, and viewing daily sales summaries. The current codebase is a Node.js, Express, TypeScript, Prisma, and PostgreSQL API exposed under `/api/v1`.

The product is best understood as the backend foundation for a small-to-medium retail point-of-sale and inventory management system. It supports product catalog management, stock reduction during sales, receipt lookup, customer records, and basic reporting.

## 2. Problem Statement

Retail staff need a simple system to:

- Register products with prices, stock quantities, categories, product codes, metadata, and optional images.
- Sell one or more products in a single transaction.
- Prevent sales when stock is insufficient.
- Automatically reduce stock after a sale.
- Generate a retrievable receipt for each sale.
- Track customers and associate purchases with customer identity over time.
- View sales activity and daily totals for business monitoring.

Without a centralized system, the business risks stock mismatch, duplicate product records, lost receipts, manual calculation errors, and limited visibility into daily revenue.

## 3. Goals

- Provide a reliable API for product inventory management.
- Record sales transactions atomically so sale records, line items, receipt records, and stock updates stay consistent.
- Generate receipt snapshots that remain accurate even if product details change later.
- Support customer creation and listing as the basis for customer purchase history.
- Provide daily sales summary metrics for management visibility.
- Preserve sales history through soft delete while allowing administrative permanent deletion when necessary.

## 4. Non-Goals for Current MVP

- Full authentication and authorization, despite the presence of a `User` model and roles.
- Frontend user interface.
- Multi-branch inventory.
- Refunds, exchanges, discounts, tax, debt/credit tracking, or partial payments.
- Barcode scanner integration.
- Advanced analytics such as monthly reports, profit margin, or best-selling products.
- Automated invoice/receipt PDF generation.

## 5. Target Users

### Sales Staff

Sales staff record customer purchases, search or select products, submit sold quantities, and retrieve receipts.

### Cashier

Cashiers confirm payment method, complete sales, and share receipt details with customers.

### Manager/Admin

Managers maintain product records, monitor stock levels, review daily sales, and correct or remove invalid sales records.

### Customer

Customers are not direct system operators in the current backend, but their details can be stored for sales history and receipt identification.

## 6. Existing Product Capabilities From Codebase

### Product Management

The API currently supports:

- Create product: `POST /api/v1/products`
- List active products: `GET /api/v1/products`
- Get product by code number: `GET /api/v1/products/:productCodeNo`
- Update product by product code: `PUT /api/v1/products`
- Prevent duplicate product creation by `productCodeNo`
- Upload product image through multer and Cloudinary middleware
- Store product category, price, selling price, quantity, type, custom JSON properties, and active status

Product data includes:

- `name`
- `description`
- `price`
- `sellingPrice`
- `quantity`
- `categoryId`
- `imageURL`
- `productCodeNo`
- `productType`
- `propertise`
- `isActive`

### Sales Management

The API currently supports:

- Create sale: `POST /api/v1/sales`
- List non-deleted sales: `GET /api/v1/sales`
- Get one sale: `GET /api/v1/sales/:saleID`
- Soft delete sale: `DELETE /api/v1/sales/soft/:saleID`
- Permanently delete sale: `DELETE /api/v1/sales/permanent/:saleID`

Sale creation is transactional. For each sale, the backend:

- Creates a `SalesSummary`.
- Generates an invoice number using `INV-${Date.now()}`.
- Validates that each product exists.
- Validates that available stock is enough.
- Creates `SalesItem` records.
- Calculates item subtotals and total sale amount.
- Reduces product quantity.
- Creates a receipt with receipt items.
- Returns the sale and receipt.

### Receipt Management

The API currently supports:

- Get receipt by receipt number: `GET /api/v1/receipts/:receiptNo`

Receipt data is stored as a snapshot with product name, product model, quantity, unit price, line total, payment method, customer name, date, and total amount.

### Customer Management

The API currently supports:

- Create customer: `POST /api/v1/customer`
- List customers: `GET /api/v1/customer`

Customer data includes:

- `firstName`
- `lastName`
- `phone`
- `email`
- `address`

The database already supports linking `SalesSummary.customerId` to `Customer`, but sale creation currently uses `customerName` and does not yet attach `customerId`.

### Sales Summary

The API currently supports:

- Get today's sales summary: `GET /api/v1/summary`

The summary currently returns:

- Total quantity of items sold today.
- Total sales amount for today.
- Today's sales records.
- Created-by user name when available.

## 7. User Stories

### Product Manager/Admin

As a manager, I want to add products with unique product codes, category, quantity, price, selling price, and image so that sales staff can sell accurate stock records.

As a manager, I want to update product details and active status so that unavailable or discontinued products do not appear in the active catalog.

As a manager, I want to view all active products so that I can check inventory levels and product details.

### Sales Staff/Cashier

As a cashier, I want to create a sale with one or more products so that I can process a customer's purchase in one transaction.

As a cashier, I want the system to stop me from selling more quantity than is available so that stock records remain accurate.

As a cashier, I want the system to automatically generate a receipt after a sale so that I can provide proof of purchase to the customer.

As a cashier, I want to retrieve a receipt by receipt number so that I can reprint or resend it when needed.

### Manager/Admin Reporting

As a manager, I want to view today's total sales amount and total items sold so that I can quickly understand daily business performance.

As a manager, I want to view sales records and line items so that I can audit transactions.

As a manager, I want to soft delete invalid sales so that they no longer appear in reports while preserving history.

As an admin, I want to permanently delete sale records when necessary so that incorrect test or duplicate data can be removed.

### Customer Management

As a sales staff member, I want to create customer records so that customer details can be reused during future sales.

As a manager, I want sales to be linked to customer records so that customer purchase history can be tracked.

## 8. Core User Flows

### Flow 1: Add a New Product

1. Manager opens the product creation form in the frontend.
2. Manager enters product name, unique product code, category, cost/price details, quantity, product type, and custom properties.
3. Manager optionally uploads a product image.
4. Frontend sends `POST /api/v1/products`.
5. Backend checks whether the product code already exists.
6. Backend uploads the image to Cloudinary if present.
7. Backend saves the product to PostgreSQL through Prisma.
8. System returns a success message.
9. Product becomes available in the active product catalog.

### Flow 2: Update an Existing Product

1. Manager selects an existing product by product code.
2. Frontend sends changed product details through `PUT /api/v1/products`.
3. Backend verifies that the product exists.
4. Backend uploads a replacement image if provided.
5. Backend updates product fields, including `isActive`.
6. Updated product is returned.
7. If `isActive` is false, product no longer appears in the active product list.

### Flow 3: Record a Sale

1. Cashier selects one or more products and enters quantities.
2. Cashier enters payment method, optional customer name, and optional staff/user ID.
3. Frontend sends `POST /api/v1/sales`.
4. Backend starts a database transaction.
5. Backend creates a sales summary with an invoice number.
6. Backend checks that every product exists.
7. Backend checks that each product has enough quantity.
8. Backend creates sales line items.
9. Backend calculates subtotal per item and total sale amount.
10. Backend reduces product stock quantities.
11. Backend creates a receipt and receipt line-item snapshot.
12. Transaction commits.
13. System returns the sale and receipt.

### Flow 4: Retrieve a Receipt

1. Cashier or manager enters a receipt number.
2. Frontend calls `GET /api/v1/receipts/:receiptNo`.
3. Backend finds the receipt and related sales summary.
4. Backend returns formatted receipt details.
5. Frontend displays or prints the receipt.

### Flow 5: View Today's Sales Summary

1. Manager opens dashboard.
2. Frontend calls `GET /api/v1/summary`.
3. Backend aggregates today's non-deleted sales items.
4. Backend returns total items sold, total amount, and sales records.
5. Dashboard displays daily performance.

### Flow 6: Manage Customer Records

1. Sales staff enters customer first name, last name, phone, email, and address.
2. Frontend calls `POST /api/v1/customer`.
3. Backend creates a customer record.
4. Staff can list customers through `GET /api/v1/customer`.
5. Future sale flow should allow staff to select an existing customer and attach `customerId` to the sale.

## 9. Functional Requirements

### Product Requirements

- The system must allow creating a product with required product code, name, price, quantity, category, product type, and properties.
- The system must reject duplicate product codes.
- The system must allow image upload for product records.
- The system must allow product updates by product code.
- The system must support active/inactive product status.
- The active product list must only return products where `isActive = true`.

### Sales Requirements

- The system must require at least one sale item before creating a sale.
- The system must validate product existence before creating each sale item.
- The system must reject a sale when requested quantity exceeds available stock.
- The system must create sale summary, sale items, stock updates, and receipt in one transaction.
- The system must calculate sale totals server-side.
- The system must generate unique invoice and receipt numbers.
- The system must list sales excluding soft-deleted records.
- The system must allow fetching a single sale by ID.
- The system must support soft deletion.
- The system must support permanent deletion for admin-level cleanup.

### Receipt Requirements

- The system must generate a receipt for every successful sale.
- Receipt items must store product snapshots instead of relying only on live product records.
- The system must allow receipt lookup by receipt number.
- The receipt response must include receipt number, date, payment method, total amount, customer name, and line items.

### Customer Requirements

- The system must create customer records with name and contact details.
- The system must list customer records.
- The system should link future sales to `customerId`, not only `customerName`.
- The system should enforce unique phone and email where provided.

### Summary Requirements

- The system must return today's total item quantity sold.
- The system must return today's total sales amount.
- The system must exclude soft-deleted sales from summary calculations.
- The system should support date range filters in a later version.

## 10. Data Model Summary

### Product

Represents sellable inventory with stock quantity, category, image, price, selling price, product code, product type, custom JSON properties, and active status.

### Category

Groups products by category name.

### SalesSummary

Represents a completed sale transaction with invoice number, date, customer information, total amount, payment method, status, creator, deletion status, receipts, and line items.

### SalesItem

Represents each product sold inside a sale, including quantity, unit price, subtotal, and optional selling price.

### Receipt

Represents receipt-level details for a sale.

### ReceiptItem

Stores a snapshot of sold product details for receipt display.

### Customer

Stores customer identity and contact information.

### User

Stores staff identity and role. The current code references users through `createdById`, but authentication is not implemented yet.

## 11. API Surface

| Area | Method | Endpoint | Purpose |
| --- | --- | --- | --- |
| Products | POST | `/api/v1/products` | Create product |
| Products | GET | `/api/v1/products` | List active products |
| Products | GET | `/api/v1/products/:productCodeNo` | Get product by code |
| Products | PUT | `/api/v1/products` | Update product |
| Sales | POST | `/api/v1/sales` | Record sale |
| Sales | GET | `/api/v1/sales` | List sales |
| Sales | GET | `/api/v1/sales/:saleID` | Get sale |
| Sales | DELETE | `/api/v1/sales/soft/:saleID` | Soft delete sale |
| Sales | DELETE | `/api/v1/sales/permanent/:saleID` | Permanently delete sale |
| Receipts | GET | `/api/v1/receipts/:receiptNo` | Get receipt |
| Summary | GET | `/api/v1/summary` | Get today's sales summary |
| Customers | POST | `/api/v1/customer` | Create customer |
| Customers | GET | `/api/v1/customer` | List customers |

## 12. Success Metrics

- Sale creation succeeds only when all products and stock levels are valid.
- Product quantity after each sale matches quantity before sale minus sold quantity.
- Every completed sale has one retrievable receipt.
- Daily summary total matches non-deleted sales for the current day.
- Duplicate product code creation is blocked.
- Active product list excludes inactive products.
- Customer records can be created and reused in future sales.

## 13. Risks and Gaps Observed in Current Codebase

- Authentication and role-based permissions are not implemented yet, even though roles exist in the schema.
- Cloudinary credentials are currently hardcoded in middleware and should move to environment variables.
- Sale creation uses `customerName` but does not yet attach `customerId`.
- Product category creation/listing routes are not currently exposed, although categories exist in the database.
- Some response messages and status codes are inconsistent, for example create success returning `status: 200` with HTTP 201.
- `sellingPrice` exists in the schema but sales currently calculate from `product.price`.
- Soft-deleting or permanently deleting a sale does not currently restore stock.
- Permanent deletion removes sale items but may fail if a receipt exists because receipt relations are not deleted first.
- Today's summary uses UTC day boundaries, which may not match the business timezone.
- There are no automated tests yet.

## 14. Recommended MVP Roadmap

### Phase 1: Stabilize Current Backend

- Normalize API response status codes and messages.
- Move Cloudinary secrets to environment variables.
- Add validation for product, sale, and customer request payloads.
- Add tests for product creation, sale transaction, stock reduction, and receipt generation.
- Fix permanent sale deletion to account for receipts or restrict it safely.

### Phase 2: Complete POS Workflow

- Link sales to customers by `customerId`.
- Add category management endpoints.
- Decide whether sale unit price should use `price` or `sellingPrice`.
- Add stock restoration behavior for voided/cancelled sales if business rules require it.
- Add receipt lookup by sale ID.

### Phase 3: Management and Reporting

- Add authentication and role-based access for manager, cashier, admin, and sales staff.
- Add date range reports.
- Add product stock alerts.
- Add top-selling products and revenue by payment method.
- Add audit trail for sale deletion and product updates.

## 15. Acceptance Criteria for MVP

- A manager can create and update products with unique product codes.
- A cashier can create a sale with multiple items.
- The system prevents sale creation when product stock is insufficient.
- Product stock is reduced after successful sale creation.
- A receipt is automatically created for every successful sale.
- A cashier can retrieve a receipt by receipt number.
- A manager can view today's total amount and total quantity sold.
- A sales staff member can create and list customers.
- Soft-deleted sales are excluded from sales lists and today's summary.

