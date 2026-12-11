const mongoose = require('mongoose');



  const likeSchema = new mongoose.Schema({
    review_id: {
      type: String,
      required: true,
    },
    user_id: {
      type: String,
      default: null,
    },
    is_liked: {
      type: Boolean,
      default: false,
    },
    createdOn: {
        type: Date,
        default: Date.now,
      }
  });
  
module.exports = mongoose.model('Like', likeSchema);
