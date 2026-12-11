const mongoose = require('mongoose');

const searchHistorySchema = new mongoose.Schema({
    user_id: {
    type: String,
    required: false,
  },
  show_id: {
    type: String,
    required: false,
  },
  episode_id: {
    type: String,
    required: false,
  },
  createdOn: {
    type: Date,
    default: Date.now,
  }
});

const SearchHistory = mongoose.model('SearchHistory', searchHistorySchema);

module.exports = SearchHistory;
