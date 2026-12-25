# 🥬 FreshTrack – AI-Powered Grocery & Food Management System

FreshTrack is a full-stack MERN application designed to help users manage groceries, track expiry dates, organize shopping lists, and reduce food waste using Generative AI.

## 🚀 Features

- 🔐 User Authentication with JWT
- 🛒 Add, Update and Delete Grocery Items
- 🔍 Search and Category-Based Filtering
- 📅 Grocery Expiry Date Tracking
- 🟢 Fresh, Expiring Soon and Expired Status
- 📊 Dashboard with Grocery Statistics
- 📝 Shopping List Management
- 🤖 AI-Powered Recipe Suggestions using Google Gemini
- 📱 Responsive UI using Tailwind CSS

## 🛠️ Tech Stack

**Frontend**
- React.js
- JavaScript
- Tailwind CSS
- Axios
- React Router DOM

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

**Generative AI**
- Google Gemini API
- @google/genai

## 📂 Project Structure

```text
FreshTrack/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── middleware/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/ay4988147-ux/FreshTrack.git
cd FreshTrack
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Start backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd FreshTrack/frontend
npm install
```

Create the frontend environment configuration required by your API service.

Start frontend:

```bash
npm run dev
```

## 🤖 AI Recipe Generator

FreshTrack uses Google Gemini AI to generate recipe suggestions based on groceries available in the user's inventory.

The AI suggests:
- Recipe Name
- Required Ingredients
- Cooking Instructions
- Preparation Time
- Difficulty Level
- Additional Ingredients

## 🔒 Security

- JWT-based authentication
- Environment variables for sensitive credentials
- `.env` files excluded from Git

## 🎯 Project Objective

The main objective of FreshTrack is to reduce food waste by helping users monitor grocery expiry dates, organize shopping, and discover recipes using available ingredients.

## 👨‍💻 Developer

**Anil Kumar Yadav**

B.Tech – Information Technology

GitHub: [ay4988147-ux](https://github.com/ay4988147-ux)

---

⭐ If you find this project useful, consider giving it a star!
