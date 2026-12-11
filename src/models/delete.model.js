const { string } = require('joi');
const mongoose = require('mongoose');

const deleteSchema = new mongoose.Schema({
  user_id: {
    type: String,
    required: false,
  },
  user_email: {
    type: String,
    required: false,
  }
});

module.exports = mongoose.model('delete', deleteSchema);
