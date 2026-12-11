const validator = require("validator");
const userDal = require("../../dal/user.dal");

const validateSignup = (data) => {
  let message = "";
  let isValid = true;

  const {
    firstName,
    lastName,
    email,
    phoneNumber,
    password,
    dateOfBirth,
    gender,
    receiveMarketingMessages,
    shareRegistrationData,
  } = data;

  if (
    !firstName ||
    !lastName ||
    !email ||
    !phoneNumber ||
    !password ||
    !dateOfBirth ||
    !gender
  ) {
    isValid = false;
    message = "All fields are required";
  } else if (!validator.isEmail(email)) {
    isValid = false;
    message = "Invalid email";
  } else if (password.length < 6) {
    isValid = false;
    message = "Password should be at least 6 characters long";
  }

  return { isValid, message };
};

const viewLimitUsers = async (start, end) => {
  try {
    const userDetails = await userDal.findUsers(start, end);
    return userDetails;
  } catch (err) {
    throw err;
  }
};

const findUser = async (term, type) => {
  try {
    const userInfo = await userDal.getUser(term, type);
    return userInfo;
  } catch (err) {
    throw err;
  }
};

module.exports = { validateSignup, viewLimitUsers, findUser };
