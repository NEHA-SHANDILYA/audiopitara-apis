const mongoose = require("mongoose");

const episodeSchema = new mongoose.Schema({
  episode_name: {
    type: String,
    required: false,
    default: null,
  },
  episode_slug: {
    type: String,
    required: false,
    default: null,
  },
  episode_description: {
    type: String,
    required: false,
    default: null,
  },
  episode_type: {
    type: String,
    required: false,
    default: null,
  },
  episode_image: {
    type: String,
    required: false,
    default: null,
  },
  episode_audio: {
    type: String,
    required: false,
    default: null,
  },
  episode_author: {
    type: String,
    required: false,
    default: null,
  },
  episode_writer: {
    type: String,
    required: false,
    default: null,
  },
  episode_narrator: {
    type: String,
  },
  episode_podcaster: {
    type: String,
  },
  episode_artist: [
    {
      type: String,
    },
  ],
  episode_number: {
    type: String,
  },
  episode_season: {
    type: String,
  },
  episode_sorting: {
    type: String,
  },
  total_listens: {
    type: String,
  },
  episode_duration: {
    type: String,
  },
  left_duration: {
    type: String,
  },
  episode_access_type: {
    type: String,
    required: false,
    default: null,
  },
  episode_publish_date: {
    type: Date,
    required: false,
    default: null,
  },
  episode_publish_time: {
    type: String,
    required: false,
    default: null,
  },
  is_published: {
    type: String,
  },
  feed_id: {
    type: String,
  },
  show: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Show",
  },
});

const showSchema = new mongoose.Schema({
  show_name: {
    type: String,
    required: false,
    default: null,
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
    required: false,
    default: null,
  },
  show_type: {
    type: String,
    required: false,
    default: null,
  },
  update_frequency: {
    type: String,
    required: false,
    default: null,
  },
  show_banner: {
    type: String,
    required: false,
    default: null,
  },
  total_listens: {
    type: String,
    required: false,
    default: null,
  },
  show_total_durations: {
    type: String,
    required: false,
    default: null,
  },
  trailer_audio: {
    type: String,
    required: false,
    default: null,
  },
  show_language: {
    type: String,
    required: false,
    default: null,
  },
  show_image: {
    type: String,
    required: false,
    default: null,
  },
  show_author: {
    type: String,
    required: false,
    default: null,
  },
  show_writer: {
    type: String,
    required: false,
    default: null,
  },
  show_narrator: {
    type: String,
  },
  show_podcaster: {
    type: String,
  },
  show_artist: [
    {
      type: String,
    },
  ],
  show_access_type: {
    type: String,
    required: false,
    default: null,
  },
  show_publish_date: {
    type: Date,
    required: false,
    default: null,
  },
  show_publish_time: {
    type: String,
    required: false,
    default: null,
  },
  show_time_zone: {
    type: String,
    required: false,
    default: null,
  },
  show_rss_slug: {
    type: String,
    required: false,
    default: null,
  },
  show_credits: {
    type: String,
  },
  show_tags: [
    {
      type: String,
    },
  ],
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
  },
  category_id: [
    {
      type: String,
    },
  ],
  publisher: {
    type: String,
  },
  show_comingsoon_image: {
    type: String,
  },
  is_favourite: {
    type: Boolean,
  },

  episodes: [episodeSchema],
  show_genre: [
    {
      type: String,
    },
  ],
  is_published: {
    type: String,
    default: 0,
  },
});

module.exports = mongoose.model("Shows_Episodes", showSchema);