# Quick Start Guide

Get WorkFlow running in 5 minutes!

## Prerequisites

- Node.js v16+ (download from https://nodejs.org)
- MongoDB Atlas account (free tier: https://www.mongodb.com/cloud/atlas)

## Step 1: Setup Backend

```bash
cd server
npm install
```

Create `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/workflow?retryWrites=true&w=majority
NODE_ENV=development
```

⚠️ **Don't have MongoDB yet?**

- Go to https://www.mongodb.com/cloud/atlas
- Create free account
- Create a cluster
- Get connection string
- Replace YOUR_USERNAME, YOUR_PASSWORD, YOUR_CLUSTER

## Step 2: Start Backend

In `time-tracker/server` directory:

```bash
npm run dev
```

✅ You should see: `Server running on port 5000`

## Step 3: Setup Frontend (New Terminal)

```bash
cd time-tracker
npm install
```

Create `time-tracker/.env.local` (optional):

```env
VITE_API_URL=http://localhost:5000/api
```

## Step 4: Start Frontend

In `time-tracker` directory:

```bash
npm run dev
```

✅ Browser will open automatically to `http://localhost:3000`

## Testing the App

1. **Click "Start Day"** on Dashboard
2. **Work section appears** with timer
3. **Click "Start Break"** and select a reason
4. **Click "Resume Work"** to continue
5. **Click "End Day"** to save session
6. **Go to History** to see saved session
7. **Check Weekly/Monthly** for charts

## If Something Goes Wrong

### Backend won't start

```bash
# Check if port 5000 is in use
lsof -i :5000

# Or try changing PORT in server/.env to 5001
```

### Frontend won't start

```bash
# Check if port 3000 is in use
lsof -i :3000

# Clear node_modules and reinstall
rm -rf node_modules
npm install
npm run dev
```

### MongoDB connection fails

- Check connection string in `server/.env`
- Visit MongoDB Atlas console
- Go to Network Access → Add IP Address (use 0.0.0.0/0 for development)
- Try connection string again

### Apps won't connect

- Verify backend is running (you should see logs in Terminal 2)
- Check browser console: F12 → Console
- Look for network errors when clicking buttons

## Next Steps

1. **Read Full README.md** - More detailed setup and features
2. **Check server/README.md** - Backend documentation
3. **Try all features** - History, Weekly, Monthly, Settings
4. **Customize targets** - Adjust work/break goals in Settings

## Common Commands

```bash
# Frontend
npm run dev          # Start dev server with hot reload
npm run build        # Build for production
npm run preview      # Preview production build

# Backend
cd server
npm run dev          # Start with auto-reload (nodemon)
npm start            # Start production server
npm install          # Install dependencies
```

## Keyboard Shortcuts

- `Ctrl+C` - Stop current server
- `F12` - Open browser developer tools
- `Cmd+Shift+M` (Mac) or `F12` (Windows) - Open DevTools

---

🎉 **You're all set!** Enjoy tracking your work hours!
