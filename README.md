# Simple Shop — Complete Full-Stack Guide (Frontend + Backend)

This guide explains **every part** of `simple-shop-project`—what each file is, why it was created, how the frontend and backend talk to each other, why it is structured like a production app, and what to focus on while learning.

---

## 1. Big-Picture Architecture

```mermaid
flowchart LR
    U["User Browser (http://localhost:5173)"] --> FE["React Frontend (frontend/)"]
    FE -->|"fetch() + JSON + JWT Token"| API["FastAPI Backend (http://localhost:5000/api)"]
    API -->|"SQLAlchemy ORM"| DB["MySQL / SQLite Database"]
    API -->|"httpx"| EXT["Outside APIs (India Post Pincode, Exchange Rates)"]
```

- **Frontend (`frontend/`)**: Runs in the user’s browser on port `5173`. Responsible for UI, forms, routing, cart state, and calling APIs.
- **Backend (`backend/`)**: Runs on a server on port `5000`. Responsible for security (passwords, JWT tokens, OTPs), business rules (stock deduction/restoration), database storage, and calling external APIs.
- **Database (`simple_shop` in MySQL or `shop.db` in SQLite)**: Stores persistent data (`products`, `users`, `otp_codes`, `orders`, `messages`, `reviews`).

---

## 2. Part 1 — Frontend in Detail (`frontend/`)

Built with **React 18**, **React Router**, **Tailwind CSS**, and **Vite** (`frontend/package.json`, `frontend/vite.config.js`).

### Why the Frontend is Split into Layers
1. **Pages & Components (`frontend/src/pages/`, `frontend/src/components/`)** — Display UI and handle clicks/forms.
2. **Contexts (`frontend/src/context/`)** — Hold shared app state (`user`, `products`, `orders`, `cart`) so every page can read them.
3. **Services (`frontend/src/services/`)** — Talk to the backend via `fetch()`. If an API URL changes, you only edit 1 service file.

### Key Frontend Files
- `frontend/src/App.jsx` — Wraps the app in Providers (`ThemeProvider`, `ToastProvider`, `AuthProvider`, `StoreProvider`, `CartProvider`) and `BrowserRouter`.
- `frontend/src/routes/AppRoutes.jsx` — Maps URLs to pages using `lazy()` and protects `/admin` with `AdminRoute`.
- `frontend/src/services/apiClient.js` — Central `apiRequest(endpoint, options)` helper that prepends `API_BASE_URL` (`http://localhost:5000/api`), attaches `Authorization: Bearer <token>`, handles `204 No Content`, and extracts FastAPI `detail` errors.
- `frontend/src/services/authService.js` — `login`, `signup`, `sendOtp`, `verifyOtp`, `resetPassword`, user CRUD, and `logout`.
- `frontend/src/services/productService.js` — `getAll`, `create`, `update`, `remove` for `/products`.
- `frontend/src/services/orderService.js` — `orderService` (`/orders` + `cancelOrder`), `messageService` (`/messages`), and `reviewService` (`/reviews`).
- `frontend/src/context/AuthContext.jsx` — Manages `user` state and exposes `async` auth actions via `useAuth()`.
- `frontend/src/context/StoreContext.jsx` — Loads `products`, `reviews`, and `orders` on startup (`useEffect`), loads `messages` for admins, and exposes `async` store actions via `useStore()`.
- `frontend/src/pages/` — `LoginPage.jsx`, `SignupPage.jsx`, `ForgotPasswordPage.jsx` (backend OTP reset), `CartPage.jsx` (pincode auto-fill + checkout), `OrdersPage.jsx` (tracking + cancel order), `ProfilePage.jsx`, `ProductDetailPage.jsx`, `ContactPage.jsx`, and `AdminDashboardPage.jsx` (+ `frontend/src/components/admin/*`).

*(Note: `authService.js`, `productService.js`, `orderService.js`, `AuthContext.jsx`, and `StoreContext.jsx` also keep commented-out `[MOCK / LOCALSTORAGE]` blocks if you ever want to run the frontend without a backend.)*

---

## 3. Part 2 — Backend in Detail (`backend/`)

Built with **Python**, **FastAPI**, **SQLAlchemy**, **Pydantic**, **PyJWT**, and **httpx**.

### Root Configuration Files
- `backend/requirements.txt` — Python dependencies (`fastapi`, `uvicorn`, `sqlalchemy`, `pyjwt`, `pymysql`, `python-dotenv`, `httpx`).
- `backend/.env` & `backend/.env.example` — Environment variables (`DATABASE_URL`, `SECRET_KEY`, `ACCESS_TOKEN_EXPIRE_MINUTES`, `CORS_ORIGINS`). `.env` is ignored by `.gitignore`.

### Core App Files (`backend/app/`)
- `backend/app/__init__.py` — Marks `app/` as a Python package.
- `backend/app/database.py` — Reads `DATABASE_URL` from `.env`, creates SQLAlchemy `engine` & `SessionLocal`, and provides `get_db()`.
- `backend/app/models.py` — Defines the 6 database tables: `Product`, `User`, `OtpCode`, `Order`, `Message`, `Review`.
- `backend/app/schemas.py` — Pydantic validation schemas (`ProductCreate`, `LoginRequest`, `OrderCreate`, `ReviewCreate`, etc.).
- `backend/app/auth.py` — Password hashing (`hashlib.pbkdf2_hmac`), JWT creation (`create_access_token`), and route protection (`get_current_user`, `require_admin`).
- `backend/app/seed.py` — Seeds 50 starter products and 2 starter accounts (`admin@simpleshop.local` / `admin123` and `demo@simpleshop.local` / `password123`) when tables are empty.
- `backend/app/main.py` — Creates tables, runs seeds, configures `CORSMiddleware`, registers all 7 routers under `/api`, and exposes `/api/health`.

### Feature Routers (`backend/app/routers/`)
- `auth.py` — `/api/auth/login`, `/signup`, `/send-otp`, `/verify-otp`, `/reset-password`.
- `users.py` — `/api/users` (admin CRUD; `PUT` allows admins or the user themselves).
- `products.py` — `/api/products` full CRUD.
- `orders.py` — `/api/orders` (deducts stock on `POST`, auto-adds `trackingNumber` on `"Shipped"`, restores stock on `POST /{order_id}/cancel`).
- `messages.py` — `/api/messages` (public submit, admin read/toggle/delete).
- `reviews.py` — `/api/reviews` (get, create, delete).
- `external.py` — `/api/external/pincode/{pincode}` (India Post API) and `/api/external/rates` (live INR exchange rates) using `httpx`.

---

## 4. How to Run Locally

1. **Backend (`backend/`)**:
   ```powershell
   python -m venv venv
   .\venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   # Copy backend/.env.example to backend/.env and set DATABASE_URL
   uvicorn app.main:app --reload --port 5000
   ```
   API Docs: `http://localhost:5000/docs`

2. **Frontend (`frontend/`)**:
   ```powershell
   npm install
   npm run dev
   ```
   App URL: `http://localhost:5173`

---

## 5. What is IMPORTANT to Understand vs. What is NOT

### IMPORTANT (Focus 90% of your energy here)
1. **The Request Lifecycle**: `Page → Service (fetch) → FastAPI Router → Schema Validation → Database → JSON Response`.
2. **HTTP Methods**: `GET` (read), `POST` (create/action), `PUT`/`PATCH` (update), `DELETE` (remove).
3. **`models.py` vs `schemas.py`**: Database table vs. API JSON validator.
4. **Authentication Flow**: Login → Server returns JWT → Frontend stores JWT → Frontend sends `Authorization: Bearer <token>` on future requests.
5. **`async` / `await`**: Why frontend functions that call APIs must use `async` and `await`.

### NOT Important to Memorize Right Now
- Exact SQLAlchemy setup boilerplate (`create_engine`, `sessionmaker`, `declarative_base` in `database.py`).
- Exact cryptography math (`pbkdf2_hmac`, `hmac.compare_digest` in `auth.py`).
- `ConfigDict(from_attributes=True)` syntax or empty `__init__.py` files.
