const express = require('express');
const router = express.Router();
const otpMiddleware = require('../middlewares/otp.middlewares');

// Send OTP API
router.post('/mobile_login', otpMiddleware.MobileOtp);
router.post('/send-email', otpMiddleware.EmailOtp);
router.post('/send-otp', otpMiddleware.signOtp);
router.post('/verify', otpMiddleware.verify);
router.post('/forget', otpMiddleware.ResetOtp);
router.post('/forget', otpMiddleware.ResetOtp);
router.post('/login', otpMiddleware.LoginEmail);
router.post('/signup', otpMiddleware.SignupEmail);
router.post('/podcast', otpMiddleware.Podcast);
router.post('/show', otpMiddleware.ShowEmail);
router.post('/episode', otpMiddleware.EpisodeEmail);

module.exports = router;
