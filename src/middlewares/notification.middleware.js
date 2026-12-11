const axios = require('axios');
const nodemailer = require('nodemailer');
const sendGlobalNotification = async (registrationIds, notificationPayload) => {
  try {
    const fcmServerKey = 'AAAAPWUdc18:APA91bE_vQatZRFPdB69Ar7EV2M78nxZllsEMQc0lTitrxXZRTUxoU6xpEJ3fPDIGC3qfSuUC897CbqZg4yzD7dXYzc09yleU2pL6T4YQ9pcJX9jrT4JtHiSJa2WjxiiPFphQwNzFUQH';
    const fcmEndpoint = 'https://fcm.googleapis.com/fcm/send';

    const axiosConfig = {
      headers: {
        'Authorization': `Bearer ${fcmServerKey}`,
        'Content-Type': 'application/json'
      }
    };

    const payload = {
      registration_ids: registrationIds,
      ...notificationPayload
    };

    const response = await axios.post(fcmEndpoint, payload, axiosConfig);

    if (response.status === 200) {
      console.log('Notification Sent Successfully');
    } else {
      throw new Error(`Failed to send Notification`);
    }
  } catch (error) {
    console.error('An error occurred:', error.message);
  }
};

//Email Notification Middleware
const EmailNotification = async (email, body, subject) => {
    try {
   
  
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
        subject: `${subject}`,
        html: `<!doctype html><html lang="en-US">
          
          <head>
              <meta content="text/html; charset=utf-8" http-equiv="Content-Type" />
              <title>Send Otp</title>
              <meta name="description" content="Reset Password Email Template.">
              <style type="text/css">
                  a:hover {
                      text-decoration: underline !important;
                  }
          
              </style>
          </head>
          
          <body marginheight="0" topmargin="0" marginwidth="0" style="margin: 0px; background-color: #f2f3f8;" leftmargin="0">
              <table cellspacing="0" border="0" cellpadding="0" width="100%" bgcolor="#f2f3f8"
                  style="@import url(https://fonts.googleapis.com/css?family=Rubik:300,400,500,700|Open+Sans:300,400,600,700); font-family: 'Open Sans', sans-serif;">
                  <tr>
                      <td>
                          <table style="background-color: #000000; max-width:670px; margin:0 auto;" width="100%" border="0"
                              align="center" cellpadding="0" cellspacing="0">
                              <tr>
                                  <td style="height:80px;">&nbsp;</td>
                              </tr>
                              <tr>
                                  <td style="text-align:center;"><a  title="logo"
                                          target="_blank"><img width="60"
                                              src="https://audiopitara.com/wp-content/uploads/2023/03/Audiopitara-Logo-White-with-Tagline.png"
                                              title="logo" alt="logo"></a></td>
                              </tr>
                              <tr>
                                  <td style="height:20px;">&nbsp;</td>
                              </tr>
                              <tr>
                                  <td>
                                      <container class = "card">
                                          <table width="95%" border="0" align="center" cellpadding="0" cellspacing="0"
                                          style="max-width:670px;background:#340f0f30; border-radius:3px; text-align:center;-webkit-box-shadow:0 6px 18px 0 rgba(0,0,0,.06);-moz-box-shadow:0 6px 18px 0 rgba(0,0,0,.06);box-shadow:0 6px 18px 0 rgba(0,0,0,.06);">
                                          <tr>
                                              <td style="height:40px;">&nbsp;</td>
                                          </tr>
                                          
                                          <tr>
                                              
                                              <td style="padding:0 35px;">
                                                  <h1
                                                      style="color:#ffffff; font-weight:500; margin:0;font-size:32px;font-family:'Rubik',sans-serif;">
                                                    ${body}</h1><span
                                                      style="display:inline-block; vertical-align:middle; margin:29px 0 26px; border-bottom:1px solid #cecece; width:100px;"></span>
                                                  <p style="color:#455056; font-size:15px;line-height:24px; margin:0;">Use the
                                                      above code for verfication purpose .</p><a href="javascript:void(0);"
                                                      style="background:#e22020;text-decoration:none !important; font-weight:500; margin-top:35px; color:#fff;text-transform:uppercase; font-size:14px;padding:10px 24px;display:inline-block;border-radius:50px;">Resend Code</a>
                                              </td>
                                              
                                          </tr>
                                          <tr>
                                              <td style="height:40px;">&nbsp;</td>
                                          </tr>
                                      </table>
                                      </container>
                          
                                  </td>
                              <tr>
                                  <td style="height:20px;">&nbsp;</td>
                              </tr>
                              <tr>
                                  <td style="text-align:center;">
                                      <p
                                          style="font-size:14px; color:rgba(69, 80, 86, 0.7411764705882353); line-height:18px; margin:0 0 0;">
                                          &copy; <strong>audiopitara.com</strong></p>
                                  </td>
                              </tr>
          
                              <tr>
                                  <td style="height:80px;">&nbsp;</td>
                              </tr>
                          </table>
                      </td>
                  </tr>
              </table>
          </body>
          
          </html>`,
      };
  
      // Send email
      const info = await transporter.sendMail(mailOptions);
      console.log('Email sent: ' + info.response);
    //   res.json({ status: 1, status_code: 200, message: 'Email Sent Successfully' });
  
    } catch (error) {
      console.error(error);
    }
  };

module.exports = {
    sendGlobalNotification,
    EmailNotification
}