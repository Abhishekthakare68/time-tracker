# WorkFlow Backend API

Node.js + Express server for the WorkFlow Personal Work & Break Tracker application.

## Features

- Session management (create, read, update, delete)
- MongoDB integration for data persistence
- Real-time tracking with automatic calculations
- Daily, weekly, and monthly analytics
- Break reason categorization
- Efficiency percentage calculation

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB Atlas
- **ODM**: Mongoose

## Installation

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file:

```bash
cp .env.example .env
```

3. Update `.env` with your MongoDB connection string:

```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/workflow?retryWrites=true&w=majority
NODE_ENV=development
```

## Running the Server

### Development Mode

```bash
npm run dev
```

Server runs on `http://localhost:5000`

### Production Mode

```bash
npm start
```

## API Endpoints

### Session Management

#### Start a Session

```http
POST /api/sessions/start
Content-Type: application/json

{
  "date": "2026-07-03",
  "type": "WORK|BREAK",
  "startTime": "2026-07-03T09:00:00Z",
  "breakReason": "Tea|Lunch|...", // optional, for BREAK type
  "customReason": "..." // optional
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

#### Edit a Session

```http
PUT /api/sessions/:sessionId
Content-Type: application/json

{
  "startTime": "...",
  "endTime": "...",
  "breakReason": "...",
  "customReason": "..."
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

## Database Schema

### Session Model

```javascript
{
  _id: ObjectId,
  date: String,              // YYYY-MM-DD
  type: String,              // WORK | BREAK
  startTime: Date,
  endTime: Date,
  durationMinutes: Number,
  breakReason: String,       // Tea, Lunch, Walk, Meeting, Phone call, Bathroom, Custom, null
  customReason: String,      // For custom break reasons
  createdAt: Date,
  updatedAt: Date
}
```

### DailySummary Model (Cached)

```javascript
{
  date: String,              // YYYY-MM-DD (unique)
  totalWorkMinutes: Number,
  totalBreakMinutes: Number,
  totalOfficeMinutes: Number,
  remainingWorkMinutes: Number,
  remainingBreakMinutes: Number,
  efficiency: Number,        // 0-100
  createdAt: Date,
  updatedAt: Date
}
```

## Break Reasons

Supported break categories:

- Tea
- Lunch
- Walk
- Meeting
- Phone call
- Bathroom
- Custom (user-defined)

## Calculations

### Work Target

- Target: 8 hours (480 minutes)
- Calculation: `Remaining = max(0, 480 - totalWorked)`

### Break Target

- Target: 1 hour (60 minutes)
- Calculation: `Remaining = max(0, 60 - totalBreak)`

### Office Time

- Total: Work + Break
- Target: 9 hours (540 minutes)

### Efficiency

- Formula: `(totalWork / 480) * 100`
- Range: 0-100%

## Deployment

### Heroku

```bash
git push heroku main
heroku config:set MONGODB_URI=<your-connection-string>
```

### Railway

```bash
railway link
railway variables MONGODB_URI=<your-connection-string>
railway up
```

### Render

1. Push to GitHub
2. Create Web Service on Render
3. Set environment variables
4. Deploy

## Environment Variables

```
PORT              - Server port (default: 5000)
MONGODB_URI       - MongoDB connection string
NODE_ENV          - Environment (development|production)
```

## Troubleshooting

### MongoDB Connection Failed

- Verify MongoDB URI in `.env`
- Check network access in MongoDB Atlas
- Ensure IP whitelisting

### Port Already in Use

```bash
# Change PORT in .env or kill existing process
lsof -i :5000
kill -9 <PID>
```

### Mongoose Connection Timeout

- Check internet connectivity
- Verify MongoDB cluster status
- Try with `retryWrites=true&w=majority` in URI

## Development Tips

- Use MongoDB Compass for database visualization
- Test API endpoints with Postman/Insomnia
- Enable request logging in development:
    ```javascript
    app.use(express.json({ limit: '50mb' }));
    app.use((req, res, next) => {
        console.log(`${req.method} ${req.path}`);
        next();
    });
    ```

## Next Steps

1. **Frontend Integration** - Connect React frontend to API
2. **Authentication** - Add user authentication (JWT)
3. **Cloud Deployment** - Deploy to cloud platform
4. **API Documentation** - Generate Swagger/OpenAPI docs
5. **Testing** - Add unit and integration tests

## License

MIT
