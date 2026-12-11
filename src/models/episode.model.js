const mongoose = require('mongoose');

const episodeSchema = new mongoose.Schema({
  episode_name: {
    type: String,
    required: true,
  },
  episode_slug: {
    type: String,
    required: true,
  },
  episode_description: {
    type: String,
    required: true,
  },
  episode_type: {
    type: String,
    required: true,
  },
  episode_image: {
    type: String,
    required: true,
  },
  episode_audio: {
    type: String,
    required: true,
  },
  episode_author: {
    type: String,
    required: true,
  },
  episode_writer: {
    type: String,
    required: true,
  },
  episode_narrator: {
    type: String,
  },
  episode_podcaster: {
    type: String,
  },
  episode_artist: {
    type: String,
  },
  episode_access_type: {
    type: String,
    required: true,
  },
  episode_publish_date: {
    type: Date,
    required: true,
  },
  episode_publish_time: {
    type: String,
    required: true,
  },
  show: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Show',
  },
});

const Episode = mongoose.model('Episode', episodeSchema);

module.exports = Episode;
