# Deployment Guide

This guide will walk you through deploying the **Price Tracker** application.
We will use:
- **Vercel** for the Frontend (React)
- **Render** for the Backend (Node.js/Express)

## Prerequisites
- GitHub account
- Source code pushed to a GitHub repository

## Part 1: Backend Deployment (Render)

1. **Sign Up/Login**: Go to [render.com](https://render.com) and log in with GitHub.
2. **New Web Service**:
   - Click **New +** and select **Web Service**.
   - Connect your GitHub repository.
3. **Configure Service**:
   - **Name**: `price-tracker-server` (or similar)
   - **Region**: Closest to you (e.g., Singapore, Frankfurt)
   - **Branch**: `main` (or your working branch)
   - **Root Directory**: `server` (Important!)
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node index.js`
   - **Plan Type**: Free
4. **Environment Variables**:
   - Render sets `PORT` automatically. No extra vars needed unless you add DBs later.
5. **Deploy**: Click **Create Web Service**. Wait for the "Live" status.
6. **Copy URL**: Copy your backend URL (e.g., `https://price-tracker-server.onrender.com`). You need this for the Frontend.

## Part 2: Frontend Deployment (Vercel)

1. **Sign Up/Login**: Go to [vercel.com](https://vercel.com) and log in with GitHub.
2. **Add New Project**:
   - Click **Add New...** -> **Project**.
   - Import your GitHub repository.
3. **Configure Project**:
   - **Framework Preset**: Vite (should be auto-detected)
   - **Root Directory**: `./` (Default is fine)
4. **Environment Variables**:
   - Click **Environment Variables**.
   - Add: `VITE_API_URL`
   - Value: Your **Render Backend URL** (from Part 1) + `/api` (e.g., `https://price-tracker-server.onrender.com/api`)
5. **Deploy**: Click **Deploy**.
6. **Verify**: Open the deployed Vercel link.

## Troubleshooting

- **CORS Issues**: If the frontend can't talk to the backend, ensure your backend `cors` configuration allows the Vercel domain. modifying `server/index.js` to `app.use(cors({ origin: 'YOUR_VERCEL_URL' }));` is safer for production.
- **Microservice Sleep**: The free tier on Render spins down after inactivity. The first request might take 30-50s to wake up.
