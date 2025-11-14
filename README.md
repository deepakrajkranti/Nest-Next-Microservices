Project: Nest.js microservices (product & order) + Next.js dynamic form frontend

Backend:
  - product-service: http://localhost:3001 (CRUD /products)
  - order-service: http://localhost:3002 (create orders POST /orders; GET /orders)
Frontend:
  - Next.js app: http://localhost:3000 (dynamic form based on public/schema.json)

Quick run (each in its folder):
  1) cd backend/product-service
     npm install
     npm run start:dev
  2) cd backend/order-service
     npm install
     npm run start:dev
  3) cd frontend
     npm install
     npm run dev

Note: These services use in-memory stores intended for demo/testing only.
