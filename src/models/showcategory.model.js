const mongoose = require('mongoose');
const sub_category_schema = new mongoose.Schema({
  sub_category_name: {
    type: String,
    required: false,
  },
  sub_category_description: {
    type: String,
    required: false,
  },
  sub_category_slug: {
    type: String,
    required: false,
  },
  sub_category_image: {
    type: String,
    required: false,
  },
  sub_category_icon: {
    type: String,
    required: false,
  },
  sub_category_banner: {
    type: String,
    required: false,
  },
  sub_category_color: {
    type: String,
    required: false,
  },
});


const categorySchema = new mongoose.Schema({
  category_name: {
    type: String,
    required: false,
  },
  category_slug: {
    type: String,
    required: false,
  },
  category_description: {
    type: String,
    required: false,
  },
  category_image: {
    type: String,
    required: false,
  },
  category_icon: {
    type: String,
    required: false,
  },
  category_banner: {
    type: String,
    required: false,
  },
  category_color: {
    type: String,
    required: false,
  },
  sub_category: [sub_category_schema]
});

const ShowCategory = mongoose.model('ShowCategory', categorySchema);

module.exports = ShowCategory;
