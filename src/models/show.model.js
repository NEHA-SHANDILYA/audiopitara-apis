const mongoose = require('mongoose');

const showSchema = new mongoose.Schema({
  show_name: {
    type: String,
    required: true,
  },
  show_slug: {
    type: String,
    required: true,
  },
  show_subtitle: {
    type: String,
  },
  show_description: {
    type: String,
    required: true,
  },
  show_type: {
    type: String,
    required: true,
  },
  show_language: {
    type: String,
    required: true,
  },
  show_image: {
    type: String,
    required: true,
  },
  show_author: {
    type: String,
    required: true,
  },
  show_writer: {
    type: String,
    required: true,
  },
  show_narrator: {
    type: String,
  },
  show_podcaster: {
    type: String,
  },
  show_artist: {
    type: String,
  },
  show_access_type: {
    type: String,
    required: true,
  },
  show_publish_date: {
    type: Date,
    required: true,
  },
  show_publish_time: {
    type: String,
    required: true,
  },
  show_time_zone: {
    type: String,
    required: false,
  },
  show_rss_slug: {
    type: String,
    required: true,
  },
  show_credits: {
    type: String,
  },
  show_tags: [
    {
      type: String,
    },
  ],
  category: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
  }],
  category_id: [
    {
      type: String,
    }
  ],
  show_comingsoon_image: {
    type: String,
  },
});

const Show = mongoose.model('Show', showSchema);

module.exports = Show;
