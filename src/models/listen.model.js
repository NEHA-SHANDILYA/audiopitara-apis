const mongoose = require('mongoose');

const episodeSchema = new mongoose.Schema({
    episode_id: {
      type: String,
      required: true,
    },
    episode_duration: {
      type: Number,
      required: true,
    },
    progress: {
      type: Number,
      required: true,
      default: 0
    },
    timestamp: {
      type: String,
      required: true,
    },
    episode_listen_count: {
      type: Number,
      required: true,
    },
    is_complete: {
      type: Boolean,
      required: true,
    },
  });

  const listenSchema = new mongoose.Schema({
    user_id: {
      type: String,
      required: true,
    },
    episode: {
      type: [episodeSchema],
      default: [],
    },
    total_listen_count: {
      type: Number,
      default: 0,
    },
    total_duration: {
      type: Number,
      default: 0,
    },
    createdOn: {
        type: Date,
        default: Date.now,
      }
  });
  
module.exports = mongoose.model('Listen', listenSchema);
