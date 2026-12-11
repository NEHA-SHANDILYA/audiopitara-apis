const mongoose = require('mongoose');

const mediaSchema = new mongoose.Schema({
  media_url: {
    type: String,
    required: true,
  },
  media_thumb: {
    type: String,
    required: true,
  },
  media_type: {
    type: String,
    required: true,
  },
  media_added: {
    type: Date,
    default: Date.now
  } 
});


const Media = mongoose.model('Media', mediaSchema);

module.exports = Media;
