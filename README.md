# 🚀 AI Logistics Route Optimizer Platform

![Platform Overview](https://img.shields.io/badge/Status-Active-success)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![Python](https://img.shields.io/badge/Python-3.12-3776AB?logo=python)
![Next.js](https://img.shields.io/badge/Next.js-15+-000000?logo=next.js)
![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688?logo=fastapi)
![Machine Learning](https://img.shields.io/badge/ML-XGBoost-F37626)
![Routing Engine](https://img.shields.io/badge/Routing-Google%20OR--Tools-4285F4)

A next-generation, high-performance logistics management platform built for large-scale delivery networks (e.g., Amazon, Swiggy, Blinkit). This system utilizes **Machine Learning** for accurate ETA predictions and **Google OR-Tools** to solve complex Vehicle Routing Problems (VRP) in real-time.

---

## ✨ High-Tech Features

### 🧠 Artificial Intelligence & Machine Learning
*   **Dynamic ETA Prediction**: XGBoost models trained on historical delivery data predict the exact arrival times, factoring in distance, traffic patterns, and driver vehicle type.
*   **Delay Forecasting**: Automated classification models flag potential delays before they happen.
*   **Algorithmic Routing**: Utilizes **Google OR-Tools** and Haversine distance matrices to dynamically calculate the mathematically shortest paths for multiple vehicles simultaneously.

### 🌐 Premium Next.js Dashboard
*   **Glassmorphic Dark Mode UI**: A stunning, modern, and responsive user interface built with TailwindCSS and Framer Motion micro-animations.
*   **Live Reactive Map**: A dynamic Leaflet map that polls the backend to render real-time geographical polyline routes between warehouses and delivery destinations.
*   **Real-time Analytics**: Built-in Recharts for monitoring revenue, fuel consumption, active deliveries, and fleet performance metrics.

### ⚙️ Robust Backend Architecture
*   **FastAPI Engine**: Ultra-fast, async-ready Python backend.
*   **Secure Authentication**: JWT-based role authentication (Admin, Dispatcher, Driver).
*   **SQLAlchemy ORM**: Clean data modeling mapped to a SQLite database (ready to scale to PostgreSQL).

---

## 🏗️ Architecture Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | Next.js (App Router), React, TailwindCSS, Framer Motion | User Interface, Map Rendering, Dashboard |
| **Backend API** | FastAPI, Pydantic, Uvicorn | Routing, Data Validation, Endpoint Handlers |
| **Database** | SQLite, SQLAlchemy, Alembic | Persistent Storage, Relational Mapping |
| **AI / ML** | Scikit-learn, XGBoost, Pandas | ETA/Delay Prediction Models |
| **Optimization**| Google OR-Tools | VRP Solving, Multi-stop routing |

---

## 📂 Project Structure

```text
ai-logistics-platform/
│
├── backend/                  # FastAPI & Machine Learning Engine
│   ├── app/
│   │   ├── api/              # API Route Controllers (Orders, Routing, ML)
│   │   ├── core/             # Security, Configs (JWT Auth)
│   │   ├── db/               # SQLAlchemy Session & Init
│   │   ├── models/           # DB Models (User, Driver, Order, Warehouse)
│   │   ├── schemas/          # Pydantic Validation Schemas
│   │   └── services/         # RoutingService (OR-Tools implementation)
│   ├── ml/
│   │   ├── data/             # CSV Datasets for training
│   │   └── models/           # Pickled XGBoost models (.joblib)
│   ├── seed.py               # Database initialization script
│   └── train_models.py       # ML Pipeline training script
│
├── frontend/                 # Next.js UI Application
│   ├── src/
│   │   ├── app/              # Next.js Pages (Dashboard, Map, Orders, Drivers)
│   │   ├── components/       # Reusable UI (Sidebar, Topbar, MetricCards)
│   │   ├── lib/              # Axios API Client & Utils
│   └── tailwind.config.ts    # Custom Dark Mode & Glassmorphism themes
```

---

## 🚀 Quick Start Guide

Follow these steps to run the platform locally on your machine.

### 1. Start the Backend API
The backend requires Python and a virtual environment.

```bash
# Navigate to the backend directory
cd ai-logistics-platform/backend

# Activate the virtual environment
source venv/bin/activate

# (Optional) Seed the database if it's your first time
python seed.py

# Start the FastAPI server with live-reload
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```
*API Documentation available at: `http://localhost:8000/docs`*

### 2. Start the Frontend Application
Open a **new terminal window** and navigate to the frontend directory.

```bash
# Navigate to the frontend directory
cd ai-logistics-platform/frontend

# Install dependencies (if not already done)
npm install

# Start the Next.js development server
npm run dev
```
*Access the beautiful Dashboard at: `http://localhost:3000`*

---

## 🗺️ How to Use the Platform

1. **View Analytics**: Open the Dashboard (`/`) to see top-level metrics, revenue charts, and active delivery counts.
2. **Track Fleet**: Navigate to the **Live Map** (`/map`) to see the geographical location of your warehouses and drivers.
3. **Optimize Routes**: Navigate to **Orders** (`/orders`). You will see a list of pending orders. Click the **"Optimize Routes (OR-Tools)"** button. 
4. **Watch the AI Work**: The system will instantly compute the shortest paths, assign drivers, calculate ETAs using ML, and update the table.
5. **View Live Updates**: Go back to the **Live Map** to see the newly generated, color-coded route lines connecting drivers to their deliveries!

---

## 🔒 Deployment (Vercel Ready)

This platform is architected specifically to be deployed on Vercel without Docker.
- **Frontend**: Deploy directly to Vercel via GitHub integration.
- **Backend**: Can be deployed as Vercel Serverless Python Functions, or hosted on a PaaS like Render/Railway.
- **Database**: Swap the local SQLite `sql_app.db` connection string in `app/db/session.py` to a managed PostgreSQL provider like Supabase, Neon, or PlanetScale.

---
*Built with ❤️ by AI for Next-Gen Logistics.*
