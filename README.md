# 🚀 AI-Powered Smart Recruitment Platform

A full-stack AI-driven recruitment system that automates resume screening and candidate ranking using modern web technologies and microservices architecture.

---

## 🧠 Overview

This project helps recruiters efficiently identify the best candidates by:

* Uploading resumes (PDF/TXT)
* Extracting and processing resume data
* Matching candidates against job descriptions
* Ranking candidates based on relevance score

---

## 🏗️ Architecture

### 🔹 Backend (Microservices - FastAPI)

* **Auth Service** → JWT authentication (PostgreSQL)
* **Resume Service** → Upload & parse resumes (MongoDB)
* **Job Service** → Manage job descriptions
* **AI Matching Service** → Candidate scoring (fallback logic implemented)
* **API Gateway** → Nginx routing (`localhost:8080`)

---

### 🔹 Frontend (React + Tailwind CSS)

* Modern SaaS-style dashboard UI
* Sidebar + Navbar layout
* Pages:

  * Login (JWT authentication)
  * Resume Upload
  * Recruiter Dashboard (ranked candidates)

---

## ✨ Features

* 🔐 Secure authentication using JWT
* 📄 Resume upload & parsing
* 🤖 AI-based candidate ranking (fallback scoring)
* 📊 Dashboard with candidate insights
* 🎨 Clean UI using Tailwind CSS
* ⚡ Microservices-based scalable backend

---

## 🛠️ Tech Stack

### Frontend:

* React (Create React App)
* Tailwind CSS
* React Router

### Backend:

* FastAPI
* PostgreSQL
* MongoDB
* Nginx (API Gateway)

### DevOps:

* Docker (for services)
* REST APIs

---

## 📂 Project Structure

```
ai-smart-recruitment-platform/
│
├── ai-recruitment-frontend/   # React Frontend
├── backend/                  # FastAPI Microservices
│   ├── auth-service/
│   ├── resume-service/
│   ├── job-service/
│   ├── ai-matching-service/
│   └── api-gateway/
```

---

## 🚀 Getting Started

### 🔹 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/ai-smart-recruitment-platform.git
cd ai-smart-recruitment-platform
```

---

### 🔹 2. Run Backend (Docker)

```bash
cd backend
docker-compose up --build
```

---

### 🔹 3. Run Frontend

```bash
cd ai-recruitment-frontend
npm install
npm start
```

---

## 🌐 Access the Application

* Frontend → http://localhost:3000
* API Gateway → http://localhost:8080

---

## 📸 Screenshots

*Add screenshots of your UI here (Dashboard, Upload page, etc.)*

---

## 🚧 Future Improvements

* ✅ AI model integration (resume-job semantic matching)
* 📊 Advanced analytics dashboard
* 🌙 Dark mode support
* 🔍 Candidate filtering & search
* 📈 Charts & insights visualization

---

## 🤝 Contributing

Feel free to fork this repository and contribute!

---

## 👩‍💻 Author

**Diya Khandelwal**

---

## ⭐ If you like this project

Give it a star ⭐ on GitHub!
