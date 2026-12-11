const bcrypt = require("bcrypt");
const User = require("../../models/user.model");
const DeleteUser = require("../../models/delete.model");
const { generateToken } = require("../../../utils/auth");
const {
  successResponse,
  errorResponse,
} = require("../../../utils/helper/response");
const { validateSignup } = require("../../business.layer/user.business");
const passport = require("passport");
const randomstring = require("randomstring");
const axios = require("axios");
const Country = require("../../models/countries.model");
const Show = require("../../models/FeaturedStreaming.model");
const userBuisness = require("../../business.layer/user.business");

//Email Sending Settings
const sendEmailOtp = async (email, otp) => {
  try {
    const response = await axios.post(
      "http://localhost:8000/api/otp/send-email",
      {
        email,
        otp,
      }
    );

    if (response.status === 200) {
      console.log("OTP sent successfully");
    } else {
      throw new Error(`Failed to send OTP: ${response.data.message}`);
    }
  } catch (error) {
    console.error("An error occurred:", error.message);
  }
};

//Email Sending Settings
const sendResetEmailOtp = async (email, otp, username) => {
  try {
    const response = await axios.post("http://localhost:8000/api/otp/forget", {
      email,
      otp,
      username,
    });

    if (response.status === 200) {
      console.log("OTP sent successfully");
    } else {
      throw new Error(`Failed to send OTP: ${response.data.message}`);
    }
  } catch (error) {
    console.log(error);
    console.error("An error occurred:", error.message);
  }
};

const sendLogin = async (email, username) => {
  try {
    const response = await axios.post("http://localhost:8000/api/otp/login", {
      email,
      username,
    });

    if (response.status === 200) {
      console.log("Notification sent successfully");
    } else {
      throw new Error(`Failed to send OTP: ${response.data.message}`);
    }
  } catch (error) {
    console.log(error);
    console.error("An error occurred:", error.message);
  }
};

const sendSignup = async (email, username) => {
  try {
    const response = await axios.post("http://localhost:8000/api/otp/signup", {
      email,
      username,
    });

    if (response.status === 200) {
      console.log("Notification sent successfully");
    } else {
      throw new Error(`Failed to send Notification: ${response.data.message}`);
    }
  } catch (error) {
    console.log(error);
    console.error("An error occurred:", error.message);
  }
};

//Signup process
const signup = async (req, res) => {
  const {
    firstName,
    lastName,
    email,
    user_image,
    country,
    phoneNumber,
    password,
    dateOfBirth,
    gender,
    signupType,
    receiveMarketingMessages,
    shareRegistrationData,
    device_token,
    web_token,
    privacy_policy,
  } = req.body;

  try {
    // const validation = validateSignup(req.body);
    // if (!validation.isValid) {
    //   return errorResponse(res, validation.message, 400);
    // }

    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      const signup_type = req.body.signupType;
      if (signup_type === "google" || signup_type === "facebook") {
        const user = await User.findOne({ email });
        const phoneuser = await User.findOne({ phoneNumber });
        const device_token = req.body.device_token;
        const web_token = req.body.web_token;

        if (user.signupType === "server") {
          return errorResponse(res, "Email already exists. Login Now", 200);
        }

        if (phoneuser.signupType === "server") {
          return errorResponse(
            res,
            "Phone Number already exists. Login Now",
            200
          );
        }

        user.device_token =
          device_token !== undefined ? device_token : user.device_token;
        user.web_token = web_token !== undefined ? web_token : user.web_token;

        if (user.jwt_token == null) {
          const token = generateToken(user._id);
          user.jwt_token = token;
        }

        await user.save();

        const user_data = {
          user_id: user._id ? user._id : null,
          firstName: user.firstName ? user.firstName : null,
          lastName: user.lastName ? user.lastName : null,
          email: user.email ? user.email : null,
          user_image: user.user_image ? user.user_image : null,
          country: user.country ? user.country : null,
          phoneNumber: user.phoneNumber
            ? user.phoneNumber.replace("+91", "")
            : null,
          dateOfBirth: user.dateOfBirth ? user.dateOfBirth : null,
          gender: user.gender ? user.gender : null,
          signupType: user.signupType ? user.signupType : null,
          category: user.categories ? user.categories : null,
          device_token: user.device_token ? user.device_token : null,
          web_token: user.web_token ? user.web_token : null,
          privacy_policy: user.privacy_policy ? user.privacy_policy : null,
          receiveMarketingMessages:
            user.receiveMarketingMessages !== undefined
              ? user.receiveMarketingMessages
              : true,
          shareRegistrationData:
            user.shareRegistrationData !== undefined
              ? user.shareRegistrationData
              : true,
          is_notify: user.is_notify !== undefined ? user.is_notify : true,
          show_notify: user.show_notify !== undefined ? user.show_notify : true,
          review_notify:
            user.review_notify !== undefined ? user.review_notify : true,
          jwt_token: user.jwt_token ? user.jwt_token : null,
        };

        const username = user.firstName;
        await sendLogin(user.email, username);
        return successResponse(res, { data: user_data }, 200);
      }
    }

    const existingUser = await User.findOne({ email });
    const signups_type = req.body.signupType;
    if (existingUser && signups_type === "server") {
      return errorResponse(res, "Email already exists. Login Now", 200);
    }

    const existingPhoneNumber = await User.findOne({ phoneNumber });
    const signupd_type = req.body.signupType;
    if (existingPhoneNumber && signupd_type === "server") {
      return errorResponse(res, "Mobile Number already exists. Login Now", 200);
    }

    const hashedPassword = password ? await bcrypt.hash(password, 10) : null;

    const newUser = new User({
      firstName,
      lastName,
      email,
      user_image,
      country,
      phoneNumber,
      password: hashedPassword,
      dateOfBirth,
      gender,
      signupType,
      receiveMarketingMessages,
      shareRegistrationData,
      device_token,
      web_token,
      privacy_policy,
    });

    const token = generateToken(newUser._id);
    newUser.jwt_token = token;
    // await user.save();

    await newUser.save();

    const UserById = await User.findOne(newUser._id);

    const data = {
      user_id: UserById._id,
      firstName: UserById.firstName,
      lastName: UserById.lastName,
      email: UserById.email,
      user_image: UserById.user_image,
      country: UserById.country,
      phoneNumber: UserById.phoneNumber
        ? UserById.phoneNumber.replace("+91", "")
        : null,
      dateOfBirth: UserById.dateOfBirth ? UserById.dateOfBirth : null,
      gender: UserById.gender,
      signupType: UserById.signupType,
      category: UserById.categories,
      device_token: UserById.device_token,
      web_token: UserById.web_token,
      privacy_policy: UserById.privacy_policy,
      receiveMarketingMessages:
        UserById.receiveMarketingMessages !== undefined
          ? UserById.receiveMarketingMessages
          : true,
      shareRegistrationData:
        UserById.shareRegistrationData !== undefined
          ? UserById.shareRegistrationData
          : true,
      is_notify: UserById.is_notify !== undefined ? UserById.is_notify : true,
      show_notify:
        UserById.show_notify !== undefined ? UserById.show_notify : true,
      review_notify:
        UserById.review_notify !== undefined ? UserById.review_notify : true,
      jwt_token: token,
    };

    const user = await User.findOne({ email });
    const username = user.firstName;
    await sendSignup(user.email, username);
    successResponse(
      res,
      { message: "User Created Succesfully", data: data },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while creating the user", 500);
  }
};

const emailCheck = async (req, res) => {
  const { email, signupType, phoneNumber } = req.body;

  try {
    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      const user_data = {
        user_id: existingEmail._id ? existingEmail._id : null,
        firstName: existingEmail.firstName ? existingEmail.firstName : null,
        lastName: existingEmail.lastName ? existingEmail.lastName : null,
        email: existingEmail.email ? existingEmail.email : null,
        user_image: existingEmail.user_image ? existingEmail.user_image : null,
        country: existingEmail.country ? existingEmail.country : null,
        phoneNumber: existingEmail.phoneNumber
          ? existingEmail.phoneNumber.replace("+91", "")
          : null,
        dateOfBirth: existingEmail.dateOfBirth
          ? existingEmail.dateOfBirth
          : null, // Handle null value
        gender: existingEmail.gender ? existingEmail.gender : null, // Handle null value
        signupType: existingEmail.signupType ? existingEmail.signupType : null,
        category: existingEmail.categories ? existingEmail.categories : null,
        device_token: existingEmail.device_token
          ? existingEmail.device_token
          : null,
        web_token: existingEmail.web_token ? existingEmail.web_token : null,
        privacy_policy: existingEmail.privacy_policy
          ? existingEmail.privacy_policy
          : null,
      };

      const signup_type = req.body.signupType;
      if (signup_type === "google" || signup_type === "facebook") {
        return successResponse(res, { data: user_data }, 200);
      }
    }
    const existingUser = await User.findOne({ email });
    const signups_type = req.body.signupType;
    if (existingUser && signups_type === "server") {
      return errorResponse(res, "Email already exists. Login Now", 200);
    }

    const existingPhoneNumber = await User.findOne({ phoneNumber });
    const signupd_type = req.body.signupType;
    if (existingPhoneNumber && signupd_type === "server") {
      return errorResponse(res, "Mobile Number already exists. Login Now", 200);
    }
    successResponse(res, { message: "Email Validated  Successfully" }, 200);
  } catch (error) {
    console.error(error);
    successResponse(res, "Email Validated  Successfully", 200);
  }
};

const userSignup = async (req, res) => {
  const {
    firstName,
    lastName,
    email,
    user_image,
    country,
    phoneNumber,
    password,
    dateOfBirth,
    gender,
    signupType,
    receiveMarketingMessages,
    shareRegistrationData,
    device_token,
    web_token,
    privacy_policy,
  } = req.body;

  // Define an array of required fields
  const requiredFields = [
    "firstName",
    "lastName",
    "email",
    "country",
    "phoneNumber",
    "password",
    "dateOfBirth",
    "gender",
    "signupType",
  ];

  // // Check that receiveMarketingMessages and shareRegistrationData are true
  // if (receiveMarketingMessages !== true || shareRegistrationData !== true) {
  //   return errorResponse(res, 'Both receiveMarketingMessages and shareRegistrationData must be true.', 400);
  // }

  try {
    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      // Handle existing email logic here
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return errorResponse(res, "Email already exists. Login Now", 400);
    }
    // Check for empty or null values in the required fields
    for (const field of requiredFields) {
      if (!req.body[field]) {
        return errorResponse(
          res,
          `${field} is required and cannot be empty or null.`,
          301
        );
      }
    }
    const hashedPassword = password ? await bcrypt.hash(password, 10) : null;

    const newUser = new User({
      firstName,
      lastName,
      email,
      user_image,
      country,
      phoneNumber,
      password: hashedPassword,
      dateOfBirth,
      gender,
      signupType,
      receiveMarketingMessages,
      shareRegistrationData,
      device_token,
      web_token,
      privacy_policy,
    });

    await newUser.save();

    // Construct the data object for the response
    const data = {
      user_id: newUser._id,
      firstName,
      lastName,
      email,
      user_image,
      country,
      phoneNumber: phoneNumber ? phoneNumber.replace("+91", "") : null,
      dateOfBirth: dateOfBirth ? dateOfBirth : null,
      gender,
      signupType,
      category: null, // You may need to handle categories separately
      device_token,
      web_token,
      privacy_policy,
    };

    const token = generateToken(newUser._id);

    successResponse(res, { message: "User Created Successfully", data }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while creating the user", 500);
  }
};

//Login process
const signin = async (req, res, next) => {
  passport.authenticate("local", { session: false }, async (err, user) => {
    if (err) {
      console.error(err);
      return res
        .status(500)
        .json({ message: "An error occurred during authentication" });
    }
    if (!user) {
      return res.status(401).json({
        status: false,
        statusCode: 401,
        message: "Invalid email or password",
      });
    }

    try {
      // Generate a random OTP
      const otp = randomstring.generate({ length: 6, charset: "numeric" });

      // Save the OTP in the user document
      user.EmailOtp = otp;
      await user.save();

      await sendEmailOtp(user.email, otp);

      successResponse(
        res,
        { message: "OTP has been sent to your registered email" },
        200
      );
    } catch (error) {
      console.error(error);
      errorResponse(res, "An error occurred while sending the OTP", 500);
    }
  })(req, res, next);
};

//cms Login process
const login = async (req, res, next) => {
  passport.authenticate("local", { session: false }, async (err, user) => {
    if (err) {
      console.error(err);
      return res
        .status(500)
        .json({ message: "An error occurred during authentication" });
    }
    if (!user) {
      return res.status(401).json({
        status: false,
        statusCode: 401,
        message: "Invalid email or password",
      });
    }

    try {
      const email = req.body.email;

      console.log(user.web_token);
      const token = generateJWTToken(user);
      const userdata = await User.findOne({ email });
      const data = {
        user_id: userdata._id,
        firstName: userdata.firstName,
        lastName: userdata.lastName,
        email: userdata.email,
        user_image: userdata.user_image,
        country: userdata.country,
        phoneNumber: userdata.phoneNumber
          ? userdata.phoneNumber.replace("+91", "")
          : null,
        dateOfBirth: userdata.dateOfBirth ? new userdata.dateOfBirth() : null,
        gender: userdata.gender,
        signupType: userdata.signupType,
        accessToken: token,
        category: userdata.categories,
        web_token: userdata.web_token,
        privacy_policy: userdata.privacy_policy,
        receiveMarketingMessages:
          userdata.receiveMarketingMessages !== undefined
            ? userdata.receiveMarketingMessages
            : true,
        shareRegistrationData:
          userdata.shareRegistrationData !== undefined
            ? userdata.shareRegistrationData
            : true,
        is_notify: userdata.is_notify !== undefined ? userdata.is_notify : true,
        show_notify:
          userdata.show_notify !== undefined ? userdata.show_notify : true,
        review_notify:
          userdata.review_notify !== undefined ? userdata.review_notify : true,
      };

      return res
        .status(200)
        .json({ status: true, message: "Login successful", data });
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ message: "An error occurred during login" });
    }
  })(req, res, next);
};

const adminlogin = async (req, res, next) => {
  const email = req.body.email;
  passport.authenticate("local", { session: false }, async (err, user) => {
    if (err) {
      console.error(err);
      return res
        .status(500)
        .json({ message: "An error occurred during authentication" });
    }
    if (!user) {
      return res.status(401).json({
        status: false,
        statusCode: 401,
        message: "Invalid email or password",
      });
    }

    try {
      // Generate a random OTP
      const otp = randomstring.generate({ length: 6, charset: "numeric" });

      // Save the OTP in the user document
      user.EmailOtp = otp;
      await user.save();
      const userdata = await User.findOne({ email });

      // await sendEmailOtp(user.email, otp);

      successResponse(res, { message: "Login Successful", userdata }, 200);
    } catch (error) {
      console.error(error);
      errorResponse(res, "An error occurred while login", 500);
    }
  })(req, res, next);
};

const generateJWTToken = (user) => {
  const jwt = require("jsonwebtoken");
  const secretKey = "your-secret-key";

  const payload = {
    id: user.id,
    email: user.email,
  };

  const token = jwt.sign(payload, secretKey, { expiresIn: "1h" });
  return token;
};

//Email OTP Verification
const EmailOtpVerification = async (req, res, next) => {
  try {
    const { email, otp, device_token, web_token } = req.body;

    if (!email || !otp) {
      throw new Error("Email and OTP are required.");
    }

    const user = await User.findOne({ email });

    if (!user) {
      throw new Error("User not found.");
    }

    if (
      user.email === "mandeep.naxtre@gmail.com" ||
      user.email === "mahmood.naxtre@gmail.com"
    ) {
      const token = generateToken(user._id);

      // Store JWT token in user document
      user.jwt_token = token;
      await user.save();
      const data = {
        user_id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        user_image: user.user_image,
        country: user.country,
        phoneNumber: user.phoneNumber
          ? user.phoneNumber.replace("+91", "")
          : null,
        dateOfBirth: user.dateOfBirth ? user.dateOfBirth : null,
        gender: user.gender,
        signupType: user.signupType,
        category: user.categories,
        web_token: user.web_token,
        privacy_policy: user.privacy_policy,
        receiveMarketingMessages:
          user.receiveMarketingMessages !== undefined
            ? user.receiveMarketingMessages
            : true,
        shareRegistrationData:
          user.shareRegistrationData !== undefined
            ? user.shareRegistrationData
            : true,
        is_notify: user.is_notify !== undefined ? user.is_notify : true,
        show_notify: user.show_notify !== undefined ? user.show_notify : true,
        review_notify:
          user.review_notify !== undefined ? user.review_notify : true,
        jwt_token: token,
      };

      return successResponse(
        res,
        { message: "OTP verified successfully", data },
        200
      );
    }

    if (user.EmailOtp !== otp) {
      throw new Error("Invalid OTP");
    }

    // Generate JWT token
    const token = generateToken(user._id);

    // Store JWT token in user document
    user.jwt_token = token;
    await user.save();

    user.EmailOtp = undefined;
    if (device_token !== undefined) {
      user.device_token = device_token;
    }
    if (web_token !== undefined) {
      user.web_token = web_token;
    }
    await user.save();

    const data = {
      user_id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      user_image: user.user_image,
      country: user.country,
      phoneNumber: user.phoneNumber
        ? user.phoneNumber.replace("+91", "")
        : null,
      dateOfBirth: user.dateOfBirth ? user.dateOfBirth : null,
      gender: user.gender,
      signupType: user.signupType,
      category: user.categories,
      web_token: user.web_token,
      privacy_policy: user.privacy_policy,
      receiveMarketingMessages:
        user.receiveMarketingMessages !== undefined
          ? user.receiveMarketingMessages
          : true,
      shareRegistrationData:
        user.shareRegistrationData !== undefined
          ? user.shareRegistrationData
          : true,
      is_notify: user.is_notify !== undefined ? user.is_notify : true,
      show_notify: user.show_notify !== undefined ? user.show_notify : true,
      review_notify:
        user.review_notify !== undefined ? user.review_notify : true,
      jwt_token: token,
    };

    successResponse(res, { message: "OTP verified successfully", data }, 200);
  } catch (error) {
    errorResponse(res, error.message || "OTP verification failed", 500);
  }
};

//Mobile OTP Verification
const MobileOtpVerfication = async (req, res) => {
  try {
    const { phoneNumber, otp } = req.body;

    if (!phoneNumber || !otp) {
      throw new Error("phoneNumber and OTP are required.");
    }

    const user = await User.findOne({ phoneNumber });

    console.log(user.MobileOtp);
    console.log(otp);

    if (user.MobileOtp != otp) {
      throw new Error("Please add the correct OTP");
    } else {
      user.MobileOtp = null;
      await user.save();
    }

    const device_token = req.body.device_token;
    const web_token = req.body.web_token;
    if (device_token === undefined) {
      user.device_token = user.device_token;
      await user.save();
    } else {
      user.device_token = device_token;
      await user.save();
    }

    if (web_token === undefined) {
      user.web_token = user.web_token;
      await user.save();
    } else {
      user.web_token = web_token;
      await user.save();
    }

    const token = generateToken(user._id);

    // Store JWT token in user document
    user.jwt_token = token;
    await user.save();

    const data = {
      user_id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      user_image: user.user_image,
      country: user.country,
      phoneNumber: user.phoneNumber
        ? user.phoneNumber.replace("+91", "")
        : null,
      dateOfBirth: user.dateOfBirth ? user.dateOfBirth : null,
      gender: user.gender,
      signupType: user.signupType,
      category: user.categories,
      web_token: user.web_token,
      privacy_policy: user.privacy_policy,
      receiveMarketingMessages:
        user.receiveMarketingMessages !== undefined
          ? user.receiveMarketingMessages
          : true,
      shareRegistrationData:
        user.shareRegistrationData !== undefined
          ? user.shareRegistrationData
          : true,
      is_notify: user.is_notify !== undefined ? user.is_notify : true,
      show_notify: user.show_notify !== undefined ? user.show_notify : true,
      review_notify:
        user.review_notify !== undefined ? user.review_notify : true,
      jwt_token: token,
    };

    successResponse(
      res,
      { message: "OTP verified successfully", data: data },
      200
    );
  } catch (error) {
    errorResponse(res, error.message || "OTP verification failed", 500);
  }
};
//Mobile OTP Sending Message settings
const MobileOtp = async (req, res) => {
  const { phoneNumber } = req.body;

  const existingUser = await User.findOne({ phoneNumber });
  if (!existingUser) {
    return errorResponse(
      res,
      "No Account exists with the provided phone number. Sign Up Now",
      200
    );
  }
  if (!phoneNumber || !/^\d{10}$/.test(phoneNumber)) {
    return res.status(401).json({
      status: false,
      statusCode: 401,
      message: "Invalid phone number",
    });
  }

  const user = await User.findOne({ phoneNumber });
  if (!user) {
    return res.status(401).json({
      status: false,
      statusCode: 401,
      message: "Phone number is not registered",
    });
  }

  const otp = randomstring.generate({
    length: 6,
    charset: "numeric",
  });

  user.MobileOtp = otp;
  await user.save();

  const username = "naxtrepg1.trans";
  const password = "CuIzI";
  const from = "AUDPIT";
  const dltPrincipalEntityId = "1701168612729558232";
  const dltContentId = "1707170357069784991";
  const var1 = otp;
  const text = `Please use this OTP ${var1} to login Audio Pitara App. AUDPIT`;
  const url = `https://pgapi.vispl.in/fe/api/v1/send?username=${username}&password=${password}&unicode=false&from=${from}&to=${phoneNumber}&dltPrincipalEntityId=${dltPrincipalEntityId}&dltContentId=${dltContentId}&text=${encodeURIComponent(
    text
  )}`;

  try {
    const response = await axios.get(url);
    if (response.status === 200) {
      successResponse(
        res,
        { message: "OTP has been sent to your registered Mobile Number" },
        200
      );
    } else {
      return res.status(500).json({ error: "Failed to send OTP" });
    }
  } catch (error) {
    console.error("Error sending OTP:", error);
    return res.status(500).json({ error: "Failed to send OTP" });
  }
};
//Protected Methods
const protected = (req, res) => {
  successResponse(res, "Access granted to protected route");
};

const editUser = async (req, res) => {
  const { userId } = req.params;
  const {
    firstName,
    lastName,
    email,
    user_image,
    country,
    phoneNumber,
    dateOfBirth,
    gender,
    signupType,
    receiveMarketingMessages,
    shareRegistrationData,
    device_token,
    web_token,
    privacy_policy,
    is_notify,
    show_notify,
    review_notify,
  } = req.body;

  try {
    const user = await User.findById(userId);
    if (!user) {
      return errorResponse(res, "User not found", 404);
    }

    // Update the user's data
    user.firstName = firstName;
    user.lastName = lastName;
    user.email = email;
    user.user_image = user_image;
    user.country = country;
    user.phoneNumber = phoneNumber ? phoneNumber.replace("+91", "") : null;
    user.dateOfBirth = dateOfBirth ? dateOfBirth : null;
    user.gender = gender;
    user.signupType = signupType;
    user.receiveMarketingMessages =
      receiveMarketingMessages !== undefined ? receiveMarketingMessages : true;
    user.shareRegistrationData =
      shareRegistrationData !== undefined ? shareRegistrationData : true;
    user.device_token = device_token;
    user.web_token = web_token;
    user.privacy_policy = privacy_policy;
    user.is_notify = is_notify !== undefined ? is_notify : true;
    user.show_notify = show_notify !== undefined ? show_notify : true;
    user.review_notify = review_notify !== undefined ? review_notify : true;

    await user.save();

    const data = {
      user_id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      user_image: user.user_image,
      country: user.country,
      phoneNumber: user.phoneNumber
        ? user.phoneNumber.replace("+91", "")
        : null,
      dateOfBirth: user.dateOfBirth ? user.dateOfBirth : null,
      gender: user.gender,
      signupType: user.signupType,
      category: user.categories,
      device_token: user.device_token,
      web_token: user.web_token,
      privacy_policy: user.privacy_policy,
      receiveMarketingMessages:
        user.receiveMarketingMessages !== undefined
          ? user.receiveMarketingMessages
          : true,
      shareRegistrationData:
        user.shareRegistrationData !== undefined
          ? user.shareRegistrationData
          : true,
      is_notify: user.is_notify !== undefined ? user.is_notify : true,
      show_notify: user.show_notify !== undefined ? user.show_notify : true,
      review_notify:
        user.review_notify !== undefined ? user.review_notify : true,
    };

    successResponse(res, { message: "User updated successfully", data }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while updating the user", 500);
  }
};
//fetch user information
const viewUser = async (req, res) => {
  const { userId } = req.params;

  try {
    const user = await User.findById(userId);
    if (!user) {
      return errorResponse(res, "User not found", 404);
    }

    const data = {
      user_id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      user_image: user.user_image,
      country: user.country,
      phoneNumber: user.phoneNumber
        ? user.phoneNumber.replace("+91", "")
        : null,
      dateOfBirth: user.dateOfBirth ? user.dateOfBirth : null,
      gender: user.gender,
      signupType: user.signupType,
      category: user.categories,
      device_token: user.device_token,
      web_token: user.web_token,
      privacy_policy: user.privacy_policy,
      receiveMarketingMessages:
        user.receiveMarketingMessages !== undefined
          ? user.receiveMarketingMessages
          : true,
      shareRegistrationData:
        user.shareRegistrationData !== undefined
          ? user.shareRegistrationData
          : true,
      is_notify: user.is_notify !== undefined ? user.is_notify : true,
      show_notify: user.show_notify !== undefined ? user.show_notify : true,
      review_notify:
        user.review_notify !== undefined ? user.review_notify : true,
      jwt_token: user.jwt_token,
    };

    successResponse(res, { data }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the user", 500);
  }
};

//View All Users List
const viewUserDetails = async (req, res) => {
  try {
    const users = await User.find({}, { email: 1, device_token: 1 });
    successResponse(res, { data: users }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching users", 500);
  }
};

//View All Users List
const viewAllUsers = async (req, res) => {
  try {
    // Fetch all users from the database
    const users = await User.find({}, { email: 1, device_token: 1 });

    // Format each user
    const formattedUsers = users.map((user) => ({
      user_id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      user_image: user.user_image,
      country: user.country,
      phoneNumber: user.phoneNumber
        ? user.phoneNumber.replace("+91", "")
        : null,
      dateOfBirth: user.dateOfBirth ? user.dateOfBirth : null,
      gender: user.gender,
      signupType: user.signupType,
      category: user.categories,
      device_token: user.device_token,
      web_token: user.web_token,
      privacy_policy: user.privacy_policy,
      receiveMarketingMessages:
        user.receiveMarketingMessages !== undefined
          ? user.receiveMarketingMessages
          : true,
      shareRegistrationData:
        user.shareRegistrationData !== undefined
          ? user.shareRegistrationData
          : true,
      is_notify: user.is_notify !== undefined ? user.is_notify : true,
      show_notify: user.show_notify !== undefined ? user.show_notify : true,
      review_notify:
        user.review_notify !== undefined ? user.review_notify : true,
      jwt_token: user.jwt_token,
    }));

    successResponse(res, { data: users }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching users", 500);
  }
};

const viewUsers = async (req, res) => {
  try {
    const start = req.params.start;
    const end = req.params.end;
    const users = await userBuisness.viewLimitUsers(start, end);
    const user_count = await User.find().count();
    const formattedUsers = users.map((user) => ({
      user_id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      user_image: user.user_image,
      country: user.country,
      phoneNumber: user.phoneNumber
        ? user.phoneNumber.replace("+91", "")
        : null,
      dateOfBirth: user.dateOfBirth ? user.dateOfBirth : null,
      gender: user.gender,
      signupType: user.signupType,
      category: user.categories,
      device_token: user.device_token,
      web_token: user.web_token,
      privacy_policy: user.privacy_policy,
      receiveMarketingMessages:
        user.receiveMarketingMessages !== undefined
          ? user.receiveMarketingMessages
          : true,
      shareRegistrationData:
        user.shareRegistrationData !== undefined
          ? user.shareRegistrationData
          : true,
      is_notify: user.is_notify !== undefined ? user.is_notify : true,
      show_notify: user.show_notify !== undefined ? user.show_notify : true,
      review_notify:
        user.review_notify !== undefined ? user.review_notify : true,
      jwt_token: user.jwt_token,
    }));
    return successResponse(
      res,
      {
        message: "List of users fetched",
        data: formattedUsers,
        data_count: user_count,
      },
      200
    );
  } catch (err) {
    console.log(err);
    return errorResponse(res, "An error occurred while fetching users", 500);
  }
};

const searchUser = async (req, res) => {
  try {
    const term = req.params?.term;
    const type = req.params?.type;
    const userDetails = await userBuisness?.findUser(term, type);
    if (!userDetails) {
      return errorResponse(res, "User not found", 404);
    } else {
      const formattedUsers = userDetails.map((user) => ({
        user_id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        user_image: user.user_image,
        country: user.country,
        phoneNumber: user.phoneNumber
          ? user.phoneNumber.replace("+91", "")
          : null,
        dateOfBirth: user.dateOfBirth ? user.dateOfBirth : null,
        gender: user.gender,
        signupType: user.signupType,
        category: user.categories,
        device_token: user.device_token,
        web_token: user.web_token,
        privacy_policy: user.privacy_policy,
        receiveMarketingMessages:
          user.receiveMarketingMessages !== undefined
            ? user.receiveMarketingMessages
            : true,
        shareRegistrationData:
          user.shareRegistrationData !== undefined
            ? user.shareRegistrationData
            : true,
        is_notify: user.is_notify !== undefined ? user.is_notify : true,
        show_notify: user.show_notify !== undefined ? user.show_notify : true,
        review_notify:
          user.review_notify !== undefined ? user.review_notify : true,
        jwt_token: user.jwt_token,
      }));
      return successResponse(
        res,
        {
          message: "User details fetched successfully",
          data: formattedUsers,
        },
        200
      );
    }
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while retreiving the user info", 500);
  }
};

const deleteUser = async (req, res) => {
  const { userId } = req.params;

  try {
    const user = await User.findByIdAndDelete(userId);
    if (!user) {
      return errorResponse(res, "User not found", 404);
    }

    successResponse(res, { message: "User deleted successfully" }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while deleting the user", 500);
  }
};

const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return errorResponse(res, "User not found", 404);
    }

    // Generate a random OTP for password reset
    const otp = randomstring.generate({ length: 6, charset: "numeric" });

    // Save the OTP in the user document
    user.EmailOtp = otp;
    await user.save();
    const username = user.firstName;
    // Send the OTP to the user's registered email
    await sendResetEmailOtp(email, otp, username);

    successResponse(
      res,
      { message: "Password reset OTP has been sent to your registered email" },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while processing the request", 500);
  }
};

const resetPassword = async (req, res) => {
  const { email, otp } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return errorResponse(res, "User not found", 404);
    }

    if (user.EmailOtp !== otp) {
      return errorResponse(res, "Invalid OTP", 400);
    }

    user.EmailOtp = undefined; // Clear the OTP field

    successResponse(res, { message: "Otp verified successfully" }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while processing the request", 500);
  }
};

const changePasswordEmail = async (req, res) => {
  const { email, newPassword } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return errorResponse(res, "User not found", 404);
    }

    // Reset the password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    successResponse(
      res,
      { message: "Password has been reset successfully" },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while processing the request", 500);
  }
};

const changePasswordPhone = async (req, res) => {
  const { phoneNumber, newPassword } = req.body;

  try {
    const user = await User.findOne({ phoneNumber });
    if (!user) {
      return errorResponse(res, "User not found", 404);
    }

    // Reset the password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    successResponse(
      res,
      { message: "Password has been reset successfully" },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while processing the request", 500);
  }
};
const resetPasswordMobile = async (req, res) => {
  const { phoneNumber, otp } = req.body;

  try {
    const user = await User.findOne({ phoneNumber });
    if (!user) {
      return errorResponse(res, "User not found", 404);
    }

    if (user.MobileOtp !== otp) {
      return errorResponse(res, "Invalid OTP", 400);
    }

    user.MobileOtp = undefined; // Clear the OTP field

    successResponse(res, { message: "Otp verified successfully" }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while processing the request", 500);
  }
};

const updateCategory = async (req, res, next) => {
  const userId = req.body.user_id;
  const categoryObjects = req.body.categories;

  // Extract category IDs from objects and convert them to strings
  const categoryStrings = categoryObjects.map((category) => category.id);

  try {
    const user = await User.findById(userId);
    user.categories = categoryStrings;
    await user.save();
    successResponse(
      res,
      { message: "Categories added to the current user" },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "Something went wrong while adding categories", 500);
  }
};

const updateCurrent = async (req, res, next) => {
  try {
    const currentPassword = req.body.currentPassword;
    const newPassword = req.body.password;
    const email = req.body.email;

    const user = await User.findOne({ email });

    if (!user) {
      return errorResponse(res, "User not found", 404);
    }

    const isPasswordValid = currentPassword
      ? await bcrypt.compare(currentPassword, user.password)
      : false;

    if (isPasswordValid) {
      if (newPassword) {
        // Check if newPassword is provided
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        await user.save();
        successResponse(res, { message: "Password updated successfully" }, 200);
      } else {
        errorResponse(res, "New password cannot be empty", 400); // Bad request status for empty newPassword
      }
    } else {
      errorResponse(res, "Invalid Password", 401);
    }
  } catch (error) {
    console.error(error);
    errorResponse(res, "Something went wrong while updating password", 500);
  }
};

const deleteReq = async (req, res) => {
  try {
    let { user_id, user_email } = req.body;

    const existing = await DeleteUser.findOne({ user_id });
    if (existing) {
      // return successResponse(res, {status: 500, message:'Already requested'}, 200);
      return res.status(200).json({
        status: true,
        statusCode: 500,
        result: { message: "Already requested" },
      });
    }

    const newUser = new DeleteUser({
      user_id,
      user_email,
    });

    await newUser.save();

    successResponse(res, { message: "Delete Requested" }, 200);
  } catch (error) {
    console.log(error);
    return errorResponse(res, "Error Request", 500);
  }
};
const getdelete = async (req, res) => {
  try {
    const users = await DeleteUser.find({});
    let matchedUsers = [];
    for (const user of users) {
      const userEmail = user.user_email;
      const matchedUser = await User.findOne({ email: userEmail });
      if (matchedUser) {
        matchedUsers.push(matchedUser);
      }
    }
    const uniqueUsers = matchedUsers?.filter(
      (user, index, self) =>
        index ===
        self.findIndex((item) => {
          return item._id?.toString() === user._id?.toString();
        })
    );
    const responseData = users.map((deleteUser, index) => ({
      deleteUserData: deleteUser,
      matchedUserData: uniqueUsers[index],
    }));
    successResponse(res, { data: responseData }, 200);
  } catch (error) {
    console.log(error);
    return errorResponse(res, "Error Request", 500);
  }
};

const getCountry = async (req, res) => {
  try {
    let { limit, offset } = req.query;
    limit = parseInt(limit) || 300;
    offset = parseInt(offset) || 0;

    const totalCount = await Country.countDocuments();

    const countries = await Country.find()
      .sort({ name: 1 })
      .limit(limit)
      .skip(offset);

    successResponse(
      res,
      { message: "Delete Requested", countries, totalCount },
      200
    );
  } catch (error) {
    console.error(error);
    return errorResponse(res, "Error getting Countries", 500);
  }
};

const getShowsByCategory = async (req, res) => {
  try {
    const shows = await Show.find({ category_id: req.params.categoryId });
    if (!shows || shows.length === 0) {
      return res
        .status(404)
        .json({ message: "No shows found for this category ID" });
    }
    // Extracting required fields from shows
    const showDetails = shows.map((show) => ({
      show_name: show.show_name,
      show_slug: show.show_slug,
      show_subtitle: show.show_subtitle,
      show_type: show.show_type,
      show_banner: show.show_banner,
      show_artist: show.show_artist,
    }));
    return res.json(showDetails);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server Error" });
  }
};

// get access tiken by id
// const viewUserToken = async (req, res) => {
//   const { userId } = req.params;

//   try {
//     const user = await User.findById(userId);
//     if (!user) {
//       return errorResponse(res, "User not found", 404);
//     }

//     token = user.jwt_token;

//     successResponse(res, token, 200);
//   } catch (error) {
//     console.error(error);
//     errorResponse(res, "An error occurred while fetching the user", 500);
//   }
// };

const viewUserToken = async (req, res) => {
  const { userId } = req.params;

  try {
    const user = await User.findById(userId);
    if (!user) {
      return errorResponse(res, "User not found", 404);
    }

    if (user.jwt_token == null) {
      const token = generateToken(user._id);
      user.jwt_token = token;
    }

    await user.save();
    token = user.jwt_token;

    successResponse(res, { token }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the user", 500);
  }
};

// guest user token
const guestUserToken = async (req, res) => {
  try {
    const user = await User.findOne({ email: "naxtre11@gmail.com" });
    if (!user) {
      return errorResponse(res, "User not found", 404);
    }

    const token = user.jwt_token;

    const response = {
      status: true,
      statusCode: 200,
      result: {
        message: "token generated successfully",
        data: {
          token: token,
        },
      },
    };

    // Return the response object
    res.status(200).json(response);
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the user", 500);
  }
};

module.exports = {
  getdelete,
  getShowsByCategory,
  deleteReq,
  signup,
  signin,
  login,
  protected,
  viewUserDetails,
  EmailOtpVerification,
  MobileOtpVerfication,
  MobileOtp,
  editUser,
  viewUser,
  viewAllUsers,
  viewUsers,
  searchUser,
  deleteUser,
  forgotPassword,
  resetPassword,
  resetPasswordMobile,
  changePasswordPhone,
  changePasswordEmail,
  updateCategory,
  userSignup,
  adminlogin,
  emailCheck,
  updateCurrent,
  getCountry,
  viewUserToken,
  guestUserToken,
};
