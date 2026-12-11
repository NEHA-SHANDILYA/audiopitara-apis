const mongoose = require('mongoose');

const favEpisodeSchema = new mongoose.Schema({
  user_id: {
    type: String,
    default: null,
  },
  episode_id: {
    type: String, 
    default: null,
  },
  createdOn: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('favEpisode', favEpisodeSchema);
