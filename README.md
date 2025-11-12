# SocialConnect API – Kalvium Deployment Task

## 🌐 Overview
A simple backend API to create and retrieve social media posts.

---

## 🚀 Run Locally
```bash
git clone https://github.com/nagarishitaupputuri2007/socialconnect-api.git
cd socialconnect-api
npm install
npm start
```
Open http://localhost:3000 in your browser.

---

## 📚 API Endpoints

### 1️⃣ Create Post (POST)
`POST /api/posts`
```json
{
  "content": "Excited to deploy my new project!",
  "author": "Naga Rishita Upputuri",
  "tags": ["Kalvium", "NodeJS"]
}
```

### 2️⃣ Get All Posts (GET)
`GET /api/posts`

---

## 🧪 Testing
Use Postman or browser to test endpoints.

---

## 🧱 Technologies
- Node.js
- Express.js
- Render (Deployment)
- JSON file storage

---

## ⚙️ Common Challenges
- Handling CORS errors between frontend and backend.
- Managing JSON read/write operations safely.
- Deployment delays on free Render services.
