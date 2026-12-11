const mongoose = require("mongoose");

const homePageSchema = new mongoose.Schema({
  section_name: {
    type: String,
    required: true,
  },
  section_slug: {
    type: String,
    required: true,
  },
  section_visibility: {
    type: String,
    required: false,
  },
  section_length: {
    type: String,
    required: false,
  },
  section_days: {
    type: String,
    required: false,
  },
  show_details: {
    type: Array,
    required: false,
    default: [],
  },
  section_order: {
    type: String,
    required: false,
  },
  created_on: {
    type: Date,
    default: Date.now(),
    required: false,
  },
});

const HomePage = mongoose.model("HomePage", homePageSchema);

module.exports = HomePage;
