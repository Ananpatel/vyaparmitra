# VyaparMitra – React + MongoDB starter

This is a clean, responsive starter implementation for the VyaparMitra business-management UI.
It is **not an export or exact copy of the private Base44 application**. The supplied Base44 URL
could be opened, but its application source/screens were not publicly readable. This project
provides a working replacement foundation with a dashboard UI and a MongoDB-backed API.

## Requirements
- Node.js 20+ (LTS recommended)
- MongoDB Community Server locally, or a MongoDB Atlas connection string
- VS Code

## 1. Start MongoDB
For a local MongoDB installation, ensure the MongoDB service is running.
The default connection used below is:
`mongodb://127.0.0.1:27017/vyaparmitra`

## 2. Start the API
```bash
cd server
copy .env.example .env
npm install
npm run dev
```
On macOS/Linux use `cp .env.example .env` instead of `copy`.
API health check: http://localhost:5000/api/health

## 3. Start the UI
Open a second terminal:
```bash
cd client
npm install
npm run dev
```
Open http://localhost:5173

## MongoDB collections
The API creates/uses `customers`, `suppliers`, `products`, `sales`, `purchases`, and
`inventorytransactions` collections as records are created. Mongoose creates collections
on first write. All business records include a `businessId` field (starter default: `demo-business`).
Before production, replace the demo business scope with authenticated user/tenant context.

## API endpoints
- `GET/POST /api/customers`
- `GET/PUT/DELETE /api/customers/:id`
- `GET/POST /api/suppliers`
- `GET/POST /api/products`
- `GET/POST /api/sales`
- `GET/POST /api/purchases`
- `GET /api/health`

## Important next steps
1. Import/export existing Base44 data and map it to these schemas.
2. Replace the demo business ID with secure tenant-aware authentication.
3. Add validation, role permissions, audit logs, backups, and tests.
4. Implement invoices, payment reconciliation, GST rules, and PDF generation.
5. Do not put MongoDB credentials in frontend code.
