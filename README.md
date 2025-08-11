# Zaala Society - MERN Stack Project

A modern web application built with React frontend and Node.js/Express backend using MongoDB.

## 🚀 Features

- **Modern Tech Stack**: React + Node.js + Express + MongoDB
- **Responsive Design**: Mobile-first approach with modern UI/UX
- **Team Management**: Display team members with profiles and social links
- **Project Portfolio**: Showcase projects with detailed information
- **Services**: List of services offered with technology stack
- **Contact Form**: Functional contact form with backend integration
- **AI Models**: AI model showcase and management
- **Clean Architecture**: Simplified and organized codebase

## 📁 Project Structure

```
zaalasociety-main1/
├── frontend/                 # React frontend application
│   ├── public/
│   │   └── assets/
│   │       └── img/         # Optimized images (only used ones)
│   │           ├── team/    # Team member images
│   │           ├── project/ # Project images
│   │           ├── service/ # Service images
│   │           ├── bg/      # Background images
│   │           ├── shape/   # UI shape elements
│   │           ├── slider/  # Slider images
│   │           └── resource/ # Logo and resources
│   ├── src/
│   │   ├── Pages/          # Main page components
│   │   ├── Utils/          # Utility functions and store
│   │   └── Errors/         # Error handling components
│   └── package.json
├── backend/                 # Node.js/Express backend
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   ├── config/             # Configuration files
│   ├── uploads/            # File uploads
│   ├── seedData.js         # Database seeding script
│   └── server.js           # Main server file
└── README.md
```

## 🛠️ Technologies Used

### Frontend
- React 18
- React Router
- Axios for API calls
- Modern CSS with responsive design

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- Multer for file uploads
- CORS for cross-origin requests

## 📊 Sample Data

The project includes sample data for:

### Team Members (4)
- John Smith - CEO & Founder
- Sarah Johnson - CTO
- Michael Chen - Lead Developer
- Emily Davis - UX/UI Designer

### Projects (4)
- E-commerce Platform
- AI-Powered Health App
- Investment Portfolio Tracker
- Learning Management System

### Services (4)
- Web Development
- Mobile Development
- AI Solutions
- Cloud Services

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
PORT=3002
MONGODB_URI=mongodb://localhost:27017/zaalasociety
```

Seed the database with sample data:
```bash
node seedData.js
```

Start the backend server:
```bash
npm start
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3002

## 📝 API Endpoints

### Team Members
- `GET /api/team` - Get all team members
- `POST /api/team` - Create new team member
- `GET /api/team/:id` - Get specific team member
- `PUT /api/team/:id` - Update team member
- `DELETE /api/team/:id` - Delete team member

### Projects
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create new project
- `GET /api/projects/:id` - Get specific project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Services
- `GET /api/services` - Get all services
- `POST /api/services` - Create new service
- `GET /api/services/:id` - Get specific service
- `PUT /api/services/:id` - Update service
- `DELETE /api/services/:id` - Delete service

### Contact
- `POST /api/contact` - Submit contact form

## 🎨 Features

- **Responsive Design**: Works on all devices
- **Modern UI**: Clean and professional design
- **Fast Loading**: Optimized images and code
- **SEO Friendly**: Proper meta tags and structure
- **Accessible**: WCAG compliant components
- **Cross-browser**: Works on all modern browsers

## 🔧 Customization

### Adding New Team Members
1. Add image to `frontend/public/assets/img/team/`
2. Use the API or update the seed data
3. Images should be named `team-1.jpg`, `team-2.jpg`, etc.

### Adding New Projects
1. Add images to `frontend/public/assets/img/project/`
2. Use the API or update the seed data
3. Include logo and 3 project images per project

### Adding New Services
1. Use the API or update the seed data
2. Choose from available icon names in the Service model

## 📱 Pages

- **Home**: Landing page with hero section and overview
- **About**: Company information and team members
- **Services**: List of services offered
- **Projects**: Portfolio of completed projects
- **Contact**: Contact form and information
- **AI Models**: AI model showcase

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions, please contact the development team. 