# InterviewIQ AI – API Design

## Base URL

```text
/api/v1
```

---

# Authentication APIs

| Method | Endpoint              | Description         |
| ------ | --------------------- | ------------------- |
| POST   | /auth/register        | Register a new user |
| POST   | /auth/login           | User login          |
| POST   | /auth/logout          | Logout user         |
| POST   | /auth/refresh-token   | Refresh JWT         |
| POST   | /auth/forgot-password | Send reset email    |
| POST   | /auth/reset-password  | Reset password      |
| GET    | /auth/me              | Get logged-in user  |

---

# User APIs

| Method | Endpoint       | Description    |
| ------ | -------------- | -------------- |
| GET    | /users/profile | Get profile    |
| PATCH  | /users/profile | Update profile |
| DELETE | /users/profile | Delete account |

---

# Resume APIs

| Method | Endpoint        | Description        |
| ------ | --------------- | ------------------ |
| POST   | /resumes/upload | Upload resume      |
| GET    | /resumes        | Get user's resumes |
| GET    | /resumes/:id    | Get resume details |
| DELETE | /resumes/:id    | Delete resume      |

---

# Interview APIs

| Method | Endpoint              | Description           |
| ------ | --------------------- | --------------------- |
| POST   | /interviews           | Create interview      |
| GET    | /interviews           | Get all interviews    |
| GET    | /interviews/:id       | Get interview details |
| PATCH  | /interviews/:id/start | Start interview       |
| PATCH  | /interviews/:id/end   | End interview         |
| DELETE | /interviews/:id       | Delete interview      |

---

# Question APIs

| Method | Endpoint                | Description             |
| ------ | ----------------------- | ----------------------- |
| POST   | /questions/generate     | Generate AI questions   |
| GET    | /questions/:interviewId | Get interview questions |

---

# Response APIs

| Method | Endpoint                | Description             |
| ------ | ----------------------- | ----------------------- |
| POST   | /responses              | Submit answer           |
| GET    | /responses/:interviewId | Get interview responses |

---

# AI APIs

| Method | Endpoint     | Description                  |
| ------ | ------------ | ---------------------------- |
| POST   | /ai/generate | Generate interview questions |
| POST   | /ai/evaluate | Evaluate answers             |
| POST   | /ai/feedback | Generate interview feedback  |

---

# Analytics APIs

| Method | Endpoint                | Description         |
| ------ | ----------------------- | ------------------- |
| POST   | /analytics/camera       | Save camera metrics |
| POST   | /analytics/voice        | Save voice metrics  |
| GET    | /analytics/:interviewId | Get analytics       |

---

# Report APIs

| Method | Endpoint              | Description     |
| ------ | --------------------- | --------------- |
| POST   | /reports/generate     | Generate report |
| GET    | /reports/:id          | Get report      |
| GET    | /reports/:id/download | Download PDF    |

---

# Dashboard APIs

| Method | Endpoint            | Description        |
| ------ | ------------------- | ------------------ |
| GET    | /dashboard/summary  | Dashboard overview |
| GET    | /dashboard/history  | Interview history  |
| GET    | /dashboard/progress | Progress analytics |

---

# Notification APIs

| Method | Endpoint           | Description       |
| ------ | ------------------ | ----------------- |
| GET    | /notifications     | Get notifications |
| PATCH  | /notifications/:id | Mark as read      |

---

## API Standards

* RESTful architecture
* JSON request/response
* JWT Authentication
* Proper HTTP status codes
* Centralized error handling
* Input validation
* Versioned API (`/api/v1`)
