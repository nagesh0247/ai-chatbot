# Production Deployment Guide

This guide details how to deploy the AI FAQ Chatbot Portal to production services: **MongoDB Atlas** (database), **Render** (backend Express server), and **Vercel** (frontend React application).

---

## 1. Database: MongoDB Atlas

1. **Create an Account**: Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and log in or register.
2. **Create a Database Cluster**:
   * Click **Create** under Database Deployments.
   * Choose the **M1 Free Shared Tier**.
   * Pick your preferred cloud provider (e.g., AWS) and region, then click **Create**.
3. **Configure Database Security**:
   * **Database User**: Create a user with Username/Password authentication. Note down these credentials.
   * **Network Access**: Add `0.0.0.0/0` (Allow Access from Anywhere) to the IP Access List so Render's cloud servers can connect.
4. **Get Connection String**:
   * Click **Connect** on your Database Deployment screen.
   * Select **Drivers** (Node.js).
   * Copy the connection string. It should look like this:
     ```text
     mongodb+srv://<username>:<password>@cluster0.xxxx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
     ```
   * Replace `<username>` and `<password>` with your database user credentials. Change the default database name from `/` to `/faq-chatbot`.

---

## 2. Backend: Render

1. **Prepare Your Repository**: Ensure your project code is pushed to a Git repository (GitHub, GitLab, etc.).
2. **Sign up / Log in to Render**: Visit [Render.com](https://render.com/).
3. **Create a New Web Service**:
   * Click **New +** and select **Web Service**.
   * Connect your Git repository.
4. **Configure Service Parameters**:
   * **Name**: `faq-chatbot-backend`
   * **Root Directory**: `backend` (very important: set this so Render knows the service is in the backend subdirectory)
   * **Environment**: `Node`
   * **Build Command**: `npm install`
   * **Start Command**: `npm start`
5. **Add Environment Variables**:
   Click on the **Environment** tab and add the following keys:
   * `NODE_ENV`: `production`
   * `PORT`: `10000` (Render binds automatically, but configuring it is safe)
   * `MONGODB_URI`: *Your MongoDB Atlas connection string (from step 1)*
   * `GEMINI_API_KEY`: `AIzaSyDVK7im9iGXoJ2hbVqu9QjzV1qU-3DgtlA`
6. **Deploy**: Click **Create Web Service**. Wait for the logs to say `Server is running...`.
7. **Copy Backend URL**: Render will give you a public URL (e.g., `https://faq-chatbot-backend.onrender.com`). Copy this for your frontend deployment.

---

## 3. Frontend: Vercel

1. **Sign up / Log in to Vercel**: Visit [Vercel.com](https://vercel.com/).
2. **Create a New Project**:
   * Click **Add New** -> **Project**.
   * Import the same Git repository.
3. **Configure Vercel Settings**:
   * **Project Name**: `faq-chatbot-portal`
   * **Framework Preset**: `Vite`
   * **Root Directory**: `frontend` (crucial: configure this so Vercel builds the React frontend subdirectory)
   * **Build and Development Settings**: Keep defaults (Vercel automatically detects `npm run build` and outputs to `dist`).
4. **Configure Environment Variables**:
   Add the API endpoint mapping variable:
   * **Key**: `VITE_API_URL`
   * **Value**: `https://faq-chatbot-backend.onrender.com/api` *(replace with your actual Render URL backend path)*
5. **Deploy**: Click **Deploy**. Vercel will build and launch your application.
6. **Access App**: Once compilation finishes, click on the preview image or click the domain name to view the live dashboard!
