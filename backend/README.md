# Zaala Society Backend API

A Node.js/Express backend API for the Zaala Society website with MongoDB database.

## Features

- RESTful API endpoints
- MongoDB database with Mongoose ODM
- Input validation with express-validator
- File upload support with Multer
- CORS enabled for frontend integration
- Security middleware (Helmet, Rate limiting)
- Error handling middleware

## API Endpoints

### Contact Form
- `POST /api/contact-us` - Submit contact form

### Projects
- `GET /api/project` - Get all projects
- `GET /api/project/:id` - Get single project

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:id` - Get single service

### Team Members
- `GET /api/team-members` - Get all team members
- `GET /api/team-members/:id` - Get single team member

### AI Models
- `GET /api/ai_models` - Get all AI models
- `GET /api/ai_models/:id` - Get single AI model

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:
```
NODE_ENV=development
PORT=8000
MONGODB_URI=mongodb://localhost:27017/zaala_society
FRONTEND_URL=http://localhost:3002
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
```

3. Create uploads directory:
```bash
mkdir uploads
```

## Running the Application

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

## Database Models

- **ContactForm**: Contact form submissions
- **TeamMember**: Team member information with social links
- **Project**: Project details with categories
- **Service**: Service offerings with technologies
- **AIModel**: AI model information
- **Category**: Project categories
- **Technology**: Service technologies

## File Structure

```
backend/
├── config/
│   └── database.js
├── middleware/
│   └── upload.js
├── models/
│   ├── ContactForm.js
│   ├── TeamMember.js
│   ├── Project.js
│   ├── Service.js
│   └── AIModel.js
├── routes/
│   ├── contact.js
│   ├── projects.js
│   ├── services.js
│   ├── team.js
│   └── aiModels.js
├── uploads/
├── package.json
├── server.js
└── README.md
``` 