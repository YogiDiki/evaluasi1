## Fullstack Evaluation Yogi

A fullstack app with Next.js + Tailwind (frontend), Express.js + Sequelize (backend), and PostgreSQL, orchestrated with Docker Compose.

### Quick Start

Prerequisites: Docker and Docker Compose

1. Clone repo
2. From project root, run:

```
docker compose up --build
```

3. Open `http://localhost:3000`

The frontend submits to the backend at `http://localhost:4000`, which persists data to PostgreSQL.

### Services
- Frontend: Next.js (port 3000)
- Backend: Express.js (port 4000)
- Database: PostgreSQL (port 5432)

### Database
- DB name: `evaluations_db`
- User: `postgres`
- Password: `postgres`

### Backend Dev
```
cd backend
npm run dev
```

### Frontend Dev
```
cd frontend
npm run dev
```


