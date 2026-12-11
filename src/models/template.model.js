const mongoose = require('mongoose');

const templateSchema = new mongoose.Schema({
  template_name: {
    type: String,
    required: true,
  },

  template_email: [
    {
    type: String,
  }
],
template_subject: {
    type: String,
    required: true,
  },
  template_body: {
    type: String,
    required: true,
  },
  createdOn: {
    type: Date,
    default: Date.now,
  },

  
});

const Template = mongoose.model('Template', templateSchema);

module.exports = Template;
