const mongoose = require("mongoose");

const rssSchema = new mongoose.Schema({
  feed_url: {
    type: String,
    default: "",
  },

  show: {
    type: String,
    required: true,
  },

  show_id: {
    type: mongoose.Types.ObjectId,
  },

  episodes: {
    type: Array,
    default: [],
  },

  publish_time: {
    type: String,
    default: "",
  },

  publish_frequency: {
    type: String,
    default: "",
  },

  publish_day: {
    type: String,
    default: "",
  },

  publish_month: {
    type: String,
    default: "",
  },
});

const Feeds = mongoose.model("Show_Feeds", rssSchema);

module.exports = Feeds;
