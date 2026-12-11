const mongoose = require('mongoose');

const saveSchema = new mongoose.Schema({
    save_title: {
    type: String,
    required: true,
  },
  save_image: {
    type: String,
    required: true,
  },
  save_message: {
    type: String,
    required: true,
  },
  createdOn: {
    type: Date,
    default: Date.now,
  }
});

const Save = mongoose.model('Save', saveSchema);

module.exports = Save;
