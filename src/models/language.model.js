const mongoose = require('mongoose');

const languageSchema = new mongoose.Schema({
  language_name: {
    type: String,
    required: true,
    unique: true,
  },
  language_slug: {
    type: String,
    required: true,
    unique: true,
  },
  language_image: {
    type: String,
    required: true,
  },
  language_description: {
    type: String,
    required: true,
  },
  language_banner: {
    type: String,
    required: true,
  },
});

const Language = mongoose.model('Language', languageSchema);

module.exports = Language;
