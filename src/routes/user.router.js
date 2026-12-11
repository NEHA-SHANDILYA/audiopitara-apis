const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller");
const { isAuthenticated } = require("../middlewares/user.middlewares");
const { checkDeviceToken } = require("../middlewares/tokenAuth.middlewares");

router.post("/signup", userController.signup);
router.post("/user-delete-requested", userController.deleteReq);
router.get("/deleted-user", userController.getdelete);
router.post("/google-signup", userController.signup);
router.post("/user-signup", userController.userSignup);
router.post("/email_login", userController.signin);
router.post("/email_verify", userController.EmailOtpVerification);
router.post("/mobile_verify", userController.MobileOtpVerfication);
router.post("/mobile_login", userController.signin);
router.get("/protected", isAuthenticated, userController.protected);
router.post("/mobile_otp", userController.MobileOtp);
router.post("/login", userController.login);

router.get("/getUserJwtToken/:userId", userController.viewUserToken);
router.get("/guestUserToken", userController.guestUserToken);

router.get("/user-list", userController.viewAllUsers);

router.get("/user/list", userController.viewUserDetails);

router.get("/user-list/:start/:end", userController.viewUsers);

router.get("/search-user/:term/:type", userController.searchUser);

// router.get('/user-list/:userId', checkDeviceToken,userController.viewUser);
router.get("/user-list/:userId", userController.viewUser);

router.get("/user-list/:userId", userController.viewUser);

router.put("/update/:userId", userController.editUser);
router.delete("/delete/:userId", userController.deleteUser);
router.post("/email-password-forgot", userController.forgotPassword);
router.post("/email-password-verify", userController.resetPassword);
router.post("/mobile-password-forgot", userController.MobileOtp);
router.post("/mobile-password-verify", userController.resetPasswordMobile);
router.post("/mobile-password-change", userController.changePasswordPhone);
router.post("/email-password-change", userController.changePasswordEmail);
router.post("/category-update", userController.updateCategory);
router.post("/adminlogin", userController.adminlogin);
router.post("/validateEmail", userController.emailCheck);
router.post("/updatePassword", userController.updateCurrent);
// router.get('/getCountry', checkDeviceToken,userController.getCountry);
router.get("/getCountry", userController.getCountry);

module.exports = router;
