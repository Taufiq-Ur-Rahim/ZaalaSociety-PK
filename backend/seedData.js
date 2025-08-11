const mongoose = require('mongoose');
const TeamMember = require('./models/TeamMember');
const { Category, Project } = require('./models/Project');
const { Technology, Service } = require('./models/Service');
const AIModel = require('./models/AIModel');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/zaalasociety', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const sampleTeamMembers = [
  {
    name: "John Smith",
    role: "CEO & Founder",
    bio: "Experienced technology leader with over 15 years in software development and business strategy. Passionate about innovation and building successful teams.",
    image: "assets/img/team/team-v1-img1.jpg",
    address: "New York, NY",
    phone: "+1 (555) 123-4567",
    email: "john.smith@zaalasociety.com",
    social_links: {
      linkedin: "https://linkedin.com/in/johnsmith",
      twitter: "https://twitter.com/johnsmith",
      github: "https://github.com/johnsmith"
    }
  },
  {
    name: "Sarah Johnson",
    role: "CTO",
    bio: "Technology expert specializing in AI and machine learning. Led multiple successful projects in enterprise software development.",
    image: "assets/img/team/team-v1-img2.jpg",
    address: "San Francisco, CA",
    phone: "+1 (555) 234-5678",
    email: "sarah.johnson@zaalasociety.com",
    social_links: {
      linkedin: "https://linkedin.com/in/sarahjohnson",
      github: "https://github.com/sarahjohnson"
    }
  },
  {
    name: "Michael Chen",
    role: "Lead Developer",
    bio: "Full-stack developer with expertise in React, Node.js, and cloud technologies. Passionate about clean code and user experience.",
    image: "assets/img/team/team-v1-img3.jpg",
    address: "Austin, TX",
    phone: "+1 (555) 345-6789",
    email: "michael.chen@zaalasociety.com",
    social_links: {
      linkedin: "https://linkedin.com/in/michaelchen",
      github: "https://github.com/michaelchen",
      twitter: "https://twitter.com/michaelchen"
    }
  },
  {
    name: "Emily Davis",
    role: "UX/UI Designer",
    bio: "Creative designer with a focus on user-centered design principles. Specializes in creating intuitive and beautiful user interfaces.",
    image: "assets/img/team/team-v1-img4.jpg",
    address: "Seattle, WA",
    phone: "+1 (555) 456-7890",
    email: "emily.davis@zaalasociety.com",
    social_links: {
      linkedin: "https://linkedin.com/in/emilydavis",
      behance: "https://behance.net/emilydavis"
    }
  }
];

const sampleCategories = [
  { name: "Web Development" },
  { name: "Mobile App" },
  { name: "AI/ML" },
  { name: "E-commerce" }
];

const sampleTechnologies = [
  { name: "React" },
  { name: "Node.js" },
  { name: "Python" },
  { name: "MongoDB" },
  { name: "AWS" },
  { name: "Docker" },
  { name: "TensorFlow" },
  { name: "Flutter" }
];

const sampleServices = [
  {
    name: "Web Development",
    title: "Custom Web Applications",
    description: "We build scalable, modern web applications using the latest technologies. From simple websites to complex enterprise solutions.",
    image: "icon-web-weave-solutions"
  },
  {
    name: "Mobile Development",
    title: "Cross-Platform Mobile Apps",
    description: "Native and cross-platform mobile applications for iOS and Android. We focus on performance and user experience.",
    image: "icon-app-swift"
  },
  {
    name: "AI Solutions",
    title: "Artificial Intelligence & Machine Learning",
    description: "Custom AI solutions including chatbots, recommendation systems, and predictive analytics for your business.",
    image: "icon-aI-forge-labs"
  },
  {
    name: "Cloud Services",
    title: "Cloud Migration & DevOps",
    description: "Cloud infrastructure setup, migration services, and DevOps automation to streamline your development process.",
    image: "icon-cloud-migrate-pro"
  },
  {
    name: "Data Science",
    title: "Data Science & Analytics",
    description: "Data science and analytics services to help you extract insights from your data and make informed decisions.",
    image: "icon-analycis"
  },
  {
    name: "Cyber Security",
    title: "Cyber Security & Data Protection",
    description: "Cyber security and data protection services to help you secure your data and protect your business.",
    image: "icon-data-guard-sentinel"
  }
];

const sampleAIModels = [
  {
    name: "GPT-4 Vision",
    description: "Advanced multimodal AI model capable of understanding and generating text, images, and code. Perfect for content creation, analysis, and creative applications.",
    model_type: "Multimodal",
    version: "4.0",
    framework: "OpenAI",
    parameters: 175000000000,
    thumbnail: "assets/img/service/service-details-1.jpg",
    applications: ["Content Creation", "Code Generation", "Image Analysis", "Chatbots", "Document Processing"],
    accuracy: 95,
    latency: 2000,
    throughput: 100
  },
  {
    name: "Claude 3 Opus",
    description: "Anthropic's most powerful AI model for complex reasoning, analysis, and creative tasks. Excels at research, writing, and problem-solving.",
    model_type: "Text Generation",
    version: "3.0",
    framework: "Anthropic",
    parameters: 200000000000,
    thumbnail: "assets/img/service/service-details-2.jpg",
    applications: ["Research", "Writing", "Analysis", "Problem Solving", "Education"],
    accuracy: 92,
    latency: 1500,
    throughput: 80
  },
  {
    name: "Gemini Pro",
    description: "Google's advanced AI model for text and code generation. Optimized for reasoning, planning, and creative writing tasks.",
    model_type: "Text Generation",
    version: "1.5",
    framework: "Google",
    parameters: 150000000000,
    thumbnail: "assets/img/about/about-one__img1.jpg",
    applications: ["Text Generation", "Code Writing", "Planning", "Creative Writing", "Translation"],
    accuracy: 89,
    latency: 1200,
    throughput: 120
  },
  {
    name: "DALL-E 3",
    description: "Advanced image generation model that creates highly detailed and creative images from text descriptions. Perfect for design and marketing.",
    model_type: "Image Generation",
    version: "3.0",
    framework: "OpenAI",
    parameters: 120000000000,
    thumbnail: "assets/img/service/service-details-4.jpg",
    applications: ["Image Generation", "Design", "Marketing", "Art Creation", "Prototyping"],
    accuracy: 88,
    latency: 3000,
    throughput: 50
  },
  {
    name: "Stable Diffusion XL",
    description: "High-quality image generation model for creating stunning visuals. Open-source alternative with excellent customization options.",
    model_type: "Image Generation",
    version: "1.0",
    framework: "Stability AI",
    parameters: 2500000000,
    thumbnail: "assets/img/service/service-details-5.jpg",
    applications: ["Image Generation", "Art Creation", "Design", "Marketing", "Research"],
    accuracy: 85,
    latency: 2500,
    throughput: 60
  },
  {
    name: "Code Llama",
    description: "Specialized AI model for code generation and programming assistance. Trained on vast amounts of code data for optimal performance.",
    model_type: "Code Generation",
    version: "2.0",
    framework: "Meta",
    parameters: 70000000000,
    thumbnail: "assets/img/service/service-details-6.jpg",
    applications: ["Code Generation", "Programming", "Debugging", "Code Review", "Documentation"],
    accuracy: 91,
    latency: 1000,
    throughput: 150
  }
];

async function seedData() {
  try {
    console.log('Starting data seeding...');

    // Clear existing data
    await TeamMember.deleteMany({});
    await Category.deleteMany({});
    await Project.deleteMany({});
    await Technology.deleteMany({});
    await Service.deleteMany({});
    await AIModel.deleteMany({});

    console.log('Cleared existing data');

    // Insert categories
    const categories = await Category.insertMany(sampleCategories);
    console.log('Categories inserted');

    // Insert technologies
    const technologies = await Technology.insertMany(sampleTechnologies);
    console.log('Technologies inserted');

    // Insert team members
    const teamMembers = await TeamMember.insertMany(sampleTeamMembers);
    console.log('Team members inserted');

    // Insert AI models
    const aiModels = await AIModel.insertMany(sampleAIModels);
    console.log('AI models inserted');

    // Insert services with technologies
    const servicesWithTech = sampleServices.map((service, index) => ({
      ...service,
      technologies: [technologies[index % technologies.length]._id]
    }));
    const services = await Service.insertMany(servicesWithTech);
    console.log('Services inserted');

    // Insert projects
    const sampleProjects = [
      {
        client: "TechCorp Inc.",
        title: "E-commerce Platform",
        description: "A modern e-commerce platform built with React and Node.js. Features include user authentication, product management, payment integration, and admin dashboard.",
        logo: "assets/img/project/project-1-1.jpg",
        image1: "assets/img/project/project-1-2.jpg",
        image2: "assets/img/project/project-1-3.jpg",
        image3: "assets/img/project/project-1-4.jpg",
        category: categories[3]._id, // E-commerce
        link: "https://example-ecommerce.com",
        date_start: new Date('2023-01-15'),
        date_end: new Date('2023-06-30')
      },
      {
        client: "HealthTech Solutions",
        title: "AI-Powered Health App",
        description: "Mobile application for health monitoring with AI-powered insights. Includes symptom tracking, medication reminders, and telemedicine features.",
        logo: "assets/img/project/project-2-1.jpg",
        image1: "assets/img/project/project-2-2.jpg",
        image2: "assets/img/project/project-2-3.jpg",
        image3: "assets/img/project/project-2-4.jpg",
        category: categories[2]._id, // AI/ML
        link: "https://example-healthapp.com",
        date_start: new Date('2023-03-01'),
        date_end: new Date('2023-11-15')
      },
      {
        client: "FinTech Startup",
        title: "Investment Portfolio Tracker",
        description: "Web application for tracking investment portfolios with real-time data, analytics, and automated reporting features.",
        logo: "assets/img/project/project-1-5.jpg",
        image1: "assets/img/project/project-1-6.jpg",
        image2: "assets/img/project/project-1-7.jpg",
        image3: "assets/img/project/project-1-8.jpg",
        category: categories[0]._id, // Web Development
        link: "https://example-portfolio.com",
        date_start: new Date('2023-05-10'),
        date_end: new Date('2023-12-20')
      },
      {
        client: "EduTech Platform",
        title: "Learning Management System",
        description: "Comprehensive LMS with course creation, student management, progress tracking, and interactive learning tools.",
        logo: "assets/img/project/project-1-9.jpg",
        image1: "assets/img/project/project-1-10.jpg",
        image2: "assets/img/project/project-details-img1.jpg",
        image3: "assets/img/project/project-details-img2.jpg",
        category: categories[0]._id, // Web Development
        link: "https://example-lms.com",
        date_start: new Date('2023-07-01'),
        date_end: new Date('2024-02-28')
      }
    ];

    const projects = await Project.insertMany(sampleProjects);
    console.log('Projects inserted');

    console.log('Data seeding completed successfully!');
    console.log(`Inserted: ${teamMembers.length} team members, ${categories.length} categories, ${technologies.length} technologies, ${services.length} services, ${projects.length} projects, ${aiModels.length} AI models`);

  } catch (error) {
    console.error('Error seeding data:', error);
  } finally {
    mongoose.connection.close();
  }
}

seedData(); 