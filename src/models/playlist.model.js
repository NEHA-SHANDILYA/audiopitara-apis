const mongoose = require('mongoose');

const episodeSchema = new mongoose.Schema({
  episode_id: String,
  episode_duration: String,
  show_id: {
    type: String,
    required: false
  }
  // Add more episode properties as needed
});

const playlistSchema = new mongoose.Schema({
  playlist_name: {
    type: String,
    required: true,
  },
  playlist_slug: {
    type: String,
    required: true,
    unique: true,
  },
  playlist_image: {
    type: String,
    required: true,
  },
  playlist_episodes: [episodeSchema], // Using the episode schema as a subdocument
  playlist_username: {
    type: String,
    required: true,
  },
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Assuming you have a User model
    required: true,
  },
  show_id: {
    type: String,
    required: false
  },
  artist_name: {
    type: String,
    required: false,
  },
  artist_type: {
    type: String,
    required: false,
  },
  is_favourite: {
    type: Boolean,
    required: false,
  },
  created_on: {
    type: Date,
    default: Date.now
  }
});

const Playlist = mongoose.model('Playlist', playlistSchema);

module.exports = Playlist;
