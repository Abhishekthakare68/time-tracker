# ✅ Getting Started Checklist

Follow these steps in order to get WorkFlow running.

## Pre-Flight Checklist

- [ ] Node.js installed? (Check: `node --version`)
- [ ] npm installed? (Check: `npm --version`)
- [ ] Git installed? (Check: `git --version`)
- [ ] MongoDB Atlas account created? (Free: https://www.mongodb.com/cloud/atlas)

## Step 1: Backend Configuration

```bash
# Navigate to project root first
cd /path/to/time-tracker
```

- [ ] Go to server directory: `cd server`
- [ ] Copy example env: `cp .env.example .env`
- [ ] Edit server/.env file:
    - [ ] Add MongoDB URI (get from MongoDB Atlas)
    - [ ] Verify PORT=5000
    - [ ] Set NODE_ENV=development
- [ ] Save and close .env file

## Step 2: Backend Dependencies

- [ ] Run: `npm install`
- [ ] Wait for installation to complete (should take 2-3 minutes)
- [ ] Verify success: Look for "packages" message with no errors

## Step 3: Frontend Configuration (Optional)

```bash
# Go back to project root
cd ..
```

- [ ] Copy example env: `cp .env.example .env.local`
- [ ] Edit .env.local (optional):
    - [ ] Default VITE_API_URL is http://localhost:5000/api (fine for local dev)
- [ ] Save and close file

## Step 4: Frontend Dependencies

- [ ] Run: `npm install`
- [ ] Wait for installation to complete (2-3 minutes)
- [ ] Verify success: No error messages

## Step 5: Start Backend Server

**Open Terminal #1** (Keep this open!)

```bash
# From project root
cd server
npm run dev
```

- [ ] You should see: `Server running on port 5000`
- [ ] Look for: `MongoDB connected` (if using backend)
- [ ] If error: Check your MongoDB URI in server/.env

## Step 6: Start Frontend Server

**Open Terminal #2** (Keep this open!)

```bash
# From project root (NOT in server folder!)
npm run dev
```

- [ ] Wait for build to complete
- [ ] Browser should open automatically to http://localhost:3000
- [ ] If not, open it manually

## Step 7: Test the Application

In the browser at http://localhost:3000:

- [ ] Do you see "WorkFlow" logo?
- [ ] Can you click "Start Day" button?
- [ ] Does a timer appear?
- [ ] Can you click "Start Break"?
- [ ] Can you select a break reason?
- [ ] Can you click "Resume Work"?
- [ ] Can you click "End Day"?
- [ ] Check browser console (F12) for any red errors

## Step 8: Check History

- [ ] Click "History" in navigation
- [ ] Do you see your session listed?
- [ ] Can you click "Edit" on a session?
- [ ] Can you click "Delete" on a session?

## Step 9: Check Analytics

- [ ] Click "Weekly" in navigation
- [ ] Do you see a bar chart?
- [ ] Click "Monthly" in navigation
- [ ] Do you see multiple charts?

## Step 10: Test Dark Mode

- [ ] Click moon icon in top right
- [ ] Does UI switch to light mode?
- [ ] Click again to go back to dark mode
- [ ] Refresh page - does it remember your choice?

## 🎉 Success Indicators

If ALL of these are true, you're good to go:

- [ ] ✅ Backend terminal shows "Server running on port 5000"
- [ ] ✅ Frontend opens to http://localhost:3000 automatically
- [ ] ✅ Dashboard shows with "Start Day" button
- [ ] ✅ No red errors in browser console (F12)
- [ ] ✅ Can start/stop work sessions
- [ ] ✅ Can take breaks with reasons
- [ ] ✅ Session appears in History
- [ ] ✅ Charts display in Weekly/Monthly
- [ ] ✅ Dark mode toggle works
- [ ] ✅ Data persists after refresh

## 🚨 If Something's Wrong

### "Cannot find module" error

- [ ] Run `npm install` again
- [ ] Delete node_modules: `rm -rf node_modules`
- [ ] Install again: `npm install`

### "Port 3000 already in use"

- [ ] Find process: `lsof -i :3000`
- [ ] Kill it: `kill -9 <PID>`
- [ ] Or change port in vite.config.js

### "Port 5000 already in use"

- [ ] Find process: `lsof -i :5000`
- [ ] Kill it: `kill -9 <PID>`
- [ ] Or change PORT in server/.env

### "MongoDB connection failed"

- [ ] Check MONGODB_URI in server/.env
- [ ] Visit MongoDB Atlas console
- [ ] Go to Network Access
- [ ] Add your IP address (or 0.0.0.0/0 for dev)

### "Frontend can't connect to backend"

- [ ] Check backend is running (see Terminal #1)
- [ ] Check browser console (F12 → Console)
- [ ] Look for network errors
- [ ] Try opening http://localhost:5000/health in browser

### "Nothing happens when I click buttons"

- [ ] Check browser console (F12 → Console) for red errors
- [ ] Check backend terminal for error messages
- [ ] Try refreshing the page
- [ ] Clear browser cache

## 📞 Need More Help?

1. **Quick setup issues** → See QUICKSTART.md
2. **Troubleshooting** → See README.md → Troubleshooting section
3. **Development** → See DEVELOPMENT.md
4. **Backend issues** → See server/README.md
5. **Deployment** → See DEPLOYMENT.md

## 📋 Keep These Running

While using the app:

- [ ] Terminal #1 (Backend) - Keep running, shows `npm run dev`
- [ ] Terminal #2 (Frontend) - Keep running, shows `npm run dev`
- [ ] Browser - Keep to http://localhost:3000

## 🛑 To Stop the App

In each terminal:

- Press: `Ctrl + C`
- Confirm: `y` (if asked)

## ▶️ To Restart the App

Later, just run:

```bash
# Terminal 1
cd server && npm run dev

# Terminal 2
npm run dev
```

---

## ✨ You're All Set!

You now have a fully functional WorkFlow application running locally!

**Next Steps:**

1. Use the app to track your work
2. Check DEVELOPMENT.md if you want to make changes
3. Check DEPLOYMENT.md when you're ready for production

Enjoy! 🚀
