# Development Guide

How to modify and extend the WorkFlow application.

## Project Structure Overview

```
time-tracker/                 # Frontend root
├── src/
│   ├── components/          # Reusable UI components (dark mode enabled)
│   │   ├── Navigation.jsx   # Top nav with theme toggle
│   │   ├── ActionButton.jsx # Start/break/resume/end controls
│   │   ├── StatusCard.jsx   # Metric display cards
│   │   ├── Timeline.jsx     # Session chronology
│   │   └── DailySummary.jsx # 4-card summary section
│   ├── pages/               # Route pages (dark mode enabled)
│   │   ├── Dashboard.jsx    # Main tracking interface
│   │   ├── History.jsx      # Session management & export
│   │   ├── Weekly.jsx       # 7-day analytics
│   │   ├── Monthly.jsx      # Monthly analytics
│   │   └── Settings.jsx     # User preferences
│   ├── services/
│   │   └── api.js           # API layer (fetch wrappers)
│   ├── context/
│   │   └── WorkContext.js   # Global state (sessions, darkMode, etc)
│   ├── App.jsx              # Root component with routing
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── server/                  # Backend root
│   ├── index.js             # Express server setup
│   ├── models/
│   │   ├── Session.js       # Session schema & validation
│   │   └── DailySummary.js  # Daily summary cache
│   ├── controllers/
│   │   └── sessionController.js  # HTTP request handlers
│   ├── services/
│   │   └── sessionService.js     # Business logic
│   ├── routes/
│   │   └── sessions.js      # Route definitions
│   └── package.json         # Dependencies
└── README.md, QUICKSTART.md, DEPLOYMENT.md
```

## Adding a New Feature

### Example: Add Session Notes/Comments

#### Step 1: Update Backend Schema

Edit `server/models/Session.js`:

```javascript
// Add to schema
notes: {
  type: String,
  default: null,
  maxlength: 500
}
```

#### Step 2: Update API Endpoint

Edit `server/controllers/sessionController.js`:

```javascript
// In startSession handler, accept notes
const session = new Session({
    notes: req.body.notes,
    // ... other fields
});

// In updateSession handler
updatedSession.notes = req.body.notes;
```

#### Step 3: Update Frontend Service

Edit `src/services/api.js`:

```javascript
startSession: async (type, startTime, breakReason = null, notes = null) => {
    // Include notes in request body
    body: JSON.stringify({
        type,
        startTime,
        breakReason,
        notes, // Add this
    });
};
```

#### Step 4: Update React Component

Edit `src/pages/History.jsx`:

```javascript
// In edit modal, add notes input
<input
    type="text"
    placeholder="Add session notes..."
    value={editingSession.notes}
    onChange={(e) =>
        setEditingSession({
            ...editingSession,
            notes: e.target.value,
        })
    }
/>
```

#### Step 5: Test

1. Restart backend and frontend
2. Create new session with notes
3. Edit to verify notes save
4. Refresh page to verify persistence

### Example: Add Daily Goal Notification

#### Step 1: Add to Context

Edit `src/context/WorkContext.js`:

```javascript
const [goalReached, setGoalReached] = useState(false);
const [workTarget] = useState(480); // 8 hours in minutes
```

#### Step 2: Check on Every Session Update

Edit `src/pages/Dashboard.jsx`:

```javascript
useEffect(() => {
    const totalWorked = sessions
        .filter((s) => s.type === 'work')
        .reduce((sum, s) => sum + s.duration, 0);

    if (totalWorked >= 480 && !goalReached) {
        setGoalReached(true);
        alert('🎉 You reached your daily goal!');
    }
}, [sessions]);
```

#### Step 3: Style Notification

Add CSS or use a toast library:

```javascript
import { toast } from 'react-toastify'; // or similar

toast.success('Daily goal reached! 🎉', {
    position: 'top-right',
    autoClose: 3000,
});
```

## Modifying Dark Mode

### Adding Theme to New Component

```javascript
import { useContext } from 'react';
import { WorkContext } from '../context/WorkContext';

function MyComponent() {
    const { darkMode } = useContext(WorkContext);

    return (
        <div
            className={`
      p-4 rounded-lg
      ${
          darkMode
              ? 'bg-slate-800 text-white border-slate-700'
              : 'bg-white text-gray-900 border-gray-200'
      }
      border transition-colors
    `}
        >
            Content
        </div>
    );
}
```

### Common Dark Mode Colors

| Element    | Light           | Dark             |
| ---------- | --------------- | ---------------- |
| Background | bg-gray-50      | bg-slate-900     |
| Card       | bg-white        | bg-slate-800     |
| Border     | border-gray-200 | border-slate-700 |
| Text       | text-gray-900   | text-white       |
| Secondary  | text-gray-600   | text-gray-400    |

## Adding Analytics Charts

### Example: Add Pie Chart for Break Reasons

Edit `src/pages/Monthly.jsx`:

```javascript
import { PieChart, Pie, Cell, Tooltip } from 'recharts';

// Calculate break reasons distribution
const getBreakReasons = () => {
    const reasons = {};
    sessions
        .filter((s) => s.type === 'break')
        .forEach((s) => {
            reasons[s.reason] = (reasons[s.reason] || 0) + 1;
        });

    return Object.entries(reasons).map(([name, value]) => ({
        name,
        value,
    }));
};

// Render
<PieChart width={400} height={300}>
    <Pie data={getBreakReasons()} dataKey="value" label />
    <Tooltip />
</PieChart>;
```

## Adding API Endpoints

### Step 1: Create Service Function

Edit `server/services/sessionService.js`:

```javascript
export async function getProductivityScore(date) {
    const summary = await DailySummary.findOne({ date });

    // Calculate score (0-100)
    const efficiency = summary?.efficiency || 0;
    const breakQuality = summary?.totalBreakMinutes >= 60 ? 20 : 0;

    return efficiency + breakQuality;
}
```

### Step 2: Create Controller Handler

Edit `server/controllers/sessionController.js`:

```javascript
export async function getScore(req, res) {
    try {
        const { date } = req.query;
        const score = await getProductivityScore(date);
        res.json({ score });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}
```

### Step 3: Add Route

Edit `server/routes/sessions.js`:

```javascript
router.get('/score', sessionController.getScore);
```

### Step 4: Call from Frontend

Edit `src/services/api.js`:

```javascript
export const getProductivityScore = async (date) => {
    const response = await fetch(`${API_BASE_URL}/sessions/score?date=${date}`);
    if (!response.ok) throw new Error('Failed to fetch score');
    return response.json();
};
```

## Testing Changes

### Frontend Testing

```bash
# Start dev server
npm run dev

# Open browser to http://localhost:3000
# Open DevTools (F12)
# Check Console for errors
```

### Backend Testing

```bash
# Check logs in terminal running backend
# Should see all API calls logged

# Test endpoint with curl
curl http://localhost:5000/api/sessions/date?date=2026-07-03

# Or use Postman
# Create request: POST http://localhost:5000/api/sessions/start
# Headers: Content-Type: application/json
# Body: {"type": "WORK", "startTime": "2026-07-03T09:00:00Z"}
```

### Database Testing

Use MongoDB Compass:

1. Connect to MongoDB URI
2. Browse collections
3. Verify data is saving correctly

## Common Tasks

### Update Break Reasons

File: `server/models/Session.js`

```javascript
breakReason: {
  enum: ['Tea', 'Lunch', 'Walk', 'Meeting', 'Phone call', 'Bathroom', 'Custom'],
  // Add new reason here
}
```

Also update: `src/components/ActionButton.jsx`

```javascript
const breakReasons = [
    'Tea',
    'Lunch',
    'Walk',
    'Meeting',
    'Phone call',
    'Bathroom',
    'Custom',
    // And here
];
```

### Change Work Target Hours

File: `server/services/sessionService.js`

```javascript
const WORK_TARGET = 540; // Change from 480 (8h) to 540 (9h)
```

File: `src/components/DailySummary.jsx`

```javascript
const TARGET_MINUTES = 540; // Update here too
```

### Add New Page/Route

1. Create `src/pages/NewPage.jsx`
2. Import in `src/App.jsx`:
    ```javascript
    import NewPage from './pages/NewPage';
    ```
3. Add route in App.jsx:
    ```javascript
    <Route path="/newpage" element={<NewPage />} />
    ```
4. Add navigation link in `src/components/Navigation.jsx`:
    ```javascript
    <Link to="/newpage">New Page</Link>
    ```

## Performance Tips

### Frontend

- Use React.memo for expensive components
- Implement code splitting with React.lazy
- Optimize re-renders with useMemo/useCallback
- Lazy load charts with Suspense

### Backend

- Add database indexes (already done for date)
- Cache frequently accessed data
- Implement pagination for large result sets
- Use connection pooling for MongoDB

### Database

- Ensure indexes on frequently queried fields
- Archive old sessions to separate collection
- Set TTL (time-to-live) for temporary data

## Debugging Tips

### Frontend

```javascript
// Add logging
console.log('Component mounted');
console.log('Sessions:', sessions);

// Check context values
const context = useContext(WorkContext);
console.log('API Connected:', context.apiConnected);

// React DevTools extension helpful
```

### Backend

```javascript
// Add logging
console.log('Request received:', req.method, req.path);
console.log('Session created:', session);

// Use error handler
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({ error: err.message });
});
```

### Database

```bash
# Use MongoDB Compass GUI
# Or mongo shell
mongo "mongodb+srv://..."
use workflow
db.sessions.find()
db.sessions.find({date: "2026-07-03"})
```

## Code Style

### React Components

- Functional components with hooks
- Props destructuring
- Early returns for cleaner code
- Use context for global state

### Backend

- Express middleware pattern
- Separation of concerns (models, controllers, services)
- Error handling with try-catch
- Input validation with Mongoose schemas

## Useful Resources

- React Docs: https://react.dev
- Express Docs: https://expressjs.com
- MongoDB Docs: https://docs.mongodb.com
- Tailwind Docs: https://tailwindcss.com
- Vite Docs: https://vitejs.dev
- Recharts: https://recharts.org

## Getting Help

1. Check existing code for similar patterns
2. Read component/function comments
3. Check browser console (F12)
4. Check backend terminal logs
5. Check MongoDB data directly
6. Review git history: `git log --oneline`
7. Test with curl/Postman before adding UI

---

Happy coding! 🚀
