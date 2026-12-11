const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
  notification_title: {
    type: String,
    required: false,
  },
  notification_image: {
    type: String,
    required: false,
  },
  notification_message: {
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
  },
});

const Notification = mongoose.model("Notification", notificationSchema);

module.exports = Notification;
