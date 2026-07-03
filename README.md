# PrepBot (InterviewIQ AI)

AI-powered mock interview platform — voice-based interviews, resume analysis, webcam sessions, and personalized feedback.

## Project Structure

```
PrepBot/
├── client/     # React + Vite frontend
├── server/     # Express REST API
└── docs/       # Project documentation
```

## Prerequisites

- Node.js 18+
- npm

## Getting Started

### 1. Environment setup

Copy the root example env and configure as needed:

```bash
cp .env.example .env
```

For local development, the client and server also use their own `.env` files (already created for Day 1).

### 2. Install dependencies

```bash
# Server
cd server
npm install

# Client
cd ../client
npm install
```

Or from the project root:

```bash
npm install
npm run install:all
```

### 3. Run development servers

**Terminal 1 — Backend (port 5000):**

```bash
cd server
npm run dev
```

**Terminal 2 — Frontend (port 5173):**

```bash
cd client
npm run dev
```

**Or run both from root:**

```bash
npm run dev
```

### 4. Verify setup

- Frontend: http://localhost:5173
- Health check: http://localhost:5000/api/v1/health

The landing page shows a green API status indicator when the backend is running.

## Tech Stack

See [docs/TechStackDependencies.md](docs/TechStackDependencies.md) for the full list.

- **Frontend:** React, Vite, Tailwind CSS, Axios
- **Backend:** Node.js, Express
- **Database:** MongoDB (Day 2+)

## Branch Strategy

| Branch | Purpose |
|--------|---------|
| `main` | Stable releases |
| `develop` | Integration branch |
| `feature/*` | Feature branches |

## Documentation

All planning docs are in the [`docs/`](docs/) folder.
