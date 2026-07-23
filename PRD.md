# Product Requirements Document
## Sales Application System — Point of Sale (POS) Backend

**Version:** 1.0  
**Date:** 2026-06-05  
**Author:** Lead Engineer / Product Manager  
**Status:** Draft

---

## 1. Executive Summary

The Sales Application System is a backend REST API for a retail point-of-sale operation. It enables store staff to manage a product catalogue, record sales transactions, issue receipts, track customers, and view daily sales summaries. The system is built in Node.js/TypeScript with Express, backed by PostgreSQL via Prisma ORM, and supports product image uploads via Cloudinary.

The current build covers the core transactional loop: add products → record a sale → generate a receipt → view daily totals. The next phase must close gaps in authentication, input validation, and frontend integration readiness.

---

## 2. Problem Statement

Small-to-medium retail stores operating without a digital system face:

- Manual, error-prone sales recording and receipt writing
- No real-time stock visibility — over-selling is common
- No daily summary means managers cannot track revenue without manual counting
- Customer purchase history is lost, blocking loyalty and credit management
- No audit trail for staff-recorded sales, creating accountability gaps

This system replaces those manual workflows with a structured, role-aware digital POS backend.

---

## 3. Goals & Success Metrics

| Goal | Metric |
|------|--------|
| Eliminate over-selling | Zero sales recorded when product stock < requested quantity |
| Fast transaction recording | Sale + receipt created in a single atomic API call |
| Daily revenue visibility | Manager can query today's totals at any time |
| Product catalogue accuracy | All active products reflected in real time |
| Customer traceability | Every sale linked to a customer record or named buyer |

---

## 4. Scope

### In Scope (Current)
- Product catalogue management (CRUD + image upload)
- Customer registration and lookup
- Sales transaction creation with multi-item cart
- Automatic invoice and receipt generation
- Soft and hard delete of sales records
- Daily sales summary aggregation
- Role definitions for staff (no enforcement yet — see Out of Scope)

### Out of Scope (Current Iteration)
- Authentication & JWT session management
- Role-based access control enforcement on endpoints
- Frontend / UI (this is a backend API only)
- Reporting beyond today's summary (weekly, monthly, by staff)
- Payment gateway integration
- Returns / refunds workflow
- Low-stock alerts and purchase orders
- Multi-branch / multi-store support

---

## 5. User Personas

### 5.1 Admin
Full system access. Manages users, categories, and system configuration. Responsible for system health and data integrity.

### 5.2 Manager
Oversees daily operations. Reviews sales summaries, audits transactions, and manages the product catalogue. Does not directly process sales.

### 5.3 Cashier
Frontline sales staff who creates sale records at the point of purchase. Looks up products, records payment method, and hands over receipt.

### 5.4 Sales Staff (Sales Girl)
Floor staff who assists customers and may initiate sale entries. Works similarly to Cashier but may have limited access in future role enforcement.

---

## 6. Feature Requirements

### 6.1 Product Management

| ID | Requirement | Priority |
|----|-------------|----------|
| P-01 | Create a product with name, code, cost price, selling price, quantity, type, category, image, and arbitrary JSON properties | Must Have |
| P-02 | Product code must be globally unique | Must Have |
| P-03 | Product image uploads to Cloudinary; local temp file is cleaned up post-upload | Must Have |
| P-04 | Fetch all active products (isActive = true) with category name | Must Have |
| P-05 | Fetch a single product by product code | Must Have |
| P-06 | Update a product's fields and optionally replace its image | Must Have |
| P-07 | Soft-deactivate a product (isActive = false) rather than deleting it | Should Have |
| P-08 | Category must be assigned at creation; category list managed separately | Must Have |

**Business Rules:**
- A product cannot be created if its `productCodeNo` already exists (enforced by middleware + DB unique constraint)
- `sellingPrice` is the price used in sales transactions; `price` is the cost/purchase price
- `propertise` (JSON) stores variant data (color, size, storage, etc.) — schema-free by design

---

### 6.2 Customer Management

| ID | Requirement | Priority |
|----|-------------|----------|
| C-01 | Register a customer with first name, last name, phone, email, and address | Must Have |
| C-02 | Phone and email must each be unique across all customers | Must Have |
| C-03 | Fetch all customers with a computed `name` field (firstName + lastName) | Must Have |
| C-04 | Link a customer to a sale at transaction time via `customerId` | Should Have |
| C-05 | Support anonymous sales where only `customerName` (string) is provided | Must Have |

---

### 6.3 Sales Transaction

| ID | Requirement | Priority |
|----|-------------|----------|
| S-01 | Record a sale containing one or more line items (productId + quantity) | Must Have |
| S-02 | Auto-generate a unique invoice number: `INV-{timestamp}` | Must Have |
| S-03 | Validate each product exists before recording the sale | Must Have |
| S-04 | Deduct sold quantity from product stock atomically (within a DB transaction) | Must Have |
| S-05 | Calculate `subtotal` per item (quantity × sellingPrice) and `totalAmount` for the sale | Must Have |
| S-06 | Auto-generate a receipt in the same transaction: `RCP-{YYYYMMDD}-{timestamp}` | Must Have |
| S-07 | Record payment method (e.g., cash, card, transfer) | Must Have |
| S-08 | Optionally associate the sale with a registered customer | Should Have |
| S-09 | Optionally associate the sale with the staff member who created it | Should Have |
| S-10 | Fetch all non-deleted sales with full line-item and product details | Must Have |
| S-11 | Fetch a single sale by ID | Must Have |
| S-12 | Soft-delete a sale (mark `isDeleted = true`); data is retained | Must Have |
| S-13 | Permanently delete a sale and cascade-delete all its items | Should Have |

**Business Rules:**
- All writes in a sale (SalesSummary + SalesItems + stock updates + Receipt) are wrapped in a single Prisma transaction — if any step fails, nothing is committed
- A sale with status `"completed"` is immutable except for deletion
- Soft-deleted sales are excluded from summary reports and list responses

---

### 6.4 Receipt Management

| ID | Requirement | Priority |
|----|-------------|----------|
| R-01 | A receipt is auto-created for every sale | Must Have |
| R-02 | Fetch a receipt by its receipt number | Must Have |
| R-03 | Receipt includes: receipt number, date, payment method, total, customer name, and itemised lines (product name, model, qty, unit price, line total) | Must Have |

---

### 6.5 Daily Sales Summary

| ID | Requirement | Priority |
|----|-------------|----------|
| SM-01 | Aggregate total items sold today and total revenue for today | Must Have |
| SM-02 | Return a per-transaction breakdown: invoice number, cashier name, customer name, quantities, subtotals, payment method | Must Have |
| SM-03 | Exclude soft-deleted sales from all summary calculations | Must Have |

---

## 7. User Stories

### Manager

> **MS-01** — As a manager, I want to view today's sales summary so I can know total revenue and which staff members processed sales without manually counting receipts.

> **MS-02** — As a manager, I want to see a breakdown of each sale today (items, amounts, cashier, customer) so I can audit transactions and spot discrepancies.

> **MS-03** — As a manager, I want to soft-delete an erroneous sale so the record is preserved for auditing but excluded from reports.

> **MS-04** — As a manager, I want to add and update products in the catalogue so the inventory is always accurate for the floor staff.

> **MS-05** — As a manager, I want each product to have a selling price separate from cost price so gross margin is implicit in every transaction.

---

### Cashier

> **CS-01** — As a cashier, I want to record a multi-item sale in a single API call so I don't have to submit each item separately.

> **CS-02** — As a cashier, I want the system to automatically deduct stock when I record a sale so I never accidentally oversell an item that has run out.

> **CS-03** — As a cashier, I want a receipt to be automatically generated when a sale is recorded so I can immediately retrieve it by receipt number and print or display it.

> **CS-04** — As a cashier, I want to attach a customer's name or registered customer ID to a sale so the receipt and records are traceable to the buyer.

> **CS-05** — As a cashier, I want to look up a product by its code so I can confirm details (price, stock) before adding it to a sale.

---

### Admin

> **AD-01** — As an admin, I want to permanently delete a sale and its line items so test or corrupted data can be fully purged.

> **AD-02** — As an admin, I want to register new customers so returning buyers can be linked to future sales.

> **AD-03** — As an admin, I want all product images stored on Cloudinary so storage is managed externally and URLs are persistent.

---

### Sales Staff

> **SS-01** — As sales staff, I want to search for a product by code so I can answer customer price and availability questions on the floor.

> **SS-02** — As sales staff, I want to see all active products so I know what items are currently available for sale.

---

## 8. User Flows

### Flow 1 — Complete Sale (Primary Happy Path)

```
Cashier                         API                          Database
  |                              |                               |
  |-- POST /api/v1/sales ------> |                               |
  |   {customerName, payment,    |                               |
  |    items: [{productId, qty}]}|                               |
  |                              |-- validate products exist --> |
  |                              |<-- products confirmed --------|
  |                              |-- BEGIN TRANSACTION --------> |
  |                              |-- create SalesSummary ------> |
  |                              |-- for each item:              |
  |                              |     check product stock       |
  |                              |     create SalesItem          |
  |                              |     decrement product qty     |
  |                              |-- update totalAmount -------> |
  |                              |-- create Receipt + items ----> |
  |                              |-- COMMIT TRANSACTION -------> |
  |<-- 201 {sale, receipt} ------|                               |
  |                              |                               |
  |-- GET /api/v1/receipts/:no-> |                               |
  |<-- 200 {receipt detail} -----|                               |
```

---

### Flow 2 — Add New Product

```
Manager/Admin                   API                          Cloudinary / DB
  |                              |                               |
  |-- POST /api/v1/products ---> |                               |
  |   multipart/form-data        |                               |
  |   (fields + image file)      |-- check productCodeNo ------> |
  |                              |<-- not exists, proceed -------|
  |                              |-- upload image -------------> Cloudinary
  |                              |<-- secure imageURL -----------|
  |                              |-- create Product record -----> DB
  |<-- 201 created --------------|                               |
```

---

### Flow 3 — View Daily Summary

```
Manager                         API                          Database
  |                              |                               |
  |-- GET /api/v1/summary -----> |                               |
  |                              |-- calc today's UTC bounds --> |
  |                              |-- aggregate SalesItems ------> |
  |                              |   (sum qty, subtotal)         |
  |                              |-- fetch all today's sales ---> |
  |                              |   (with user + customer info) |
  |<-- 200 {todayTotalItem,      |                               |
  |    totalAmount, sales[]} ----|                               |
```

---

### Flow 4 — Soft Delete a Sale

```
Manager                         API                          Database
  |                              |                               |
  |-- DELETE /soft/:saleID ----> |                               |
  |                              |-- checkSalesExist middleware > |
  |                              |<-- sale found ----------------|
  |                              |-- update isDeleted = true ---> |
  |<-- 200 success --------------|                               |
  |                              |                               |
  | (sale excluded from all      |                               |
  |  future GET and summary      |                               |
  |  queries)                    |                               |
```

---

### Flow 5 — Customer Registration & Sale Link

```
Cashier / Admin                 API                          Database
  |                              |                               |
  |-- POST /api/v1/customer ---> |                               |
  |   {firstName, lastName,      |                               |
  |    phone, email, address}    |-- create Customer -----------> |
  |<-- 201 created (id returned) |                               |
  |                              |                               |
  |-- POST /api/v1/sales ------> |                               |
  |   {customerId: <id>,         |-- create sale linked to -----> |
  |    items: [...]}             |   customer record             |
  |<-- 201 {sale, receipt} ------|                               |
```

---

## 9. API Contract Summary

| Method | Endpoint | Auth Required | Purpose |
|--------|----------|---------------|---------|
| POST | `/api/v1/customer` | Future | Register customer |
| GET | `/api/v1/customer` | Future | List all customers |
| POST | `/api/v1/products` | Future | Create product (with image) |
| GET | `/api/v1/products` | Future | List all active products |
| GET | `/api/v1/products/:code` | Future | Get product by code |
| PUT | `/api/v1/products` | Future | Update product |
| POST | `/api/v1/sales` | Future | Record new sale |
| GET | `/api/v1/sales` | Future | List all sales |
| GET | `/api/v1/sales/:id` | Future | Get single sale |
| DELETE | `/api/v1/sales/soft/:id` | Future | Soft-delete sale |
| DELETE | `/api/v1/sales/permanent/:id` | Future | Hard-delete sale |
| GET | `/api/v1/receipts/:receiptNo` | Future | Fetch receipt |
| GET | `/api/v1/summary` | Future | Today's sales summary |

---

## 10. Non-Functional Requirements

| Category | Requirement |
|----------|-------------|
| **Atomicity** | Sale creation (stock update + items + receipt) must be a single DB transaction. Partial writes must never persist. |
| **Data Integrity** | Unique constraints on productCodeNo, customer phone, customer email, invoiceNo, receiptNo. |
| **Soft Delete** | Deleted sales must never appear in list or summary responses but must remain recoverable in the database. |
| **Image Storage** | All product images must be stored on Cloudinary. Local temp files must be deleted after upload regardless of success or failure. |
| **Logging** | All significant service operations (errors, DB actions) must be logged with timestamp and context via the existing chalk logger. |
| **Containerisation** | The application must be runnable via Docker (Dockerfile exists). |
| **Portability** | DB credentials and external service keys must be supplied via environment variables, never hardcoded. |

---

## 11. Known Technical Debt & Risks

| Issue | Severity | Description |
|-------|----------|-------------|
| **No authentication** | Critical | All endpoints are publicly accessible. JWT middleware must be added before any production deployment. |
| **No input validation** | High | `req.body` is used directly. Zod or Joi schemas must be added to all endpoints. |
| **Hardcoded Cloudinary credentials** | High | Credentials in `producthelpers.ts` must be moved to environment variables immediately. |
| **Method naming errors** | Low | Customer service/repository methods are misnamed (`getProductByCode`, `updateProduct` instead of customer equivalents). Causes confusion without breaking functionality. |
| **No role enforcement** | High | `Role` enum is defined on the User model but no middleware guards routes by role. RBAC middleware must be implemented. |
| **No stock guard at validation layer** | Medium | Stock check happens inside the DB transaction but not in the pre-sale validation step — error surfaces late. Add early check in service layer. |
| **Summary UTC boundary** | Low | Summary uses UTC date boundaries. If the store operates in a different timezone, results will be incorrect across day boundaries. Make timezone configurable. |
| **CORS hardcoded to localhost** | Medium | Must be environment-variable driven before staging/production. |

---

## 12. Proposed Next Milestones

### Milestone 1 — Security Hardening (Immediate)
- Move all secrets to `.env`
- Add JWT authentication middleware
- Add role-based guards to all sensitive endpoints
- Add Zod validation to all request bodies

### Milestone 2 — Completeness
- Fix misnamed customer service/repository methods
- Add early stock-level check before entering DB transaction
- Expose customer-by-ID and product update endpoints more explicitly
- Add timezone configuration for summary endpoint

### Milestone 3 — Reporting Expansion
- Weekly and monthly sales summaries
- Per-cashier/staff performance report
- Low-stock product alerts
- Export to CSV/PDF

### Milestone 4 — Extended Commerce
- Returns and refunds workflow
- Credit / layaway sales mode
- Loyalty tracking per customer (purchase history, total spend)

---

## 13. Glossary

| Term | Definition |
|------|------------|
| **SalesSummary** | The top-level record for a single transaction. Contains invoice number, total, customer, payment method. |
| **SalesItem** | A line item within a SalesSummary. One per distinct product in the cart. |
| **Receipt** | A read-optimised snapshot of a sale issued to the customer. Created atomically with the sale. |
| **ReceiptItem** | Denormalised copy of a SalesItem on the receipt. Preserves product names even if the product is later modified. |
| **invoiceNo** | Internal business identifier: `INV-{timestamp}` |
| **receiptNo** | Customer-facing identifier: `RCP-{YYYYMMDD}-{timestamp}` |
| **isDeleted** | Soft-delete flag on SalesSummary. True = excluded from queries; data retained for audit. |
| **isActive** | Soft-disable flag on Product. False = excluded from catalogue; product data retained. |
| **propertise** | JSON column on Product storing arbitrary key-value attributes (color, storage, size, etc.). Intentional flexible schema. |
| **sellingPrice** | The price charged to the customer. Distinct from `price` (cost/purchase price). |
