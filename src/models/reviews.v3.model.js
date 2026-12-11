


const { boolean } = require('joi');
const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  comment_text: {
    type: String,
    required: true,
  },
  comment_date: {
    type: Date,
    default: Date.now,
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }],
});

const reviewSchema = new mongoose.Schema({
  review_text: String,
  review_rating: String,
  show_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Show',
    required: true,
  },
  episode_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Show',
    required: false,
  },
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  user_image: {
    type: String,
    required: false,
  },
  firstName: {
    type: String,
    required: false,
  },
  lastName: {
    type: String,
    required: false,
  },
  review_date: {
    type: Date,
    default: Date.now,
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  comments: [commentSchema], // Adding comments array
});

reviewSchema.pre('save', async function (next) {
  try {
    if (this.user_id) {
      const user = await mongoose.model('User').findOne({ _id: this.user_id });

      if (user) {
        this.user_image = user.user_image;
        this.firstName = user.firstName;
        this.lastName = user.lastName;
      }
    }
    next();
  } catch (err) {
    next(err);
  }
});

const Reviewv3 = mongoose.model('Reviewv3', reviewSchema);

module.exports = {
  Reviewv3,
};

