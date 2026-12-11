const mongoose = require('mongoose');

const autoSchema = new mongoose.Schema({
  auto_name: {
    type: String,
    required: true,
  },
  auto_added: {
    type: Date,
    default: Date.now
  } 
});


const Auto = mongoose.model('Auto', autoSchema);

module.exports = Auto;
