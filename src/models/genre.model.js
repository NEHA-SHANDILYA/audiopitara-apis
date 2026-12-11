const mongoose = require('mongoose');

const genreSchema = new mongoose.Schema({
  genre_name: {
    type: String,
    required: true,
    unique: true,
  },
  genre_slug: {
    type: String,
    required: true,
  },
  genre_description: {
    type: String,
    required: true,
  },
  genre_image: {
    type: String,
    required: true,
  },
  genre_icon: {
    type: String,
    required: true,
  },
  genre_banner: {
    type: String,
    required: true,
  },
  genre_color: {
    type: String,
    required: true,
  },
});


const Genre = mongoose.model('Genre', genreSchema);

module.exports = Genre;
