const mongoose = require('mongoose');

const podcastSchema = new mongoose.Schema({
  join_program: {
    type: String,
    default: false,
  },
  podcasting_experience: {
    type: String,
    required: false,
  },
  geners_interested: [
    {
      geners_id: {
        type: String,
        required: false,
      },
    },
  ],
  podcast_name: {
    type: String,
    required: false,
  },
  podcast_language: {
    type: String,
    required: false,
  },
  podcast_category: {
    type: String,
    required: false,
  },
  podcast_about: {
    type: String,
    required: false,
  },
  user_about: {
    type: String,
    required: false,
  },
  mentioned_name: {
    type: String,
    required: false,
  },
  primary_contact: {
    type: String,
    required: false,
  },
  email: {
    type: String,
    required: false,
  },
  podcast_cover: {
    type: String,
    required: false,
  },
});

const Podcast = mongoose.model('Podcast', podcastSchema);

module.exports = Podcast;
