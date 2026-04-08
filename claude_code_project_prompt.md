# Full-Stack Web Application

## Project Context
I'm building a full-stack web application for an internship selection task. The goal is to create a production-ready application that demonstrates strong full-stack development skills. The evaluators are looking for clean code, proper architecture, and a deployed working application - not perfection.

**Deadline: April 10th, 2026, Friday, 5:00pm**

## Project Requirements

### Core Functionality
Build a web application that:
1. Fetches posts from JSONPlaceholder API (jsonplaceholder.typicode.com/posts) on backend startup
2. Stores the fetched posts in MongoDB
3. Displays posts on a React frontend
4. Implements real-time search using WebSocket connection
5. Provides REST APIs for data access
6. Is fully deployed and accessible via public URL

### Technical Stack (REQUIRED)
- **Frontend**: React.js (using create-react-app or Vite)
- **Backend**: Node.js + Express
- **Database**: MongoDB Atlas (free tier)
- **WebSocket**: ws or socket.io
- **External API**: JSONPlaceholder
- **Deployment**: Vercel for frontend + backend (or Railway/Render for WebSocket if needed)

### Repository Structure (REQUIRED)
```
project-root/
├── frontend/          # React application
├── backend/           # Express server
├── README.md          # Comprehensive documentation
├── .gitignore         # Exclude node_modules, .env
└── package.json       # Root package.json for scripts (optional)
```

### API Requirements

#### REST APIs (Minimum 3)
1. POST /api/posts/fetch - Fetch and save posts from JSONPlaceholder
2. GET /api/posts - Get all posts from database
3. GET /api/posts/:id - Get single post by ID
4. (Optional) DELETE /api/posts/:id - Delete a post
5. (Optional) PUT /api/posts/:id - Update a post

#### WebSocket API (Minimum 1)
- Real-time search: Client sends search query → Server responds with filtered posts

### Submission Requirements
1. Public GitHub repository URL
2. Live Vercel frontend URL
3. Comprehensive README with:
   - How to run locally
   - Environment variables needed
   - Live URL
   - Architecture overview
   - API documentation

## Implementation Instructions for Claude Code

### Phase 1: Project Setup and Backend Foundation

**Step 1.1: Initialize the monorepo structure**
- Create the root project directory with frontend/ and backend/ folders
- Set up .gitignore to exclude node_modules, .env, build folders
- Initialize git repository

**Step 1.2: Backend Setup**
```bash
# In backend/ folder
npm init -y
npm install express mongoose dotenv cors ws
npm install --save-dev nodemon
```

**Backend Requirements:**
1. Create a well-structured Express server with:
   - Proper error handling middleware
   - CORS configuration for frontend
   - Environment variable management
   - Modular routing structure

2. MongoDB Connection:
   - Use Mongoose for database interaction
   - Create a Post schema with fields: userId, id, title, body
   - Implement connection with proper error handling
   - Use MongoDB Atlas connection string from environment variables

3. REST API Endpoints:
   - POST /api/posts/fetch: Fetch from JSONPlaceholder and save to MongoDB
   - GET /api/posts: Retrieve all posts with optional pagination
   - GET /api/posts/:id: Get single post
   - Implement proper error responses and status codes
   - Add request validation

4. WebSocket Server:
   - Implement WebSocket server using 'ws' library
   - Handle client connections
   - Implement search functionality: receive search query, filter posts by title/body
   - Send filtered results back to client
   - Handle disconnections gracefully

5. File Structure:
```
backend/
├── src/
│   ├── models/
│   │   └── Post.js          # Mongoose schema
│   ├── routes/
│   │   └── posts.js         # REST routes
│   ├── services/
│   │   └── postService.js   # Business logic
│   ├── websocket/
│   │   └── searchHandler.js # WebSocket logic
│   ├── config/
│   │   └── db.js            # MongoDB connection
│   └── server.js            # Main entry point
├── .env.example
├── .gitignore
└── package.json
```

6. Environment Variables (.env):
```
MONGODB_URI=your_mongodb_atlas_connection_string
PORT=5000
NODE_ENV=development
```

### Phase 2: Frontend Development

**Step 2.1: Frontend Setup**
```bash
# In frontend/ folder
npx create-react-app . 
# OR
npm create vite@latest . -- --template react
npm install
```

**Frontend Requirements:**

1. Component Structure:
```
frontend/
├── src/
│   ├── components/
│   │   ├── PostList.jsx       # Display all posts
│   │   ├── PostCard.jsx       # Individual post display
│   │   ├── SearchBar.jsx      # Search input with WebSocket
│   │   └── LoadingSpinner.jsx # Loading states
│   ├── services/
│   │   ├── api.js             # REST API calls
│   │   └── websocket.js       # WebSocket connection
│   ├── hooks/
│   │   └── useWebSocket.js    # Custom WebSocket hook
│   ├── App.js
│   ├── App.css
│   └── index.js
├── .env.example
└── package.json
```

2. Core Features to Implement:

   **a) Post Display:**
   - Fetch posts from backend API on component mount
   - Display in a clean, responsive grid/list
   - Show loading states
   - Handle errors gracefully
   - Display: post title, body, user ID

   **b) Real-time Search:**
   - Create search input component
   - Establish WebSocket connection to backend
   - Send search query on input change (with debouncing for performance)
   - Receive filtered results via WebSocket
   - Update UI in real-time
   - Show "No results found" state
   - Handle WebSocket connection errors and reconnection

   **c) UI/UX:**
   - Responsive design (mobile-friendly)
   - Clean, modern styling (use CSS/styled-components/Tailwind)
   - Loading indicators
   - Error messages
   - Empty states

3. Environment Variables (.env):
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_WS_URL=ws://localhost:5000
```

### Phase 3: Testing and Quality Assurance

**Critical Testing Checklist:**

1. **Backend Testing:**
   - Test all REST endpoints manually (use Postman/curl)
   - Verify MongoDB data is correctly stored and retrieved
   - Test WebSocket connection and search functionality
   - Test error scenarios (DB connection failure, invalid requests)
   - Verify CORS is properly configured

2. **Frontend Testing:**
   - Test post loading and display
   - Test search functionality with various queries
   - Test edge cases: empty search, no results, special characters
   - Verify responsive design on different screen sizes
   - Test WebSocket reconnection on connection loss
   - Test error states and loading states

3. **Integration Testing:**
   - Test complete flow: fetch posts → save to DB → display on frontend
   - Test real-time search end-to-end
   - Verify all environment variables work correctly

### Phase 4: Deployment

**Step 4.1: Prepare for Deployment**

1. **Backend Deployment Preparation:**
   - Ensure all environment variables are properly configured
   - Add production-ready error handling
   - Set up proper CORS for production frontend URL
   - Create vercel.json configuration:
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "src/server.js",
         "use": "@vercel/node"
       }
     ],
     "routes": [
       {
         "src": "/(.*)",
         "dest": "src/server.js"
       }
     ]
   }
   ```

2. **Frontend Deployment Preparation:**
   - Update API URLs to production backend URL
   - Optimize build (ensure production build works)
   - Update WebSocket URL to production endpoint

3. **MongoDB Atlas Setup:**
   - Create free MongoDB Atlas cluster
   - Whitelist IP addresses (0.0.0.0/0 for Vercel)
   - Get connection string
   - Test connection

**Step 4.2: Deploy to Vercel**

1. **Deploy Backend:**
   - Connect GitHub repo to Vercel
   - Deploy backend folder
   - Add environment variables in Vercel dashboard
   - Note: If WebSocket doesn't work on Vercel, deploy WebSocket server separately on Railway/Render

2. **Deploy Frontend:**
   - Deploy frontend folder to Vercel
   - Add environment variables with production backend URL
   - Verify deployment works

**Step 4.3: WebSocket Consideration**
- Vercel serverless functions may not support persistent WebSocket connections
- If WebSocket doesn't work on Vercel:
  - Deploy backend with WebSocket to Railway or Render (free tier)
  - Keep REST APIs on Vercel or move everything to Railway/Render
  - Document this in README

### Phase 5: Documentation

**Create Comprehensive README.md:**

```markdown
# Full-Stack Posts Application

A full-stack web application that fetches posts from JSONPlaceholder API, stores them in MongoDB, and provides real-time search functionality using WebSockets.

## 🚀 Live Demo
- **Frontend**: [Your Vercel URL]
- **Backend API**: [Your Backend URL]

## 📋 Features
- Fetch and store posts from JSONPlaceholder API
- Display posts in a responsive interface
- Real-time search using WebSocket
- RESTful API for data access
- MongoDB database integration

## 🛠️ Tech Stack
- **Frontend**: React.js, WebSocket client
- **Backend**: Node.js, Express.js, WebSocket (ws)
- **Database**: MongoDB Atlas
- **Deployment**: Vercel (Frontend + Backend)

## 📁 Project Structure
[Show folder structure]

## 🔧 Local Development Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account
- Git

### Backend Setup
1. Navigate to backend folder: `cd backend`
2. Install dependencies: `npm install`
3. Create .env file with:
   ```
   MONGODB_URI=your_mongodb_connection_string
   PORT=5000
   NODE_ENV=development
   ```
4. Start server: `npm run dev`

### Frontend Setup
1. Navigate to frontend folder: `cd frontend`
2. Install dependencies: `npm install`
3. Create .env file with:
   ```
   REACT_APP_API_URL=http://localhost:5000
   REACT_APP_WS_URL=ws://localhost:5000
   ```
4. Start application: `npm start`

## 🌐 API Documentation

### REST Endpoints
- `POST /api/posts/fetch` - Fetch and save posts from JSONPlaceholder
- `GET /api/posts` - Get all posts
- `GET /api/posts/:id` - Get single post

### WebSocket
- Connect to `ws://[backend-url]`
- Send: `{ type: 'search', query: 'search term' }`
- Receive: `{ type: 'searchResults', data: [...posts] }`

## 🚀 Deployment
[Explain deployment process]

## 📝 Environment Variables
[List all required environment variables]

## 👨‍💻 Author
[Your name]

## 📄 License
MIT
```

### Phase 6: Final Pre-Submission Checklist

**Before submitting, verify:**

✅ **Code Quality:**
- [ ] Code is clean and well-commented
- [ ] No console.logs or debug code in production
- [ ] Proper error handling everywhere
- [ ] Environment variables are not committed
- [ ] .gitignore excludes node_modules, .env, build files

✅ **Functionality:**
- [ ] All REST APIs work correctly
- [ ] WebSocket search works in real-time
- [ ] Posts are correctly fetched from JSONPlaceholder
- [ ] Data persists in MongoDB
- [ ] Frontend displays posts correctly
- [ ] Search filters posts accurately

✅ **Deployment:**
- [ ] Both frontend and backend are deployed
- [ ] Live URLs work correctly
- [ ] Environment variables are set in production
- [ ] No CORS errors
- [ ] WebSocket connection works in production

✅ **Repository:**
- [ ] Repository is public on GitHub
- [ ] README is comprehensive and clear
- [ ] Folder structure is /frontend and /backend
- [ ] Commits are meaningful and organized
- [ ] No sensitive data in repository

✅ **Documentation:**
- [ ] README includes how to run locally
- [ ] README lists all environment variables
- [ ] README includes live URLs
- [ ] API documentation is clear
- [ ] Setup instructions are step-by-step

## Success Criteria

**What evaluators are looking for:**
1. **Working Application**: Deployed and functional (most important)
2. **Clean Code**: Well-organized, readable code
3. **Proper Architecture**: Good separation of concerns
4. **Complete Features**: All requirements implemented
5. **Good Documentation**: Clear README with instructions

**Remember:** 
- They're NOT looking for perfect code
- They WANT to see a deployed working application
- Submit even if you think it's not perfect
- Having working deployment > having perfect local code

## Implementation Strategy

**When working with Claude Code, provide this entire prompt and ask it to:**

1. Start by setting up the complete project structure
2. Build the backend first (database, REST APIs, WebSocket)
3. Test backend thoroughly before moving to frontend
4. Build frontend components incrementally
5. Test integration continuously
6. Deploy early and iterate
7. Document as you go

**Key Success Factors:**
- Start simple, add complexity gradually
- Test each feature before moving to next
- Deploy early to catch deployment issues
- Keep environment variables organized
- Write clear commit messages
- Document everything in README

## Timeline Recommendation

**Day 1-2: Backend**
- Project setup
- MongoDB connection
- REST APIs
- WebSocket implementation
- Local testing

**Day 3: Frontend**
- React setup
- Post display
- API integration
- Search functionality

**Day 4: Integration & Testing**
- End-to-end testing
- Bug fixes
- Code cleanup
- Performance optimization

**Day 5: Deployment & Documentation**
- MongoDB Atlas setup
- Deploy backend
- Deploy frontend
- Write comprehensive README
- Final testing
- Submit

**Buffer Time:** Leave time before deadline for unexpected issues

## Additional Tips for Claude Code

1. **Be Specific**: When asking Claude Code to implement features, be very specific about requirements
2. **Test Incrementally**: Don't build everything at once - test each component
3. **Use Git Properly**: Commit after each working feature
4. **Handle Errors**: Always ask Claude Code to add proper error handling
5. **Environment Variables**: Keep them organized and documented
6. **Deployment**: Deploy early to avoid last-minute issues

## Questions to Ask Claude Code During Development

- "Create the backend folder structure with all necessary files"
- "Implement the MongoDB Post schema with proper validation"
- "Create the REST API endpoint to fetch posts from JSONPlaceholder and save to MongoDB"
- "Implement the WebSocket server for real-time search"
- "Create the React component for displaying posts"
- "Implement the search bar with WebSocket connection and debouncing"
- "Help me configure CORS for production deployment"
- "Create a comprehensive README.md with all setup instructions"
- "Review my code for any security issues or best practice violations"

## Final Notes

- **Quality over Quantity**: Focus on making the core features work well
- **User Experience Matters**: Make the UI clean and responsive
- **Error Handling**: Handle all error cases gracefully
- **Documentation**: Good README can make the difference
- **Testing**: Test on different browsers and devices
- **Deployment**: Ensure production deployment works smoothly

**Remember: The goal is to demonstrate your full-stack development skills through a working, deployed application. Focus on completing the requirements and making it work reliably rather than adding extra features.**

Good luck! 🚀
