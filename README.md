# Sales Application System

A TypeScript/Express backend API for a retail sales and inventory management system. The app supports product catalog management, customer records, sales transactions, receipt lookup, stock reduction, and daily sales summaries.

The detailed product requirements are documented in [docs/PRD.md](docs/PRD.md).

## Tech Stack

- Node.js
- TypeScript
- Express
- Prisma ORM
- PostgreSQL
- Cloudinary for product image uploads
- Multer for multipart file handling

## Product Scope

This backend is designed as the API foundation for a small-to-medium retail point-of-sale system.

Core capabilities:

- Create, list, fetch, and update products.
- Track product stock quantity and active/inactive status.
- Upload product images.
- Create and list customers.
- Record sales with one or more items.
- Validate product availability before sale completion.
- Automatically reduce stock after a successful sale.
- Generate receipts for completed sales.
- Retrieve receipts by receipt number.
- View today's sales summary.
- Soft delete and permanently delete sales records.

## Project Structure

```text
src/
  app.ts                         Express app setup and API mounting
  server.ts                      Server startup and database connection check
  config/                        Database and Cloudinary config
  DTOS/                          Request data interfaces
  modules/
    Product/                     Product routes, controller, service, repository
    Sales/                       Sales routes, controller, service, repository
    Receipt/                     Receipt routes, controller, service, repository
    Summary/                     Sales summary routes and reporting logic
    Customer/                    Customer routes, controller, service, repository
  utils/                         Middleware, helpers, logger, response utilities
prisma/
  schema.prisma                  Prisma data model
  migrations/                    Database migrations
docs/
  PRD.md                         Product requirements document
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

or:

```bash
yarn install
```

### 2. Configure Environment Variables

Create a `.env` file in the project root.

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
PORT=4000
CLOUDINARY_CLOUD_NAME="your_cloud_name"
CLOUDINARY_API_KEY="your_api_key"
CLOUDINARY_API_SECRET="your_api_secret"
```

Note: the current code has Cloudinary credentials hardcoded in `src/utils/middlewares/producthelpers.ts`. For production, move those values fully into environment variables.

### 3. Generate Prisma Client

```bash
npx prisma generate
```

### 4. Run Database Migrations

```bash
npx prisma migrate dev
```

### 5. Start Development Server

```bash
npm run dev
```

The API runs on:

```text
http://localhost:4000/api/v1
```

## Available Scripts

```bash
npm run dev
```

Start the development server with `ts-node-dev`.

```bash
npm run build
```

Compile TypeScript into `dist/`.

```bash
npm start
```

Build and run the compiled server.

```bash
npm run prisma_studio
```

Open Prisma Studio.

## API Endpoints

### Products

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/v1/products` | Create a product |
| `GET` | `/api/v1/products` | List active products |
| `GET` | `/api/v1/products/:productCodeNo` | Get product by product code |
| `PUT` | `/api/v1/products` | Update product by product code |

### Sales

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/v1/sales` | Record a sale |
| `GET` | `/api/v1/sales` | List non-deleted sales |
| `GET` | `/api/v1/sales/:saleID` | Get a sale by ID |
| `DELETE` | `/api/v1/sales/soft/:saleID` | Soft delete a sale |
| `DELETE` | `/api/v1/sales/permanent/:saleID` | Permanently delete a sale |

### Receipts

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/v1/receipts/:receiptNo` | Get a receipt by receipt number |

### Customers

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/v1/customer` | Create a customer |
| `GET` | `/api/v1/customer` | List customers |

### Summary

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/v1/summary` | Get today's sales summary |

## Example Sale Payload

```json
{
  "customerName": "Jane Doe",
  "paymentMethod": "cash",
  "createdById": 1,
  "items": [
    {
      "productId": 1,
      "quantity": 2
    },
    {
      "productId": 3,
      "quantity": 1
    }
  ]
}
```

On successful sale creation, the system:

- Creates a sale summary.
- Creates sale line items.
- Reduces product stock.
- Calculates total amount.
- Generates a receipt.

## Database Models

Main Prisma models:

- `Product`
- `Category`
- `SalesSummary`
- `SalesItem`
- `Receipt`
- `ReceiptItem`
- `Customer`
- `User`

## Docker

The project includes a `dockerfile` that builds the TypeScript app and runs the compiled server.

```bash
docker build -t sales-application-system .
docker run -p 8080:8080 sales-application-system
```

Make sure the container has access to a valid `DATABASE_URL`.

## Known Gaps

- Authentication and role-based access control are not implemented yet.
- Customer records exist, but sales currently use `customerName` instead of linking by `customerId`.
- Category management endpoints are not yet exposed.
- Some response messages and status codes need normalization.
- `sellingPrice` exists, but sales currently calculate from product `price`.
- There are no automated tests yet.
- Today's summary uses UTC day boundaries.

## Recommended Next Steps

- Move Cloudinary credentials to environment variables.
- Add request validation for products, customers, and sales.
- Add authentication and role permissions for admin, manager, cashier, and sales staff.
- Link sales to customers using `customerId`.
- Add category create/list/update endpoints.
- Add tests for sale creation, stock reduction, receipt generation, and summary totals.
