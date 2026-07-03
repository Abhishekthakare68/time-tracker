# WorkFlow - Architecture & Data Flow

## Application Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         Frontend (React/Vite)                        │
│                         http://localhost:3000                        │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │              React Router - Navigation Layer               │  │
│  │  Dashboard  History  Weekly  Monthly  Settings             │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                              ▲                                       │
│                              │                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │              React Context (Global State)                  │  │
│  │  - sessions, currentStatus, darkMode, breakReason         │  │
│  │  - apiConnected, useLocalStorage                           │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                              ▲                                       │
│                              │                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │        Reusable Components (All Dark Mode Enabled)        │  │
│  │  Navigation  ActionButton  StatusCard  Timeline            │  │
│  │  DailySummary  Charts (Recharts)                           │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                              ▲                                       │
│                              │                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │           API Service Layer (src/services/api.js)         │  │
│  │  - sessionAPI (CRUD operations)                            │  │
│  │  - analyticsAPI (Weekly, Monthly summaries)               │  │
│  │  - checkAPI (Health check)                                │  │
│  │  ├─ startSession      ├─ getWeeklySummary                 │  │
│  │  ├─ endSession        ├─ getMonthlySummary               │  │
│  │  ├─ updateSession     ├─ getDailySummary                │  │
│  │  └─ deleteSession     └─ checkAPI                        │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                              ▲                                       │
│                              │                                       │
│                         localStorage                                │
│                         (Fallback)                                  │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
                              ▲
                              │
                     HTTP/REST API Calls
                     (fetch via api.js)
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      Backend (Node.js/Express)                       │
│                       http://localhost:5000                          │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                  Express HTTP Layer                        │  │
│  │  POST /api/sessions/start                                 │  │
│  │  POST /api/sessions/end                                   │  │
│  │  GET /api/sessions/date                                   │  │
│  │  PUT /api/sessions/:sessionId                             │  │
│  │  DELETE /api/sessions/:sessionId                          │  │
│  │  GET /api/sessions/analytics/weekly                       │  │
│  │  GET /api/sessions/analytics/monthly                      │  │
│  │  GET /health                                               │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                              ▲                                       │
│                              │                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │            Controllers (Request Handlers)                 │  │
│  │            sessionController.js                            │  │
│  │  - startSession()    - updateSession()                    │  │
│  │  - endSession()      - removeSession()                    │  │
│  │  - getTodaysSessions()  - getWeekly()                     │  │
│  │  - getMonthly()                                            │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                              ▲                                       │
│                              │                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │           Service Layer (Business Logic)                  │  │
│  │            sessionService.js                               │  │
│  │  - calculateDailySummary()   - getSessionsByDate()        │  │
│  │  - createSession()           - getWeeklySummary()         │  │
│  │  - updateSession()           - getMonthlySummary()        │  │
│  │  - deleteSession()                                         │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                              ▲                                       │
│                              │                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │              Mongoose Models & Validation                 │  │
│  │  ┌────────────────────┐    ┌──────────────────────────┐   │  │
│  │  │  Session Model     │    │  DailySummary Model     │   │  │
│  │  ├────────────────────┤    ├──────────────────────────┤   │  │
│  │  │ date (indexed)     │    │ date (unique, indexed)  │   │  │
│  │  │ type (WORK/BREAK)  │    │ totalWorkMinutes        │   │  │
│  │  │ startTime          │    │ totalBreakMinutes       │   │  │
│  │  │ endTime            │    │ totalOfficeMinutes      │   │  │
│  │  │ durationMinutes    │    │ remainingWorkMinutes    │   │  │
│  │  │ breakReason        │    │ remainingBreakMinutes   │   │  │
│  │  │ customReason       │    │ efficiency%             │   │  │
│  │  │ timestamps         │    │ timestamps              │   │  │
│  │  └────────────────────┘    └──────────────────────────┘   │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                              ▲                                       │
│                              │                                       │
│                        MongoDB Queries                              │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
                              ▲
                              │
                          MongoDB Driver
                                │
                              ▼
                  ┌────────────────────────────┐
                  │    MongoDB Database        │
                  │  (localhost or Atlas)      │
                  │                            │
                  │  Collections:              │
                  │  - sessions               │
                  │  - dailysummaries         │
                  └────────────────────────────┘
```

## Data Flow - User Starting a Work Session

```
1. User clicks "Start Day" button
   ↓
2. ActionButton.jsx handleClick fires
   ↓
3. Calls startWork() from WorkContext
   ↓
4. React Context updates state:
   - currentStatus = 'working'
   - sessionStart = new Date()
   ↓
5. If API connected, calls:
   sessionAPI.startSession('WORK', currentTime)
   ↓
6. Frontend api.js sends:
   POST http://localhost:5000/api/sessions/start
   Headers: {'Content-Type': 'application/json'}
   Body: {type: 'WORK', startTime: '2026-07-03T09:00:00Z'}
   ↓
7. Express receives request
   ↓
8. Routes to sessionController.startSession()
   ↓
9. Controller calls sessionService.createSession()
   ↓
10. Service creates Session document:
    {
      date: '2026-07-03',
      type: 'WORK',
      startTime: 2026-07-03T09:00:00Z,
      createdAt: timestamp
    }
   ↓
11. Mongoose saves to MongoDB
   ↓
12. Service calls calculateDailySummary('2026-07-03')
   ↓
13. DailySummary updates with calculations
   ↓
14. Response returns to frontend with session ID
   ↓
15. Frontend stores session ID in context
   ↓
16. Dashboard updates timer display
   ↓
17. User sees "Session started - 0:00 elapsed"
```

## Data Flow - User Taking a Break

```
1. User clicks "Start Break" in Dashboard
   ↓
2. ActionButton.jsx shows break reason dropdown
   ↓
3. User selects "Tea" and confirms
   ↓
4. React Context updates:
   - currentStatus = 'break'
   - breakReason = 'Tea'
   - sessionStart = new Date()
   ↓
5. If API connected, calls:
   sessionAPI.startSession('BREAK', currentTime, 'Tea')
   ↓
6. Frontend api.js sends:
   POST /api/sessions/start
   Body: {type: 'BREAK', startTime: '...', breakReason: 'Tea'}
   ↓
7-10. Same process as work session, but creates BREAK type
   ↓
11. Service updates DailySummary:
    - totalBreakMinutes increases
    - remainingBreakMinutes updates
   ↓
12. Dashboard shows break timer
   ↓
13. User sees "Break: Tea - 0:00 elapsed"
```

## Data Flow - Viewing Session History

```
1. User clicks "History" link
   ↓
2. React Router navigates to /history
   ↓
3. History.jsx component mounts
   ↓
4. useEffect fetches sessions from context
   ↓
5. If API connected:
   GET /api/sessions/date?date=2026-07-03
   ↓
6. Backend returns all sessions for today
   ↓
7. History.jsx groups by date
   ↓
8. Renders timeline with:
   - Session start/end times
   - Duration
   - Type (work/break)
   - Break reason (if applicable)
   ↓
9. Each session shows Edit/Delete buttons
   ↓
10. User can click Export to CSV/JSON
    ↓
11. Browser downloads file with all sessions
```

## Component Interaction Flow

```
App.jsx (Root)
├── Navigation (Top nav)
│   ├── Links to all pages
│   └── Dark mode toggle
│
├── Routes
│   ├── Dashboard (/)
│   │   ├── ActionButton (with break reason picker)
│   │   ├── StatusCard × 4 (metrics)
│   │   ├── DailySummary
│   │   ├── Timeline
│   │   └── Progress bar
│   │
│   ├── History (/history)
│   │   ├── Timeline (all sessions)
│   │   ├── Edit modal per session
│   │   ├── Delete confirmation
│   │   └── Export buttons
│   │
│   ├── Weekly (/weekly)
│   │   ├── BarChart (work vs break)
│   │   └── Stats cards
│   │
│   ├── Monthly (/monthly)
│   │   ├── LineChart (trend)
│   │   ├── PieChart (distribution)
│   │   ├── BarChart (daily)
│   │   └── Stats cards
│   │
│   └── Settings (/settings)
│       ├── Work target slider
│       ├── Export buttons
│       └── Clear data button
│
└── WorkContext (Global state)
    ├── sessions (array)
    ├── currentStatus (string)
    ├── darkMode (boolean)
    ├── breakReason (string)
    ├── functions: startWork, startBreak, resume, endDay
    └── API state: apiConnected, useLocalStorage
```

## API Request/Response Flow

```
Frontend Request
├── Method: POST/GET/PUT/DELETE
├── URL: http://localhost:5000/api/sessions/...
├── Headers: {'Content-Type': 'application/json'}
└── Body: {/* Request data */}
    │
    ↓ HTTP transmission
    │
Backend Processing
├── Express receives request
├── Routes to controller
├── Controller validates input
├── Calls service function
├── Service calculates/queries
├── Mongoose executes DB query
├── MongoDB returns data
├── Service processes result
├── Controller formats response
└── Express sends response
    │
    ↓ HTTP transmission
    │
Frontend Response
├── Status: 200/400/404/500
├── Headers: {'Content-Type': 'application/json'}
└── Body: {/* Response data */}
    ↓
React state updates
    ↓
Component re-renders
    ↓
UI displays result
```

## State Management Flow

```
User Action
├─ Click button
├─ Type in input
├─ Select from dropdown
└─ Refresh page
    │
    ↓
Event Handler
├─ onClick
├─ onChange
├─ onSubmit
└─ useEffect
    │
    ↓
Update Context
├─ setCurrentStatus()
├─ setSessions()
├─ setDarkMode()
└─ setBreakReason()
    │
    ↓
Persist to Storage
├─ localStorage (frontend)
├─ MongoDB (backend - if connected)
└─ API service layer (if available)
    │
    ↓
Component Re-render
├─ Read updated context
├─ Calculate derived values
└─ Update JSX
    │
    ↓
UI Display Update
└─ User sees changes
```

## Error Handling Flow

```
Frontend Error
├─ Network error (backend not running)
├─ API returns 4xx/5xx
└─ Data validation error
    │
    ↓
Try-Catch Block (api.js)
├─ Logs error to console
├─ Throws error to component
└─ Sets useLocalStorage = true
    │
    ↓
Component Handles Error
├─ User sees error message
├─ Suggests troubleshooting
├─ Falls back to localStorage
└─ Allows offline functionality
    │
    ↓
Graceful Degradation
├─ App continues to work
├─ Data saved locally
├─ Syncs when API available
└─ No data loss
```

## Technology Integration

```
Browser
    ├─ React renders components
    ├─ Tailwind CSS styles
    ├─ Recharts renders charts
    ├─ Lucide React icons
    └─ Vite dev server (hot reload)

Internet
    └─ HTTP/HTTPS communication

Backend Server
    ├─ Express handles routes
    ├─ Controllers process requests
    ├─ Services do calculations
    └─ Mongoose validates data

Database
    └─ MongoDB stores documents

Persistence
    ├─ localStorage (browser)
    ├─ MongoDB collections
    └─ Daily index for fast queries
```

---

This architecture provides:
✅ Separation of concerns
✅ Scalability
✅ Maintainability
✅ Error handling
✅ Offline capability
✅ Real-time updates
✅ Data persistence
✅ Dark mode support
