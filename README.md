# Mini Task App (React + Node/Express)

A lightweight full-stack Task Manager implementing basic CRUD over an in-memory list.

## Features
- Add a task
- List tasks
- Update a task
- Delete a task
- React frontend (Vite) + Node/Express backend
- Axios for API calls
- CORS enabled (backend -> frontend localhost)

## Quickstart

### 1) Backend
```bash
cd backend
npm install
npm start
# => http://localhost:5000
```

### 2) Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
# => http://localhost:3000
```

## API
- `GET /tasks` -> `[ { id, task } ]`
- `POST /tasks` body: `{ "task": "Your task" }` -> returns created task
- `PUT /tasks/:id` body: `{ "task": "Updated task" }` -> returns updated task `{ id, task }`
- `DELETE /tasks/:id` -> 204

## Notes & Assumptions
- Data is stored **in-memory** only (resets on server restart).
- Minimal styling to focus on functionality and clarity.

## Loom Walkthrough:
- https://www.loom.com/share/b91ee9f4d0ea4cf7b8ad6130da7f627b

## Project Structure
```
mini-task-app/
├── backend/            # Node.js/Express
│   ├── package.json
│   └── server.js
├── frontend/           # React (Vite) app
│   ├── package.json
│   ├── index.html
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx
│       └── App.jsx
└── README.md
```
