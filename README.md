# WorkFlow - Personal Work & Break Tracker

A full-stack web application for tracking work sessions and breaks throughout the day with detailed analytics and insights. Built with React + Vite frontend and Node.js + Express backend with MongoDB persistence.

## Project Overview

WorkFlow helps users track:

- ✅ Work sessions with automatic timing
- ✅ Break sessions with categorized reasons (Tea, Lunch, Walk, Meeting, Phone call, Bathroom, Custom)
- ✅ Daily work targets (8 hours default)
- ✅ Daily break targets (1 hour default)
- ✅ Weekly and monthly analytics with charts
- ✅ Session history with edit/delete capabilities
- ✅ Data export (CSV, JSON)
- ✅ Dark mode UI

## Tech Stack

### Frontend

- **React 18** - UI library
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **React Router v6** - Multi-page routing
- **Recharts** - Data visualization
- **Lucide React** - Icon library

### Backend

- **Node.js** - Runtime
- **Express 4.18** - HTTP server
- **MongoDB** - Document database
- **Mongoose 7.6** - ODM with validation
- **CORS** - Cross-origin requests
- **dotenv** - Environment configuration

## Installation & Setup

### 1. Frontend Setup

```bash
# Navigate to project root
cd time-tracker

# Install frontend dependencies
npm install

# Create environment file
cp .env.example .env.local

# Edit .env.local (optional - defaults to http://localhost:5000/api)
# VITE_API_URL=http://localhost:5000/api
```

### 2. Backend Setup

```bash
# Navigate to server directory
cd server

# Install backend dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your MongoDB connection
# MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/workflow?retryWrites=true
# PORT=5000
# NODE_ENV=development
```

## Running the Application

### Development Mode (Both Servers)

**Terminal 1 - Frontend:**

```bash
cd time-tracker
npm run dev
```

- Frontend runs on `http://localhost:3000`
- Hot module replacement enabled
- Auto-opens in browser

**Terminal 2 - Backend:**

```bash
cd time-tracker/server
npm run dev
```

- Backend runs on `http://localhost:5000`
- Auto-restarts on file changes (using nodemon)
- Logs all requests

### Production Mode

**Frontend:**

```bash
npm run build
npm run preview
```

**Backend:**

```bash
cd server
npm start
```

## Features in Detail

### Dashboard

- Real-time session tracking
- Current status display (Idle/Working/Break)
- Progress bar with percentage completion
- Expected end time calculation
- Daily summary cards (worked, breaks, remaining, efficiency)

### Session History

- View all sessions with timestamps
- Edit session times and break reasons
- Delete sessions with confirmation
- Group sessions by date
- Export data as CSV or JSON

### Analytics

- **Weekly View**: 7-day bar chart of work vs break hours
- **Monthly View**:
    - Line chart showing trend over days
    - Pie chart of work vs break distribution
    - Bar chart for daily breakdown
    - Monthly statistics (total hours, average, active days)

### Settings

- Adjust work target hours (4-12 hours)
- Toggle notifications
- Export all data (JSON/CSV)
- Clear all data
- Information about localStorage usage

### Dark Mode

- Toggle between light and dark themes
- Persistent preference via localStorage
- Smooth transitions

## API Endpoints

### Session Management

#### Start a Session

```http
POST /api/sessions/start
Content-Type: application/json

{
  "type": "WORK",
  "startTime": "2026-07-03T09:00:00Z",
  "breakReason": "Tea",        // Optional for BREAK type
  "customReason": "Custom..."   // Optional
}
```

#### End a Session

```http
POST /api/sessions/end
Content-Type: application/json

{
  "sessionId": "...",
  "endTime": "2026-07-03T10:00:00Z"
}
```

#### Get Today's Sessions

```http
GET /api/sessions/date?date=2026-07-03
```

#### Update a Session

```http
PUT /api/sessions/:sessionId
Content-Type: application/json

{
  "startTime": "...",
  "endTime": "...",
  "breakReason": "..."
}
```

#### Delete a Session

```http
DELETE /api/sessions/:sessionId
```

### Analytics

#### Weekly Summary

```http
GET /api/sessions/analytics/weekly?startDate=2026-06-26&endDate=2026-07-03
```

#### Monthly Summary

```http
GET /api/sessions/analytics/monthly?year=2026&month=7
```

## Environment Variables

### Frontend (.env.local)

```env
VITE_API_URL=http://localhost:5000/api
```

### Backend (server/.env)

```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/workflow?retryWrites=true
NODE_ENV=development
```

## Project Structure

```
time-tracker/
├── src/
│   ├── components/        # Reusable UI components
│   ├── pages/             # Route pages
│   ├── services/          # API service layer (api.js)
│   ├── context/           # React Context (WorkContext)
│   ├── App.jsx            # Root component
│   └── main.jsx           # Entry point
├── server/
│   ├── models/            # MongoDB schemas
│   ├── controllers/       # Request handlers
│   ├── routes/            # API routes
│   ├── services/          # Business logic
│   ├── index.js           # Express server
│   └── package.json
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind CSS config
├── .env.example           # Example environment file
└── README.md              # This file
```

## Troubleshooting

### Frontend Won't Connect to Backend

1. Verify backend is running on port 5000
2. Check VITE_API_URL in .env.local
3. Ensure CORS is enabled in server/index.js
4. Open browser console for error details

### MongoDB Connection Error

1. Verify MONGODB_URI in server/.env
2. Check MongoDB Atlas network access settings
3. Ensure IP is whitelisted
4. Try connection string format: `mongodb+srv://user:pass@cluster.mongodb.net/workflow?retryWrites=true`

### Port Already in Use

```bash
# Kill process on port 3000 (frontend)
lsof -i :3000 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Kill process on port 5000 (backend)
lsof -i :5000 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

## Testing Checklist

- [ ] Start work → Progress bar fills
- [ ] Start break → Break reason picker shows
- [ ] Resume work → Break saved to history
- [ ] End day → All sessions saved
- [ ] Edit session → Changes reflected
- [ ] Delete session → Removed from list
- [ ] Export CSV → File downloads correctly
- [ ] Export JSON → Contains all data
- [ ] Dark mode toggle → UI updates
- [ ] Weekly report → Bar chart displays
- [ ] Monthly report → All charts render
- [ ] Refresh page → Data persists

## Future Enhancements

- [ ] User authentication (JWT)
- [ ] Google Sheets integration for data backup
- [ ] Notifications for break reminders
- [ ] Email reports (weekly/monthly)
- [ ] Team dashboards (multi-user)
- [ ] Mobile app (React Native)
- [ ] Calendar view
- [ ] Custom date ranges for analytics
- [ ] Productivity goals and streaks
- [ ] Integration with Slack/Teams

## License

MIT

## Usage

### Daily Dashboard

- **Start Day**: Begin tracking your work
- **Start Break**: Take a break when needed
- **Resume Work**: Get back to work after a break
- **End Day**: Finish your workday

The dashboard displays:

- Current status (Working/Break/Idle)
- Worked hours, break time, and remaining time
- Progress bar towards your 8-hour target
- Daily timeline of all sessions
- Daily summary with completion percentage

### Weekly Report

View your last 7 days of work:

- Total hours worked
- Average daily hours
- Longest break duration
- Daily breakdown chart

### Monthly Report

Comprehensive monthly analytics:

- Total hours worked
- Average daily hours
- Active working days
- Daily trend line chart
- Work vs Break distribution pie chart
- Daily breakdown bar chart

### Settings

- **Target Hours**: Adjust your daily work hour target (default: 8 hours)
- **Notifications**: Enable/disable work completion alerts
- **Export Data**: Download your sessions as JSON
- **Clear Data**: Remove all sessions (use with caution!)

## Data Storage

All your data is stored locally in your browser using localStorage. This means:

- No cloud storage required
- Your data stays on your device
- Data persists between sessions
- Export data regularly as backups

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── ActionButton.jsx
│   ├── DailySummary.jsx
│   ├── Navigation.jsx
│   ├── StatusCard.jsx
│   └── Timeline.jsx
├── context/           # React context for state management
│   └── WorkContext.js
├── pages/             # Page components
│   ├── Dashboard.jsx
│   ├── Weekly.jsx
│   ├── Monthly.jsx
│   └── Settings.jsx
├── App.jsx            # Main app component
├── main.jsx           # Entry point
└── index.css          # Global styles
```

## Deployment

This project is ready to be deployed on Vercel:

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Click "Deploy"

The app will be live at `yourusername.vercel.app`

## Future Enhancements

- [ ] Google Sheets integration via Google Apps Script
- [ ] Cloud sync across devices
- [ ] Mobile app version
- [ ] Dark mode
- [ ] Multi-language support
- [ ] Custom work hour targets per day
- [ ] Backup/restore functionality

## License

MIT

## Support

For issues or feature requests, please open an issue on GitHub.
