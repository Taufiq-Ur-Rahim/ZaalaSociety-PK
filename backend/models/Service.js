const mongoose = require('mongoose');

const technologySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Technology name is required'],
    unique: true,
    maxlength: [100, 'Technology name cannot exceed 100 characters']
  }
}, {
  timestamps: true
});

const serviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Service name is required'],
    maxlength: [200, 'Service name cannot exceed 200 characters']
  },
  title: {
    type: String,
    required: [true, 'Service title is required'],
    maxlength: [300, 'Service title cannot exceed 300 characters']
  },
  description: {
    type: String,
    required: [true, 'Service description is required']
  },
  technologies: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Technology'
  }],
  image: {
    type: String,
    required: [true, 'Service image is required'],
    enum: [
      'icon-right-quotes-symbol', 'icon-share', 'icon-add', 'icon-plus', 'icon-pdf',
      'icon-file', 'icon-file-1', 'icon-location', 'icon-loupe', 'icon-down-arrow',
      'icon-global', 'icon-caret-down', 'icon-user', 'icon-bag', 'icon-chevron-2',
      'icon-chevron', 'icon-right-arrow', 'icon-play-button-arrowhead', 'icon-tick',
      'icon-left-arrow-2', 'icon-right-arrow-2', 'icon-download', 'icon-left-quote',
      'icon-star', 'icon-star-1', 'icon-setting', 'icon-time', 'icon-left-arrow-3',
      'icon-right-arrow-3', 'icon-facebook', 'icon-twitter', 'icon-instagram',
      'icon-youtube', 'icon-plus-1', 'icon-remove', 'icon-phone', 'icon-mail',
      'icon-phone-call', 'icon-phone-call-1', 'icon-question-mark', 'icon-checklist',
      'icon-star-2', 'icon-check', 'icon-maps-and-flags', 'icon-behance', 'icon-dribbble',
      'icon-linkedin', 'icon-checklist-1', 'icon-hamburger', 'icon-menu', 'icon-menu-1',
      'icon-zoom-in', 'icon-link', 'icon-zoom-in-1', 'icon-close', 'icon-shopping-cart',
      'icon-user-1', 'icon-play-button', 'icon-star-3', 'icon-checklist-2',
      'icon-paper-plane', 'icon-call', 'icon-pin', 'icon-envelope', 'icon-user-2',
      'icon-speech-bubble', 'icon-shopping-cart-1', 'icon-menu-2', 'icon-dollar-symbol',
      'icon-open-file', 'icon-calendar', 'icon-tag', 'icon-price-tag', 'icon-reply',
      'icon-aI-forge-labs', 'icon-allow22', 'icon-analycis', 'icon-app-swift',
      'icon-app-swift-devops-2', 'icon-chat', 'icon-cloud-migrate-pro',
      'icon-code-genius-hub', 'icon-data-guard-sentinel', 'icon-data-guard-sentinel-2',
      'icon-happy-clients', 'icon-long-right-arrow', 'icon-net-connect-plus',
      'icon-power', 'icon-project-done', 'icon-quote11', 'icon-quote22',
      'icon-quote-top', 'icon-sparkle', 'icon-team-member', 'icon-web-weave-solutions',
      'icon-winning-award'
    ]
  }
}, {
  timestamps: true
});

const Technology = mongoose.model('Technology', technologySchema);
const Service = mongoose.model('Service', serviceSchema);

module.exports = { Technology, Service }; 