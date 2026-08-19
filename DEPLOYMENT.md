# 🚀 Deployment Guide

## Quick Deployment (Option A - Demo/Portfolio)

This guide will help you deploy SecureRx to the cloud for hackathons, portfolios, and demos.

---

## Prerequisites

Before you begin, create free accounts on:
1. [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) - Database
2. [Vercel](https://vercel.com/) - Frontend hosting
3. [Render](https://render.com/) or [Railway](https://railway.app/) - Backend hosting

---

## Step 1: Setup MongoDB Atlas (Free Tier)

### 1.1 Create Database
1. Login to MongoDB Atlas
2. Create a new **FREE** cluster (M0)
3. Wait 3-5 minutes for cluster to deploy

### 1.2 Configure Network Access
1. Go to **Network Access**
2. Click **Add IP Address**
3. Select **Allow Access from Anywhere** (`0.0.0.0/0`)

### 1.3 Create Database User
1 Go to **Database Access**
2. Click **Add New Database User**
3. Create username (e.g., `securerx-user`)
4. Generate strong password (save it!)

### 1.4 Get Connection String
1. Click **Connect** on your cluster
2. Choose **Connect your application**
3. Copy the connection string
4. Replace `<password>` with your database password
5. Replace `<database>` with `secureRx`

**Example:**
```
mongodb+srv://securerx-user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/secureRx?retryWrites=true&w=majority
```

---

## Step 2: Deploy Backend to Render

### 2.1 Prepare Backend
1. Open `backend/package.json`
2. Add start script if not present:
```json
{
  "scripts": {
    "start": "node index.js"
  }
}
```

### 2.2 Deploy on Render
1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **New +** → **Web Service**
3. Connect your GitHub repository
4. Configure:
   - **Name**: `securerx-backend`
   - **Region**: Choose closest to you
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

### 2.3 Add Environment Variables
In Render dashboard, add:
```
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_key_here
PORT=5050
```

### 2.4 Deploy
- Click **Create Web Service**
- Wait 3-5 minutes for deployment
- Note your backend URL: `https://securerx-backend.onrender.com`

---

## Step 3: Deploy Frontend to Vercel

### 3.1 Update API URLs
1. Open `web/vite-project/src/App.jsx`
2. Replace all `http://localhost:5050` with your Render backend URL
3. Replace all `http://localhost:3000` with your auth service URL (or keep using Render backend for now)

**Find & Replace:**
```javascript
// Old
http://localhost:5050

// New
https://securerx-backend.onrender.com
```

### 3.2 Deploy on Vercel
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **Add New** → **Project**
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `web/vite-project`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### 3.3 Deploy
- Click **Deploy**
- Wait 2-3 minutes
- Get your live URL: `https://securerx-XXXXX.vercel.app`

---

## Step 4: Test Your Deployment

### 4.1 Access Your Live App
1. Open your Vercel URL: `https://securerx-XXXXX.vercel.app`
2. Click **"🎭 Try Demo"**
3. Login as Doctor/Patient/Pharmacist
4. Test all features

### 4.2 Verify Backend
```bash
# Test backend health
curl https://securerx-backend.onrender.com/auth/login \
  -X POST \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test"}'
```

---

## 🎉 You're Live!

Your hackathon-ready application is now deployed:

- **Frontend**: `https://securerx-XXXXX.vercel.app`
- **Backend**: `https://securerx-backend.onrender.com`
- **Database**: MongoDB Atlas (Cloud)

---

## 📝 Update Your README

Add deployment URLs to `README.md`:

```markdown
## 🌐 Live Demo

- **Application**: https://securerx-XXXXX.vercel.app
- **API**: https://securerx-backend.onrender.com
```

---

## ⚠️ Important Notes

### Free Tier Limitations
- **Render**: Backend sleeps after 15 min of inactivity (cold start: 30-60s)
- **MongoDB Atlas**: 512 MB storage limit
- **Vercel**: Unlimited deployments, but limited bandwidth

### For Hackathon Presentations
- Wake up your backend 2 minutes before demo
- Open `https://securerx-backend.onrender.com` in a browser tab
- Keep demo data ready (use Demo Mode)

### Security (Production)
Before real users:
- [ ] Change JWT_SECRET to random 64-character string
- [ ] Enable CORS only for your frontend domain
- [ ] Add rate limiting
- [ ] Enable HTTPS (automatic on Vercel/Render)

---

## 🆘 Troubleshooting

### Backend Not Connecting
- Check MongoDB Atlas IP whitelist includes `0.0.0.0/0`
- Verify MONGO_URI environment variable in Render
- Check Render logs for errors

### Frontend API Errors
- Ensure you replaced ALL `localhost` URLs
- Verify backend is awake (visit URL directly)
- Check browser console for CORS errors

### Build Failures
- Ensure `package.json` has correct scripts
- Check build logs in Vercel/Render dashboard
- Verify Node version compatibility

---

## 🚀 Next: Share Your Work!

1. **Tweet**: "Just deployed my blockchain-powered e-prescription platform! 🏥⛓️"
2. **LinkedIn**: Post about your full-stack healthcare project
3. **GitHub**: Add deployment badges to README
4. **Portfolio**: Add live link and screenshots

---

**🎯 Your project is now showcase-ready for hackathons, interviews, and portfolios!**
