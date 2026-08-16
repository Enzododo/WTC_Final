# Finance Tracker

A financial tracking app: **Spring Boot** REST API (`backend/`) + **React (Vite)**
SPA (`frontend/`).

## Current state: no auth (by design, for now)

All Firebase integration has been stripped out. Right now:

- The backend has **no `users` table** and **no authentication** -
  `SecurityConfig` permits every request, and every transaction is attributed
  to a hardcoded placeholder UID (`CurrentUser.uid()` in
  `backend/src/main/java/com/financetracker/security/CurrentUser.java`).
- The frontend has **no login page and no auth context** - the app loads
  straight into the dashboard.

This is intentional: it's a clean, working baseline to add an auth provider
back into, one deliberate step at a time, instead of it being tangled through
every file. Every spot that auth will touch is marked with a `// TODO (auth
step)` comment:

- `backend/.../security/CurrentUser.java`
- `backend/.../config/SecurityConfig.java`
- `backend/.../entity/Transaction.java`
- `backend/.../controller/TransactionController.java`
- `backend/.../dto/TransactionDTO.java`
- `frontend/src/services/api.js`
- `frontend/src/components/Navbar.jsx`
- `frontend/src/App.jsx`
- `frontend/.env.example`

## Schema

```
categories            transactions
--------------        -----------------------------
category_id PK  <---  category_id FK
category_name         transaction_id PK
type (ENUM)           user_id  (string, indexed - hardcoded placeholder for now)
                       amount
                       transaction_date
                       description
```

## Project structure

```
finance-tracker/
├── backend/                    Spring Boot 3 (Java 17, Maven)
│   └── src/main/java/com/financetracker/
│       ├── config/             SecurityConfig (CORS, currently permitAll)
│       ├── controller/         CategoryController, TransactionController
│       ├── dto/                CategoryDTO, TransactionDTO
│       ├── entity/             Category, Transaction, CategoryType
│       ├── repository/         CategoryRepository, TransactionRepository
│       ├── security/           CurrentUser (placeholder UID for now)
│       ├── service/            CategoryService, TransactionService
│       └── exception/          GlobalExceptionHandler, ResourceNotFoundException
│
└── frontend/                   React 18 + Vite
    └── src/
        ├── services/            api.js (axios), category/transaction services
        ├── components/          Navbar
        └── pages/               DashboardPage, TransactionsPage, CategoriesPage
```

## Backend setup

1. `cd backend`
2. Create a MySQL database (or let `spring.datasource.url` auto-create it) and
   update credentials in `src/main/resources/application.properties`.
3. Run: `./mvnw spring-boot:run` (or `mvn spring-boot:run`)
4. API available at `http://localhost:8080/api`.

## Frontend setup

1. `cd frontend`
2. `npm install`
3. Copy `.env.example` to `.env` (defaults are already fine for local dev).
4. `npm run dev`
5. App available at `http://localhost:5173`.

## API endpoints

| Method | Path                  | Description                       |
|--------|-----------------------|-------------------------------------|
| GET    | /api/categories       | List all categories                |
| POST   | /api/categories       | Create a category                  |
| PUT    | /api/categories/{id}  | Update a category                  |
| DELETE | /api/categories/{id}  | Delete a category                  |
| GET    | /api/transactions     | List transactions (placeholder user) |
| POST   | /api/transactions     | Create a transaction                |
| PUT    | /api/transactions/{id}| Update a transaction                |
| DELETE | /api/transactions/{id}| Delete a transaction                |

No auth required on any endpoint yet.
