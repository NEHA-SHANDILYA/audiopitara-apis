const mongoose = require('mongoose');
const otpSchema = new mongoose.Schema({
  phone: String,
  otp: String,
});
const OTP = mongoose.model('OTP', otpSchema);
module.exports = OTP;
