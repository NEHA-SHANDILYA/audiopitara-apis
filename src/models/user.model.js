const { string } = require('joi');
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  user_image: {
    type: String,
    required: false,

  },
  country: {
    type: String,
    required: false,

  },
  phoneNumber: {
    type: String,
    required: false,
  },
  password: {
    type: String,
    required: false,
  },
  dateOfBirth: {
    type: String,
    required: false,
  },
  gender: {
    type: String,
    default: null,
    required: false,
  },
  signupType: {
    type: String,
    default: null,
    required: false,
  },
  MobileOtp: {
    type: String,   
    default: null,
  },
  EmailOtp: {
    type: String,   
    default: null,
  },
  categories: {
    type: [String], 
    default: null,
  },
  device_token: {
    type: String,
    default: null,
  },
  jwt_token: {
    type: String,
    default: null,
  },
  web_token: {
    type: String,
    default: null,
  },
  privacy_policy: {
    type: Boolean,
    default: false
  },
  receiveMarketingMessages: {
    type: Boolean,
    default: true
  },
  shareRegistrationData: {
    type: Boolean,
    default: true
  },
  is_notify: {
    type: Boolean,
    default: true
  },
  show_notify: {
    type: Boolean,
    default: true
  },
  review_notify: {
    type: Boolean,
    default: true
  }

});

const User = mongoose.model('User', userSchema);

module.exports = User;