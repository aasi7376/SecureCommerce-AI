# 🛡️ SecureCommerce AI
### AI-Powered Fraud Detection Platform for E-Commerce

![SecureCommerce AI](https://img.shields.io/badge/SecureCommerce-AI-7c3aed?style=for-the-badge&logo=shield&logoColor=white)
![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-18-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Python](https://img.shields.io/badge/Python-3.11-3776ab?style=for-the-badge&logo=python&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-6-47a248?style=for-the-badge&logo=mongodb&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ed?style=for-the-badge&logo=docker&logoColor=white)

---

## 📋 Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Running with Docker](#running-with-docker)
- [API Documentation](#api-documentation)
- [ML Model](#ml-model)
- [Screenshots](#screenshots)
- [Contributing](#contributing)

---

## 🌟 Overview

SecureCommerce AI is a **production-grade, multi-tenant SaaS platform** that uses machine learning to detect fraudulent transactions in real-time. Built for e-commerce businesses, it provides instant alerts, deep analytics, and a beautiful dashboard to monitor and manage fraud.

> Built as a full-stack project demonstrating MERN stack, ML integration, real-time WebSockets, Docker deployment, and mobile-responsive design.

---

## ✨ Features

### 🔐 Authentication & Multi-Tenancy
- JWT-based authentication with refresh token rotation
- Multi-tenant architecture with complete data isolation
- Role-based access control (Owner / Manager / Analyst)
- Secure bcrypt password hashing

### 💳 Transaction Management
- Submit and monitor transactions in real-time
- Advanced filtering by status, date range
- Pagination for large datasets
- Instant ML fraud scoring on submission

### 🤖 AI Fraud Detection
- **3-Model Ensemble:** Logistic Regression + Random Forest + Isolation Forest
- Weighted scoring: RF(45%) + LR(35%) + IF(20%)
- Risk factor explanations for every prediction
- Automatic model training on startup

### 🔔 Real-Time Alerts
- Live Socket.io alerts on fraud detection
- Severity levels: Critical, High, Medium, Low
- Mark as read / resolve workflow
- Redis Pub/Sub for scalable real-time events

### 📊 Analytics Dashboard
- 30-day fraud trend charts
- Transaction breakdown by status (Pie chart)
- Geographic risk heatmap
- Top 10 highest-risk transactions

### 📧 Email Notifications
- Beautiful HTML fraud alert emails
- Welcome email on registration
- Configurable alert email per organization

### 🐳 Docker Deployment
- Full containerization with Docker Compose
- 5 services: MongoDB, Redis, Node.js, React, Python
- Nginx reverse proxy for production
- One-command deployment

### 📱 Mobile Responsive
- Bottom navigation on mobile devices
- Responsive grid layouts
- Glassmorphism UI with neon effects
- Custom fonts: Outfit, Syne, Space Mono

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, React Router, Recharts, Socket.io-client |
| **Backend** | Node.js, Express.js, MongoDB, Mongoose |
| **ML Service** | Python 3.11, Flask, Scikit-learn, NumPy, Pandas |
| **Database** | MongoDB 6, Redis 7 |
| **Authentication** | JWT, Bcrypt |
| **Real-time** | Socket.io, Redis Pub/Sub |
| **Email** | Nodemailer (Gmail) |
| **Deployment** | Docker, Docker Compose, Nginx |
| **Styling** | CSS3, Glassmorphism, Custom Animations |

---

## 🏗️ Architecture
```
SecureCommerce-AI/
├── client/                  # React Frontend
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── Common/      # Layout, Sidebar
│   │   │   ├── Dashboard/   # Charts, Stats
│   │   │   ├── Transactions/# Table, Filter, Modal
│   │   │   ├── Alerts/      # Alert cards
│   │   │   ├── Analytics/   # Charts
│   │   │   └── Settings/    # Org, Members
│   │   ├── context/         # Auth, Socket contexts
│   │   ├── pages/           # Login, Register, Dashboard...
│   │   ├── services/        # Axios API service
│   │   └── hooks/           # Custom hooks
│   └── Dockerfile
│
├── server/                  # Node.js Backend
│   ├── config/              # DB, Redis config
│   ├── controllers/         # Route handlers
│   ├── middleware/          # Auth, tenant, rate limit
│   ├── models/              # Mongoose schemas
│   ├── routes/              # Express routes
│   ├── services/            # Fraud, Socket, Email
│   └── Dockerfile
│
├── ml-service/              # Python ML API
│   ├── app.py               # Flask app
│   ├── requirements.txt
│   └── Dockerfile
│
└── docker-compose.yml       # Full stack orchestration
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Python 3.11+
- MongoDB (running locally)
- Redis (optional)

### 1️⃣ Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/SecureCommerce-AI.git
cd SecureCommerce-AI
```

### 2️⃣ Setup Backend
```bash
cd server
npm install
```

Create `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/securecommerce
JWT_SECRET=your_jwt_secret_key
JWT_REFRESH_SECRET=your_refresh_secret_key
JWT_EXPIRE=1d
JWT_REFRESH_EXPIRE=7d
ML_SERVICE_URL=http://localhost:8000
CLIENT_URL=http://localhost:3000
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX=100
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
```
```bash
npm run dev
```

### 3️⃣ Setup Frontend
```bash
cd client
npm install
npm start
```

### 4️⃣ Setup ML Service
```bash
cd ml-service
pip install -r requirements.txt
python app.py
```

### 5️⃣ Open in browser
```
http://localhost:3000
```

---

## 🐳 Running with Docker

Make sure Docker Desktop is running, then:
```bash
docker-compose up --build
```

This starts all 5 services automatically:

| Service | URL |
|---|---|
| React Frontend | http://localhost:3000 |
| Node.js API | http://localhost:5000 |
| Python ML Service | http://localhost:8000 |
| MongoDB | localhost:27017 |
| Redis | localhost:6379 |

---

## 📡 API Documentation

### Auth Routes
```
POST   /api/auth/register      # Register new organization
POST   /api/auth/login         # Login
POST   /api/auth/refresh-token # Refresh JWT
POST   /api/auth/logout        # Logout
GET    /api/auth/me            # Get current user
```

### Transaction Routes
```
GET    /api/transactions       # List transactions (paginated)
POST   /api/transactions       # Create & analyze transaction
GET    /api/transactions/:id   # Get single transaction
PATCH  /api/transactions/:id/status  # Update status
```

### Alert Routes
```
GET    /api/alerts             # List alerts
GET    /api/alerts/unread/count # Unread count
PATCH  /api/alerts/:id/read    # Mark as read
PATCH  /api/alerts/:id/resolve # Resolve alert
```

### Analytics Routes
```
GET    /api/analytics/summary      # KPI summary
GET    /api/analytics/fraud-trends # 30-day trends
GET    /api/analytics/risk-heatmap # Location risk
GET    /api/analytics/top-risks    # Top 10 risks
```

### ML Service Routes
```
GET    /health          # Health check
POST   /predict         # Predict fraud score
POST   /retrain         # Retrain models
GET    /model-info      # Model information
```

---

## 🤖 ML Model

The fraud detection uses a **3-model ensemble**:

| Model | Type | Weight | Purpose |
|---|---|---|---|
| Random Forest | Supervised | 45% | Pattern recognition |
| Logistic Regression | Supervised | 35% | Linear relationships |
| Isolation Forest | Unsupervised | 20% | Anomaly detection |

### Features Used
- Transaction amount & log amount
- IP address presence
- Location presence
- Device info presence
- Payment method risk score
- Amount threshold flags
- Combined risk score

### Risk Thresholds
- **≥ 0.9** → Critical
- **≥ 0.7** → High (Fraud)
- **≥ 0.4** → Medium
- **< 0.4** → Low (Safe)

---

## 👤 Default Test Credentials

Register a new account at `/register` — no default credentials needed!

Test fraud detection:
- **Safe transaction**: Amount $500, all fields filled
- **Fraud transaction**: Amount $15000, payment method Crypto, empty IP/location

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Asiya S**

Built with ❤️ using MERN Stack + Python ML + Docker

---

⭐ **Star this repo if you found it helpful!**
