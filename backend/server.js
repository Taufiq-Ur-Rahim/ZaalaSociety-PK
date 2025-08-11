const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3002;

// Import routes
const contactRoutes = require('./routes/contact');
const projectRoutes = require('./routes/projects');
const serviceRoutes = require('./routes/services');
const teamRoutes = require('./routes/team');
const aiModelRoutes = require('./routes/aiModels');

// Middleware
app.use(helmet());
app.use(compression());
app.use(morgan('combined'));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// CORS configuration
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static files
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/api/contact-us', contactRoutes);
app.use('/api/project', projectRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/team-members', teamRoutes);
app.use('/api/ai_models', aiModelRoutes);

// API Root
app.get('/api', (req, res) => {
  const baseUrl = `${req.protocol}://${req.get('host')}`;
  res.json({
    message: "Welcome to the Zaal API 👋",
    docs: {
      "Swagger UI": `${baseUrl}/api-docs`,
    },
    endpoints: {
      "Contact Us": `${baseUrl}/api/contact-us`,
      "Projects": [
        `${baseUrl}/api/project`,
        `${baseUrl}/api/project/:id`
      ],
      "AI Models": `${baseUrl}/api/ai_models`,
      "Services": [
        `${baseUrl}/api/services`,
        `${baseUrl}/api/services/:id`
      ],
      "Team Members": [
        `${baseUrl}/api/team-members`,
        `${baseUrl}/api/team-members/:id`
      ]
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/zaalasociety', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('Connected to MongoDB');
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
})
.catch((err) => {
  console.error('MongoDB connection error:', err);
  process.exit(1);
});

module.exports = app; 