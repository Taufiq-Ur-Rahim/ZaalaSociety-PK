const mongoose = require('mongoose');

const socialLinksSchema = new mongoose.Schema({
  github: {
    type: String,
    match: [/^https?:\/\/.+/, 'Please enter a valid URL']
  },
  linkedin: {
    type: String,
    match: [/^https?:\/\/.+/, 'Please enter a valid URL']
  },
  twitter: {
    type: String,
    match: [/^https?:\/\/.+/, 'Please enter a valid URL']
  },
  instagram: {
    type: String,
    match: [/^https?:\/\/.+/, 'Please enter a valid URL']
  }
});

const teamMemberSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  role: {
    type: String,
    required: [true, 'Role is required'],
    maxlength: [100, 'Role cannot exceed 100 characters']
  },
  bio: {
    type: String,
    required: [true, 'Bio is required']
  },
  image: {
    type: String,
    required: [true, 'Image is required']
  },
  address: {
    type: String,
    maxlength: [255, 'Address cannot exceed 255 characters']
  },
  phone: {
    type: String,
    match: [/^\+?[\d\s\-\(\)]+$/, 'Please enter a valid phone number']
  },
  email: {
    type: String,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  social_links: socialLinksSchema
}, {
  timestamps: true
});

module.exports = mongoose.model('TeamMember', teamMemberSchema); 