

# 📄 REQUIREMENTS DOCUMENT 1 — PRODUCT REQUIREMENTS (PRD)

## Project Name

**WorkFlow – Personal Work & Break Tracker**

---

## Objective

Build a personal web application that tracks **work hours, break hours, and office time** with session-based logging. The system should calculate daily productivity automatically and provide analytics.

---

## Problem Statement

Employees working in corporate environments need to complete:

* 8 hours of work
* 1 hour of break (tea/lunch/etc.)
* 9 hours total office time

Current tools:

* Require login/signup
* Require installation
* Are too complex
* Do not support break reasons or session-based tracking easily

---

## Solution

A full-stack web app that:

* Tracks work sessions and break sessions
* Stores data in MongoDB Atlas
* Calculates total work/break/office time automatically
* Displays real-time dashboard
* Allows editing sessions and adding break reasons

---

## Core Features

### 1. Session Tracking

Each session must include:

* Start time
* End time
* Type: WORK / BREAK
* Break reason (if BREAK)

Examples:

* Work session: 09:00–10:00
* Break session: 10:00–10:10 (Tea)

---

### 2. Smart Calculations

System should calculate daily totals:

* Total Work Hours (target: 8h)
* Total Break Hours (target: 1h)
* Total Office Hours (target: 9h)
* Remaining Work Hours
* Remaining Break Hours
* Current Session Duration
* Efficiency %

---

### 3. Break Reasons

Supported break categories:

* Tea
* Lunch
* Walk
* Meeting
* Phone call
* Bathroom
* Custom reason

---

### 4. Dashboard

Should display:

* Live work timer
* Work progress bar
* Break progress bar
* Office progress bar
* Remaining time indicators
* Expected end time

---

### 5. Session History

Show list of sessions:

* Editable
* Deletable
* Shows reason for break
* Sorted by time

---

### 6. Analytics

Provide:

* Daily summary
* Weekly summary
* Monthly summary
* Average work hours
* Average break time
* Longest work session
* Longest break session

---

### 7. Export

Allow export:

* CSV
* JSON

---

### 8. Theme

* Dark mode default
* Modern UI
* Responsive design

---

## Non-Functional Requirements

* Fast loading (<2s)
* Mobile responsive
* Secure API (no exposed DB keys)
* Clean UI
* No login required (optional future enhancement)

---

## Tech Stack

* Frontend: React (Vite)
* Styling: Tailwind CSS
* Backend: Node.js + Express
* Database: MongoDB Atlas
* Charts: Recharts
* Hosting: Vercel (frontend), Render (backend)

---

---

# 📄 REQUIREMENTS DOCUMENT 2 — TECHNICAL SPECIFICATION (FOR COPILOT)

## Project Structure

```
workflow-app/
│
├── client/ (React Frontend)
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── context/
│   │   └── App.jsx
│   └── index.html
│
├── server/ (Node Backend)
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   └── index.js
│
└── README.md
```

---

## Database Schema (MongoDB)

### 1. Session Model

```js
{
  _id: ObjectId,
  date: "2026-07-03",
  type: "WORK" | "BREAK",
  startTime: Date,
  endTime: Date,
  durationMinutes: Number,
  breakReason: String // null for WORK sessions
}
```

---

### 2. Daily Summary Model (optional caching)

```js
{
  date: "2026-07-03",
  totalWorkMinutes: Number,
  totalBreakMinutes: Number,
  totalOfficeMinutes: Number,
  remainingWorkMinutes: Number,
  remainingBreakMinutes: Number
}
```

---

## API Endpoints

### Sessions

* `POST /api/session/start`
* `POST /api/session/end`
* `POST /api/session/break`
* `GET /api/sessions?date=YYYY-MM-DD`
* `PUT /api/session/:id`
* `DELETE /api/session/:id`

---

### Analytics

* `GET /api/summary/today`
* `GET /api/summary/week`
* `GET /api/summary/month`

---

## Business Logic

### Work Calculation

```
Total Work = sum(WORK sessions)
Target Work = 8 hours
Remaining Work = max(0, 8h - worked)
```

### Break Calculation

```
Total Break = sum(BREAK sessions)
Target Break = 1 hour
Remaining Break = max(0, 1h - breakTime)
```

### Office Time

```
Office Time = Work + Break
Target = 9 hours
```

---

## Frontend Pages

### 1. Dashboard

* Live timer
* Progress bars
* Start/End session buttons

---

### 2. History Page

* Session list
* Edit/Delete
* Filter by date

---

### 3. Analytics Page

* Charts (Recharts)
* Weekly/monthly stats

---

### 4. Settings Page

* Targets (8h work / 1h break editable)
* Theme toggle

---

## UI Requirements

* Dark theme default
* Glassmorphism cards
* Smooth animations
* Responsive mobile-first layout
* Color coding:

  * Green = Work
  * Orange = Break
  * Blue = Office total

---

## Key Rules for Copilot

* Always store sessions in MongoDB
* Never hardcode totals; calculate dynamically
* All time calculations must use UTC-safe logic
* Break must always have a reason
* UI must update in real-time
* No authentication required initially

---

## MVP Build Order

1. Backend API (sessions CRUD)
2. MongoDB connection
3. React dashboard
4. Session tracking logic
5. Break reason feature
6. Analytics charts
7. Styling + dark theme
8. Deployment (Vercel + Render)


