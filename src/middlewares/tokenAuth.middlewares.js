const User = require("../models/user.model");
const {
  successResponse,
  errorResponse,
} = require("../../utils/helper/response");

const checkDeviceToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return errorResponse(res, "Invalid credentials", 401);
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return errorResponse(res, "Invalid credentials", 401);
  }

  try {
    const user = await User.findOne({ jwt_token: token });

    if (!user) {
      return errorResponse(res, "Invalid credentials", 401);
    }

    next();
  } catch (error) {
    console.error("Error while verifying device token:", error);
    return errorResponse(res, "Internal server error", 500);
  }
};

module.exports = { checkDeviceToken };

// const User = require("../models/user.model");
// const {
//   successResponse,
//   errorResponse,
// } = require("../../utils/helper/response");

// const checkDeviceToken = async (req, res, next) => {
//   const authHeader = req.headers.authorization;
//   const versionHeader = req.headers.version;

//   if (!versionHeader || parseInt(versionHeader) < 19) {
//     return next();
//   }

//   if (!authHeader || !authHeader.startsWith("Bearer ")) {
//     return errorResponse(res, "Invalid credentials", 401);
//   }

//   const token = authHeader.split(" ")[1];

//   if (!token) {
//     return errorResponse(res, "Invalid credentials", 401);
//   }

//   try {
//     const user = await User.findOne({ jwt_token: token });

//     if (!user) {
//       return errorResponse(res, "Invalid credentials", 401);
//     }

//     next();
//   } catch (error) {
//     console.error("Error while verifying device token:", error);
//     return errorResponse(res, "Internal server error", 500);
//   }
// };

// module.exports = { checkDeviceToken };
