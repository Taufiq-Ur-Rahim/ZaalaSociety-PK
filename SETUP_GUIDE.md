# Zaala Society - Complete Setup Guide

## 🚀 Project Overview
This is a full-stack web application with:
- **Frontend**: React.js with Bootstrap and modern UI components
- **Backend**: Node.js/Express.js with MongoDB
- **Features**: Team management, Projects showcase, Services, AI Models, Contact forms

## 📋 Prerequisites
Before starting, ensure you have the following installed:
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (v5 or higher) - [Download here](https://www.mongodb.com/try/download/community)
- **Git** - [Download here](https://git-scm.com/)

## 🗄️ Database Setup

### Option 1: Local MongoDB
1. Install MongoDB Community Edition
2. Start MongoDB service:
   ```bash
   # Windows
   net start MongoDB
   
   # macOS/Linux
   sudo systemctl start mongod
   ```
3. MongoDB will run on `mongodb://localhost:27017`

### Option 2: MongoDB Atlas (Cloud)
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free account and cluster
3. Get your connection string
4. Update the `.env` file in the backend folder

## 🔧 Backend Setup

### Step 1: Navigate to Backend Directory
```bash
cd backend
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Create or update `.env` file in the backend folder:
```env
PORT=3002
MONGODB_URI=mongodb://localhost:27017/zaalasociety
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

### Step 4: Seed the Database
```bash
node seedData.js
```
This will populate the database with sample data including:
- 4 Team members
- 4 Project categories
- 8 Technologies
- 4 Services
- 4 Sample projects

### Step 5: Start the Backend Server
```bash
npm start
```
The backend will run on `http://localhost:3002`

## 🎨 Frontend Setup

### Step 1: Navigate to Frontend Directory
```bash
cd frontend
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start the Frontend Server
```bash
npm start
```
The frontend will run on `http://localhost:3000`

## 🌐 Access the Application

### Frontend URLs
- **Home**: http://localhost:3000/
- **Projects**: http://localhost:3000/projects
- **Services**: http://localhost:3000/services
- **About Us**: http://localhost:3000/about-us
- **Contact Us**: http://localhost:3000/contact-us
- **AI Models**: http://localhost:3000/ai-models

### Backend API Endpoints
- **API Root**: http://localhost:3002/api
- **Team Members**: http://localhost:3002/api/team-members
- **Projects**: http://localhost:3002/api/project
- **Services**: http://localhost:3002/api/services
- **Contact Form**: http://localhost:3002/api/contact-us
- **AI Models**: http://localhost:3002/api/ai_models

## 🔍 Troubleshooting

### Common Issues

#### 1. Port Already in Use
If you get "port already in use" error:
```bash
# Windows
netstat -ano | findstr :3000
netstat -ano | findstr :3002
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :3000
lsof -i :3002
kill -9 <PID>
```

#### 2. MongoDB Connection Issues
- Ensure MongoDB is running
- Check your connection string in `.env`
- For Atlas, make sure your IP is whitelisted

#### 3. Missing Dependencies
If you see module not found errors:
```bash
# In backend folder
npm install

# In frontend folder
npm install
```

#### 4. Images Not Loading
- All images are stored in `frontend/public/assets/img/`
- Team images: `frontend/public/assets/img/team/`
- Project images: `frontend/public/assets/img/project/`

## 📁 Project Structure

```
zaalasociety-main1/
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── .env
│   ├── package.json
│   ├── seedData.js
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── assets/
│   │       └── img/
│   ├── src/
│   │   ├── Pages/
│   │   ├── Utils/
│   │   ├── Errors/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## 🛠️ Development Commands

### Backend Development
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development
```bash
cd frontend
npm start    # Starts development server
npm build    # Builds for production
```

## 📝 API Documentation

### Team Members
- `GET /api/team-members` - Get all team members
- `GET /api/team-members/:id` - Get specific team member

### Projects
- `GET /api/project` - Get all projects
- `GET /api/project/:id` - Get specific project

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:id` - Get specific service

### Contact Form
- `POST /api/contact-us` - Submit contact form

### AI Models
- `GET /api/ai_models` - Get all AI models
- `GET /api/ai_models/:id` - Get specific AI model

## 🎯 Features Implemented

✅ **Frontend**
- Responsive design with Bootstrap
- React Router for navigation
- Toast notifications
- Contact form with validation
- Team member showcase
- Project portfolio
- Services listing
- AI Models section

✅ **Backend**
- RESTful API with Express.js
- MongoDB integration with Mongoose
- Input validation
- Error handling
- CORS configuration
- Rate limiting
- Security headers

✅ **Database**
- Team members collection
- Projects collection with categories
- Services collection with technologies
- Contact form submissions
- AI Models collection

## 🚀 Production Deployment

For production deployment:
1. Set `NODE_ENV=production` in backend `.env`
2. Update MongoDB connection string
3. Build frontend: `npm run build`
4. Serve static files from backend
5. Use PM2 or similar for process management

## 📞 Support

If you encounter any issues:
1. Check the console for error messages
2. Verify all dependencies are installed
3. Ensure MongoDB is running
4. Check port availability
5. Review the `.env` configuration

---

**Happy Coding! 🎉** 