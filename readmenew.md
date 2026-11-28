# Student Registry (CIS 3339 Homework 1)

Vue 3 (Composition API, Vue Router, Pinia) frontend, Express REST API, and MongoDB (Mongoose) storage.
The assignment text is in `ASSIGNMENT.md`.

## Required software
- Node.js 18+ and npm
- MongoDB Community Edition running locally (no authentication)
- A modern web browser

## Environment variables
Defined in the committed `.env` file at the project root:

| Variable | Value |
| --- | --- |
| `PORT` | `3000` |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/cis3339_homework1` |

## Start MongoDB
- Windows: start the "MongoDB" service (or run `mongod`)
- macOS (Homebrew): `brew services start mongodb-community`
- Linux: `sudo systemctl start mongod`

The database, collections, and indexes are created automatically on first start. No seed or setup step is needed.

## Install, build, and run
```bash
cd backend && npm install
cd ../frontend && npm install
cd ..
npm run build
npm start
```
Open **http://localhost:3000**.

## Development mode (optional)
Run `npm run dev:backend` and `npm run dev:frontend` in two terminals, then open http://localhost:5173. Vite proxies `/api` to port 3000.

## API summary
| Method | Path | Purpose |
| --- | --- | --- |
| GET / POST | `/api/students` | list or search (`?search=`) / add |
| DELETE | `/api/students/:id` | delete (also removes enrollments) |
| GET / POST | `/api/courses` | list / add |
| DELETE | `/api/courses/:id` | delete (also removes enrollments) |
| GET / POST | `/api/enrollments` | roster (`?course=id`) / enroll |
| DELETE | `/api/enrollments/:id` | remove an enrollment |

Duplicates return `409`, validation problems `400`, missing records `404`.
