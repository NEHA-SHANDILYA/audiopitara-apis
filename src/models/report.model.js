const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  
    review_id: {
      type: String,
      ref: 'Reviewv3',
      required: true,
    },
    reply_id: {
        type: String,
        ref: 'Reviewv3',
        required: false,
      },
    user_id: {
      type: String,
      ref: 'User',
      required: true,
    },
    report_reason: {
      type: String,
      ref: 'User',
      required: false,
    },
   report_date: {
      type: Date,
      default: Date.now,
    },
   
  });
  

  
  const Report = mongoose.model('Report', reportSchema);
  
  module.exports = {
    Report,
  };
  