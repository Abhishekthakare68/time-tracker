# Deployment Guide

Complete guide to deploying WorkFlow to production.

## Overview

WorkFlow consists of three components:

1. **Frontend** (React/Vite) → Vercel, Netlify, or AWS S3
2. **Backend** (Node.js/Express) → Render, Railway, or Heroku
3. **Database** (MongoDB) → MongoDB Atlas (free tier available)

## Prerequisites

- GitHub account with code pushed
- MongoDB Atlas account (free: https://www.mongodb.com/cloud/atlas)
- Vercel account (free: https://vercel.com)
- Render account (free: https://render.com)

## Step 1: Prepare Code for Production

### 1.1 Backend Environment Variables

Create `server/.env.production`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/workflow?retryWrites=true&w=majority
NODE_ENV=production
CORS_ORIGIN=https://your-frontend-domain.com
```

### 1.2 Frontend Environment Variables

Create `.env.production`:

```env
VITE_API_URL=https://your-backend-domain.com/api
```

### 1.3 Verify Code is Committed

```bash
git add .
git commit -m "Prepare for production deployment"
git push origin main
```

## Step 2: Deploy Backend to Render

### 2.1 Create Render Account & Project

1. Go to https://render.com
2. Sign up with GitHub
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Configure service:
    - **Name**: workflow-api
    - **Environment**: Node
    - **Build Command**: `npm install`
    - **Start Command**: `npm start`
    - **Root Directory**: `server`

### 2.2 Set Environment Variables

In Render dashboard:

1. Go to Environment → Environment Variables
2. Add variables:
    ```
    PORT=5000
    MONGODB_URI=<your-mongodb-uri>
    NODE_ENV=production
    CORS_ORIGIN=https://workflow-frontend.com
    ```

### 2.3 Deploy

Click "Create Web Service" → Render deploys automatically

Your backend will be available at:

```
https://workflow-api.onrender.com
```

⚠️ Note: Free tier sleeps after 15 minutes of inactivity. Upgrade to Pro ($7/month) for always-on.

## Step 3: Deploy Frontend to Vercel

### 3.1 Create Vercel Project

1. Go to https://vercel.com
2. Click "Add New Project"
3. Import GitHub repository
4. Configure:
    - **Root Directory**: (leave empty - root is correct)
    - **Framework Preset**: Vite
    - **Build Command**: `npm run build`
    - **Output Directory**: `dist`

### 3.2 Set Environment Variables

In Project Settings → Environment Variables:

```
VITE_API_URL=https://workflow-api.onrender.com/api
```

### 3.3 Deploy

Click "Deploy" → Vercel deploys automatically

Your frontend will be available at:

```
https://workflow-frontend.vercel.app
```

(Vercel will suggest a domain; you can use a custom domain with DNS configuration)

## Step 4: Update CORS on Backend

Now that you have frontend URL, update backend CORS:

1. Go to Render dashboard
2. Select workflow-api service
3. Environment → Edit `CORS_ORIGIN`
4. Update to: `https://workflow-frontend.vercel.app`
5. Redeploy (Render auto-deploys on env change)

## Step 5: Configure MongoDB Atlas

### 5.1 Whitelist IP Addresses

1. Go to MongoDB Atlas → Network Access
2. Click "Add IP Address"
3. For production, use Render's IP:
    - Go to Render service → Overview
    - Look for "Outbound IPs" (usually multiple)
    - Add each one to MongoDB Atlas
4. Or use 0.0.0.0/0 (less secure but works for testing)

### 5.2 Verify Connection

Test backend API:

```bash
curl https://workflow-api.onrender.com/health
```

Expected response:

```json
{ "status": "ok" }
```

## Step 6: Test Production Deployment

1. Open https://workflow-frontend.vercel.app
2. Open DevTools (F12) → Console tab
3. Should see NO red errors
4. Click "Start Day" → Should work if connected to API
5. Create session → Should save to MongoDB
6. Refresh page → Data should persist

## Custom Domain Setup (Optional)

### For Frontend (Vercel)

1. Go to Vercel Project Settings → Domains
2. Add your custom domain
3. Update DNS records:
    ```
    CNAME  www  workflow-frontend.vercel.app
    A      @   76.76.21.0 (Vercel's IP)
    ```
4. Vercel will verify and activate

### For Backend (Render)

Similar process - add custom domain in Render settings

## Monitoring & Maintenance

### View Logs

**Render Logs:**

- Render dashboard → Service → Logs
- Shows all requests and errors in real-time

**Vercel Logs:**

- Vercel dashboard → Deployments → Logs
- Shows build logs

### Monitor Errors

Set up error tracking (optional):

1. Sentry (free): https://sentry.io
2. LogRocket: https://logrocket.com
3. Datadog: https://www.datadoghq.com

### Backup MongoDB

MongoDB Atlas automatically backups data. To export manually:

1. MongoDB Atlas → Cluster → Backup
2. Download backup file
3. Restore with mongorestore tool

## Updating Production Code

### Deploy Backend Update

```bash
# Make changes locally
git add .
git commit -m "Update backend"
git push origin main

# Render automatically detects and deploys
# Check Render dashboard for deployment status
```

### Deploy Frontend Update

```bash
# Make changes locally
git add .
git commit -m "Update frontend"
git push origin main

# Vercel automatically builds and deploys
# Check Vercel dashboard for deployment status
```

### Database Changes

If you modify MongoDB schema:

1. Update models/ files
2. Commit and push
3. For large-scale migrations, script them or do manually via MongoDB Compass

## Rollback Deployment

### Render Rollback

1. Render dashboard → Deployments
2. Click "Rollback" on previous successful deployment

### Vercel Rollback

1. Vercel dashboard → Deployments
2. Click previous successful deployment
3. Click "Redeploy"

## Scaling (Future)

### When Frontend Needs Scaling

- Vercel automatically handles scaling (no action needed)
- Use Vercel's Edge Functions for advanced features

### When Backend Needs Scaling

- Render Pro tier includes auto-scaling
- Or upgrade to Heroku/AWS/Railway for more options

### When Database Needs Scaling

- MongoDB Atlas: Upgrade to M10+ cluster
- Distributed across multiple regions for redundancy

## Cost Estimate (Monthly)

- **Frontend (Vercel)**: Free
- **Backend (Render)**: $7 (Pro tier, always-on)
- **Database (MongoDB Atlas)**: Free (up to 10GB)
- **Total**: ~$7/month

## Security Checklist

- [ ] HTTPS enabled (automatic on Vercel/Render)
- [ ] CORS properly configured
- [ ] MongoDB Atlas username/password strong
- [ ] IP whitelist configured in MongoDB
- [ ] Environment variables not in code
- [ ] API validation on all endpoints
- [ ] No console.log of sensitive data
- [ ] CSRF protection (if needed)
- [ ] SQL injection prevention (not applicable, using MongoDB)
- [ ] XSS prevention (React does this automatically)

## Troubleshooting Production

### Frontend shows loading forever

- Check network tab in DevTools
- Verify API URL in environment variables
- Ensure backend is running

### Backend returns 500 errors

- Check Render logs for error details
- Verify MongoDB URI is correct
- Ensure MongoDB IP whitelist includes Render IP

### Data not persisting

- Verify MongoDB connection works
- Check models/Session.js for validation errors
- Ensure MONGODB_URI has correct credentials

### CORS errors in browser

- Check backend CORS_ORIGIN setting
- Should match frontend domain exactly
- Redeploy backend after changing

## Next Steps

1. Set up GitHub Actions for automated testing
2. Add email notifications
3. Set up Sentry error tracking
4. Add analytics (Google Analytics, Mixpanel)
5. Implement user authentication (Auth0, Firebase)
6. Scale to multi-region deployment

---

**Questions?** Check individual service docs:

- Render: https://render.com/docs
- Vercel: https://vercel.com/docs
- MongoDB Atlas: https://docs.atlas.mongodb.com
