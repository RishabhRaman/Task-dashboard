# Task Dashboard App (Full-Stack)

Production-ready, frontend-focused full-stack web app with **JWT auth**, **dashboard workflow**, and **Task CRUD + search + filter**.

## Folder Structure

```
task-dashboard-app/
  client/                          # React (Vite) + Tailwind + Router + Axios
    src/
      components/
        layout/
          AppShell.tsx
          AuthShell.tsx
        tasks/
          TaskForm.tsx
          TaskItem.tsx
          TaskList.tsx
      context/
        AuthContext.tsx
      pages/
        DashboardPage.tsx
        LoginPage.tsx
        SignupPage.tsx
        NotFoundPage.tsx
      routes/
        ProtectedRoute.tsx
      services/
        api.ts
        authService.ts
        taskService.ts
      types/
        auth.ts
        task.ts
      ui/
        Button.tsx
        Card.tsx
        Input.tsx
        LoadingSpinner.tsx
  server/                          # Node.js + Express + MongoDB + JWT + bcrypt
    src/
      config/
        db.js
      controllers/
        authController.js
        taskController.js
        userController.js
      middlewares/
        auth.js
        errorHandler.js
        validate.js
      models/
        Task.js
        User.js
      routes/
        authRoutes.js
        taskRoutes.js
        userRoutes.js
      services/
        authService.js
        taskService.js
        tokenService.js
        userService.js
      utils/
        ApiError.js
        asyncHandler.js
      app.js
      server.js
  postman/
    TaskDashboard.postman_collection.json
```

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, React Router, Axios
- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT auth, bcrypt password hashing

## Quick Start

### 1) Backend setup

Create `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/task_dashboard_app
JWT_SECRET=change_me_to_a_long_random_secret
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:5173
```

Run backend:

```bash
cd server
npm run dev
```

### 2) Frontend setup

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000
```

Run frontend:

```bash
cd client
npm run dev
```

### 3) Run both (workspace root)

```bash
npm run dev
```

## API Documentation

Base URL: `http://localhost:5000`

### Auth

- **POST** `/api/auth/signup`
  - Body: `{ name, email, password }`
  - Returns: `{ token, user }`
- **POST** `/api/auth/login`
  - Body: `{ email, password }`
  - Returns: `{ token, user }`

### User Profile

All routes require header: `Authorization: Bearer <token>`

- **GET** `/api/users/me`
  - Returns: `{ user }`
- **PUT** `/api/users/me`
  - Body: `{ name?, email? }`
  - Returns: `{ user }`

### Tasks

All routes require header: `Authorization: Bearer <token>`

- **POST** `/api/tasks`
  - Body: `{ title, description?, status? }`
  - Returns: `{ task }`
- **GET** `/api/tasks`
  - Query: `search` (title search), `status` (`pending|completed`)
  - Returns: `{ tasks }`
- **PUT** `/api/tasks/:id`
  - Body: `{ title?, description?, status? }`
  - Returns: `{ task }`
- **DELETE** `/api/tasks/:id`
  - Returns: `204 No Content`

## Authentication Flow (How frontend + backend communicate)

- After **login/signup**, backend returns a **JWT**.
- Frontend stores JWT in **localStorage** (`token`).
- Axios interceptor in `client/src/services/api.ts` attaches `Authorization: Bearer <token>` to every request.
- Protected UI routes are enforced by `ProtectedRoute.tsx` (redirects to `/login` if not authenticated).
- Logout clears localStorage + auth state and immediately blocks dashboard access.

## Postman Collection

Import: `postman/TaskDashboard.postman_collection.json`

- Set `baseUrl` (defaults to `http://localhost:5000`)
- Run **Login** request: it auto-saves `token` into collection variables
- Then run Profile/Tasks requests

## Production Scaling Strategy (Interview-Ready Notes)

- **Deployment**
  - Serve frontend via CDN/static hosting (e.g., Vercel/Netlify/S3+CloudFront).
  - Deploy backend to containers (Docker) behind a load balancer (e.g., ECS/Kubernetes).
  - Use managed MongoDB (MongoDB Atlas) with proper backups and alerts.
- **Environment separation**
  - Separate `.env` per environment (dev/staging/prod).
  - Never commit secrets; use secret managers (AWS Secrets Manager / GCP Secret Manager).
- **Rate limiting**
  - Add `express-rate-limit` (especially on auth endpoints) + IP reputation if needed.
  - Consider WAF in front of API.
- **Caching**
  - Cache read-heavy endpoints with Redis where appropriate (e.g., tasks list with short TTL).
  - Add HTTP caching headers for static assets.
- **API versioning**
  - Prefix routes with `/api/v1/...` early to enable non-breaking evolution.
- **CI/CD**
  - PR checks: lint + typecheck + unit tests + security scan.
  - Build artifacts once; promote through environments.
- **Role-based access control (RBAC)**
  - Extend JWT claims to include roles/permissions.
  - Add authorization middleware that checks role/ownership beyond authentication.


