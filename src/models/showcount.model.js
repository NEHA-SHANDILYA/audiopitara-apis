const mongoose = require('mongoose');

const countSchema = new mongoose.Schema({
  user_id: { type: String, required: false },
  show_id: { type: String, required: false },
});

const ShowCount = mongoose.model('ShowCount', countSchema);

module.exports = ShowCount;
