const mongoose = require('mongoose');

const searchSchema = new mongoose.Schema({
  search_type: {
    type: String,
    required: true,
  },
  created_on: {
    type: Date,
    default: Date.now
  }
});

const Search = mongoose.model('SearchCat', searchSchema);

module.exports = Search;
