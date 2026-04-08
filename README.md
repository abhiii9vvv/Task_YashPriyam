<div align="center">
  <h1>⚡ PostStream</h1>
  <p><strong>A Premium Full-Stack Post Explorer with Real-Time WebSocket Search</strong></p>
  
  [![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
  [![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
  [![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
  [![WebSocket](https://img.shields.io/badge/WebSocket-FF5722?style=for-the-badge&logo=socket.io&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API)
</div>

<br />

> Built by **Abhinav Tiwary** for the Internship Assessment | [LinkedIn](https://www.linkedin.com/in/abhinav-tiwary-791a63302/) | [GitHub](https://github.com/abhiii9vvv/Task_YashPriyam)

---

## 📸 Application Showcase

*(Add your screenshots here before submitting!)*

<div align="center">
  <img src="https://via.placeholder.com/800x450/161b27/6366f1?text=Home+Page+%28Dark+Mode%29" alt="Home Page Dark" width="49%" />
  <img src="https://via.placeholder.com/800x450/f8fafc/4f46e5?text=Home+Page+%28Light+Mode%29" alt="Home Page Light" width="49%" />
</div>
<br />
<div align="center">
  <img src="https://via.placeholder.com/800x450/161b27/6366f1?text=Real-time+WebSocket+Search" alt="Real-time Search" width="49%" />
  <img src="https://via.placeholder.com/800x450/161b27/6366f1?text=List+View+Layout" alt="List View" width="49%" />
</div>

---

## 🚀 Live Demo

| Service | URL |
|---------|-----|
| **Frontend** | _[Add your Vercel URL here]_ |
| **Backend API** | _[Add your Render URL here]_ |

---

## 📋 Features

- **Data Orchestration:** Fetch & store 100 posts from JSONPlaceholder into MongoDB with one click.
- **WebSocket Search:** Real-time search by title or body using WebSocket (debounced, 300ms) with seamless REST fallback.
- **Auto-Reconnecting Client:** WebSocket singleton with exponential backoff and live connection indicator.
- **Premium UI/UX:**
  - Modern, responsive Dark/Light mode design system built with CSS variables.
  - Grid & List view layouts.
  - Shimmer loading skeletons.
  - Global Keyboard Shortcut: `Ctrl+K` for instant search focus.
  - Custom SVG Favicon and ascii-art console branding.
- **Paginated REST API:** Robust backend handling for post data.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite |
| Backend | Node.js, Express 4 |
| Database | MongoDB Atlas (Mongoose) |
| Real-time | WebSocket (`ws` library) |
| Deployment | Vercel (frontend) + Render (backend) |

---

## 📁 Project Structure

```
Task-YashPriyam/
├── frontend/                  # React + Vite application
│   ├── src/
│   │   ├── components/
│   │   │   ├── PostCard.jsx   # Individual post card (with Copy text)
│   │   │   ├── PostList.jsx   # Grid & List layouts
│   │   │   ├── SearchBar.jsx  # Search input + WS status + Cmd+K shortcut
│   │   │   └── PostSkeleton.jsx # Shimmer loading animation
│   │   ├── hooks/
│   │   │   └── useWebSocket.js  # WS state + debounced search
│   │   ├── services/
│   │   │   ├── api.js          # REST API client
│   │   │   └── websocket.js    # WS singleton with auto-reconnect
│   │   ├── App.jsx             # App layout & Theme/View modes
│   │   └── App.css             # Light/Dark Design system
│   ├── .env.example
│   └── index.html
│
├── backend/                   # Express + WebSocket server
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js          # MongoDB connection
│   │   ├── models/
│   │   │   └── Post.js        # Mongoose schema
│   │   ├── routes/
│   │   │   └── posts.js       # REST endpoints
│   │   ├── services/
│   │   │   └── postService.js # Business logic
│   │   ├── websocket/
│   │   │   └── searchHandler.js # WS message handling
│   │   ├── app.js             # Express app factory
│   │   └── server.js          # HTTP + WS server entry
│   ├── .env.example
│   └── vercel.json
│
└── README.md
```

---

## 🔧 Local Development Setup

### Prerequisites

- Node.js v18+
- A [MongoDB Atlas](https://www.mongodb.com/atlas) free-tier account
- Git

---

### 1. Clone the repository

```bash
git clone https://github.com/abhiii9vvv/Task_YashPriyam.git
cd Task_YashPriyam
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file (copy from example):

```bash
cp .env.example .env
```

Fill in your values:

```env
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster0.xxxxx.mongodb.net/postsdb?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

Start the dev server:

```bash
npm run dev
```

The server will start on `http://localhost:5000` with WebSocket on `ws://localhost:5000`.

---

### 3. Frontend Setup

```bash
cd ../frontend
```

Create a `.env` file:

```bash
cp .env.example .env
```

Fill in:

```env
VITE_API_URL=http://localhost:5000
VITE_WS_URL=ws://localhost:5000
```

Install and start:

```bash
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`.

---

### 4. Load posts

Open the app in your browser and click **"↓ Load Posts"** to trigger:
1. Backend calls JSONPlaceholder and upserts 100 posts into MongoDB
2. Frontend reloads and displays all posts
3. WebSocket search becomes active

---

## 🌐 API Documentation

### Base URL
```
http://localhost:5000  (local)
https://your-backend.onrender.com  (production)
```

### REST Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Server health check |
| `POST` | `/api/posts/fetch` | Fetch posts from JSONPlaceholder & save to MongoDB |
| `GET` | `/api/posts` | Get all posts (supports `?page=1&limit=20`) |
| `GET` | `/api/posts/:id` | Get a single post by its JSONPlaceholder ID |

#### Example Requests

```bash
# Health check
curl http://localhost:5000/health

# Trigger fetch from JSONPlaceholder
curl -X POST http://localhost:5000/api/posts/fetch

# Get all posts
curl http://localhost:5000/api/posts

# Get post by ID
curl http://localhost:5000/api/posts/1

# Paginated
curl "http://localhost:5000/api/posts?page=2&limit=10"
```

#### Example Response — GET /api/posts

```json
{
  "success": true,
  "data": {
    "posts": [
      {
        "postId": 1,
        "userId": 1,
        "title": "sunt aut facere repellat provident...",
        "body": "quia et suscipit...",
        "_id": "...",
        "createdAt": "...",
        "updatedAt": "..."
      }
    ],
    "total": 100,
    "page": 1,
    "limit": 100
  }
}
```

---

### WebSocket API

**Connect:** `ws://localhost:5000` (or `wss://` in production)

**Send a search query:**
```json
{ "type": "search", "query": "lorem" }
```

**Receive results:**
```json
{
  "type": "searchResults",
  "query": "lorem",
  "data": [...posts],
  "count": 12
}
```

**Server → Client on connect:**
```json
{ "type": "connected", "message": "WebSocket ready" }
```

---

## 🚀 Deployment

### ⚠️ Note on WebSocket + Vercel
Vercel uses serverless functions which **do not support persistent WebSocket connections**. The backend (with WebSocket) is deployed to **Render** (free tier).

---

### Step 1 — MongoDB Atlas

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a database user with a secure password
3. Whitelist all IPs: `0.0.0.0/0`
4. Copy the connection string

---

### Step 2 — Deploy Backend to Render

1. Go to [render.com](https://render.com) → New → **Web Service**
2. Connect your GitHub repo
3. Set **Root Directory** to `backend`
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables:
   ```
   MONGODB_URI=<your Atlas connection string>
   PORT=10000
   NODE_ENV=production
   CORS_ORIGIN=https://your-frontend.vercel.app
   ```
7. Note your Render URL (e.g. `https://poststream-api.onrender.com`)

---

### Step 3 — Deploy Frontend to Vercel

1. Go to [vercel.com](https://vercel.com) → New Project
2. Import your GitHub repo
3. Set **Root Directory** to `frontend`
4. Add environment variables:
   ```
   VITE_API_URL=https://poststream-api.onrender.com
   VITE_WS_URL=wss://poststream-api.onrender.com
   ```
5. Deploy ✅

---

## 👨‍💻 Author

**Abhinav Tiwary**
- GitHub: [@abhiii9vvv](https://github.com/abhiii9vvv)
- LinkedIn: [in/abhinav-tiwary-791a63302](https://www.linkedin.com/in/abhinav-tiwary-791a63302/)

---

## 📄 License

MIT
