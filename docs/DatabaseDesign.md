# InterviewIQ AI – Database Design

## 1. Users Collection

| Field        | Type     | Description               |
| ------------ | -------- | ------------------------- |
| _id          | ObjectId | Unique user ID            |
| fullName     | String   | User's full name          |
| email        | String   | Unique email address      |
| password     | String   | Hashed password           |
| profileImage | String   | Profile image URL         |
| role         | String   | User role (User/Admin)    |
| isVerified   | Boolean  | Email verification status |
| createdAt    | Date     | Account creation date     |
| updatedAt    | Date     | Last updated date         |

---

## 2. Resumes Collection

| Field           | Type     | Description                  |
| --------------- | -------- | ---------------------------- |
| _id             | ObjectId | Resume ID                    |
| userId          | ObjectId | Reference to User            |
| resumeUrl       | String   | Resume PDF URL               |
| extractedText   | String   | Parsed resume content        |
| extractedSkills | Array    | Skills extracted from resume |
| createdAt       | Date     | Upload date                  |

---

## 3. Interviews Collection

| Field           | Type     | Description                   |
| --------------- | -------- | ----------------------------- |
| _id             | ObjectId | Interview ID                  |
| userId          | ObjectId | Reference to User             |
| resumeId        | ObjectId | Linked Resume                 |
| interviewType   | String   | HR / Technical / Mixed        |
| role            | String   | Target job role               |
| experienceLevel | String   | Fresher / Junior / Senior     |
| difficulty      | String   | Easy / Medium / Hard          |
| totalQuestions  | Number   | Number of questions           |
| interviewStatus | String   | Pending / Ongoing / Completed |
| overallScore    | Number   | Final interview score         |
| startedAt       | Date     | Interview start time          |
| completedAt     | Date     | Interview end time            |

---

## 4. Questions Collection

| Field       | Type     | Description                 |
| ----------- | -------- | --------------------------- |
| _id         | ObjectId | Question ID                 |
| interviewId | ObjectId | Linked interview            |
| question    | String   | AI-generated question       |
| category    | String   | HR / Technical / Behavioral |
| difficulty  | String   | Difficulty level            |
| sequence    | Number   | Question order              |

---

## 5. Responses Collection

| Field       | Type     | Description                   |
| ----------- | -------- | ----------------------------- |
| _id         | ObjectId | Response ID                   |
| interviewId | ObjectId | Linked interview              |
| questionId  | ObjectId | Linked question               |
| transcript  | String   | Speech-to-text response       |
| audioUrl    | String   | Recorded audio URL (Optional) |
| duration    | Number   | Response duration (seconds)   |
| createdAt   | Date     | Response timestamp            |

---

## 6. Reports Collection

| Field              | Type     | Description            |
| ------------------ | -------- | ---------------------- |
| _id                | ObjectId | Report ID              |
| interviewId        | ObjectId | Linked interview       |
| technicalScore     | Number   | Technical evaluation   |
| communicationScore | Number   | Communication score    |
| confidenceScore    | Number   | Confidence estimate    |
| eyeContactScore    | Number   | Eye contact estimate   |
| postureScore       | Number   | Posture estimate       |
| voiceClarityScore  | Number   | Voice clarity score    |
| fillerWordScore    | Number   | Filler word score      |
| overallScore       | Number   | Final score            |
| strengths          | Array    | Strengths identified   |
| improvements       | Array    | Suggested improvements |
| aiFeedback         | String   | AI-generated feedback  |
| reportUrl          | String   | PDF report URL         |
| createdAt          | Date     | Report generation date |

---

## 7. Interview Sessions Collection

| Field             | Type     | Description                  |
| ----------------- | -------- | ---------------------------- |
| _id               | ObjectId | Session ID                   |
| interviewId       | ObjectId | Linked interview             |
| sessionStatus     | String   | Active / Paused / Completed  |
| currentQuestion   | Number   | Current question number      |
| cameraEnabled     | Boolean  | Camera permission status     |
| microphoneEnabled | Boolean  | Microphone permission status |
| browser           | String   | User browser                 |
| device            | String   | Device information           |
| startedAt         | Date     | Session start time           |
| endedAt           | Date     | Session end time             |

---

## 8. Camera Analytics Collection

| Field                  | Type     | Description                        |
| ---------------------- | -------- | ---------------------------------- |
| _id                    | ObjectId | Analytics ID                       |
| interviewId            | ObjectId | Linked interview                   |
| eyeContactPercentage   | Number   | Estimated camera-facing percentage |
| faceDetectedPercentage | Number   | Face visibility during session     |
| postureScore           | Number   | Estimated posture score            |
| headMovement           | Number   | Head movement metric               |
| averageBlinkRate       | Number   | Blink rate estimate                |
| createdAt              | Date     | Record timestamp                   |

---

## 9. Voice Analytics Collection

| Field           | Type     | Description            |
| --------------- | -------- | ---------------------- |
| _id             | ObjectId | Voice analytics ID     |
| interviewId     | ObjectId | Linked interview       |
| speakingSpeed   | Number   | Words per minute       |
| averagePause    | Number   | Average pause duration |
| fillerWords     | Number   | Total filler words     |
| speechDuration  | Number   | Total speaking time    |
| silenceDuration | Number   | Total silence duration |
| createdAt       | Date     | Record timestamp       |

---

## 10. AI Prompt Collection

| Field      | Type     | Description                      |
| ---------- | -------- | -------------------------------- |
| _id        | ObjectId | Prompt ID                        |
| promptType | String   | Question / Evaluation / Feedback |
| prompt     | String   | Prompt template                  |
| version    | String   | Prompt version                   |
| isActive   | Boolean  | Active status                    |
| createdAt  | Date     | Creation date                    |

---

## 11. Notifications Collection

| Field     | Type     | Description          |
| --------- | -------- | -------------------- |
| _id       | ObjectId | Notification ID      |
| userId    | ObjectId | Linked user          |
| title     | String   | Notification title   |
| message   | String   | Notification content |
| isRead    | Boolean  | Read status          |
| createdAt | Date     | Creation date        |

---

## 12. Activity Logs Collection

| Field     | Type     | Description         |
| --------- | -------- | ------------------- |
| _id       | ObjectId | Log ID              |
| userId    | ObjectId | Linked user         |
| action    | String   | User action         |
| module    | String   | Related module      |
| ipAddress | String   | Login IP (optional) |
| createdAt | Date     | Timestamp           |

---

# Final Database Collections

| No. | Collection         |
| --- | ------------------ |
| 1   | Users              |
| 2   | Resumes            |
| 3   | Interviews         |
| 4   | Questions          |
| 5   | Responses          |
| 6   | Reports            |
| 7   | Interview Sessions |
| 8   | Camera Analytics   |
| 9   | Voice Analytics    |
| 10  | AI Prompts         |
| 11  | Notifications      |
| 12  | Activity Logs      |
