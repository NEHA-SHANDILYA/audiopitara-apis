const mongoose = require('mongoose');

const userNotificationSchema = new mongoose.Schema({
  user_id: {
    type: String,
    required: true,
  },
  notification_id: {
    type: String,
    required: true,
  },
  is_read: {
    type: Boolean,
    required: false,
    default: false,
  },
  is_clicked: {
    type: Boolean, 
    required: false,
    default: false,
  },

  createdOn: {
    type: Date,
    default: Date.now,
  }
  
});


const userNotification = mongoose.model('userNotification', userNotificationSchema);

module.exports = userNotification;
