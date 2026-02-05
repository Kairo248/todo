## Todo Frontend

Next.js frontend for the Todo backend API.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure the API base URL:

Create `frontend/.env.local`:

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:8081
```

Use `http://localhost:8080` if your backend runs locally outside Docker.

## Run (Dev)

```bash
npm run dev
```

Open `http://localhost:3000`.

## Build (Prod)

```bash
npm run build
npm start
```

## Notes

- The UI calls `${NEXT_PUBLIC_API_BASE_URL}/api/todos`.
- Pagination and sorting are supported via query params.
