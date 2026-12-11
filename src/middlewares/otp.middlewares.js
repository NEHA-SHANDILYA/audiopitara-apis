const randomstring = require('randomstring');
const axios = require('axios');
const nodemailer = require('nodemailer');
const User = require('../models/user.model');
const preregister = require('../models/preregister.model')
const { successResponse, errorResponse } = require('../../utils/helper/response');
const { generateToken } = require('../../utils/auth');




const MobileOtp = async (req, res) => {
  const { phoneNumber } = req.body;
  const username = 'naxtrepg1.trans';
  const password = 'Naxtre@2023';
  const from = 'AUDPIT';
  const dltPrincipalEntityId = '1701168612729558232';
  const dltContentId = '1707170357069784991';

  // Generate a random OTP
  const otp = randomstring.generate({
    length: 6,
    charset: 'numeric',
  });


  const otpData = {
    phoneNumber,
    otp,
    createdAt: new Date(),
  };
  const user = await User.findOne({ phoneNumber });

  if (!user) {
    // Phone number is not registered
    throw new Error('Mobile number is not registered');
  }


  const text = `Dear User, ${otp} is the OTP for your App login. Naxtre`;

  user.MobileOtp = otp;
  await user.save();
  const url = `https://pgapi.vispl.in/fe/api/v1/send?username=${username}&password=${password}&unicode=false&from=${from}&to=${phoneNumber}&dltPrincipalEntityId=${dltPrincipalEntityId}&dltContentId=${dltContentId}&text=${encodeURIComponent(text)}`;

  try {
    const response = await axios.get(url);
    if (response.status === 200) {
      successResponse(res, { message: 'OTP Sent Succesfully' }, 200);
    } else {
      res.status(500).json({ error: 'Failed to send OTP' });
    }
  } catch (error) {
    console.error('Error sending OTP:', error);
    res.status(500).json({ error: 'Failed to send OTP' });
  }
};

const EmailOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    console.log(otp);

    const transporter = nodemailer.createTransport({
      host: 'smtp.hostinger.com',

      auth: {
        user: 'notifications@audiopitara.com',
        pass: 'Channel176@2024',
      },
    });

    // Email options
    const mailOptions = {
      from: 'notifications@audiopitara.com',
      to: email,
      subject: 'Verify your Email Address',
      html: `<!DOCTYPE html>
      <html lang="en">
      
      <head>
          <meta charset="UTF-8">
          <title>Verify your Email Address</title>
          <style>
              /* Styles for the email */
              body {
                  margin: 0;
                  padding: 0;
                  font-family: 'Arial', sans-serif;
                  background-color: #f4f4f4;
              }
      
      
              .container {
                  width: 100%;
                  max-width: 580px;
                  margin: 20px auto;
                  background-color: #ffffff;
                  border-radius: 8px;
                  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
                  border: 0.2px solid #d6d5d5;
              }
      
              .content {
                  text-align: center;
              }
      
              .content>h1 {
                  margin-top: 40px;
              }
      
              .email-header {
                  text-align: center;
                  margin-bottom: 20px;
              }
      
              .email-header img {
                  max-width: 580px;
                  border-top-right-radius: 8px;
                  border-top-left-radius: 8px;
              }
      
      
              h1 {
                  color: #333333;
      
      
              }
      
              .content,
              h1,
              p {
                  margin: 0 0 25px 0;
              }
      
              .otp {
                  background-color: #cf0500;
                  color: #fff;
                  font-weight: 600;
                  padding: 8px 16px;
                  border-radius: 5px;
                  font-size: 26px;
                  display: inline-block;
                  letter-spacing: 4px;
              }
      
              p {
                  color: #666666;
                  margin-top: 20px;
              }
      
              .guideline-message {
                  font-size: 12px;
              }
      
              .logo {
                  width: 120px;
              }
      
      
              .footer {
                  background-color: #fafafa;
                  margin-top: 20px;
                  text-align: center;
                  color: #666666;
                  border-radius: 8px;
                  padding: 20px 0;
              }
      
              .footer>.social-icons>a {
                  font-size: 12px;
      
              }
      
              .footer a {
                  margin: 0 2px;
                  font-size: 18px;
                  font-style: normal;
                  font-weight: 400;
                  line-height: 20px;
                  color: #1155cc;
                  margin-bottom: 15px;
              }
      
              .footer p {
                  margin: 0 5px;
                  font-size: 12px;
                  font-style: normal;
                  font-weight: 400;
                  line-height: 20px;
                  color: #666666;
                  margin: 10px;
              }
      
              .footer>p>a {
                  font-size: 12px;
              }
      
              .footer-links {
                  margin: 10px 0;
              }
      
              .footer-links>a {
                  text-decoration: none;
                  font-size: 12px;
                  font-weight: bolder;
                  line-height: 20px;
                  color: #666666;
                  margin: 10px;
              }
      
              .footer-links>a:hover {
                  text-decoration: underline;
              }
          </style>
      </head>
      
      <body>
          <div class="container">
              <div class="content">
                  <div class="email-header">
                      <a href="https://audiopitara.com/" target="_blank">
                          <img src="https://audiopitara.s3.ap-south-1.amazonaws.com/Email-market-1-PLAY-STORE.jpg"
                              alt="Audio Pitara" title="Audio Pitara">
                      </a>
                  </div>
                  <h1>Verify your Email Address</h1>
                  <p>Please use the following OTP to proceed:</p>
                  <div class="otp">${otp}</div>
                  <p class="guideline-message">This OTP is valid for a single use and should not be shared with anyone.</p>
      
              </div>
              <div class="footer">
                  <a href="https://audiopitara.com/"><img
                          src="https://audiopitara.s3.ap-south-1.amazonaws.com/Audiopitara-Red-Logo-No-BG-Color-1.png"
                          class="logo"></a>
                  <p>Follow Us On:</p>
                  <div class="social-icons">
                      <a href="https://www.facebook.com/audiopitara" title="Follow Us Facebook">Facebook</a>
                      <a href="https://www.twitter.com/audiopitara/" title="Follow Us Twitter">Twitter</a>
                      <a href="https://www.instagram.com/audiopitara/" title="Follow Us Instagram">Instagram</a>
                      <a href="https://www.linkedin.com/showcase/audio-pitara/" title="Follow Us LinkedIn">LinkedIn</a>
                      <a href="https://www.youtube.com/@audiopitara" title="Follow Us Youtube">Youtube</a>
                  </div>
                  <div class="footer-links">
                      <a href="https://audiopitara.com/terms-and-conditions/">Terms & Conditions</a> | <a
                          href="https://audiopitara.com/privacy-policy/">Privacy Policy</a>
                  </div>
                  <p>Contact support: <a href="mailto:support@audiopitara.com">support@audiopitara.com</a></p>
              </div>
          </div>
      </body>
      
      </html>`,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent: ' + info.response);
    res.json({ status: 1, status_code: 200, message: 'Email Sent Successfully' });

  } catch (error) {
    console.error(error);
  }
};

const LoginEmail = async (req, res) => {
  try {
    const { email, username } = req.body;
    console.log(username);

    const transporter = nodemailer.createTransport({
      host: 'smtp.hostinger.com',

      auth: {
        user: 'notifications@audiopitara.com',
        pass: 'Channel176@2024',
      },
    });

    // Email options
    const mailOptions = {
      from: 'notifications@audiopitara.com',
      to: email,
      subject: 'User Login Notification Email',
      html: `<!DOCTYPE html>
      <html lang="en">
      
      <head>
          <meta charset="UTF-8">
          <title>User Login Notification Email</title>
          <style>
              /* Styles for the email */
              body {
                  margin: 0;
                  padding: 0;
                  font-family: 'Arial', sans-serif;
                  background-color: #f4f4f4;
              }
      
      
              .container {
                  width: 100%;
                  max-width: 580px;
                  margin: 20px auto;
                  background-color: #ffffff;
                  border-radius: 8px;
                  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
                  border: 0.2px solid #d6d5d5;
              }
      
              .email-header {
                  text-align: center;
                  margin-bottom: 20px;
              }
      
              .email-header img {
                  max-width: 580px;
                  border-top-right-radius: 8px;
                  border-top-left-radius: 8px;
              }
      
              .content>h1 {
                  margin-top: 50px;
                  text-align: center;
              }
      
              .content>.guideline-message {
                  text-align: center;
              }
      
              .logo {
                  text-align: center;
                  margin-bottom: 20px;
              }
      
              .logo img {
                  max-width: 150px;
              }
      
      
              h1 {
                  color: #333333;
              }
      
              .content,
              h1,
              p {
                  margin: 0 0 35px 0;
              }
      
              .email-content {
                  margin: 25px;
              }
      
              .email-content>h1 {
                  text-align: center;
              }
      
              .otp {
                  background-color: #cf0500;
                  color: #fff;
                  font-weight: 600;
                  padding: 8px 16px;
                  border-radius: 5px;
                  font-size: 26px;
                  display: inline-block;
                  letter-spacing: 4px;
              }
      
              p {
                  color: #666666;
                  margin-top: 20px;
              }
      
              .logo {
                  width: 120px;
              }
      
      
              .footer {
                  background-color: #fafafa;
                  margin-top: 20px;
                  text-align: center;
                  color: #666666;
                  border-radius: 8px;
                  padding: 20px 0;
              }
      
              .footer>.social-icons>a {
                  font-size: 12px;
      
              }
      
      
              .footer a {
                  margin: 0 2px;
                  font-size: 18px;
                  font-style: normal;
                  font-weight: 400;
                  line-height: 20px;
                  color: #1155cc;
                  margin-bottom: 15px;
              }
      
              .footer p {
                  margin: 0 5px;
                  font-size: 12px;
                  font-style: normal;
                  font-weight: 400;
                  line-height: 20px;
                  color: #666666;
                  margin: 10px;
              }
      
              .footer>p>a {
                  font-size: 12px;
              }
      
              .footer-links {
                  margin: 10px 0;
              }
      
              .footer-links>a {
                  text-decoration: none;
                  font-size: 12px;
                  font-weight: bolder;
                  line-height: 20px;
                  color: #666666;
                  margin: 10px;
              }
      
              .footer-links>a:hover {
                  text-decoration: underline;
              }
          </style>
      </head>
      
      <body>
          <div class="container">
              <div class="content">
                  <div class="email-header">
                      <a href="https://audiopitara.com/" target="_blank">
                          <img src="https://audiopitara.s3.ap-south-1.amazonaws.com/Email-market-1-PLAY-STORE.jpg"
                              alt="Audio Pitara" title="Audio Pitara">
                      </a>
                  </div>
                  <div class="email-content">
                      <h1>User Login Notification</h1>
                      <p>Hello ${username},</p>
                      <p>A login attempt was made on your account. If this was you, no further action is needed. Otherwise,
                          please secure your account immediately.</p>
                      <p>If you suspect unauthorized access, please contact support : <a
                              href="mailto:support@audiopitara.com">support@audiopitara.com</a></p>
                      </p>
                  </div>
              </div>
              <div class="footer">
                  <a href="https://audiopitara.com/"><img
                          src="https://audiopitara.s3.ap-south-1.amazonaws.com/Audiopitara-Red-Logo-No-BG-Color-1.png"
                          class="logo"></a>
                  <p>Follow Us On:</p>
                  <div class="social-icons">
                      <a href="https://www.facebook.com/audiopitara" title="Follow Us Facebook">Facebook</a>
                      <a href="https://www.twitter.com/audiopitara/" title="Follow Us Twitter">Twitter</a>
                      <a href="https://www.instagram.com/audiopitara/" title="Follow Us Instagram">Instagram</a>
                      <a href="https://www.linkedin.com/showcase/audio-pitara/" title="Follow Us LinkedIn">LinkedIn</a>
                      <a href="https://www.youtube.com/@audiopitara" title="Follow Us Youtube">Youtube</a>
                  </div>
                  <div class="footer-links">
                      <a href="https://audiopitara.com/terms-and-conditions/">Terms & Conditions</a> | <a
                          href="https://audiopitara.com/privacy-policy/">Privacy Policy</a>
                  </div>
                  <p>Contact support: <a href="mailto:support@audiopitara.com">support@audiopitara.com</a></p>
              </div>
          </div>
      </body>
      
      </html>`,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent: ' + info.response);
    res.json({ status: 1, status_code: 200, message: 'Email Sent Successfully' });

  } catch (error) {
    console.error(error);
  }
};

const SignupEmail = async (req, res) => {
  try {
    const { email, username } = req.body;
    console.log(username);

    const transporter = nodemailer.createTransport({
      host: 'smtp.hostinger.com',

      auth: {
        user: 'notifications@audiopitara.com',
        pass: 'Channel176@2024',
      },
    });

    // Email options
    const mailOptions = {
      from: 'notifications@audiopitara.com',
      to: email,
      subject: 'Welcome to Audio Pitara Community',
      html: `<!DOCTYPE html>
      <html lang="en">
      
      <head>
          <meta charset="UTF-8">
          <title>Welcome to Audio Pitara Community</title>
          <style>
              /* Styles for the email */
              body {
                  margin: 0;
                  padding: 0;
                  background-color: #f4f4f4;
                  font-family: 'Arial', sans-serif;
      
              }
      
      
              .container {
                  width: 100%;
                  max-width: 580px;
                  margin: 20px auto;
                  background-color: #ffffff;
                  border-radius: 8px;
                  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
                  border: 0.2px solid #d6d5d5;
              }
      
              .content {
                  padding: 0px 0px 10px 0px;
              }
      
              .content>h1 {
                  margin-top: 50px;
              }
      
              .email-header {
                  text-align: center;
                  margin-bottom: 20px;
              }
      
              .email-header img {
                  max-width: 580px;
                  border-top-right-radius: 8px;
                  border-top-left-radius: 8px;
              }
      
              .email-content {
                  margin: 25px;
              }
      
              .email-content>h1 {
                  text-align: center;
              }
      
              .content,
              h1,
              p {
                  margin: 0 0 25px 0;
              }
      
              .content>.guideline-message {
                  text-align: center;
              }
      
              .logo {
                  text-align: center;
                  margin-bottom: 20px;
              }
      
              .logo img {
                  max-width: 150px;
              }
      
      
              h1 {
                  color: #333333;
              }
      
              .visit-website {
                  width: 100%;
                  background-color: #cf0500;
                  color: #fff;
                  font-weight: 600;
                  padding: 8px 16px;
                  border-radius: 5px;
                  font-size: 20px;
                  display: inline-block;
                  letter-spacing: 2px;
                  border: #cf0500;
                  font-family: 'Montserrat', sans-serif;
                  text-decoration: none;
                  cursor: pointer;
              }
      
              p {
                  color: #666666;
                  margin-top: 20px;
              }
      
              .footer {
                  background-color: #fafafa;
                  margin-top: 20px;
                  text-align: center;
                  color: #666666;
                  border-radius: 8px;
                  padding: 20px 0;
              }
      
              .footer>.social-icons {
                  color: #666666;
      
              }
      
              .footer>.social-icons>a {
                  font-size: 12px;
      
              }
      
              .logo {
                  width: 120px;
              }
      
      
              .footer a {
                  margin: 0 2px;
                  font-size: 18px;
                  font-style: normal;
                  font-weight: 400;
                  line-height: 20px;
                  color: #1155cc;
                  margin-bottom: 15px;
              }
      
              .footer p {
                  margin: 0 5px;
                  font-size: 12px;
                  font-style: normal;
                  font-weight: 400;
                  line-height: 20px;
                  color: #666666;
                  margin: 10px;
              }
      
              .footer>p>a {
                  font-size: 12px;
              }
      
              .footer-links {
                  margin: 10px 0;
              }
      
              .footer-links>a {
                  text-decoration: none;
                  font-size: 12px;
                  font-weight: bolder;
                  line-height: 20px;
                  color: #666666;
                  margin: 10px;
              }
      
              .footer-links>a:hover {
                  text-decoration: underline;
              }
          </style>
      </head>
      
      <body>
          <div class="container">
              <div class="content">
                  <div class="email-header">
                      <a href="https://audiopitara.com/" target="_blank">
                          <img src="https://audiopitara.s3.ap-south-1.amazonaws.com/Email-market-1-PLAY-STORE.jpg"
                              alt="Audio Pitara" title="Audio Pitara">
                      </a>
                  </div>
                  <div class="email-content">
                      <h1>Welcome to Our Community!</h1>
                      <p>Hello ${username},</p>
                      <p>We're thrilled to have you join us.</p>
                      <p>Welcome to Audio Pitara, where voices find resonance and stories echo vibrantly! As part of our
                          podcasting community, discover a harmonious blend of diverse narratives and a symphony of ideas.
                          Here,
                          every voice is a treasure trove, each story a unique melody waiting to be heard. Embrace a creative
                          soundscape where passion meets innovation, and where creators converge to amplify their tales. Join
                          us
                          in this vibrant sonic realm, where sharing, learning, and crafting narratives are celebrated. Let's
                          embark on a journey together, exploring the endless possibilities of storytelling through the power
                          of
                          audio.</p>
                      <a href="https://audiopitara.com/"><button class="visit-website">Visit our Website</button></a>
                  </div>
                  <div class="footer">
                      <a href="https://audiopitara.com/"><img
                              src="https://audiopitara.s3.ap-south-1.amazonaws.com/Audiopitara-Red-Logo-No-BG-Color-1.png"
                              class="logo"></a>
                      <p>Follow Us On:</p>
                      <div class="social-icons">
                          <a href="https://www.facebook.com/audiopitara" title="Follow Us Facebook">Facebook</a>
                          <a href="https://www.twitter.com/audiopitara/" title="Follow Us Twitter">Twitter</a>
                          <a href="https://www.instagram.com/audiopitara/" title="Follow Us Instagram">Instagram</a>
                          <a href="https://www.linkedin.com/showcase/audio-pitara/" title="Follow Us LinkedIn">LinkedIn</a>
                          <a href="https://www.youtube.com/@audiopitara" title="Follow Us Youtube">Youtube</a>
                      </div>
                      <div class="footer-links">
                          <a href="https://audiopitara.com/terms-and-conditions/">Terms & Conditions</a> | <a
                              href="https://audiopitara.com/privacy-policy/">Privacy Policy</a>
                      </div>
                      <p>Contact support: <a href="mailto:support@audiopitara.com">support@audiopitara.com</a></p>
                  </div>
              </div>
      </body>
      
      </html>`,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent: ' + info.response);
    res.json({ status: 1, status_code: 200, message: 'Email Sent Successfully' });

  } catch (error) {
    console.error(error);
  }
};

const ResetOtp = async (req, res) => {
  try {
    const { email, otp, username } = req.body;
    console.log(otp);


    const transporter = nodemailer.createTransport({
      host: 'smtp.hostinger.com',

      auth: {
        user: 'notifications@audiopitara.com',
        pass: 'Channel176@2024',
      },
    });

    // Email options
    const mailOptions = {
      from: 'notifications@audiopitara.com',
      to: email,
      subject: 'Reset Password Notification Email',
      html: `<!DOCTYPE html>
      <html lang="en">
      
      <head>
          <meta charset="UTF-8">
          <title>Reset Password Notification Email</title>
          <style>
              /* Styles for the email */
              body {
                  margin: 0;
                  padding: 0;
                  font-family: 'Arial', sans-serif;
                  background-color: #f4f4f4;
              }
      
      
              .container {
                  width: 100%;
                  max-width: 580px;
                  margin: 20px auto;
                  background-color: #ffffff;
                  border-radius: 8px;
                  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
                  border: 0.2px solid #d6d5d5;
      
              }
      
              .content>h1 {
                  margin-top: 50px;
              }
      
              .email-header {
                  text-align: center;
                  margin-bottom: 20px;
              }
      
              .email-header img {
                  max-width: 580px;
                  border-top-right-radius: 8px;
                  border-top-left-radius: 8px;
              }
      
              .logo {
                  text-align: center;
                  margin-bottom: 20px;
              }
      
              .logo img {
                  max-width: 150px;
              }
      
      
              h1 {
                  color: #333333;
              }
      
              .content>h1 {
                  margin-top: 50px;
                  text-align: center;
              }
      
              .content,
              h1,
              p {
                  margin: 0 0 25px 0;
              }
      
              .email-content {
                  margin: 25px;
              }
      
              .email-content>h1 {
                  text-align: center;
              }
      
              .content>.guideline-message {
                  text-align: center;
              }
      
              .email-header {
                  text-align: center;
                  margin-bottom: 20px;
              }
      
              .email-header img {
                  max-width: 580px;
                  border-top-right-radius: 8px;
                  border-top-left-radius: 8px;
              }
      
      
              .otp {
                  background-color: #cf0500;
                  color: #fff;
                  font-weight: 600;
                  padding: 8px 16px;
                  border-radius: 5px;
                  font-size: 26px;
                  display: inline-block;
                  letter-spacing: 4px;
      
              }
      
              p {
                  color: #666666;
                  margin-top: 20px;
              }
      
              .guideline-message {
                  font-size: 12px;
              }
      
              .logo {
                  width: 120px;
              }
      
      
              .footer {
                  background-color: #fafafa;
                  margin-top: 20px;
                  text-align: center;
                  color: #666666;
                  border-radius: 8px;
                  padding: 20px 0;
              }
      
              .footer>.social-icons>a {
                  font-size: 12px;
      
              }
      
              .footer a {
                  margin: 0 2px;
                  font-size: 18px;
                  font-style: normal;
                  font-weight: 400;
                  line-height: 20px;
                  color: #1155cc;
                  margin-bottom: 15px;
              }
      
              .footer p {
                  margin: 0 5px;
                  font-size: 12px;
                  font-style: normal;
                  font-weight: 400;
                  line-height: 20px;
                  color: #666666;
                  margin: 10px;
              }
      
              .footer>p>a {
                  font-size: 12px;
              }
      
              .footer-links {
                  margin: 10px 0;
              }
      
              .footer-links>a {
                  text-decoration: none;
                  font-size: 12px;
                  font-weight: bolder;
                  line-height: 20px;
                  color: #666666;
                  margin: 10px;
              }
      
              .footer-links>a:hover {
                  text-decoration: underline;
              }
          </style>
      </head>
      
      <body>
          <div class="container">
              <div class="content">
                  <div class="email-header">
                      <a href="https://audiopitara.com/" target="_blank">
                          <img src="https://audiopitara.s3.ap-south-1.amazonaws.com/Email-market-1-PLAY-STORE.jpg"
                              alt="Audio Pitara" title="Audio Pitara">
                      </a>
                  </div>
                  <div class="email-content">
                      <h1>Reset Your Password</h1>
                      <p>Hello ${username},</p>
                      <p>A request to reset your password has been initiated from ${email}.
                          Please use the following
                          OTP to proceed:</p>
                      <center>
                          <div class="otp">${otp}</div>
                      </center>
                  </div>
                  <p class="guideline-message">This OTP is valid for a single use and should not be shared with anyone.
                  </p>
      
      
              </div>
              <div class="footer">
                  <a href="https://audiopitara.com/"><img
                          src="https://audiopitara.s3.ap-south-1.amazonaws.com/Audiopitara-Red-Logo-No-BG-Color-1.png"
                          class="logo"></a>
                  <p>Follow Us On:</p>
                  <div class="social-icons">
                      <a href="https://www.facebook.com/audiopitara" title="Follow Us Facebook">Facebook</a>
                      <a href="https://www.twitter.com/audiopitara/" title="Follow Us Twitter">Twitter</a>
                      <a href="https://www.instagram.com/audiopitara/" title="Follow Us Instagram">Instagram</a>
                      <a href="https://www.linkedin.com/showcase/audio-pitara/" title="Follow Us LinkedIn">LinkedIn</a>
                      <a href="https://www.youtube.com/@audiopitara" title="Follow Us Youtube">Youtube</a>
                  </div>
                  <div class="footer-links">
                      <a href="https://audiopitara.com/terms-and-conditions/">Terms & Conditions</a> | <a
                          href="https://audiopitara.com/privacy-policy/">Privacy Policy</a>
                  </div>
                  <p>Contact support: <a href="mailto:support@audiopitara.com">support@audiopitara.com</a></p>
              </div>
          </div>
      </body>
      
      </html>`,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent: ' + info.response);
    res.json({ status: 1, status_code: 200, message: 'Email Sent Successfully' });

  } catch (error) {
    console.error(error);
  }
};

const { MongoClient } = require('mongodb');


const signOtp = async (req, res) => {
  try {
    const { email } = req.body;
    const otp = randomstring.generate({ length: 6, charset: 'numeric' });
    console.log(otp);

    // Connect to MongoDB
    const client = new MongoClient('mongodb+srv://audiopitara:83r593yTtqPE91L7@cluster0.1yxqn2q.mongodb.net', { useNewUrlParser: true, useUnifiedTopology: true });
    await client.connect();

    // Use the "preregister" collection
    const collection = client.db('audiopitara').collection('preregister');

    // Find the document based on email
    const existingUser = await collection.findOne({ email });

    if (existingUser) {
      // If the user already exists, update the OTP
      await collection.findOneAndUpdate(
        { email },
        { $set: { otp } },
        { returnOriginal: false }
      );
    } else {
      // If the user doesn't exist, insert a new document
      await collection.insertOne({ email, otp });
    }



    // Close the database connection
    await client.close();

    const transporter = nodemailer.createTransport({
      host: 'smtp.hostinger.com',

      auth: {
        user: 'notifications@audiopitara.com',
        pass: 'Channel176@2024',
      },
    });

    // Email options
    const mailOptions = {
      from: 'notifications@audiopitara.com',
      to: email,
      subject: 'Verify your Email Address',
      html: `<!DOCTYPE html>
      <html lang="en">
      
      <head>
          <meta charset="UTF-8">
          <title>Verify your Email Address</title>
          <link rel="stylesheet" href="https://site-assets.fontawesome.com/releases/v6.4.2/css/all.css">
          <link rel="preconnect" href="https://fonts.googleapis.com">
          <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
          <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&display=swap" rel="stylesheet">
          <style>
              /* Styles for the email */
              body {
                  margin: 0;
                  padding: 0;
                  font-family: 'Montserrat', sans-serif;
                  background-color: #f4f4f4;
              }
      
      
              .container {
                  width: 100%;
                  max-width: 580px;
                  margin: 20px auto;
                  background-color: #ffffff;
                  border-radius: 8px;
                  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
              }
      
              .content {
                  text-align: center;
              }
      
              .content>h1 {
                  margin-top: 40px;
              }
      
              .email-header {
                  text-align: center;
                  margin-bottom: 20px;
              }
      
              .email-header img {
                  max-width: 580px;
                  border-top-right-radius: 8px;
                  border-top-left-radius: 8px;
              }
      
      
              h1 {
                  color: #333333;
      
      
              }
      
              .content,
              h1,
              p {
                  margin: 0 0 25px 0;
              }
      
              .otp {
                  background-color: #cf0500;
                  color: #fff;
                  font-weight: 600;
                  padding: 8px 16px;
                  border-radius: 5px;
                  font-size: 26px;
                  display: inline-block;
                  letter-spacing: 4px;
              }
      
              p {
                  color: #666666;
                  margin-top: 20px;
              }
      
              .guideline-message {
                  font-size: 12px;
              }
      
              .footer {
                  background-color: #fafafa;
                  margin-top: 20px;
                  text-align: center;
                  color: #666666;
                  border-radius: 8px;
                  padding: 15px 0;
              }
      
              .footer>.social-icons {
                  color: #666666;
      
              }
      
              .footer a {
                  margin: 0 5px;
                  font-size: 18px;
                  font-style: normal;
                  font-weight: 400;
                  line-height: 20px;
                  color: #1155cc;
                  margin-bottom: 15px;
              }
      
              .footer p {
                  margin: 0 5px;
                  font-size: 12px;
                  font-style: normal;
                  font-weight: 400;
                  line-height: 20px;
                  color: #666666;
                  margin: 10px;
              }
      
              .footer>p>a {
                  font-size: 12px;
              }
      
              .footer-links {
                  margin: 10px 0;
              }
      
              .footer-links>a {
                  text-decoration: none;
                  font-size: 12px;
                  font-weight: bolder;
                  line-height: 20px;
                  color: #666666;
                  margin: 10px;
              }
      
              .footer-links>a:hover {
                  text-decoration: underline;
              }
          </style>
      </head>
      
      <body>
          <div class="container">
              <div class="content">
                  <div class="email-header">
                      <a href="https://audiopitara.com/" target="_blank">
                          <img src="https://audiopitara.s3.ap-south-1.amazonaws.com/Email-market-1-PLAY-STORE.jpg"
                              alt="Audio Pitara" title="Audio Pitara">
                      </a>
                  </div>
                  <h1>Verify your Email Address</h1>
                  <p>Please use the following OTP to proceed:</p>
                  <div class="otp">${otp}</div>
                  <p class="guideline-message">This OTP is valid for a single use and should not be shared with anyone.</p>
      
              </div>
              <div class="footer">
                  <p>Follow Us On:</p>
                  <a href="https://www.facebook.com/audiopitara" class="social-icons" title="Follow Us Facebook"><i
                          class="fa-brands fa-facebook"></i></a>
                  <a href="https://www.twitter.com/audiopitara/" class="social-icons" title="Follow Us Twitter"><i
                          class="fab fa-twitter"></i></a>
                  <a href="https://www.instagram.com/audiopitara/" class="social-icons" title="Follow Us Instagram"><i
                          class="fab fa-instagram"></i></a>
                  <a href="https://www.linkedin.com/showcase/audio-pitara/" class="social-icons"><i class="fab fa-linkedin-in"
                          title="Follow Us LinkedIn"></i></a>
                  <a href="https://www.youtube.com/@audiopitara" class="social-icons" title="Follow Us Youtube"><i
                          class="fab fa-youtube"></i></a>
                  <div class="footer-links">
                      <a href="https://audiopitara.com/terms-and-conditions/">Terms & Conditions</a> | <a
                          href="https://audiopitara.com/privacy-policy/">Privacy Policy</a>
                  </div>
                  <p>Contact support: <a href="mailto:support@audiopitara.com">support@audiopitara.com</a></p>
              </div>
          </div>
      </body>
      
      </html>`,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent: ' + info.response);
    res.json({ status: 1, status_code: 200, message: 'Otp Sent Successfully' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 0, status_code: 500, message: 'Internal Server Error' });
  }
};

const verify = async (req, res, next) => {
  try {
    const client = new MongoClient('mongodb+srv://audiopitara:83r593yTtqPE91L7@cluster0.1yxqn2q.mongodb.net', { useNewUrlParser: true, useUnifiedTopology: true });
    await client.connect();
    const { email, otp } = req.body;

    if (!email || !otp) {
      throw new Error('Email and OTP are required.');
    }

    // Assuming you have a MongoDB connection established earlier
    const collection = client.db('audiopitara').collection('preregister');

    // Find the document in the collection based on the email
    const preregister = await collection.findOne({ email });

    if (!preregister) {
      throw new Error('Email not found.');
    }

    if (preregister.otp !== otp) {
      throw new Error('Invalid OTP');
    } else {
      

   
      await collection.updateOne({ email }, { $unset: { otp: '' } });

      successResponse(res, { message: 'OTP verified successfully' }, 200);
    }
  } catch (error) {
    errorResponse(res, error.message || 'OTP verification failed', 500);
  }
};



const verifyOtp = async (req, res) => {
  const { email, otp } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return errorResponse(res, 'User not found', 404);
    }


    if (user.otp !== otp) {
      return errorResponse(res, 'Invalid OTP', 400);
    }


    user.isVerified = true;
    await user.save();

    successResponse(res, { message: 'OTP verification successful', data: user });
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while verifying OTP', 500);
  }
};

const ShowEmail = async (req, res) => {
  try {
    const { email, showImage, showName, description, ep_name, ep_desc, show_link } = req.body;

    const transporter = nodemailer.createTransport({
      host: 'smtp.hostinger.com',

      auth: {
        user: 'notifications@audiopitara.com',
        pass: 'Channel176@2024',
      },
    });

    // Email options
    const mailOptions = {
      from: 'Audio Pitara <notifications@audiopitara.com>',
      bcc: email,
      subject: `${showName} is released.`,
      html: `<!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <title>${showName} is released.</title>
          <style>
            /* Styles for the email */
            body {
              margin: 0;
              padding: 0;
              font-family: "Arial", sans-serif;
              background-color: #f4f4f4;
            }
      
            .container {
              width: 100%;
              max-width: 580px;
              margin: 20px auto;
              background-color: #ffffff;
              border-radius: 8px;
              box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
              border: 0.2px solid #d6d5d5;
            }
            .poster {
              position: relative !important;
              cursor: pointer !important;
              outline: 0 !important;
              max-width: 100% !important;
              border-top-right-radius: 8px !important;
              border-top-left-radius: 8px !important;
            }
      
            .email-header {
              text-align: center;
              margin-bottom: 20px;
            }
      
            .email-header img {
              max-width: 580px;
              border-top-right-radius: 8px;
              border-top-left-radius: 8px;
            }
      
            .content > h1 {
              margin-top: 50px;
              text-align: center;
            }
      
            .content > .guideline-message {
              text-align: center;
            }
      
            .logo {
              text-align: center;
              margin-bottom: 20px;
            }
      
            .logo img {
              max-width: 150px;
            }
      
            h1 {
              color: #333333;
            }
      
            .content,
            h1,
            p {
              margin: 0 0 20px 0;
            }
      
            .show-title {
              font-size: 24px;
              margin-bottom: 8px;
            }
      
            .email-content {
              margin: 25px;
            }
      
            .email-content > h1 {
              text-align: center;
            }
      
            header h1 {
              text-align: center;
              color: #333;
            }
      
            .episode-details > p {
              font-size: 14px;
            }
      
            .episode-info {
              display: flex;
              margin-top: 20px;
            }
      
            main > a > img {
              width: 530px;
              height: auto;
              border-radius: 4px;
            }
      
            .episode-info img {
              width: 200px;
              height: auto;
              border-radius: 4px;
              margin-right: 20px;
            }
      
            .episode-details h2 {
              color: #333;
            }
      
            .episode-details p {
              color: #666;
            }
      
            .button {
              display: inline-block;
              padding: 8px 16px;
              background-color: #cf0500;
              color: #fff;
              text-decoration: none;
              border-radius: 4px;
            }
      
            .button:hover {
              background-color: #000;
            }
      
            .otp {
              background-color: #cf0500;
              color: #fff;
              font-weight: 600;
              padding: 8px 16px;
              border-radius: 5px;
              font-size: 26px;
              display: inline-block;
              letter-spacing: 4px;
            }
      
            .description {
              color: #959595 !important;
              margin-top: 0px !important;
              margin-bottom: 24px !important;
              line-height: 1.5 !important;
              font-size: 20px !important;
              color: #959595 !important;
            }
      
            .listen-show {
              width: 100%;
              background-color: #cf0500;
              color: #fff;
              font-weight: 600;
              padding: 8px 16px;
              border-radius: 5px;
              font-size: 18px;
              display: inline-block;
              border: #cf0500;
              text-decoration: none;
              cursor: pointer;
            }
      
            .listen-show:hover {
              background-color: #000;
            }
      
            .visit-website {
              width: 100%;
              background-color: #cf0500;
              color: #fff;
              font-weight: 600;
              padding: 8px 16px;
              margin-top: 30px;
              border-radius: 5px;
              font-size: 24px;
              display: inline-block;
              border: #cf0500;
              text-decoration: none;
              cursor: pointer;
            }
      
            .visit-website:hover {
              background-color: #000;
            }
      
            hr {
              border: none;
              height: 0.5px;
              background-color: #d6d5d5;
              margin: 50px 0;
            }
      
            .be-a-podcaster {
              text-align: center;
            }
      
            .be-a-podcaster > hr {
              border: none;
              height: 0.5px;
              background-color: #d6d5d5;
              margin: 35px 0;
            }
      
            .logo {
              width: 120px;
            }
      
            .footer {
              background-color: #fafafa;
              text-align: center;
              color: #666666;
              border-radius: 8px;
              padding: 20px 0;
            }
      
            .footer > .social-icons > a {
              font-size: 12px;
            }
      
            .footer a {
              margin: 0 2px;
              font-size: 18px;
              font-style: normal;
              font-weight: 400;
              line-height: 20px;
              color: #1155cc;
              margin-bottom: 15px;
            }
      
            .footer p {
              margin: 0 5px;
              font-size: 12px;
              font-style: normal;
              font-weight: 400;
              line-height: 20px;
              color: #666666;
              margin: 10px;
            }
      
            .footer > p > a {
              font-size: 12px;
            }
      
            .footer-links {
              margin: 10px 0;
            }
      
            .footer-links > a {
              text-decoration: none;
              font-size: 12px;
              font-weight: bolder;
              line-height: 20px;
              color: #666666;
              margin: 10px;
            }
      
            .footer-links > a:hover {
              text-decoration: underline;
            }
            #podcast-jr {
              color: white !important;
            }
          </style>
        </head>
      
        <body>
          <div class="container">
            <div class="content">
              <div class="email-header">
                <a href="https://audiopitara.com/" target="_blank">
                  <img
                    src="https://audiopitara.s3.ap-south-1.amazonaws.com/Email-market-1-PLAY-STORE.jpg"
                    alt="Audio Pitara"
                    title="Audio Pitara"
                  />
                </a>
              </div>
              <div class="email-content">
                <header>
                  <h1>New Show Released!</h1>
                </header>
                <main>
                  <a href="[App Show Link]"
                    ><img class="poster" src="${showImage}" alt="${showName}"
                  /></a>
                  <h2 class="show-title">${showName}</h2>
                  <p class="description">${description}</p>
                  <!-- The Show Description should be ending in 4 lines with 4 dots. Here is a Example :<p> Welcome to "Veeran Khandhar," an enthralling audio book that unveils the mystery of ancient
                                      ruins untouched by human presence for millennia. In this gripping tale penned by Kasim
                                      Ansari and narrated by the captivating Deepak Yadav, a chance encounter near these desolate
                                      ruins sparks.....</p> -->
                  <a href="https://cms.audiopitara.com/feeds/${show_link}"
                    ><button class="listen-show">Listen Now</button></a
                  >
                </main>
                <!-- <a href="[App Show Link]"
                          ><button class="visit-website">Download our App</button></a
                        > -->
                <hr />
                <div class="be-a-podcaster">
                  <h2>In Search of Podcast Hosting?</h2>
                  <p>
                    Audio Pitara simplifies Podcast building, growth, and
                    monetization.
                  </p>
                  <a
                    href="https://audiopitara.com/be-a-podcaster/"
                    id="podcast-jr"
                    class="button"
                    >Start your Podcaster Journey Now</a
                  >
                </div>
              </div>
            </div>
            <div class="footer">
              <a href="https://audiopitara.com/"
                ><img
                  src="https://audiopitara.s3.ap-south-1.amazonaws.com/Audiopitara-Red-Logo-No-BG-Color-1.png"
                  class="logo"
              /></a>
              <p>Follow Us On:</p>
              <div class="social-icons">
                <a
                  href="https://www.facebook.com/audiopitara"
                  title="Follow Us Facebook"
                  >Facebook</a
                >
                <a
                  href="https://www.twitter.com/audiopitara/"
                  title="Follow Us Twitter"
                  >Twitter</a
                >
                <a
                  href="https://www.instagram.com/audiopitara/"
                  title="Follow Us Instagram"
                  >Instagram</a
                >
                <a
                  href="https://www.linkedin.com/showcase/audio-pitara/"
                  title="Follow Us LinkedIn"
                  >LinkedIn</a
                >
                <a
                  href="https://www.youtube.com/@audiopitara"
                  title="Follow Us Youtube"
                  >Youtube</a
                >
              </div>
              <div class="footer-links">
                <a href="https://audiopitara.com/terms-and-conditions/"
                  >Terms & Conditions</a
                >
                | <a href="https://audiopitara.com/privacy-policy/">Privacy Policy</a>
              </div>
              <p>
                Contact support:
                <a href="mailto:support@audiopitara.com">support@audiopitara.com</a>
              </p>
            </div>
          </div>
        </body>
      </html>`,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent: ' + info.response);
    res.json({ status: 1, status_code: 200, message: 'Email Sent Successfully' });

  } catch (error) {
    console.error(error);
  }
};

const EpisodeEmail = async (req, res) => {
  try {
    const { email, showImage, showName, description, ep_name, ep_desc, show_link } = req.body;

    const transporter = nodemailer.createTransport({
      host: 'smtp.hostinger.com',

      auth: {
        user: 'notifications@audiopitara.com',
        pass: 'Channel176@2024',
      },
    });

    // Email options
    const mailOptions = {
      from: 'Audio Pitara <notifications@audiopitara.com>',
      bcc: email,
      subject: `${ep_name} is Released!`,
      html: `<!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <title>${ep_name} is released.</title>
          <style>
            /* Styles for the email */
            body {
              margin: 0;
              padding: 0;
              font-family: "Arial", sans-serif;
              background-color: #f4f4f4;
            }
      
            .container {
              width: 100%;
              max-width: 580px;
              margin: 20px auto;
              background-color: #ffffff;
              border-radius: 8px;
              box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
              border: 0.2px solid #d6d5d5;
            }
            .poster {
              position: relative !important;
              cursor: pointer !important;
              outline: 0 !important;
              max-width: 100% !important;
              border-top-right-radius: 8px !important;
              border-top-left-radius: 8px !important;
            }
      
            .email-header {
              text-align: center;
              margin-bottom: 20px;
            }
      
            .email-header img {
              max-width: 580px;
              border-top-right-radius: 8px;
              border-top-left-radius: 8px;
            }
      
            .content > h1 {
              margin-top: 50px;
              text-align: center;
            }
      
            .content > .guideline-message {
              text-align: center;
            }
      
            .logo {
              text-align: center;
              margin-bottom: 20px;
            }
      
            .logo img {
              max-width: 150px;
            }
      
            h1 {
              color: #333333;
            }
      
            .content,
            h1,
            p {
              margin: 0 0 20px 0;
            }
      
            .show-title {
              font-size: 24px;
              margin-bottom: 8px;
            }
      
            .email-content {
              margin: 25px;
            }
      
            .email-content > h1 {
              text-align: center;
            }
      
            header h1 {
              text-align: center;
              color: #333;
            }
      
            .episode-details > p {
              font-size: 14px;
            }
      
            .episode-info {
              display: flex;
              margin-top: 20px;
            }
      
            main > a > img {
              width: 530px;
              height: auto;
              border-radius: 4px;
            }
      
            .episode-info img {
              width: 200px;
              height: auto;
              border-radius: 4px;
              margin-right: 20px;
            }
      
            .episode-details h2 {
              color: #333;
            }
      
            .episode-details p {
              color: #666;
            }
      
            .button {
              display: inline-block;
              padding: 8px 16px;
              background-color: #cf0500;
              color: #fff;
              text-decoration: none;
              border-radius: 4px;
            }
      
            .button:hover {
              background-color: #000;
            }
      
            .otp {
              background-color: #cf0500;
              color: #fff;
              font-weight: 600;
              padding: 8px 16px;
              border-radius: 5px;
              font-size: 26px;
              display: inline-block;
              letter-spacing: 4px;
            }
      
            .description {
              color: #959595 !important;
              margin-top: 0px !important;
              margin-bottom: 24px !important;
              line-height: 1.5 !important;
              font-size: 20px !important;
              color: #959595 !important;
            }
      
            .listen-show {
              width: 100%;
              background-color: #cf0500;
              color: #fff;
              font-weight: 600;
              padding: 8px 16px;
              border-radius: 5px;
              font-size: 18px;
              display: inline-block;
              border: #cf0500;
              text-decoration: none;
              cursor: pointer;
            }
      
            .listen-show:hover {
              background-color: #000;
            }
      
            .visit-website {
              width: 100%;
              background-color: #cf0500;
              color: #fff;
              font-weight: 600;
              padding: 8px 16px;
              margin-top: 30px;
              border-radius: 5px;
              font-size: 24px;
              display: inline-block;
              border: #cf0500;
              text-decoration: none;
              cursor: pointer;
            }
      
            .visit-website:hover {
              background-color: #000;
            }
      
            hr {
              border: none;
              height: 0.5px;
              background-color: #d6d5d5;
              margin: 50px 0;
            }
      
            .be-a-podcaster {
              text-align: center;
            }
      
            .be-a-podcaster > hr {
              border: none;
              height: 0.5px;
              background-color: #d6d5d5;
              margin: 35px 0;
            }
      
            .logo {
              width: 120px;
            }
      
            .footer {
              background-color: #fafafa;
              text-align: center;
              color: #666666;
              border-radius: 8px;
              padding: 20px 0;
            }
      
            .footer > .social-icons > a {
              font-size: 12px;
            }
      
            .footer a {
              margin: 0 2px;
              font-size: 18px;
              font-style: normal;
              font-weight: 400;
              line-height: 20px;
              color: #1155cc;
              margin-bottom: 15px;
            }
      
            .footer p {
              margin: 0 5px;
              font-size: 12px;
              font-style: normal;
              font-weight: 400;
              line-height: 20px;
              color: #666666;
              margin: 10px;
            }
      
            .footer > p > a {
              font-size: 12px;
            }
      
            .footer-links {
              margin: 10px 0;
            }
      
            .footer-links > a {
              text-decoration: none;
              font-size: 12px;
              font-weight: bolder;
              line-height: 20px;
              color: #666666;
              margin: 10px;
            }
      
            .footer-links > a:hover {
              text-decoration: underline;
            }
            #podcast-jr {
              color: white !important;
            }
          </style>
        </head>
      
        <body>
          <div class="container">
            <div class="content">
              <div class="email-header">
                <a href="https://audiopitara.com/" target="_blank">
                  <img
                    src="https://audiopitara.s3.ap-south-1.amazonaws.com/Email-market-1-PLAY-STORE.jpg"
                    alt="Audio Pitara"
                    title="Audio Pitara"
                  />
                </a>
              </div>
              <div class="email-content">
                <header>
                  <h1>New Episode Released!</h1>
                </header>
                <main>
                  <a href="[App Show Link]"
                    ><img class="poster" src="${showImage}" alt="${ep_name}"
                  /></a>
                  <h2 class="show-title">${ep_name}</h2>
                  <p class="description">${ep_desc}</p>
                  <!-- The Show Description should be ending in 4 lines with 4 dots. Here is a Example :<p> Welcome to "Veeran Khandhar," an enthralling audio book that unveils the mystery of ancient
                                      ruins untouched by human presence for millennia. In this gripping tale penned by Kasim
                                      Ansari and narrated by the captivating Deepak Yadav, a chance encounter near these desolate
                                      ruins sparks.....</p> -->
                  <a href="https://cms.audiopitara.com/feeds/${show_link}"
                    ><button class="listen-show">Listen Now</button></a
                  >
                </main>
                <!-- <a href="[App Show Link]"
                          ><button class="visit-website">Download our App</button></a
                        > -->
                <hr />
                <div class="be-a-podcaster">
                  <h2>In Search of Podcast Hosting?</h2>
                  <p>
                    Audio Pitara simplifies Podcast building, growth, and
                    monetization.
                  </p>
                  <a
                    href="https://audiopitara.com/be-a-podcaster/"
                    id="podcast-jr"
                    class="button"
                    >Start your Podcaster Journey Now</a
                  >
                </div>
              </div>
            </div>
            <div class="footer">
              <a href="https://audiopitara.com/"
                ><img
                  src="https://audiopitara.s3.ap-south-1.amazonaws.com/Audiopitara-Red-Logo-No-BG-Color-1.png"
                  class="logo"
              /></a>
              <p>Follow Us On:</p>
              <div class="social-icons">
                <a
                  href="https://www.facebook.com/audiopitara"
                  title="Follow Us Facebook"
                  >Facebook</a
                >
                <a
                  href="https://www.twitter.com/audiopitara/"
                  title="Follow Us Twitter"
                  >Twitter</a
                >
                <a
                  href="https://www.instagram.com/audiopitara/"
                  title="Follow Us Instagram"
                  >Instagram</a
                >
                <a
                  href="https://www.linkedin.com/showcase/audio-pitara/"
                  title="Follow Us LinkedIn"
                  >LinkedIn</a
                >
                <a
                  href="https://www.youtube.com/@audiopitara"
                  title="Follow Us Youtube"
                  >Youtube</a
                >
              </div>
              <div class="footer-links">
                <a href="https://audiopitara.com/terms-and-conditions/"
                  >Terms & Conditions</a
                >
                | <a href="https://audiopitara.com/privacy-policy/">Privacy Policy</a>
              </div>
              <p>
                Contact support:
                <a href="mailto:support@audiopitara.com">support@audiopitara.com</a>
              </p>
            </div>
          </div>
        </body>
      </html>`,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent: ' + info.response);
    res.json({ status: 1, status_code: 200, message: 'Email Sent Successfully' });

  } catch (error) {
    console.error(error);
  }
};

const Podcast = async (req, res) => {
  try {
    const { email, username } = req.body;
    console.log(username);

    const transporter = nodemailer.createTransport({
      host: 'smtp.hostinger.com',

      auth: {
        user: 'podcast@audiopitara.com',
        pass: 'Channel176@2024',
      },
    });

    // Email options
    const mailOptions = {
      from: 'podcast@audiopitara.com',
      to: [email, 'podcast@audiopitara.com'],
      subject: 'Your Podcasting Journey Begins!',
      html: `<!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Audio Pitara - Podcaster Enrollment</title>
          <style>
            body {
              font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
              background-color: #f4f4f4;
              margin: 0;
              padding: 0;
            }
            .container {
              max-width: 600px;
              margin: 30px auto;
              background-color: #fff;
              padding: 20px;
              border-radius: 10px;
              border: 1px solid #ddd; /* Added border */
              box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
            }
            .divider {
              border-top: 2px solid #d80000;
              margin: 20px 0;
            }
            h1 {
              color: #333;
              text-align: center;
            }
            h2 {
              color: #333;
            }
            p {
              color: #666;
              line-height: 1.6;
              text-align: justify;
            }
            ul {
              color: #666;
              line-height: 1.6;
              padding-left: 20px;
            }
            a {
              color: #3498db;
              text-decoration: none;
            }
            a:hover {
              text-decoration: underline;
            }
            .logo {
              text-align: center;
              margin-bottom: 40px;
            }
            .logo img {
              max-width: 150px;
              height: auto;
              display: block;
              margin: 0 auto;
            }
            .cta-button {
              display: inline-block;
              padding: 10px 20px;
              background-color: #3498db;
              color: #fff;
              text-decoration: none;
              border-radius: 5px;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="logo">
              <img
                src="https://wordpress.audiopitara.com/wp-content/uploads/Audiopitara-Red-Logo-No-BG-Color-1.png"
                alt="Audio Pitara Logo"
              />
            </div>
            <h1>Your Podcast Journey Begins Now!</h1>
            <div class="divider"></div>
            <h2>Namaste ${username},</h2>
            <br />
            <p>
              Thank you for expressing your interest in becoming a podcaster with
              Audio Pitara! We're thrilled to have you on board. Your filled details
              have been received, and our dedicated Podcaster Enrollment Team is
              currently reviewing your information.
            </p>
            <p>
              The final step to kickstart your podcasting adventure is to share a
              voice sample with us. This step is crucial to ensure the best audio
              quality and set the stage for your podcasting success.
            </p>
            <br />
            <p>Here's what you need to do:</p>
            <ul>
              <li>
                Record a brief voice sample that showcases your podcasting style and
                content.
              </li>
              <li>
                  Upload your voice sample to Google Drive and then share the Drive link with us at <a href="mailto:content@audiopitara.com">content@audiopitara.com</a>. Please use the subject line: "Podcaster Voice Sample - [Your Name]."
              </li>
            </ul>
            <br />
            <p>How to record your voice sample? - <a href="https://wordpress.audiopitara.com/wp-content/uploads/Audiopitara-Voice-Sample-Guide.pdf" download="Voice Sample Guide.pdf" target="_blank">Download Voice Sample Guide<a></p>
            <br/>
            <p>
              Once we receive your voice sample, our team will work diligently to
              review it and provide feedback promptly. We're here to support you at
              every step of the way.
            </p>
            <p>
              If you have any questions or need assistance, feel free to reach out to
              our Support Team at
              <a href="mailto:support@audiopitara.com">support@audiopitara.com</a>.
              We're more than happy to help you on your podcasting journey.
            </p>
            <p>
              Thank you for choosing Audio Pitara. We look forward to hearing your
              incredible voice and ideas!
            </p>
            <br />
            <p>Best Regards,<br />Audio Pitara Team<br />+91 7304793473</p>
          </div>
        </body>
      </html>`,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent: ' + info.response);
    res.json({ status: 1, status_code: 200, message: 'Email Sent Successfully' });

  } catch (error) {
    console.error(error);
  }
};


module.exports = {
  MobileOtp,
  EmailOtp,
  verifyOtp,
  signOtp,
  verify,
  ResetOtp,
  LoginEmail,
  SignupEmail,
  ShowEmail,
  EpisodeEmail,
  Podcast
};