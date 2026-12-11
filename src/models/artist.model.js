const mongoose = require('mongoose');
const episodeSchema = new mongoose.Schema({
  episode_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Episodes',
    required: true,
  },

});
const showSchema = new mongoose.Schema({
  show_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Shows',
    required: true,
  },

});

const artistSchema = new mongoose.Schema({
  artist_name: {
    type: String,
    required: true,
    unique: true,
  },
  artist_slug: {
    type: String,
    required: true,
  },
    artist_image: {
    type: String,
    required: true,
  },
  artist_type: {
    type: String,
    required: false,
  },
  artist_description: {
    type: String,
    required: true,
  },
  artist_shows: [showSchema],
  artist_episodes: [episodeSchema],
  artist_show_count: Number,
  artist_episode_count: Number,
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false,
  },
});

const Artist = mongoose.model('Artist', artistSchema);

module.exports = Artist;
