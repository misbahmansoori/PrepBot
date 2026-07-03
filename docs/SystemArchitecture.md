# InterviewIQ AI – System Architecture

## Architecture

The application follows a client-server architecture with AI service integration.

```
User
   │
   ▼
React Frontend
   │
   ▼
Express Backend (REST API)
   │
   ├── MongoDB
   ├── AI Service
   ├── Cloudinary
   └── Authentication Service
```

## Frontend

* React
* Vite
* Tailwind CSS
* React Router
* Axios
* Context API

### Responsibilities

* User Authentication
* Dashboard
* Resume Upload
* Interview Interface
* Reports & Analytics
* API Communication

---

## Backend

* Node.js
* Express.js
* JWT Authentication
* Multer
* Mongoose

### Responsibilities

* User Management
* Authentication
* Resume Management
* Interview Management
* AI Integration
* Report Generation

---

## Database

MongoDB

### Collections

* Users
* Resumes
* Interviews
* Questions
* Responses
* Reports

---

## AI Layer

### Responsibilities

* Generate interview questions
* Evaluate user answers
* Generate feedback
* Calculate interview scores
* Generate interview summary

---

## External Services

* MongoDB Atlas – Database
* Cloudinary – Resume & Media Storage
* AI API – Interview Generation & Evaluation

---

## Browser APIs

* MediaDevices API (Camera & Microphone)
* Speech Recognition API
* Speech Synthesis API

---

## Security

* JWT Authentication
* Password Hashing (bcrypt)
* Protected Routes
* Secure Environment Variables
* Input Validation

---

## Deployment

Frontend: Vercel

Backend: Render

Database: MongoDB Atlas

Media Storage: Cloudinary
