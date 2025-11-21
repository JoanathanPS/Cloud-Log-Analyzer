# Cloud Log Analyzer

[![Node.js](https://img.shields.io/badge/Node.js-20+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-19-blue.svg)](https://react.dev/)
[![MongoDB](https://img.shields.io/badge/MongoDB-7.0-green.svg)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-ISC-blue.svg)](LICENSE)

**Repository**: [https://github.com/JoanathanPS/Cloud-Log-Analyzer](https://github.com/JoanathanPS/Cloud-Log-Analyzer)

> Enterprise-grade real-time log monitoring and error analysis platform with smart alerting, anomaly detection, and cloud-ready infrastructure.

## 📋 Overview

**Cloud Log Analyzer** is a full-stack observability platform that ingests streaming logs from multiple services, detects errors and anomalies using configurable rules, generates smart deduplicated alerts, and visualizes everything through a modern React dashboard with real-time WebSocket updates.

### What It Does

- **Real-time log ingestion** from multiple microservices (auth, billing, API gateway, etc.)
- **Intelligent error detection** using rule-based, threshold-based, and anomaly detection algorithms
- **Smart alerting** with automatic deduplication, severity escalation, and grouping
- **Live dashboard** with real-time updates, analytics charts, and interactive log viewer
- **Admin controls** for managing detection rules, services, and alert thresholds

### Cloud-Based Architecture

- **Docker containerization** - All services containerized for easy cloud deployment
- **MongoDB** - Cloud database for scalable log storage and indexing
- **Kafka** - Distributed streaming platform for high-throughput log ingestion
- **WebSocket streaming** - Real-time bidirectional communication via Socket.IO
- **Microservices-ready** - Stateless backend that scales horizontally
- **Cloud deployment ready** - Deploy to AWS, Azure, GCP with Docker Compose

## ✨ Features

- 🔄 **Real-time Processing Pipeline**: Log Source → Ingestion API → Stream Processor → Parser/Normalizer → Detection Engine → Smart Alert Engine → Cloud DB → Dashboard UI
- 🎯 **Smart Alerting**: Deduplication, severity escalation, anomaly spike detection, acknowledgement/resolution workflows
- 📊 **Interactive Dashboard**: Live stat cards, real-time log feed, severity trends, service distribution, analytics charts
- 🔍 **Advanced Filtering**: Filter logs by service, severity, date range, and full-text search
- ⚙️ **Admin Panel**: Create/edit/delete detection rules, manage services, configure thresholds
- 📈 **Analytics**: Error trends, peak periods, service reliability scores, anomaly occurrences
- 🔐 **Secure Access**: JWT-based authentication with role-based access control
- 📧 **Email Notifications**: Optional email alerts for critical issues

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | React 19, Vite, TailwindCSS 3, Recharts, React Router, Zustand, Socket.IO client |
| **Backend** | Node.js (Express 5), Mongoose, JWT, Socket.IO server, Nodemailer, Joi, Helmet |
| **Database** | MongoDB (with indexes for fast queries) |
| **Streaming** | WebSocket (Socket.IO) + Kafka (optional) |
| **Infrastructure** | Docker, Docker Compose, Nginx |

## 📁 Project Structure

```
Cloud-Log-Analyzer/
├── backend/
│   ├── src/
│   │   ├── models/          # Mongoose schemas (Log, Alert, User, Service, DetectionRule)
│   │   ├── controllers/     # API route handlers
│   │   ├── services/        # Business logic (detection, alerting, email)
│   │   ├── routes/          # Express routes
│   │   ├── middleware/      # Auth, rate limiting, error handling
│   │   ├── sockets/         # WebSocket stream handlers
│   │   ├── seed/            # Database seeding scripts
│   │   └── config/         # Database, logger configuration
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components (Dashboard, Logs, Alerts, etc.)
│   │   ├── layouts/        # Layout components
│   │   ├── contexts/       # React contexts (Auth)
│   │   ├── store/          # Zustand state management
│   │   ├── hooks/          # Custom React hooks
│   │   ├── services/       # API client, WebSocket client
│   │   └── utils/          # Utility functions
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml       # Full stack orchestration
├── run-local.bat            # Quick local startup script
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js 20+ and npm
- Docker Desktop (optional, for full stack deployment)

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/JoanathanPS/Cloud-Log-Analyzer.git
   cd Cloud-Log-Analyzer
   ```

2. **Set up environment variables**
   ```bash
   cp backend/env.example backend/.env
   cp frontend/env.example frontend/.env
   ```

3. **Install dependencies**
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

4. **Start the application**
   
   **Option A: Using the batch script (Windows)**
   ```bash
   run-local.bat
   ```
   
   **Option B: Manual start**
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm run dev
   
   # Terminal 2 - Frontend
   cd frontend
   npm run dev
   ```

5. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000
   - API Docs: http://localhost:5000/api/docs

6. **Login credentials**
   - Email: `admin@example.com`
   - Password: `Password123!`

### Docker Deployment

```bash
docker compose up --build
```

This starts:
- MongoDB on port 27017
- Kafka on port 9092
- Backend API on port 5000
- Frontend on port 5173

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/login` | Admin authentication |
| `POST` | `/api/logs` | Ingest log entry |
| `GET` | `/api/logs` | Get logs (with filters) |
| `GET` | `/api/logs/stats` | Get log statistics |
| `GET` | `/api/alerts` | Get alerts |
| `PATCH` | `/api/alerts/:id/ack` | Acknowledge alert |
| `PATCH` | `/api/alerts/:id/resolve` | Resolve alert |
| `GET/POST/PUT/DELETE` | `/api/rules` | Manage detection rules |
| `GET/POST/PUT/DELETE` | `/api/services` | Manage services |
| `WS` | `/stream/logs` | WebSocket stream for logs |
| `WS` | `/stream/alerts` | WebSocket stream for alerts |

## 🎯 Demo Features

- **Rich seed data**: 20+ realistic log entries across 6 services
- **Interactive log ingestion**: Test detection rules in real-time via UI form
- **Quick examples**: Pre-filled example logs for demonstrations
- **Auto-seeding**: Automatic data population on server startup
- **Real-time updates**: WebSocket streams show instant updates

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend linting
cd frontend
npm run lint
```

## 📸 Screenshots

<img src="https://github.com/user-attachments/assets/eed4dec2-6b19-4a42-82a5-197570b29f9b" width="600" height="330" style="object-fit:cover;" />
<img src="https://github.com/user-attachments/assets/83230c79-6725-452f-bd77-976ed5bc9384" width="600" height="330" style="object-fit:cover;" />
<img src="https://github.com/user-attachments/assets/ab483a5c-be55-4a12-b6cd-30a5236de9a1" width="600" height="330" style="object-fit:cover;" />
<img src="https://github.com/user-attachments/assets/bb56c380-2ea5-49cd-942b-e878a300519a" width="600" height="330" style="object-fit:cover;" />
<img src="https://github.com/user-attachments/assets/a2cfeed5-064e-4ad7-8ac1-290ad4d909e4" width="600" height="330" style="object-fit:cover;" />



### Key Features Showcase
- **Dashboard**: Real-time stat cards, live log feed, and severity trend charts
- **Log Viewer**: Interactive filtering and real-time log ingestion
- **Alerts Panel**: Smart deduplicated alerts with acknowledge/resolve actions
- **Analytics**: Comprehensive charts showing error trends and service reliability

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the ISC License.

## 👤 Author

**JoanathanPS**
- GitHub: [@JoanathanPS](https://github.com/JoanathanPS)
- Repository: [Cloud-Log-Analyzer](https://github.com/JoanathanPS/Cloud-Log-Analyzer)

## 🙏 Acknowledgments

- Kafka & MongoDB official documentation
- OWASP Logging Cheat Sheet
- CNCF Observability Landscape
- Recharts & TailwindCSS communities

---

⭐ If you find this project helpful, please give it a star!
